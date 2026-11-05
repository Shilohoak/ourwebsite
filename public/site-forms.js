// The site's forms originally submitted to WordPress, which this copy does not
// include. The contact form now posts to /api/contact. The others are not
// connected yet, so they say so rather than dropping the visitor's message.
(function () {
  var PHONE = '(210) 338-9701';
  var NOT_CONNECTED = 'This form is not connected yet, so your message was not sent. Please call ' + PHONE + '.';
  var SEND_FAILED = 'Sorry, your message could not be sent. Please try again or call ' + PHONE + '.';
  var CAPTCHA_FAILED = 'Please complete the "I am human" check and try again. If you cannot complete it, call ' + PHONE + '.';
  var THANKS = 'Thanks for contacting us! We will be in touch with you shortly.';

  // Load hCaptcha only when a form is close to the screen or being used.
  var captchaScript = document.querySelector('script[data-lazy-src]');
  if (captchaScript) {
    var loadCaptcha = function () {
      if (!captchaScript) return;
      var script = document.createElement('script');
      script.src = captchaScript.getAttribute('data-lazy-src');
      script.async = true;
      captchaScript = null;
      document.head.appendChild(script);
    };
    var captchaIsNear = function () {
      var boxes = document.querySelectorAll('.h-captcha');
      for (var i = 0; i < boxes.length; i++) {
        // The home page form is hidden in Elementor, so it needs no captcha.
        if (boxes[i].offsetParent !== null && boxes[i].getBoundingClientRect().top < window.innerHeight + 600) return true;
      }
      return false;
    };
    var check = function () {
      if (!captchaIsNear()) return;
      window.removeEventListener('scroll', check);
      loadCaptcha();
    };
    window.addEventListener('scroll', check, { passive: true });
    check();
    document.addEventListener('focusin', function (event) {
      if (event.target.closest && event.target.closest('.wpforms-form')) loadCaptcha();
    });
  }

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
    if (form.querySelector('.h-captcha') && !value(form, 'h-captcha-response')) {
      showNotice(form, CAPTCHA_FAILED);
      return;
    }

    var button = form.querySelector('[type=submit]');
    button.disabled = true;
    button.textContent = button.getAttribute('data-alt-text') || 'Sending...';

    fetch('/api/contact/', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        firstName: value(form, 'wpforms[fields][0][first]'),
        lastName: value(form, 'wpforms[fields][0][last]'),
        email: value(form, 'wpforms[fields][1]'),
        subject: value(form, 'wpforms[fields][3]'),
        message: value(form, 'wpforms[fields][2]'),
        honeypot: honeypot(form),
        captcha: value(form, 'h-captcha-response'),
      }),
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
        if (window.hcaptcha) window.hcaptcha.reset();
        showNotice(form, result.error === 'captcha' ? CAPTCHA_FAILED : SEND_FAILED);
      });
  }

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
