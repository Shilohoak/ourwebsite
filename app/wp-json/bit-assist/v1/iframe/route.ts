import fs from 'node:fs/promises';
import path from 'node:path';

export const dynamic = 'force-static';

// Document loaded inside the floating contact widget's iframe.
export async function GET() {
  const html = await fs.readFile(path.join(process.cwd(), 'site-html/_bit-assist-iframe.html'), 'utf8');
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
      'vercel-cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
      'cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
    },
  });
}
