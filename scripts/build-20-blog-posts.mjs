import fs from 'node:fs/promises';
import path from 'node:path';
import { NEW_BLOGS } from './generate-20-blogs.mjs';

const ROOT_DIR = process.cwd();
const TEMPLATE_PATH = path.join(ROOT_DIR, 'site-html', '10-best-adhd-treatment-consultants-in-texas-new-mexico.html');
const SITE_PAGES_PATH = path.join(ROOT_DIR, 'lib', 'site-pages.mjs');
const SITEMAP_PATH = path.join(ROOT_DIR, 'public', 'sitemap.xml');
const OUR_BLOG_PATH = path.join(ROOT_DIR, 'site-html', 'our-blog.html');
const CATEGORY_PATH = path.join(ROOT_DIR, 'site-html', 'category__mental-health.html');

async function main() {
  console.log('🚀 Starting generation of 20 high-traffic psychiatric blog posts...');
  const baseHtml = await fs.readFile(TEMPLATE_PATH, 'utf8');

  // 1. Generate individual blog post HTML files
  for (const post of NEW_BLOGS) {
    const pageUrl = `https://www.shilohoak.health/${post.slug}/`;
    const canonical = pageUrl;
    const publishedTime = '2026-11-12T00:00:00+00:00';
    const modifiedTime = '2026-11-12T00:00:00+00:00';

    // Build schema
    const schemaObj = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["Person", "Organization"],
          "@id": "https://www.shilohoak.health/#person",
          "name": "Shiloh Oak",
          "logo": {
            "@type": "ImageObject",
            "@id": "https://www.shilohoak.health/#logo",
            "url": "https://res.cloudinary.com/de4eej69n/images/f_auto,q_auto/v1771334534/Logo_299074904/Logo_299074904.png?_i=AA",
            "contentUrl": "https://res.cloudinary.com/de4eej69n/images/f_auto,q_auto/v1771334534/Logo_299074904/Logo_299074904.png?_i=AA",
            "caption": "Shiloh Oak",
            "inLanguage": "en-US",
            "width": "1187",
            "height": "281"
          },
          "image": {
            "@type": "ImageObject",
            "@id": "https://www.shilohoak.health/#logo",
            "url": "https://res.cloudinary.com/de4eej69n/images/f_auto,q_auto/v1771334534/Logo_299074904/Logo_299074904.png?_i=AA",
            "contentUrl": "https://res.cloudinary.com/de4eej69n/images/f_auto,q_auto/v1771334534/Logo_299074904/Logo_299074904.png?_i=AA",
            "caption": "Shiloh Oak",
            "inLanguage": "en-US",
            "width": "1187",
            "height": "281"
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://www.shilohoak.health/#website",
          "url": "https://www.shilohoak.health",
          "name": "Shiloh Oak",
          "publisher": { "@id": "https://www.shilohoak.health/#person" },
          "inLanguage": "en-US"
        },
        {
          "@type": "ImageObject",
          "@id": post.image,
          "url": `https://www.shilohoak.health${post.image}`,
          "width": "900",
          "height": "600",
          "inLanguage": "en-US"
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${pageUrl}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": "1", "item": { "@id": "https://www.shilohoak.health", "name": "Home" } },
            { "@type": "ListItem", "position": "2", "item": { "@id": "https://www.shilohoak.health/category/mental-health/", "name": "Mental Health" } },
            { "@type": "ListItem", "position": "3", "item": { "@id": pageUrl, "name": post.title } }
          ]
        },
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          "url": pageUrl,
          "name": `${post.title} - Shiloh Oak`,
          "datePublished": publishedTime,
          "dateModified": modifiedTime,
          "isPartOf": { "@id": "https://www.shilohoak.health/#website" },
          "primaryImageOfPage": { "@id": post.image },
          "inLanguage": "en-US",
          "breadcrumb": { "@id": `${pageUrl}#breadcrumb` }
        },
        {
          "@type": "Person",
          "@id": "https://www.shilohoak.health/author/mastershiloaskweb/",
          "name": "Editorial Staff",
          "url": "https://www.shilohoak.health/author/mastershiloaskweb/",
          "image": {
            "@type": "ImageObject",
            "@id": "https://secure.gravatar.com/avatar/915a43e2ef062a33cb2a2fc975ea4f9c9750d7f981241c2785a6b2862e64cee7?s=96&d=mm&r=g",
            "url": "https://secure.gravatar.com/avatar/915a43e2ef062a33cb2a2fc975ea4f9c9750d7f981241c2785a6b2862e64cee7?s=96&d=mm&r=g",
            "caption": "Editorial Staff",
            "inLanguage": "en-US"
          },
          "sameAs": ["https://www.shilohoak.health"]
        },
        {
          "@type": "BlogPosting",
          "headline": `${post.title} - Shiloh Oak`,
          "datePublished": publishedTime,
          "dateModified": modifiedTime,
          "articleSection": "Mental Health",
          "author": { "@id": "https://www.shilohoak.health/author/mastershiloaskweb/", "name": "Editorial Staff" },
          "publisher": { "@id": "https://www.shilohoak.health/#person" },
          "description": post.description,
          "name": `${post.title} - Shiloh Oak`,
          "@id": `${pageUrl}#richSnippet`,
          "isPartOf": { "@id": `${pageUrl}#webpage` },
          "image": { "@id": post.image },
          "inLanguage": "en-US",
          "mainEntityOfPage": { "@id": `${pageUrl}#webpage` }
        }
      ]
    };

    let html = baseHtml;

    // Title
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${post.title} - Shiloh Oak</title>`);

    // Meta Description
    html = html.replace(/<meta name="description" content="[\s\S]*?"\s*\/?>/i, `<meta name="description" content="${post.description}" />`);

    // Canonical
    html = html.replace(/<link rel="canonical" href="[\s\S]*?"\s*\/?>/i, `<link rel="canonical" href="${canonical}" />`);

    // OpenGraph
    html = html.replace(/<meta property="og:title" content="[\s\S]*?"\s*\/?>/i, `<meta property="og:title" content="${post.title} - Shiloh Oak" />`);
    html = html.replace(/<meta property="og:description" content="[\s\S]*?"\s*\/?>/i, `<meta property="og:description" content="${post.description}" />`);
    html = html.replace(/<meta property="og:url" content="[\s\S]*?"\s*\/?>/i, `<meta property="og:url" content="${canonical}" />`);
    html = html.replace(/<meta property="og:image" content="[\s\S]*?"\s*\/?>/i, `<meta property="og:image" content="https://www.shilohoak.health${post.image}" />`);
    html = html.replace(/<meta property="og:image:secure_url" content="[\s\S]*?"\s*\/?>/i, `<meta property="og:image:secure_url" content="https://www.shilohoak.health${post.image}" />`);
    html = html.replace(/<meta property="og:image:alt" content="[\s\S]*?"\s*\/?>/i, `<meta property="og:image:alt" content="${post.title}" />`);
    html = html.replace(/<meta property="article:published_time" content="[\s\S]*?"\s*\/?>/i, `<meta property="article:published_time" content="${publishedTime}" />`);
    html = html.replace(/<meta property="article:modified_time" content="[\s\S]*?"\s*\/?>/i, `<meta property="article:modified_time" content="${modifiedTime}" />`);

    // Twitter
    html = html.replace(/<meta name="twitter:title" content="[\s\S]*?"\s*\/?>/i, `<meta name="twitter:title" content="${post.title} - Shiloh Oak" />`);
    html = html.replace(/<meta name="twitter:description" content="[\s\S]*?"\s*\/?>/i, `<meta name="twitter:description" content="${post.description}" />`);
    html = html.replace(/<meta name="twitter:image" content="[\s\S]*?"\s*\/?>/i, `<meta name="twitter:image" content="https://www.shilohoak.health${post.image}" />`);
    html = html.replace(/<meta name="twitter:data2" content="[\s\S]*?"\s*\/?>/i, `<meta name="twitter:data2" content="${post.readTime}" />`);

    // JSON-LD Schema
    html = html.replace(/<script type="application\/ld\+json" class="rank-math-schema">[\s\S]*?<\/script>/i, `<script type="application/ld+json" class="rank-math-schema">${JSON.stringify(schemaObj)}</script>`);

    // Article Title inside body
    html = html.replace(/<h1 class="entry-title" itemprop="headline">[\s\S]*?<\/h1>/i, `<h1 class="entry-title" itemprop="headline">${post.title}</h1>`);

    // Hero image
    html = html.replace(/<img class="site-post-hero"[\s\S]*?\/>/i, `<img class="site-post-hero" src="${post.image}" alt="${post.imageAlt}" width="900" height="600" fetchpriority="high" style="object-position:center" />`);

    // Article Content
    const contentRegex = /<div class="entry-content clear"\s+itemprop="text"\s*>[\s\S]*?<\/div><!-- \.entry-content \.clear -->/i;
    html = html.replace(contentRegex, `<div class="entry-content clear"\n\titemprop="text"\t>\n\n\t\t${post.content.trim()}\n\n\t</div><!-- .entry-content .clear -->`);

    const destPath = path.join(ROOT_DIR, 'site-html', `${post.slug}.html`);
    await fs.writeFile(destPath, html, 'utf8');
    console.log(`✅ Generated: ${post.slug}.html`);
  }

  // 2. Update lib/site-pages.mjs
  console.log('📄 Updating lib/site-pages.mjs with new routes...');
  const basePages = [
    '',
    'about-us',
    'contact-us',
    'terms-and-conditions',
    'privacy-policy',
    'live-online-sessions',
    'free-consultation',
    'book-service',
    'customer-cabinet',
    'personal-assessment',
    'our-blog',
    '10-best-mental-health-care-providers-in-texas-new-mexico',
    '10-best-adhd-treatment-consultants-in-texas-new-mexico',
    '10-best-psychiatric-consultants-in-texas-new-mexico-and-why-shiloh-oak-behavioral-health-is-1',
    'category/mental-health',
    'author/mastershiloaskweb',
  ];
  const allPages = [...basePages, ...NEW_BLOGS.map(b => b.slug)];
  const sitePagesContent = `// All public pages generated and statically served by Next.js.\nexport const SITE_PAGES = ${JSON.stringify(allPages, null, 2)};\n`;
  await fs.writeFile(SITE_PAGES_PATH, sitePagesContent, 'utf8');
  console.log(`✅ lib/site-pages.mjs updated with ${allPages.length} total static routes.`);

  // 3. Update public/sitemap.xml
  console.log('🗺️ Updating public/sitemap.xml...');
  const sitemapUrls = [
    { loc: 'https://www.shilohoak.health/', priority: '1.0', changefreq: 'daily' },
    { loc: 'https://www.shilohoak.health/about-us/', priority: '0.8', changefreq: 'monthly' },
    { loc: 'https://www.shilohoak.health/contact-us/', priority: '0.8', changefreq: 'monthly' },
    { loc: 'https://www.shilohoak.health/live-online-sessions/', priority: '0.9', changefreq: 'monthly' },
    { loc: 'https://www.shilohoak.health/free-consultation/', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://www.shilohoak.health/book-service/', priority: '0.9', changefreq: 'monthly' },
    { loc: 'https://www.shilohoak.health/personal-assessment/', priority: '0.8', changefreq: 'monthly' },
    { loc: 'https://www.shilohoak.health/customer-cabinet/', priority: '0.6', changefreq: 'monthly' },
    { loc: 'https://www.shilohoak.health/our-blog/', priority: '0.8', changefreq: 'daily' },
    { loc: 'https://www.shilohoak.health/category/mental-health/', priority: '0.7', changefreq: 'weekly' },
    { loc: 'https://www.shilohoak.health/privacy-policy/', priority: '0.5', changefreq: 'yearly' },
    { loc: 'https://www.shilohoak.health/terms-and-conditions/', priority: '0.5', changefreq: 'yearly' },
    { loc: 'https://www.shilohoak.health/10-best-mental-health-care-providers-in-texas-new-mexico/', priority: '0.8', changefreq: 'weekly' },
    { loc: 'https://www.shilohoak.health/10-best-adhd-treatment-consultants-in-texas-new-mexico/', priority: '0.8', changefreq: 'weekly' },
    { loc: 'https://www.shilohoak.health/10-best-psychiatric-consultants-in-texas-new-mexico-and-why-shiloh-oak-behavioral-health-is-1/', priority: '0.8', changefreq: 'weekly' },
    ...NEW_BLOGS.map(b => ({ loc: `https://www.shilohoak.health/${b.slug}/`, priority: '0.8', changefreq: 'weekly' }))
  ];

  const today = '2026-11-12';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemapUrls.map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n') +
    `\n</urlset>\n`;
  await fs.writeFile(SITEMAP_PATH, xml, 'utf8');
  console.log(`✅ public/sitemap.xml updated with ${sitemapUrls.length} total URLs.`);

  // 4. Update our-blog.html and category__mental-health.html cards
  console.log('📰 Updating blog index cards in our-blog.html and category__mental-health.html...');
  const generateCardHtml = (post, idNum) => `
<article class="post-${idNum} post type-post status-publish format-standard hentry category-mental-health ast-col-sm-12 ast-article-post" id="post-${idNum}" itemtype="https://schema.org/CreativeWork" itemscope="itemscope">
		<div class="ast-post-format- ast-no-thumb blog-layout-6 ast-article-inner">
	<div class="post-content ast-col-md-12" >
		<div class="ast-blog-featured-section post-thumb ast-blog-single-element"><img class="site-post-card-image" src="${post.image}" alt="" width="900" height="600" loading="lazy" decoding="async" style="object-position:center" /></div><h2 class="entry-title ast-blog-single-element" itemprop="headline"><a href="/${post.slug}/" rel="bookmark">${post.title}</a></h2><p class="site-post-excerpt">${post.excerpt}</p><p class="ast-blog-single-element ast-read-more-container read-more"> <a class="" href="/${post.slug}/"> <span class="screen-reader-text">${post.title}</span> Read More »</a></p>		<div class="entry-content clear"
		itemprop="text"		>
					</div><!-- .entry-content .clear -->
	</div><!-- .post-content -->
</div> <!-- .blog-layout-6 -->
	</article><!-- #post-## -->`;

  const newCardsHtml = NEW_BLOGS.map((b, idx) => generateCardHtml(b, 3100 + idx)).join('\n');

  for (const pageFile of [OUR_BLOG_PATH, CATEGORY_PATH]) {
    let content = await fs.readFile(pageFile, 'utf8');
    // Replace the grid container
    const rowStart = '<div class="ast-row">';
    const idx = content.indexOf(rowStart);
    if (idx !== -1) {
      const insertPos = idx + rowStart.length;
      content = content.slice(0, insertPos) + '\n' + newCardsHtml + content.slice(insertPos);
      await fs.writeFile(pageFile, content, 'utf8');
      console.log(`✅ Updated cards in ${path.basename(pageFile)}`);
    }
  }

  console.log('🎉 All 20 blog posts generated and fully integrated!');
}

main().catch(err => {
  console.error('Fatal error generating blogs:', err);
  process.exit(1);
});
