// First-party page view and click tracking for the admin dashboard (/admin/clicks/).
// Sends no cookies or identifiers: only the page path, what was clicked and the device type.
(function () {
  if (navigator.webdriver || /\/admin\//.test(location.pathname)) return;

  var CTA_HREF = /\/(free-consultation|book-service|contact-us|personal-assessment|live-online-sessions|customer-cabinet)\/|^tel:|^mailto:|^sms:|typeform\.com|calendly\.com|helloalma\.com/i;
  var CTA_CLASS = /(^|\s)(elementor-button|ast-button|wp-block-button__link|button|btn|ast-custom-button)(\s|$)/i;

  function send(event) {
    var body = JSON.stringify(event);
    // text/plain keeps sendBeacon a simple request (no CORS preflight).
    var blob = new Blob([body], { type: 'text/plain' });
    if (!(navigator.sendBeacon && navigator.sendBeacon('/api/track/', blob))) {
      fetch('/api/track/', { method: 'POST', body: body, keepalive: true, headers: { 'content-type': 'text/plain' } }).catch(function () {});
    }
  }

  function text(el) {
    var value = el.getAttribute('aria-label') || el.innerText || el.value || el.title || '';
    if (!value) {
      var img = el.querySelector && el.querySelector('img[alt]');
      if (img) value = img.alt;
    }
    return value.replace(/\s+/g, ' ').trim().slice(0, 120);
  }

  var referrer = '';
  try {
    var ref = document.referrer && new URL(document.referrer);
    if (ref && ref.host !== location.host) referrer = ref.host;
  } catch (e) {}

  send({ type: 'view', path: location.pathname, referrer: referrer });

  // Live visitor count: ping while the page is on screen. The ID is random and kept only in memory.
  var pageId = Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
  function ping() {
    if (document.visibilityState === 'visible') send({ type: 'ping', id: pageId });
  }
  ping();
  setInterval(ping, 30000);
  document.addEventListener('visibilitychange', function () {
    send({ type: document.visibilityState === 'visible' ? 'ping' : 'leave', id: pageId });
  });
  window.addEventListener('pagehide', function () {
    send({ type: 'leave', id: pageId });
  });

  document.addEventListener(
    'click',
    function (e) {
      var el = e.target && e.target.closest && e.target.closest('a[href], button, [role="button"], input[type="submit"], input[type="button"]');
      if (!el) return;
      var href = el.getAttribute('href') || '';
      if (href && href.charAt(0) === '#' && href.length < 2) href = '';
      var form = el.closest('form');
      var isSubmit = el.type === 'submit' || (el.tagName === 'BUTTON' && form && !el.type);
      var cta =
        el.hasAttribute('data-cta') ||
        CTA_HREF.test(href) ||
        CTA_CLASS.test(typeof el.className === 'string' ? el.className : '') ||
        Boolean(isSubmit && form);
      send({
        type: 'click',
        path: location.pathname,
        label: text(el) || (isSubmit ? 'Form submit' : href),
        href: href.slice(0, 300),
        cta: cta,
      });
    },
    true,
  );
})();
