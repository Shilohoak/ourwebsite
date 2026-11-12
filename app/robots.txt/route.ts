import { PRIMARY_HOST } from '../../lib/site-host.mjs';

export const dynamic = 'force-static';

export function GET() {
  const body = `User-agent: *\nAllow: /\n\nSitemap: https://${PRIMARY_HOST}/sitemap.xml\n`;
  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=86400, s-maxage=31536000',
      'vercel-cdn-cache-control': 'public, s-maxage=31536000',
      'cdn-cache-control': 'public, s-maxage=31536000',
    },
  });
}
