// Feature list as a scroll plateau: the list pins in place and, as the reader keeps
// scrolling, each feature opens in turn (Crunch Mode, then Flashcards, and so on) before
// the page carries on to the FAQ. Clicking a feature scrolls to its step. Where the list
// can't fit on screen with one feature open, it stays a plain click-to-open list.
(function () {
  'use strict';
  var section = document.getElementById('features');
  var wrap = section && section.querySelector('.wrap');
  var feats = section ? [].slice.call(section.querySelectorAll('.feat')) : [];
  if (!wrap || feats.length < 2) return;

  // The distance the list stays pinned for; it sits after .wrap so sticky has room to run.
  var runway = document.createElement('div');
  runway.className = 'feat-runway';
  runway.setAttribute('aria-hidden', 'true');
  section.appendChild(runway);

  var on = false, step = 0, start = 0, current = -1, queued = false;

  function openOnly(i) {
    if (i === current) return;
    current = i;
    feats.forEach(function (f, k) { f.open = k === i; });
  }

  function update() {
    queued = false;
    if (!on) return;
    var i = Math.floor((window.scrollY - start) / step);
    openOnly(Math.max(0, Math.min(feats.length - 1, i)));
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }

  function layout() {
    var keep = Math.max(0, current);
    section.classList.add('plateau');
    wrap.style.minHeight = '';
    var H = window.innerHeight, body = 0;
    feats.forEach(function (f, i) { openOnly(i); body = Math.max(body, f.querySelector('.feat-body').offsetHeight); });
    // Rows share the screen left over by the tallest open feature; their type scales to fit.
    var font = Math.min(46, Math.floor(((H - 48 - body) / feats.length - 2) / 1.6));   // row = 1.6em + border
    section.style.setProperty('--feat-font', font + 'px');
    var tallest = 0;
    feats.forEach(function (f, i) { openOnly(i); tallest = Math.max(tallest, wrap.offsetHeight); });
    on = font >= 22 && tallest + 32 <= H;
    current = -1;
    if (!on) {                                 // too tall to pin (phones, short windows): plain list
      section.classList.remove('plateau');
      runway.style.height = wrap.style.top = '';
      openOnly(keep);
      return;
    }
    var top = Math.round((H - tallest) / 2);   // pinned in the middle of the screen
    step = Math.round(Math.max(260, H * 0.45));
    wrap.style.minHeight = tallest + 'px';     // same height whichever feature is open
    wrap.style.top = top + 'px';
    runway.style.height = (feats.length - 1) * step + Math.round(step * 0.75) + 'px';
    var padTop = parseFloat(getComputedStyle(section).paddingTop) || 0;
    start = section.getBoundingClientRect().top + window.scrollY + padTop - top;
    update();
  }

  section.addEventListener('click', function (e) {
    var s = on && e.target.closest('summary');
    if (!s) return;
    e.preventDefault();                        // scroll to the step instead; update() opens it
    var i = feats.indexOf(s.parentElement);
    window.scrollTo(0, start + i * step + 1);
  });

  var relayout = 0;
  window.addEventListener('resize', function () {
    cancelAnimationFrame(relayout);
    relayout = requestAnimationFrame(layout);
  });
  window.addEventListener('scroll', queue, { passive: true });
  layout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);   // heights change once Archivo loads
})();
