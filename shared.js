/* ============================================================
   PRE-SKILLING INSTITUTE — SHARED JAVASCRIPT
   Handles nav, animations, and scroll effects across all pages.
   ============================================================ */

(function () {
  'use strict';

  /* ---- MOBILE MENU ---- */
  window.toggleMob = function () {
    const m = document.getElementById('mob-menu');
    if (m) m.classList.toggle('open');
  };
  document.addEventListener('click', function (e) {
    const m = document.getElementById('mob-menu');
    const h = document.getElementById('hamburger');
    if (m && h && !m.contains(e.target) && !h.contains(e.target)) {
      m.classList.remove('open');
    }
  });

  /* ---- ACTIVE NAV LINK ---- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mob-menu a').forEach(function (a) {
    const href = a.getAttribute('href');
    if (href && (href === currentPage || (currentPage === '' && href === 'index.html'))) {
      a.classList.add('active');
    }
  });

  /* ---- SCROLL ANIMATIONS ---- */
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.fade-up, .stat-card').forEach(function (el) {
    observer.observe(el);
  });

  /* ---- ANIMATED COUNTERS ---- */
  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1600;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = prefix + (Number.isInteger(target) ? Math.round(val) : val.toFixed(1)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          entry.target.dataset.counted = 'true';
          animateCounter(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  document.querySelectorAll('[data-count]').forEach(function (el) {
    counterObserver.observe(el);
  });

  /* ---- ANIMATED PROGRESS BARS ---- */
  const barObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const bar = entry.target.querySelector('.bar-fill');
          if (bar) {
            setTimeout(function () { bar.style.width = bar.dataset.w + '%'; }, 200);
          }
        }
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll('.bar-row').forEach(function (el) {
    barObserver.observe(el);
  });

  /* ---- TRIGGER ABOVE-FOLD FADES ---- */
  setTimeout(function () {
    document.querySelectorAll('.page-hero .fade-up, .hero-section .fade-up').forEach(function (el) {
      el.classList.add('in-view');
    });
  }, 80);

})();
