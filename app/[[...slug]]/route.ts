import fs from 'node:fs/promises';
import path from 'node:path';

// Serves the mirrored WordPress pages from site-html/ (see scripts/mirror-wp.mjs).
const HTML_DIR = path.join(process.cwd(), 'site-html');
const headers = { 'content-type': 'text/html; charset=utf-8' };

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const slug = (await params).slug ?? [];
  // Only plain page slugs: blocks path traversal and the internal _ files.
  if (slug.every((part) => /^[a-z0-9-]+$/.test(part))) {
    const file = path.join(HTML_DIR, (slug.join('__') || 'index') + '.html');
    const page = await fs.readFile(file, 'utf8').catch(() => null);
    if (page !== null) return new Response(page, { headers });
  }
  const notFound = await fs.readFile(path.join(HTML_DIR, '_404.html'), 'utf8');
  return new Response(notFound, { status: 404, headers });
}
