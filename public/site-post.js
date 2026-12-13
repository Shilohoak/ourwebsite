// "Copy link" button in the blog post header (lib/post-layout.ts).
(function () {
  document.addEventListener('click', function (e) {
    var button = e.target.closest && e.target.closest('[data-copy-link]');
    if (!button) return;
    var link = button.getAttribute('data-copy-link');
    var status = button.parentNode.querySelector('.art-share-status');
    function done() {
      button.classList.add('is-copied');
      if (status) status.textContent = 'Link copied';
      setTimeout(function () {
        button.classList.remove('is-copied');
        if (status) status.textContent = '';
      }, 1600);
    }
    // Where the clipboard API is missing or refused, copy through a hidden field,
    // and failing that show the link so it can be copied by hand.
    function fallback() {
      var field = document.createElement('textarea');
      field.value = link;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(field);
      field.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { /* not supported */ }
      field.remove();
      if (ok) done();
      else window.prompt('Copy this link', link);
    }
    if (navigator.clipboard) navigator.clipboard.writeText(link).then(done, fallback);
    else fallback();
  });
})();

// Blog listings: show the first page of cards, then more on request. Every card is in the
// HTML, so search engines and visitors without JavaScript still get the full list.
(function () {
  var list = document.querySelector('.art-listing[data-page-size]');
  if (!list) return;
  var size = Number(list.getAttribute('data-page-size'));
  var cards = Array.prototype.slice.call(list.children);
  if (!size || cards.length <= size) return;

  var shown = size;
  cards.slice(size).forEach(function (card) { card.hidden = true; });

  var wrap = document.createElement('div');
  wrap.className = 'art-load';
  var button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Load more';
  wrap.appendChild(button);
  list.parentNode.insertBefore(wrap, list.nextSibling);

  button.addEventListener('click', function () {
    var next = cards.slice(shown, shown + size);
    next.forEach(function (card) { card.hidden = false; });
    shown += next.length;
    if (shown >= cards.length) wrap.remove();
    // Keyboard and screen reader users carry on from the first new article.
    var link = next[0] && next[0].querySelector('a');
    if (link) link.focus({ preventScroll: true });
  });
})();
