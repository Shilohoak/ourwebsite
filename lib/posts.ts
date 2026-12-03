import fs from 'node:fs/promises';
import path from 'node:path';
import { db, hasDatabase } from './db';
import { escapeHtml } from './html-text';

export const SITE_ORIGIN = 'https://www.shilohoak.health';
const HTML_DIR = path.join(process.cwd(), 'site-html');
// The single-post page every post is rendered into (see scripts/import-posts.mjs).
const TEMPLATE_FILE = path.join(HTML_DIR, '_post-template.html');
const TEMPLATE_SLUG = '10-best-adhd-treatment-consultants-in-texas-new-mexico';

// Blog listing pages whose cards are rebuilt from the posts table.
export const LISTING_PAGES = ['our-blog', 'category/mental-health', 'author/mastershiloaskweb'];

export type PostStatus = 'published' | 'draft';
export type ImagePosition = 'center' | 'top' | 'bottom';

export type Post = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  image: string;
  image_alt: string;
  image_position: ImagePosition;
  read_time: string;
  content: string;
  status: PostStatus;
  published_at: string;
  updated_at: string;
  created_at: string;
};

export type PostSummary = Omit<Post, 'content'>;

function toPost(row: Record<string, unknown>): Post {
  const iso = (v: unknown) => (v instanceof Date ? v.toISOString() : String(v ?? ''));
  return {
    ...(row as unknown as Post),
    published_at: iso(row.published_at),
    updated_at: iso(row.updated_at),
    created_at: iso(row.created_at),
  };
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!hasDatabase()) return null;
  const rows = await db()`SELECT * FROM posts WHERE slug = ${slug}`;
  return rows[0] ? toPost(rows[0]) : null;
}

export async function getPublishedPost(slug: string) {
  const post = await getPost(slug);
  return post && post.status === 'published' ? post : null;
}

export async function listPosts({ publishedOnly = false } = {}): Promise<PostSummary[]> {
  if (!hasDatabase()) return [];
  const rows = publishedOnly
    ? await db()`SELECT slug, title, description, excerpt, image, image_alt, image_position, read_time, status, published_at, updated_at, created_at
        FROM posts WHERE status = 'published' ORDER BY published_at DESC, slug`
    : await db()`SELECT slug, title, description, excerpt, image, image_alt, image_position, read_time, status, published_at, updated_at, created_at
        FROM posts ORDER BY published_at DESC, slug`;
  return rows.map((r) => toPost(r));
}

export function postUrl(slug: string) {
  return `${SITE_ORIGIN}/${slug}/`;
}

function absolute(url: string) {
  return url.startsWith('http') ? url : `${SITE_ORIGIN}${url}`;
}

function jsonLd(post: Post) {
  const pageUrl = postUrl(post.slug);
  const name = `${post.title} - Shiloh Oak`;
  const logo = {
    '@type': 'ImageObject',
    '@id': `${SITE_ORIGIN}/#logo`,
    url: 'https://res.cloudinary.com/de4eej69n/images/f_auto,q_auto/v1771334534/Logo_299074904/Logo_299074904.png?_i=AA',
    contentUrl: 'https://res.cloudinary.com/de4eej69n/images/f_auto,q_auto/v1771334534/Logo_299074904/Logo_299074904.png?_i=AA',
    caption: 'Shiloh Oak',
    inLanguage: 'en-US',
    width: '1187',
    height: '281',
  };
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': ['Person', 'Organization'], '@id': `${SITE_ORIGIN}/#person`, name: 'Shiloh Oak', logo, image: logo },
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: SITE_ORIGIN,
        name: 'Shiloh Oak',
        publisher: { '@id': `${SITE_ORIGIN}/#person` },
        inLanguage: 'en-US',
      },
      ...(post.image
        ? [{ '@type': 'ImageObject', '@id': post.image, url: absolute(post.image), width: '900', height: '600', inLanguage: 'en-US' }]
        : []),
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: '1', item: { '@id': SITE_ORIGIN, name: 'Home' } },
          { '@type': 'ListItem', position: '2', item: { '@id': `${SITE_ORIGIN}/category/mental-health/`, name: 'Mental Health' } },
          { '@type': 'ListItem', position: '3', item: { '@id': pageUrl, name: post.title } },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        datePublished: post.published_at,
        dateModified: post.updated_at,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        ...(post.image ? { primaryImageOfPage: { '@id': post.image } } : {}),
        inLanguage: 'en-US',
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_ORIGIN}/author/mastershiloaskweb/`,
        name: 'Editorial Staff',
        url: `${SITE_ORIGIN}/author/mastershiloaskweb/`,
        sameAs: [SITE_ORIGIN],
      },
      {
        '@type': 'BlogPosting',
        headline: name,
        datePublished: post.published_at,
        dateModified: post.updated_at,
        articleSection: 'Mental Health',
        author: { '@id': `${SITE_ORIGIN}/author/mastershiloaskweb/`, name: 'Editorial Staff' },
        publisher: { '@id': `${SITE_ORIGIN}/#person` },
        description: post.description,
        name,
        '@id': `${pageUrl}#richSnippet`,
        isPartOf: { '@id': `${pageUrl}#webpage` },
        ...(post.image ? { image: { '@id': post.image } } : {}),
        inLanguage: 'en-US',
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
    ],
  };
  // Escape "<" so post text can never close the script element.
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}

let templateCache: string | null = null;
async function template() {
  if (templateCache === null || process.env.NODE_ENV === 'development') {
    templateCache = await fs.readFile(TEMPLATE_FILE, 'utf8');
  }
  return templateCache;
}

function setMeta(html: string, attr: 'name' | 'property', key: string, value: string) {
  const re = new RegExp(`<meta ${attr}="${key.replace(/[:.]/g, '\\$&')}" content="[^"]*"\\s*/?>`, 'i');
  return html.replace(re, () => `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`);
}

const COMMON_WORDS = new Set(['10', 'and', 'the', 'to', 'in', 'of', 'a', 'for', 'how', 'what', 'vs', 'is', 'when', 'best', 'texas', 'new', 'mexico', 'care', 'mental', 'health']);
const topics = (slug: string) => slug.split('-').filter((word) => !COMMON_WORDS.has(word));

// Links between posts, so search engines and readers can move from one article to another.
// Up to two posts on the same topic, plus the posts that follow this one in the list (wrapping round),
// which guarantees that every post is linked from some other post.
export function relatedPosts(post: Post, others: PostSummary[], count = 4) {
  const at = others.findIndex((p) => p.slug === post.slug);
  const ring = [...others.slice(at + 1), ...others.slice(0, Math.max(at, 0))].filter((p) => p.slug !== post.slug);
  const words = new Set(topics(post.slug));
  const shared = (p: PostSummary) => topics(p.slug).filter((word) => words.has(word)).length;
  const sameTopic = ring.filter((p) => shared(p) > 0).sort((a, b) => shared(b) - shared(a)).slice(0, 2);
  return [...new Set([...ring.slice(0, count - sameTopic.length), ...sameTopic, ...ring])].slice(0, count);
}

function relatedHtml(post: Post, others: PostSummary[]) {
  const links = relatedPosts(post, others)
    .map((p) => `<li><a href="/${p.slug}/">${escapeHtml(p.title)}</a></li>`)
    .join('');
  return links ? `<nav class="site-related" aria-labelledby="site-related-title"><h2 id="site-related-title">Related articles</h2><ul>${links}</ul></nav>\n\t` : '';
}

// Fills the post template with one post. Every replacement uses a function so "$" in post text stays literal.
// `others` is the list of published posts, used for the related links.
export async function renderPost(post: Post, others: PostSummary[] = []) {
  let html = (await template()).split(`/${TEMPLATE_SLUG}/`).join(`/${post.slug}/`);
  const title = escapeHtml(post.title);
  const full = `${post.title} - Shiloh Oak`;
  const image = post.image ? absolute(post.image) : '';

  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(full)}</title>`);
  html = setMeta(html, 'name', 'description', post.description);
  html = setMeta(html, 'property', 'og:title', full);
  html = setMeta(html, 'property', 'og:description', post.description);
  html = setMeta(html, 'property', 'og:updated_time', post.updated_at);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'og:image:secure_url', image);
  html = setMeta(html, 'property', 'og:image:alt', post.image_alt || post.title);
  html = setMeta(html, 'property', 'article:published_time', post.published_at);
  html = setMeta(html, 'property', 'article:modified_time', post.updated_at);
  html = setMeta(html, 'name', 'twitter:title', full);
  html = setMeta(html, 'name', 'twitter:description', post.description);
  html = setMeta(html, 'name', 'twitter:image', image);
  html = setMeta(html, 'name', 'twitter:data2', post.read_time || '5 minutes');
  html = html.replace(
    /<script type="application\/ld\+json" class="rank-math-schema">[\s\S]*?<\/script>/i,
    () => `<script type="application/ld+json" class="rank-math-schema">${jsonLd(post)}</script>`,
  );
  html = html.replace(
    /<h1 class="entry-title" itemprop="headline">[\s\S]*?<\/h1>/i,
    () => `<h1 class="entry-title" itemprop="headline">${title}</h1>`,
  );
  html = html.replace(/<img class="site-post-hero"[\s\S]*?\/>/i, () =>
    post.image
      ? `<img class="site-post-hero" src="${escapeHtml(post.image)}" alt="${escapeHtml(post.image_alt)}" width="900" height="600" fetchpriority="high" style="object-position:${post.image_position}" />`
      : '',
  );
  html = html.replace(
    /<div class="entry-content clear"\s+itemprop="text"\s*>[\s\S]*?<\/div><!-- \.entry-content \.clear -->/i,
    () => `<div class="entry-content clear"\n\titemprop="text"\t>\n\n\t\t${post.content.trim()}\n\n\t${relatedHtml(post, others)}</div><!-- .entry-content .clear -->`,
  );
  return html;
}

function card(post: PostSummary, index: number) {
  const id = 3000 + index;
  const href = `/${post.slug}/`;
  const title = escapeHtml(post.title);
  const image = post.image
    ? `<div class="ast-blog-featured-section post-thumb ast-blog-single-element"><img class="site-post-card-image" src="${escapeHtml(post.image)}" alt="" width="900" height="600" loading="lazy" decoding="async" style="object-position:${post.image_position}" /></div>`
    : '';
  return `
<article class="post-${id} post type-post status-publish format-standard hentry category-mental-health ast-col-sm-12 ast-article-post" id="post-${id}" itemtype="https://schema.org/CreativeWork" itemscope="itemscope">
		<div class="ast-post-format- ast-no-thumb blog-layout-6 ast-article-inner">
	<div class="post-content ast-col-md-12" >
		${image}<h2 class="entry-title ast-blog-single-element" itemprop="headline"><a href="${href}" rel="bookmark">${title}</a></h2><p class="site-post-excerpt">${escapeHtml(post.excerpt)}</p><p class="ast-blog-single-element ast-read-more-container read-more"> <a class="" href="${href}"> <span class="screen-reader-text">${title}</span> Read More &raquo;</a></p>		<div class="entry-content clear"
		itemprop="text"		>
					</div><!-- .entry-content .clear -->
	</div><!-- .post-content -->
</div> <!-- .blog-layout-6 -->
	</article><!-- #post-## -->`;
}

const ROW_START = '<div class="ast-row">';
const LAST_CARD_END = '</article><!-- #post-## -->';

// Swaps the cards inside a listing page's grid for cards built from the published posts.
export function renderListing(html: string, posts: PostSummary[]) {
  const start = html.indexOf(ROW_START);
  const end = html.lastIndexOf(LAST_CARD_END);
  if (start === -1 || end === -1 || end < start) return html;
  const cards = posts.map(card).join('\n');
  return html.slice(0, start + ROW_START.length) + '\n' + cards + html.slice(end + LAST_CARD_END.length);
}
