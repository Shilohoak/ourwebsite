const puppeteer = require('puppeteer-core');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Navigating to http://localhost:5671/ ...');
  await page.goto('http://localhost:5671/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));

  await page.screenshot({ path: 'local_home_top_v2.png', clip: { x: 0, y: 0, width: 1440, height: 1800 } });
  console.log('Saved local_home_top_v2.png');

  await page.screenshot({ path: 'local_home_full_v2.png', fullPage: true });
  console.log('Saved local_home_full_v2.png');

  // Also capture about and sessions and blog
  await page.goto('http://localhost:5671/about-us', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'local_about_v2.png' });

  await page.goto('http://localhost:5671/live-online-sessions', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'local_sessions_v2.png' });

  await page.goto('http://localhost:5671/customer-cabinet', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'local_portal_v2.png' });

  await page.goto('http://localhost:5671/contact-us', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'local_contact_v2.png' });

  await page.goto('http://localhost:5671/our-blog', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'local_blog_v2.png' });

  await browser.close();
  console.log('Done capturing local v2!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
