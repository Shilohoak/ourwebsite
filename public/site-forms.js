// The site's forms originally submitted to WordPress, which this copy does not
// include. The contact form and our consultation form (scripts/consult-form.mjs)
// post to /api/contact. Comment forms are not connected, so they say so rather
// than dropping the visitor's message.
(function () {
  var PHONE = '(210) 338-9701';

  // Only pages with a form need the bot check.
  if (document.querySelector('.wpforms-form, .so-form')) {
    import('/botid-init.mjs').catch(function (error) { console.warn('Bot check did not load', error); });
  }
  var NOT_CONNECTED = 'This form is not connected yet, so your message was not sent. Please call ' + PHONE + '.';
  var SEND_FAILED = 'Sorry, your message could not be sent. Please try again or call ' + PHONE + '.';
  var SUCCESS = {
    contact: {
      title: 'Message sent',
      text: 'Thank you for contacting us. We will reply to you by email or phone shortly.',
    },
    consultation: {
      title: 'Consultation request received',
      text: 'Thank you for reaching out. We will contact you shortly to arrange your consultation.',
    },
  };

  // Invisible bot check (see lib/contact-mail.mjs). It starts when the visitor
  // begins using the form, so it is normally finished before they press send.
  var MIN_FORM_TIME = 3200;
  var proof = null;
  var proofStarted = 0;

  // Behavioral telemetry to distinguish human visitors from AI agents, headless browsers and bots
  var telemetry = {
    mouseMoves: 0,
    keystrokes: 0,
    touches: 0,
    trustedEvents: 0,
    firstInteraction: 0,
  };

  function trackEvent(e) {
    if (!telemetry.firstInteraction) telemetry.firstInteraction = Date.now();
    if (e && e.isTrusted) telemetry.trustedEvents++;
  }

  document.addEventListener('mousemove', function (e) {
    trackEvent(e);
    telemetry.mouseMoves++;
  }, { passive: true });

  document.addEventListener('touchstart', function (e) {
    trackEvent(e);
    telemetry.touches++;
  }, { passive: true });

  document.addEventListener('keydown', function (e) {
    trackEvent(e);
    if (e.target && e.target.closest && e.target.closest('.wpforms-form, .so-form')) {
      telemetry.keystrokes++;
      startProof();
    }
  }, { passive: true });

  function checkAutomation() {
    try {
      if (navigator.webdriver) return true;
      if (window.__nightmare || window._phantom || window.callPhantom) return true;
      if (window.__selenium_unwrapped || window.__webdriver_evaluate || window.__driver_evaluate) return true;
      if (document.documentElement && document.documentElement.getAttribute('webdriver')) return true;
      if (window.navigator && window.navigator.userAgent && /HeadlessChrome|PhantomJS|Electron/i.test(window.navigator.userAgent)) return true;
    } catch (err) {}
    return false;
  }

  function injectDecoys() {
    var forms = document.querySelectorAll('.wpforms-form, .so-form');
    forms.forEach(function (form) {
      if (!form || form.querySelector('._sh_trap')) return;
      var trap = document.createElement('div');
      trap.className = '_sh_trap';
      trap.style.cssText = 'position:absolute!important;left:-9999px!important;top:-9999px!important;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important;';
      trap.setAttribute('aria-hidden', 'true');

      var decoy1 = document.createElement('input');
      decoy1.type = 'text';
      decoy1.name = 'sh_contact_site';
      decoy1.tabIndex = -1;
      decoy1.autocomplete = 'off';

      var decoy2 = document.createElement('input');
      decoy2.type = 'text';
      decoy2.name = 'sh_contact_organization';
      decoy2.tabIndex = -1;
      decoy2.autocomplete = 'off';

      trap.appendChild(decoy1);
      trap.appendChild(decoy2);
      form.appendChild(trap);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectDecoys);
  } else {
    injectDecoys();
  }

  function decoyFilled(form) {
    var site = form.querySelector('[name="sh_contact_site"]');
    var org = form.querySelector('[name="sh_contact_organization"]');
    return Boolean((site && site.value) || (org && org.value));
  }

  function leadingZeroBits(bytes) {
    var bits = 0;
    for (var i = 0; i < bytes.length; i++) {
      if (bytes[i] === 0) { bits += 8; continue; }
      return bits + Math.clz32(bytes[i]) - 24;
    }
    return bits;
  }

  function solve(challenge) {
    var encoder = new TextEncoder();
    var next = 0;
    function batch() {
      var tries = [];
      for (var i = 0; i < 512; i++, next++) {
        tries.push((function (nonce) {
          return crypto.subtle.digest('SHA-256', encoder.encode(challenge.salt + ':' + nonce)).then(function (hash) {
            return leadingZeroBits(new Uint8Array(hash)) >= challenge.bits ? String(nonce) : null;
          });
        })(next));
      }
      return Promise.all(tries).then(function (results) {
        var found = results.filter(function (nonce) { return nonce !== null; })[0];
        return found !== undefined ? found : batch();
      });
    }
    return batch().then(function (nonce) {
      return { salt: challenge.salt, issued: challenge.issued, signature: challenge.signature, nonce: nonce };
    });
  }

  function startProof() {
    if (proof) return proof;
    proofStarted = Date.now();
    proof = fetch('/api/contact/challenge/', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('challenge unavailable');
        return res.json();
      })
      .then(solve);
    proof.catch(function () { proof = null; });
    return proof;
  }

  function afterMinimumTime(value) {
    var wait = MIN_FORM_TIME - (Date.now() - proofStarted);
    return new Promise(function (resolve) { setTimeout(function () { resolve(value); }, Math.max(wait, 0)); });
  }

  document.addEventListener('focusin', function (event) {
    trackEvent(event);
    if (event.target.closest && event.target.closest('.wpforms-form, .so-form')) startProof();
  });

  function showNotice(form, text) {
    var notice = form.querySelector('.site-form-notice');
    if (!notice) {
      notice = document.createElement('div');
      notice.className = 'site-form-notice wpforms-error-container';
      notice.setAttribute('role', 'alert');
      notice.style.cssText = 'margin:12px 0;padding:12px 14px;border:1px solid #d63637;border-radius:4px;color:#d63637;background:#fff;';
      form.appendChild(notice);
    }
    notice.textContent = text;
    notice.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  function value(form, name) {
    var field = form.querySelector('[name="' + name + '"]');
    return field ? field.value : '';
  }

  // WPForms renders a hidden trap field whose number changes between builds.
  function honeypot(form) {
    var known = ['0', '1', '2', '3'];
    var filled = '';
    form.querySelectorAll('[name^="wpforms[fields]["]').forEach(function (field) {
      var id = field.name.match(/^wpforms\[fields\]\[(\d+)\]/)[1];
      if (known.indexOf(id) === -1 && field.value) filled = field.value;
    });
    return filled;
  }

  // The Contact page's WPForms form.
  function contactFields(form) {
    return {
      form: 'contact',
      firstName: value(form, 'wpforms[fields][0][first]'),
      lastName: value(form, 'wpforms[fields][0][last]'),
      email: value(form, 'wpforms[fields][1]'),
      subject: value(form, 'wpforms[fields][3]'),
      message: value(form, 'wpforms[fields][2]'),
      honeypot: honeypot(form),
    };
  }

  // Our consultation form. Phone and services travel inside the message.
  function consultFields(form) {
    var services = [].map.call(form.querySelectorAll('[name="services"]:checked'), function (box) { return box.value; });
    return {
      form: 'consultation',
      firstName: value(form, 'firstName'),
      lastName: value(form, 'lastName'),
      email: value(form, 'email'),
      subject: value(form, 'subject'),
      message: 'Phone: ' + value(form, 'phone') + '\nServices: ' + services.join(', ') + '\n\n' + value(form, 'message'),
    };
  }

  // At least one service has to be ticked; the browser shows the message.
  function checkServices(form) {
    var first = form.querySelector('[name="services"]');
    if (!first) return;
    first.setCustomValidity(form.querySelector('[name="services"]:checked') ? '' : 'Please select at least one service.');
  }
  document.querySelectorAll('.so-form').forEach(function (form) {
    checkServices(form);
    form.addEventListener('change', function () { checkServices(form); });
  });

  // Shown in place of a sent form. White, so it reads on light and dark page sections.
  var SUCCESS_CSS =
    '.so-success{margin:12px 0;padding:36px 24px;text-align:center;background:#fff;border:1px solid #dbe5dc;border-radius:12px}' +
    '.so-success svg{display:block;margin:0 auto 18px;width:64px;height:64px;padding:16px;border-radius:50%;background:#e8f1e9;color:#3f5d47}' +
    '.so-success h3.so-success-title{margin:0 0 8px;padding:0;font-size:22px;line-height:1.3;font-weight:600;color:#3f5d47}' +
    '.so-success p.so-success-text{margin:0 auto;max-width:420px;font-size:16px;line-height:1.6;color:#4b5a50}' +
    '.so-success p.so-success-help{margin:16px auto 0;font-size:14px;line-height:1.6;color:#6b776f}' +
    '.so-success p.so-success-help a{color:#3f5d47;font-weight:600;text-decoration:underline}';

  function successPanel(copy) {
    if (!document.getElementById('so-success-css')) {
      var style = document.createElement('style');
      style.id = 'so-success-css';
      style.textContent = SUCCESS_CSS;
      document.head.appendChild(style);
    }
    var panel = document.createElement('div');
    panel.className = 'so-success';
    panel.setAttribute('role', 'status');
    panel.setAttribute('tabindex', '-1'); // so focus can move to it
    panel.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' +
      '<h3 class="so-success-title"></h3><p class="so-success-text"></p>' +
      '<p class="so-success-help">Need us sooner? Call <a href="tel:+12103389701">' + PHONE + '</a>.</p>';
    panel.querySelector('h3').textContent = copy.title;
    panel.querySelector('.so-success-text').textContent = copy.text;
    return panel;
  }

  function sendContact(form) {
    var button = form.querySelector('[type=submit]');
    button.disabled = true;
    button.textContent = button.getAttribute('data-alt-text') || 'Sending...';

    var duration = telemetry.firstInteraction ? (Date.now() - telemetry.firstInteraction) : (Date.now() - proofStarted);
    var fields = form.matches('.so-form') ? consultFields(form) : contactFields(form);

    startProof().then(afterMinimumTime).then(function (solved) {
      return fetch('/api/contact/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          form: fields.form,
          firstName: fields.firstName,
          lastName: fields.lastName,
          email: fields.email,
          subject: fields.subject,
          message: fields.message,
          honeypot: fields.honeypot,
          decoy: decoyFilled(form),
          proof: solved,
          telemetry: {
            dur: duration,
            mm: telemetry.mouseMoves,
            ks: telemetry.keystrokes,
            ts: telemetry.touches,
            tr: telemetry.trustedEvents,
            wd: checkAutomation(),
          },
        }),
      });
    })
      .then(function (res) {
        return res.json().then(function (data) { return { ok: res.ok, error: data.error }; });
      })
      .catch(function () { return { ok: false }; })
      .then(function (result) {
        if (result.ok) {
          var done = successPanel(SUCCESS[fields.form]);
          form.replaceWith(done);
          done.focus({ preventScroll: true }); // moves screen readers to the confirmation
          done.scrollIntoView({ block: 'center', behavior: 'smooth' });
          return;
        }
        button.disabled = false;
        button.textContent = button.getAttribute('data-submit-text') || 'Send Message';
        proof = null; // each check works once, so a retry needs a new one
        showNotice(form, SEND_FAILED);
      });
  }

  // Clicking Send blurs the last field, which clears its error and moves the button
  // up mid-click, so the click misses. Keep focus in place until the click is done.
  document.addEventListener('mousedown', function (event) {
    trackEvent(event);
    if (event.target.closest && event.target.closest('.wpforms-form [type=submit], .so-form [type=submit]')) event.preventDefault();
  });

  document.addEventListener('submit', function (event) {
    trackEvent(event);
    var form = event.target;
    if (!form.matches('.wpforms-form, .so-form, #ast-commentform')) return;
    event.preventDefault();
    event.stopImmediatePropagation();

    // Run the site's normal required-field validation first.
    var $ = window.jQuery;
    if ($ && $.fn.valid && !$(form).valid()) return;

    if (form.matches('.wpforms-form, .so-form')) sendContact(form);
    else showNotice(form, NOT_CONNECTED);
  }, true);
})();
