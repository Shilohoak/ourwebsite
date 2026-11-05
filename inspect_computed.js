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

  await page.goto('https://shilohoak.health/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await new Promise(r => setTimeout(r, 4000));

  const data = await page.evaluate(() => {
    function getStyles(el) {
      if (!el) return null;
      const s = window.getComputedStyle(el);
      return {
        bg: s.backgroundColor,
        bgImg: s.backgroundImage,
        color: s.color,
        fontSize: s.fontSize,
        fontFamily: s.fontFamily,
        borderRadius: s.borderRadius,
        padding: `${s.paddingTop} ${s.paddingRight} ${s.paddingBottom} ${s.paddingLeft}`,
        boxShadow: s.boxShadow
      };
    }

    const res = {};
    res.body = getStyles(document.body);
    res.siteContent = getStyles(document.querySelector('.site-content') || document.querySelector('#content'));
    res.header = getStyles(document.querySelector('header') || document.querySelector('.site-header'));

    const econs = Array.from(document.querySelectorAll('.elementor-element.e-con--top'));
    res.topSections = econs.map((el, i) => {
      const h = el.querySelector('h1, h2, h3, h4');
      const title = h ? h.innerText : ('Section ' + i);
      return {
        index: i,
        classes: el.className,
        title: title.slice(0, 50),
        styles: getStyles(el),
        childrenCount: el.children.length
      };
    });

    // Also inspect insurance partners section
    const partners = document.querySelector('.elementor-element-32fde8c');
    res.partners = getStyles(partners);
    if (partners) {
      res.partnerCards = Array.from(partners.querySelectorAll('.elementor-widget-image, .elementor-element')).slice(0, 5).map(getStyles);
    }

    // Also inspect our solution vs your results
    const solCards = Array.from(document.querySelectorAll('.elementor-element-745d400 .e-con'));
    res.approachCards = solCards.map(el => ({
      text: el.innerText.slice(0, 30),
      styles: getStyles(el)
    }));

    return res;
  });

  console.log(JSON.stringify(data, null, 2));
  await browser.close();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
