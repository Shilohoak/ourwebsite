import 'server-only';
import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { db } from './db';
import { DUMMY_HASH, verifyPassword } from './password';

// Admin accounts live in the admin_users table (email + scrypt hash). A signed-in admin carries an
// HMAC-signed session cookie (ADMIN_SECRET). The sign-in page is /member-dash/.
export const LOGIN_PATH = '/member-dash/';
const COOKIE = 'so_admin';
const SESSION_DAYS = 7;

export type AdminSession = { id: number; email: string };

function secret() {
  const value = process.env.ADMIN_SECRET;
  if (!value || value.length < 32) throw new Error('ADMIN_SECRET must be set (32+ characters)');
  return value;
}

function sign(payload: string) {
  return crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

export function adminConfigured() {
  return Boolean(process.env.ADMIN_SECRET && process.env.DATABASE_URL);
}

export async function checkCredentials(email: string, password: string): Promise<AdminSession | null> {
  const normalized = email.trim().toLowerCase();
  const [user] = normalized ? await db()`SELECT id, email, password_hash FROM admin_users WHERE email = ${normalized}` : [];
  // Always run one scrypt check so timing does not reveal whether the email exists.
  const ok = await verifyPassword(password, user ? String(user.password_hash) : DUMMY_HASH);
  if (!user || !ok) return null;
  await db()`UPDATE admin_users SET last_login_at = now() WHERE id = ${user.id}`;
  return { id: Number(user.id), email: String(user.email) };
}

export async function startSession(user: AdminSession) {
  const expires = Date.now() + SESSION_DAYS * 86_400_000;
  const payload = `v2.${user.id}.${Buffer.from(user.email).toString('base64url')}.${expires}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(expires),
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function currentAdmin(): Promise<AdminSession | null> {
  if (!adminConfigured()) return null;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return null;
  const at = value.lastIndexOf('.');
  const payload = value.slice(0, at);
  if (!safeEqual(value.slice(at + 1), sign(payload))) return null;
  const [version, id, , expires] = payload.split('.');
  if (version !== 'v2' || !(Number(expires) > Date.now())) return null;
  // Read the account each time: a deleted admin loses access at once, and a renamed one shows the new email.
  const [user] = await db()`SELECT id, email FROM admin_users WHERE id = ${Number(id)}`;
  return user ? { id: Number(user.id), email: String(user.email) } : null;
}

export async function isAdmin() {
  return (await currentAdmin()) !== null;
}

// Call at the top of every admin page, server action and admin route handler.
// Signed-out visitors get a plain 404, so /admin/ does not point anyone at the sign-in page.
export async function requireAdmin() {
  const admin = await currentAdmin();
  if (!admin) notFound();
  return admin;
}
