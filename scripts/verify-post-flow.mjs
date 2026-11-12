// End-to-end check against a production server (`next build && next start`):
// creates a throwaway post in the admin, confirms the cached public pages update, edits it, deletes it.
// Usage: node --env-file=.env.local scripts/verify-post-flow.mjs [baseUrl]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = process.argv[2] || 'http://localhost:3200';
const SLUG = 'zz-admin-flow-test';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const ok = (cond, msg) => console.log(`${cond ? 'PASS' : 'FAIL'} ${msg}`) || cond;
const get = async (path) => {
  const res = await fetch(BASE + path, { cache: 'no-store' });
  return { status: res.status, body: await res.text() };
};

const browser = await puppeteer.launch({ executablePath: fs.existsSync(CHROME) ? CHROME : EDGE, headless: true });
const page = await browser.newPage();
page.on('dialog', (d) => d.accept()); // the delete confirmation

await page.goto(`${BASE}/member-dash/`, { waitUntil: 'networkidle2' });
await page.type('input[name="email"]', process.env.ADMIN_EMAIL);
await page.type('input[name="password"]', process.env.ADMIN_PASSWORD);
await Promise.all([page.waitForNavigation(), page.click('form > button')]);

// Warm the caches first so the test proves they are invalidated.
ok((await get(`/${SLUG}/`)).status === 404, 'test post does not exist yet');
await get('/our-blog/');
await get('/sitemap.xml');

// Replaces the editor's content: select all inside the editor, then type.
async function writeContent(text) {
  await page.click('.tiptap');
  await page.keyboard.down('Control');
  await page.keyboard.press('KeyA');
  await page.keyboard.up('Control');
  await page.keyboard.type(text);
}

// Create: the slug comes from the title, like WordPress.
await page.goto(`${BASE}/admin/posts/new/`, { waitUntil: 'networkidle2' });
await page.type('input[name="title"]', 'ZZ Admin flow test');
await page.select('select[name="status"]', 'published');
await writeContent('First version of the flow test. It explains how the admin publishes posts.');
await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.click('aside button[class*="w-full"]')]);
ok(page.url().includes(`/admin/posts/${SLUG}/?saved=1`), `created with generated slug, redirected to ${page.url()}`);

let pub = await get(`/${SLUG}/`);
ok(pub.status === 200 && pub.body.includes('First version of the flow test.'), 'new post page is live');
ok(/<meta name="description" content="First version of the flow test/.test(pub.body), 'meta description generated from the content');
const blog = (await get('/our-blog/')).body;
ok(blog.includes(`/${SLUG}/`) && blog.includes('First version of the flow test.'), 'blog listing shows the new post with a generated excerpt');
ok((await get('/sitemap.xml')).body.includes(`/${SLUG}/`), 'sitemap lists the new post');

// A second post with the same title gets "-2", like WordPress.
await page.goto(`${BASE}/admin/posts/new/`, { waitUntil: 'networkidle2' });
await page.type('input[name="title"]', 'ZZ Admin flow test');
await writeContent('Duplicate title check.');
await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.click('aside button[class*="w-full"]')]);
ok(page.url().includes(`/admin/posts/${SLUG}-2/`), `duplicate title got a unique slug: ${page.url()}`);

// Edit
await page.goto(`${BASE}/admin/posts/${SLUG}/`, { waitUntil: 'networkidle2' });
await writeContent('Second version after an edit.');
await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.click('aside button[class*="w-full"]')]);
// Route handler revalidation applies on the next visit; the first may still serve the old copy.
await get(`/${SLUG}/`);
pub = await get(`/${SLUG}/`);
ok(pub.body.includes('Second version after an edit.') && !pub.body.includes('First version'), 'edited content is live');

// Delete
await page.goto(`${BASE}/admin/posts/`, { waitUntil: 'networkidle2' });
for (let i = 0; i < 2; i++) {
  await page.goto(`${BASE}/admin/posts/`, { waitUntil: 'networkidle2' });
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.click(`button[title="Delete post"] svg[aria-label^="Delete ZZ"]`)]);
}
ok(page.url().includes('deleted='), 'deleted from the posts list');
await get(`/${SLUG}/`);
ok((await get(`/${SLUG}/`)).status === 404, 'deleted post page returns 404');
await get('/our-blog/');
ok(!(await get('/our-blog/')).body.includes(`/${SLUG}/`), 'blog listing no longer shows it');
await get('/sitemap.xml');
ok(!(await get('/sitemap.xml')).body.includes(`/${SLUG}/`), 'sitemap no longer lists it');

await browser.close();
