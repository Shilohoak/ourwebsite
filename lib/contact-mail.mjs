// Contact form handler, shared by app/api/contact/route.ts and scripts/preview-mirror.mjs.
// Configured through environment variables; see .env.example.
import nodemailer from 'nodemailer';

export const MAX_BODY_BYTES = 32 * 1024;

const LIMITS = { name: 100, email: 254, subject: 200, message: 5000 };
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };

const clean = (value, max) => String(value ?? '').trim().slice(0, max);
const oneLine = (value) => value.replace(/[\r\n]+/g, ' ');
const reject = (status, error) => ({ status, body: { ok: false, error } });

// Per-process, so on serverless hosting each instance counts separately. The
// captcha is the main defence; this limits what one client can do between solves.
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

async function captchaPassed(token, secret) {
  if (!token) return false;
  const res = await fetch('https://api.hcaptcha.com/siteverify', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ secret, response: String(token).slice(0, 8192) }),
  });
  return (await res.json()).success === true;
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

  if (env.HCAPTCHA_SECRET) {
    const passed = await captchaPassed(input?.captcha, env.HCAPTCHA_SECRET).catch(() => false);
    if (!passed) return reject(400, 'captcha');
  } else if (env.NODE_ENV === 'production') {
    // Never run an unprotected mail relay in production.
    console.error('Contact form: HCAPTCHA_SECRET is not set, message was not sent.');
    return reject(503, 'not-configured');
  }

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
      to: env.CONTACT_TO || 'support@shilohoak.health',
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
