/* ==================================================
   Anleitung · Live-Suche
   ================================================== */

(function () {
  'use strict';

  var input = document.getElementById('docsSearch');
  var clearBtn = document.getElementById('docsSearchClear');
  var hint = document.getElementById('docsSearchHint');
  var steps = document.querySelectorAll('.docs-step');
  var chapters = document.querySelectorAll('.docs-chapter');
  if (!input) return;

  // Vorab Texte sammeln (lowercase)
  var stepIndex = Array.prototype.map.call(steps, function (step) {
    return {
      el: step,
      text: (step.textContent || '').toLowerCase()
    };
  });

  function debounce(fn, wait) {
    var t;
    return function () {
      var ctx = this, args = arguments;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  }

  function performSearch(query) {
    query = (query || '').trim().toLowerCase();

    if (!query) {
      // Reset
      stepIndex.forEach(function (s) {
        s.el.classList.remove('is-hidden', 'is-match');
        if (s.el.hasAttribute('data-was-open')) {
          s.el.removeAttribute('data-was-open');
        } else {
          s.el.removeAttribute('open');
        }
      });
      chapters.forEach(function (ch) { ch.classList.remove('is-hidden'); });
      hint.hidden = true;
      hint.textContent = '';
      clearBtn.hidden = true;
      return;
    }

    clearBtn.hidden = false;
    var matches = 0;
    var chapterHasMatch = {};

    stepIndex.forEach(function (s) {
      var hit = s.text.indexOf(query) !== -1;
      if (hit) {
        s.el.classList.remove('is-hidden');
        s.el.classList.add('is-match');
        s.el.setAttribute('open', '');
        matches++;
        // Find the parent chapter
        var parent = s.el.closest('.docs-chapter');
        if (parent && parent.id) chapterHasMatch[parent.id] = true;
      } else {
        s.el.classList.add('is-hidden');
        s.el.classList.remove('is-match');
        s.el.removeAttribute('open');
      }
    });

    // Chapters: hide chapters without matches
    chapters.forEach(function (ch) {
      if (chapterHasMatch[ch.id]) {
        ch.classList.remove('is-hidden');
      } else {
        ch.classList.add('is-hidden');
      }
    });

    if (matches === 0) {
      hint.hidden = false;
      hint.textContent = 'Keine Treffer für „' + query + '“. Versuch ein anderes Wort, z. B. „Bilder“, „Telefon“, „Karte“, „Adresse“.';
    } else {
      hint.hidden = false;
      hint.textContent = matches + ' ' + (matches === 1 ? 'Treffer' : 'Treffer') + ' für „' + query + '“';
    }
  }

  input.addEventListener('input', debounce(function (e) {
    performSearch(e.target.value);
  }, 150));

  clearBtn.addEventListener('click', function () {
    input.value = '';
    performSearch('');
    input.focus();
  });

  // ESC zum Leeren
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      input.value = '';
      performSearch('');
    }
  });

  // Smooth scroll wenn von TOC zu chapter
  var tocLinks = document.querySelectorAll('.docs-toc__card[href^="#"]');
  tocLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = link.getAttribute('href').slice(1);
      var target = document.getElementById(targetId);
      if (!target) return;
      // Beim Klick auf TOC: erstes step im Kapitel öffnen
      var firstStep = target.querySelector('.docs-step');
      if (firstStep) firstStep.setAttribute('open', '');
    });
  });
})();
