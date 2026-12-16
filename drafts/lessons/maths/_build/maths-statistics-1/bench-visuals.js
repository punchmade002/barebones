// Drawn diagrams for the Statistics 1 lesson (lessons/maths-statistics-1.js), shown in Bear's chat by id
// (bear-chat.js visualHtml). Pre-drawn and checked, never made by the model. The stat- classes in bear-chat.css:
// a value block (.stat-val), the median block or line (.stat-mid), the level line of a mean (.stat-mean), a ring
// (.stat-ring), a struck-through label (.stat-strike), an empty or unknown place (.stat-empty). Every coloured thing
// also carries printed text. Each entry has the picture and a line telling Bear what it shows.
(function () {
  "use strict";

  const pic = (html) => ({ html, desc: html.match(/aria-label="([^"]*)"/)[1] });
  const T = (x, y, text, cls = "t", anchor = "middle") => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
  // A line with its head drawn as a triangle (no markers: their ids would clash between pictures).
  function A(x1, y1, x2, y2, cls = "arr-ink", head = 7) {
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - head * Math.cos(a), by = y2 - head * Math.sin(a);
    const px = (head * 0.6) * Math.sin(a), py = (head * 0.6) * Math.cos(a);
    return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"/>` +
      `<polygon class="${cls}-h" points="${x2},${y2} ${(bx + px).toFixed(1)},${(by - py).toFixed(1)} ${(bx - px).toFixed(1)},${(by + py).toFixed(1)}"/>`;
  }
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  // A piece on the move (bear-chat.css .trav), drawn as an extra copy: the still drawing carries the meaning without it.
  const move = (dx, dy, delay = 0, dur = 2.4) => `style="--dx:${dx}px;--dy:${dy}px;animation-delay:${delay}s;animation-duration:${dur}s"`;

  // A value block with its number printed in it.
  const blk = (x, y, w, h, text, cls = "stat-val", extra = "") =>
    `<rect class="${cls}${extra}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>${text === "" ? "" : T(x + w / 2, y + h / 2 + 4, text)}`;
  // A bracket under a span (a line with short ends) and its label.
  const brk = (x1, x2, y, up = 5) => `<polyline class="stat-brk" points="${x1},${y - up} ${x1},${y} ${x2},${y} ${x2},${y - up}"/>`;
  // A strike through a label that starts at x (start-anchored) and is about len px wide.
  const strike = (x, y, len) => `<line class="stat-strike" x1="${x - 3}" y1="${y - 4}" x2="${x + len + 3}" y2="${y - 4}"/>`;
  // A row of blocks, each a value, from x with the given pitch; mid is the index to mark as the median.
  const row = (x, y, vals, pitch, w, h, mid = -1) =>
    vals.map((v, i) => blk(x + i * pitch, y, w, h, v, i === mid ? "stat-mid" : "stat-val")).join("");
  // Copies of the unordered row that slide into the ordered row (stable for repeats).
  function slides(x, y1, y2, vals, pitch, w, h) {
    const idx = vals.map((v, i) => i).sort((a, b) => vals[a] - vals[b] || a - b);
    const target = []; idx.forEach((orig, pos) => { target[orig] = pos; });
    return vals.map((v, i) => `<g class="trav" ${move((target[i] - i) * pitch, y2 - y1, 0.3 + i * 0.15)}>${blk(x + i * pitch, y1, w, h, v)}</g>`).join("");
  }

  // V1: the mean as a share-out. Frame 1 the five families as columns; frame 2 the total and the level line.
  function V1(frame) {
    const counts = [0, 1, 2, 2, 3], cx = (i) => 70 + i * 50, base = 150, bh = 22;
    const cols = counts.map((n, i) => Array.from({ length: n }, (_, k) =>
      blk(cx(i) - 20, base - bh * (k + 1), 40, bh, frame === 1 ? "child" : "")).join("") +
      T(cx(i), base + 18, String(n))).join("");
    const axis = `<line class="arr-ink" x1="40" y1="${base}" x2="300" y2="${base}"/>${T(160, base + 36, "children in each of 5 families", "t m")}`;
    if (frame === 1) return pic(svg(320, 196, "Five columns standing for five families, with blocks labelled child stacked in each. The columns hold 0, 1, 2, 2 and 3 blocks, and the number is printed under each column. Above the columns, a large question mark stands for the mean number of children, labelled the mean of the five families.",
      `${T(160, 26, "the mean of the five families", "t m")}${T(160, 62, "?", "t q")}${cols}${axis}`));
    const ly = base - 1.6 * bh;
    return pic(svg(320, 252, "The same five columns of blocks, 0, 1, 2, 2 and 3 children, with the total written above: 0 + 1 + 2 + 2 + 3 = 8 children, and 8 children divided by 5 families. A level line across all five columns sits at height 1.6, drawn between the first and second block, and is labelled mean = 1.6 in the key below. Under it: no family has 1.6 children. No block is cut into parts. Each block is one child.",
      `${T(160, 18, "total: 0 + 1 + 2 + 2 + 3 = 8 children", "t")}${T(160, 36, "8 children ÷ 5 families", "t")}
      ${cols}${axis}<line class="stat-mean" x1="36" y1="${ly}" x2="304" y2="${ly}"/>
      <line class="stat-mean" x1="70" y1="212" x2="104" y2="212"/>${T(112, 216, "mean = 1.6", "t", "start")}
      ${T(160, 238, "no family has 1.6 children (each block is 1 child)", "t m")}`));
  }

  // V2: numbers or labels, two piles.
  const card = (x, y, w, text) => `<rect class="box" x="${x}" y="${y}" width="${w}" height="24" rx="6"/>${T(x + w / 2, y + 16, text)}`;
  const V2 = pic(svg(320, 250, "Variable cards sorted into two piles. Left pile, headed numerical: you can add or average it, holds two cards: number of goals and height. Right pile, headed categorical: a label, holds three cards: eye colour, county, and a jersey card reading No. 9 with a note beside it: a number used as a name, so it is categorical.",
    `<rect class="box" x="6" y="6" width="150" height="238" rx="10"/><rect class="box" x="164" y="6" width="150" height="238" rx="10"/>
    ${T(81, 26, "numerical:")}${T(81, 42, "you can add", "t m")}${T(81, 56, "or average it", "t m")}
    ${T(239, 26, "categorical:")}${T(239, 42, "a label", "t m")}
    ${card(20, 78, 122, "number of goals")}${card(20, 112, 122, "height")}
    ${card(178, 78, 122, "eye colour")}${card(178, 112, 122, "county")}${card(178, 146, 122, "jersey: No. 9")}
    ${T(239, 190, "a number used", "t m")}${T(239, 204, "as a name", "t m")}${A(239, 176, 239, 174, "arr-ink", 1)}`));

  // V3: two kinds of label.
  const V3 = pic(svg(320, 220, "Two kinds of label. Top: the cards S, M and L sit in a row along an arrow pointing right, labelled has an order: ordinal. Bottom: the cards red, blue and green lie scattered in a loose heap with no arrow, labelled no order: nominal.",
    `${card(30, 22, 50, "S")}${card(130, 22, 50, "M")}${card(230, 22, 50, "L")}${A(30, 64, 290, 64)}
    ${T(160, 90, "has an order: ordinal")}
    <rect class="box" x="60" y="118" width="64" height="24" rx="6" transform="rotate(-8 92 130)"/>${T(92, 134, "red")}
    <rect class="box" x="130" y="134" width="64" height="24" rx="6" transform="rotate(6 162 146)"/>${T(162, 150, "blue")}
    <rect class="box" x="190" y="116" width="64" height="24" rx="6" transform="rotate(-4 222 128)"/>${T(222, 132, "green")}
    ${T(160, 192, "no order: nominal")}`));

  // V4: separate values or any value in a range (f1); the exam's tick-box layout (f2).
  function V4(frame) {
    if (frame === 1) {
      const goals = [0, 1, 2, 3].map((n, i) => `<circle class="stat-dot" cx="${24 + i * 34}" cy="52" r="7"/>${T(24 + i * 34, 76, String(n))}`).join("");
      const shoes = [["40", 34], ["40.5", 78], ["41", 122]].map(([s, x]) => `<circle class="stat-dot" cx="${x}" cy="198" r="7"/>${T(x, 222, s)}`).join("");
      return pic(svg(320, 270, "Left: goals as a row of separate dots at 0, 1, 2 and 3 with gaps between them, labelled separate values you could list (usually counted): discrete. Right: a ruler zoomed in from 164 to 165 cm with two points marked, 164.3 and 164.37, labelled any value in a range (usually measured): continuous. Bottom left: shoe sizes 40, 40.5 and 41 drawn as three separate dots with nothing between them, labelled discrete, even with half sizes.",
        `${T(78, 26, "goals", "t m")}${goals}
        ${T(78, 106, "separate values you", "t m")}${T(78, 120, "could list (usually", "t m")}${T(78, 134, "counted):", "t m")}${T(78, 152, "discrete")}
        <line class="arr-ink" x1="172" y1="52" x2="308" y2="52"/><line class="arr-ink" x1="172" y1="44" x2="172" y2="60"/><line class="arr-ink" x1="308" y1="44" x2="308" y2="60"/>
        <circle class="stat-dot" cx="212.8" cy="52" r="4"/><circle class="stat-dot" cx="221.3" cy="52" r="4"/>
        ${T(212, 36, "164.3", "t m", "end")}${T(222, 36, "164.37", "t m", "start")}${T(172, 76, "164")}${T(308, 76, "165")}${T(240, 26, "height in cm", "t m")}
        ${T(240, 106, "any value in a range", "t m")}${T(240, 120, "(usually measured):", "t m")}${T(240, 138, "continuous")}
        <line class="arr-ink" x1="16" y1="172" x2="304" y2="172"/>
        ${shoes}${T(220, 198, "shoe sizes: separate", "t m")}${T(220, 212, "dots, nothing between", "t m")}${T(160, 252, "discrete, even with half sizes")}`));
    }
    const rows = ["categorical nominal", "categorical ordinal", "numerical discrete", "numerical continuous"].map((s, i) =>
      `<rect class="box" x="20" y="${58 + i * 28}" width="18" height="18" rx="3"/>${T(48, 72 + i * 28, s, "t", "start")}`).join("");
    return pic(svg(320, 250, "The exam's tick-box layout for the variable height. Four rows each with an empty box: categorical nominal, categorical ordinal, numerical discrete, numerical continuous. A tick is in the box for numerical continuous. Below, an explanation line reads: any value between two whole numbers (measured).",
      `${T(160, 20, "Tick one box. Explain your choice.", "t")}${T(160, 40, "variable: height", "t m")}${rows}
      <polyline class="stat-tick" points="23,141 28,148 36,132"/>${T(150, 142, "tick", "t m", "start")}
      ${T(20, 192, "Explain your choice:", "t m", "start")}
      <line class="stat-brk" x1="20" y1="212" x2="300" y2="212"/><line class="stat-brk" x1="20" y1="234" x2="300" y2="234"/>
      ${T(24, 208, "any value between two whole numbers", "t", "start")}${T(24, 230, "(measured)", "t", "start")}`));
  }

  // V5: one value or two.
  const cell = (x, y, w, text, cls = "box") => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="24"/>${T(x + w / 2, y + 16, text)}`;
  const pairBrk = (x, y) => `<polyline class="stat-brk" points="${x},${y + 3} ${x + 6},${y + 3} ${x + 6},${y + 21} ${x},${y + 21}"/>`;
  const V5 = (() => {
    const h = [150, 158, 162, 155], s = [148, 160, 161, 157];
    const left = cell(14, 30, 70, "height", "stat-val") + h.map((v, i) => cell(14, 54 + i * 24, 70, String(v))).join("");
    const right = cell(140, 30, 70, "height", "stat-val") + cell(210, 30, 70, "arm span", "stat-val") +
      h.map((v, i) => cell(140, 54 + i * 24, 70, String(v)) + cell(210, 54 + i * 24, 70, String(s[i])) + pairBrk(284, 54 + i * 24)).join("");
    return pic(svg(320, 220, "Two small tables for the same 4 students. Left, one column headed height with 4 values: 150, 158, 162 and 155, labelled univariate: one value for each student. Right, two columns headed height and arm span with 4 rows: 150 and 148, 158 and 160, 162 and 161, 155 and 157, each row bracketed as a pair, labelled bivariate: two values for each student, kept in pairs.",
      `${T(49, 18, "4 students", "t m")}${left}${T(210, 18, "the same 4 students", "t m")}${right}
      ${T(49, 176, "univariate:")}${T(49, 192, "one value for", "t m")}${T(49, 206, "each student", "t m")}
      ${T(212, 176, "bivariate: two values for")}${T(212, 192, "each student,", "t m")}${T(212, 206, "kept in pairs", "t m")}`));
  })();

  // V6: the ordered row. Frame 1 an odd number of values; frame 2 an even number.
  function V6(frame) {
    if (frame === 1) {
      const v = [9, 3, 7, 4, 7, 6, 5], o = [...v].sort((a, b) => a - b), x0 = 14, p = 42, w = 36, h = 28;
      const mx = x0 + 3 * p + w / 2;
      return pic(svg(320, 250, "Seven value blocks, 9, 3, 7, 4, 7, 6 and 5, as given in the top row, slide down into order in the lower row: 3, 4, 5, 6, 7, 7, 9. Both 7s are kept, labelled a repeat counts every time. The 4th block, 6, is marked: median = 6. Brackets show 3 values before it and 3 after it. The position is (7 + 1) ÷ 2 = 4th.",
        `${T(160, 16, "as given", "t m")}${row(x0, 24, v, p, w, h)}${T(160, 90, "in order, smallest to largest", "t m")}
        ${row(x0, 100, o, p, w, h, 3)}${slides(x0, 24, 100, v, p, w, h)}
        ${brk(x0, x0 + 2 * p + w, 150)}${T(x0 + (2 * p + w) / 2, 168, "3 before it", "t m")}
        ${brk(x0 + 4 * p, x0 + 6 * p + w, 150)}${T(x0 + 5 * p + w / 2, 168, "3 after it", "t m")}
        ${T(mx, 142, "median = 6")}${T(mx, 196, "position (7 + 1) ÷ 2 = 4th")}${T(160, 226, "both 7s stay in: a repeat counts every time", "t m")}`));
    }
    const v = [4, 10, 7, 2, 9, 6], o = [...v].sort((a, b) => a - b), x0 = 16, p = 48, w = 40, h = 28;
    return pic(svg(320, 240, "Six value blocks, 4, 10, 7, 2, 9 and 6, as given in the top row, slide down into order in the lower row: 2, 4, 6, 7, 9, 10. The 3rd and 4th blocks, 6 and 7, are bracketed and marked median. The position is (6 + 1) ÷ 2 = 3.5, halfway between the 3rd and 4th. Halfway: (6 + 7) ÷ 2 = 6.5.",
      `${T(160, 16, "as given", "t m")}${row(x0, 24, v, p, w, h)}${T(160, 90, "in order, smallest to largest", "t m")}
      ${row(x0, 100, o, p, w, h)}${blk(x0 + 2 * p, 100, w, h, "6", "stat-mid")}${blk(x0 + 3 * p, 100, w, h, "7", "stat-mid")}${slides(x0, 24, 100, v, p, w, h)}
      ${brk(x0 + 2 * p, x0 + 3 * p + w, 150)}${T(x0 + 2.5 * p + w / 2, 142, "3rd and 4th", "t m")}
      ${T(160, 176, "(6 + 1) ÷ 2 = 3.5: halfway between the 3rd and 4th")}${T(160, 204, "(6 + 7) ÷ 2 = 6.5")}${T(160, 226, "median: the middle of the ordered row", "t m")}`));
  }

  // V7: the mode. Frame 1 dots over a number line; frame 2 a tally.
  function V7(frame) {
    if (frame === 1) {
      const vals = [2, 6, 2, 9, 2, 6], X = (n) => 20 + n * 28, base = 150, seen = {};
      const dots = vals.map((n) => { const k = (seen[n] = (seen[n] || 0) + 1); return `<circle class="stat-dot" cx="${X(n)}" cy="${base - 8 - 15 * (k - 1) - 7}" r="7"/>`; }).join("");
      const ticks = Array.from({ length: 11 }, (_, n) => `<line class="arr-ink" x1="${X(n)}" y1="${base}" x2="${X(n)}" y2="${base + 5}"/>${T(X(n), base + 20, String(n), "t m")}`).join("");
      return pic(svg(320, 250, "The values 2, 6, 2, 9, 2, 6 stacked as dots over a number line from 0 to 10: three dots over 2, two over 6, one over 9. The column over 2 is ringed and labelled mode = 2, the value. Beside it: 2 appears 3 times, and 3 is how often, not the mode. A key across the bottom: mean: share out, median: middle, mode: most common.",
        `${dots}<line class="arr-ink" x1="${X(0) - 8}" y1="${base}" x2="${X(10) + 8}" y2="${base}"/>${ticks}
        <rect class="stat-ring" x="${X(2) - 14}" y="${base - 56}" width="28" height="54" rx="8"/>${T(X(2), base - 66, "mode = 2, the value")}
        ${T(244, 38, "2 appears 3 times:", "t m")}${T(244, 54, "3 is how often,", "t m")}${T(244, 70, "not the mode", "t m")}
        ${T(160, 214, "mean: share out · median: middle", "t m")}${T(160, 232, "mode: most common", "t m")}`));
    }
    const tally = (x, y, n) => Array.from({ length: n }, (_, i) => {
      const gx = x + i * 7 + (i >= 4 ? 8 : 0); return `<line class="stat-tally" x1="${gx}" y1="${y - 14}" x2="${gx}" y2="${y + 2}"/>`; }).join("");
    return pic(svg(320, 240, "A tally list of favourite subjects: Maths 4 strokes, English 6 strokes (a group of four then two), Art 3 strokes. Below the tally, a large question mark with the words: which average fits these labels?",
      `${T(16, 44, "Maths", "t", "start")}${tally(100, 44, 4)}${T(16, 80, "English", "t", "start")}${tally(100, 80, 6)}${T(16, 116, "Art", "t", "start")}${tally(100, 116, 3)}
      ${T(160, 180, "?", "t q")}${T(160, 212, "which average fits these labels?", "t")}`));
  }

  // V14: the range.
  const V14 = (() => {
    const X = (n) => 20 + n * 18, y = 96, vals = [4, 8, 15, 5, 13];
    const dots = vals.map((n) => `<circle class="stat-dot" cx="${X(n)}" cy="${y - 14}" r="7"/>`).join("");
    const ticks = Array.from({ length: 9 }, (_, i) => `<line class="arr-ink" x1="${X(i * 2)}" y1="${y}" x2="${X(i * 2)}" y2="${y + 5}"/>${T(X(i * 2), y + 20, String(i * 2), "t m")}`).join("");
    return pic(svg(320, 236, "The values 4, 8, 15, 5 and 13 as dots on a number line from 0 to 16. The smallest, 4, and the largest, 15, are ringed and labelled smallest and largest. A bracket between them is labelled range = 15 − 4 = 11. Below, 4 to 15 is struck through, with the note: one number, not an interval.",
      `<line class="arr-ink" x1="12" y1="${y}" x2="308" y2="${y}"/>${ticks}${dots}
      <circle class="stat-ring" cx="${X(4)}" cy="${y - 14}" r="12"/><circle class="stat-ring" cx="${X(15)}" cy="${y - 14}" r="12"/>
      ${T(X(4), y - 38, "smallest", "t m")}${T(X(15), y - 38, "largest", "t m")}
      ${brk(X(4), X(15), y + 52, 6)}${T((X(4) + X(15)) / 2, y + 74, "range = 15 − 4 = 11")}
      ${T(80, 202, "4 to 15", "t", "start")}${strike(80, 202, 46)}${T(150, 202, "one number, not an interval", "t m", "start")}`));
  })();

  // V8: what a median means.
  const V8 = (() => {
    const x0 = 17, p = 26, w = 22, base = 100;
    const bars = Array.from({ length: 11 }, (_, i) => {
      const h = 24 + i * 4; return `<rect class="${i === 5 ? "stat-mid" : "stat-val"}" x="${x0 + i * p}" y="${base - h}" width="${w}" height="${h}" rx="2"/>`; }).join("");
    return pic(svg(320, 220, "Eleven figures in a line from shortest to tallest. The 6th figure is marked by a line labelled median. The 5 figures to its left are bracketed: 5 before it (shorter). The 5 figures to its right are bracketed: 5 after it (taller). Under the picture the rule sentence: The median is the middle of the ordered list: as many values come before it as after it.",
      `${bars}<line class="arr-ink" x1="10" y1="${base}" x2="310" y2="${base}"/>${T(x0 + 5 * p + w / 2, 34, "median")}<line class="stat-mid" x1="${x0 + 5 * p + w / 2}" y1="38" x2="${x0 + 5 * p + w / 2}" y2="${base - 46}"/>
      ${brk(x0, x0 + 4 * p + w, 114, -6)}${T(80, 140, "5 before it (shorter)", "t m")}
      ${brk(x0 + 6 * p, x0 + 10 * p + w, 114, -6)}${T(238, 140, "5 after it (taller)", "t m")}
      ${T(160, 172, "The median is the middle of the ordered list:")}${T(160, 190, "as many values come before it", "t")}${T(160, 206, "as after it.", "t")}`));
  })();

  // V11: working back from a mean.
  const V11 = (() => {
    const base = 152, s = 2, left = [0, 1, 2, 3].map((i) => blk(20 + i * 32, base - 15 * s, 26, 15 * s, "15")).join("");
    const k1 = base - 10 * s, k2 = k1 - 12 * s, k3 = k2 - 20 * s, k4 = k3 - 18 * s;
    return pic(svg(320, 214, "Left: four bars of equal height, each 15, levelled at a mean line labelled mean = 15, with the note 4 × 15 = 60 in total. Right: a stack. Three known bars 10, 12 and 20 are stacked and bracketed = 42. On top, a dashed bar labelled ? = 60 − 42 = 18 completes the stack to 60.",
      `${left}<line class="stat-mean" x1="14" y1="${base - 15 * s}" x2="148" y2="${base - 15 * s}"/>${T(82, base - 15 * s - 8, "mean = 15")}
      <line class="arr-ink" x1="14" y1="${base}" x2="148" y2="${base}"/>${T(82, 176, "4 × 15 = 60 in total")}
      <line class="arr-ink" x1="180" y1="${base}" x2="256" y2="${base}"/>
      ${blk(190, k1, 44, 10 * s, "10")}${blk(190, k2, 44, 12 * s, "12")}${blk(190, k3, 44, 20 * s, "20")}
      <rect class="stat-empty" x="190" y="${k4}" width="44" height="${18 * s}" rx="3"/>${T(212, k4 + 18 * s / 2 + 4, "?")}
      ${T(212, k4 - 8, "? = 60 − 42 = 18")}
      <polyline class="stat-brk" points="242,${k3} 248,${k3} 248,${base} 242,${base}"/>${T(254, (k3 + base) / 2 + 4, "= 42", "t", "start")}
      ${T(212, 176, "known: 10 + 12 + 20", "t m")}`));
  })();

  // V15: five boxes filled from the facts, in order.
  const V15 = (() => {
    const x0 = 16, p = 58, w = 50, y = 74, h = 40, vals = ["3", "4", "8", "10", "10"];
    const boxes = vals.map((v, i) => blk(x0 + i * p, y, w, h, v, i === 2 ? "stat-mid" : "stat-val")).join("");
    const ords = vals.map((_, i) => T(x0 + i * p + w / 2, y + h + 16, ["1st", "2nd", "3rd", "4th", "5th"][i], "t m")).join("");
    const drop = (i, delay) => `<g class="trav" ${move(0, 64, delay)}>${blk(x0 + i * p, y - 64, w, h, vals[i])}</g>`;
    return pic(svg(320, 290, "Five boxes in a row, smallest to largest, filled 3, 4, 8, 10, 10. Notes: the 1st is 3, given. The 3rd is 8, the median: the 3rd of 5. The 4th and 5th are 10 and 10: the mode 10 turns up at least twice, and it is above 8. The 2nd box fills last: the total is 5 × 7 = 35, so 35 − 3 − 8 − 10 − 10 = 4. Each number drops in, in that order.",
      `${T(160, 16, "smallest to largest", "t m")}${boxes}${ords}${drop(2, 0.3)}${drop(3, 1.3)}${drop(4, 1.9)}${drop(1, 3)}
      ${T(16, 178, "1st: 3 is given", "t", "start")}
      ${T(16, 198, "3rd: median is the 3rd of 5, so 8", "t", "start")}
      ${T(16, 218, "4th, 5th: mode 10 turns up at least twice,", "t", "start")}${T(16, 234, "and it is above 8, so both are 10", "t", "start")}
      ${T(16, 254, "2nd, last: total = 5 × 7 = 35", "t", "start")}${T(16, 272, "35 − 3 − 8 − 10 − 10 = 4", "t", "start")}`));
  })();

  window.BEAR_VISUALS = Object.assign(window.BEAR_VISUALS || {}, {
    "stat1-V1": { 1: V1(1), 2: V1(2) },
    "stat1-V2": { 1: V2 },
    "stat1-V3": { 1: V3 },
    "stat1-V4": { 1: V4(1), 2: V4(2) },
    "stat1-V5": { 1: V5 },
    "stat1-V6": { 1: V6(1), 2: V6(2) },
    "stat1-V7": { 1: V7(1), 2: V7(2) },
    "stat1-V14": { 1: V14 },
    "stat1-V8": { 1: V8 },
    "stat1-V11": { 1: V11 },
    "stat1-V15": { 1: V15 },
  });
})();
