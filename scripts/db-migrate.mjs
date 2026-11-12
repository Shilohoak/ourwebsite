// Applies db/schema.sql (idempotent). Usage: node --env-file=.env.local scripts/db-migrate.mjs
import fs from 'node:fs/promises';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);
const schema = await fs.readFile(new URL('../db/schema.sql', import.meta.url), 'utf8');
const statements = schema
  .replace(/--.*$/gm, '')
  .split(';')
  .map((s) => s.trim())
  .filter(Boolean);
for (const statement of statements) await sql.query(statement);
console.log(`applied ${statements.length} statements`);
