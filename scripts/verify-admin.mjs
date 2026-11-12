// Headless check of the admin: signs in with ADMIN_PASSWORD, opens every admin page,
// records console errors and saves screenshots.
// Usage: node --env-file=.env.local scripts/verify-admin.mjs [baseUrl] [outDir]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.argv[2] || 'http://localhost:3100';
const OUT = process.argv[3] || 'admin-screens';
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({ executablePath: fs.existsSync(CHROME) ? CHROME : EDGE, headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000 });
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(`${page.url()} ${m.text()}`));
page.on('pageerror', (e) => errors.push(`${page.url()} ${e.message}`));

await page.goto(`${BASE}/member-dash/`, { waitUntil: 'networkidle2' });
await page.screenshot({ path: path.join(OUT, '0-login.png') });
await page.type('input[name="email"]', process.env.ADMIN_EMAIL);
await page.type('input[name="password"]', process.env.ADMIN_PASSWORD);
await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.click('form > button')]);
console.log('after login:', page.url());

const pages = [
  ['1-overview', '/admin/'],
  ['2-search-console', '/admin/search-console/'],
  ['3-pages', '/admin/pages/'],
  ['4-posts', '/admin/posts/'],
  ['5-post-edit', '/admin/posts/adult-adhd-symptoms-diagnosis-texas-new-mexico/'],
  ['6-post-new', '/admin/posts/new/'],
  ['7-clicks', '/admin/clicks/'],
  ['8-clicks-page', '/admin/clicks/?path=%2Fabout-us%2F'],
  ['10-assets', '/admin/assets/'],
  ['11-social', '/admin/social/'],
];
for (const [name, url] of pages) {
  const res = await page.goto(BASE + url, { waitUntil: 'networkidle2', timeout: 60000 });
  const h1 = await page.$eval('h1', (el) => el.textContent).catch(() => '(no h1)');
  console.log(res.status(), url, '-', h1);
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
}

// Upload a file to the asset library (Neon Object Storage), load it back, then delete it.
await page.goto(`${BASE}/admin/assets/`, { waitUntil: 'networkidle2' });
const before = await page.$$eval('img[src^="/admin/asset-file/"]', (els) => els.length);
const input = await page.$('input[type="file"]');
await input.uploadFile('public/favicon-96x96.png');
await page.click('form:has(input[type="file"]) button');
await page.waitForFunction((n) => document.querySelectorAll('img[src^="/admin/asset-file/"]').length > n, { timeout: 30000 }, before);
const src = await page.$eval('img[src^="/admin/asset-file/"]', (el) => el.getAttribute('src'));
const fileRes = await page.evaluate(async (u) => {
  const r = await fetch(u);
  return `${r.status} ${r.headers.get('content-type')} ${(await r.arrayBuffer()).byteLength} bytes`;
}, src);
console.log('uploaded asset served:', fileRes);
await page.click(`button[title="Delete"]`);
await page.waitForFunction((n) => document.querySelectorAll('img[src^="/admin/asset-file/"]').length === n, { timeout: 30000 }, before);
console.log('asset deleted, library back to', before);

// Phone width: no horizontal page scroll.
await page.setViewport({ width: 390, height: 844 });
await page.goto(`${BASE}/admin/pages/`, { waitUntil: 'networkidle2' });
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
console.log('mobile horizontal overflow px:', overflow);
await page.screenshot({ path: path.join(OUT, '9-mobile-pages.png') });

console.log(errors.length ? `console errors:\n${errors.join('\n')}` : 'no console errors');
await browser.close();
