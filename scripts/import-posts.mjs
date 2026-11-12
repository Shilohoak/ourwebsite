// One-time move of the blog posts from site-html/*.html into the Neon `posts` table.
// Usage: node --env-file=.env.local scripts/import-posts.mjs [--write-template]
// Existing rows are left alone (ON CONFLICT DO NOTHING), so it is safe to re-run.
import fs from 'node:fs/promises';
import path from 'node:path';
import { neon } from '@neondatabase/serverless';
import { decodeMixed, decodeEntities, stripTags } from '../lib/html-text.ts';

const HTML_DIR = path.join(process.cwd(), 'site-html');
const TEMPLATE_SOURCE = '10-best-adhd-treatment-consultants-in-texas-new-mexico.html';

const read = async (file) => decodeMixed(await fs.readFile(path.join(HTML_DIR, file)));
const pick = (html, re) => html.match(re)?.[1] ?? '';

const listing = await read('our-blog.html');
const excerpts = new Map(
  [...listing.matchAll(/<a href="\/([^/"]+)\/" rel="bookmark">[\s\S]*?<p class="site-post-excerpt">([\s\S]*?)<\/p>/g)].map((m) => [
    m[1],
    decodeEntities(m[2]).trim(),
  ]),
);
// Listing order, newest first; used to keep that order where publish times tie.
const order = [...excerpts.keys()];

const posts = [];
for (const file of await fs.readdir(HTML_DIR)) {
  if (!file.endsWith('.html') || file.startsWith('_')) continue;
  const html = await read(file);
  if (!html.includes('"BlogPosting"') || !html.includes('<h1 class="entry-title" itemprop="headline">')) continue;
  const slug = file.replace(/\.html$/, '');
  const hero = pick(html, /(<img class="site-post-hero"[\s\S]*?\/>)/i);
  const content = pick(html, /<div class="entry-content clear"\s+itemprop="text"\s*>([\s\S]*?)<\/div><!-- \.entry-content \.clear -->/i).trim();
  posts.push({
    slug,
    title: decodeEntities(pick(html, /<h1 class="entry-title" itemprop="headline">([\s\S]*?)<\/h1>/i)).trim(),
    description: decodeEntities(pick(html, /<meta name="description" content="([^"]*)"/i)).trim(),
    excerpt: excerpts.get(slug) || stripTags(pick(content, /<p>([\s\S]*?)<\/p>/i)).slice(0, 200),
    image: pick(hero, /src="([^"]*)"/),
    image_alt: decodeEntities(pick(hero, /alt="([^"]*)"/)),
    image_position: pick(hero, /object-position:(\w+)/) || 'center',
    read_time: decodeEntities(pick(html, /<meta name="twitter:data2" content="([^"]*)"/i)),
    content,
    published: pick(html, /<meta property="article:published_time" content="([^"]*)"/i),
    modified: pick(html, /<meta property="article:modified_time" content="([^"]*)"/i),
  });
}

// Spread tied publish times by listing order (a second apart) so the blog keeps its current order.
const seen = new Map();
for (const p of [...posts].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug))) {
  const n = seen.get(p.published) ?? 0;
  seen.set(p.published, n + 1);
  p.published_at = new Date(new Date(p.published).getTime() - n * 1000).toISOString();
  p.updated_at = p.modified && p.modified > p.published ? p.modified : p.published_at;
}

const sql = neon(process.env.DATABASE_URL);
let inserted = 0;
for (const p of posts) {
  const rows = await sql`
    INSERT INTO posts (slug, title, description, excerpt, image, image_alt, image_position, read_time, content, status, published_at, updated_at)
    VALUES (${p.slug}, ${p.title}, ${p.description}, ${p.excerpt}, ${p.image}, ${p.image_alt}, ${p.image_position}, ${p.read_time}, ${p.content}, 'published', ${p.published_at}, ${p.updated_at})
    ON CONFLICT (slug) DO NOTHING RETURNING slug`;
  inserted += rows.length;
  console.log(`${rows.length ? 'imported' : 'exists  '} ${p.slug}`);
}
console.log(`\n${inserted} imported, ${posts.length - inserted} already present, ${posts.length} posts found.`);

if (process.argv.includes('--write-template')) {
  // Re-encoded as clean UTF-8: the source mixes in Windows-1252 bytes.
  await fs.writeFile(path.join(HTML_DIR, '_post-template.html'), await read(TEMPLATE_SOURCE), 'utf8');
  console.log('wrote site-html/_post-template.html');
}
