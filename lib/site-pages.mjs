// The fixed (non-post) pages served from site-html/. Blog posts live in the Neon `posts` table.
// free-consultation.html is hidden: next.config.js sends /free-consultation/ to the Alma booking page.
// sitemap: false keeps a page out of /sitemap.xml.
/** @type {{ slug: string, changefreq?: string, priority?: string, sitemap?: boolean }[]} */
export const STATIC_PAGES = [
  { slug: '', changefreq: 'daily', priority: '1.0' },
  { slug: 'about-us', changefreq: 'monthly', priority: '0.8' },
  { slug: 'contact-us', changefreq: 'monthly', priority: '0.8' },
  { slug: 'live-online-sessions', changefreq: 'monthly', priority: '0.9' },
  { slug: 'book-service', changefreq: 'monthly', priority: '0.9' },
  { slug: 'personal-assessment', changefreq: 'monthly', priority: '0.8' },
  { slug: 'customer-cabinet', changefreq: 'monthly', priority: '0.6' },
  { slug: 'our-blog', changefreq: 'daily', priority: '0.8' },
  { slug: 'category/mental-health', changefreq: 'weekly', priority: '0.7' },
  { slug: 'author/mastershiloaskweb', sitemap: false },
  { slug: 'privacy-policy', changefreq: 'yearly', priority: '0.5' },
  { slug: 'terms-and-conditions', changefreq: 'yearly', priority: '0.5' },
];

// The file in site-html/ behind a page. The homepage is home-2.html; the earlier homepage is kept,
// unpublished, in index.html. To switch back, change 'home-2' here to 'index'.
export const HOME_FILE = 'home-2';
/** @param {string} slug */
export const pageFileName = (slug) => `${slug.replace(/\//g, '__') || HOME_FILE}.html`;

export const SITE_PAGES = STATIC_PAGES.map((page) => page.slug);
