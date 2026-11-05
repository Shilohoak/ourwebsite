// Mirrors https://shilohoak.health into this project so the site's real markup,
// CSS, JS, fonts and images are served locally.
//   Run: node scripts/mirror-wp.mjs   (re-run whenever the WordPress site changes)
// Output: public/wp-content, public/wp-includes  (assets, original paths kept)
//         site-html/*.html                       (one document per page)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://shilohoak.health';
const OUT_HTML = path.join(ROOT, 'site-html');
const OUT_PUBLIC = path.join(ROOT, 'public');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36';

const PAGES = [
  '', 'about-us', 'contact-us', 'terms-and-conditions', 'privacy-policy', 'live-online-sessions',
  'free-consultation', 'book-service', 'customer-cabinet', 'personal-assessment', 'our-blog',
  '10-best-mental-health-care-providers-in-texas-new-mexico',
  '10-best-adhd-treatment-consultants-in-texas-new-mexico',
  '10-best-psychiatric-consultants-in-texas-new-mexico-and-why-shiloh-oak-behavioral-health-is-1',
  'category/mental-health', 'author/mastershiloaskweb',
];

// Assets that are only requested at runtime, found by recording live page loads.
const runtimeList = path.join(ROOT, 'scripts/runtime-assets.txt');
const EXTRA_ASSETS = fs.existsSync(runtimeList)
  ? fs.readFileSync(runtimeList, 'utf8').split(/\r?\n/).filter(Boolean)
  : [];

const pageFile = (slug) => path.join(OUT_HTML, (slug || 'index').replace(/\//g, '__') + '.html');

async function get(url, opts = {}) {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(url, { redirect: 'follow', ...opts, headers: { 'user-agent': UA, ...opts.headers } });
      if (r.status >= 500) throw new Error('status ' + r.status);
      return r;
    } catch (e) {
      if (i === 3) throw e;
      await new Promise((res) => setTimeout(res, 800 * (i + 1)));
    }
  }
}

const decodeEntities = (s) => s.replace(/&#0?38;|&amp;/g, '&');

const seen = new Set();
const failed = [];
async function fetchAsset(rawUrl) {
  const url = decodeEntities(rawUrl).split('#')[0];
  const key = url.split('?')[0];
  if (seen.has(key) || !path.extname(new URL(key).pathname)) return; // bare folder URLs are config, not files
  seen.add(key);
  const dest = path.join(OUT_PUBLIC, decodeURIComponent(new URL(url).pathname));
  const r = await get(url).catch((e) => ({ ok: false, status: e.message }));
  if (!r.ok) { failed.push(`${r.status} ${url}`); return; }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (!/\.css$/i.test(key)) {
    fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
    return;
  }
  const css = await r.text();
  const refs = [];
  for (const m of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    if (!/^(data:|#)/.test(m[1])) refs.push(new URL(m[1], url).href);
  }
  for (const m of css.matchAll(/@import\s+['"]([^'"]+)['"]/g)) refs.push(new URL(m[1], url).href);
  fs.writeFileSync(dest, css.replaceAll(ORIGIN + '/', '/'));
  for (const ref of refs) if (ref.startsWith(ORIGIN)) await fetchAsset(ref);
}

function findAssets(html) {
  const flat = html.replace(/\\\//g, '/').replace(/&quot;|&#0?34;/g, '"');
  const urls = flat.match(/https?:\/\/shilohoak\.health\/(?:wp-content|wp-includes)\/[^\s"'()<>\\,]+/g) || [];
  return [...new Set(urls.map((u) => (u.includes('?') ? u : u.split('&')[0])))]; // drop trailing HTML entities
}

// Descriptions for images that have none, or a meaningless one. Matched by filename.
const IMAGE_ALT = {
  'Frame-4.svg': 'Video preview: a smiling woman in headphones waves during an online session, next to a family quote: "Finding help for 8-year-old\'s ADHD felt overwhelming until Shiloh Oak. The compassionate approach and flexible scheduling made all the difference for families too."',
  'young-people-with-books-posing': 'Three young adults sitting together on a green sofa, smiling and talking over their books',
  'Frame-6': 'Chinwe A. Ojiyi, founder of Shiloh Oak, smiling in a tan blazer with her arms crossed',
  'ChatGPT-Image-Aug-9-2025': 'Chinwe A. Ojiyi talking with a patient, seated either side of a small table in a bright office',
};

const INSURERS = 'Aetna, UnitedHealthcare, Cigna, Quest Behavioral Health, Optum Health, and BlueCross BlueShield of Texas.';

// Rewrites markup outside <script> blocks only.
const outsideScripts = (html, fn) => html
  .split(/(<script\b[\s\S]*?<\/script>)/i)
  .map((part, i) => (i % 2 ? part : fn(part)))
  .join('');

function fixHeadings(html) {
  const hasH1 = /<h1\b/i.test(html);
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

  html = html.replace(/name="g-recaptcha-hidden"/g, 'name="g-recaptcha-hidden" aria-hidden="true" tabindex="-1"');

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

  // Protocol-relative URLs would fall back to http on a local preview.
  html = html.replace(/(["'])\/\/embed\.typeform\.com/g, '$1https://embed.typeform.com');

  // Form backends live in WordPress; see public/site-forms.js.
  html = html.replace('</body>', '<script src="/site-forms.js" defer></script>\n<script src="/site-a11y.js" defer></script>\n</body>');

  return removeDeadDomain(html.replace(/@@HELD(\d+)@@/g, (_, i) => held[+i]));
}

async function main() {
  fs.rmSync(OUT_HTML, { recursive: true, force: true });
  fs.mkdirSync(OUT_HTML, { recursive: true });
  const assets = new Set(EXTRA_ASSETS);

  for (const slug of PAGES) {
    const r = await get(`${ORIGIN}/${slug}${slug ? '/' : ''}`);
    if (!r.ok) throw new Error(`${slug}: ${r.status}`);
    const html = await r.text();
    findAssets(html).forEach((a) => assets.add(a));
    fs.writeFileSync(pageFile(slug), transform(html, slug));
    console.log('page', slug || '/', html.length);
  }

  const nfHtml = await (await get(`${ORIGIN}/this-page-does-not-exist/`)).text();
  findAssets(nfHtml).forEach((a) => assets.add(a));
  fs.writeFileSync(path.join(OUT_HTML, '_404.html'), transform(nfHtml));

  // Floating contact widget: its iframe document and its configuration.
  const domain = 's-protocol-bit-assist-shilohoak.health';
  const frame = await (await get(`${ORIGIN}/wp-json/bit-assist/v1/iframe?clientDomain=${domain}`)).text();
  findAssets(frame).forEach((a) => assets.add(a));
  fs.writeFileSync(path.join(OUT_HTML, '_bit-assist-iframe.html'), frame
    .replaceAll(ORIGIN + '/', '/')
    .replace('lang="en_US"', 'lang="en-US"')
    .replace('<title>Bit Assist Widget</title>', '<title>Contact options</title>')
    .replace('<button id="widgetBubble">', '<button id="widgetBubble" aria-label="Contact options">')
    .replace('alt="Widget Icon"', 'alt=""'));
  const widget = await (await get(`${ORIGIN}/wp-json/bit-assist/v1/bitAssistWidget`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ domain: ORIGIN }),
  })).text();
  findAssets(widget).forEach((a) => assets.add(a));
  fs.writeFileSync(
    path.join(OUT_HTML, '_bit-assist-widget.json'),
    widget.replace(/https?:\\\/\\\/shilohoak\.health\\\//g, '\\/'),
  );

  const list = [...assets];
  let i = 0;
  await Promise.all(Array.from({ length: 8 }, async () => {
    while (i < list.length) await fetchAsset(list[i++]);
  }));
  console.log('assets', seen.size, 'failed', failed.length);
  failed.forEach((f) => console.log('  FAILED', f));
}

main().catch((e) => { console.error(e); process.exit(1); });
