import fs from 'node:fs/promises';
import path from 'node:path';
import { SITE_PAGES } from '../../lib/site-pages.mjs';

// Serves the mirrored WordPress pages from site-html/ (see scripts/mirror-wp.mjs).
const HTML_DIR = path.join(process.cwd(), 'site-html');

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return SITE_PAGES.map((slug) => ({
    slug: slug ? slug.split('/') : [],
  }));
}

const headers = {
  'content-type': 'text/html; charset=utf-8',
  'cache-control': 'public, max-age=0, must-revalidate',
  'vercel-cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
  'cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
};

export async function GET(_request: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const slug = (await params).slug ?? [];
  const file = path.join(HTML_DIR, (slug.join('__') || 'index') + '.html');
  const page = await fs.readFile(file, 'utf8').catch(() => null);
  if (page !== null) {
    return new Response(page, { headers });
  }
  const notFound = await fs.readFile(path.join(HTML_DIR, '_404.html'), 'utf8');
  return new Response(notFound, {
    status: 404,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'vercel-cdn-cache-control': 'no-store',
      'cdn-cache-control': 'no-store',
    },
  });
}
