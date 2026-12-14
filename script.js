// Nahom Tadesse portfolio — animations only.
// Vanilla JS, no dependencies. Project cards are hand-written in index.html;
// content is fully readable without JS.
(function () {
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.getElementById('year').textContent = new Date().getFullYear();

  /* Header shadow once the page scrolls */
  var header = document.querySelector('header.site');
  var hero = document.querySelector('.hero');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || 0;
      if (header) header.classList.toggle('scrolled', y > 8);
      // Subtle hero parallax (glow drifts slower than the page)
      if (hero && !reduceMotion) {
        hero.style.setProperty('--parallax', Math.min(y * 0.18, 90) + 'px');
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Scroll-reveal via IntersectionObserver, staggered within groups */
  var revealTargets = document.querySelectorAll(
    'section > h2, section > p, .card, .timeline article, .project, ' +
    '.skills li, .contact, .repo-card, .repo-more'
  );
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var groups = {};
    revealTargets.forEach(function (el) {
      var key = el.parentElement ? el.parentElement.className + el.tagName : el.tagName;
      groups[key] = (groups[key] || 0) + 1;
      el.style.setProperty('--d', Math.min((groups[key] - 1) * 0.09, 0.45) + 's');
      el.classList.add('reveal');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });
  }

  /* Animated counters in the proof strip (final values are in the markup) */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    if (reduceMotion || isNaN(target)) {
      el.textContent = target.toFixed(decimals);
      return;
    }
    var duration = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

})();
