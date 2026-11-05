// The site's forms originally submitted to WordPress, which this copy does not
// include. The contact form now posts to /api/contact. The others are not
// connected yet, so they say so rather than dropping the visitor's message.
(function () {
  var PHONE = '(210) 338-9701';
  var NOT_CONNECTED = 'This form is not connected yet, so your message was not sent. Please call ' + PHONE + '.';
  var SEND_FAILED = 'Sorry, your message could not be sent. Please try again or call ' + PHONE + '.';
  var THANKS = 'Thanks for contacting us! We will be in touch with you shortly.';

  // Invisible bot check (see lib/contact-mail.mjs). It starts when the visitor
  // begins using the form, so it is normally finished before they press send.
  var MIN_FORM_TIME = 3200;
  var proof = null;
  var proofStarted = 0;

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
    if (event.target.closest && event.target.closest('#wpforms-form-365')) startProof();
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

  function sendContact(form) {
    var button = form.querySelector('[type=submit]');
    button.disabled = true;
    button.textContent = button.getAttribute('data-alt-text') || 'Sending...';

    startProof().then(afterMinimumTime).then(function (solved) {
      return fetch('/api/contact/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          firstName: value(form, 'wpforms[fields][0][first]'),
          lastName: value(form, 'wpforms[fields][0][last]'),
          email: value(form, 'wpforms[fields][1]'),
          subject: value(form, 'wpforms[fields][3]'),
          message: value(form, 'wpforms[fields][2]'),
          honeypot: honeypot(form),
          proof: solved,
        }),
      });
    })
      .then(function (res) {
        return res.json().then(function (data) { return { ok: res.ok, error: data.error }; });
      })
      .catch(function () { return { ok: false }; })
      .then(function (result) {
        if (result.ok) {
          var done = document.createElement('div');
          done.className = 'wpforms-confirmation-container-full';
          done.setAttribute('role', 'status');
          done.innerHTML = '<p></p>';
          done.style.cssText = 'margin:12px 0;padding:15px;border:1px solid #b4d39b;border-radius:4px;color:#2c4a1e;background:#e0ffc7;';
          done.firstChild.style.margin = '0';
          done.firstChild.textContent = THANKS;
          done.setAttribute('tabindex', '-1');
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
    if (event.target.closest && event.target.closest('.wpforms-form [type=submit]')) event.preventDefault();
  });

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form.matches('.wpforms-form, #ast-commentform')) return;
    event.preventDefault();
    event.stopImmediatePropagation();

    // Run the site's normal required-field validation first.
    var $ = window.jQuery;
    if ($ && $.fn.valid && !$(form).valid()) return;

    if (form.id === 'wpforms-form-365') sendContact(form);
    else showNotice(form, NOT_CONNECTED);
  }, true);
})();
