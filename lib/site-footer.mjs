// The site-wide footer. The mirrored WordPress pages each carry their old footer;
// it is swapped for this one when a page is served, so there is one place to edit.

const LOGO = 'https://res.cloudinary.com/de4eej69n/images/f_auto,q_auto/v1771334534/Logo_299074904/Logo_299074904.png';
export const BOOKING = 'https://secure.helloalma.com/providers/chinwe-ojiyi/';
const PORTAL = 'https://shilohoak.intakeq.com/portal';

const icon = (paths) =>
  `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
const mail = icon('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>');
const phone = icon('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>');

// The two social networks' marks in white, drawn inline so nothing is fetched from them.
const facebook = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false"><path d="M14 8.5V7c0-.7.4-1 1.1-1H17V2.8h-2.7C11.6 2.8 10 4.500 10 7v1.500H7.500V12H10v9.500h4V12h2.800l.4-3.500z"/></svg>';
const instagram = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>';

const column = (title, links) => `<div>
<h2>${title}</h2>
<ul>
${links.map(([label, href]) => `<li><a href="${href}"${href.startsWith('https://') ? ' target="_blank" rel="noopener"' : ''}>${label}</a></li>`).join('\n')}
</ul>
</div>`;

// Closing call to action, shown above the footer on every page.
const BANNER = `<section class="so-banner" aria-labelledby="so-banner-title">
<h2 id="so-banner-title">Your Path to Better Mental Health Starts Here</h2>
<p>Connect with a compassionate provider who listens, understands, and helps you move forward.</p>
<div class="so-banner-actions">
<a class="so-banner-btn so-banner-btn-solid" href="${BOOKING}" target="_blank" rel="noopener">Schedule a consultation</a>
<a class="so-banner-btn" href="tel:+12103389701">(210) 338-9701</a>
</div>
</section>`;

export const SITE_FOOTER = `<link rel="stylesheet" href="/site-footer.css">
${BANNER}
<footer class="so-footer" id="colophon">
<div class="so-footer-wrap so-footer-main">
<div class="so-footer-brand">
<a href="/"><img src="${LOGO}" alt="Shiloh Oak Behavioral Health PLLC" width="1187" height="281" loading="lazy" decoding="async"></a>
<p>Compassionate, flexible mental health care starting at age 6.</p>
</div>
<div class="so-footer-info">
<div class="so-footer-columns">
${column('Services', [
  ['Psychiatric Evaluations', BOOKING],
  ['ADHD Treatment', BOOKING],
  ['Medication Management', BOOKING],
  ['Anxiety &amp; Depression Support', BOOKING],
  ['Eating Disorder Care', BOOKING],
  ['Accommodation Letters', BOOKING],
])}
${column('Explore', [
  ['About Us', '/about-us/'],
  ['Our Blog', '/our-blog/'],
  ['Personal Assessment', '/personal-assessment/'],
  ['Contact Us', '/contact-us/'],
])}
${column('Patients', [
  ['Schedule a consultation', BOOKING],
  ['Patient Portal', PORTAL],
])}
</div>
<div class="so-footer-contact">
<div class="so-footer-pills">
<a class="so-footer-pill" href="mailto:support@shilohoak.health">${mail}support@shilohoak.health</a>
<a class="so-footer-pill" href="tel:+12103389701">${phone}(210) 338-9701</a>
</div>
<div class="so-footer-social">
<a href="https://www.facebook.com/share/18PCb7h5bf/?mibextid=wwXIfr" target="_blank" rel="noopener" aria-label="Shiloh Oak on Facebook">${facebook}</a>
<a href="http://www.instagram.com/shilohoakbh" target="_blank" rel="noopener" aria-label="Shiloh Oak on Instagram">${instagram}</a>
</div>
</div>
<address>Shiloh Oak Behavioral Health PLLC<br>3903 Wiseman Blvd #101B<br>San Antonio, TX 78251</address>
<div class="so-footer-legal">
<a href="/privacy-policy/">Privacy Policy</a>
<a href="/terms-and-conditions/">Terms and Conditions</a>
<span>Copyright &copy; 2026 Shiloh Oak</span>
<span class="so-footer-credit">Design by <a href="https://www.ifeoluwaajetomobi.xyz/" target="_blank" rel="noopener">Ifeoluwa</a></span>
</div>
</div>
</div>
</footer>`;

const OLD_FOOTER = /<footer[^>]*\bid="colophon"[\s\S]*?<\/footer>/;

/** @param {string} html */
export function withSiteFooter(html) {
  return html.replace(OLD_FOOTER, () => SITE_FOOTER);
}
