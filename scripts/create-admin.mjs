// Creates an admin account, or resets its password if the email already exists.
// Usage: node --env-file=.env.local scripts/create-admin.mjs [email] [name]
// The password comes from ADMIN_PASSWORD (env or .env.local), so it never lands in shell history.
// Add --ask to type the password at a hidden prompt instead. The email defaults to ADMIN_EMAIL.
import readline from 'node:readline';
import { Writable } from 'node:stream';
import { neon } from '@neondatabase/serverless';
import { hashPassword } from '../lib/password.ts';

// Reads one line from the keyboard without showing what is typed.
function askHidden(question) {
  if (!process.stdin.isTTY) throw new Error('--ask needs to run in a terminal.');
  process.stdout.write(question);
  const silent = new Writable({ write: (_chunk, _encoding, done) => done() });
  const input = readline.createInterface({ input: process.stdin, output: silent, terminal: true });
  return new Promise((resolve) => {
    input.on('SIGINT', () => process.exit(1));
    input.question('', (answer) => {
      input.close();
      process.stdout.write('\n');
      resolve(answer);
    });
  });
}

const args = process.argv.slice(2).filter((a) => a !== '--ask');
const email = (args[0] || process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const name = args[1] || '';
let password = process.env.ADMIN_PASSWORD || '';
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Pass an email or set ADMIN_EMAIL.');
if (process.argv.includes('--ask')) {
  password = await askHidden('New password, 12+ characters (nothing shows as you type): ');
  if ((await askHidden('Type it again: ')) !== password) throw new Error('The two passwords did not match. Run the command again.');
}
if (password.length < 12) throw new Error('The password needs at least 12 characters.');

const sql = neon(process.env.DATABASE_URL);
const [row] = await sql`
  INSERT INTO admin_users (email, name, password_hash) VALUES (${email}, ${name}, ${await hashPassword(password)})
  ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash,
    name = CASE WHEN EXCLUDED.name <> '' THEN EXCLUDED.name ELSE admin_users.name END
  RETURNING id, (xmax = 0) AS created`;
console.log(`${row.created ? 'Created' : 'Updated password for'} admin ${email} (id ${row.id}).`);
