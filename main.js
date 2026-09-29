/* iXLab — main.js
   Vanilla JS, no framework. Every animation loop here stops when it isn't needed. */
(function () {
  'use strict';

  var embed = document.documentElement.classList.contains('embed');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches && !embed;

  /* ── Nav: scrolled state (passive, rAF-throttled) ─────────── */
  var nav = document.getElementById('nav');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      nav.classList.toggle('scrolled', window.scrollY > 50);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Mobile menu ──────────────────────────────────────────── */
  var menu = document.getElementById('menu');
  function openMenu() { menu.classList.add('open'); menu.setAttribute('aria-hidden', 'false'); }
  function closeMenu() { menu.classList.remove('open'); menu.setAttribute('aria-hidden', 'true'); }
  document.getElementById('menu-open').addEventListener('click', openMenu);
  document.getElementById('menu-close').addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ── Scroll reveal (IntersectionObserver, one-shot) ───────── */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ── Custom cursor ────────────────────────────────────────── */
  // Original ran a requestAnimationFrame loop forever and set React state on
  // every mouseover. This one only animates while the ring is still catching up,
  // uses transforms, and toggles a class directly.
  if (finePointer && !reducedMotion) {
    var dot = document.querySelector('.custom-cursor');
    var ring = document.querySelector('.custom-cursor-ring');
    var mx = -100, my = -100, rx = -100, ry = -100, raf = null;

    function tick() {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      if (Math.abs(mx - rx) > 0.3 || Math.abs(my - ry) > 0.3) raf = requestAnimationFrame(tick);
      else raf = null;
    }
    window.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      if (!document.body.classList.contains('has-cursor')) document.body.classList.add('has-cursor');
      if (raf === null) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.addEventListener('mouseover', function (e) {
      if (e.target.closest && e.target.closest('a, button')) ring.classList.add('expanded');
    }, { passive: true });
    document.addEventListener('mouseout', function (e) {
      if (e.target.closest && e.target.closest('a, button')) ring.classList.remove('expanded');
    }, { passive: true });
    document.addEventListener('mouseleave', function () { document.body.classList.remove('has-cursor'); });
  }

  /* ── Hero particle field ──────────────────────────────────── */
  // Original: 120 particles, O(n²) distance checks every frame, running even
  // when the hero was off-screen or the tab was hidden. This version:
  //   - fewer particles, capped at device size
  //   - pauses when the hero leaves the viewport or the tab is hidden
  //   - caps the canvas resolution (DPR ≤ 1.5)
  //   - uses squared distances (no sqrt) in the hot loop
  var canvas = document.getElementById('particles');
  if (canvas && !reducedMotion && !embed) {
    var ctx = canvas.getContext('2d', { alpha: true });
    var particles = [];
    var W = 0, H = 0, dpr = 1;
    var mouse = { x: -9999, y: -9999 };
    var running = false, frame = null;
    var LINK = 100, LINK2 = LINK * LINK, ATTRACT2 = 150 * 150;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(90, Math.max(40, Math.round((W * H) / 18000)));
      particles.length = 0;
      for (var i = 0; i < count; i++) particles.push(spawn());
    }
    function spawn() {
      return {
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        a: Math.random() * 0.35 + 0.08,
        red: Math.random() > 0.7
      };
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      var n = particles.length, i, j, p, q, dx, dy, d2;

      // links
      ctx.lineWidth = 0.5;
      for (i = 0; i < n; i++) {
        p = particles[i];
        for (j = i + 1; j < n; j++) {
          q = particles[j];
          dx = p.x - q.x; dy = p.y - q.y; d2 = dx * dx + dy * dy;
          if (d2 < LINK2) {
            ctx.strokeStyle = 'rgba(196,18,48,' + (0.05 * (1 - Math.sqrt(d2) / LINK)).toFixed(3) + ')';
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      // particles
      for (i = 0; i < n; i++) {
        p = particles[i];
        p.x += p.vx; p.y += p.vy;
        dx = mouse.x - p.x; dy = mouse.y - p.y;
        if (dx * dx + dy * dy < ATTRACT2) { p.x += dx * 5e-4; p.y += dy * 5e-4; }
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.red ? '#C41230' : '#AAAAAA';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (running) frame = requestAnimationFrame(draw);
    }
    function start() { if (!running) { running = true; frame = requestAnimationFrame(draw); } }
    function stop() { running = false; if (frame) { cancelAnimationFrame(frame); frame = null; } }

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    }, { passive: true });
    canvas.parentElement.addEventListener('mousemove', function (e) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top;
    }, { passive: true });
    canvas.parentElement.addEventListener('mouseleave', function () { mouse.x = mouse.y = -9999; });

    var heroVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        if (heroVisible && !document.hidden) start(); else stop();
      }, { threshold: 0 }).observe(canvas);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else if (heroVisible) start();
    });

    resize();
    start();
  }

  /* ── Project filters (progressive enhancement) ────────────
     The chip bar ships hidden and is revealed only here, so with
     JavaScript off every project stays visible. */
  var filterBar = document.getElementById('project-filters');
  var grid = document.getElementById('project-grid');
  if (filterBar && grid) {
    var status = document.getElementById('filter-status');
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.project'));
    var chips = Array.prototype.slice.call(filterBar.querySelectorAll('.chip'));
    filterBar.hidden = false;

    function apply(value) {
      var shown = 0;
      cards.forEach(function (card) {
        var match = value === 'all' || card.getAttribute('data-cat') === value;
        card.hidden = !match;
        if (match) shown++;
      });
      chips.forEach(function (chip) {
        var on = chip.getAttribute('data-filter') === value;
        chip.classList.toggle('is-on', on);
        chip.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (status) {
        status.textContent = value === 'all'
          ? ''
          : 'Showing ' + shown + ' ' + (shown === 1 ? 'project' : 'projects') + ' in ' + value + '.';
      }
    }
    filterBar.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (chip) apply(chip.getAttribute('data-filter'));
    });
  }
})();
