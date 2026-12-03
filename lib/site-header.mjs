// The site-wide header (the homepage's). Every page gets it when served, so there is one place to edit:
// it replaces both the old WordPress header and the copy baked into the redesigned pages.
import { BOOKING } from './site-footer.mjs';

const HEADER = `<header class="so-header">
<nav class="so-nav" aria-label="Main">
<a class="so-logo" href="/"><img src="https://res.cloudinary.com/de4eej69n/images/f_auto,q_auto/v1771334534/Logo_299074904/Logo_299074904.png" alt="Shiloh Oak Behavioral Health, home" width="1187" height="281" /></a>
<ul class="so-nav-links"><li><a href="/">Home</a></li><li><a href="/about-us/">About Us</a></li><li><a href="/live-online-sessions/">Sessions</a></li><li><a href="/personal-assessment/">Assessment</a></li><li><a href="/our-blog/">Blog</a></li><li><a href="/contact-us/">Contact</a></li></ul>
<div class="so-nav-right">
<a class="so-phone" href="tel:+12103389701" aria-label="Call (210) 338-9701"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg></a>
<a class="so-pill" href="https://shilohoak.intakeq.com/portal"><svg class="so-ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="4"/><path d="M4.5 21c0-4 3.4-6.5 7.500-6.500s7.500 2.500 7.500 6.500"/></svg>Patient Portal</a>
</div>
<details class="so-menu">
<summary aria-label="Menu"><span></span><span></span><span></span></summary>
<ul><li><a href="/">Home</a></li><li><a href="/about-us/">About Us</a></li><li><a href="/live-online-sessions/">Psychiatric Sessions</a></li><li><a href="/personal-assessment/">Personal Assessment</a></li><li><a href="/our-blog/">Our Blog</a></li><li><a href="/contact-us/">Contact Us</a></li><li><a href="${BOOKING}" target="_blank" rel="noopener">Schedule a consultation</a></li><li><a href="https://shilohoak.intakeq.com/portal"><svg class="so-ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="4"/><path d="M4.5 21c0-4 3.4-6.5 7.500-6.500s7.500 2.500 7.500 6.500"/></svg>Patient Portal</a></li><li><a href="tel:+12103389701">Call (210) 338-9701</a></li></ul>
</details>
</nav>
</header>`;

const WORDPRESS_HEADER = /<header\b[^>]*\bid="masthead"[\s\S]*?<\/header>(?:<!-- #masthead -->)?/;
const OWN_HEADER = /<header class="so-header[^"]*">[\s\S]*?<\/header>/;
// The old header's slide-out menu, which sits just before the footer.
const WORDPRESS_DRAWER = /<div id="ast-mobile-popup-wrapper">[\s\S]*?(?=<footer\b)/;
const STYLES = '<link rel="stylesheet" href="/site-home.css" />';

/**
 * @param {string} html
 * @param {string} slug the page being served, to mark the current menu item
 */
export function withSiteHeader(html, slug) {
  // Over a photo (homepage, About, Sessions) or a post's patterned title area the header floats;
  // elsewhere it takes its own patterned strip.
  const floats = html.includes('class="so-hero"') || html.includes('class="art-hero"');
  const section = slug.startsWith('category/') || slug.startsWith('author/') ? 'our-blog' : slug;
  let header = HEADER;
  if (section) header = header.split(`<a href="/${section}/">`).join(`<a href="/${section}/" aria-current="page">`);
  if (!floats) header = header.replace('class="so-header"', 'class="so-header so-header-solid"');
  const own = OWN_HEADER.test(html) ? OWN_HEADER : WORDPRESS_HEADER;
  const page = html.replace(own, () => header).replace(WORDPRESS_DRAWER, '');
  return page.includes('href="/site-home.css"') ? page : page.replace('</head>', () => `${STYLES}\n</head>`);
}
