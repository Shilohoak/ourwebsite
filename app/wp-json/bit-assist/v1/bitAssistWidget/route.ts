import fs from 'node:fs/promises';
import path from 'node:path';

// Configuration for the floating contact widget.
export async function POST() {
  const json = await fs.readFile(path.join(process.cwd(), 'site-html/_bit-assist-widget.json'), 'utf8');
  return new Response(json, { headers: { 'content-type': 'application/json' } });
}
