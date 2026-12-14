// Nahom Tadesse portfolio — animations + live GitHub projects.
// Vanilla JS, no dependencies. Content is fully readable without JS;
// the GitHub section falls back to static cards if the API is unavailable.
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
    '.skills li, .contact, .repo-more'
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

  /* ---- Live GitHub projects ---- */
  var PINNED = ['Weg-School-System', 'Clinic-File-Search', 'GetWise-website'];
  /* Primary click opens the live product; GitHub stays as a secondary link. */
  var LIVE_URLS = {
    'weg-school-system': 'https://weg.getwisetutors.com',
    'clinic-file-search': 'https://clinic.getwisetutors.com',
    'getwise-website': 'https://getwisetutors.com'
  };
  function liveUrl(repo) {
    return LIVE_URLS[String(repo && repo.name || '').toLowerCase()] || null;
  }
  var EXCLUDED = ['nahom-portfolio']; // this site's own repo — too meta to list itself
  function isExcluded(repo) {
    return EXCLUDED.indexOf(String(repo && repo.name || '').toLowerCase()) !== -1;
  }
  var FALLBACK = [
    {
      name: 'Weg-School-System',
      html_url: 'https://github.com/NahomSam/Weg-School-System',
      description: 'Weg School System — admissions, attendance, fees and parent communication for Ethiopian schools.',
      language: 'HTML', stargazers_count: 0, forks_count: 0, updated_at: null
    },
    {
      name: 'Clinic-File-Search',
      html_url: 'https://github.com/NahomSam/Clinic-File-Search',
      description: 'Find any paper patient file in seconds: photo, on-device OCR (Amharic/English), search by name. Free and open source for small clinics.',
      language: 'HTML', stargazers_count: 0, forks_count: 0, updated_at: null
    },
    {
      name: 'GetWise-website',
      html_url: 'https://github.com/NahomSam/GetWise-website',
      description: 'Source for getwisetutors.com — affordable one-to-one online tutoring in Math, English and Coding for students from kindergarten to senior year.',
      language: 'HTML', stargazers_count: 0, forks_count: 0, updated_at: null
    }
  ];
  var LANG_COLORS = {
    JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#663399',
    Python: '#3572A5', Java: '#b07219', PHP: '#4F5D95', Shell: '#89e051',
    Go: '#00ADD8', Rust: '#dea584', Dart: '#00B4AB', Kotlin: '#A97BFF'
  };
  var starSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/></svg>';
  var forkSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function timeAgo(iso) {
    if (!iso) return '';
    var days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    if (days <= 0) return 'Updated today';
    if (days === 1) return 'Updated yesterday';
    if (days < 30) return 'Updated ' + days + ' days ago';
    var months = Math.floor(days / 30);
    if (months < 12) return 'Updated ' + months + (months === 1 ? ' month' : ' months') + ' ago';
    var years = Math.floor(months / 12);
    return 'Updated ' + years + (years === 1 ? ' year' : ' years') + ' ago';
  }
  function repoCard(repo, pinned) {
    var meta = '';
    if (repo.language) {
      var color = LANG_COLORS[repo.language] || '#8a94a6';
      meta += '<span class="lang"><span class="lang-dot" style="background:' + color + '"></span>' + esc(repo.language) + '</span>';
    }
    meta += '<span>' + starSvg + (repo.stargazers_count || 0) + '</span>';
    meta += '<span>' + forkSvg + (repo.forks_count || 0) + '</span>';
    var updated = timeAgo(repo.updated_at);
    if (updated) meta += '<span>' + esc(updated) + '</span>';
    var live = liveUrl(repo);
    var primary = live || repo.html_url;
    var secondary = live
      ? '<p class="repo-links"><a href="' + esc(live) + '">Live site \u2197</a> \u00b7 ' +
        '<a href="' + esc(repo.html_url) + '">GitHub</a></p>'
      : '';
    return '<article class="repo-card">' +
      '<h3><a href="' + esc(primary) + '">' + esc(repo.name) + '</a>' +
      (pinned ? '<span class="pin">Featured</span>' : '') + '</h3>' +
      '<p>' + esc(repo.description || 'No description yet.') + '</p>' +
      secondary +
      '<div class="repo-meta">' + meta + '</div></article>';
  }
  function renderRepos(repos, note) {
    var grid = document.getElementById('repo-grid');
    if (!grid) return;
    var html = repos.map(function (r) {
      return repoCard(r, PINNED.indexOf(r.name) !== -1);
    }).join('');
    if (note) html += '<p class="repo-note">' + esc(note) + '</p>';
    grid.innerHTML = html;
    grid.setAttribute('aria-busy', 'false');
    // Reveal the freshly rendered cards
    if (!reduceMotion && 'IntersectionObserver' in window) {
      var cards = grid.querySelectorAll('.repo-card');
      cards.forEach(function (card, i) {
        card.style.setProperty('--d', Math.min(i * 0.08, 0.4) + 's');
        card.classList.add('reveal');
      });
      var rio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            rio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      cards.forEach(function (c) { rio.observe(c); });
      // Safety: never leave cards hidden
      setTimeout(function () {
        cards.forEach(function (c) { c.classList.add('in'); });
      }, 2500);
    }
  }
  function loadRepos() {
    var grid = document.getElementById('repo-grid');
    if (!grid) return;
    fetch('https://api.github.com/users/NahomSam/repos?sort=updated&per_page=100', {
      headers: { 'Accept': 'application/vnd.github+json' }
    })
      .then(function (res) {
        if (!res.ok) throw new Error('GitHub API ' + res.status);
        return res.json();
      })
      .then(function (repos) {
        if (!Array.isArray(repos) || !repos.length) throw new Error('No repos');
        var own = repos.filter(function (r) { return !r.fork && !isExcluded(r); });
        var list = own.length ? own : repos.filter(function (r) { return !isExcluded(r); });
        // Featured first (in PINNED order), then the rest by most recent update
        var featured = PINNED
          .map(function (name) { return list.filter(function (r) { return r.name === name; })[0]; })
          .filter(Boolean);
        var rest = list.filter(function (r) { return PINNED.indexOf(r.name) === -1; });
        renderRepos(featured.concat(rest).slice(0, 8));
      })
      .catch(function () {
        renderRepos(FALLBACK.filter(function (r) { return !isExcluded(r); }),
          'Live GitHub list unavailable right now — showing featured projects.');
      });
  }
  loadRepos();
})();
