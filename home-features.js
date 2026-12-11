// Feature list as a scroll plateau, starting with the notes. The list pins to the screen and,
// as the reader keeps scrolling, glides upwards while each feature in turn expands out of its
// heading (picture rising in, words a beat behind, an orange line drawing along the row) and
// the one before folds away upwards, all driven by the scroll (eased a little). Then the page carries
// on to the FAQ. Clicking a feature scrolls to its step. Where a heading and its open
// feature can't fit on screen together, it stays the plain click-to-open list.
(function () {
  'use strict';
  var section = document.getElementById('features');
  var wrap = section && section.querySelector('.wrap');
  var feats = section ? [].slice.call(section.querySelectorAll('.feat')) : [];
  if (!wrap || feats.length < 2) return;
  var bodies = feats.map(function (f) { return f.querySelector('.feat-body'); });
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var FOLD = 0.4;    // share of a step spent folding one feature away while the next opens
  var EASE = 0.14;   // how quickly the list catches up with the scroll, per frame

  // The distance the list stays pinned for; it sits after .wrap so sticky has room to run.
  var runway = document.createElement('div');
  runway.className = 'feat-runway';
  runway.setAttribute('aria-hidden', 'true');
  section.appendChild(runway);

  var on = false, step = 1, start = 0, anchor = 0, target = 0, shown = 0, raf = 0;
  var rowH = [], bodyH = [], padT = [], padB = [];

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // 1 while feature i has the floor, easing to 0 across the fold on either side of its step
  function openness(i, p) {
    if (reduce.matches) return Math.round(p) === i ? 1 : 0;
    var d = Math.abs(p - i), lo = 0.5 - FOLD / 2;
    var t = clamp(1 - (d - lo) / FOLD, 0, 1);
    return t * t * (3 - 2 * t);
  }

  function render(p) {
    var y = 0, tops = [], pc = clamp(p, 0, feats.length - 1);
    feats.forEach(function (f, i) {
      var o = openness(i, pc), b = bodies[i];
      var o2 = clamp((o - 0.35) / 0.65, 0, 1);     // the words trail the picture
      var side = pc < i ? 1 : -1;                  // below: arriving; above: leaving upwards
      tops.push(y);
      y += rowH[i] + o * bodyH[i];
      if (f.open !== o > 0.001) f.open = o > 0.001;
      b.style.height = o * bodyH[i] + 'px';
      b.style.paddingTop = o * padT[i] + 'px';
      b.style.paddingBottom = o * padB[i] + 'px';
      f.style.setProperty('--o', o.toFixed(3));
      f.style.setProperty('--off', ((1 - o) * side).toFixed(3));
      f.style.setProperty('--off2', ((1 - o2) * side).toFixed(3));
      f.style.setProperty('--fill', clamp(p - i + 0.5, 0, 1).toFixed(3));
    });
    // Glide one heading's height per step, so the next heading reaches the anchor line just
    // as its feature takes over. Earlier features have folded to 0 by then, so tops[k] holds
    // still and the list only ever moves up.
    var k = Math.floor(pc), fr = pc - k;
    var focus = tops[k] + (k + 1 < tops.length ? fr * rowH[k] : 0);
    wrap.style.setProperty('--shift', Math.min(0, anchor - focus) + 'px');
  }

  // Runs half a step either side of the features so the first line starts drawing on the
  // way in and the last one finishes on the way out.
  function progress() { return clamp((window.scrollY - start) / step, -0.5, feats.length - 0.5); }

  function tick() {
    raf = 0;
    if (!on) return;
    target = progress();
    var d = target - shown;
    shown = reduce.matches || Math.abs(d) < 0.001 ? target : shown + d * EASE;
    render(shown);
    if (shown !== target) raf = requestAnimationFrame(tick);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }

  function clearStyles() {
    bodies.forEach(function (b) { b.style.height = b.style.paddingTop = b.style.paddingBottom = ''; });
    feats.forEach(function (f) { ['--o', '--off', '--off2', '--fill'].forEach(function (v) { f.style.removeProperty(v); }); });
    wrap.style.removeProperty('--shift');
    wrap.style.height = runway.style.height = '';
  }

  function layout() {
    var keep = clamp(Math.round(shown), 0, feats.length - 1);
    clearStyles();
    section.classList.add('plateau');
    feats.forEach(function (f) { f.removeAttribute('name'); });   // several open at once mid-fold
    feats.forEach(function (f) { f.open = false; });
    rowH = feats.map(function (f) { return f.offsetHeight; });
    feats.forEach(function (f) { f.open = true; });
    bodyH = bodies.map(function (b) { return b.offsetHeight; });
    padT = bodies.map(function (b) { return parseFloat(getComputedStyle(b).paddingTop) || 0; });
    padB = bodies.map(function (b) { return parseFloat(getComputedStyle(b).paddingBottom) || 0; });
    var H = window.innerHeight, tallest = 0;
    feats.forEach(function (f, i) { tallest = Math.max(tallest, rowH[i] + bodyH[i]); });
    anchor = Math.round(Math.min(H * 0.22, H - 16 - tallest));   // where the open heading settles
    on = anchor >= 16;
    if (!on) {                                 // a feature can't fit on screen: plain list
      section.classList.remove('plateau');
      feats.forEach(function (f, i) { f.setAttribute('name', 'feature'); f.open = i === keep; });
      return;
    }
    step = Math.round(Math.max(320, H * 0.55));
    wrap.style.height = H + 'px';
    runway.style.height = (feats.length - 0.5) * step + 'px';
    start = section.getBoundingClientRect().top + window.scrollY + (parseFloat(getComputedStyle(section).paddingTop) || 0);
    shown = target = progress();
    render(shown);
  }

  section.addEventListener('click', function (e) {
    var s = on && e.target.closest('summary');
    if (!s) return;
    e.preventDefault();                        // scroll to the step instead; the scroll opens it
    window.scrollTo(0, start + feats.indexOf(s.parentElement) * step + 1);
  });

  var relayout = 0;
  window.addEventListener('resize', function () {
    cancelAnimationFrame(relayout);
    relayout = requestAnimationFrame(layout);
  });
  window.addEventListener('scroll', kick, { passive: true });
  layout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);   // heights change once Archivo loads
})();
