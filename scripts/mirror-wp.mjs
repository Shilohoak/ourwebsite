// Builds site-html/ from wp-source/, the saved original WordPress pages, and
// applies every SEO, accessibility and security fix.
//   Run: node scripts/mirror-wp.mjs
// Works offline. shilohoak.health now serves this site, so it must never be
// used as a source again: the script would be copying its own output.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { SITE_PAGES } from '../lib/site-pages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://shilohoak.health';
const FINAL_HTML = path.join(ROOT, 'site-html');
const OUT_HTML_TMP = path.join(ROOT, 'site-html.tmp');
let OUT_HTML = FINAL_HTML;
const OUT_PUBLIC = path.join(ROOT, 'public');
const SOURCE = path.join(ROOT, 'wp-source');
// The address Vercel serves the site from. shilohoak.health redirects to it.
const SITE_URL = 'https://www.shilohoak.health';

const PAGES = SITE_PAGES;

const pageFile = (slug) => path.join(OUT_HTML, (slug || 'index').replace(/\//g, '__') + '.html');

const decodeEntities = (s) => s.replace(/&#0?38;|&amp;/g, '&');

// Descriptions for images that have none, or a meaningless one. Matched by filename.
const IMAGE_ALT = {
  'Frame-4.svg': 'Video preview: a smiling woman in headphones waves during an online session, next to a family quote: "Finding help for 8-year-old\'s ADHD felt overwhelming until Shiloh Oak. The compassionate approach and flexible scheduling made all the difference for families too."',
  'young-people-with-books-posing': 'Three young adults sitting together on a green sofa, smiling and talking over their books',
  'Frame-6': 'Chinwe A. Ojiyi, founder of Shiloh Oak, smiling in a tan blazer with her arms crossed',
  'ChatGPT-Image-Aug-9-2025': 'Chinwe A. Ojiyi talking with a patient, seated either side of a small table in a bright office',
};

const INSURERS = 'Aetna, UnitedHealthcare, Cigna, Quest Behavioral Health, Optum Health, and BlueCross BlueShield of Texas.';

const SHARE_IMAGE = `${ORIGIN}/wp-content/uploads/2025/08/consultation-photo.jpg`;

// Pages whose WordPress description is missing, too long or has a typo.
const DESCRIPTIONS = {
  '': 'Licensed psychiatric nurse practitioner offering personalized mental health care for individuals and families in Texas and New Mexico. Call (210) 338-9701.',
  'our-blog': 'Mental health guides and provider reviews for Texas and New Mexico from Shiloh Oak Behavioral Health.',
  'category/mental-health': 'Articles on mental health care, ADHD treatment and psychiatric support in Texas and New Mexico from Shiloh Oak Behavioral Health.',
};

const LOCAL_BUSINESS = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  '@id': `${ORIGIN}/#clinic`,
  name: 'Shiloh Oak Behavioral Health PLLC',
  url: `${ORIGIN}/`,
  telephone: '+1-210-338-9701',
  email: 'support@shilohoak.health',
  image: SHARE_IMAGE,
  address: { '@type': 'PostalAddress', streetAddress: '3903 Wiseman Blvd #101B', addressLocality: 'San Antonio', addressRegion: 'TX', postalCode: '78251', addressCountry: 'US' },
  areaServed: [{ '@type': 'State', name: 'Texas' }, { '@type': 'State', name: 'New Mexico' }],
  founder: { '@type': 'Person', name: 'Chinwe A. Ojiyi' },
  sameAs: ['https://www.instagram.com/shilohoakbh', 'https://www.facebook.com/share/18PCb7h5bf/'],
};

function improveSeo(input, slug) {
  // Parts of the WordPress site still listed the previous office. The business
  // address must match everywhere for local search.
  let html = input
    .replace(/9258 Culebra Rd, Suite 110/g, '3903 Wiseman Blvd #101B')
    .replace(/9258%20Culebra%20Rd%2C%20Suite%20110/g, '3903%20Wiseman%20Blvd%20%23101B');

  const description = DESCRIPTIONS[slug];
  if (description) {
    const tag = `<meta name="description" content="${description}" />`;
    html = /<meta name="description"[^>]*>/i.test(html)
      ? html.replace(/<meta name="description"[^>]*>/i, tag)
      : html.replace('</title>', `</title>\n${tag}`);
    html = html.replace(/(<meta (?:property="og:description"|name="twitter:description") content=")[^"]*/g, `$1${description}`);
    if (!/property="og:description"/.test(html)) {
      html = html.replace('</head>', `<meta property="og:description" content="${description}" />\n<meta name="twitter:description" content="${description}" />\n</head>`);
    }
  }

  // Standardized, high-resolution same-domain favicons for Google Search and all browsers.
  const faviconTags = [
    '<link rel="icon" href="/favicon.ico" sizes="any" />',
    '<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />',
    '<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />',
    '<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png" />',
    '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />',
    '<link rel="manifest" href="/site.webmanifest" />',
  ].join('\n');
  html = html
    .replace(/<link\b[^>]*rel=["'](?:(?:shortcut\s+)?icon|apple-touch-icon)["'][^>]*>\s*/gi, '')
    .replace(/<meta\b[^>]*name=["']msapplication-TileImage["'][^>]*>\s*/gi, '')
    .replace('</head>', `${faviconTags}\n</head>`);

  // Link previews on social media and messaging apps need an image.
  if (/rel="canonical"/.test(html) && !/property="og:image"/.test(html)) {
    html = html.replace('</head>', `<meta property="og:image" content="${SHARE_IMAGE}" />\n<meta name="twitter:image" content="${SHARE_IMAGE}" />\n</head>`);
  }

  // Search engines and screen readers need to know where "Read more" goes.
  if (slug === '') {
    html = html.replace(/(elementor-button-text">Read more)(<\/span>)/i, '$1<span class="screen-reader-text"> about Shiloh Oak</span>$2');
  }

  // There is no site search here, so do not advertise one to Google.
  html = html.replace(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi, (tag, jsonStr) => {
    try {
      const data = JSON.parse(jsonStr);
      const graph = data['@graph'] || [data];
      let changed = false;
      for (const item of graph) {
        if (item && item['@type'] === 'WebSite' && item.potentialAction) {
          delete item.potentialAction;
          changed = true;
        }
      }
      return changed ? tag.replace(jsonStr, () => JSON.stringify(data)) : tag;
    } catch {
      return tag;
    }
  });

  if (slug === '') {
    html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(LOCAL_BUSINESS)}</script>\n</head>`);
  }

  // Canonical tags, schema and social tags must name the address that actually
  // serves the page, not one that redirects to it.
  return html
    .replace(/https:\/\/shilohoak\.health/g, SITE_URL)
    .replace(/https:\\\/\\\/shilohoak\.health/g, SITE_URL.replace(/\//g, '\\/'));
}

// Rewrites markup outside <script> blocks only.
const outsideScripts = (html, fn) => html
  .split(/(<script\b[\s\S]*?<\/script>)/i)
  .map((part, i) => (i % 2 ? part : fn(part)))
  .join('');

function fixHeadings(input) {
  // Search engines read the tag itself, so a page's title must be a real h1.
  const html = /<h1\b/i.test(input) ? input : input.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/i, '<h1$1>$2</h1>');
  const hasH1 = true;
  let lastActual = 0;
  let lastLevel = 0;
  return outsideScripts(html, (part) => part.replace(/<h([1-6])\b([^>]*)>([^<]*)/gi, (tag, n, attrs, text) => {
    // Elementor uses headings as decoration for step numbers such as "01."
    if (/^\s*\d+\.\s*$/.test(text)) return `<h${n}${attrs} role="presentation">${text}`;
    const actual = Number(n);
    let level;
    if (lastLevel === 0) level = 1; // the page's first heading is its title
    else if (actual === lastActual) level = lastLevel; // siblings stay level with each other
    else if (actual > lastActual) level = lastLevel + 1; // never skip a level going down
    else level = Math.min(actual, lastLevel);
    lastActual = lastLevel === 0 && !hasH1 ? 1 : actual;
    lastLevel = level;
    return level === actual ? tag : `<h${n}${attrs} role="heading" aria-level="${level}">${text}`;
  }));
}

// Fixed in the HTML so that they work for screen readers without any script.
function improveAccessibility(input, slug) {
  let html = input;

  html = outsideScripts(html, (part) => part.replace(/<img\b[^>]*>/gi, (tag) => {
    const key = Object.keys(IMAGE_ALT).find((name) => tag.includes(name));
    if (!key) return tag;
    const alt = `alt="${IMAGE_ALT[key].replace(/"/g, '&quot;')}"`;
    return /\balt="[^"]*"/.test(tag) ? tag.replace(/\balt="[^"]*"/, alt) : tag.replace('<img', `<img ${alt}`);
  }));

  // One main landmark that covers all page content, which is also the skip link target.
  html = html
    .replace(/<main\b[^>]*id="main"[^>]*>/i, '<div id="main" class="site-main">')
    .replace(/<\/main>/i, '</div>')
    .replace(/<div id="content" class="site-content">/, '<div id="content" class="site-content" role="main" tabindex="-1">');

  if (slug === 'our-blog') {
    html = html.replace(/(<div id="content"[^>]*>)/, '$1<h1 class="screen-reader-text">Our Blog</h1>');
  }

  html = fixHeadings(html);

  // The animated headline is split into single letters, which are read out one by one.
  html = html.replace(/<h1 class="elementor-headline[\s\S]*?<\/h1>/i, (headline) => {
    const plain = headline.match(/elementor-headline-plain-text[^>]*>([^<]*)/)?.[1].trim();
    const rotating = html.match(/rotating_text&quot;:&quot;([^&]*)/)?.[1];
    return plain && rotating ? headline.replace('<h1 ', `<h1 aria-label="${plain} ${rotating}" `) : headline;
  });

  // Logos in the carousel are background images, so the list must also exist as text.
  html = html.replace(/(Our insurance partners:<\/h6>)/gi, `$1<span class="screen-reader-text"> ${INSURERS}</span>`);

  // Footer credit link: 4.45:1 contrast and distinguished by colour alone.
  html = html.replace(/style="color: #008000"/g, 'style="color: #006400;text-decoration:underline"');

  return html;
}

// shilohoak.org has lapsed. Anyone could register it, so nothing may point there:
// its links and mailbox would hand patients to whoever owns it next.
function removeDeadDomain(html) {
  const blank = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  return html
    .replace(/https?:\/\/shilohoak\.org\/free-consult\/?/g, '/free-consultation/')
    .replace(/support@shilohoak\.org/g, 'support@shilohoak.health')
    .replace(/https?:(\\?\/){2}shilohoak\.org\\?\/wp-content\\?\/uploads\\?\/2025\\?\/08\\?\/ChatGPT-Image-Aug-9-2025-06_44_19-PM[^"'\s,&]*/g, '/wp-content/uploads/2025/08/consultation-photo.jpg')
    .replace(/https?:\/\/shilohoak\.org\/wp-content\/uploads\/2025\/08\/download-1png\.png/g, blank)
    .replace(/https?:\\\/\\\/shilohoak\.org\\\//g, '\\/')
    .replace(/https?:\/\/shilohoak\.org\//g, '/');
}

const HIPAA_FORM_NOTICE = `<div class="site-hipaa-notice" role="note" aria-label="Confidentiality and emergency notice">
<p><span class="site-crisis-tag">Emergency Notice</span> <strong>Not for Crisis Care:</strong> This website and form are not monitored 24/7. If you or someone you know is experiencing suicidal thoughts, self-harm, severe psychiatric distress, or a medical emergency, please call or text <strong><a href="tel:988">988</a></strong> to reach the <strong>Suicide &amp; Crisis Lifeline</strong> (24/7 nationwide), call <strong><a href="tel:911">911</a></strong>, or go to the nearest emergency room immediately.</p>
<p><span class="site-phi-tag">HIPAA Notice</span> <strong>Confidentiality Warning:</strong> This form is for general inquiries and non-urgent appointment scheduling requests only. To protect your privacy under federal HIPAA and state regulations, please do not submit confidential psychiatric history, clinical symptom details, or sensitive medical records through this public form. Established patients should communicate clinical information through our secure, HIPAA-compliant patient portal or by calling (210) 338-9701.</p>
</div>`;

const ASSESSMENT_DISCLAIMER = `<div class="site-assessment-disclaimer" role="note" aria-label="Clinical screening disclaimer">
<p style="margin: 0 0 8px 0; font-weight: 700; color: #1b1f29; font-size: 15px;"><strong>Clinical Screening &amp; Educational Disclaimer:</strong></p>
<p style="margin: 0 0 8px 0;">This self-assessment tool is an educational screening questionnaire designed to help you reflect on your mental wellness and determine whether professional psychiatric consultation may be helpful. It is <strong>NOT a diagnostic assessment, clinical psychiatric evaluation, or substitute for professional medical advice</strong>. Completing this questionnaire does not establish a clinician-patient relationship with Shiloh Oak Behavioral Health PLLC or Dr. Chinwe Ojiyi.</p>
<p style="margin: 0; font-size: 12px; color: #5a6072;"><span class="site-crisis-tag">24/7 Crisis Help</span> If you are in crisis or experiencing thoughts of self-harm, please call or text <strong><a href="tel:988">988</a></strong> (Suicide &amp; Crisis Lifeline) or call <strong><a href="tel:911">911</a></strong> immediately.</p>
</div>`;

const FOOTER_CRISIS_NOTICE = `<div class="site-footer-crisis" role="note" aria-label="Crisis lifeline notice">
<p style="margin: 0 0 4px 0;"><strong>24/7 Crisis Support:</strong> If you or a loved one is in distress or experiencing a mental health emergency, please call or text <strong><a href="tel:988">988</a></strong> for the free, confidential Suicide &amp; Crisis Lifeline (US nationwide). For medical emergencies, call <strong><a href="tel:911">911</a></strong>.</p>
<p style="margin: 0; font-size: 11px; opacity: 0.85;">Shiloh Oak Behavioral Health PLLC &bull; Outpatient Psychiatric Practice Licensed in Texas &amp; New Mexico &bull; Adheres to federal HIPAA Privacy &amp; Security Rules and Texas Medical Records Privacy Act (HB 300).</p>
</div>`;

function addHealthCompliance(input, slug) {
  let html = input;

  // Add HIPAA & Crisis Notice before the submit container on all forms
  html = html.replace(/(<div class="wpforms-submit-container"[^>]*>)/g, `${HIPAA_FORM_NOTICE}\n$1`);

  // Add assessment disclaimer on personal assessment page
  if (slug === 'personal-assessment') {
    html = html.replace(/(<div data-tf-live="[^"]*"[^>]*><\/div>)/, `${ASSESSMENT_DISCLAIMER}\n$1`);
  }

  // Add 24/7 crisis banner to footer
  html = html.replace(/(<div class="site-footer-below-section-1[^>]*>)/, `${FOOTER_CRISIS_NOTICE}\n$1`);

  return html;
}

function transform(input, slug) {
  // Keep SEO identifiers pointing at the real domain.
  const held = [];
  const hold = (m) => { held.push(m); return `@@HELD${held.length - 1}@@`; };
  let html = improveAccessibility(input, slug)
    .replace(/<script[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi, hold)
    .replace(/<link[^>]*rel=["']canonical["'][^>]*>/gi, hold)
    .replace(/<meta[^>]*(?:property=["']og:|name=["']twitter:)[^>]*>/gi, hold);

  // Analytics belongs to the production site: a copy must not report into it.
  html = html
    .replace(/<script\b[^>]*\bid=["'](?:google_gtagjs|googlesitekit)[^"']*["'][^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<script\b[^>]*googletagmanager\.com[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<script\b[^>]*google-site-kit[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<link[^>]*googletagmanager\.com[^>]*>/gi, '');

  // Do not advertise the software stack.
  html = html.replace(/<meta name=["']generator["'][^>]*>\s*/gi, '');

  // WordPress-only endpoints that do not exist here.
  html = html.replace(/<link[^>]*rel=["'](?:EditURI|alternate|https:\/\/api\.w\.org\/|shortlink|pingback)["'][^>]*>\s*/gi, '');

  // bit-assist.js calls new URL() on its API base, so it must stay absolute.
  html = html.replace(/"base":"https:\/\/shilohoak\.health\/wp-json\/bit-assist\/v1"/g, '"base":location.origin+"/wp-json/bit-assist/v1"');

  html = html
    .replace(/https?:\\\/\\\/shilohoak\.health\\\//g, '\\/')
    .replace(/https?:\/\/shilohoak\.health\//g, '/')
    .replace(/(["'])https?:\/\/shilohoak\.health\1/g, '$1/$1');

  // Deliberate differences from the live site; must load after all mirrored CSS.
  html = html.replace('</head>', '<link rel="stylesheet" href="/site-overrides.css" />\n</head>');

  // Fonts are self-hosted (see selfHostFonts), which saves connections to two more servers.
  html = html
    .replace(/<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*/gi, '')
    .replace('</title>', '</title>\n<link rel="stylesheet" href="/fonts/fonts.css" />');

  // Bots are handled without a captcha; see lib/contact-mail.mjs.
  html = html
    .replace(/<div class="wpforms-recaptcha-container[^>]*>[\s\S]*?<input[^>]*g-recaptcha-hidden[^>]*>\s*(?:<div class="wpforms-recaptcha-[^>]*><\/div>\s*)?<\/div>/g, '')
    .replace(/<script id="wpforms-recaptcha-js"[^>]*><\/script>\s*/g, '')
    .replace(/<script id="wpforms-recaptcha-js-after">[\s\S]*?<\/script>\s*/g, '');

  // Protocol-relative URLs would fall back to http on a local preview.
  html = html.replace(/(["'])\/\/embed\.typeform\.com/g, '$1https://embed.typeform.com');

  // Form backends live in WordPress; see public/site-forms.js.
  html = html.replace('</body>', '<script src="/site-forms.js" defer></script>\n<script src="/site-a11y.js" defer></script>\n</body>');

  return addHealthCompliance(improveSeo(removeDeadDomain(html.replace(/@@HELD(\d+)@@/g, (_, i) => held[+i])), slug), slug);
}

// Download the fonts the site uses. Roboto is requested by Elementor but never used.
async function selfHostFonts(urls) {
  const dir = path.join(OUT_PUBLIC, 'fonts');
  if (fs.existsSync(path.join(dir, 'fonts.css'))) return;
  fs.mkdirSync(dir, { recursive: true });
  const get = (url) => fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36' } });
  const faces = new Set();
  for (const url of urls) {
    const css = await (await get(url)).text();
    for (const m of css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/g)) {
      if (m[1] === 'latin' || m[1] === 'latin-ext') faces.add(m[2]);
    }
  }
  const out = [];
  for (const face of faces) {
    const src = face.match(/url\((https:[^)]+)\)/)[1];
    const name = path.basename(new URL(src).pathname);
    if (!fs.existsSync(path.join(dir, name))) {
      fs.writeFileSync(path.join(dir, name), Buffer.from(await (await get(src)).arrayBuffer()));
    }
    const local = face.replace(src, `/fonts/${name}`);
    out.push(/font-display/.test(local) ? local : local.replace('{', '{\n  font-display: swap;'));
  }
  fs.writeFileSync(path.join(dir, 'fonts.css'), out.join('\n') + '\n');
  console.log('fonts', out.length, 'faces');
}

const SMALL_LOGOS = /image-11|Frame-13-5|images-LOGO|optum-health|blue_cross/;

// Convert uploads to WebP and point the pages and stylesheets at the new files.
// Originals stay, because schema and social tags refer to them by absolute URL.
async function optimizeImages() {
  const uploads = path.join(OUT_PUBLIC, 'wp-content/uploads');
  const files = fs.readdirSync(uploads, { recursive: true }).map((f) => path.join(uploads, f));
  let before = 0;
  let after = 0;
  for (const file of files) {
    const large = fs.statSync(file).size > 200 * 1024;
    if (!/\.(jpe?g|png)$/i.test(file) && !(large && /\.svg$/i.test(file))) continue;
    const out = file.replace(/\.\w+$/, '.webp');
    await sharp(file, { unlimited: true, limitInputPixels: false })
      .resize({ width: SMALL_LOGOS.test(file) ? 500 : 1920, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(out);
    if (fs.statSync(out).size >= fs.statSync(file).size) { fs.rmSync(out); continue; }
    before += fs.statSync(file).size;
    after += fs.statSync(out).size;
  }
  console.log(`images ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB`);

  const ref = /(?<![\w.])((?:\\?\/)wp-content\\?\/uploads\\?\/[^"'\s,()&<>]+?)\.(?:jpe?g|png|svg)(?!\w)/gi;
  const useWebp = (text) => text.replace(ref, (match, stem) => (
    fs.existsSync(path.join(OUT_PUBLIC, stem.replace(/\\/g, '') + '.webp')) ? `${stem}.webp` : match
  ));
  const css = fs.readdirSync(path.join(uploads, 'elementor/css')).map((f) => path.join(uploads, 'elementor/css', f));
  const html = fs.readdirSync(OUT_HTML).filter((f) => f.endsWith('.html')).map((f) => path.join(OUT_HTML, f));
  for (const file of [...css, ...html]) fs.writeFileSync(file, useWebp(fs.readFileSync(file, 'utf8')));
}

// The hero is a CSS background, which the browser finds late unless told about it.
function preloadHero() {
  const css = fs.readFileSync(path.join(OUT_PUBLIC, 'wp-content/uploads/elementor/css/post-1070.css'), 'utf8');
  const hero = css.match(/https:\/\/res\.cloudinary\.com[^)"']*medium-shot[^)"']*/)?.[0];
  if (!hero) return;
  const file = pageFile('');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('</title>', `</title>\n<link rel="preconnect" href="https://res.cloudinary.com" crossorigin />\n<link rel="preload" as="image" href="${hero}" fetchpriority="high" />`));
}

// Built from the page list, so it never depends on WordPress answering.
function writeSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = PAGES
    .filter((slug) => !slug.startsWith('author/')) // noindex
    .map((slug) => `  <url>\n    <loc>${SITE_URL}/${slug}${slug ? '/' : ''}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`);
  fs.writeFileSync(path.join(OUT_PUBLIC, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  console.log('sitemap', urls.length, 'urls');
}

// WordPress has no featured images set. Files live in public/blog.
const FEATURED_IMAGES = {
  2673: { src: '/blog/mental-health.webp', alt: 'Two women talking on a sofa at home, one holding a glass', position: 'center', excerpt: 'Finding the right mental health care provider can feel overwhelming, especially when you want someone who truly understands your unique needs.' },
  2666: { src: '/blog/adhd.webp', alt: 'Three young adults sitting together on a green sofa, smiling and talking over their books', position: 'center', excerpt: 'ADHD is more than a buzzword. It is a lived experience that can affect focus, organization, emotional regulation, and daily functioning.' },
  2651: { src: '/blog/psychiatric.webp', alt: 'Chinwe A. Ojiyi, founder of Shiloh Oak, smiling in a tan blazer with her arms crossed', position: 'top', excerpt: 'Searching for the right psychiatric care can feel overwhelming, especially when your wellness is at stake.' },
};

function addFeaturedImages(input) {
  let html = input;
  for (const [id, { src, alt, position, excerpt }] of Object.entries(FEATURED_IMAGES)) {
    const style = `object-position:${position}`;
    // Listing cards. The title beside the image names the same link, so the image stays silent.
    html = html.replace(
      new RegExp(`(id="post-${id}"[\\s\\S]*?<div class="ast-blog-featured-section post-thumb ast-blog-single-element">)(</div>[\\s\\S]*?</h2>)`),
      `$1<img class="site-post-card-image" src="${src}" alt="" width="900" height="600" loading="lazy" decoding="async" style="${style}" />$2<p class="site-post-excerpt">${excerpt}</p>`,
    );
    // The post itself, not the related-posts cards it also lists.
    if (new RegExp(`class="post-${id} [^"]*ast-article-single"`).test(html)) {
      html = html.replace(
        /(<header class="entry-header ast-no-thumbnail">[\s\S]*?<\/header>)/,
        `$1<img class="site-post-hero" src="${src}" alt="${alt}" width="900" height="600" fetchpriority="high" style="${style}" />`,
      );
    }
  }
  return html;
}

// Steps that work on the finished pages and need no network.
function finalizePages() {
  for (const file of fs.readdirSync(OUT_HTML).filter((f) => f.endsWith('.html'))) {
    const target = path.join(OUT_HTML, file);
    const html = fs.readFileSync(target, 'utf8');
    if (!/site-post-(hero|card-image)/.test(html)) fs.writeFileSync(target, addFeaturedImages(html));
  }
  writeSitemap();
}

async function main() {
  if (!fs.existsSync(SOURCE)) throw new Error('wp-source/ is missing');

  // Keep the previous pages until the new build has completely succeeded.
  fs.rmSync(OUT_HTML_TMP, { recursive: true, force: true });
  fs.mkdirSync(OUT_HTML_TMP, { recursive: true });
  OUT_HTML = OUT_HTML_TMP;

  const fontUrls = new Set();
  for (const slug of PAGES) {
    const html = fs.readFileSync(path.join(SOURCE, path.basename(pageFile(slug))), 'utf8');
    for (const m of html.matchAll(/href=['"](https:\/\/fonts\.googleapis\.com\/css[^'"]+)['"]/g)) {
      if (!/family=Roboto/.test(m[1])) fontUrls.add(decodeEntities(m[1]));
    }
    fs.writeFileSync(pageFile(slug), transform(html, slug));
  }
  fs.writeFileSync(path.join(OUT_HTML, '_404.html'), transform(fs.readFileSync(path.join(SOURCE, '_404.html'), 'utf8')));

  // Floating contact widget: saved copies of what the WordPress plugin served.
  for (const name of ['_bit-assist-iframe.html', '_bit-assist-widget.json']) {
    fs.copyFileSync(path.join(FINAL_HTML, name), path.join(OUT_HTML, name));
  }

  await selfHostFonts(fontUrls);
  await optimizeImages();
  preloadHero();
  finalizePages();

  fs.rmSync(FINAL_HTML, { recursive: true, force: true });
  fs.renameSync(OUT_HTML_TMP, FINAL_HTML);
  console.log('built', PAGES.length, 'pages');
}

main().catch((e) => { console.error(e); process.exit(1); });
