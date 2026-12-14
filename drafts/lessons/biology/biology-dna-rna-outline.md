# Biology lesson 2, stage 2: outline (DNA, RNA and the genetic code), version 1

Lesson id `biology-dna-rna`, chapter bio10 "DNA, RNA and the Genetic Code".

Status: DRAFT for the user to agree. Outline level: Bear's exact words and full question wording come in stage 3.
No critic has walked through it yet (stage 4).

**How things are cited.**
- Notes blocks and points are counted from 0, in the order of each file's `notes` array, to match the point-MCQ
  ids. So "bio10-s1 block 0" is "Nucleic acids and nucleotides" and "bio10-s3 block 3" is "Decoding a sequence".
- Point-MCQ distractors are numbered d1-d3 in the order of each item's `d` array (`biology-point-mcqs.js`).
- Past papers as "YYYY HL Qn(x)". Marks were read off the scheme images, not the bank, unless it says "bank".
- **Every minute in this file is a guess.** Nothing has been timed. The cost figures are guesses too.

## User decision, 2026-12-14: two lessons
Open decision 1 is settled as (b): **two lessons, split at the part break.** Lesson 2a `biology-dna-rna` "DNA and
RNA" (Part 1, bio10-s1, both levels, its own hook, ends on 2020 HL Q4(b)-(f)); lesson 2b `biology-genetic-code`
"Genes and the genetic code" (Part 2, bio10-s2 and -s3, ends on 2026 HL Q5(c)-(g)). The user also asked to "mark
the least necessary parts and cut them if the user says they're under time pressure": steps carry `optional: true`
and the intro offers "I'm short on time" (bear-chat.js, LESSONS.md §8). Open decisions 2-9 take this file's
defaults. The single-lesson plan below is kept as the source both lessons were built from.

## Decisions carried over
1. **User decision (2026-12-14): the whole chapter.** Offered three single skills in `01-candidates.md` (A
   structure, B genetic code, C gene-protein-trait), the user answered "All of the chapter". So this lesson covers
   bio10-s1 (nucleotides, DNA and RNA, spec 1.2.7), bio10-s2 (genes, proteins and traits, 1.2.9) and bio10-s3 (the
   genetic code, 1.2.9, Higher Level only). This overrides LESSONS.md §1's "one skill" rule for this lesson. By
   LESSONS.md's "What wins", §1 should say so (see open decision 9).
2. Teaching is at least half the minutes. The user rejected osmosis v1 as a quiz: "just asking questions won't
   teach anyone anything". Here teaching is about 64 of 90.5 minutes (71%), all guesses.
3. Fewer, bigger marked rounds: 3 Sonnet markings in all (2 rounds and the exam), as osmosis. 3 against 5 is still
   open (LESSONS.md §18). Kept at 3; why is under "Length".
4. One model all the way through, the notes' own: a nucleotide is a circle (phosphate), a pentagon (sugar) and a
   rectangle (base) (bio10-s1 block 0, last point), and DNA is a ladder of them (bio10-s1 block 2, last point).
   Every DNA and RNA picture, worked example and exam picture uses it. Never two models.
5. Scheme wording over textbook jargon: "complementary base pair", "hydrogen bonding", "codon on mRNA", "a section
   of DNA that codes for a protein". Antiparallel strands and 3' and 5' ends are never mentioned (bio10-s1 block 2
   tip: "they are not asked"). "Polypeptide" is named once as the strict word for the chain.
6. Every lesson is as visual as is helpful: each new idea gets a drawn visual (2026-12-11).
7. Higher Level parts for every past-paper step and the exam (LESSONS.md §12), until the level question is decided.
8. Opening checks are prerequisites only, from earlier chapters (bio7, bio8), never bio10 and never bio8-s2 block 9
   (it previews this lesson).
9. The fade (art. 9): worked, then half-done, then solo, each on a different case. A worked example is never the
   exam's paper or picture (osmosis v2 was rejected for that).
10. No coursework guard is needed: no practical or investigation outcome sits in 1.2.7 or 1.2.9. The
    any-time coursework branch still applies.

## What this version settles beyond the candidates file, and why
- **Order: structure, then gene to trait, then the code.** Part 1 is bio10-s1. Part 2 teaches bio10-s2's chain
  first (gene, protein, shape, function, trait), then zooms into its first arrow with bio10-s3 (how the base
  sequence sets the amino-acid sequence). The big picture first gives the code somewhere to sit. It also keeps
  the Higher-Level-only part (bio10-s3) last, where an Ordinary Level student could one day stop (not built).
- **The half break comes after bio10-s1**, at the chapter's natural seam, not the clock's midpoint. Part 1 is
  about 36.5 minutes and Part 2 about 54.
- **Blocks the candidates file dropped come back, small, because the user said "all of the chapter":**
  base-percentage calculations (bio10-s1 block 3) as one step, A7; Watson, Crick and Franklin (bio10-s1 block 5)
  as one line in A4; condensation (bio10-s1 block 1, point 0) as one line in A3; counting bases (bio10-s3 block 3,
  last point) as one step, C7. None of these was asked on a 2015-2026 paper, so A7 and C7 are the first cuts if the
  lesson must shrink (open decision 1). Only "modified nucleotides carry energy, more in ATP" (bio10-s1 block 0,
  point 7) is left out: it is a pointer to another chapter.
- **The exam covers all three subsections:** 2026 HL Q5(c)-(g), 14 marks, on its own picture. It is the only past
  part that touches bio10-s1, -s2 and -s3 together (see "The exam").
- **Where it stops before bio17.** Bear never says "transcription" or "translation": bio10's notes don't use
  either word. He names only what bio10's notes name: DNA's strands can be separated, or unzipped, when DNA is
  copied or read (bio10-s1 block 2, point 4); DNA is copied before a cell divides (bio10-s1 block 4, point 1);
  mRNA carries a copy of a gene from the nucleus to a ribosome, tRNA brings amino acids, rRNA is part of the
  ribosome (bio10-s1 block 6, points 4-5); the mRNA is read at a ribosome one codon at a time and tRNA brings the
  matching amino acids, which are joined in order (bio10-s3 block 0, point 5). No RNA polymerase, template strand,
  semi-conservative copying, peptide bonds, ribosome binding, clover-leaf tRNA or how mutations arise (bio17-s1
  to -s3). Frameshift gets one line (bio10-s3 block 1, point 2); the sickle-cell and cystic fibrosis base changes
  are bio17-s3 and stay out.
- **This lesson owns decoding.** bio10-s3 block 3 and bio17-s2 blocks 8-9 teach the same method. The candidates file
  said the user must decide which lesson owns it; taking the whole chapter settles it here. A later bio17 lesson
  should start from this one, not teach it again (open decision 7).
- **The codon table stays inside the notes.** The notes give only AUG (methionine, start), CCU (proline), AAA
  (lysine), GGU, GGC, GGA and GGG (glycine), the stops UAA, UAG and UGA, and UGA as tryptophan in human mitochondria
  (bio10-s3 blocks 1-3). Every invented strand, table and model answer here uses only those.

## Length: the honest count
An exchange (Bear's taps, the student reading, thinking and answering) is about 2 minutes (LESSONS.md §6). Exam
parts are about 0.5 minutes a mark. One or two fixes per part are budgeted at about 2 minutes each.

| Part | Minutes | Kind |
|---|---|---|
| `intro` | 0.5 | teaching |
| Opening check (`check-1` to `check-3`) | 2 | check |
| **Teach A: DNA and RNA** (`A0` to `A11`, 12 exchanges) | 24 | teaching |
| `round-1`: 2020 HL Q4(b)-(f), 15 marks | 7.5 | practice (marked) |
| Fix reserve, Part 1 | 2 | teaching |
| `half` | 0.5 | |
| **Teach B: genes, proteins and traits** (`B0` to `B6`, 7 exchanges) | 14 | teaching |
| **Teach C: the genetic code** (`C0` to `C9`, 10 exchanges) | 20 | teaching |
| `round-2`: 3 boxes | 6 | practice (marked) |
| `before` | 1.5 | teaching |
| `exam`: 2026 HL Q5(c)-(g), 14 marks | 7 | exam |
| Marking and fixes | 2.5 | feedback |
| Fix reserve, Part 2 | 2 | teaching |
| `close` | 1 | |
| **Total** | **90.5** | **teaching 64, testing 25 (check 2, practice 13.5, exam and feedback 9.5), half and close 1.5** |

Teaching is 64 of 90.5 minutes (71%). Part 1 is 36.5 minutes; Part 2 is 54.

- **This is over the 60 minutes the brief asks about**, and Part 2 alone is longer than all of osmosis's second
  half. The full lesson is written below anyway; the choices are open decision 1.
- **If choice steps run faster** than 2 minutes (say 1.5, since they make no model call), the 19 scored choice steps
  and 3 checks save about 10 minutes: roughly 80 in all. That is a guess too. Timing one play-through would settle
  it (memory note feedback-label-estimates: offer to measure before deciding).
- **Two minutes is probably low for some steps.** A1, A4, A5, A6, A9, B0 and C3 each carry three to five facts
  from their notes block (for A1: three parts, two sugars, the elements). They stay one idea each (a nucleotide,
  pairing, what holds the rungs) but are heavier than any osmosis step, so the stage-3 taps may push them to 3
  minutes. That would add about 7 minutes (a guess). The choice in open decision 1 should allow for it.
- **Why 3 marked rounds and not more.** Part 2 runs 17 teaching steps (34 minutes) before `round-2`. A fourth
  round after Teach B would break that up, at about 4 more minutes and one more Sonnet marking. It isn't added:
  every teaching step already ends on its own check (19 scored taps, 10 typed replies on Haiku), Teach B is
  marked again in `round-2` (box 1) and the exam (g), and the user is cost-sensitive. If the lesson stays one
  piece, a fourth round is worth asking about (open decision 2). Cost: osmosis's 3 markings are about $0.12 a play
  (a guess). `round-1` and the exam here have 5 boxes each against osmosis's 2, so call it about $0.15 (a guess).

## Coverage: every notes block
| Notes block | Where |
|---|---|
| bio10-s1 block 0, nucleic acids and nucleotides | A1 (three parts, sugars, elements), A2 (bases as letters), A5 (purines, pyrimidines); point 7 (ATP) left out |
| bio10-s1 block 1, joining nucleotides | A3 (condensation as one line) |
| bio10-s1 block 2, double helix and pairing | A4 (pairing, complementary strand, helix), A5 (width, hydrogen bonds) |
| bio10-s1 block 3, base-pairing calculations | A7 (first cut if shortened) |
| bio10-s1 block 4, what DNA does and where | A6; point 0 (codes for proteins) in B0 |
| bio10-s1 block 5, discovering the double helix | one line in A4 |
| bio10-s1 block 6, RNA | A8 (structure), A9 (three RNAs, where RNA works) |
| bio10-s1 block 7, DNA and RNA compared | A11 (worked and half-done 2019 HL Q11(a)) |
| bio10-s2 block 0, gene, protein, trait | B0 |
| bio10-s2 block 1, gene to protein | B1 |
| bio10-s2 block 2, protein to trait | B2 (jobs), B4 (alleles), B5 (gene expression) |
| bio10-s2 block 3, worked examples | B3 (albinism), B4 (cystic fibrosis; sickle-cell as one line), `round-2` box 1 (pea seed shape) |
| bio10-s2 block 4, the chain is a simplification | B6 |
| bio10-s3 block 0, what the code is | C0, C1 (why three), C2 (codon, triplet, read at a ribosome) |
| bio10-s3 block 1, features of the code | C3 (start, stop, no gaps, frameshift as one line), C8 (degenerate, specific), C9 (universal) |
| bio10-s3 block 2, anticodons | C4 |
| bio10-s3 block 3, decoding | C5 (worked), C6 (half-done), C7 (counting) |

## Past-paper parts: one role each
A part used as the exam, or its picture, appears nowhere earlier (LESSONS.md §5, §12).

| Part | Marks (scheme) | Role |
|---|---|---|
| 2023 HL Q4 picture, (a), (b), (d), (e) | count-based, 2(5)+5(2) | worked example, A10 |
| 2019 HL Q11(a)(i)-(ii) | 3 + 3 + 3 = 9 | (i) worked, (ii) half-done, A11 |
| 2020 HL Q4(b)-(f) and its picture | 5 at 3 = 15, paid by number correct | `round-1` |
| 2024 HL Q5(d) | 3 (true/false) | A6's check |
| 2022 HL Q13(b)(iii) | 3, "all must be correct" | half-done, C6 (quoted, no picture) |
| **2026 HL Q5(c)-(g) and its picture** | 3 + 3 + 3 + 3 + 2 = 14 | **`exam`** |
| 2025 HL Q12(c)(i)-(iii) | 3 + 3 + 3 + 3 = 12 | easier exam if the gate is built (not built) |
| 2015 HL Q10(b)(ii), 2024 HL Q5(e) | | misconception sources only |

## Visuals (drawn for this lesson; none exist yet)
Pre-drawn and checked, never generated live (art. 4). Ids carry the prefix `dna-` (unused in `lessons/` and
`bear-chat.css`, checked). New symbols get `dna-` classes in `bear-chat.css`: `.dna-p` phosphate circle, `.dna-sug`
sugar pentagon, `.dna-b` base rectangle (purines drawn longer than pyrimidines, letters always printed inside, so
colour never carries meaning alone), `.dna-cov` covalent backbone line, `.dna-hb` hydrogen-bond dashes, `.dna-aa`
amino-acid bead, `.dna-win` reading window. Reused osmosis symbols only where they mean the same thing: `.w` for the
water molecule removed in condensation, `.salt` for chloride ions. Osmosis's `.s` hexagon (a dissolved sugar) is not
reused for deoxyribose. Frames step across steps; motion uses `trav`, and a still arrow or label carries the
meaning when motion is off.

- **V1 The hook** (1 frame, one step): a human cell, its nucleus, a DNA strip with one gene highlighted ("human
  insulin gene"); the strip slides (`trav`) into a bacterium, and a chain of amino-acid beads leaves it labelled
  "human insulin", with a ? over the bacterium. With motion off, an arrow from the cell to the bacterium carries it.
- **V2 One nucleotide** (1 frame, one step): the circle ("phosphate"), the pentagon joined to it ("five-carbon sugar:
  deoxyribose in DNA, ribose in RNA") and the rectangle joined to the sugar ("nitrogenous base"), arriving one after
  another by `trav` delays; then a box round all three, "one nucleotide", beside a crossed-out box round the base
  alone, "only the base". With motion off, all three parts and both boxes show at once.
- **V3 Four letters, one message** (1 frame): the four DNA bases as rectangles A, T, C, G (A and G longer, T and C
  shorter, no names yet); below, a strand of 8 nucleotides reading ATGCCTAG and the same letters in another order,
  GATCCTAG, labelled "same letters, different order, different message".
- **V4 Joining nucleotides** (1 frame, one step): left, two nucleotides, the sugar of one bonding to the phosphate of
  the next while a water molecule leaves ("condensation: water removed"); right, four nucleotides in a chain, the
  sugar-phosphate backbone a thick solid line ("strong covalent bonds"), bases sticking out on one side. Motion: the
  water dot travels away and the nucleotides slide together; still, an arrow shows the water leaving.
- **V5 The ladder** (2 frames), the notes' diagram: f1 a straight ladder of four base pairs (A-T, C-G, T-A, G-C),
  backbones outside labelled sugar (deoxyribose) and phosphate, bases pointing in, "complementary base pairs",
  with a small sketch of the twisted double helix; f2 the same rungs with hydrogen bonds as dashes, 2 on A-T and 3
  on C-G, "hydrogen bonds (weak)" against "backbone (strong, covalent)", each rung one long base (purine) and one
  short (pyrimidine) so every rung is the same width, and a ghost A-G rung bulging out, crossed out. Motion: in f1
  the bases slide in to pair.
- **V6 Where DNA is** (1 frame): a eukaryotic cell with the nucleus (chromosomes, "most of the DNA"), one
  mitochondrion and one chloroplast each with a small DNA mark, ribosomes as dots labelled "RNA, no DNA"; beside it a
  bacterium with a DNA loop in the cytoplasm and two plasmids.
- **V7 Base percentages** (1 frame): a bar of 10 blocks of 10%: 2 A, 2 T, 3 C, 3 G, braces joining A with T and C
  with G; "20% A, so 20% T; 60% left, halved: 30% C and 30% G" (the notes' own example, bio10-s1 block 3).
- **V8 DNA beside RNA** (2 frames): f1 a DNA ladder section beside a single RNA strand of four nucleotides, labelled
  ribose, phosphate, backbone and bases including uracil (the notes' RNA diagram); f2 the differences ringed one at
  a time: strands (two, one), sugar (deoxyribose, ribose: "deoxy: one oxygen fewer"), base (T, U; U pairs with A),
  and a small line "RNA: shorter, broken down after use". Motion: the rings appear in turn.
- **V9 Three RNAs** (1 frame): DNA in the nucleus; an mRNA strip leaving the nucleus for a ribosome ("mRNA: a copy of
  a gene, nucleus to ribosome"); a tRNA block carrying one amino-acid bead ("tRNA: brings amino acids"); the
  ribosome labelled "rRNA: part of the ribosome". Motion: the mRNA travels out, the tRNA travels in. No codon
  pairing here: that is C4.
- **V10 Gene to protein to trait** (3 frames), the notes' diagram (bio10-s2 block 3, last point): f1 a chromosome
  with several genes as bands, one highlighted, "a section of DNA: the code for one protein"; f2 the chain, DNA
  (gene) to mRNA to ribosome to amino-acid chain to folded protein to function to trait; f3 albinism written under
  it, tyrosinase gene to tyrosinase (an enzyme) to melanin (a pigment, not a protein) to skin colour, and the
  non-working version: no working enzyme, little melanin, very pale skin.
- **V11 What proteins do** (1 frame): four panels from bio10-s2 block 2: an enzyme making a pigment, keratin in a
  hair (structural), a channel in a membrane, insulin fitting a receptor. Each protein's shape fits what it works on.
- **V12 Cystic fibrosis** (1 frame, one step): side by side, a cell membrane with a working CFTR channel, chloride
  ions (`.salt`) passing out, and a faulty channel, ions held in, thick sticky mucus outside.
- **V13 Same genes, different cells** (1 frame): a pancreas cell, a developing red blood cell and a skin cell, each
  with the same row of genes; the insulin gene lit only in the pancreas cell, the haemoglobin gene only in the red
  blood cell.
- **V14 Genes and environment** (1 frame): two identical twins with the same gene row and different heights;
  arrows from "several genes" and "diet" into "height (phenotype)".
- **V15 Counting combinations** (2 frames): f1 four bases against a row of about 20 amino-acid beads, "?"; f2 three
  rows: one base at a time, 4; two at a time, a 4 x 4 grid, 16; three at a time, 64 (four 16-grids); "61 code for
  amino acids, 3 are stop codons". Motion: the grids fill.
- **V16 Reading the message** (2 frames): an mRNA strip AUG CCU AAA UGA. f1 a three-base window on AUG, "start
  codon: methionine". f2 the window slides one codon at a time, amino-acid beads (methionine, proline, lysine)
  joining in order, and at UGA "stop: no amino acid", the chain released; an inset shows one base removed and
  every codon after it changed ("frameshift"). Motion: the window slides.
- **V17 Anticodons** (1 frame), the notes' diagram (bio10-s3 block 2, last point): mRNA AUG | CCU | AAA, tRNAs drawn
  as simple T-shapes below, anticodons UAC, GGA and UUU paired by dashes, amino acids (methionine, proline, lysine)
  on top; labels codon, anticodon, mRNA, tRNA, amino acid.
- **V18 Decoding, row by row** (3 frames): f1 the notes' worked example in rows: DNA strand being read TAC GGA TTT
  ACT; mRNA AUG CCU AAA UGA; amino acids methionine, proline, lysine, stop; anticodons UAC, GGA, UUU, none for UGA;
  "the anticodons match the DNA strand, with U for T". Motion: each row drops in with a delay. f2 a half-filled grid
  for C6: ACGTGCTGA above "U G C _ _ _ _ _ _". f3 a count beside f1's strand: "4 codons, 12 bases, 3 amino acids
  and a stop; 100 amino acids need 300 bases plus 3 for the stop: 303".
- **V19 Degenerate and specific** (1 frame): GGU, GGC, GGA and GGG with arrows into one glycine bead ("degenerate:
  several codons, one amino acid"; the third base ringed); one codon with arrows to two different amino acids,
  crossed out ("never: each codon means one amino acid (specific)").
- **V20 Universal** (1 frame): AUG to methionine in a bacterium, a plant and a human; then V1's human insulin gene in
  the bacterium, the ? replaced by the insulin chain; footnote "a few exceptions: in human mitochondria UGA codes
  for tryptophan".
- **Exam pictures**, each a new crop in `lessons/img/` (none exists yet; row ranges are guesses to check):
  - `dna-2023-q4.webp`, the 2023 HL Q4 diagram only, rows 0 to about 530 of `exam-images/biology/2023/higher-q4-1.webp`
    (cuts the questions). For A10.
  - `dna-2020-q4.webp`, the 2020 HL Q4 diagram only, rows 0 to about 420 of `exam-images/biology/2020/higher-q4-1.webp`
    (cuts (a) and the answer boxes). For `round-1`.
  - `dna-2026-q5.webp`, 2026 HL Q5 from "The diagram below shows the second stage" (row about 330) to the end of
    `exam-images/biology/2026/higher-q5-1.webp`: the picture and (c)-(g) only, cutting (a) and (b). For `exam`.

A picture sits on all 29 teaching steps (A0 to A11, B0 to B6, C0 to C9; A11 reuses V8 f2). Osmosis had 9
drawn visuals; this has 20 and 3 exam pictures, which is most of the build cost.

## The steps
Ids follow LESSONS.md §5 (`round-1`, `round-2`, not osmosis's leftover ids). "Choice" steps have exactly 3 options;
the right one is marked **(right)**. Scored right answers sit in position 1 six times, 2 six times and 3 seven
times (19 scored choices; no position holds more than half). Minutes are guesses.

### Part 1: DNA and RNA

**`intro`** (0.5 min, teaching, next "Go"). Today: what DNA and RNA are made of, how a gene decides what a living
thing is like, and how a cell reads the code; DNA and RNA structure is examined on most Higher Level papers (9 of
12, 2015-2026, `01-candidates.md`), and every later genetics chapter rests on it. "Nothing's marked, and a guess is fine."

**Opening check** (2 min, 3 unscored choices). Prerequisites only. A wrong reply teaches the basic in a line. Each
check's three replies end on the same sentence, word for word.
- **`check-1`** (bio8-s1 block 1; `bio8-s1.1.1`): "A protein is a polymer. What is it a chain of?" Glucose units;
  amino acids **(right)**; fatty acids. Closing sentence: "DNA is built the same way, from its own small units."
- **`check-2`** (bio7-s3 block 6): "Where in a cell are proteins made?" In the nucleus; in the mitochondria; at the
  ribosomes **(right)**. Closing: "The instructions and the builder are in different places, which matters later."
- **`check-3`** (bio8-s2 block 7; `bio8-s2.7.1`): "How many different kinds of amino acid build the proteins of
  living things?" About 20 **(right)**; about 4; thousands. Closing: "That number comes back later."
- Branches (not built): check-1 wrong, A1 slows down and adds the monomer line; check-2 wrong, one line in A9;
  check-3 wrong, one line in C0. All right: nothing is skipped (every step still runs; skipping is not built).

**`A0` Bacteria that make human insulin** (2 min, teaching, unscored typed, V1). Hook. Bacteria can be given a
human gene, and they read it and make human insulin (bio10-s3 block 1, point 7). Prompt: "How could a bacterium
follow an instruction written for a human? A guess is fine." Note: hook, not marked; read what they wrote, don't
teach yet, quote a wrong reason back only if they gave one, 2 lines. Closed in C9 and `close`.

**`A1` One nucleotide** (2 min, teaching, choice, V2; bio10-s1 block 0, points 0-3). Nucleic acids, DNA
(deoxyribonucleic acid) and RNA (ribonucleic acid), are long chains of small units called nucleotides, like beads
on a string (the notes' image). Both contain carbon, hydrogen, oxygen, nitrogen and phosphorus. A nucleotide has
three parts: a phosphate, a five-carbon sugar, and a nitrogenous base attached to the sugar. The sugar is
deoxyribose in DNA, ribose in RNA; deoxy means one oxygen removed. Trap: a nucleotide is not a base, and DNA isn't
a protein. Prompt: "Which of these is one whole nucleotide?" The rectangle (the base) on its own; the pentagon and
the rectangle; the circle, pentagon and rectangle together **(right)**.

**`A2` Four letters** (2 min, teaching, choice, V3; bio10-s1 block 0, points 4 and 6). DNA has four bases:
adenine, thymine, cytosine, guanine (A, T, C, G). Each base is one letter, and the order of bases along the strand
carries the information, as the order of letters makes a word. Prompt: "What carries the information in DNA?"
The number of bases in the strand; the order of the bases along it **(right)**; the sugar in each nucleotide.

**`A3` The backbone** (2 min, teaching, choice, V4; bio10-s1 block 1). The sugar of one nucleotide bonds to the
phosphate of the next; each bond is made by condensation, which removes a molecule of water (as when amino
acids join into proteins, bio8-s1 block 1). The sugar-phosphate chain is the backbone, held by strong covalent bonds, not
hydrogen bonds. The backbone is the same in all DNA, so the bases carry the information and the backbone gives
strength. Prompt: "A new nucleotide joins the strand by a bond between…" The sugar of one and the phosphate of the
next **(right)**; the base of one and the phosphate of the next; the bases of the two nucleotides.

**`A4` Two strands, paired** (2 min, teaching, typed, V5 f1; bio10-s1 block 2, points 0-1, 5-6; block 5). DNA is
two strands side by side, backbones outside, bases pointing in, like the rails and rungs of a ladder. A always pairs
with T, C always with G: complementary base pairs. So one strand decides the other: ATGCCTAG pairs with TACGGATC.
The two strands twist round each other into a double helix, a twisted ladder (worked out by Watson and Crick in
1953 from Rosalind Franklin's X-ray images, with Maurice Wilkins: one line, not tested). Trap: complementary means
each base's partner, not the same letters. Prompt: "Write the strand that pairs with TTAGC, in one line." Note:
model AATCG; if they copy the letters, or write U, confront it; 1 line.

**`A5` What holds the rungs** (2 min, teaching, choice, V5 f2; bio10-s1 block 0, point 5; block 2, points 2-4).
Adenine and guanine are bigger, double-ringed bases: purines. Cytosine and thymine are smaller, single-ringed:
pyrimidines. Each pair is one purine with one pyrimidine, so every rung is the same width. The bases in a pair are
held by hydrogen bonds: two between A and T, three between C and G. Each is weak, so the strands can be separated
(unzipped) when DNA is copied or read; there are millions, so the molecule is stable. Trap, by name: the backbone is
never held by hydrogen bonds. Prompt: "Why can't A pair with G?" Because they'd need four hydrogen bonds; because
the backbone holds them apart; because both are big double-ringed bases, so the rung would be too wide **(right)**.

**`A6` Where DNA is** (2 min, teaching, choice, V6; bio10-s1 block 4, points 1-3). In cells with a nucleus, most DNA
is in the nucleus, in the chromosomes, with small amounts in mitochondria and chloroplasts. In bacteria it is a loop
in the cytoplasm plus small rings, plasmids. Ribosomes contain RNA but no DNA. DNA is copied before a cell divides,
so each new cell gets the full set (one line). Prompt, 2024 HL Q5(d): "True or false: DNA is only found in the
nucleus." True; false, there's also DNA in mitochondria and chloroplasts **(right)**; false, there's also DNA in
the ribosomes.

**`A7` Working out the percentages** (2 min, teaching, choice, V7; bio10-s1 block 3). In double-stranded DNA,
A = T and C = G, because every A is paired with a T and every C with a G. Bear works the notes' example: 20% A, so
20% T, 60% left, halved, 30% C and 30% G. Prompt (from bio10-s1 questions[2]): "A DNA sample is 30% guanine. What
percentage is adenine?" 20% **(right)**; 30%; 70%. Not asked on a 2015-2026 paper: first cut if shortened.

**`A8` RNA** (2 min, teaching, choice, V8 f1; bio10-s1 block 6, points 0-2). RNA is usually one strand, much
shorter than DNA. Its nucleotides have ribose instead of deoxyribose, and uracil instead of thymine; uracil pairs
with adenine (A-U) whenever RNA pairs with DNA or RNA. A single strand can fold back where its bases pair. Trap:
uracil is never in DNA, thymine never in RNA. Prompt: "Which base is never found in RNA?" Uracil; adenine;
thymine **(right)**.

**`A9` Three kinds of RNA** (2 min, teaching, choice, V9; bio10-s1 block 6, points 3-6). RNA is the go-between: DNA
stays in the nucleus and RNA carries its information out to where proteins are made. Messenger RNA (mRNA) carries
a copy of a gene from the nucleus to a ribosome; transfer RNA (tRNA) brings amino acids to the ribosome; ribosomal
RNA (rRNA) is part of the ribosome. RNA is made in the nucleus and works in the cytoplasm; it is found in the
nucleus, the cytoplasm and the ribosomes. Prompt: "Which RNA carries a copy of a gene from the nucleus to a
ribosome?" tRNA; mRNA **(right)**; rRNA.

**`A10` Reading an exam diagram** (2 min, teaching, worked then choice, img `dna-2023-q4.webp`). Worked example on
2023 HL Q4's diagram, thinking aloud: (a) opposite T goes A, opposite G goes C, each labelled; (b) the rectangle
must hold one phosphate, one deoxyribose and one base; (d) X is hydrogen bonding; (e) G is a purine, because T is a
pyrimidine and a pair is one of each. Prompt: "For (b), a student drew the rectangle round the T alone. What does
it earn?" Nothing: a nucleotide is a phosphate, a sugar and a base, and T is only the base **(right)**; full marks,
since T is the nucleotide's letter; half the marks, for getting the base. (The 2023 scheme pays by number correct,
2(5)+5(2), so there are no half marks per part.)

**`A11` DNA and RNA compared, for the marks** (2 min, teaching, worked then half-done typed, V8 f2; bio10-s1 block 7).
The differences, as block 7 lists them: strands, sugar, bases, pairing, size and life span, location, function.
Block 7's tip: give the three that are easy to mark, strands, sugar and base. Worked: 2019 HL Q11(a)(i), "Name the
sugar present in DNA": deoxyribose. Half-done, (a)(ii): "Other than the sugar, give two structural differences
between DNA and RNA." Bear: "1. DNA is double-stranded and RNA is single-stranded. 2. …" Note: half-done 2019 HL
Q11(a)(ii), 6 marks; model, the second difference, DNA has thymine and RNA has uracil; if they give the sugar,
that's the excluded answer and earns nothing: say so; 1 line.

**`round-1` Marked round 1** (7.5 min, practice, marked on Sonnet, img `dna-2020-q4.webp`; box title "Round 1").
2020 HL Q4(b)-(f), each "(3 marks)", 15 in all: (b) identify molecule G; (c) J is a sub-unit of DNA, identify J;
(d) name the part labelled K; (e) what type of bonding occurs at L; (f) one structural difference between DNA and
RNA, other than the number of strands. Scheme (image read): Guanine; Nucleotide; Base pair or complementary bases;
Hydrogen (bonding); deoxyribose against ribose, or thymine against uracil, or RNA has a shorter strand, any one;
paid by number correct, 1 to 5 correct = 3 to 15. Note traps: "base" alone for J earns nothing; the number of
strands for (f) is excluded. Real-paper round: each question carries "(3 marks)" and the note asks "out of 15".

**`half`** (0.5 min, `milestone: "half"`, "Start the second half"). That's what DNA and RNA are. The second half is
how a gene decides a trait, how the code is read, and a real exam question.

### Part 2: genes, proteins and the code

**`B0` Gene, protein, trait** (2 min, teaching, choice, V10 f1; bio10-s2 block 0; bio10-s1 block 4, point 0). DNA
controls the cell by coding for proteins. A gene is a section of DNA that codes for a particular protein
(strictly, a polypeptide): it is the recipe, not the protein (the notes' image). A chromosome carries many genes. A
protein is a chain of about 20 kinds of amino acid, folded into a shape. A trait is an inherited characteristic,
like eye colour or seed shape: the result of what the protein does. Trap: a gene is not a protein and not the trait.
Prompt: "Which of these is a gene?" A section of RNA that codes for a protein; a section of DNA that codes for a
protein **(right)**; a whole chromosome.

**`B1` From gene to protein** (2 min, teaching, choice, V10 f2; bio10-s2 block 1). The base sequence of the gene
sets the amino-acid sequence; that sets how the chain folds, its shape; the shape sets its function, because other
molecules fit only the right shape (an enzyme's active site, a receptor's binding site). The code is copied into
mRNA, which goes from the nucleus to a ribosome, where the amino acids are joined in order. So: DNA, mRNA, protein,
trait. Prompt: "Which order is right?" Base sequence, folded shape, amino-acid sequence, function; amino-acid
sequence, base sequence, function, shape; base sequence, amino-acid sequence, folded shape, function **(right)**.

**`B2` What proteins do** (2 min, teaching, choice, V11; bio10-s2 block 2, points 0-2). Proteins do most of the
work and build much of the structure. Enzymes control the reactions that make substances like pigments; structural
proteins like keratin (hair, nails) and collagen build the body; channel and transport proteins move substances;
hormones like insulin and receptors carry signals. Prompt: "Melanin, the dark pigment in skin, isn't a protein. So how
can a gene decide whether it gets made?" The gene codes for an enzyme that makes it **(right)**; melanin is made
of the gene's bases; the ribosome turns the gene straight into melanin.

**`B3` Worked example: albinism** (2 min, teaching, worked then choice, V10 f3; bio10-s2 block 3, points 0-1). Bear
traces it aloud, gene, protein, trait: the gene for the enzyme tyrosinase; tyrosinase is needed to make the dark
pigment melanin; people with two non-working copies make little or no melanin, so very pale skin, very fair hair
and light-sensitive eyes. The scheme-safe sentence: the gene codes for the enzyme, not the pigment. Prompt: "Which
sentence about albinism would lose the mark?" The gene codes for the enzyme tyrosinase; the gene codes for melanin
**(right)**; without working tyrosinase, little melanin is made.

**`B4` Different versions of a gene** (2 min, teaching, half-done typed, V12; bio10-s2 block 2, point 3; block 3,
points 2-4). Alleles are versions of a gene with slightly different base sequences; they can give a different
amino-acid sequence, a different shape, or no working protein, so a different trait. Sickle-cell, one line: a
changed haemoglobin gene gives sickle-cell haemoglobin, and red blood cells go sickle-shaped when oxygen is low.
Half-done (the notes' own question, bio10-s2 questions[1]): "Finish this: The CFTR gene codes for the CFTR protein,
which…" Note: model, a channel in cell membranes that lets chloride ions out; a faulty gene gives a channel that
doesn't work, so thick, sticky mucus in the lungs and pancreas, lung infections and poor digestion; if they say the
gene itself is the channel, confront it; help ladder only, never the whole answer; 2-3 lines.

**`B5` Same genes, different cells** (2 min, teaching, choice, V13; bio10-s2 block 2, point 4). Every body cell has
the same genes, but each cell type uses, or expresses, only some of them: insulin is made only in the pancreas,
haemoglobin only in developing red blood cells. Prompt: "Every body cell has the insulin gene. Why is insulin made
only in the pancreas?" The other cells lost the gene; only pancreas cells have a nucleus; each cell type uses only
some of its genes **(right)**.

**`B6` The chain is a simplification** (2 min, teaching, explain-back typed, V14; bio10-s2 block 4). Many traits,
like height and skin colour, come from several genes acting together. The environment matters too: height depends
on diet as well as genes. The phenotype is genes and environment together. Trap: never write that one gene
controls one trait as a rule. Prompt (bio10-s2 questions[2]): "Identical twins have the same genes but can differ in
height. Why, in two lines?" Note: model, several genes control height and the environment (diet) also affects it,
so twins with the same genes but different diets can differ; the phenotype is genes and environment together.

**`C0` Four letters, twenty amino acids** (2 min, teaching, unscored prediction, V15 f1; bio10-s3 block 0, point 0).
The genetic code is the rules for turning the base sequence (copied into mRNA) into the amino-acid sequence.
Higher Level only, said once. There are 4 bases and about 20 amino acids. Prediction, before C1 teaches it:
"What's the smallest number of bases that could stand for one amino acid?" One; two; three. No option is marked
right; each reply says "Let's count."

**`C1` Why three** (2 min, teaching, choice, V15 f2; bio10-s3 block 0, points 2-4). One base at a time gives 4
combinations; two give 16 (4 x 4), not enough; three give 64 (4 x 4 x 4), more than enough. Of the 64, 61 code
for amino acids and 3 are stop codons. Prompt: "Why isn't a two-base code enough?" Two bases give only 16
combinations, fewer than about 20 amino acids **(right)**; two bases would give too many combinations; two bases
can't pair with each other.

**`C2` Codons** (2 min, teaching, choice, V16 f1; bio10-s3 block 0, points 1 and 5). A codon is three bases on mRNA
that code for one amino acid or a stop signal: a three-letter word, if a base is a letter (analogy, listed below).
The matching three bases on DNA are a triplet. The mRNA is read at a ribosome one codon at a time; tRNA brings the
matching amino acids, which are joined in order. Traps: a codon is on mRNA, not DNA or tRNA; a codon codes for one
amino acid, not a whole protein. Prompt: "Where is a codon found?" On DNA; on tRNA; on mRNA **(right)**.

**`C3` Start, stop, no gaps** (2 min, teaching, choice, V16 f2; bio10-s3 block 1, points 0-2). AUG is the usual start
signal and codes for methionine, so most proteins begin with it. UAA, UAG and UGA are stop codons: no amino acid,
the chain ends and is released. The code is read three at a time from the start codon, each base in only one
codon, with no gaps; so adding or removing one base shifts every codon after it (a frameshift; one line, more in a
later chapter). Prompt: "What does a stop codon code for?" The last amino acid of the protein; no amino acid, it
ends the message **(right)**; methionine.

**`C4` Anticodons** (2 min, teaching, typed, V17; bio10-s3 block 2). An anticodon is three bases on a tRNA,
complementary to an mRNA codon (A-U, C-G); each tRNA carries the amino acid that matches. AUG pairs with UAC, and
that tRNA carries methionine. No tRNA has an anticodon for a stop codon. Codons on mRNA, anticodons on tRNA, never on
DNA. Prompt: "The codon is CCU. Write its anticodon, in one line." Note: model GGA; T in it is the misconception
(RNA has no T); 1 line.

**`C5` Worked example: decoding** (2 min, teaching, worked then trap-spotting typed, V18 f1; bio10-s3 block 3,
points 0-6). Bear works the notes' example aloud, in the method's five steps: the DNA strand being read is TAC GGA
TTT ACT; pair each base for the mRNA, AUG CCU AAA UGA; split it into codons from AUG; read each from the table given
in the question (methionine, proline, lysine); stop at UGA; the anticodons are UAC, GGA, UUU, and none for UGA.
Only AUG and the three stops are learned; the table is always given. Prompt: "Each of these loses a mark. Which,
and why? A: the mRNA is ATG CCT AAA TGA. B: the anticodons are UAC, GGA, UUU, ACU. C: the codons on the DNA are TAC,
GGA, TTT, ACT." Note: A has T in mRNA; B gives an anticodon for the stop codon; C, those are triplets, codons are on
mRNA; say which they got; 3 lines.

**`C6` Your turn: a real one** (2 min, teaching, half-done typed, V18 f2). Half-done 2022 HL Q13(b)(iii), quoted
without its figure: a gene's bases are ACGTGCTGA; write the complementary bases in the mRNA. Bear starts "U G C…".
Note: half-done 2022 HL Q13(b)(iii), 3 marks; model UGCACGACU; the scheme pays 3 only if all are correct; a T in it
or a copied letter is the trap; help ladder only; 1 line.

**`C7` Counting bases** (2 min, teaching, choice, V18 f3; bio10-s3 block 3, last point). Each amino acid needs one
codon of three bases, so a protein of 100 amino acids needs at least 300 bases of coding mRNA, plus three for the
stop codon: 303. 90 coding bases code for 30 amino acids. Prompt: "A protein is 50 amino acids long. At least how
many mRNA bases code for it, counting the stop codon?" 150; 53; 153 **(right)**. Not asked on a 2015-2026 paper:
second cut if shortened.

**`C8` Degenerate, but never ambiguous** (2 min, teaching, choice, V19; bio10-s3 block 1, points 3-5). Most amino
acids have more than one codon (61 codons, 20 amino acids): the code is degenerate. Glycine is GGU, GGC, GGA and
GGG. Often only the third base differs, so some base changes give the same amino acid and the protein doesn't
change. But each codon means only one amino acid: the code is specific. Trap: degenerate never means one codon gives
several amino acids. Prompt: "A base change turns the codon GGU into GGC. What happens to the protein?" Nothing: GGC
is also glycine, because the code is degenerate **(right)**; it gets a different amino acid, because each codon is
specific; the chain stops there.

**`C9` The same code everywhere** (2 min, teaching, typed, V20; bio10-s3 block 1, points 6-7). Almost all living
things, bacteria, plants and humans, use the same code: it is universal, with a few exceptions (in human
mitochondria UGA codes for tryptophan instead of stop). That is evidence that all life shares a common ancestor, and
it is why a human gene put into bacteria is read correctly. Prompt: "Back to the start: how can a bacterium make
human insulin from a human gene? One or two lines." Note: model, the code is universal, so the bacterium reads the
human gene's codons as the same amino acids and makes the same protein; 2 lines.

**`round-2` Marked round 2** (6 min, practice, marked on Sonnet; box title "Round 2"; invented, so no marks shown).
1. Pea plants with two non-working copies of the gene for starch-branching enzyme have wrinkled seeds. Explain how
   the gene decides the seed shape, in two or three sentences. (Far transfer, bio10-s2 block 3, points 5-6; never
   taught directly.) Model: the gene codes for starch-branching enzyme, which helps convert sugar into starch in the
   developing seed, so seeds with a working copy are round; with two non-working copies less starch is made and
   more sugar kept, the seed takes up more water while developing and wrinkles as it dries. Marking: the gene,
   enzyme, starch, seed shape chain earns "right"; the water and drying detail isn't taught in the lesson, so it is
   a bonus, never required.
2. The DNA strand being read is TAC CCA TTT ATT. Codon table: AUG methionine, GGU glycine, AAA lysine; UAA, UAG and
   UGA stop. Give the mRNA, the amino acids in order, and the anticodons. Model: mRNA AUG GGU AAA UAA; methionine,
   glycine, lysine, then stop; anticodons UAC, CCA, UUU, none for UAA.
3. Explain why the genetic code must be read in groups of three bases, in two sentences. Model: 4 bases; two at a
   time give 16 combinations, too few for about 20 amino acids; three give 64, more than enough.
Note ends "Mark each right, partly or wrong, and fix what's wrong." Traps as conditions: "the gene codes for
starch"; T in mRNA; an anticodon for the stop codon.
- **Gate (not built):** `round-1` and `round-2` are 8 boxes. 6 or more right, the 2026 exam; fewer, Bear re-teaches
  the weakest idea (fix rule) and the easier exam, 2025 HL Q12(c)(i)-(iii) (12 marks, quoted text), follows.

**`before` Four exam habits** (1.5 min, teaching, `redo: true`, next "I'm ready").
- "Other than X" in a question: X earns nothing. Give a different one.
- Codon on mRNA, anticodon on tRNA, triplet on DNA. No T in RNA, no U in DNA.
- Pair, don't copy: give each base its partner, letter by letter, and check the whole sequence. The 2022 scheme paid
  nothing unless every letter was right.
- Read every label on a picture before answering, and name exactly what is labelled.

**`exam` A real exam question** (7 min, exam, Sonnet; marking and fixes 2.5 min, img `dna-2026-q5.webp`). See "The
exam".

**`close` Wrap-up** (1 min, unscored typed). Back to the hook: at the start, how a bacterium could follow a human
gene was a guess. A fresh case: "Why might changing one base in a gene change a trait, and why might it change
nothing at all? One or two lines." Model: the base sequence sets the amino-acid sequence, the shape, the function and
the trait (bio10-s2 block 1); but the code is degenerate, so a change that gives the same amino acid changes nothing
(bio10-s3 block 1, point 4). Then "A quick re-check in a few days will make it stick." (art. 6)

## The exam
**2026 HL Q5(c)-(g), 14 marks, on `dna-2026-q5.webp`.** `say` names the paper and adds "Answer as you would in the
exam: no notes, no hints". Box title "2026 Higher Level, Q5: 14 marks".
- (c) Name structure A, where this stage occurs in the cell. (3 marks) Scheme: Ribosome.
- (d) The part labelled B is another type of RNA. Name this type of RNA. (3 marks) Scheme: Transfer or t.
- (e) Part B attaches to the mRNA at matching three-base sequences (such as GAG or CUG). What name is given to these
  three-base sequences of mRNA? (3 marks) Scheme: Codon or triplet.
- (f) Part of the mRNA sequence above is CUA GUA ACA. Write the corresponding sequence of the gene (DNA) for this
  mRNA sequence. (3 marks) Scheme: GAT CAT TGT.
- (g) What happens to the fully translated amino acid sequence to allow for the formation of a functional protein?
  (2 marks) Scheme: It folds (into the correct shape) or described.
- Scheme image read: `exam-images/biology/2026/higher-q5-ms-1.webp`, 6 at 3 + 1 at 2 for the whole question; these
  five parts add to 14. (a) and (b) ask "transcription" and "nucleus", which are bio17, so they aren't asked.
- Marking rule for Sonnet: award "triplet" for (e), because the scheme does, while Bear's teaching says codon. For
  (f), CTA GTA ACA (the mRNA with T for U, copied rather than paired) is not in the scheme: 0. The scheme shows no
  part marks for (f). Out of 14.
- **Why this part.** It is on the 2027 spec (`offSpec` false), Higher Level, its scheme image is present, and
  each question fits one answer box. It is the only past part that touches all three subsections: (c) and (d) the
  RNAs and the ribosome (bio10-s1 block 6, bio10-s3 block 0), (e) codons (bio10-s3), (f) pairing from mRNA back to
  DNA (bio10-s1 block 2, block 6), (g) folding (bio10-s2 block 1).
- **A different case from every worked example** (§5, §17.2). The worked decoding (C5) goes DNA to mRNA on TAC GGA
  TTT ACT; the exam's (f) goes the other way, mRNA to DNA, on a strand used nowhere else. The exam's picture and
  paper appear in no earlier step. No worked example's model answer would score 14 here. Honestly: (c), (d) and
  (e) are names taught in A9, C2 and C4, so the transfer is in reading a new picture and in (f).
- **Guided practice first** (art. 13): naming parts on a DNA diagram (A10, `round-1`), pairing letter by letter
  (A4, C4, C6), codons (C2).
- The bank files (c) and (d) under bio17-s2 only, though bio10's notes name both. If the user would rather the exam
  stay strictly inside bio10's tags, use (e)-(g) alone, 8 marks, the same crop (open decision 3).

## The 15-minute version (teaching 9.5 of 15; not built)
1. `intro` (0.5) and `check-1` (1).
2. Teach (8 min, 4 exchanges): A1 one nucleotide (V2); A4 pairing, with A5's hydrogen bonds as one line (V5 f2);
   A8 RNA against DNA (V8 f2); B1 gene to protein to trait, with albinism as the example (V10 f3).
3. One marked round (4 min, 3 boxes, Sonnet): the three parts of a nucleotide; the strand that pairs with GACCTA
   (model CTGGAT); one structural difference between DNA and RNA other than the number of strands.
4. Fix (1) and close (0.5): the genetic code and the exam come next time.
Testing: check 1, round 4, so 5 of 15.

## The 5-minute version (teaching 3 of 5, testing 2; not built): one idea, one check
1. Check (0.5 min, one unscored tap): which part of a nucleotide carries the information? (the base)
2. Teach (3 min, 1-2 exchanges): V5 f1 and f2. A pairs with T, C with G, held by hydrogen bonds, so one strand
   decides the other. One line: RNA has U instead of T, and U pairs with A.
3. One marked question (1.5 min) that checks transfer, not copying: 2022 HL Q13(b)(iii), a gene's bases are
   ACGTGCTGA, write the mRNA (3 marks; model UGCACGACU). It needs the U rule applied to a new sequence.
   (If the 5-minute version is built, the full lesson's C6 needs another strand, so a student doing both doesn't
   meet it twice.)

## Branches that apply anywhere
- Coursework: if the student mentions their Investigation or pastes data, Bear says once that SEC rules stop him
  helping design, plan or analyse it, sends them to their teacher, and resumes.
- Distress: stop the lesson (art. 28). Pushback on a correct fact: Bear holds it (art. 33).
- Level (not built): an Ordinary Level student could take Part 1 and Teach B and stop before C (bio10-s3 is HL
  only), with an OL ending such as 2021 OL Q12(b)(i), (iii), (v), (vi), 12 marks (`01-candidates.md`).

## Fix rule, by kind of mistake (art. 16)
- **Didn't know it:** teach it: 2-3 lines aimed at the gap, with its visual, then one check worded differently.
- **Misconception** (any row of the table below): confront it: name the wrong idea, show why it fails (its
  refutation), give the right one, then one check worded differently.
- **Couldn't recall** (knew it earlier in the lesson): no re-teaching; a nudge, then it comes back in the next round
  or the re-check.
- **Exam technique** (knew it, wrote what the scheme doesn't pay): name the marks lost, give the scheme's wording,
  one new check. The common ones here: the excluded difference after "other than"; "base" for a nucleotide; a
  copied rather than paired sequence; "the gene codes for the pigment".
- **Slip** (a single wrong letter in a long sequence): point it out once; ignore unless it repeats. Where the scheme
  pays nothing unless every letter is right (2022 HL Q13(b)(iii)), say so.
- One mistake is a hint, two a pattern (art. 19): misses with one root cause get one combined fix. A student who
  gets C4, C5 and C6 wrong probably has the pairing rule wrong (A4, A8), not the code: fix the root (art. 15).
- If a check fails twice: point to the notes block. One fix-and-check per point.

## Misconceptions targeted, with their refutations
Distractors are d1-d3 in the order of each item's `d` array. "Anticipated" rows are this outline's guesses at a
novice's beliefs; the novice critic (stage 4) should confirm or replace them.

| Misconception | Source | Refutation (what Bear shows) | Where |
|---|---|---|---|
| A nucleotide is the same as a base | bio10-s1 block 0 tip; 2023 HL Q4(b) scheme needs phosphate, deoxyribose and base | V2 f3: the box must hold all three shapes | A1, A10, `round-1` (c) |
| DNA and RNA are proteins, or chains of amino acids | bio10-s1 block 0 tip; `bio10-s1.0.0` d1, d3 | check-1: proteins are chains of amino acids; nucleic acids are chains of nucleotides | A1 |
| The sugar has six carbons; the base hangs off the phosphate | `bio10-s1.0.2` d1-d3 | V2: a pentagon, base joined to the sugar | A1 |
| Deoxyribose has an extra oxygen, or differs in carbons | `bio10-s1.0.3` d1-d3 | "deoxy: one oxygen removed" | A1 |
| The number of bases carries the information | `bio10-s1.0.6` d1, d3 | V3: same letters, different order, different message | A2 |
| Nucleotides join base to phosphate; by hydrolysis | `bio10-s1.1.0` d1-d3 | V4: sugar to phosphate, water removed | A3 |
| The backbone is held by hydrogen bonds | bio10-s1 block 1 tip; `bio10-s1.1.1` d1, d3 | V5 f2: solid covalent backbone against dashed hydrogen bonds | A3, A5 |
| DNA has no hydrogen bonds | SEC false statement, 2024 HL Q5(e) | V5 f2: the dashes between the bases | A5 |
| DNA is one strand folded, or the bases face out | `bio10-s1.2.0` d1-d3 | V5 f1: rails outside, rungs inside | A4 |
| A pairs with G, C with T | bio10-s1 block 2 tip; `bio10-s1.2.1` d1, d3 | V5: only A-T and C-G | A4, A5 |
| Complementary means the same letters (copying instead of pairing) | anticipated; 2026 HL Q5(f) scheme pays only the paired strand | A4's example: ATGCCTAG pairs with TACGGATC | A4, C5, C6, `before` |
| Two purines can pair; purines and pyrimidines swapped | `bio10-s1.2.2` d1-d2; `bio10-s1.0.5` d1-d3 | V5 f2: long plus short, every rung the same width; the A-G rung bulges | A5 |
| A-T has three hydrogen bonds, C-G two | `bio10-s1.2.3` d1, d3 | V5 f2: count the dashes | A5 |
| A single, triple or alpha helix | `bio10-s1.2.5` d1-d3 | two strands, so a double helix | A4 |
| DNA is only in the nucleus | SEC false statement, 2024 HL Q5(d); `bio10-s1.4.2` d2-d3 | V6: mitochondrion and chloroplast DNA | A6 |
| Ribosomes contain DNA | bio10-s1 block 4 tip; `bio10-s1.4.2` d1, d3 | V6: ribosomes, "RNA, no DNA" | A6, A9 |
| DNA is copied after the cell divides | `bio10-s1.4.1` d1, d3 | one line: copied before, so each new cell gets the full set | A6 |
| RNA has thymine, or DNA has uracil | bio10-s1 block 6 tip; `bio10-s1.0.4` d1-d3; `bio10-s1.6.1` d1-d3 | V8 f2: T ringed in DNA, U in RNA | A8, C4, C5 |
| RNA is double-stranded or longer than DNA | `bio10-s1.6.0` d1-d3 | V8 f1: one short strand | A8 |
| RNA's job is to copy DNA, or to make lipids | `bio10-s1.6.3` d1-d3 | the go-between, to make proteins | A9 |
| mRNA carries amino acids, or goes from the ribosome to the nucleus | `bio10-s1.6.4` d1-d3 | V9: mRNA leaving the nucleus | A9 |
| tRNA carries the gene copy; rRNA unwinds DNA | `bio10-s1.6.5` d1-d3 | V9: each RNA with its one job | A9 |
| RNA is made in the cytoplasm, or found in lysosomes | `bio10-s1.6.6` d1-d3 | made in the nucleus, works in the cytoplasm | A9 |
| Giving the excluded difference after "other than" | 2019 HL Q11(a)(ii); 2020 HL Q4(f) | the scheme pays nothing for it | A11, `round-1`, `before` |
| DNA codes for carbohydrates, lipids or ATP | `bio10-s1.4.0` d1-d3 | DNA codes for proteins | B0 |
| A gene is a protein, or is the trait | bio10-s2 block 0 tip | V10 f1: recipe, protein, result | B0 |
| A gene is a section of RNA, a whole chromosome or one nucleotide | `bio10-s2.0.0` d1-d3 | V10 f1: one band on a chromosome of many | B0 |
| In albinism the gene codes for the pigment; melanin is a protein | bio10-s2 block 3, point 1, and tip | V10 f3: the gene codes for the enzyme | B2, B3 |
| A cell has only the genes it uses | anticipated, from bio10-s2 block 2, point 4 | V13: the same gene row, different genes lit | B5 |
| One gene always controls one trait | bio10-s2 block 4 tip | V14: several genes plus diet | B6 |
| Two bases per amino acid would be enough | anticipated, from bio10-s3 block 0, points 2-3 | V15 f2: 16 against about 20 | C0, C1 |
| A codon is on DNA or on tRNA | bio10-s3 block 0 tip; `bio10-s3.0.1` d1, d3 (2015 HL Q10(b)(ii) scheme credits "on DNA": a conflict, logged) | codons on mRNA, triplets on DNA | C2, C5 |
| The matching DNA bases are an anticodon | `bio10-s3.0.1` d2-d3 | V17: anticodons only on tRNA | C2, C4 |
| A codon codes for a whole protein | bio10-s3 block 0 tip | V16: one codon, one bead | C2 |
| An anticodon pairs with the DNA triplet, or is on rRNA | `bio10-s3.2.0` d1-d3 | V17: codon to anticodon | C4 |
| T written in a codon or anticodon | bio10-s3 block 2 and block 3 tips | "only the starting DNA contains T" | C4, C5, C6 |
| A stop codon gets an amino acid or an anticodon | bio10-s3 block 2, point 3; block 3 tip | V16 f2, V18 f1: nothing for UGA | C3, C5 |
| Degenerate means one codon gives several amino acids | bio10-s3 block 1, point 5 (the notes' own contrast) | V19: many codons to one amino acid, never the reverse | C8 |
| Universal means no exceptions at all | bio10-s3 block 1, point 6 | V20 footnote: UGA in human mitochondria | C9 |

Kept on purpose: "the gene is the recipe" (bio10-s2 block 0, the notes' own image); "unzipped" as the notes'
one word, with no mechanism.

## Analogies not in the notes (for the user)
The notes already have beads on a string, letters making a word, the ladder and twisted ladder, the recipe, the
translation key, tRNA as adaptors, commas between codons, the working copy and the go-between. This outline adds:
- **Used:** a codon as "a three-letter word, if a base is a letter" (C2). It stretches the notes' letters-and-words
  image and adds no fact.
- **Used:** the sliding three-base reading window in V16 and V18: a drawing device, no fact claim.
- **Left out until the user decides (§18):** DNA as a library book that stays put while mRNA is a photocopy taken
  out (the notes' "working copy" does the job); degenerate as "several spellings of one word".

## Ids used (checked in the repo, 2026-12-14)
- Exams (bank ids and scheme images present): `biology-pp-2026-higher-q5` (c)-(g), 14 (`2026/higher-q5-ms-1.webp`
  read); `biology-pp-2020-higher-q4` (b)-(f), 15 (`2020/higher-q4-ms-1.webp` read); `biology-pp-2023-higher-q4`
  (`2023/higher-q4-ms-1.webp` read); `biology-pp-2019-higher-q11` (a)(i)-(ii), 9 (`2019/higher-q11-ms-1.webp`
  read); `biology-pp-2022-higher-q13` (b)(iii), 3 (`2022/higher-q13-ms-1.webp` read); `biology-pp-2024-higher-q5`
  (d), (e) (paper read); `biology-pp-2025-higher-q12` (c)(i)-(iii), 12 (`2025/higher-q12-ms-2.webp` read);
  `biology-pp-2015-higher-q10` (b)(ii) (`2015/higher-q10-ms-1.webp` read). All these parts are `offSpec` false.
- Point MCQs: `bio10-s1.0.0`, `.0.2`, `.0.3`, `.0.4`, `.0.5`, `.0.6`, `.1.0`, `.1.1`, `.2.0`, `.2.1`, `.2.2`,
  `.2.3`, `.2.5`, `.4.0`, `.4.1`, `.4.2`, `.6.0`, `.6.1`, `.6.3`, `.6.4`, `.6.5`, `.6.6`; `bio10-s2.0.0`;
  `bio10-s3.0.1`, `bio10-s3.2.0`; prerequisites `bio8-s1.1.1`, `bio8-s2.7.1`.
  `drafts/point-mcqs/biology/out/006.json` and `007.json` hold the same bio10 ids as the live file and add none.
- Notes: `content/biology/bio10-s1.json` blocks 0-7 and questions[2]; `bio10-s2.json` blocks 0-4 and questions[1],
  questions[2]; `bio10-s3.json` blocks 0-3; prerequisites `bio7-s3.json` block 6, `bio8-s1.json` block 1,
  `bio8-s2.json` block 7. Boundary read: `bio17-s1.json`, `bio17-s2.json`, `bio17-s3.json` headings.
- Flashcard prompts (`flashcard-test-prompts.js`, bio10): "Nucleotide", "Complementary base pairing", "Codon",
  "Anticodon", "Degenerate", "Universal" exist, for the re-check.
- New, not yet in the repo: lesson id `biology-dna-rna` (not in `lessons/index.js`), visual ids `dna-V1` to
  `dna-V20`, `dna-` CSS classes, the three crops in `lessons/img/`.

## Content errors found on the way (to fix at source after sign-off)
- **2026 HL Q5(e) scheme** prints the example as "G U C" where the paper says "C U G" (confirmed; also in
  `01-candidates.md`).
- **2026 HL Q5(e) scheme accepts "triplet"** for three bases on mRNA; the notes (bio10-s3 block 0, point 1) keep
  "triplet" for DNA. Not an app error: the marking note follows the scheme and the teaching follows the notes.
- **2015 HL Q10(b)(ii) scheme** pays "on DNA / on mRNA or on tRNA" for codons; the notes and `bio10-s3.0.1` say mRNA
  only (already logged in `01-candidates.md`).
- **2020 HL Q4 scheme's count table** is headed "Q4 (a) - (f)" but runs to 7 responses, (a)-(g). A scheme typo; the
  bank's 6 at 3 + 2 is right.
- **2023 HL Q4 in the bank** stores 2 marks a part (14); the scheme pays by number correct, 2(5)+5(2) = 20 (already
  logged).
- **"About 20" against "20"** amino acids: bio10-s2 block 0 and bio10-s3 block 0 say "about 20", bio10-s3 block 1
  says "only 20", bio8-s2 block 7 says "There are 20". Pick one wording.
- **bio10-s3 block 3, point 3** runs method steps 4 and 5 together in one point. Formatting only.
- **Bank tags:** 2026 HL Q5(c) and (d) are tagged bio17-s2 only, though bio10-s1 block 6 and bio10-s3 block 0 name
  the ribosome and tRNA. Not wrong, but chapter views won't offer them for bio10.

## Needs that don't exist yet
- The 20 visuals, the `dna-` classes in `bear-chat.css` (with dark-theme colours and the version bumps, §13) and the
  three crops.
- A registry entry, and a choice for the subject tile: Biology would have two lessons, and the tile opens only the
  first (§16, §18).
- Voice: every line recorded with Imogen after the text is agreed.
- `tests/lessons.test.cjs` was not run against this outline (there is no build yet); whether it assumes anything
  about lesson size is not checked.

## Open decisions for the user
1. **Length.** Taught properly, the whole chapter is about 90.5 minutes (a guess), not 60.
   - (a) **One lesson in two parts:** 90.5 minutes (Part 1 36.5, Part 2 54), teaching 64 (71%), 3 Sonnet markings.
     Each part is one sitting; done on two days, the spacing helps memory (art. 6).
   - (b) **Two lessons, split at the part break.**
     - Lesson 1, "DNA and RNA" (bio10-s1, OL and HL): A0-A11 with a short invented round after A6, ending on
       2020 HL Q4(b)-(f) as its exam (15 marks). About 46 minutes, teaching about 30 (64%), 2 Sonnet markings. It
       needs its own hook (the insulin hook moves to lesson 2): for example, the notes' "four letters, the order
       makes the word".
     - Lesson 2, "Genes and the genetic code" (bio10-s2 and -s3): a short opening check on lesson 1 (nucleotide
       parts, pairing, mRNA's job), the insulin hook, Teach B, a short round, Teach C, a 2-box `round-2`, ending on
       2026 HL Q5(c)-(g). About 62 minutes, teaching about 42 (68%), 3 Sonnet markings.
     - Both: about 108 minutes and 5 Sonnet markings (about $0.25 for a student who does both, a guess), because
       each lesson has its own intro, checks, hook, rounds and exam.
   - (c) **One lesson, trimmed to about 75 minutes:** cut A7 (percentages, -2) and C7 (counting, -2), both never
     asked 2015-2026; cut B6 (simplification, -2); fold B2 into B3 (-2) and C8 into C9 (-2); drop the A11 half-done
     so `round-1` (f) is the first try (-2); cut `round-1` to (b)-(e), 12 marks (-1.5); fold C0's prediction into C1
     (-2). About 75 minutes, teaching about 50 (67%). The cost: three notes blocks untaught, two more steps that carry two ideas
     each (art. 8), and one guided practice gone (art. 13).
   - 60 minutes isn't reachable as one lesson without dropping a whole subsection. The cleanest such cut is
     bio10-s3 (HL only) to its own short lesson later, which leaves about 65 minutes here (a rough guess).
2. **Marked rounds: 3, or 4?** Kept at 3 (see "Length"). If (a) is chosen, a fourth round after Teach B costs about
   4 minutes and one Sonnet marking (about $0.04, a guess) and breaks up Part 2's 34 minutes of teaching.
3. **The exam:** 2026 HL Q5(c)-(g), 14 marks, on a new crop (default). Or (e)-(g) only, 8 marks, if (c) and (d) feel
   too close to bio17 (the bank tags them bio17-s2). Or 2020 HL Q4(b)-(f), 15 marks, structure only, if `round-1`
   moves to something else.
4. **The paper's word "translated".** The exam's (g) says "the fully translated amino acid sequence", and bio10's
   notes never use the word. Default: no gloss, since (g) reads as "the finished chain". Or one line in `before`.
5. **Steps never examined 2015-2026:** A7 (percentages), C7 (counting) and A4's history line. Keep (the user said
   all of the chapter), or cut first?
6. **Level.** bio10-s3 is HL only; bio10-s1 and -s2 are both levels. Same lesson for OL with C skipped (not built),
   an OL version, or none (§18)?
7. **Who owns decoding.** This lesson teaches it (bio10-s3 block 3). A later bio17 lesson then starts from it rather
   than re-teaching bio17-s2 blocks 8-9. Agree?
8. **Analogies:** the two used and two left out above (§4, §18).
9. **The brief.** LESSONS.md §1 says "one skill". Should it gain "or a whole chapter, when the user asks", and does
   "all of the chapter" become the default for later Biology lessons or stay a one-off?
