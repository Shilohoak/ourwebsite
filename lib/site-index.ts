import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';
import { STATIC_PAGES } from './site-pages.mjs';
import { LISTING_PAGES, listPosts } from './posts';
import { decodeEntities } from './html-text';

export type SiteEntry = {
  path: string;
  title: string;
  kind: 'Page' | 'Blog listing' | 'Post';
  status: 'published' | 'draft';
  slug?: string;
  updated?: string;
};

const HTML_DIR = path.join(process.cwd(), 'site-html');

async function titleOf(slug: string) {
  const html = await fs.readFile(path.join(HTML_DIR, (slug.replace(/\//g, '__') || 'index') + '.html'), 'utf8').catch(() => '');
  const title = decodeEntities(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim();
  return title.replace(/\s+[-–|]\s+Shiloh Oak$/i, '') || slug || 'Home';
}

// Every page the site serves: the fixed pages plus every post in the database.
export async function listSiteEntries(): Promise<SiteEntry[]> {
  const [pages, posts] = await Promise.all([
    Promise.all(
      STATIC_PAGES.map(async (p): Promise<SiteEntry> => ({
        path: `/${p.slug ? `${p.slug}/` : ''}`,
        title: await titleOf(p.slug),
        kind: LISTING_PAGES.includes(p.slug) ? 'Blog listing' : 'Page',
        status: 'published',
      })),
    ),
    listPosts(),
  ]);
  return [
    ...pages,
    ...posts.map((p): SiteEntry => ({
      path: `/${p.slug}/`,
      title: p.title,
      kind: 'Post',
      status: p.status,
      slug: p.slug,
      updated: p.updated_at,
    })),
  ];
}
