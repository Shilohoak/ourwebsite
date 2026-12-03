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
  ['2-submissions', '/admin/submissions/'],
  ['3-pages', '/admin/pages/'],
  ['4-posts', '/admin/posts/'],
  ['5-post-edit', '/admin/posts/adult-adhd-symptoms-diagnosis-texas-new-mexico/'],
  ['6-post-new', '/admin/posts/new/'],
  ['7-clicks', '/admin/clicks/'],
  ['8-clicks-page', '/admin/clicks/?path=%2Fabout-us%2F'],
  ['10-assets', '/admin/assets/'],
  ['11-social', '/admin/social/'],
  ['12-profile', '/admin/profile/'],
];
for (const [name, url] of pages) {
  const res = await page.goto(BASE + url, { waitUntil: 'networkidle2', timeout: 60000 });
  const h1 = await page.$eval('h1', (el) => el.textContent).catch(() => '(no h1)');
  console.log(res.status(), url, '-', h1);
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
}

// Every admin page at phone, tablet, laptop and desktop widths: no horizontal page scroll.
for (const [w, h] of [[360, 780], [390, 844], [768, 1024], [1024, 768], [1440, 1000]]) {
  await page.setViewport({ width: w, height: h });
  const bad = [];
  for (const [, url] of pages) {
    await page.goto(BASE + url, { waitUntil: 'networkidle2', timeout: 60000 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 0) bad.push(`${url} (+${overflow}px)`);
  }
  console.log(`${w}px: ${bad.length ? 'overflow on ' + bad.join(', ') : 'no horizontal overflow'}`);
}

// Phone: the menu button opens the drawer, and a nav link closes it after navigating.
await page.setViewport({ width: 390, height: 844 });
await page.goto(`${BASE}/admin/`, { waitUntil: 'networkidle2' });
const navX = () => page.$eval('#admin-nav', (el) => Math.round(el.getBoundingClientRect().left));
const closedX = await navX();
await page.click('button[aria-controls="admin-nav"]');
await new Promise((r) => setTimeout(r, 350));
const openX = await navX();
await page.screenshot({ path: path.join(OUT, '12-mobile-drawer.png') });
await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.click('#admin-nav a[href="/admin/posts/"]')]);
await new Promise((r) => setTimeout(r, 350));
console.log(`mobile drawer: closed at ${closedX}px, opened at ${openX}px, after navigating at ${await navX()}px`);
await page.screenshot({ path: path.join(OUT, '13-mobile-posts.png') });
await page.goto(`${BASE}/admin/`, { waitUntil: 'networkidle2' });
await page.screenshot({ path: path.join(OUT, '14-mobile-overview.png'), fullPage: true });

console.log(errors.length ? `console errors:\n${errors.join('\n')}` : 'no console errors');
await browser.close();
