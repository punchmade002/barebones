// Homepage pixel field, ported from groq.com's prose-section field (same noise, numbers and
// shapes). A slowly drifting 3D value-noise field fills 12px cells in the side gutters; some
// cells get a dot, ring or nested square punched out in the page colour. The text column is
// kept clear apart from a few strays. It is fixed to the viewport, behind the content, and
// only shows over <main>. It freezes while the feature list is on screen and carries on at
// the FAQ.
(function () {
  'use strict';
  var main = document.querySelector('main');
  var wrap = document.querySelector('#notes .wrap');   // full-width text column
  if (!main || !wrap) return;
  var features = document.getElementById('features');
  var faq = document.querySelector('.faq-section');

  // groq's parameters for this field (their defaults merged with { clearShape: 'column', centerClearFeather: 0.25 })
  var P = {
    seed: 1337, cellSize: 12, islandNoiseScale: 0.16, islandThreshold: 0.24, noiseSpeed: 0.0027,
    decorationNoiseScale: 0.4, centerClearFeather: 0.25, strokeWeight: 2,
    tinyDotSize: 0.13, smallCircleSize: 0.21, mediumCircleSize: 0.55, largeCircleSize: 0.75,
    strokedCircleSize: 0.56, nestedSquareSize: 0.7, nestedCircleSize: 0.41
  };
  // empty, tiny, small, medium, large, stroked, nested: running totals of 56/6/2/7/5/4/12
  var TYPES = ['empty', 'tiny', 'small', 'medium', 'large', 'stroked', 'nested'];
  var STEPS = [56, 62, 64, 71, 76, 80, 92], TOTAL = 92;
  var CIRCLE = { tiny: P.tinyDotSize, small: P.smallCircleSize, medium: P.mediumCircleSize, large: P.largeCircleSize };
  var FRAME = 1000 / 30;   // groq draws at 30fps

  // ---------- groq's value noise: an LCG-filled lattice, 4 octaves, cosine fade ----------
  var lattice = new Float64Array(4096);
  (function () {
    var state = Math.floor(Math.abs(P.seed)) % 0x100000000;
    for (var k = 0; k < 4096; k++) {
      state = (1664525 * state + 0x3c6ef35f) % 0x100000000;
      lattice[k] = state / 0x100000000;
    }
  })();
  function fade(t) { return 0.5 * (1 - Math.cos(t * Math.PI)); }
  function noise(x, y, z) {
    if (x < 0) x = -x; if (y < 0) y = -y; if (z < 0) z = -z;
    var xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    var xf = x - xi, yf = y - yi, zf = z - zi, sum = 0, amp = 0.5;
    for (var o = 0; o < 4; o++) {
      var e = xi + (yi << 4) + (zi << 8), fx = fade(xf), fy = fade(yf);
      var d = lattice[e & 4095];
      d += fx * (lattice[(e + 1) & 4095] - d);
      var u = lattice[(e + 16) & 4095];
      u += fx * (lattice[(e + 17) & 4095] - u);
      d += fy * (u - d);
      e += 256;
      u = lattice[e & 4095];
      u += fx * (lattice[(e + 1) & 4095] - u);
      var p = lattice[(e + 16) & 4095];
      p += fx * (lattice[(e + 17) & 4095] - p);
      u += fy * (p - u);
      d += fade(zf) * (u - d);
      sum += d * amp; amp *= 0.5;
      xi <<= 1; yi <<= 1; zi <<= 1; xf *= 2; yf *= 2; zf *= 2;
      if (xf >= 1) { xi++; xf--; }
      if (yf >= 1) { yi++; yf--; }
      if (zf >= 1) { zi++; zf--; }
    }
    return sum;
  }
  function clamp(v, a, b) { return Math.min(Math.max(v, a), b); }

  // ---------- canvas ----------
  var canvas = document.createElement('canvas');
  canvas.className = 'px-field';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  var ctx = canvas.getContext('2d');
  var css = getComputedStyle(document.documentElement);
  var FILL = css.getPropertyValue('--orange').trim() || '#fa4c06';
  var ISLAND = css.getPropertyValue('--bg').trim() || '#d6d4cf';

  var W = 0, H = 0, clearHalf = 0, offset = 0;

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // groq clears a fixed 384px half-column around its essay; here it's our text column
    var r = wrap.getBoundingClientRect(), cs = getComputedStyle(wrap);
    clearHalf = (r.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) / 2 + 8;
    draw();
  }

  // 0 inside the text column, easing up to 1 towards the screen edges; 2% of column cells stray
  function clearFactor(x, y) {
    var half = W / 2, r = Math.min(clearHalf, 0.46 * W);
    var c = Math.max(half - r, 1), h = Math.min(P.centerClearFeather * half, 0.6 * c);
    var s = clamp((Math.abs(x - half) - r) / h, 0, 1);
    if (s < 1) {
      var n = 43758.5453 * Math.sin(127.1 * x + 311.7 * y);
      if (n - Math.floor(n) < 0.02) s = 1;
    }
    return s * s * (3 - 2 * s);
  }

  function decoration(gx, gy) {
    var n = noise((gx + 1000) * P.decorationNoiseScale, (gy + 1000) * P.decorationNoiseScale, offset);
    var v = clamp((n - 0.2) / 0.6, 0, 1) * TOTAL;
    for (var k = 0; k < STEPS.length; k++) if (v <= STEPS[k]) return TYPES[k];
    return 'empty';
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    var m = main.getBoundingClientRect();
    if (m.bottom <= 0 || m.top >= H) return;
    var size = P.cellSize, cols = Math.ceil(W / size), rows = Math.ceil(H / size);
    var ox = (W - cols * size) / 2, oy = (H - rows * size) / 2;   // grid centred, as groq's
    var cells = [];
    for (var gx = 0; gx < cols; gx++) for (var gy = 0; gy < rows; gy++) {
      var px = ox + gx * size, py = oy + gy * size;
      if (py + size <= m.top || py >= m.bottom) continue;          // only over <main>
      var t = P.islandThreshold * clearFactor(px + size / 2, py + size / 2);
      if (t > 0 && noise(gx * P.islandNoiseScale, gy * P.islandNoiseScale, offset) < t) {
        cells.push({ px: px, py: py, cx: px + size / 2, cy: py + size / 2, type: decoration(gx, gy) });
      }
    }
    ctx.save();
    ctx.beginPath(); ctx.rect(0, m.top, W, m.bottom - m.top); ctx.clip();
    ctx.fillStyle = FILL;
    cells.forEach(function (c) { ctx.fillRect(c.px, c.py, size + 1, size + 1); });
    ctx.fillStyle = ISLAND;
    cells.forEach(function (c) {
      var d = CIRCLE[c.type];
      if (!d) return;
      ctx.beginPath(); ctx.arc(c.cx, c.cy, size * d / 2, 0, 2 * Math.PI); ctx.fill();
    });
    ctx.strokeStyle = ISLAND; ctx.lineWidth = P.strokeWeight;
    cells.forEach(function (c) {
      if (c.type !== 'stroked') return;
      ctx.beginPath(); ctx.arc(c.cx, c.cy, size * P.strokedCircleSize / 2, 0, 2 * Math.PI); ctx.stroke();
    });
    cells.forEach(function (c) {
      if (c.type !== 'nested') return;
      var q = size * P.nestedSquareSize;
      ctx.fillStyle = ISLAND; ctx.fillRect(c.cx - q / 2, c.cy - q / 2, q, q);
      ctx.beginPath(); ctx.arc(c.cx, c.cy, size * P.nestedCircleSize / 2, 0, 2 * Math.PI);
      ctx.fillStyle = FILL; ctx.fill();
    });
    ctx.restore();
  }

  // ---------- running, pausing ----------
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var raf = 0, last = 0;

  // Still while the feature list fills the screen; moving again once the FAQ comes up.
  function frozen() {
    if (!features || !faq) return false;
    return features.getBoundingClientRect().top < H * 0.6 && faq.getBoundingClientRect().top > H * 0.85;
  }
  function running() {
    var m = main.getBoundingClientRect();
    return !reduce.matches && !document.hidden && m.bottom > 0 && m.top < H && !frozen();
  }

  function tick(now) {
    raf = 0;
    if (!running()) return;
    raf = requestAnimationFrame(tick);
    if (last && now - last < FRAME) return;
    var dt = last ? now - last : FRAME;
    last = now;
    offset += P.noiseSpeed * (dt / (1000 / 60));
    draw();
  }
  function wake() {
    if (raf) return;
    if (running()) { last = 0; raf = requestAnimationFrame(tick); }
    else draw();   // paused: still redraw so the edge at the orange bands follows the scroll
  }

  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);
  window.addEventListener('scroll', wake, { passive: true });
  document.addEventListener('visibilitychange', wake);
  reduce.addEventListener && reduce.addEventListener('change', wake);
  resize();
  wake();
})();
