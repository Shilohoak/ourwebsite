const puppeteer = require('puppeteer-core');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const pages = [
  { name: 'about', url: 'https://shilohoak.health/about-us/' },
  { name: 'sessions', url: 'https://shilohoak.health/live-online-sessions/' },
  { name: 'portal', url: 'https://shilohoak.health/customer-cabinet/' },
  { name: 'contact', url: 'https://shilohoak.health/contact-us/' },
  { name: 'assessment', url: 'https://shilohoak.health/personal-assessment/' },
  { name: 'blog', url: 'https://shilohoak.health/our-blog/' },
];

async function main() {
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  for (const p of pages) {
    console.log(`Navigating to ${p.name} (${p.url})...`);
    try {
      await page.goto(p.url, { waitUntil: 'domcontentloaded', timeout: 20000 });
      await new Promise(r => setTimeout(r, 2000));
      await page.screenshot({ path: `live_${p.name}.png`, fullPage: false });
      console.log(`Saved live_${p.name}.png`);
    } catch (e) {
      console.log(`Error on ${p.name}:`, e.message);
    }
  }

  await browser.close();
  console.log('All captured!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
