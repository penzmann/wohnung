/* ==================================================
   3-Zimmer-Wohnung St. Valentin · v10 · script.js
   Slideshow · Lightbox · Modal · Counter · Floating-CTA
   ================================================== */

(function () {
  'use strict';

  /* --------------------------------------------------
     1. Hero-Slideshow
     -------------------------------------------------- */
  function initHeroSlideshow() {
    var slides = document.querySelectorAll('.hero-banner__slide');
    var dots   = document.querySelectorAll('.hero-banner__dot');
    if (slides.length < 2) return;

    var current = 0;
    var INTERVAL = 5500;
    var timer = null;
    var paused = false;

    function show(idx) {
      slides[current].classList.remove('is-active');
      if (dots[current]) dots[current].classList.remove('is-active');
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      if (dots[current]) dots[current].classList.add('is-active');
    }
    function next() { show(current + 1); }
    function start() {
      stop();
      timer = setInterval(function () { if (!paused) next(); }, INTERVAL);
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        show(i);
        start();
      });
    });

    document.addEventListener('visibilitychange', function () {
      paused = document.hidden;
    });

    /* Touch-Swipe */
    var startX = 0;
    var hero = document.querySelector('.hero-banner');
    if (hero) {
      hero.addEventListener('touchstart', function (e) {
        startX = e.touches[0].clientX;
      }, { passive: true });
      hero.addEventListener('touchend', function (e) {
        var diff = e.changedTouches[0].clientX - startX;
        if (Math.abs(diff) > 50) {
          show(current + (diff < 0 ? 1 : -1));
          start();
        }
      }, { passive: true });
    }

    start();
  }

  /* --------------------------------------------------
     2. Scroll-Reveal
     -------------------------------------------------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* --------------------------------------------------
     3. Animierte Zahlen-Counter
     -------------------------------------------------- */
  function initCounters() {
    var counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    var prefersReduced = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function formatNumber(n, decimals, noGroup) {
      if (decimals > 0) {
        return n.toFixed(decimals).replace('.', ',');
      }
      var rounded = Math.round(n);
      if (noGroup) return String(rounded);
      return rounded.toLocaleString('de-AT');
    }

    function animate(el) {
      var target = parseFloat(el.getAttribute('data-target'));
      var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var noGroup = el.getAttribute('data-nogroup') === '1';

      if (prefersReduced) {
        el.textContent = formatNumber(target, decimals, noGroup);
        return;
      }

      var duration = 1400;
      var startTime = null;

      function tick(now) {
        if (!startTime) startTime = now;
        var progress = Math.min((now - startTime) / duration, 1);
        // Ease-out-cubic
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = target * eased;
        el.textContent = formatNumber(value, decimals, noGroup);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = formatNumber(target, decimals, noGroup);
      }
      requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animate);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { io.observe(c); });
  }

  /* --------------------------------------------------
     4. Lightbox
     -------------------------------------------------- */
  function initLightbox() {
    var items = document.querySelectorAll('.gallery__item');
    var lightbox = document.getElementById('lightbox');
    var img = document.getElementById('lightboxImg');
    var closeBtn = document.getElementById('lightboxClose');
    var prevBtn = document.getElementById('lightboxPrev');
    var nextBtn = document.getElementById('lightboxNext');
    if (!items.length || !lightbox || !img) return;

    var sources = Array.prototype.map.call(items, function (it) {
      return {
        src: it.getAttribute('data-src'),
        alt: it.querySelector('img') ? it.querySelector('img').alt : ''
      };
    });
    var idx = 0;

    /* JPG-Platzhalter-Fallback: scheitert die JPG, lädt das SVG */
    img.addEventListener('error', function () {
      var src = img.getAttribute('src') || '';
      if (/\.jpe?g$/i.test(src)) {
        img.setAttribute('src', src.replace(/\.jpe?g$/i, '.svg'));
      }
    });

    function setImg(i) {
      idx = i;
      img.src = sources[idx].src;
      img.alt = sources[idx].alt;
    }

    function open(i) {
      setImg(i);
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }
    function close() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
      img.src = '';
    }
    function next() { setImg((idx + 1) % sources.length); }
    function prev() { setImg((idx - 1 + sources.length) % sources.length); }

    items.forEach(function (it, i) {
      it.addEventListener('click', function () { open(i); });
    });
    closeBtn.addEventListener('click', close);
    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });

    var sX = 0;
    lightbox.addEventListener('touchstart', function (e) {
      sX = e.touches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', function (e) {
      var d = e.changedTouches[0].clientX - sX;
      if (Math.abs(d) > 50) (d < 0 ? next : prev)();
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    });
  }

  /* --------------------------------------------------
     5. Impressum-Modal
     -------------------------------------------------- */
  function initModal() {
    var btn = document.getElementById('impressumBtn');
    var modal = document.getElementById('impressumModal');
    var closeBtn = document.getElementById('impressumClose');
    if (!btn || !modal || !closeBtn) return;

    function openModal() {
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }
    function closeModal() {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
      btn.focus();
    }
    btn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }

  /* --------------------------------------------------
     6. Floating-CTA
     -------------------------------------------------- */
  function initFloatingCta() {
    var cta = document.getElementById('floatingCta');
    var kontakt = document.getElementById('kontakt');
    if (!cta) return;

    function onScroll() {
      var y = window.scrollY;

      // Floating-CTA: zeigt nach Topbar, versteckt sich in Kontakt-Sektion
      if (y < 200) {
        cta.classList.remove('is-visible');
        return;
      }
      if (kontakt) {
        var rect = kontakt.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          cta.classList.remove('is-visible');
          return;
        }
      }
      cta.classList.add('is-visible');
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --------------------------------------------------
     Init
     -------------------------------------------------- */
  function init() {
    initHeroSlideshow();
    initReveal();
    initCounters();
    initLightbox();
    initModal();
    initFloatingCta();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* ==================================================
   APPLE-STYLE INTERAKTIONEN
   ================================================== */

(function () {
  'use strict';

  var prefersReduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasHover = window.matchMedia &&
    window.matchMedia('(hover: hover)').matches;

  /* --------------------------------------------------
     Spotlight Cursor: setzt --mx / --my CSS-Variablen
     -------------------------------------------------- */
  function initSpotlightCursor() {
    if (!hasHover) return;
    var els = document.querySelectorAll('.spotlight-cursor');
    els.forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var rect = el.getBoundingClientRect();
        var x = ((e.clientX - rect.left) / rect.width) * 100;
        var y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty('--mx', x + '%');
        el.style.setProperty('--my', y + '%');
      });
    });
  }

  /* --------------------------------------------------
     3D-Tilt Effekt für Karten
     -------------------------------------------------- */
  function initTilt() {
    if (!hasHover || prefersReduced) return;
    var tilts = document.querySelectorAll('.tilt');
    var MAX_TILT = 6; // Grad

    tilts.forEach(function (el) {
      var rafId = null;

      function update(e) {
        var rect = el.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width;
        var y = (e.clientY - rect.top) / rect.height;
        var tiltX = (0.5 - y) * MAX_TILT;
        var tiltY = (x - 0.5) * MAX_TILT;
        el.style.transform =
          'perspective(900px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg) translateZ(0)';
      }

      el.addEventListener('pointermove', function (e) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(function () { update(e); });
      });
      el.addEventListener('pointerleave', function () {
        if (rafId) cancelAnimationFrame(rafId);
        el.style.transform = '';
      });
    });
  }

  /* --------------------------------------------------
     Magnetic Buttons
     -------------------------------------------------- */
  function initMagnetic() {
    if (!hasHover || prefersReduced) return;
    var buttons = document.querySelectorAll('.magnetic');
    var STRENGTH = 0.25;

    buttons.forEach(function (btn) {
      var rafId = null;
      btn.addEventListener('pointermove', function (e) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(function () {
          var rect = btn.getBoundingClientRect();
          var x = (e.clientX - rect.left - rect.width / 2) * STRENGTH;
          var y = (e.clientY - rect.top - rect.height / 2) * STRENGTH;
          btn.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
        });
      });
      btn.addEventListener('pointerleave', function () {
        if (rafId) cancelAnimationFrame(rafId);
        btn.style.transform = '';
      });
    });
  }

  /* --------------------------------------------------
     Init
     -------------------------------------------------- */
  function init() {
    initSpotlightCursor();
    initTilt();
    initMagnetic();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
