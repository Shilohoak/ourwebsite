import { isPrimaryHost, PRIMARY_HOST } from '../../lib/site-host.mjs';

export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  const body = isPrimaryHost(request.headers.get('host'))
    ? `User-agent: *\nAllow: /\n\nSitemap: https://${PRIMARY_HOST}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
