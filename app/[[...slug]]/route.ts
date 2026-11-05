import fs from 'node:fs/promises';
import path from 'node:path';
import { isPrimaryHost } from '../../lib/site-host.mjs';

// Serves the mirrored WordPress pages from site-html/ (see scripts/mirror-wp.mjs).
const HTML_DIR = path.join(process.cwd(), 'site-html');

export const dynamic = 'force-dynamic';

function htmlHeaders(host: string | null) {
  return {
    'content-type': 'text/html; charset=utf-8',
    // Held at the CDN edge until the next deploy, so pages do not wait for a function.
    'cache-control': 'public, max-age=0, s-maxage=31536000',
    // Preview addresses must never compete with the real domain in search results.
    ...(isPrimaryHost(host) ? {} : { 'x-robots-tag': 'noindex' }),
  };
}

export async function GET(request: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const headers = htmlHeaders(request.headers.get('host'));
  const slug = (await params).slug ?? [];
  // Only plain page slugs: blocks path traversal and the internal _ files.
  if (slug.every((part) => /^[a-z0-9-]+$/.test(part))) {
    const file = path.join(HTML_DIR, (slug.join('__') || 'index') + '.html');
    const page = await fs.readFile(file, 'utf8').catch(() => null);
    if (page !== null) return new Response(page, { headers });
  }
  const notFound = await fs.readFile(path.join(HTML_DIR, '_404.html'), 'utf8');
  return new Response(notFound, { status: 404, headers: { ...headers, 'cache-control': 'no-store' } });
}
