// Homepage testimonial carousel: arrows and gentle auto-advance.
// Without this script the quotes can still be swiped or scrolled sideways.
(function () {
  var root = document.querySelector('.so-quotes');
  if (!root) return;
  var track = root.querySelector('.so-quotes-track');
  var slides = track.children;
  var controls = root.querySelector('.so-quotes-controls');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Once someone takes over, the quotes stop moving on their own.
  var stopped = reduced;
  var held = false;
  var index = 0;

  function go(next) {
    var target = (next + slides.length) % slides.length;
    // Wrapping between the ends jumps straight there: gliding past every quote
    // is distracting, and scroll snapping can cancel the long glide.
    var jump = Math.abs(target - index) > 1;
    index = target;
    track.scrollTo({ left: index * track.clientWidth, behavior: reduced || jump ? 'instant' : 'smooth' });
  }

  function choose(step) { stopped = true; go(index + step); }
  root.querySelector('[data-quotes="previous"]').addEventListener('click', function () { choose(-1); });
  root.querySelector('[data-quotes="next"]').addEventListener('click', function () { choose(1); });
  track.addEventListener('click', function () { stopped = true; });

  // Keep our place when someone swipes.
  var settle;
  track.addEventListener('scroll', function () {
    clearTimeout(settle);
    settle = setTimeout(function () {
      var seen = Math.round(track.scrollLeft / track.clientWidth);
      if (seen !== index) { index = seen; stopped = true; }
    }, 120);
  });

  // Hold still while someone is reading with the pointer or keyboard on it.
  root.addEventListener('mouseenter', function () { held = true; });
  root.addEventListener('mouseleave', function () { held = false; });
  root.addEventListener('focusin', function () { held = true; });
  root.addEventListener('focusout', function () { held = false; });

  setInterval(function () {
    if (!stopped && !held && !document.hidden) go(index + 1);
  }, 7000);

  controls.hidden = false;
})();
