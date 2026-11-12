// Creates an admin account, or resets its password if the email already exists.
// Usage: node --env-file=.env.local scripts/create-admin.mjs [email] [name]
// The password comes from ADMIN_PASSWORD (env or .env.local), so it never lands in shell history.
// The email defaults to ADMIN_EMAIL.
import { neon } from '@neondatabase/serverless';
import { hashPassword } from '../lib/password.ts';

const email = (process.argv[2] || process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const name = process.argv[3] || '';
const password = process.env.ADMIN_PASSWORD || '';
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Pass an email or set ADMIN_EMAIL.');
if (password.length < 12) throw new Error('Set ADMIN_PASSWORD to at least 12 characters.');

const sql = neon(process.env.DATABASE_URL);
const [row] = await sql`
  INSERT INTO admin_users (email, name, password_hash) VALUES (${email}, ${name}, ${await hashPassword(password)})
  ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash,
    name = CASE WHEN EXCLUDED.name <> '' THEN EXCLUDED.name ELSE admin_users.name END
  RETURNING id, (xmax = 0) AS created`;
console.log(`${row.created ? 'Created' : 'Updated password for'} admin ${email} (id ${row.id}).`);
