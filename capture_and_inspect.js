const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Navigating to live site https://shilohoak.health/ ...');
  try {
    await page.goto('https://shilohoak.health/', { waitUntil: 'networkidle2', timeout: 30000 });
  } catch (e) {
    console.log('Live site navigation timeout or error:', e.message);
  }

  // Get live logo src
  const liveLogoSrc = await page.evaluate(() => {
    const img = document.querySelector('.custom-logo');
    return img ? (img.currentSrc || img.src) : null;
  });
  console.log('Live logo currentSrc:', liveLogoSrc);

  // Take screenshot of live home page top
  await page.screenshot({ path: 'live_home_top.png', clip: { x: 0, y: 0, width: 1440, height: 1800 } });
  console.log('Saved live_home_top.png');

  // Also take full screenshot of live home
  await page.screenshot({ path: 'live_home_full.png', fullPage: true });
  console.log('Saved live_home_full.png');

  // Navigate to local home http://localhost:5671/
  console.log('Navigating to local site http://localhost:5671/ ...');
  await page.goto('http://localhost:5671/', { waitUntil: 'networkidle2', timeout: 15000 });
  await page.screenshot({ path: 'local_home_top.png', clip: { x: 0, y: 0, width: 1440, height: 1800 } });
  console.log('Saved local_home_top.png');
  await page.screenshot({ path: 'local_home_full.png', fullPage: true });
  console.log('Saved local_home_full.png');

  await browser.close();
  console.log('Done!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
