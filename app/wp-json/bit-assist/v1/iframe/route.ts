import fs from 'node:fs/promises';
import path from 'node:path';

// Document loaded inside the floating contact widget's iframe.
export async function GET() {
  const html = await fs.readFile(path.join(process.cwd(), 'site-html/_bit-assist-iframe.html'), 'utf8');
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}
