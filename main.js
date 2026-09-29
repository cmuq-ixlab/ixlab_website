/* iX Lab — the only behaviour the site needs: a hairline under the bar once
   the page has scrolled. No reveals, no cursor, no canvas. */
(function () {
  'use strict';
  var bar = document.getElementById('topbar');
  if (!bar) return;
  var ticking = false;
  function update() {
    ticking = false;
    bar.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
