import { STATIC_PAGES } from '../../lib/site-pages.mjs';
import { LISTING_PAGES, SITE_ORIGIN, listPosts } from '../../lib/posts';

// Rebuilt when a post changes (see lib/revalidate-site.ts).
export const dynamic = 'force-static';

type Entry = { loc: string; lastmod?: string; changefreq: string; priority: string };

export async function GET() {
  const posts = await listPosts({ publishedOnly: true }).catch(() => []);
  const newest = posts[0]?.updated_at ?? new Date().toISOString();
  const entries: Entry[] = [
    ...STATIC_PAGES.filter((p) => p.sitemap !== false).map((p) => ({
      loc: `${SITE_ORIGIN}/${p.slug ? `${p.slug}/` : ''}`,
      // Only the blog listings change when a post does; claiming it for other pages makes Google distrust lastmod.
      lastmod: LISTING_PAGES.includes(p.slug) ? newest.slice(0, 10) : undefined,
      changefreq: p.changefreq ?? 'monthly',
      priority: p.priority ?? '0.5',
    })),
    ...posts.map((post) => ({
      loc: `${SITE_ORIGIN}/${post.slug}/`,
      lastmod: post.updated_at.slice(0, 10),
      changefreq: 'weekly',
      priority: '0.8',
    })),
  ];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries
      .map(
        (e) =>
          `  <url>\n    <loc>${e.loc}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ''}\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
      )
      .join('\n') +
    '\n</urlset>\n';
  return new Response(xml, {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
      'vercel-cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
      'cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
    },
  });
}
