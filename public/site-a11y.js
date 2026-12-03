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

  // WPForms' spam traps must stay empty: a filled one silently discards the message.
  // Keep them away from screen readers and browser autofill.
  function protectTraps() {
    document.querySelectorAll('.wpforms-form input[tabindex="-1"]').forEach(function (trap) {
      if (trap.name.indexOf('wpforms[fields]') !== 0) return;
      trap.setAttribute('autocomplete', 'off');
      (trap.closest('.wpforms-field') || trap).setAttribute('aria-hidden', 'true');
    });
  }
  // WPForms finishes setting these fields up after this script has run.
  protectTraps();
  window.addEventListener('load', protectTraps);
  setTimeout(protectTraps, 2000);
  document.addEventListener('focusin', protectTraps);

  // Third-party frames arrive after load, some without a useful title.
  until(function () { return document.querySelector('#bit-assist-widget-iframe'); }, function (frame) {
    frame.title = 'Contact options: call, free consultation, patient portal, schedule your visit';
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

  // ---- Accessibility panel (button at the bottom left of every page) ----

  var PREFS_KEY = 'site-a11y-prefs';
  var TEXT_SIZES = [100, 115, 130, 150];
  var TOGGLES = [
    { id: 'contrast', label: 'High contrast' },
    { id: 'links', label: 'Highlight links' },
    { id: 'font', label: 'Readable font' },
    { id: 'spacing', label: 'Wider text spacing' },
    { id: 'motion', label: 'Stop animations' },
  ];

  function loadPrefs() {
    try {
      return JSON.parse(localStorage.getItem(PREFS_KEY)) || {};
    } catch (error) {
      return {};
    }
  }

  var prefs = loadPrefs();
  if (reduceMotion && prefs.motion === undefined) prefs.motion = true;

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (error) {
      // Private browsing: the settings simply last until the next page.
    }
  }

  var carousel = null;
  var pauseButton = null;

  function applyMotion() {
    var paused = !!prefs.motion;
    document.documentElement.classList.toggle('site-motion-paused', paused);
    if (pauseButton) {
      pauseButton.setAttribute('aria-pressed', String(paused));
      pauseButton.textContent = paused ? '\u25B6' : '\u275A\u275A';
    }
    if (carousel && carousel.swiper.autoplay) {
      if (paused) carousel.swiper.autoplay.stop();
      else carousel.swiper.autoplay.start();
    }
  }

  function applyPrefs() {
    TOGGLES.forEach(function (option) {
      document.documentElement.classList.toggle('a11y-' + option.id, !!prefs[option.id]);
    });
    document.body.style.zoom = prefs.textSize ? prefs.textSize / 100 : '';
    applyMotion();
  }

  function button(className, text, label) {
    var el = document.createElement('button');
    el.type = 'button';
    el.className = className;
    el.textContent = text;
    if (label) el.setAttribute('aria-label', label);
    return el;
  }

  var root = document.createElement('div');
  root.className = 'site-a11y';

  var open = button('site-a11y-open', '', 'Accessibility options');
  open.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm8.5 5.2-5.5 1v3.3l2.2 8.1a1 1 0 0 1-1.9.5L13 14.300h-2l-2.300 5.800a1 1 0 0 1-1.900-.5L9 11.500V8.200l-5.500-1a1 1 0 1 1 .3-2l6 1.100h4.400l6-1.100a1 1 0 1 1 .3 2z"/></svg>';
  open.setAttribute('aria-expanded', 'false');
  open.setAttribute('aria-controls', 'site-a11y-panel');

  var panel = document.createElement('div');
  panel.id = 'site-a11y-panel';
  panel.className = 'site-a11y-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Accessibility options');
  panel.hidden = true;

  var title = document.createElement('p');
  title.className = 'site-a11y-title';
  title.textContent = 'Accessibility';
  panel.appendChild(title);

  var size = document.createElement('div');
  size.className = 'site-a11y-size';
  var smaller = button('site-a11y-control', 'A\u2212', 'Make text smaller');
  var sizeValue = document.createElement('span');
  sizeValue.setAttribute('aria-live', 'polite');
  var larger = button('site-a11y-control', 'A+', 'Make text larger');
  size.appendChild(smaller);
  size.appendChild(sizeValue);
  size.appendChild(larger);
  panel.appendChild(size);

  function showSize() {
    sizeValue.textContent = 'Text size ' + (prefs.textSize || 100) + '%';
  }
  function stepSize(direction) {
    var index = TEXT_SIZES.indexOf(prefs.textSize || 100) + direction;
    if (index < 0 || index >= TEXT_SIZES.length) return;
    prefs.textSize = TEXT_SIZES[index];
    savePrefs();
    applyPrefs();
    showSize();
  }
  smaller.addEventListener('click', function () { stepSize(-1); });
  larger.addEventListener('click', function () { stepSize(1); });

  var toggleButtons = TOGGLES.map(function (option) {
    var el = button('site-a11y-toggle', option.label);
    el.setAttribute('aria-pressed', String(!!prefs[option.id]));
    el.addEventListener('click', function () {
      prefs[option.id] = !prefs[option.id];
      el.setAttribute('aria-pressed', String(prefs[option.id]));
      savePrefs();
      applyPrefs();
    });
    panel.appendChild(el);
    return { option: option, el: el };
  });

  var reset = button('site-a11y-reset', 'Reset all');
  reset.addEventListener('click', function () {
    prefs = {};
    savePrefs();
    toggleButtons.forEach(function (item) { item.el.setAttribute('aria-pressed', 'false'); });
    applyPrefs();
    showSize();
  });
  panel.appendChild(reset);

  function setOpen(isOpen, returnFocus) {
    panel.hidden = !isOpen;
    open.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) smaller.focus();
    else if (returnFocus) open.focus();
  }
  open.addEventListener('click', function () { setOpen(panel.hidden); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false, true);
  });
  document.addEventListener('click', function (event) {
    if (!panel.hidden && !root.contains(event.target)) setOpen(false);
  });

  root.appendChild(open);
  root.appendChild(panel);
  // Straight after the skip link, so keyboard users reach it early. It is fixed on screen.
  var afterSkip = skipLink ? skipLink.nextSibling : document.body.firstChild;
  document.body.insertBefore(root, afterSkip);
  showSize();
  applyPrefs();

  // Moving content must be stoppable. The logos are repeated as text for screen
  // readers (see the mirror script), so the visual carousel is hidden from them.
  until(function () {
    var el = document.querySelector('.swiper');
    return el && el.swiper && el;
  }, function (found) {
    carousel = found;
    carousel.setAttribute('aria-hidden', 'true');

    pauseButton = button('site-motion-toggle', '', 'Pause moving content');
    pauseButton.addEventListener('click', function () {
      prefs.motion = !prefs.motion;
      savePrefs();
      toggleButtons.forEach(function (item) {
        if (item.option.id === 'motion') item.el.setAttribute('aria-pressed', String(!!prefs.motion));
      });
      applyMotion();
    });
    carousel.parentNode.style.position = 'relative';
    carousel.parentNode.appendChild(pauseButton);
    applyMotion();
  });
})();
