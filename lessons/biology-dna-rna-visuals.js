// Drawn diagrams for the DNA and RNA lesson (lessons/biology-dna-rna.js), shown in Bear's chat by id (bear-chat.js
// visualHtml). Pre-drawn and checked, never made by the model. One model all the way through, the notes' own
// (bio10-s1 block 0): a nucleotide is a circle (phosphate), a pentagon (sugar) and a rectangle (base). Colours come
// from bear-chat.css's DNA classes; every base prints its letter, and purines (A, G) are drawn longer than
// pyrimidines (T, C, U). Each entry has the picture and a line telling Bear what it shows.
(function () {
  "use strict";

  const T = (x, y, text, cls = "t", anchor = "middle") => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
  // A line with its head drawn as a triangle (no markers: their ids would clash between pictures). Grey by default:
  // the blue arrow means water moving, which only the osmosis lesson draws.
  function A(x1, y1, x2, y2, cls = "arr-ink", head = 7) {
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - head * Math.cos(a), by = y2 - head * Math.sin(a);
    const px = (head * 0.6) * Math.sin(a), py = (head * 0.6) * Math.cos(a);
    return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"/>` +
      `<polygon class="${cls}-h" points="${x2},${y2} ${(bx + px).toFixed(1)},${(by - py).toFixed(1)} ${(bx - px).toFixed(1)},${(by + py).toFixed(1)}"/>`;
  }
  // Anything on the move (bear-chat.css .trav): drawn at its start, it slides by (dx, dy), fades, and goes again.
  // The still drawing underneath always carries the meaning, because reduced motion hides moving pieces.
  const M = (inner, dx, dy, delay = 0, dur = 2.4) =>
    `<g class="trav" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${delay}s;animation-duration:${dur}s">${inner}</g>`;
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;

  // The notes' three shapes.
  const PH = (x, y, r = 6) => `<circle class="dna-p" cx="${x}" cy="${y}" r="${r}"/>`;
  const SUG = (x, y, r = 9) => `<polygon class="dna-sug" points="${[0, 1, 2, 3, 4].map((i) => {
    const a = -Math.PI / 2 + (2 * Math.PI / 5) * i;
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ")}"/>`;
  const LONG = { A: 1, G: 1 }; // purines
  const len = (L, long = 28, short = 19) => (LONG[L] ? long : short);
  // A base rectangle from (x, y) pointing d ("d" down, "u" up, "r" right, "l" left), 14 thick, its letter inside.
  function B(x, y, L, d = "d", long = 28, short = 19) {
    const n = len(L, long, short), w = 14;
    const [rx, ry, rw, rh] = d === "d" ? [x - w / 2, y, w, n] : d === "u" ? [x - w / 2, y - n, w, n]
      : d === "r" ? [x, y - w / 2, n, w] : [x - n, y - w / 2, n, w];
    return `<rect class="dna-b ${L.toLowerCase()}" x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="2"/>` +
      T(rx + rw / 2, ry + rh / 2 + 4, L, "t");
  }
  // One nucleotide as a strand draws it: phosphate to the left of its sugar, base hanging down from the sugar.
  const nuc = (cx, cy, L, gap = 18) => `<line class="dna-cov" x1="${cx - gap}" y1="${cy}" x2="${cx}" y2="${cy}"/>${PH(cx - gap, cy)}${SUG(cx, cy)}` +
    `<line class="dna-cov" x1="${cx}" y1="${cy + 8}" x2="${cx}" y2="${cy + 12}"/>${B(cx, cy + 12, L)}`;
  // A strand: phosphate, sugar, phosphate, sugar…, one base per sugar.
  function strand(x0, y, seq, dx = 34) {
    const xs = [...seq].map((_, i) => x0 + i * dx);
    let s = `<line class="dna-cov" x1="${x0 - dx / 2}" y1="${y}" x2="${xs[xs.length - 1]}" y2="${y}"/>`;
    [...seq].forEach((L, i) => {
      s += `${PH(xs[i] - dx / 2, y)}<line class="dna-cov" x1="${xs[i]}" y1="${y + 8}" x2="${xs[i]}" y2="${y + 12}"/>${B(xs[i], y + 12, L)}${SUG(xs[i], y)}`;
    });
    return s;
  }
  const X = (x1, y1, x2, y2) => `<line class="dna-x" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line class="dna-x" x1="${x1}" y1="${y2}" x2="${x2}" y2="${y1}"/>`;

  // V1: DNA's alphabet. Frame 1 is the hook (four letters, and a ?); frame 2 the answer (A2): order is the message.
  function V1(frame) {
    const four = (y) => ["A", "T", "C", "G"].map((L, i) => B(40 + i * 34, y, L)).join("");
    if (frame === 1) {
      return svg(320, 150, "DNA's alphabet. Four base rectangles, each printed with one letter: A, T, C and G, with A and G drawn longer than T and C. An arrow leads from them to a box with a big question mark, labelled every instruction for building and running a body.", `
        ${T(91, 30, "four letters", "t")}${four(44)}
        ${A(168, 60, 210, 60)}
        <rect class="hide" x="216" y="22" width="94" height="76" rx="10"/>${T(263, 70, "?", "t q")}
        ${T(263, 118, "every instruction for", "t m")}${T(263, 132, "building and running", "t m")}${T(263, 146, "a body", "t m")}`);
    }
    const names = ["adenine", "thymine", "cytosine", "guanine"];
    return svg(320, 250, "The four DNA bases as rectangles printed A, T, C and G (adenine, thymine, cytosine, guanine), A and G drawn longer. Below, two strands of 8 nucleotides each, every nucleotide a circle, a pentagon and a base. The first reads ATGCCTAG, the second GATCCTAG: the same letters in a different order, labelled same letters, different order, different message.", `
      ${["A", "T", "C", "G"].map((L, i) => B(52 + i * 72, 10, L) + T(52 + i * 72, 54, names[i], "t m")).join("")}
      ${T(10, 86, "strand 1", "t m", "start")}${strand(44, 100, "ATGCCTAG")}
      ${T(10, 166, "strand 2", "t m", "start")}${strand(44, 180, "GATCCTAG")}
      ${T(160, 244, "same letters, different order, different message", "t")}`);
  }

  // V2: one nucleotide, its three parts arriving one after another; then what counts as one nucleotide.
  const V2 = svg(320, 258, "One nucleotide, drawn large: a circle labelled phosphate, joined to a pentagon labelled five-carbon sugar (deoxyribose in DNA, ribose in RNA), joined to a rectangle labelled nitrogenous base. Below, two small nucleotides: a box round all three parts, labelled one nucleotide, and a box round the base alone, crossed out, labelled only the base: not a nucleotide.", `
    <line class="dna-cov" x1="46" y1="56" x2="110" y2="56"/><line class="dna-cov" x1="110" y1="72" x2="110" y2="80"/>
    ${PH(46, 56, 14)}${SUG(110, 56, 18)}${B(110, 80, "A", "d", 44, 30)}
    ${M(PH(-14, 56, 14), 60, 0, 0, 3)}${M(SUG(50, 56, 18), 60, 0, 0.6, 3)}${M(B(110, 80, "A", "d", 44, 30), 0, 0, 1.2, 3)}
    ${T(46, 90, "phosphate", "t")}
    ${T(140, 46, "five-carbon sugar", "t", "start")}${T(140, 61, "deoxyribose in DNA", "t m", "start")}${T(140, 75, "ribose in RNA", "t m", "start")}
    ${T(128, 108, "nitrogenous base", "t", "start")}
    <line class="arr-ink" x1="10" y1="140" x2="310" y2="140"/>
    <rect class="dna-hi" x="44" y="152" width="70" height="66" rx="6"/>${nuc(90, 168, "A", 34)}
    <rect class="dna-hi" x="214" y="176" width="22" height="38" rx="4"/>${nuc(225, 168, "A", 34)}${X(208, 170, 242, 220)}
    ${T(80, 236, "one nucleotide", "t")}${T(226, 236, "only the base:", "t")}${T(226, 249, "not a nucleotide", "t m")}`);

  // V3: joining nucleotides. Left: condensation, water removed; right: a strand with its covalent backbone.
  const V3 = svg(320, 196, "Left: two nucleotides joining. A new bond, from the sugar of the first to the phosphate of the second, is highlighted, and a water molecule leaves it, labelled condensation: one water removed per bond. Right: four nucleotides in a strand, bases A, T, G and C sticking out on one side, the sugar-phosphate backbone a thick line labelled strong covalent bonds.", `
    ${T(80, 16, "two nucleotides join", "t")}${T(240, 16, "a strand", "t")}
    ${nuc(46, 70, "A")}${nuc(112, 70, "T")}
    <rect class="dna-hi" x="54" y="62" width="40" height="16" rx="4"/><line class="dna-cov" x1="55" y1="70" x2="94" y2="70"/>${PH(94, 70)}${SUG(112, 70)}
    ${A(74, 60, 74, 42)}<circle class="w bead" cx="74" cy="34" r="6"/>${T(84, 38, "water", "t m", "start")}
    ${M('<circle class="w bead" cx="74" cy="64" r="6"/>', 0, -30, 0, 2.2)}${M(nuc(132, 70, "T"), -20, 0, 0.3, 2.2)}
    ${T(80, 140, "condensation: one water", "t m")}${T(80, 154, "removed per bond", "t m")}
    ${strand(196, 70, "ATGC", 36)}
    ${T(240, 36, "backbone: strong", "t m")}${T(240, 50, "covalent bonds", "t m")}
    ${T(240, 140, "bases stick out,", "t m")}${T(240, 154, "one per sugar", "t m")}
    <line class="arr-ink" x1="160" y1="26" x2="160" y2="164"/>
    ${T(160, 186, "sugar of one nucleotide to the phosphate of the next", "t m")}`);

  // V4: the ladder (bio10-s1 block 2 diagram). Frame 1: the pairs and the helix; frame 2: hydrogen bonds, purines
  // and pyrimidines, and why A can't pair with G.
  const PAIRS = [["A", "T"], ["C", "G"], ["T", "A"], ["G", "C"]];
  function ladder(withBonds, slide) {
    const top = 50, bot = 134, xs = [50, 100, 150, 200];
    let s = `<line class="dna-cov" x1="25" y1="${top}" x2="225" y2="${top}"/><line class="dna-cov" x1="25" y1="${bot}" x2="225" y2="${bot}"/>`;
    for (const x of [25, 75, 125, 175, 225]) s += PH(x, top) + PH(x, bot);
    PAIRS.forEach(([u, d], i) => {
      const x = xs[i], uEnd = top + 12 + len(u), dEnd = bot - 12 - len(d);
      s += `<line class="dna-cov" x1="${x}" y1="${top + 8}" x2="${x}" y2="${top + 12}"/><line class="dna-cov" x1="${x}" y1="${bot - 8}" x2="${x}" y2="${bot - 12}"/>`;
      s += B(x, top + 12, u, "d") + B(x, bot - 12, d, "u") + SUG(x, top) + SUG(x, bot);
      if (withBonds) {
        const n = (u === "A" || u === "T") ? [-3, 3] : [-4, 0, 4];
        for (const o of n) s += `<line class="dna-hb" x1="${x + o}" y1="${uEnd}" x2="${x + o}" y2="${dEnd}"/>`;
      }
      if (slide) s += M(B(x, bot + 8, d, "u"), 0, -20, i * 0.4, 2.4);
    });
    return s;
  }
  function V4(frame) {
    if (frame === 1) {
      return svg(320, 230, "The DNA ladder: two straight sugar-phosphate backbones (circles for phosphate, pentagons for the sugar deoxyribose) on the outside, and four complementary base pairs pointing in as the rungs: A with T, C with G, T with A, G with C. Below, a small sketch of the two strands twisted into a double helix.", `
        ${ladder(false, true)}
        ${T(236, 44, "backbone:", "t", "start")}${T(236, 58, "sugar and", "t m", "start")}${T(236, 72, "phosphate", "t m", "start")}
        ${T(236, 92, "complementary", "t m", "start")}${T(236, 106, "base pairs:", "t", "start")}${T(236, 120, "A-T, C-G", "t m", "start")}
        ${T(236, 138, "backbone", "t", "start")}
        <path class="dna-cov" d="M20,180 C40,158 60,158 80,180 S120,202 140,180 S180,158 200,180"/>
        <path class="dna-cov" d="M20,180 C40,202 60,202 80,180 S120,158 140,180 S180,202 200,180"/>
        ${[35, 50, 65, 95, 110, 125, 155, 170, 185].map((x) => `<line class="arr-ink" x1="${x}" y1="172" x2="${x}" y2="188"/>`).join("")}
        ${T(214, 176, "twisted:", "t m", "start")}${T(214, 190, "a double helix", "t m", "start")}
        <g>${PH(20, 220)}${T(30, 224, "phosphate", "t m", "start")}${SUG(100, 220, 7)}${T(110, 224, "sugar (deoxyribose)", "t m", "start")}</g>`);
    }
    return svg(320, 246, "The same ladder of four base pairs, now with hydrogen bonds drawn as dashes between the bases: 2 dashes on each A-T pair and 3 on each C-G pair. Each rung is one long base (a purine, A or G) and one short base (a pyrimidine, T or C), so every rung is the same width. To the right, a ghost rung of A with G, too wide, pushing its backbone out, crossed out. Key: dashes are hydrogen bonds (weak); the solid backbone is strong covalent bonds.", `
      ${ladder(true, false)}
      ${T(276, 22, "A with G:", "t", "middle")}${T(276, 37, "too wide", "t m", "middle")}
      <line class="dna-cov" x1="256" y1="50" x2="296" y2="50"/><path class="dna-cov" d="M256,134 Q276,152 296,134"/><line class="dna-cov" x1="276" y1="131" x2="276" y2="135"/><line class="dna-cov" x1="276" y1="58" x2="276" y2="62"/>
      ${SUG(276, 50)}${B(276, 62, "A", "d")}${B(276, 131, "G", "u")}${SUG(276, 143)}${X(258, 64, 294, 140)}
      ${T(10, 178, "dashes: hydrogen bonds, weak (2 on A-T, 3 on C-G)", "t m", "start")}
      ${T(10, 194, "solid backbone: strong covalent bonds", "t m", "start")}
      ${T(10, 210, "long: purines (A, G) · short: pyrimidines (T, C)", "t m", "start")}
      ${T(10, 228, "one of each per rung, so every rung is the same width", "t m", "start")}`);
  }

  // V5: where DNA is.
  const V5 = svg(320, 232, "Where DNA is. Left, a plant cell: the nucleus with chromosomes inside holds most of the DNA; one mitochondrion and one chloroplast each hold a small loop of DNA; ribosomes, drawn as small dots, contain RNA but no DNA. Right, a bacterium with no nucleus: one loop of DNA in the cytoplasm and two small rings, plasmids.", `
    ${T(105, 14, "plant cell", "t")}${T(262, 34, "bacterium", "t")}
    <rect class="box" x="10" y="22" width="190" height="140" rx="18"/>
    <circle class="box" cx="66" cy="84" r="36"/>
    <path class="dna-cov" d="M50,70 q6,8 0,16 q-6,8 0,16 M66,66 q6,8 0,16 q-6,8 0,16 M82,72 q6,8 0,16 q-6,8 0,14"/>
    ${T(66, 136, "nucleus", "t m")}
    <ellipse class="box" cx="152" cy="58" rx="28" ry="13"/><circle class="dna-cov" cx="152" cy="58" r="4"/>${T(152, 39, "mitochondrion", "t m")}
    <ellipse class="box" cx="152" cy="112" rx="28" ry="14"/><circle class="dna-cov" cx="152" cy="112" r="4"/>${T(152, 140, "chloroplast", "t m")}
    ${[[28, 140], [44, 150], [108, 128], [118, 148], [186, 84], [24, 40], [112, 86], [186, 140]].map(([x, y]) => `<circle class="arr-ink-h" cx="${x}" cy="${y}" r="2.5"/>`).join("")}
    <rect class="box" x="214" y="44" width="96" height="84" rx="30"/>
    <ellipse class="dna-cov" cx="250" cy="86" rx="22" ry="15"/><circle class="dna-cov" cx="292" cy="68" r="6"/><circle class="dna-cov" cx="292" cy="106" r="6"/>
    ${T(262, 146, "a loop of DNA", "t m")}${T(262, 160, "and 2 plasmids", "t m")}
    ${T(10, 184, "nucleus (chromosomes): most of the DNA", "t m", "start")}
    ${T(10, 200, "mitochondrion, chloroplast: a little DNA each", "t m", "start")}
    ${T(10, 216, "dots: ribosomes, RNA but no DNA", "t m", "start")}`);

  // V6: base percentages (bio10-s1 block 3), the notes' own example.
  const bar = ["A", "A", "T", "T", "C", "C", "C", "G", "G", "G"];
  const brace = (x1, x2, y) => `<line class="arr-ink" x1="${x1}" y1="${y}" x2="${x1}" y2="${y + 8}"/><line class="arr-ink" x1="${x1}" y1="${y + 8}" x2="${x2}" y2="${y + 8}"/><line class="arr-ink" x1="${x2}" y1="${y}" x2="${x2}" y2="${y + 8}"/>`;
  const V6 = svg(320, 176, "A bar of 10 blocks, each 10 percent of the bases: 2 A, 2 T, 3 C and 3 G. A bracket joins the A and T blocks (A equals T, 20 percent each) and another the C and G blocks (C equals G, 30 percent each). The working below: 20 percent A, so 20 percent T; 100 minus 40 leaves 60 percent; halved, 30 percent C and 30 percent G.", `
    ${T(160, 16, "100% of the bases, in blocks of 10%", "t m")}
    ${bar.map((L, i) => `<rect class="dna-b ${L.toLowerCase()}" x="${12 + i * 30}" y="26" width="26" height="26" rx="3"/>${T(25 + i * 30, 43, L, "t")}`).join("")}
    ${brace(14, 126, 58)}${brace(134, 306, 58)}
    ${T(70, 84, "A = T: 20% each", "t")}${T(220, 84, "C = G: 30% each", "t")}
    ${T(160, 116, "20% A, so 20% T", "t m")}
    ${T(160, 134, "100% − 40% = 60% left", "t m")}
    ${T(160, 152, "halved: 30% C and 30% G", "t m")}
    ${T(160, 172, "A pairs with T, C with G, so their amounts match", "t m")}`);

  // V7: DNA beside RNA (the notes' RNA diagram, bio10-s1 block 6). Frame 2 rings the differences in turn.
  function dnaSection() {
    let s = `<line class="dna-cov" x1="30" y1="32" x2="30" y2="150"/><line class="dna-cov" x1="122" y1="32" x2="122" y2="150"/>`;
    for (const y of [32, 72, 112, 150]) s += PH(30, y) + PH(122, y);
    [["A", "T"], ["G", "C"], ["T", "A"]].forEach(([l, r], i) => {
      const y = 52 + i * 40;
      s += `<line class="dna-cov" x1="30" y1="${y}" x2="38" y2="${y}"/><line class="dna-cov" x1="114" y1="${y}" x2="122" y2="${y}"/>`;
      s += B(38, y, l, "r") + B(114, y, r, "l") + SUG(30, y) + SUG(122, y);
      const lEnd = 38 + len(l), rEnd = 114 - len(r);
      for (const o of (l === "G" || l === "C") ? [-4, 0, 4] : [-3, 3]) s += `<line class="dna-hb" x1="${lEnd}" y1="${y + o}" x2="${rEnd}" y2="${y + o}"/>`;
    });
    return s;
  }
  function rnaStrand() {
    let s = `<line class="dna-cov" x1="214" y1="30" x2="214" y2="156"/>`;
    for (const y of [30, 66, 102, 138]) s += PH(214, y);
    ["A", "U", "G", "C"].forEach((L, i) => {
      const y = 48 + i * 36;
      s += `<line class="dna-cov" x1="214" y1="${y}" x2="222" y2="${y}"/>` + B(222, y, L, "r") + SUG(214, y);
    });
    return s;
  }
  function V7(frame) {
    const head = `${T(76, 16, "DNA: two strands", "t")}${T(250, 16, "RNA: one strand", "t")}${dnaSection()}${rnaStrand()}`;
    if (frame === 1) {
      return svg(320, 196, "Left, a section of DNA: two backbones with three base pairs between them (A-T, G-C, T-A), held by hydrogen bonds. Right, RNA: a single strand of four nucleotides, its backbone of phosphate circles and ribose pentagons, with the bases A, U, G and C. U, uracil, takes the place of thymine.", `
        ${head}
        ${T(202, 52, "ribose", "t m", "end")}${T(202, 70, "phosphate", "t m", "end")}${T(202, 124, "backbone", "t m", "end")}
        ${T(260, 88, "U: uracil", "t m", "start")}
        ${T(160, 176, "RNA: ribose, not deoxyribose; uracil, not thymine", "t m")}
        ${T(160, 192, "uracil pairs with adenine (A-U)", "t m")}`);
    }
    const ring = (x, y, w, h, i) => `<rect class="dna-win" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>` +
      M(`<rect class="dna-hi" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`, 0, 0, i * 1.5, 6);
    return svg(320, 270, "DNA beside RNA, with the differences ringed one after another. Strands: DNA has two, RNA one (both whole drawings ringed). Sugar: a DNA sugar, deoxyribose, and an RNA sugar, ribose, ringed; deoxy means one oxygen fewer. Base: a T in DNA and the U in RNA ringed; U pairs with A. Below, a list of the differences: strands, sugar, base, size (RNA is shorter and is broken down after use) and job (DNA stores the information, RNA uses it).", `
      ${head}
      ${ring(20, 24, 112, 134, 0)}${ring(204, 24, 58, 144, 0)}
      ${ring(19, 41, 22, 22, 1)}${ring(203, 37, 22, 22, 1)}
      ${ring(36, 124, 22, 16, 2)}${ring(220, 76, 23, 16, 2)}
      ${T(10, 182, "strands: DNA two, RNA one", "t", "start")}
      ${T(10, 200, "sugar: deoxyribose (one oxygen fewer), ribose", "t", "start")}
      ${T(10, 218, "base: thymine in DNA, uracil in RNA (U pairs with A)", "t", "start")}
      ${T(10, 238, "size: RNA is shorter, and broken down after use", "t m", "start")}
      ${T(10, 256, "job: DNA stores the information, RNA uses it", "t m", "start")}`);
  }

  // V8: three kinds of RNA. The mRNA copy leaves the nucleus for a ribosome; a tRNA brings an amino acid.
  // shortcut: the mRNA strip prints its bases as text on one neutral strip, not as coloured base rectangles (too small here).
  const mrna = (x, y) => `<rect class="box" x="${x}" y="${y}" width="66" height="16" rx="3"/>${T(x + 33, y + 12, "AUGGCU", "t m")}`;
  const trna = (x, y) => `<rect class="box" x="${x - 8}" y="${y}" width="16" height="22" rx="3"/><circle class="dna-aa" cx="${x}" cy="${y - 8}" r="8"/>`;
  const V8 = svg(320, 232, "Three kinds of RNA. Left, the nucleus with DNA inside, which stays there. An mRNA strip printed AUGGCU, a copy of a gene, travels out of the nucleus to a ribosome, labelled mRNA: a copy of a gene, nucleus to ribosome. Below, a tRNA carrying one amino-acid bead moves to the ribosome, labelled tRNA: brings amino acids. The ribosome, two rounded parts, is labelled rRNA: part of the ribosome.", `
    <rect class="box" x="4" y="20" width="312" height="180" rx="16"/>${T(160, 14, "cytoplasm", "t m")}
    <circle class="box" cx="62" cy="104" r="48"/>${T(62, 46, "nucleus", "t")}
    <line class="dna-cov" x1="52" y1="80" x2="52" y2="124"/><line class="dna-cov" x1="72" y1="80" x2="72" y2="124"/>
    ${[86, 96, 106, 116].map((y) => `<line class="arr-ink" x1="52" y1="${y}" x2="72" y2="${y}"/>`).join("")}
    ${T(62, 140, "DNA stays", "t m")}
    ${mrna(132, 96)}${M(mrna(96, 96), 52, 0, 0, 2.6)}
    ${A(124, 88, 222, 88)}
    ${T(166, 62, "mRNA: a copy of a gene,", "t m")}${T(166, 76, "nucleus to ribosome", "t m")}
    <ellipse class="box" cx="264" cy="92" rx="34" ry="17"/><ellipse class="box" cx="264" cy="118" rx="28" ry="11"/>${T(264, 64, "ribosome", "t")}
    ${T(264, 146, "rRNA: part", "t m")}${T(264, 160, "of the ribosome", "t m")}
    ${trna(160, 140)}${M(trna(160, 140), 64, -22, 0.8, 2.6)}${A(176, 146, 232, 124)}
    ${T(160, 182, "tRNA: brings", "t m")}${T(160, 196, "amino acids", "t m")}
    ${T(160, 222, "RNA: made in the nucleus, works in the cytoplasm", "t m")}`);

  // Bear can't see the picture: its label is what he's told was shown (bear-chat.js shownNote).
  const pic = (html) => ({ html, desc: html.match(/aria-label="([^"]*)"/)[1] });
  window.BEAR_VISUALS = Object.assign(window.BEAR_VISUALS || {}, {
    "dna-V1": { 1: pic(V1(1)), 2: pic(V1(2)) },
    "dna-V2": { 1: pic(V2) },
    "dna-V3": { 1: pic(V3) },
    "dna-V4": { 1: pic(V4(1)), 2: pic(V4(2)) },
    "dna-V5": { 1: pic(V5) },
    "dna-V6": { 1: pic(V6) },
    "dna-V7": { 1: pic(V7(1)), 2: pic(V7(2)) },
    "dna-V8": { 1: pic(V8) },
  });
})();
