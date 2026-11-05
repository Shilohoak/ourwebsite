// Contact form handler, shared by app/api/contact/route.ts and scripts/preview-mirror.mjs.
// Configured through environment variables; see .env.example.
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import nodemailer from 'nodemailer';

export const MAX_BODY_BYTES = 32 * 1024;

const LIMITS = { name: 100, email: 254, subject: 200, message: 5000 };
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };

// Invisible bot check, in place of a captcha. The browser must find a nonce whose
// hash starts with `bits` zero bits, which is cheap once but costly for mass spam,
// and a real visitor takes longer than minAgeMs to fill in the form.
const PROOF = { bits: 16, minAgeMs: 3000, maxAgeMs: 2 * 60 * 60 * 1000 };

const clean = (value, max) => String(value ?? '').trim().slice(0, max);
const oneLine = (value) => value.replace(/[\r\n]+/g, ' ');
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

const signingSecret = (env) => env.FORM_SECRET || env.SMTP_PASS;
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
export async function handleContact(raw, meta, env = process.env) {
  if (!sameOrigin(meta)) return reject(403, 'forbidden');
  if (Buffer.byteLength(raw ?? '') > MAX_BODY_BYTES) return reject(413, 'too-large');
  if (rateLimited(meta.ip || 'unknown')) return reject(429, 'rate-limited');

  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return reject(400, 'invalid');
  }

  const firstName = oneLine(clean(input?.firstName, LIMITS.name));
  const lastName = oneLine(clean(input?.lastName, LIMITS.name));
  const email = oneLine(clean(input?.email, LIMITS.email));
  const subject = oneLine(clean(input?.subject, LIMITS.subject));
  const message = clean(input?.message, LIMITS.message);

  // Hidden field that only bots fill in. Report success so they do not retry.
  if (clean(input?.honeypot, 500)) return { status: 200, body: { ok: true } };

  if (!firstName || !lastName || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reject(400, 'invalid');
  }

  if (!env.SMTP_HOST) {
    console.error('Contact form: SMTP_HOST is not set, message was not sent.');
    return reject(503, 'not-configured');
  }

  if (!proofPassed(input?.proof, signingSecret(env))) return reject(400, 'bot-check');

  // Link-stuffed messages are the commonest human-submitted spam.
  if ((message.match(/https?:\/\//gi) || []).length > 2) return reject(400, 'too-many-links');

  const port = Number(env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: env.SMTP_SECURE ? env.SMTP_SECURE === 'true' : port === 465,
    requireTLS: port === 587,
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
  });

  const name = `${firstName} ${lastName}`;
  try {
    await transport.sendMail({
      from: { name: 'Shiloh Oak Website', address: env.SMTP_FROM || env.SMTP_USER },
      to: env.CONTACT_TO || 'info@shilohoak.health',
      replyTo: { name, address: email },
      subject: `Website contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n`,
    });
  } catch (error) {
    console.error('Contact form: sending failed:', error.message);
    return reject(502, 'send-failed');
  }
  return { status: 200, body: { ok: true } };
}
