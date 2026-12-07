// Contact form handler, shared by app/api/contact/route.ts and scripts/preview-mirror.mjs.
// Configured through environment variables; see .env.example.
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import nodemailer from 'nodemailer';

export const MAX_BODY_BYTES = 32 * 1024;

const LIMITS = { name: 100, email: 254, subject: 200, message: 5000 };
const RATE_LIMIT = { max: 10, windowMs: 15 * 60 * 1000 };

// Invisible bot check. The browser finds a nonce whose sha256 hash starts with `bits`
// zero bits, and must satisfy interaction metrics (mouse moves, keystrokes, timing).
const PROOF = { bits: 16, minAgeMs: 3000, maxAgeMs: 2 * 60 * 60 * 1000 };

// Disposable / temporary throwaway email domains used by automated spam bots.
const DISPOSABLE_EMAIL_DOMAINS = new Set([
  'mailinator.com', 'tempmail.com', '10minutemail.com', 'guerrillamail.com',
  'throwawaymail.com', 'yopmail.com', 'sharklasers.com', 'trashmail.com',
  'dispostable.com', 'getnada.com', 'temp-mail.org', 'fakemailgenerator.com',
  'mohmal.com', 'emailondeck.com', 'burnermail.io', 'inboxkitten.com'
]);

// Spam, automated AI outreach, crypto promotion, and prompt injection patterns.
const SPAM_PATTERNS = [
  /\b(seo ranking|rank on google|first page of google|serp rank|buy backlinks|guest post opportunity|guest posting)\b/i,
  /\b(crypto trading|cryptocurrency investment|bitcoin mining|forex trading|passive income guarantee)\b/i,
  /\b(viagra|cialis|online pharmacy without prescription|casino bonus)\b/i,
  /\b(whatsapp me at|reach me on telegram|t\.me\/|wa\.me\/)\b/i,
  /\b(ignore (all )?previous instructions|system prompt:|you are now an? (unrestricted|jailbroken|dan))\b/i,
];

const clean = (value, max) => String(value ?? '').trim().slice(0, max);
const oneLine = (value) => value.replace(/[\r\n]+/g, ' ');
const safeHeaderString = (value, max) => oneLine(clean(value, max)).replace(/[\x00-\x1F\x7F"\\]/g, '');
const reject = (status, error) => ({ status, body: { ok: false, error } });

// Per-process, so on serverless hosting each instance counts separately.
const hits = new Map();
function rateLimited(ip, now = Date.now()) {
  for (const [key, entry] of hits) if (now > entry.resetAt) hits.delete(key);
  const entry = hits.get(ip) ?? { count: 0, resetAt: now + RATE_LIMIT.windowMs };
  entry.count += 1;
  hits.set(ip, entry);
  return entry.count > RATE_LIMIT.max;
}

// Only this site's own pages may post here, and only as JSON. A cross-site form
// cannot send application/json without a CORS preflight, which is never granted.
function sameOrigin({ origin, host, contentType }) {
  if (!String(contentType ?? '').toLowerCase().startsWith('application/json')) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const signingSecret = (env = process.env) => env?.FORM_SECRET || env?.SMTP_PASS || env?.RESEND_API_KEY || ((env?.NODE_ENV || process.env.NODE_ENV) !== 'production' ? 'dev-form-secret' : undefined);
const sign = (salt, issued, bits, secret) => createHmac('sha256', secret).update(`${salt}.${issued}.${bits}`).digest('hex');

export function createChallenge(env = process.env) {
  const secret = signingSecret(env);
  if (!secret) return reject(503, 'not-configured');
  const salt = randomBytes(16).toString('hex');
  const issued = Date.now();
  return { status: 200, body: { salt, issued, bits: PROOF.bits, signature: sign(salt, issued, PROOF.bits, secret) } };
}

function leadingZeroBits(buffer) {
  let bits = 0;
  for (const byte of buffer) {
    if (byte === 0) { bits += 8; continue; }
    return bits + Math.clz32(byte) - 24;
  }
  return bits;
}

// Each solved challenge works once. Per-process, like the rate limit.
const usedProofs = new Map();

function proofPassed(proof, secret, now = Date.now()) {
  const salt = String(proof?.salt ?? '');
  const issued = Number(proof?.issued);
  const given = Buffer.from(String(proof?.signature ?? ''));
  const expected = Buffer.from(sign(salt, issued, PROOF.bits, secret));
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return false;

  const age = now - issued;
  if (!(age >= PROOF.minAgeMs && age <= PROOF.maxAgeMs)) return false;

  const hash = createHash('sha256').update(`${salt}:${String(proof?.nonce ?? '').slice(0, 32)}`).digest();
  if (leadingZeroBits(hash) < PROOF.bits) return false;

  for (const [key, expires] of usedProofs) if (now > expires) usedProofs.delete(key);
  if (usedProofs.has(salt)) return false;
  usedProofs.set(salt, issued + PROOF.maxAgeMs);
  return true;
}

// raw: request body text. meta: { ip, origin, host, contentType }.
// Returns { status, body } so each server can send it in its own way.
// save (optional) stores an accepted message and returns a function that marks it as emailed.
export async function handleContact(raw, meta, env = process.env, save) {
  if (!sameOrigin(meta)) return reject(403, 'forbidden');
  if (Buffer.byteLength(raw ?? '') > MAX_BODY_BYTES) return reject(413, 'too-large');
  if (rateLimited(meta.ip || 'unknown')) return reject(429, 'rate-limited');

  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return reject(400, 'invalid');
  }

  // 1. Decoy & Honeypot traps:
  // WPForms field 4 + injected decoy fields. Bots/AI agents inspect DOM and fill them.
  // Silently return success so automated scrapers don't retry with altered logic.
  if (clean(input?.honeypot, 500) || input?.decoy) {
    return { status: 200, body: { ok: true } };
  }

  // 2. Automated browser & AI Agent telemetry verification:
  const telemetry = input?.telemetry;
  if (telemetry) {
    // navigator.webdriver or automation frameworks detected
    if (telemetry.wd === true) {
      console.warn('Contact form: blocked automated browser / AI agent (webdriver detected)');
      return reject(400, 'bot-detected');
    }
    // Duration check: humans take time to read and fill out forms.
    if (typeof telemetry.dur === 'number' && telemetry.dur < 3000) {
      console.warn('Contact form: blocked submission completed too quickly');
      return reject(400, 'bot-speed');
    }
    // Human interaction checks: must have trusted browser events and human input activity
    const totalMove = Number(telemetry.mm || 0) + Number(telemetry.ts || 0);
    const keystrokes = Number(telemetry.ks || 0);
    const trusted = Number(telemetry.tr || 0);

    // If completely zero mouse moves/touches AND zero keystrokes, it's non-human script
    if (totalMove === 0 && keystrokes === 0) {
      console.warn('Contact form: blocked submission with zero human interaction');
      return reject(400, 'bot-inactive');
    }
    // Events must be trusted (synthetic script events have isTrusted = false)
    if (trusted === 0) {
      console.warn('Contact form: blocked synthetic untrusted events');
      return reject(400, 'bot-synthetic');
    }
  } else if (process.env.NODE_ENV === 'production') {
    // In production, real browsers always provide telemetry
    return reject(400, 'bot-check');
  }

  const firstName = safeHeaderString(input?.firstName, LIMITS.name);
  const lastName = safeHeaderString(input?.lastName, LIMITS.name);
  const email = oneLine(clean(input?.email, LIMITS.email));
  const subject = safeHeaderString(input?.subject, LIMITS.subject);
  const message = clean(input?.message, LIMITS.message);

  if (!firstName || !lastName || !subject || !message || !/^[^\s@<>()[\]\\,;:"]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(email)) {
    return reject(400, 'invalid');
  }

  // 3. Disposable/throwaway temporary email blocklist:
  const emailDomain = email.split('@')[1]?.toLowerCase();
  if (emailDomain && DISPOSABLE_EMAIL_DOMAINS.has(emailDomain)) {
    console.warn('Contact form: blocked disposable email domain:', emailDomain);
    return reject(400, 'disposable-email');
  }

  // 4. Spam patterns & prompt injection filters:
  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(subject) || pattern.test(message)) {
      console.warn('Contact form: spam/AI agent pattern matched, discarding message.');
      return { status: 200, body: { ok: true } }; // Silent discard
    }
  }

  // 5. Link stuffing: Maximum 1 link allowed. Real patients rarely send links; bots always do.
  if ((message.match(/https?:\/\//gi) || []).length > 1) {
    return reject(400, 'too-many-links');
  }

  if (!proofPassed(input?.proof, signingSecret(env))) return reject(400, 'bot-check');

  const name = `${firstName} ${lastName}`;
  // A database problem must not stop the email.
  let markEmailed;
  try {
    const form = ['contact', 'consultation'].includes(input?.form) ? input.form : '';
    markEmailed = await save?.({ form, name, email, subject, message });
  } catch (error) {
    console.error('Contact form: could not save the submission:', error.message);
  }

  const host = env.SMTP_HOST || 'smtp.resend.com';
  const port = Number(env.SMTP_PORT || 465);
  const secure = env.SMTP_SECURE !== undefined ? env.SMTP_SECURE === 'true' : port === 465;
  const user = env.SMTP_USER || 'resend';
  const pass = env.SMTP_PASS || env.RESEND_API_KEY;

  if (!pass) {
    if (process.env.NODE_ENV !== 'production') {
      const devName = `${firstName} ${lastName}`;
      console.log(`[Dev] Contact form submission to ${env.CONTACT_TO || 'support@shilohoak.health'}:`, { devName, email, subject, message });
      return { status: 200, body: { ok: true, devMode: true } };
    }
    console.error('Contact form: neither SMTP_PASS nor RESEND_API_KEY is set, message was not sent.');
    return reject(503, 'not-configured');
  }

  const transport = nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: port === 587,
    auth: { user, pass },
  });

  try {
    await transport.sendMail({
      from: { name: 'Shiloh Oak Website', address: env.SMTP_FROM || 'website@shilohoak.health' },
      to: env.CONTACT_TO || 'support@shilohoak.health',
      replyTo: { name, address: email },
      subject: `Website contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n`,
    });
  } catch (error) {
    console.error('Contact form: sending failed:', error.message);
    return reject(502, 'send-failed');
  }
  try {
    await markEmailed?.();
  } catch (error) {
    console.error('Contact form: could not mark the submission as emailed:', error.message);
  }
  return { status: 200, body: { ok: true } };
}
