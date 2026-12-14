# Biology lesson 2, stage 1: which skill? (bio10, DNA, RNA and the Genetic Code)

The user asked for "the next lesson on RNA, DNA and the genetic code". That is chapter bio10, "10. DNA, RNA and the
Genetic Code": bio10-s1 (Nucleotides, DNA and RNA, spec 1.2.7), bio10-s2 (Genes, proteins and traits, 1.2.9) and
bio10-s3 (The genetic code, 1.2.9, Higher Level only).

Found by three lenses (marks, the 2027 specification, teaching), then each lens's set re-checked by a skeptic
against the repo (workflow run, 2026-12-13). Merged here: the same skill under different wording counts once.
The osmosis stage-1 file is `01-candidates-v1.md` and is left as it is.

**How things are cited here.**
- Notes blocks and points are counted from 0, to match the point-MCQ ids. So bio10-s1 block 0 is "Nucleic acids
  and nucleotides" and block 6 is "RNA". The marks lens counted from 1; its cites are converted.
- The spec is `pipeline/resources/biology/spec-syllabus.pdf`. 1.2.7 and 1.2.9 are on PDF page 19 (printed page 18).
  It could be read (fonts checked with PyMuPDF and pdftohtml). Normal type is OL and HL. Bold is HL only (Table 1,
  "Design of learning outcomes").
- "Bank marks" are the marks stored in `biology-exam-questions.js`. "Scheme marks" were read off the scheme image.
  They differ where the bank is wrong (see "Bank and content errors found").
- Every time estimate below is a guess. None was measured.

## Shortlist after checking

| Skill (trimmed to one skill) | Fit /10 | One skill? | Claims checked / wrong |
|---|---|---|---|
| A. DNA and RNA structure: build a nucleotide, chain it, pair it, twist it, then tell RNA from DNA | 8 (lenses gave 9, 8, 8) | Only once trimmed | 90 / 13 |
| B. The genetic code (HL): why a triplet, codon and anticodon, then decode a DNA strand with a codon table | 5 (4, 5, 5) | Only once trimmed | 60 / 11 |
| C. Gene to protein to trait: base sequence, then amino acids, then shape, then function, then trait | 4 (2, 6, 4) | Yes | 47 / 8 |
| D. Write a complementary sequence: DNA to DNA, DNA to mRNA, mRNA to DNA | 4 (4, 4, 3) | Yes, but too small | 38 / 5 |

Total across the three lenses: 235 claims checked, 37 wrong or overstated. The fit scores are the skeptics'
corrected ones.

## Dropped, and why

- **D. Complementary sequences.** All three lenses call it too small for a 30+ minute lesson (a guess of 5 to 15
  minutes). The biggest past parts are 3 marks each: 2022 HL Q13(b)(iii) and 2026 HL Q5(f), both inside
  protein-synthesis questions. The only 9-mark part, 2015 HL Q10(b)(i), pays pairing facts, not sequences. So it
  has no §12 ending of its own. It belongs inside A (as one step) or B (as the first decoding step).
- **"Tell DNA from RNA" on its own** (marks lens). It is A's related outcome, worth about 15 minutes alone (a
  guess). Merged into A.
- **Base-percentage calculations** (bio10-s1 block 3). No bank part 2015 to 2026 asks them (regex over every model,
  re-run by two lenses). They are not in the 1.2.7 wording, and bio17-s1 block 4 repeats them.
- **Watson, Crick and Franklin** (bio10-s1 block 5). Not in the 1.2.7 wording and not examined.
- **Condensation reactions** (bio10-s1 block 1). No bank model contains "condensation". One catch: point MCQ
  bio10-s1.1.0 on condensation has lv 55.0, the second-highest in bio10, so Crunch rates it highly.
- No practical or investigation outcome sits in 1.2.7 or 1.2.9, so nothing was dropped for that reason.

## The three put to the user

### A. DNA and RNA structure (bio10-s1, 1.2.7)

- **Skill.** Read, label and describe a drawn piece of DNA. Name the three parts of a nucleotide (phosphate,
  deoxyribose or ribose, base). Tell the covalent sugar-phosphate backbone from the hydrogen-bonded base pairs.
  Name a missing base from its partner (A-T, C-G). Then say how RNA differs: one strand, ribose, uracil. One model,
  the notes' circle-pentagon-rectangle ladder (bio10-s1 block 0, block 1), used all the way through.
- **Covers.** bio10-s1 blocks 0 "Nucleic acids and nucleotides", 1 "Joining nucleotides into a strand",
  2 "DNA: the double helix and base pairing", 6 "RNA", 7 "DNA and RNA compared". Block 4 "What DNA does and where
  it is found" as one line (location is asked often). Related outcome, so students can tell them apart: RNA against
  DNA, and the three RNA types with block 6's one-line jobs.
- **Leaves out.** Block 3 percentages, block 5 history, condensation (see "Dropped"). bio10-s2 (its own outcome).
  bio10-s3 (HL only, its own outcome).
- **Exam evidence.**
  - HL: 30 bank parts tagged bio10-s1, 109 bank marks, in 10 of 12 years (all but 2016 and 2021). By the 2023
    scheme (20, not the bank's 14) that is 115. Some of these are location or sequence items. Counting only
    structure, comparison and location items, they appear on 9 of 12 HL papers (2026's are sequence items). At
    least 97 HL marks were checked against scheme images.
  - Two whole 20-mark HL short questions are on this skill: 2020 HL Q4 and 2023 HL Q4.
  - OL: 23 bank parts, 62 bank marks, on 8 of the 11 OL papers in the bank (2015, 2016, 2018, 2020, 2021, 2022,
    2023, 2025).
  - Spec: 1.2.7 "describe the basic structure and function of a DNA and RNA nucleotide" is in normal type. Its
    learn-about names the sugars, phosphate, base, the double helix with A/T and C/G pairs, and RNA with uracil.
    It does not name purines, pyrimidines or hydrogen bonds, though the notes teach both and HL papers ask them.
- **Exam endings** (all offSpec false, scheme images present, checked with ls):
  - **2019 HL Q11(a)(i)-(ii)**, 9 marks. Name the sugar in DNA (3), then two structural differences other than the
    sugar (3+3). All on the skill and wholly inside the 1.2.7 wording. Text only: quote it, because the crop
    `higher-q11-1.webp` also shows (b) and (c). It tests the DNA/RNA end of the skill, not the ladder. Scheme:
    `exam-images/biology/2019/higher-q11-ms-1.webp`.
  - **2020 HL Q4(b)-(f)**, 15 marks. Identify G, J (nucleotide), K (base pair), L (hydrogen bonding), and one
    DNA/RNA difference other than strands. Five questions at 3 marks fits one box (§11). Scheme 6(3)+2, paid by
    number correct, so 5 correct = 15. It needs the diagram, and `higher-q4-1.webp` shows all seven parts and
    their boxes, so §12 needs a new diagram-only crop (the diagram sits above (a), so one is possible). (e) is
    beyond the 1.2.7 wording. Scheme: `exam-images/biology/2020/higher-q4-ms-1.webp`.
  - **2025 HL Q12(c)(i)-(iii)**, 12 marks. DNA stands for (3), purines and pyrimidines (3+3), one DNA/RNA
    difference (3). Half the marks are purines, beyond the spec wording. No clean crop: quote it ((c)(ii) names
    the four bases). Scheme: `exam-images/biology/2025/higher-q12-ms-2.webp`.
  - **2015 HL Q10(b)(i)**, 9 marks, "write notes on complementary base pairs, three points". Better as guided
    practice: "write notes" is not among the 2027 types listed in `biology-exam-info.js`. Scheme:
    `exam-images/biology/2015/higher-q10-ms-1.webp`.
  - Avoid as the exam: 2022 HL Q13(a) (draw and label a nucleotide, 6 of 9 marks for the drawing, which an answer
    box can't hold) and 2023 HL Q4 (bank marks wrong; (a)-(b) are drawn on the diagram). 2023 HL Q4's diagram
    could be the worked example.
  - OL option, if OL gets lessons (§18): 2021 OL Q12(b)(i), (iii), (v), (vi), 12 marks
    (`exam-images/biology/2021/ordinary-q12-ms-1.webp`), or 2025 OL Q12(c)(ii)-(iii), 9 marks
    (`exam-images/biology/2025/ordinary-q12-ms-2.webp`).
- **Opening check** (prerequisites only, none from bio10):
  1. A big molecule is a chain of small repeated units, as a protein is a chain of amino acids (bio8-s1 block 1;
     bio8-s2 block 7). Don't ask about bio8-s2 block 9 (nucleic acids): it previews this lesson.
  2. What and where the nucleus, mitochondria, chloroplasts and ribosomes are (bio7-s3).
  3. Chromosomes are threads of DNA in the nucleus (bio7-s3 block 5).
- **Main misconceptions.**
  - A nucleotide is the same as a base, so a student boxes only the base (bio10-s1 block 0 tip). Asked directly
    in 2020 HL Q4(c); the 2023 HL Q4(b) scheme needs phosphate, deoxyribose and base.
  - The backbone is held by hydrogen bonds (bio10-s1 block 1 tip; point MCQ bio10-s1.1.1).
  - A pairs with G, or C with T (bio10-s1 block 2 tip; point MCQ bio10-s1.2.1).
  - Two purines can pair (point MCQ bio10-s1.2.2). Purines and pyrimidines swapped (bio10-s1.0.5).
  - A-T has three hydrogen bonds and C-G two (point MCQ bio10-s1.2.3). No 2015 to 2026 part asks the count.
  - The base attaches to the phosphate, or the sugar has six carbons (point MCQ bio10-s1.0.2).
  - DNA and RNA are proteins, or are built from amino acids (bio10-s1 block 0 tip; point MCQ bio10-s1.0.0).
  - RNA has thymine, or DNA has uracil (bio10-s1 block 6 tip; point MCQs bio10-s1.0.4, bio10-s1.6.1).
  - RNA is double-stranded or longer than DNA (point MCQ bio10-s1.6.0).
  - DNA is only in the nucleus (2024 HL Q5(d), a false statement), or ribosomes contain DNA (bio10-s1 block 4
    tip; point MCQ bio10-s1.4.2).
  - Giving the excluded difference when a question says "other than the sugar" or "other than the number of
    strands" (2019 HL Q11(a)(ii); 2020 HL Q4(f)).
  - Point-MCQ sources: `biology-point-mcqs.js` and `drafts/point-mcqs/biology/out/006.json`, `007.json`.
- **Level consequence.** 1.2.7 is normal type, so one lesson can serve OL and HL. HL-only in practice: purines and
  pyrimidines (4 HL parts, 0 OL: 2017 Q12(c)(i), 2023 Q4(e), 2024 Q5(f), 2025 Q12(c)(ii)) and hydrogen bonding
  (named only on HL: 2015 Q10(b)(i), 2020 Q4(e), 2023 Q4(d), 2024 Q5(e)). Neither is in the 1.2.7 wording. Keep
  them as one labelled step, or mark them HL.
- **Where it stops before bio17.** At bio10-s1 block 2: each hydrogen bond is weak, so the strands can be
  separated. No unzipping, template strands or semi-conservative copying (bio17-s1, HL only, spec 2.3.4; 2021 OL
  Q12(b)(iv) is on that side). Name mRNA, tRNA and rRNA with block 6's one-line jobs (points 4-5; the notes say
  "named here, with no more detail"). 2019 HL Q11(b)(iii), naming the three RNAs (9), sits on the bio10 side,
  though the bank co-tags it bio17-s2. How they act in translation is bio17-s2: 2019 HL Q11(b)(iv), 2017 HL
  Q12(c)(ii), 2022 HL Q13(b)(vi).
- **For.** By far the most marks in the chapter, at both levels. Two clean HL endings. On the 2027 spec for OL and
  HL. One visual model that builds step by step (§13): a moving build shows which bonds are covalent and which
  hydrogen, why A-G doesn't fit, and where one nucleotide ends. Every later genetics lesson needs it.
- **Against.** It is mostly naming and labelling, so it risks the "just asking questions" lesson the user
  rejected. Teaching must dominate, and there is no reasoning chain as rich as osmosis's. Two heavily examined
  facts (purines, hydrogen bonds) are beyond the spec wording. The picture ending needs a custom crop. Crunch's
  two highest-lv bio10 points (bio10-s1.6.5 on tRNA/rRNA jobs at 55.2, bio10-s1.1.0 on condensation at 55.0) sit
  on content this lesson trims or keeps to a line. Drawing a nucleotide is a real exam item and "Draw or model a
  diagram" is a 2027 type (`biology-exam-info.js` line 250), but the answer box can't take a drawing.

### B. The genetic code (bio10-s3, 1.2.9 second clause, HL only)

- **Skill.** Explain why the code is a triplet (4, 16 and 64 combinations against about 20 amino acids). Tell
  codon, triplet and anticodon apart and say where each is found. Know AUG and the stop codons. Then decode: from a
  DNA strand write the mRNA (T becomes U), split it into codons from AUG, read each amino acid from a given codon
  table, stop at a stop codon, and give the anticodons.
- **Covers.** bio10-s3 blocks 0 "What the genetic code is", 1 "Features of the code", 2 "Anticodons on tRNA",
  3 "Decoding a sequence" (worked example TAC GGA TTT ACT; counting, 100 amino acids need 303 bases). Degenerate,
  specific and universal become one tell-apart step. Related outcome: D's pairing as decoding step 1.
- **Leaves out.** Frameshift (block 1) and other mutation effects, beyond one line (bio17-s3). The mitochondrial
  UGA exception, beyond one line. tRNA structure and ribosome events (bio17-s2). bio10-s1 structure beyond the
  pairing rules (a prerequisite).
- **Exam evidence.** Thin. HL: 3 bank parts tagged bio10-s3, 15 marks, in 2 years (2015 Q10(b)(ii) 9; 2026 Q5(e)
  3, (f) 3). Plus 2022 HL Q13(b)(iii) (3, tagged bio17-s2 and bio10-s1). No bank part 2015 to 2026 uses a codon
  table, asks for amino acids from a sequence, or asks about a degenerate or universal code. The 2027 HL Sample 1
  Q6(d) is described as "DNA to mRNA, amino acids, number of DNA fragments" (`biology-exam-info.js` line 236).
  Only that line is in the repo: no text, crop or scheme. That Sample 1 is HL is inferred (line 96 describes "the
  Higher Level samples").
- **Exam endings.** **None on the decoding skill exists.** §12's "stop and ask" applies if B is picked.
  - Nearest: **2015 HL Q10(b)(ii)**, 9 marks, "write notes on codons, three points", scheme 3(3). It is codon-fact
    recall, co-tagged bio17-s2, in the "write notes" format. Its scheme pays "on DNA" and "on tRNA", which the
    notes call wrong. Scheme: `exam-images/biology/2015/higher-q10-ms-1.webp`.
  - Merge option: 2015 HL Q10(b)(i) + (b)(ii), base pairs + codons, two questions of 9 marks each (18). On the
    skill only if it is re-phrased as "base pairs and codons" recall.
  - Guided practice only: 2026 HL Q5(e)-(f), 6 marks (quote it: (e) refers to "Part B" and (f) to "the mRNA
    sequence above", and the figure shows translation). 2022 HL Q13(b)(iii), 3 marks. Schemes:
    `exam-images/biology/2026/higher-q5-ms-1.webp`, `exam-images/biology/2022/higher-q13-ms-1.webp`.
- **Opening check** (prerequisites only, as facts, not applied):
  1. Single base pairs: A-T and C-G, and RNA has U where DNA has T (bio10-s1 blocks 2, 6). Ask single pairs, not a
     whole strand: writing the mRNA is this lesson's first step.
  2. A protein is a chain of about 20 kinds of amino acid in a set order (bio8-s2 block 7).
  3. mRNA carries a copy of a gene to a ribosome, and tRNA brings amino acids (bio10-s1 block 6 points 4-5).
  These rely on bio10-s1, so A would need to come first.
- **Main misconceptions.**
  - A codon is on DNA, or on tRNA (bio10-s3 block 0 tip; point MCQ bio10-s3.0.1). Caveat: the 2015 HL and 2021 OL
    Q12(b)(vii) schemes credit "on DNA", so it doesn't lose marks. Log as a content conflict.
  - The matching DNA bases are called an anticodon (point MCQ bio10-s3.0.1).
  - The anticodon is complementary to the DNA triplet, or is on rRNA (point MCQ bio10-s3.2.0).
  - Writing T in a codon or anticodon (bio10-s3 block 2 and block 3 tips; the "mRNA has U instead of T" trap,
    `biology-exam-info.js` line 246, listed for the whole Calculate type).
  - A codon codes for a whole protein (bio10-s3 block 0 tip).
  - A stop codon gets an anticodon or an amino acid (bio10-s3 block 2; block 3 tip).
  - Degenerate taken to mean one codon gives several amino acids, the reverse of the truth (bio10-s3 block 1).
    From the notes' own contrast, not an MCQ.
  - Only two bio10-s3 point MCQs exist, so most of these rest on the notes' tips.
- **Level consequence.** HL only. In 1.2.9, "outline the concept of the genetic code" and its only learn-about line
  ("DNA containing a genetic code ... Reference to codons and anticodons") are bold, and every bio10-s3 block says
  "Higher Level only". OL students get nothing from this lesson. The bank marks the OL codon parts (2021 OL
  Q12(b)(vii), 2023 OL Q6(c) and (e)) offSpec false, but they are off the 2027 OL course.
- **Where it stops before bio17.** At codon-anticodon pairing and reading the table. Writing the mRNA is a pairing
  rule, never "transcription": no RNA polymerase, template strand or nucleus. No ribosome binding, peptide bonds or
  release (bio17-s2 blocks 4-5), no clover-leaf tRNA (block 3), no folding (block 6). The hard part: the decoding
  method and a worked example are repeated almost step for step in bio17-s2 blocks 8-9, and the 2027 spec's
  "model" verbs for this sit in 2.3.4-2.3.5 (bold), not 1.2.9 ("outline"). **The user must decide which lesson
  owns decoding.**
- **For.** It is what the user's words name ("the genetic code"). Decoding is a real procedure with a clean fade
  (worked on the notes' example, half-done on 2022 HL Q13(b)(iii), solo on a new strand). It animates well: a
  three-base window slides along and amino-acid beads grow. The 2027 Sample 1 description points to a decoding
  item. The novice errors are specific and documented.
- **Against.** No past part tests decoding, so there is no qualifying exam ending. 15 tagged HL marks in two
  years, all on codon recall. HL only. It overlaps bio17-s2 blocks 8-9 and drifts easily into transcription and
  translation. The nearest ending's scheme contradicts the notes on where codons are.

### C. Gene to protein to trait (bio10-s2, 1.2.9 first clause)

- **Skill.** Explain how a gene controls a trait as a chain: base sequence sets the amino-acid sequence, which sets
  the folded shape, which sets the function, which gives the trait. Work one example right through (albinism: the
  tyrosinase gene, the enzyme, melanin, pale skin) and one transfer example (cystic fibrosis or pea seed shape).
  Then say how a different allele, or a non-working gene, gives a different trait.
- **Covers.** bio10-s2 blocks 0 "Definitions: gene, protein and trait", 1 "From gene to protein", 2 "From protein
  to trait", 3 "Worked examples", 4 "The chain is a simplification" (as one caveat step). Lead-in: bio10-s1 block 4
  (DNA's base order is the cell's instructions). Gene expression as one line.
- **Leaves out.** bio10-s1 structure and bio10-s3 code. How mRNA is made and read (bio17-s2). How the allele change
  arises: the sickle-cell and CF mutations (bio17-s3). Crosses (bio11).
- **Exam evidence.** The thinnest. HL: 4 bank parts tagged bio10-s2, 17 bank marks (2017 Q12(c)(iii) 6, 2020 Q3(c)
  3, 2024 Q15(b)(i) 6, 2026 Q5(g) 2). OL: 6 parts, 12 marks. All are definitions, folding or one-liners. None asks
  for the whole chain. 2017 HL Q12(c) is pooled 3(4)+2(3)+3(2) over 8 points, so (c)(iii) "folding" is one point
  worth 2 to 4, not the bank's 6. Spec: "relate genes, proteins and traits in organisms" is normal type, and the
  glossary defines Relate as "associate, giving reasons". Crunch has one bio10-s2 point MCQ (bio10-s2.0.0, lv 21.3,
  the lowest in bio10).
- **Exam endings.** **None on the skill exists.** §12's "stop and ask" applies if C is picked.
  - Nearest: 2025 HL Q12(b)(i), gene and allele, 6 marks (3+3). Only the gene half is on the skill; it is tagged
    bio11, and the crop is all of Q12 with fruit-fly photos, so quote it. Scheme:
    `exam-images/biology/2025/higher-q12-ms-1.webp`.
  - 2026 HL Q5(g), folding, 2 marks. Too small. Scheme: `exam-images/biology/2026/higher-q5-ms-1.webp`.
- **Opening check** (prerequisites only, from earlier chapters):
  1. A protein is a chain of amino acids folded into a particular shape (bio8-s2 blocks 7-8). Don't ask "shape sets
     function": it is a link in this lesson's chain.
  2. Chromosomes are threads of DNA in the nucleus, and proteins are made at ribosomes (bio7-s3).
  Don't use the enzyme active site: enzymes are bio13, a later chapter.
- **Main misconceptions.**
  - A gene is a protein, or is the trait (bio10-s2 block 0 tip).
  - A gene is a section of RNA, a whole chromosome or one nucleotide (point MCQ bio10-s2.0.0).
  - In albinism the gene codes for the pigment, not the enzyme; melanin is not a protein (bio10-s2 block 3 and its
    tip).
  - One gene always controls one trait (bio10-s2 block 4 tip).
  - DNA codes for carbohydrates, lipids or ATP (point MCQ bio10-s1.4.0).
- **Level consequence.** OL and HL: the "relate" clause is normal type, and the notes don't mark bio10-s2 HL only.
  But 1.2.9's only learn-about line is bold, so the spec gives no OL depth for this outcome. The depth is a
  judgment call.
- **Where it stops before bio17.** "mRNA carries the code to a ribosome where amino acids are joined" is one arrow
  (bio10-s2 block 1). Folding is a link in the chain, already taught in bio8-s2 block 8, not its mechanism (bio17-s2
  block 6). For sickle-cell and CF say only "a changed gene gives a changed or non-working protein"; the base
  changes are bio17-s3.
- **For.** The only "relate" (reasons) outcome in the chapter. Open to both levels. A chain diagram animates well,
  it transfers to new examples, and it sets up bio11, bio13 and bio17. It may grow on new papers, since the old
  course barely asked it.
- **Against.** No qualifying exam ending. The past items are 2 to 6 mark definitions, mostly tagged bio11 or bio17.
  It overlaps bio11 (alleles) and bio17 (mutations). The 2027 "why folding matters" item (Sample 2 Q1(b) and (e),
  `biology-exam-info.js` line ~164) can't be tied to it; it may be about prions.

## Recommendation

**A, DNA and RNA structure.** It is the only candidate with a real, on-spec ending of 12 marks or less
that is entirely on the skill, which §12 requires. It holds most of the chapter's marks at both levels, it is on the
2027 spec for OL and HL, and B and every later genetics lesson rest on it.

- Ending: **2019 HL Q11(a)(i)-(ii), 9 marks**, as the safe default (text only, fully inside the 1.2.7 wording).
  Or **2020 HL Q4(b)-(f), 15 marks**, the picture ending in the 2027 "identify" style, if the user agrees to a new
  diagram-only crop and to (e) on hydrogen bonding.
- The user's words name "the genetic code", which is B. B can't be built as a 30+ minute lesson under §12 without a
  user decision: no past part tests decoding, it is HL only, and bio17-s2 blocks 8-9 already teach the same method.
  If the user wants B, the choices are: end on 2015 HL Q10(b)(ii) codon recall (9, scheme conflicts with the
  notes), merge with base pairs for the 18-mark 2015 Q10(b) ending, or wait for 2027 sample papers.
- To make A teach rather than quiz: the notes' ladder model built up in steps, with D's partner-base step inside
  it.

## Bank and content errors found (to fix at source after sign-off)

- **Bank stores points as marks:** 2023 HL Q4 sums to 14, scheme 2(5)+5(2) = 20. 2023 OL Q6 sums to 7, scheme
  8+7+5(1) = 20. 2015 HL Q1 sums to 6, scheme 10+7+3(1) = 20. 2015 OL Q9(b) stored as 1s against 8(3). 2016 OL Q10
  sums to 20 against a scheme of 7+2(1), 9(3), 8(3) = 60.
- **Split not on the scheme** (totals right): 2017 HL Q12(c) stored 6/12/6 against a pooled 3(4)+2(3)+3(2).
  2018 OL Q11(a) stored 3/3/3 against 7+2(1).
- **offSpec doesn't record level:** OL codon parts (2021 OL Q12(b)(vii), 2023 OL Q6(c), (e)) read as on-spec,
  though the code is HL only in 2027.
- **Schemes against the notes on codons:** 2015 HL Q10(b)(ii) pays "on DNA" and "on tRNA"; 2021 OL Q12(b)(vii)
  pays "three bases in DNA (or RNA)". The notes (bio10-s3 block 0 tip) and point MCQ bio10-s3.0.1 say codons are on
  mRNA.
- **Scheme typo:** 2026 HL Q5(e)'s scheme prints the example as "GUC" where the paper says "CUG".

## Brief problems found (LESSONS.md §1-§4, §12)

- **§12's "stop and ask" names only essay subjects.** It doesn't say what to do when a Biology skill simply has no
  on-skill part (B and C here). It should say the same rule applies.
- **No rule for content that is examined but not in the spec wording.** Purines, pyrimidines and hydrogen bonds are
  asked on HL papers and taught in the notes, but not named in 1.2.7. Keep, mark HL, or drop?
- **"Formats gone from 2027" can't be judged.** The 2027 sample papers are only described in `biology-exam-info.js`.
  "Write notes" and true/false aren't in its list, but it doesn't say they are gone.
- **"Marks checked against the bank" is unclear for pooled and count-correct schemes.** Several schemes pay a
  number of points across parts, so a per-part mark isn't fixed (2017 HL Q12(c), 2018 HL Q13(a)).
- **"Marks per question 12" was read as "per part".** One lens first ruled out 2020 HL Q4 as "over 12 marks". §11
  and §12 should say the limit is per answer box.
- **Drawing items.** "Draw a labelled diagram" is a live 2027 type, but an answer box can't take a drawing. §12
  doesn't say whether such parts are ruled out.
- **Custom crops.** §12 asks for a crop "to this part only" but doesn't say who makes it, how, or where it lives.
- **No numbering convention.** §4 cites "bio25-s2 block 2" but doesn't say if blocks and points count from 0 or 1.
  The lenses split, and several cites were off by one.
- **§1 "related outcomes" is vague for a chapter with three subsections.** Does a bio10-s1 lesson have to touch
  bio10-s2 and bio10-s3 so students can tell them apart, or only its own subsection's neighbours?
- **§2's file naming doesn't scale.** "Re-run for the subject's next lesson, keeping the old file as -v1": osmosis's
  file is already `-v1`, so lesson 3's re-run has no clear name. Per-lesson names (`<id>-candidates.md`) would fix
  it.
- **§4 lists the Chief Examiner's Report as a source, but no Biology report is in the repo.** The "chief examiner"
  hits in `exam-papers/biology/text.json` are marking-scheme boilerplate.
- **§12 "use Higher Level parts" sits against an OL+HL skill.** For A, the OL endings exist and are clean; the brief
  doesn't say whether to list them.
- **Cross-chapter duplication.** bio10-s3 block 3 and bio17-s2 blocks 8-9 teach the same method. The brief has no
  rule for which lesson owns content that two chapters' notes both hold.
