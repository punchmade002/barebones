// Homepage pixel field: orange pixels (solid, or outlined with a dot) that pop in, walk a
// few cells and pop out again in the side gutters below the hero, like groq.com's field.
// They freeze while the feature list is on screen and start again once the FAQ comes up.
(function () {
  'use strict';
  var main = document.querySelector('main');
  var wrap = main && main.querySelector('.wrap');
  if (!wrap) return;
  var features = document.getElementById('features');
  var faq = document.querySelector('.faq-section');

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CELL = 12;              // grid pitch, same as groq's
  var CLEAR = 16;             // gap kept between pixels and the text column
  var DENSITY = 1 / 11000;    // live clusters per px² of visible gutter
  var MAX = 60;
  // '#' solid pixel, 'o' outlined pixel with a centre dot
  var SHAPES = ['#', '#', 'o', '##', '#/#', '##/.#', '#./##', '.#/#o', '##/##', '#../.##',
    'o#', '#./.#', '###', '#/#/#', '.o/#.', '#.#'].map(function (s) {
    var cells = [];
    s.split('/').forEach(function (row, r) {
      for (var c = 0; c < row.length; c++) if (row[c] !== '.') cells.push({ c: c, r: r, o: row[c] === 'o' });
    });
    return cells;
  });
  var DIRS = [[0, 1], [0, -1], [1, 0], [-1, 0]];

  var canvas = document.createElement('canvas');
  canvas.className = 'px-field';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  var ctx = canvas.getContext('2d');
  var color = getComputedStyle(document.documentElement).getPropertyValue('--orange').trim() || '#fa4c06';

  var W = 0, H = 0, dpr = 1, sides = [];   // sides: [{ c0, c1 }] usable grid columns, inclusive
  var clusters = [], clock = 0, last = 0, raf = 0, nextSpawn = 0;

  function rand(a, b) { return a + Math.random() * (b - a); }

  function resize() {
    var w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(2, window.devicePixelRatio || 1);
    if (w === W && h === H && d === dpr) return;
    W = w; H = h; dpr = d;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    var r = wrap.getBoundingClientRect(), cs = getComputedStyle(wrap);
    var textL = r.left + parseFloat(cs.paddingLeft), textR = r.right - parseFloat(cs.paddingRight);
    var lastCol = Math.floor(W / CELL) - 1;
    sides = [
      { c0: 0, c1: Math.floor((textL - CLEAR) / CELL) - 1 },
      { c0: Math.ceil((textR + CLEAR) / CELL), c1: lastCol }
    ].filter(function (s) { return s.c1 - s.c0 >= 1; });   // phones: no room, no pixels
    clusters = [];
    fill(!frozen());   // arriving mid-features: show them at once, since the clock is stopped
    kick();
  }

  // The part of the viewport where main (not the orange bands) shows, in grid rows.
  function visibleRows() {
    var m = main.getBoundingClientRect();
    return { r0: Math.max(0, Math.ceil(m.top / CELL)), r1: Math.min(Math.floor(H / CELL), Math.floor(m.bottom / CELL)) - 1 };
  }

  function target(rows) {
    var cols = 0;
    sides.forEach(function (s) { cols += s.c1 - s.c0 + 1; });
    return Math.min(MAX, Math.round(cols * CELL * Math.max(0, rows.r1 - rows.r0 + 1) * CELL * DENSITY));
  }

  function taken() {
    var set = {};
    clusters.forEach(function (k) { k.cells.forEach(function (p) { set[p.c + ',' + p.r] = 1; }); });
    return set;
  }

  // Fits in its gutter and keeps a one-cell gap from every other cluster.
  function fits(cells, side, busy) {
    for (var i = 0; i < cells.length; i++) {
      var p = cells[i];
      if (p.c < side.c0 || p.c > side.c1) return false;
      for (var dc = -1; dc <= 1; dc++) for (var dr = -1; dr <= 1; dr++) if (busy[(p.c + dc) + ',' + (p.r + dr)]) return false;
    }
    return true;
  }

  function spawn(rows, staggerStart) {
    if (!sides.length || rows.r1 - rows.r0 < 3) return;
    var busy = taken();
    for (var tries = 0; tries < 10; tries++) {
      var side = sides[Math.random() * sides.length | 0];
      var shape = SHAPES[Math.random() * SHAPES.length | 0];
      var c = Math.round(rand(side.c0, side.c1)), r = Math.round(rand(rows.r0, rows.r1));
      var born = clock + (staggerStart ? rand(0, 1600) : 0), life = reduce ? Infinity : rand(1800, 5200);
      var cells = shape.map(function (p, i) {
        return { c: c + p.c, r: r + p.r, o: p.o || Math.random() < 0.12,
          on: born + i * rand(50, 120), off: born + life + rand(0, 450) };
      });
      if (!fits(cells, side, busy)) continue;
      var walker = !reduce && Math.random() < 0.45;
      clusters.push({ cells: cells, side: side, dir: walker ? DIRS[Math.random() * 4 | 0] : null,
        every: rand(180, 380), stepAt: born + rand(300, 700), end: born + life + 500 });
      return;
    }
  }

  function fill(stagger) {
    var rows = visibleRows(), n = target(rows);
    for (var i = clusters.length; i < n; i++) spawn(rows, stagger);
  }

  function step(k) {
    var moved = k.cells.map(function (p) { return { c: p.c + k.dir[0], r: p.r + k.dir[1], o: p.o, on: p.on, off: p.off }; });
    var others = {};
    clusters.forEach(function (o) { if (o !== k) o.cells.forEach(function (p) { others[p.c + ',' + p.r] = 1; }); });
    if (fits(moved, k.side, others)) k.cells = moved;
    else k.dir = Math.random() < 0.5 ? DIRS[Math.random() * 4 | 0] : null;   // blocked: turn, or settle
  }

  function update() {
    clusters = clusters.filter(function (k) { return k.end > clock; });
    clusters.forEach(function (k) {
      if (k.dir && clock >= k.stepAt) { step(k); k.stepAt = clock + k.every; }
    });
    var rows = visibleRows();
    if (clock >= nextSpawn && clusters.length < target(rows)) { spawn(rows, false); nextSpawn = clock + rand(60, 160); }
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var m = main.getBoundingClientRect();
    if (m.bottom <= 0 || m.top >= H) return;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, m.top, W, m.bottom - m.top); ctx.clip();
    ctx.fillStyle = color;
    ctx.beginPath();
    clusters.forEach(function (k) {
      k.cells.forEach(function (p) {
        if (clock < p.on || clock >= p.off) return;
        var x = p.c * CELL, y = p.r * CELL;
        ctx.rect(x, y, CELL, CELL);
        if (p.o) { ctx.rect(x + 1.5, y + 1.5, CELL - 3, CELL - 3); ctx.rect(x + 4, y + 4, 4, 4); }   // even-odd: ring, hole, dot
      });
    });
    ctx.fill('evenodd');
    ctx.restore();
  }

  // Still while the feature list fills the screen; moving again once the FAQ comes up.
  function frozen() {
    if (!features || !faq) return false;
    return features.getBoundingClientRect().top < H * 0.6 && faq.getBoundingClientRect().top > H * 0.85;
  }
  function inView() {
    var m = main.getBoundingClientRect();
    return m.bottom > 0 && m.top < H;
  }

  function frame(now) {
    raf = 0;
    var dt = Math.min(50, now - last); last = now;
    var still = reduce || frozen() || !inView() || document.hidden;
    if (!still) { clock += dt; update(); }
    else if (reduce) fill(false);   // no motion: just keep the visible gutters filled
    draw();
    if (!still) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }

  window.addEventListener('resize', resize);
  window.addEventListener('scroll', kick, { passive: true });
  document.addEventListener('visibilitychange', kick);
  resize();
})();
