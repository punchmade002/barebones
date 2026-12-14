// Drawn diagrams for the genes and genetic code lesson (lessons/biology-genetic-code.js), shown in Bear's chat by id
// (bear-chat.js visualHtml). Pre-drawn and checked, never made by the model. The DNA symbol set is bear-chat.css's dna-
// classes: a base is a rectangle hanging off a backbone, its letter printed inside (purines A and G longer than
// pyrimidines T, C and U); an amino acid is a round bead; the reading window is an accent frame. Each entry has the
// picture and a line telling Bear what it shows.
(function () {
  "use strict";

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
  const move = (dx, dy, delay = 0, dur = 2.6, extra = "") => `style="--dx:${dx}px;--dy:${dy}px;animation-delay:${delay}s;animation-duration:${dur}s${extra}"`;

  // One base off a backbone at y: hanging down (dir 1) or standing up (dir -1). "?" is an unknown base.
  function B(x, y, L, dir = 1, w = 14, long = 22, short = 15) {
    const h = L === "?" ? (long + short) / 2 : /[AG]/.test(L) ? long : short, top = dir > 0 ? y : y - h;
    return `<rect class="dna-b ${L === "?" ? "n" : L.toLowerCase()}" x="${x}" y="${top}" width="${w}" height="${h}" rx="2"/>` +
      T(x + w / 2, dir > 0 ? y + 12 : y - 4, L);
  }
  // A strand: its backbone at y and a base every pitch px from x; a space in seq adds gap px between codons.
  function strand(x, y, seq, { dir = 1, pitch = 15, gap = 0, w = 14, long, short } = {}) {
    let s = "", cx = x;
    const xs = [];
    for (const ch of seq) {
      if (ch === " ") { cx += gap; continue; }
      s += B(cx, y, ch, dir, w, long, short);
      xs.push(cx);
      cx += pitch;
    }
    const end = xs[xs.length - 1] + w;
    return { svg: `<line class="dna-cov" x1="${x - 3}" y1="${y}" x2="${end + 3}" y2="${y}"/>` + s, xs, end };
  }
  const AA = (x, y, r = 6) => `<circle class="dna-aa" cx="${x}" cy="${y}" r="${r}"/>`;
  const beads = (x, y, n, step = 12, r = 5.5) => Array.from({ length: n }, (_, i) => AA(x + i * step, y, r)).join("");
  const node = (cx, y, text, w = 96) => `<rect class="box" x="${cx - w / 2}" y="${y}" width="${w}" height="28" rx="8"/>${T(cx, y + 18, text)}`;
  const bacterium = (x, y, w = 80, h = 36) => `<rect class="box" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}"/>` +
    `<ellipse class="dna-cov" cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2 - 14}" ry="${h / 2 - 9}"/>`;

  // V1: the hook. A human gene goes into a bacterium, and human insulin comes out.
  const V1 = svg(320, 180, "The hook. Left, a human cell with its nucleus; in the nucleus a DNA strand with one gene marked, labelled human insulin gene. An arrow carries a copy of that gene to a bacterium on the right, with a big question mark over the bacterium; the marked gene now sits in the bacterium's DNA loop. A chain of 5 amino-acid beads leaves the bacterium, labelled human insulin.", `
    <circle class="box" cx="62" cy="108" r="50"/><circle class="box" cx="62" cy="108" r="24"/>
    ${T(62, 16, "human insulin gene", "t m")}${A(62, 22, 62, 99)}
    <line class="dna-cov" x1="42" y1="108" x2="82" y2="108"/><rect class="dna-hi" x="54" y="102" width="16" height="12" rx="2"/>
    ${T(62, 174, "human cell", "t m")}
    ${A(118, 108, 156, 108)}
    <rect class="dna-hi trav" x="54" y="102" width="16" height="12" rx="2" ${move(140, -6)}/>
    ${bacterium(162, 90)}<rect class="dna-hi" x="194" y="93" width="16" height="10" rx="2"/>
    ${T(202, 144, "bacterium", "t m")}${T(202, 80, "?", "t q")}
    ${beads(254, 108, 5)}${T(278, 90, "human insulin", "t m")}`);

  // V2: gene to protein to trait. Frame 1 the gene on its chromosome; 2 the chain; 3 albinism written under it.
  function V2(frame) {
    const chrom = `${T(160, 14, "a chromosome carries many genes", "t m")}
      <rect class="box" x="20" y="22" width="280" height="24" rx="12"/>
      ${[60, 100, 150, 190, 230, 265].map((x) => `<line class="arr-ink" x1="${x}" y1="24" x2="${x}" y2="44"/>`).join("")}
      <rect class="dna-hi" x="100" y="22" width="50" height="24"/>
      ${T(125, 62, "one gene: a section of DNA,", "t m")}${T(125, 76, "the code for one protein", "t m")}`;
    if (frame === 1) return svg(320, 86, "A chromosome drawn as a long bar divided into 7 bands, each band a gene; one band is marked and labelled one gene: a section of DNA, the code for one protein. Above it: a chromosome carries many genes.", chrom);
    const chain = `
      ${node(56, 96, "gene (DNA)")}${A(104, 110, 112, 110)}${node(160, 96, "mRNA")}${A(208, 110, 216, 110)}${node(264, 96, "amino acids")}
      ${T(160, 138, "to a ribosome", "t m")}
      ${A(264, 124, 264, 158)}${T(272, 145, "folds", "t m", "start")}
      ${node(264, 160, "folded shape")}${A(216, 174, 208, 174)}${node(160, 160, "function")}${A(112, 174, 104, 174)}${node(56, 160, "trait")}`;
    if (frame === 2) return svg(320, 196, "The chromosome with one gene marked, and under it the chain in 6 boxes with arrows: gene (DNA), then mRNA (to a ribosome), then amino acids, which fold into a folded shape, which gives the function, which gives the trait.", chrom + chain);
    return svg(320, 266, "The chain gene (DNA), mRNA, amino acids, folded shape, function, trait, with albinism written under it: the tyrosinase gene; the folded shape is tyrosinase, an enzyme; its function is to make melanin, a pigment, not a protein; the trait is skin colour. At the bottom: two non-working copies give no working enzyme, little melanin and very pale skin.", chrom + chain + `
      ${T(56, 138, "tyrosinase gene", "t m")}
      ${T(264, 202, "tyrosinase,", "t m")}${T(264, 216, "an enzyme", "t m")}
      ${T(160, 202, "makes melanin,", "t m")}${T(160, 216, "a pigment, not a protein", "t m")}
      ${T(56, 202, "skin colour", "t m")}
      ${T(160, 242, "Two non-working copies: no working enzyme,")}${T(160, 258, "little melanin, very pale skin.")}`);
  }

  // V3: four jobs proteins do. Each protein's shape fits what it works on.
  const V3 = svg(320, 250, "Four panels of protein jobs. 1, an enzyme drawn as a round shape with a notch, a small substrate fitting the notch, and an arrow to dark pigment dots: enzyme, makes a pigment. 2, a hair made of protein chains: keratin in hair, structural. 3, a membrane with a channel protein, an ion passing through it with an arrow: a channel moves substances. 4, insulin fitting into a cup-shaped receptor on a membrane: insulin and its receptor, a signal. Underneath: each protein's shape fits what it works on.", `
    <rect class="box" x="10" y="10" width="145" height="102" rx="10"/><rect class="box" x="165" y="10" width="145" height="102" rx="10"/>
    <rect class="box" x="10" y="122" width="145" height="102" rx="10"/><rect class="box" x="165" y="122" width="145" height="102" rx="10"/>
    <path class="dna-aa" d="M48,50 L67,39 A22,22 0 1,0 67,61 Z"/><circle class="box" cx="66" cy="50" r="6"/>
    ${A(80, 50, 104, 50)}${[[114, 44], [124, 52], [116, 58], [130, 42]].map(([x, y]) => `<circle class="arr-ink-h" cx="${x}" cy="${y}" r="4"/>`).join("")}
    ${T(82, 92, "enzyme:")}${T(82, 106, "makes a pigment", "t m")}
    <path class="dna-cov" d="M184,72 C210,30 240,80 268,40 S296,50 300,30"/>
    ${beads(194, 26, 4, 11, 4.5)}${beads(199, 36, 4, 11, 4.5)}
    ${T(238, 92, "keratin in hair:")}${T(238, 106, "structural", "t m")}
    <line class="mem" x1="20" y1="152" x2="145" y2="152"/><line class="mem" x1="20" y1="168" x2="145" y2="168"/>
    <rect class="dna-aa" x="62" y="144" width="10" height="32" rx="3"/><rect class="dna-aa" x="82" y="144" width="10" height="32" rx="3"/>
    ${A(77, 190, 77, 134)}<rect class="salt" x="73" y="184" width="8" height="8"/>
    <rect class="salt trav" x="73" y="184" width="8" height="8" ${move(0, -50)}/>
    ${T(82, 206, "channel:")}${T(82, 220, "moves substances", "t m")}
    <line class="mem" x1="175" y1="182" x2="300" y2="182"/>
    <path class="dna-aa" d="M222,182 L222,160 Q222,150 230,150 L230,164 Q238,172 246,164 L246,150 Q254,150 254,160 L254,182 Z"/>
    <circle class="dna-aa" cx="238" cy="160" r="7"/>${A(264, 140, 248, 154)}${T(266, 136, "insulin", "t m", "start")}
    ${T(238, 206, "insulin and its receptor:")}${T(238, 220, "a signal", "t m")}
    ${T(160, 242, "Each protein's shape fits what it works on.", "t m")}`);

  // V4: cystic fibrosis. A working CFTR channel lets chloride ions out; a faulty one holds them in.
  const ion = (x, y) => `<rect class="salt" x="${x - 4}" y="${y - 4}" width="8" height="8"/>`;
  function side(cx, working) {
    const ions = working ? [[cx - 40, 128], [cx + 34, 136], [cx - 22, 146]].map(([x, y]) => ion(x, y)).join("") + [[cx - 36, 52], [cx + 30, 46], [cx + 14, 60]].map(([x, y]) => ion(x, y)).join("")
      : [[cx - 46, 126], [cx - 26, 140], [cx - 8, 124], [cx + 12, 142], [cx + 30, 126], [cx + 46, 140]].map(([x, y]) => ion(x, y)).join("");
    const channel = working
      ? `<rect class="dna-aa" x="${cx - 15}" y="78" width="10" height="30" rx="3"/><rect class="dna-aa" x="${cx + 5}" y="78" width="10" height="30" rx="3"/>
         ${A(cx, 122, cx, 60)}<rect class="salt trav" x="${cx - 4}" y="120" width="8" height="8" ${move(0, -66, 0.3)}/>`
      : `<rect class="dna-aa" x="${cx - 11}" y="78" width="10" height="30" rx="3"/><rect class="dna-aa" x="${cx + 1}" y="78" width="10" height="30" rx="3"/>
         <line class="dna-x" x1="${cx - 14}" y1="80" x2="${cx + 14}" y2="106"/><line class="dna-x" x1="${cx + 14}" y1="80" x2="${cx - 14}" y2="106"/>
         <path class="hide" d="M${cx - 52},62 Q${cx - 34},32 ${cx - 10},48 T${cx + 34},40 T${cx + 62},58 L${cx + 62},74 L${cx - 52},74 Z"/>${T(cx, 30, "thick, sticky mucus", "t m")}`;
    return `<line class="mem" x1="${cx - 68}" y1="84" x2="${cx + 68}" y2="84"/><line class="mem" x1="${cx - 68}" y1="102" x2="${cx + 68}" y2="102"/>${ions}${channel}`;
  }
  const V4 = svg(320, 210, "Cystic fibrosis, two halves. Left: a cell membrane with a working CFTR channel protein; chloride ions, drawn as small squares, pass out through it from inside the cell to outside, shown by an arrow: chloride ions pass out. Right: a faulty channel, crossed out, with 6 chloride ions held inside the cell and thick, sticky mucus outside: ions held in.", `
    ${T(82, 14, "working CFTR channel")}${T(238, 14, "faulty channel")}
    ${side(82, true)}${side(238, false)}
    ${T(160, 70, "outside", "t m")}${T(160, 124, "inside", "t m")}
    ${T(82, 172, "chloride ions pass out", "t m")}${T(238, 172, "ions held in", "t m")}
    ${ion(120, 196)}${T(130, 200, "chloride ion", "t m", "start")}`);

  // V5: the same genes in every cell; each cell type lights only the ones it uses.
  const genes = ["insulin gene", "haemoglobin gene"], gx = [140, 228];
  const cellRow = (y, name, lit) => `<rect class="box" x="10" y="${y}" width="300" height="44" rx="12"/>${name}
    ${gx.map((x, i) => `<rect class="${i === lit ? "dna-hi" : "box"}" x="${x}" y="${y + 13}" width="76" height="18" rx="4"/>${i === lit ? T(x + 38, y + 26, "used", "t m") : ""}`).join("")}`;
  const V5 = svg(320, 196, "Three cells, one row each: a pancreas cell, a developing red blood cell and a skin cell. Each has the same two genes, the insulin gene and the haemoglobin gene. In the pancreas cell only the insulin gene is lit and marked used; in the red blood cell only the haemoglobin gene; in the skin cell neither. Underneath: same genes in every cell, each cell type uses only some.", `
    ${genes.map((g, i) => T(gx[i] + 38, 16, g, "t m")).join("")}
    ${cellRow(24, T(22, 50, "pancreas cell", "t", "start"), 0)}
    ${cellRow(76, T(22, 95, "developing", "t", "start") + T(22, 109, "red blood cell", "t", "start"), 1)}
    ${cellRow(128, T(22, 154, "skin cell", "t", "start"), -1)}
    ${T(160, 190, "Same genes in every cell. Each cell type uses only some.", "t m")}`);

  // V6: genes and environment. Identical twins, same genes, different heights.
  const person = (x, foot, h) => `<circle class="box" cx="${x}" cy="${foot - h + 9}" r="9"/><rect class="box" x="${x - 9}" y="${foot - h + 21}" width="18" height="${h - 21}" rx="6"/>`;
  const V6 = svg(320, 200, "Identical twins drawn side by side with the same genes, one taller than the other. On the right, two boxes, several genes and diet, each with an arrow into a box labelled height (phenotype); underneath: genes and environment together.", `
    ${person(42, 150, 118)}${person(96, 150, 92)}
    ${T(42, 168, "twin 1", "t m")}${T(96, 168, "twin 2", "t m")}
    <line class="arr-ink" x1="28" y1="178" x2="110" y2="178"/>${T(69, 194, "same genes", "t m")}
    ${node(190, 36, "several genes", 92)}${node(278, 36, "diet", 56)}
    ${A(190, 64, 222, 100)}${A(278, 64, 254, 100)}
    ${node(238, 102, "height (phenotype)", 140)}
    ${T(238, 152, "genes and environment", "t m")}${T(238, 166, "together", "t m")}`);

  // V7: why three. Frame 1 the problem; frame 2 the count, 4, 16, 64.
  const grid = (x, y, cell = 9, step = 11) => Array.from({ length: 16 }, (_, i) => `<rect class="box" x="${x + (i % 4) * step}" y="${y + Math.floor(i / 4) * step}" width="${cell}" height="${cell}" rx="2"/>`).join("");
  function V7(frame) {
    if (frame === 1) return svg(320, 110, "Four mRNA bases, A, U, C and G, on the left; on the right a row of 20 amino-acid beads in two rows of 10; a big question mark between them. Labels: 4 bases, about 20 amino acids.", `
      ${strand(30, 30, "AUCG", { pitch: 18 }).svg}${T(55, 80, "4 bases", "t m")}
      ${T(118, 56, "?", "t q")}
      ${beads(152, 32, 10, 16, 6)}${beads(152, 52, 10, 16, 6)}${T(224, 80, "about 20 amino acids", "t m")}`);
    return svg(320, 244, "Counting combinations, three rows. One base at a time: 4 squares, too few. Two bases at a time: a 4 by 4 grid, 16 squares, still too few for about 20 amino acids. Three bases at a time: four 4 by 4 grids, 64 squares, enough. At the bottom: 61 code for amino acids, 3 are stop codons.", `
      ${T(10, 24, "one base: 4", "t", "start")}${T(10, 38, "too few", "t m", "start")}
      ${[0, 1, 2, 3].map((i) => `<rect class="box" x="${170 + i * 11}" y="18" width="9" height="9" rx="2"/>`).join("")}
      ${T(10, 72, "two bases: 4 × 4 = 16", "t", "start")}${T(10, 86, "too few for about 20", "t m", "start")}
      ${grid(170, 56)}
      ${T(10, 142, "three bases:", "t", "start")}${T(10, 156, "4 × 4 × 4 = 64", "t", "start")}${T(10, 170, "enough", "t m", "start")}
      ${grid(150, 116)}${grid(200, 116)}${grid(150, 166)}${grid(200, 166)}
      ${T(160, 234, "61 code for amino acids, 3 are stop codons", "t m")}`);
  }

  // V8: reading the message, AUG CCU AAA UGA. Frame 1 the start codon; frame 2 the window slides, a chain grows, stop.
  function V8(frame) {
    const s = strand(70, 74, "AUGCCUAAAUGA", { pitch: 16 }), c = (k) => s.xs[k * 3] + 23;
    const base = `${T(12, 90, "mRNA", "t", "start")}${s.svg}`;
    if (frame === 1) return svg(320, 134, "An mRNA strand of 12 bases, AUG CCU AAA UGA. A reading window frames the first three bases, AUG, and one amino-acid bead sits above it labelled methionine. Underneath: start codon AUG, methionine.", `
      ${base}<rect class="dna-win" x="${s.xs[0] - 4}" y="68" width="${48 + 4}" height="34" rx="4"/>
      ${AA(c(0), 50, 7)}${T(c(0), 30, "methionine", "t m")}
      ${T(160, 124, "start codon AUG: methionine")}`);
    return svg(320, 222, "The mRNA strand AUG CCU AAA UGA. A reading window slides along it one codon at a time. Above the first three codons, three amino-acid beads joined in a chain: methionine, proline, lysine. Above UGA: stop codon, no amino acid. An arrow under the strand: read one codon at a time. An inset shows one base removed: AUG CCU AAA UGA becomes AUG CUA AAU GA, every codon after it changed, a frameshift.", `
      ${base}<rect class="dna-win" x="${s.xs[9] - 4}" y="68" width="52" height="34" rx="4"/>
      <rect class="dna-win trav" x="${s.xs[0] - 4}" y="68" width="52" height="34" rx="4" ${move(144, 0, 0, 3.6, ";animation-timing-function:steps(4,jump-none)")}/>
      <line class="dna-cov" x1="${c(0)}" y1="52" x2="${c(2)}" y2="52"/>${AA(c(0), 52, 7)}${AA(c(1), 52, 7)}${AA(c(2), 52, 7)}
      ${T(c(0), 22, "methionine", "t m")}${T(c(1), 36, "proline", "t m")}${T(c(2), 22, "lysine", "t m")}
      ${T(c(3) + 6, 44, "stop codon:", "t m")}${T(c(3) + 6, 58, "no amino acid", "t m")}
      ${A(80, 110, 250, 110)}${T(165, 126, "read one codon at a time", "t m")}
      <rect class="box" x="10" y="140" width="300" height="72" rx="10"/>
      ${T(20, 160, "AUG CCU AAA UGA", "t", "start")}${A(140, 156, 166, 156)}${T(174, 160, "AUG CUA AAU GA…", "t", "start")}
      ${T(20, 182, "Remove one base (the first C) and every", "t m", "start")}${T(20, 198, "codon after it changes: a frameshift.", "t m", "start")}`);
  }

  // V9: anticodons. Codons on mRNA above, tRNAs below, each anticodon paired to its codon, its amino acid at the end.
  const V9 = (() => {
    const codons = ["AUG", "CCU", "AAA"], anti = ["UAC", "GGA", "UUU"], aas = ["methionine", "proline", "lysine"];
    const pair = { A: "U", U: "A", C: "G", G: "C" };
    let body = "";
    codons.forEach((cod, k) => {
      const x = 80 + k * 59, cx = x + 22;
      const top = strand(x, 40, cod, { long: 20, short: 14 }), bot = strand(x, 100, anti[k], { dir: -1, long: 20, short: 14 });
      body += top.svg + bot.svg;
      for (const [i, L] of [...cod].entries()) {
        const bx = top.xs[i] + 7, y1 = 40 + (/[AG]/.test(L) ? 20 : 14) + 2, y2 = 100 - (/[AG]/.test(pair[L]) ? 20 : 14) - 2;
        body += `<line class="dna-hb" x1="${bx}" y1="${y1}" x2="${bx}" y2="${y2}"/>`;
      }
      body += `<rect class="box" x="${x}" y="103" width="44" height="22" rx="6"/><line class="arr-ink" x1="${cx}" y1="125" x2="${cx}" y2="140"/>${AA(cx, 148, 7)}`;
      body += T(cx, k === 1 ? 186 : 172, aas[k], "t m");
    });
    return svg(320, 214, "Anticodons. An mRNA strand at the top divided into three codons, AUG, CCU and AAA, bases hanging down. Below, three tRNAs drawn as simple blocks, each with an anticodon standing up and paired to its codon by hydrogen-bond dashes: UAC under AUG, GGA under CCU, UUU under AAA. Each tRNA carries one amino-acid bead at its lower end: methionine, proline, lysine. Labels: codon, mRNA, anticodon, tRNA, amino acid.", `
      ${T(102, 30, "codon", "t m")}${T(12, 54, "mRNA", "t", "start")}${T(12, 94, "anticodon", "t m", "start")}
      ${T(12, 118, "tRNA", "t", "start")}${T(12, 152, "amino acid", "t m", "start")}
      ${body}
      ${T(160, 206, "codon on mRNA, anticodon on tRNA", "t m")}`);
  })();

  // V10: decoding, row by row. Frame 1 the notes' worked example; 2 a half-done strand; 3 counting bases.
  function V10(frame) {
    if (frame === 1) {
      const cols = [140, 196, 248, 292];
      const row = (y, label, vals, cls = "t") => `<rect class="box" x="108" y="${y - 17}" width="206" height="24" rx="6"/>${T(10, y, label, "t m", "start")}${vals.map((v, i) => T(cols[i], y, v, cls)).join("")}`;
      return svg(320, 186, "Decoding in four rows. DNA strand read: TAC GGA TTT ACT. mRNA: AUG CCU AAA UGA. Amino acids: methionine, proline, lysine, stop. Anticodons: UAC, GGA, UUU, none for UGA. Underneath: the anticodons match the DNA strand read, with U for T.", `
        ${row(30, "DNA strand read", ["TAC", "GGA", "TTT", "ACT"])}
        ${row(62, "mRNA", ["AUG", "CCU", "AAA", "UGA"])}
        ${row(94, "amino acids", ["methionine", "proline", "lysine", "stop"], "t m")}
        ${row(126, "anticodons", ["UAC", "GGA", "UUU", "none"])}
        ${T(160, 158, "the anticodons match the DNA strand read,", "t m")}${T(160, 172, "with U for T", "t m")}`);
    }
    if (frame === 2) {
      const dna = strand(84, 34, "ACGTGCTGA", { pitch: 24, w: 20, long: 26, short: 18 });
      const rna = strand(84, 98, "UGC??????", { dir: -1, pitch: 24, w: 20, long: 26, short: 18 });
      const hb = [0, 1, 2].map((i) => { const x = dna.xs[i] + 10, L = "ACG"[i]; return `<line class="dna-hb" x1="${x}" y1="${34 + (/[AG]/.test(L) ? 26 : 18) + 2}" x2="${x}" y2="${98 - (/[AG]/.test("UGC"[i]) ? 26 : 18) - 2}"/>`; }).join("");
      return svg(320, 138, "Half-done pairing. Top: a gene's DNA bases ACGTGCTGA, hanging from a backbone. Below: the mRNA strand, with its first three bases filled in, U G C, each joined to its DNA partner by hydrogen-bond dashes; the other six are blank question marks. Underneath: pair each base, A to U, T to A, C to G, G to C.", `
        ${T(10, 46, "gene", "t", "start")}${T(10, 60, "(DNA)", "t m", "start")}${T(10, 92, "mRNA", "t", "start")}
        ${dna.svg}${rna.svg}${hb}
        ${T(160, 128, "pair each base: A to U, T to A, C to G, G to C", "t m")}`);
    }
    return svg(320, 150, "Counting bases. The mRNA AUG CCU AAA UGA: 4 codons, 12 bases, 3 amino acids and a stop. Then: 100 amino acids need 100 times 3, 300 bases, plus 3 for the stop codon, 303. And 90 coding bases code for 30 amino acids.", `
      ${T(160, 24, "AUG CCU AAA UGA")}
      ${T(160, 44, "4 codons, 12 bases: 3 amino acids and a stop", "t m")}
      <line class="arr-ink" x1="20" y1="60" x2="300" y2="60"/>
      ${T(160, 84, "100 amino acids: 100 × 3 = 300 bases")}
      ${T(160, 104, "plus 3 for the stop codon: 303")}
      ${T(160, 134, "90 coding bases ÷ 3 = 30 amino acids", "t m")}`);
  }

  // V11: degenerate (four codons, one amino acid) but specific (never one codon, two amino acids).
  const V11 = (() => {
    let body = "";
    ["GGU", "GGC", "GGA", "GGG"].forEach((cod, k) => {
      const y = 24 + k * 32;
      body += strand(40, y, cod, { long: 20, short: 14 }).svg + `<rect class="dna-win" x="68" y="${y - 3}" width="18" height="26" rx="3"/>` + A(94, y + 10, 206, 82);
    });
    return svg(320, 290, "Degenerate and specific. Top: four codons, GGU, GGC, GGA and GGG, one per row, with the third base of each ringed; arrows from all four lead to one amino-acid bead, glycine. Caption: degenerate, four codons, one amino acid; only the third base differs. Bottom: one codon, GGC, with arrows to two different amino-acid beads, glycine and another amino acid, crossed out. Caption: never, each codon codes for one amino acid: specific.", `
      ${body}${AA(218, 82, 10)}${T(218, 110, "glycine")}
      ${T(160, 160, "degenerate: four codons, one amino acid", "t m")}${T(160, 174, "(only the third base differs)", "t m")}
      <line class="arr-ink" x1="20" y1="188" x2="300" y2="188"/>
      ${strand(40, 206, "GGC", { long: 20, short: 14 }).svg}
      ${A(94, 216, 186, 206)}${A(94, 216, 186, 240)}${AA(198, 206, 8)}${AA(198, 240, 8)}
      ${T(212, 210, "glycine", "t m", "start")}${T(212, 244, "another amino acid", "t m", "start")}
      <line class="dna-x" x1="128" y1="204" x2="152" y2="236"/><line class="dna-x" x1="152" y1="204" x2="128" y2="236"/>
      ${T(160, 268, "never: each codon codes for one amino acid", "t m")}${T(160, 282, "(specific)", "t m")}`);
  })();

  // V12: universal. AUG means methionine in a bacterium, a plant and a human; so the human insulin gene works in bacteria.
  const V12 = (() => {
    const icons = [
      bacterium(25, 26, 60, 28),
      `<line class="arr-ink" x1="160" y1="60" x2="160" y2="22"/><ellipse class="box" cx="148" cy="36" rx="12" ry="6"/><ellipse class="box" cx="172" cy="46" rx="12" ry="6"/>`,
      `<circle class="box" cx="265" cy="22" r="8"/><rect class="box" x="256" y="32" width="18" height="28" rx="6"/>`,
    ];
    const cx = [55, 160, 265], names = ["bacterium", "plant", "human"];
    const top = cx.map((x, i) => `${icons[i]}${T(x, 76, names[i], "t m")}${T(x - 20, 101, "AUG")}${A(x - 2, 97, x + 13, 97)}${AA(x + 22, 97, 6)}${T(x, 118, "methionine", "t m")}`).join("");
    return svg(320, 240, "The code is universal. Top: a bacterium, a plant and a human, and under each AUG with an arrow to the same amino-acid bead, methionine. Bottom: a bacterium carrying the marked human insulin gene, with an arrow to a chain of 5 amino-acid beads labelled human insulin; no question mark now. Footnote: a few exceptions, in human mitochondria UGA codes for tryptophan instead of stop.", `
      ${top}
      ${T(75, 144, "human insulin gene", "t m")}${bacterium(35, 152, 80, 36)}<rect class="dna-hi" x="67" y="155" width="16" height="10" rx="2"/>
      ${A(124, 170, 156, 170)}${beads(170, 170, 5)}${T(194, 152, "human insulin", "t m")}
      ${T(160, 214, "A few exceptions: in human mitochondria,", "t m")}${T(160, 228, "UGA codes for tryptophan instead of stop.", "t m")}`);
  })();

  // Bear can't see the picture: its label is what he's told was shown (bear-chat.js shownNote).
  const pic = (html) => ({ html, desc: html.match(/aria-label="([^"]*)"/)[1] });
  window.BEAR_VISUALS = Object.assign(window.BEAR_VISUALS || {}, {
    "code-V1": { 1: pic(V1) },
    "code-V2": { 1: pic(V2(1)), 2: pic(V2(2)), 3: pic(V2(3)) },
    "code-V3": { 1: pic(V3) },
    "code-V4": { 1: pic(V4) },
    "code-V5": { 1: pic(V5) },
    "code-V6": { 1: pic(V6) },
    "code-V7": { 1: pic(V7(1)), 2: pic(V7(2)) },
    "code-V8": { 1: pic(V8(1)), 2: pic(V8(2)) },
    "code-V9": { 1: pic(V9) },
    "code-V10": { 1: pic(V10(1)), 2: pic(V10(2)), 3: pic(V10(3)) },
    "code-V11": { 1: pic(V11) },
    "code-V12": { 1: pic(V12) },
  });
})();
