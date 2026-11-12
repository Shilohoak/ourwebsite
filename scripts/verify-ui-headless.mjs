import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const browserPath = fs.existsSync(EDGE_PATH) ? EDGE_PATH : CHROME_PATH;

async function checkPage(page, url, name) {
  const errors = [];
  const failedRequests = [];

  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  page.on('requestfailed', req => {
    failedRequests.push(`${req.method()} ${req.url()} - ${req.failure()?.errorText}`);
  });

  console.log(`\nNavigating to ${url}...`);
  const t0 = performance.now();
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
  const loadTime = Math.round(performance.now() - t0);

  // Take screenshot
  const screenshotPath = `verify_${name}.png`;
  await page.screenshot({ path: screenshotPath });

  console.log(`✅ Loaded ${name} in ${loadTime}ms (Screenshot: ${screenshotPath})`);
  console.log(`   Console errors: ${errors.length === 0 ? 'None' : errors.join('; ')}`);
  console.log(`   Failed requests: ${failedRequests.length === 0 ? 'None' : failedRequests.join('; ')}`);
}

async function main() {
  const browser = await puppeteer.launch({
    executablePath: browserPath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await checkPage(page, 'http://localhost:3000/', 'home');
  await checkPage(page, 'http://localhost:3000/about-us/', 'about');
  await checkPage(page, 'http://localhost:3000/contact-us/', 'contact');

  await browser.close();
  console.log('\nUI Verification Finished Successfully!');
}

main().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
