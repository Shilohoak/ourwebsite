// Accessibility behaviour that has to happen in the browser. Everything that can
// be fixed in the HTML itself is done in scripts/mirror-wp.mjs instead.
(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function until(check, done) {
    var tries = 0;
    var timer = setInterval(function () {
      var found = check();
      if (found || ++tries > 40) {
        clearInterval(timer);
        if (found) done(found);
      }
    }, 250);
  }

  // Links that open a new tab should say so before they are followed.
  document.querySelectorAll('a[target="_blank"]').forEach(function (link) {
    var label = link.getAttribute('aria-label');
    if (label) {
      link.setAttribute('aria-label', label + ' (opens in a new tab)');
      return;
    }
    var hint = document.createElement('span');
    hint.className = 'screen-reader-text';
    hint.textContent = ' (opens in a new tab)';
    link.appendChild(hint);
  });

  // Elementor intercepts in-page links and only scrolls, so focus has to be moved here.
  var skipLink = document.querySelector('.skip-link');
  var content = document.getElementById('content');
  if (skipLink && content) {
    skipLink.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      content.scrollIntoView();
      // Wait for the click to finish: the theme clears focus while handling it.
      setTimeout(function () { content.focus({ preventScroll: true }); }, 50);
    }, true);
  }

  // Tie each validation message to its field so that it is read out with the field.
  function linkFormErrors() {
    document.querySelectorAll('label.wpforms-error, em.wpforms-error').forEach(function (error) {
      var field = document.getElementById(error.getAttribute('for'));
      if (!field) return;
      error.id = error.id || field.id + '-error';
      field.setAttribute('aria-describedby', error.id);
    });
  }
  document.querySelectorAll('.wpforms-form').forEach(function (form) {
    new MutationObserver(linkFormErrors).observe(form, { childList: true, subtree: true });
  });

  // Third-party frames arrive after load, some without a useful title.
  until(function () { return document.querySelector('#bit-assist-widget-iframe'); }, function (frame) {
    frame.title = 'Contact options: call, free consultation, patient portal, Alma insurance';
  });
  until(function () { return document.querySelector('iframe[src*="typeform.com"]'); }, function (frame) {
    frame.title = 'Personal mental health assessment form';
  });

  // Choices.js dropdowns ship with ARIA that screen readers reject.
  function fixChoices() {
    document.querySelectorAll('.choices__item[aria-selected]').forEach(function (item) {
      if (item.getAttribute('role') !== 'option') item.removeAttribute('aria-selected');
    });
    document.querySelectorAll('.choices__input--cloned[role]').forEach(function (input) {
      input.removeAttribute('role');
    });
  }
  until(function () { return document.querySelector('.choices'); }, function (choices) {
    fixChoices();
    new MutationObserver(fixChoices).observe(choices.parentNode, { childList: true, subtree: true });
  });

  // Moving content must be stoppable. The logos are repeated as text for screen
  // readers (see the mirror script), so the visual carousel is hidden from them.
  until(function () {
    var el = document.querySelector('.swiper');
    return el && el.swiper && el;
  }, function (carousel) {
    carousel.setAttribute('aria-hidden', 'true');

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'site-motion-toggle';

    function set(paused) {
      document.documentElement.classList.toggle('site-motion-paused', paused);
      button.setAttribute('aria-pressed', String(paused));
      button.setAttribute('aria-label', 'Pause moving content');
      button.textContent = paused ? '▶' : '❚❚';
      if (!carousel.swiper.autoplay) return;
      if (paused) carousel.swiper.autoplay.stop();
      else carousel.swiper.autoplay.start();
    }

    button.addEventListener('click', function () {
      set(button.getAttribute('aria-pressed') !== 'true');
    });
    carousel.parentNode.style.position = 'relative';
    carousel.parentNode.appendChild(button);
    set(reduceMotion);
  });
})();
