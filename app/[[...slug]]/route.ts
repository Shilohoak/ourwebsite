import fs from 'node:fs/promises';
import path from 'node:path';
import { SITE_PAGES } from '../../lib/site-pages.mjs';
import { LISTING_PAGES, getPublishedPost, listPosts, renderListing, renderPost } from '../../lib/posts';

// Serves the mirrored WordPress pages from site-html/ (see scripts/mirror-wp.mjs)
// and the blog posts from the Neon `posts` table, rendered into site-html/_post-template.html.
// Pages are cached until the admin changes a post (see lib/revalidate-site.ts).
const HTML_DIR = path.join(process.cwd(), 'site-html');

export const dynamic = 'force-static';
// New posts get a page on first visit, without a redeploy.
export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await listPosts({ publishedOnly: true }).catch((error) => {
    console.warn('Could not list posts for prerendering:', error);
    return [];
  });
  return [...SITE_PAGES, ...posts.map((post) => post.slug)].map((slug) => ({
    slug: slug ? slug.split('/') : [],
  }));
}

const headers = {
  'content-type': 'text/html; charset=utf-8',
  'cache-control': 'public, max-age=0, must-revalidate',
  'vercel-cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
  'cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
};

// Our own click tracker, plus Vercel Web Analytics.
const TRACKER = '<script src="/site-track.js" defer></script><script type="module" src="/analytics-init.mjs"></script>';

function withTracker(html: string) {
  const at = html.lastIndexOf('</body>');
  return at === -1 ? html + TRACKER : html.slice(0, at) + TRACKER + html.slice(at);
}

async function notFound() {
  const page = await fs.readFile(path.join(HTML_DIR, '_404.html'), 'utf8');
  return new Response(page, {
    status: 404,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'vercel-cdn-cache-control': 'no-store',
      'cdn-cache-control': 'no-store',
    },
  });
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const slug = (await params).slug ?? [];
  // Underscore files (_404, _post-template, ...) are internal, never pages.
  if (slug.some((part) => part.startsWith('_') || part.includes('..'))) return notFound();
  const key = slug.join('/');

  // Only something shaped like a post slug is looked up, so scanner URLs never reach the database.
  if (slug.length === 1 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(key) && key.length <= 200) {
    const post = await getPublishedPost(key);
    if (post) return new Response(withTracker(await renderPost(post, await listPosts({ publishedOnly: true }))), { headers });
  }

  if (!SITE_PAGES.includes(key)) return notFound();
  let page = await fs.readFile(path.join(HTML_DIR, (slug.join('__') || 'index') + '.html'), 'utf8').catch(() => null);
  if (page === null) return notFound();
  if (LISTING_PAGES.includes(key)) page = renderListing(page, await listPosts({ publishedOnly: true }));
  return new Response(withTracker(page), { headers });
}
