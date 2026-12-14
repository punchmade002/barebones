# Maths, Statistics 2, stage 2: outline (Averages from tables, and working backwards), version 1 (split)

The four review rounds (stages 2, 2b, 2c and 2d, all 2026-12-14) that every copied step below went through are logged at
the end of `drafts/lessons/maths/maths-statistics-1-outline-v3-unsplit.md`, the unsplit lesson this file and
`maths-statistics-1-outline.md` were cut from. They are not copied here; "stage 2", "2b", "2c" and "2d" and ids like L2,
T6, K1 or W5 below refer to those logs.

Lesson id `maths-statistics-2`, "Statistics 2: Averages from tables, and working backwards", chapter maths22 Statistics,
lesson 2 of 7 in `drafts/lessons/maths/series.json` (`node scripts/check_lesson_series.cjs maths`, run 2026-12-14:
"Statistics 2: Averages from tables, and working backwards [OL] 1 skills (continues stat-averages), tagged parts HL 8 / OL
29" and "ok: 22 lessons, 58 skills, each taught once, every need taught first").

Status: DRAFT for the user to agree. **You decided on 2026-12-14 to split the unsplit lesson** (about 45 minutes, a
guess; its open decision 1) into two lessons. This is the second: averages from frequency tables, grouped data, and
working backwards from a given median or from a mean with two unknowns. Statistics 1 (`maths-statistics-1-outline.md`)
has the types of data, the averages of a list and the mean-to-total move. **The split partitions; it does not rewrite.**
At the split, every step copied from the unsplit outline was copied word for word (id, taps, task, model answer, note, source line,
visual). **Ids keep their unsplit letters (C, D, E), so the four logs stay valid**; there is no Teach A or B here. The new
text (`intro`, the three opening checks, the hook `A0`, `half`, `before` tap 2, `close`, and the marked round's changes)
and every changed line are listed in "Split log" at the end; what the split review (2026-12-14) changed, including a
new step `E2b`, is in "Review log (split)" after it. **The split text has had one review (teacher, novice and
a script check); that review changed copied steps `C1`, `C4`, `D1`, `E2`, `E3`, `round-1` and `before`, as "Review log
(split)" lists. Its own fixes (`E2b`, the hook's benchmark, the runners question, `before` taps 2 and 6, C4's odd-count
line, D1's new group) have only had a skeptic check.**
Outline level: Bear's exact taps come in stage 3, but every question below is written out in full, to LESSONS.md §7 "Ask
directly", with its model answer written first.

**Read this first: the lesson is about 26.5 minutes** (a guess at §6's rates), inside §3's aim of 25-30. Teaching is
about 16.5 of them (62%). (It was 25.5 until the split review added `E2b`.) It ends on the unsplit lesson's Higher Level exam, 2022 HL Q8(c), with its note word for word.

**How things are cited.**
- Skills by their `skills.json` id. Skill packs as `maths-skills/<id>.js` ("pack") and `.more.js` ("pack more"); learn
  whiteboards as `pipeline/requirements/maths/learn/out/B76.json` (averages) and `B77.json` (grouped mean) ("learn
  tip"). Learn tips quote scheme lines with the part they come from; every scheme line used below was re-read on its
  image, and one tip cites the wrong part (see "Content errors").
- Past papers as "YYYY HL Qn(x)" or "YYYY OL Qn(x)", Paper 2 unless marked "P1". "(read)" means the image was opened
  for this version or version 1.
- Scales as the scheme writes them: "10C (0, 4, 6, 10)" means the part is marked in levels (none, low partial, high
  partial, full), not by adding mark points.
- The syllabus as `pipeline/resources/maths/spec-syllabus.pdf` ("syllabus 1.4", "syllabus 1.6"; byte-for-byte the same
  file as `relevant-resources/syllabi/maths.pdf`, `cmp` 2026-12-14). Each strand has a **Foundation level** table and an
  **Ordinary level and Higher level** table, and "The Foundation level learning outcomes are distinct from the Ordinary
  level and Higher level outcomes and are listed separately" (pdftotext). A line from the Foundation table is cited as
  "syllabus 1.6, Foundation level table" and is not used as OL/HL evidence.
- The Formulae and Tables booklet as `pipeline/resources/physics/formulae-and-tables.pdf` (the full SEC bilingual
  booklet, described in `pipeline/resources/physics/formulae-and-tables-physics.md`), by its printed page number:
  "booklet p. 33" is PDF page 35 and "booklet p. 34" is PDF page 36. pdftotext returns no formulas for these pages, so
  both were read as page images (`pdftoppm`, 2026-12-14). On these pages the PDF page is printed + 2, not the + 3 the
  physics file gives for its pages.
- **Every minute in this file is a guess**, at LESSONS.md §6's rates (0.5 a `next` or `choice` step, 1 a `type` step, 2
  a `questions` box, 0.5 an exam mark, 4 for two fixes). A real past part used as a step is counted at 0.5 a mark, like
  the exam (open decision 8). Nothing has been timed. Cost figures are guesses too.
- Every sum, count, median and mode in a model answer, and every numeric trap value in the notes, was checked by script
  (2026-12-14, for the unsplit versions). The split's new numbers (the three checks: 2, 3, 7, 12 has mean 6 and median
  5; 12, 4, 15, 7, 9 has median 9; a mean of 9 over 4 numbers is a total of 36; the hook's 14 goals in 10 matches; the
  close's 22 goals in 10 matches, mean 2.2, median 2.5, mode 3) were checked the same way, and so were the split
  review's (the hook table's mean 1.4, median 1.5 and mode 2; the runners' running total 5, 17, 26, 30 and estimated
  mean 29; `round-1` question 4's median 1 and mode 0 over 15; E2b's least p, 36).

## Decisions carried over
1. **The series rule** (user, 2026-12-14; LESSONS.md §1, §3): a chapter is a numbered series, basic first, each lesson a
   few topics, then a chapter test. This is lesson 2 of Statistics. It builds on Statistics 1 (the mean, median and mode
   of a list, the range, and the mean-to-total move); nothing else is assumed beyond arithmetic, rounding and a
   one-step equation.
2. **The split** (user, 2026-12-14): the unsplit lesson's Teach C, D, E2, E3, `round-2` and exam are here; Teach A, B,
   `round-1`, E1 and its `close` are Statistics 1. `stat-averages` runs across both lessons (`series.json` lists it under
   this lesson's `continues`; split the skill in `skills.json` at sign-off, "Content errors").
3. **The skills, each with its own steps:** the tables-and-working-back half of `stat-averages` (Teach C for a frequency
   table; `D3` for the group that holds the median; `E2`, `E2b` and `E3` for working back from a median and from two unknowns),
   and `stat-grouped-mean` (`D1`, `D2`). Each skill has core steps; none is optional here.
4. Teaching is at least half (memory note feedback-teaching-first; user on osmosis v1: "just asking questions won't
   teach anyone anything"). Here about 16.5 of 26.5 minutes (62%). C2, the one real part, is half-done, so the strict
   reading is the same. Without the fix it is 14.5 of 24.5 (59%). Guesses; see "Length".
5. **2 Sonnet markings** (`round-1` and the exam). The unsplit lesson had 3, as osmosis, the Biology lessons and
   Probability 1 do; 3 against 5 is still open (§18). Open decision 4.
6. **One model of the mean all the way through, in both Statistics 1 and 2: the total, shared out equally** (pack
   `stat-averages` "what": "the mean shares the total out equally"). Every mean, from a list in Statistics 1 and from a
   frequency table or grouped data here, and working backwards, is "total ÷ how many". A frequency table is the same
   list written short: f copies of x, so the total is the total of f × x and "how many" is the total of f. **One model
   of the median: the ordered row, with the middle marked.** One sentence says it, word for word wherever it is said
   (Statistics 1's B6 and `stat1-V8`, and `before` in both lessons): "The median is the middle of the ordered list: as
   many values come before it as after it." ("As many values below it as above it" is false when values repeat: in C4's
   table 9 values are below the median and 6 above.) Never a second model of either.
7. The fade (art. 9), each stage on a different case:
   - frequency-table mean: C1 worked, C2 a real part half-done, `round-1` alone;
   - frequency-table mode and median: C3 choice (mode), C4 worked then half-done (median), `round-1` alone;
   - grouped mean: D2 worked then half-done, `round-1` alone;
   - the group that holds the median: D3 worked then half-done, `round-1` alone (question 3, split review);
   - what a median forces: E2 worked then half-done (an odd count), with one worked tap on an even count; E2b
     half-done with two unknowns on one side (split review);
   - two unknowns sharing a total: E3 worked then half-done (the student writes the equation);
   - then the exam, which joins E2 and E3. No step uses the exam's case (§5, §17.2).
8. Higher Level for the exam (§12). One Ordinary Level part is used as a teaching step (C2), because no unwalked Higher
   Level part teaches that step on its own (open decision 9).
9. **Plain-text maths only:** the lesson player has no KaTeX (`bear-chat.js`, 0 hits for "katex", checked). Fractions
   as "39 ÷ 6" or "134/19", products as "3 × 45", the sum sign spelled out ("the total of f × x"). C1 names the
   scheme's first line, "μ = Σfx ÷ Σf", once as a translation (§7): μ is the mean, Σ means "the total of". It is also
   the booklet's own line: booklet p. 33 prints "μ = Σfx/Σf, from frequency table" (and "μ = Σx/n, from list of n
   numbers"). It is printed on `stat1-V9` f1, never asked for and never typed; the picture also prints the list line,
   μ = Σx ÷ n, smaller, so `before` tap 5's "from list of n numbers" has been seen (stage 2d). Every table is a drawn picture, never
   text in a tap.
10. Copybook: typed steps say "work it in your copybook, then type"; prompts ask for the key numbers (a total, a count)
   and the answer, never the whole working. Bear can't see the copybook or the calculator. **This outline puts the
   worked example first (art. 9). The older maths skill lessons put a copybook attempt first** (memory note
   maths-skill-teaching). That difference is open decision 12; coloured terms are open decision 13.
11. No step here is `optional`, so `intro` has no "I'm short on time" button (§8). The unsplit lesson's one optional
    step, `A5`, is in Statistics 1.
12. No coursework guard: no investigation outcome is in these skills.
13. Calculators: allowed, and needed once (C2, 134 ÷ 19). The lesson teaches the written method and does not teach the
    calculator's statistics mode (open decision 6). **The Formulae and Tables booklet** is in the repo and prints both
    mean formulas on p. 33, under "Statistics and probability": "μ = Σx/n, from list of n numbers" and "μ = Σfx/Σf,
    from frequency table" (read on the page image). The app's own advice is to "learn where each formula sits" in it
    (`maths-exam-info.js` line 117). By open decision 7's default, C1, `stat1-V9` f1 and `before` tap 5 now point the
    student to that page; `before` tap 5 names both mean lines by the booklet's labels ("from list of n numbers", "from
    frequency table"), since the exam part is a list mean (stage 2d). The user can decline, and the three lines come
    out.
14. Every typed note accepts "x", "*" and "/" for the signs (students type on a phone), and asks for totals and counts
    in words ("the total", "how many").

## What this version settles, and why
- **Order C, D, E** follows `skills.json`: `stat-grouped-mean` needs `stat-averages`. A list (Statistics 1) comes before a
  frequency table (C), since a table is a list written short. Grouped data (D) needs C's method. Working backwards from
  a median and from two unknowns (E2, E2b, E3) comes last, right before the exam that needs them.
- **The half break comes after Teach D and `round-1`**: Part 1 is the averages from tables and grouped data (about 17
  minutes); Part 2 is working backwards, then the exam (about 9.5). That is the topics' seam, not the clock's; Part 2 is
  the shorter.
- **The ending is 2022 HL Q8(c), 10 marks** (see "The exam"), the unsplit lesson's. It tests `stat-averages` only: a
  given mean and a given median with two unknown scores. **It cannot test the tables or the grouped mean.** Every
  `stat-grouped-mean` part (2015 OL Q9(b)(i), 2021 OL Q7(a)(iv), 2025 HL Q4(c)) is walked in the pack and `L20.json`.
  Teach C and D are checked by their own steps and `round-1` (open decision 2).
- **The mean of counted data need not be a whole number, and is not rounded unless asked.** Statistics 1's hook and B1 teach it;
  the 2023 OL Q4(b) scheme pays 7.05 points per game and takes a mark for wrong rounding ("Full Credit (-1): Incorrect
  rounding", read).
- **Whether a right answer with no working earns full marks varies by part.** Many schemes here say it does: 2023 OL
  Q4(b), 2015 OL Q9(b)(i), 2021 OL Q7(a)(iv), 2022 OL Q3(a)(iii) and 2024 HL Q1(a), the last two find-a-value parts (all
  read). 2024 OL Q1(b) has no such line, and 2025 HL Q4(c) puts "Correct answer with no supporting work" under Low
  Partial Credit, 3 of 10 (read). The fully substituted formula earns high partial credit when the arithmetic slips (2023
  OL Q4(b), 2024 OL Q1(b), read). The habit taught: write "total ÷ how many" with every number in, then work it out,
  every time.
- **Groups on a boundary:** three grouped-data papers print what a group means: 2021 OL Q7(a) ("25 − 35 means 25 years
  and over but less than 35 years"), 2023 OL Q9(a) ("30 − 60 means '30 minutes or more, but less than 60 minutes'") and
  2025 HL Q4(c) ("at least 24, and less than 30"); 2015 OL Q9(b) prints none (all read). Every grouped table in the lesson
  is written "40-50" and D1 says once what that means.
- **From grouped data, the median is given as its group** (new step `D3`). 2021 OL Q7(a)(iii) asks for "the age group
  which contains the median age" (5B (0, 2, 5)), and 2023 OL Q9(a)(ii) pays full credit for "any value of median in the
  range 60 ≤ median < 90", High Partial for "[60–90] interval indicated" and nothing for "Mean = 83·7" (5C (0, 3, 4, 5))
  (both read; both tagged `stat-averages`; 2023's part is walked in no pack, lesson or learn file). The modal class
  (`maths-content.js`) is left out: no bank part asks it (0 hits for "modal" in `maths-exam-questions.js`).

## What changed from the unsplit version 3, and why
- **The split itself** (your decision, 2026-12-14). Steps kept here word for word: `C2`, `C3`, `D2`, `D3`, the
  Part 2 fix reserve (renamed), and the exam with its note. Kept with the changes listed in "Split log" and "Review log
  (split)": `C1` (an open-decision number), `E2` (its source line), `E3` (its source line; its prompt in the split
  review), `C4` (an odd-count line) and `D1` (its group), both from the split review, the unsplit `round-2` (now
  `round-1`: question 5 dropped; question 3 replaced and two traps added in the split review), and `before` (taps 3, 4
  and 5 word for word; tap 1 cut by a sentence, tap 2 new, tap 6 new). Every step's destination is in "Split log".
- **New**: `intro`, three opening checks that test Statistics 1's mean, median and mean-to-total move (prerequisites
  only, §5), a hook `A0` asked directly, `half`, `before` tap 2 and `close`. Unreviewed.
- **The marked round** (the unsplit `round-2`, renamed `round-1` by §5's numbering): question 5, on types of data
  (Statistics 1 only), is dropped. Question 3, a mean back to a total, stayed at first; the split review replaced it
  with a D3 question (the group that holds the median of 30 runners), because D3 had no solo check; it also
  re-tested `check-3`'s move, with the same numbers as Statistics 1's unbuilt 15-minute half-done.
- **Lines the split made false**: E2's and E3's source lines (they named B2 and E1, now in Statistics 1), and lines in
  "The exam" that named E1, Teach A, `round-2` and the old tagged-part counts.
- **Cross-references renumbered**: Statistics 2-6 of the old plan are now Statistics 3-7 (Collecting data 3, Charts 4,
  Measuring spread 5, Comparing 6, Scatter 7).
- **Open decisions divided** between the two lessons and renumbered; the length decision is recorded as decided.

## Length: the honest count
At §6's rates, with real parts at 0.5 a mark. All guesses. Built by script, one row per step.

| Part | Steps | Minutes | Kind |
|---|---|---|---|
| `intro` | 1 next | 0.5 | teaching |
| Opening check | `check-1` to `check-3`, 3 choices | 1.5 | check |
| Hook | `A0`, typed | 1 | teaching |
| **Teach C: frequency tables** | `C1` next (0.5); `C2` 2023 OL Q4(b) half-done, 10 marks (5); `C3` choice (0.5); `C4` typed (1) | 7 | teaching |
| **Teach D: grouped data** | `D1` choice (0.5); `D2`, `D3` typed (2) | 2.5 | teaching |
| `round-1` | 1 box, 4 questions | 2 | practice (marked) |
| Fix reserve, Part 1 | one fix, after `round-1` | 2 | teaching |
| `half` | 1 next | 0.5 |  |
| **Teach E: working backwards** | `E2`, `E2b`, `E3` typed | 3 | teaching |
| `before` | 1 next | 0.5 | teaching |
| `exam` | 2022 HL Q8(c), 10 marks | 5 | exam |
| `close` | typed | 1 |  |
| **Total** | | **26.5** | **teaching 16.5, testing 8.5 (check 1.5, practice 2, exam 5), half and close 1.5** |

- **Readings of the teaching share** (all guesses):
  - §6 as written (teaching steps with their checks, worked and half-done steps, `before`, the fix reserve):
    **16.5 of 26.5 (62%)**.
  - Strict and strictest: no step here is a real part done alone, and none is worked then done alone (C2 is half-done;
    every typed step is half-done), so both readings are the same, **16.5 of 26.5**.
  - Without the fix (the share that is guaranteed): **14.5 of 24.5 (59%)**.
  - With real parts at the 1-minute typed rate (C2 at 1; Probability 1's rule): **12.5 of 22.5 (56%)**.
  - With a second fix, which §6 allows (open decision 10): **18.5 of 28.5 (65%)**. With the optional
    `round-2` of open decision 4 as well: 18.5 of 30.5 (61%).
- Part 1 (to `half`) is 17 minutes; Part 2 is 9.5, the shorter (the topics' seam, not the clock's).
- **Short on time:** no optional steps, so no shorter run.
- **Against §3's aim of 25-30 minutes: inside it.**
- **Where the rates are probably wrong, and which way:**
  - C2 at 0.5 a mark (5 minutes) probably runs high: it is half-done.
  - Copybook working runs low: C2, C4, D2, D3 and `round-1` ask for several multiplications.
  - A 4-question box at 2 minutes is low; the exam's 5 minutes needs ordering 11 numbers, a total and two lines of
    reasoning.
  - One timed play-through would settle it (memory note feedback-label-estimates).
- **Cost:** 2 Sonnet markings (`round-1` and the exam). About $0.07 a play is a guess, not measured.

## Visuals (drawn for this lesson; none exist yet)
Pre-drawn SVG, never generated (art. 4). **The pictures taken over from the unsplit lesson keep their `stat1-` ids**
(`stat1-V9`, `V10`, `V12`, `V13`), so the logs stay valid; the new hook picture is `stat1-V16`, next in the series. All
lessons share one namespace (§13), so the ids clash with nothing; renaming them `stat2-` at build is open decision 17.
New symbols get `stat-` classes in `bear-chat.css` (shared with Statistics 1), with dark-theme colours and the version
bumps of §13: `.stat-val`, `.stat-mid`, `.stat-mean`, `.stat-grp` (a group band on a number line). **Every coloured
thing also carries printed text**, so colour never carries meaning alone. Motion uses `trav` for a table unfolding into a
list and for values sliding to a group's middle; a still label carries the meaning when motion is off. **No picture
prints the answer to its own step's question.**

| Id | Frames | Step | What it teaches |
|---|---|---|---|
| `stat1-V16` | 1 | `A0` | The hook's goals as a table: a top row "goals" (0, 1, 2, 3) and a second row "matches" (2, 3, 4, 1); under it a number line from 0 to 3 goals with 2 marked "2: the most common score", and a `.t.q` "?" for "mean". It does not print the mean (1.4), which C1 and `stat1-V9` f1 show, and it doesn't use the letters x and f, which C1 defines. |
| `stat1-V9` | 3 | `C1` (f1), `C3` (f2), `C4` (f3) | A frequency table is a short list. f1: a top row labelled "x: goals" (0, 1, 2, 3) and a second row labelled "f: matches (the frequency)" (2, 3, 4, 1); under it the long list 0, 0, 1, 1, 1, 2, 2, 2, 2, 3 unfolding (motion), a third row "f × x: 0, 3, 8, 3", the scheme's line "μ = Σfx ÷ Σf", labelled "Formulae and Tables, page 33: from frequency table", with the booklet's line above it, smaller, "μ = Σx ÷ n: from list of n numbers" (open decision 7's default; the one place the lesson shows the list formula), with "total of f × x = 14, total of f = 10, mean = 14 ÷ 10 = 1.4" under it. The 0 column is ringed: "2 matches, still counted". f2: the same table, the tallest frequency ringed "mode = 2 goals (not 4)". f3: the same table with a running-total row 2, 5, 9, 10; the 5th and 6th values marked in the unfolded list, "1 and 2: median 1.5". |
| Exam picture | | `C2` | `lessons/img/stat1-2023-q4b.webp`, a copy of `exam-images/maths/2023/ordinary-p2-q4-2.webp` (980 × 245, read): part (b) only, its table and question, no answers printed. |
| `stat1-V10` | 3 | `D1` (f1), `D2` (f2), `D3` (f3) | Grouped data. f1: a number line with a band 10-20, five dots scattered inside it, "exact values unknown", then all five slide to 15 (motion), "pretend each sits at the middle: (10 + 20) ÷ 2 = 15"; a dot at 20 sits in the next band, "20 goes in 20-30". f2: the D2 worked table (journey times 0-10, 10-20, 20-30; 4, 10, 6 people) with a new row "mid-interval value: 5, 15, 25", then f × x, "320 ÷ 20 = 16 minutes (an estimate)". f3: the same table with a running-total row 4, 14, 20; the 10th and 11th people marked inside 10-20, "the median is in the group 10-20". |
| `stat1-V12` | 1 | `E2`, `E2b` (shown again; split review) | What a median forces: E2's worked row on a number line, 8, 12, 20, 25, 31, 40, the median 20 marked, "2 below, 3 above"; a dashed "?" block with an arrow into the left side, "(7 − 1) ÷ 2 = 3: needs 3 each side". |
| `stat1-V13` | 1 | `E3` | Two unknowns sharing a total: a bar of length 25 split into p and q; q shrinks to its least, 8 (motion), and p grows to 17; labels "p + q = 25", "q at least 8", "p is greatest when q is least". |
| Exam picture | | `exam` | `lessons/img/stat1-2022-q8c.webp`, **a new crop to be made**: rows about 300 to 576 of `exam-images/maths/2022/higher-p2-q8-3.webp` (982 × 576, whose top half prints part (b)). A test crop of exactly those rows, made in the scratchpad, holds (c) alone: its text, the 13-cell score table and the two blank answer lines, nothing of (b). |

A picture is on every teaching step that brings in a new idea: A0, C1-C4, D1-D3, E2, E2b (`stat1-V12` again), E3. 5 drawn visuals (`stat1-V9`,
`V10`, `V12`, `V13`, `V16`) and 2 exam pictures. E2's even-count tap has no picture of its own (`stat1-V12` shows the odd
case). `round-1`, `before` and `close` have none.

**Where KaTeX or a picture would be needed:**
- A stacked fraction would read better than "134 ÷ 19" or "(15 + 16 + 19 + t + 26) ÷ 5 = 19.6" in C2 and the exam
  note (and E1's in Statistics 1). Plain text works if the brackets are kept.
- Σ in a tap is a symbol many students won't read aloud; taps say "the total of f × x". C1 names "μ = Σfx ÷ Σf" once as
  the scheme's translation and `stat1-V9` f1 prints it, so the student meets the line the scheme pays for (the 2023 OL
  Q4(b) scheme opens μ = Σfx/Σf, and its High Partial is "Correct formula fully substituted"). It is the line booklet
  p. 33 prints, "from frequency table". The picture also prints the booklet's list line, μ = Σx ÷ n, "from list of n
  numbers", smaller, because `before` tap 5 names both lines by those labels (open decision 7, stage 2d). No tap says
  Σx ÷ n aloud.
- Every table (frequency, grouped, the exam's scores) is a picture or quoted as a list; a table in plain-text taps is
  unreadable on a phone.
- Coloured terms (f, x and f × x keeping one colour from line to line, as the skill lessons do) can be done in the
  pictures but not in plain-text taps (open decision 13).

## The steps
Ids follow §5, with one exception: the teaching blocks keep their unsplit letters, C, D and E, so the four review logs
stay valid. There is no Teach A or B; the hook is `A0`, as §5 names it. The marked round is `round-1` (the unsplit
`round-2`, renamed by §5's rule that rounds count from 1). `E2b` (split review) takes a `b` so E3 keeps its logged id. Renumber at build if you prefer: nothing has shipped (§5).
Choice steps have exactly 3 options; **(right)** marks the right one. Scored choices: C3 (position 2) and D1 (position
1); with fewer than 4, §9's position rule doesn't apply. The three opening checks are unscored; their right answers sit
in positions 3, 2 and 1. Each step gives its model answer first, then the question. Every typed note also carries "Accept
x, * or / for the signs" (decision 14); it is left out below to save space. **Tables in prompts** (split review): the
outline writes each table inline to save space; at build every table in a prompt or box question goes one row per
line, as "- " list lines (§7), so no frequency is lost on a phone.

**Which numbers each step uses**, so no question repeats another, its picture, or a Statistics 1 question: `check-1` 2,
3, 7, 12; `check-2` 12, 4, 15, 7, 9; `check-3` four numbers with a mean of 9; hook and C1 worked goals in 10 matches; C2
Rohan's points; C3 people in 25 cars; C4 worked C1's goals, half-done absences 9, 5, 4, 2; D1 group 80-90 kg; D2 worked
journey times, half-done masses; D3 the same two tables; `round-1` goals in 25 matches, lengths of 40 fish, times of 30
runners, absences 6, 4, 3, 2; E2 worked median 20, half-done median 50, even-count tap 2, 6, w, 15; E2b median 35 of
seven, 12, 20, 28, 35, 41; C4's odd-count line 21 values; E3 worked mean
10, half-done mean 20; exam 13 garage scores; `close` goals in 10 matches (0 in 1, 1 in 1, 2 in 3, 3 in 5).

### Part 1: averages from tables and grouped data

**`intro`** (0.5 min, teaching, next "Go"; no `short` button, since no step here is optional, §8). What the lesson is:
the mean, the median and the mode from a frequency table; an estimate of the mean from grouped data, and the group that
holds the median; then how to work backwards from a given median, and from a given mean when two values are unknown.
It builds on Statistics 1: the averages of a list, and turning a mean into a total. Why: `stat-averages` is on the
Ordinary Level Paper 2 every year 2015-2026, and on the Higher papers in 7 of those 12 years (3 as the main skill)
(`skill-tags.json`, counted 2026-12-14); every later statistics lesson uses the mean and the median. "Have your
copybook, a pen and a calculator ready." "Nothing's marked, and a guess is fine."

**Opening check** (1.5 min, 3 unscored choices). Prerequisites only, never the lesson's own ideas: each checks a
Statistics 1 skill this lesson builds on, with new numbers. A wrong reply teaches the basic in one or two lines and says
why that option fails. Each check's three replies end on the same sentence, word for word.
- **`check-1`** (the mean of a list, Statistics 1's B1). Model: 6. Question: "Find the mean of 2, 3, 7 and 12. Pick
  one." 5; 8; 6 **(right)**.
  - 5 is the median, halfway between the middle two, 3 and 7. The mean shares the total out: 2 + 3 + 7 + 12 = 24, and
    24 ÷ 4 = 6.
  - 8 is 24 ÷ 3. There are 4 values, so divide by 4: 24 ÷ 4 = 6.
  - Right: "Yes. The total, 24, shared by 4 values is 6."
  - Closing sentence: "Every mean today is still the total ÷ how many."
- **`check-2`** (the median of an unordered list, Statistics 1's B2). Model: 9. Question: "Find the median of 12, 4,
  15, 7 and 9. Pick one." 15; 9 **(right)**; 3.
  - 15 is the middle of the list as written. Order it first: 4, 7, 9, 12, 15. The median is the 3rd value, 9.
  - 3 is the position, (5 + 1) ÷ 2 = 3. The value in the 3rd place of 4, 7, 9, 12, 15 is 9.
  - Right: "Yes. In order, 4, 7, 9, 12, 15, and the middle one is 9."
  - Closing: "Today you'll find the middle of a table the same way."
- **`check-3`** (a mean back to a total, Statistics 1's E1; needed in E3 and the exam). Model: 36. Question: "Four
  numbers have a mean of 9. What is the total of the four numbers? Pick one." 36 **(right)**; 9; 2.25.
  - 9 is the mean, not the total. The mean is the total shared out, so total = mean × how many: 9 × 4 = 36.
  - 2.25 is 9 ÷ 4. Go the other way: total = mean × how many, 9 × 4 = 36.
  - Right: "Yes. Total = mean × how many: 9 × 4 = 36."
  - Closing: "You'll use this move again near the end."
- Checked by script: 2, 3, 7, 12 has total 24, mean 6, median 5; 12, 4, 15, 7, 9 in order is 4, 7, 9, 12, 15, median 9.
- Branches (**not built**; the player runs straight through): any check wrong, Bear offers the Statistics 1 step it
  checks (B1, B2 or E1) before going on; `check-3` wrong, E3 adds a line on mean × how many.

**`A0` The mean number of goals** (1 min, teaching, unscored typed, `stat1-V16`). The hook. A team played 10 matches. It
scored 0 goals in 2 of them, 1 goal in 3, 2 goals in 4 and 3 goals in 1. Data written like this, each value with how
many times it happened, is a frequency table. This lesson finds the mean, the median and the mode from tables like this,
then works backwards from a given average.
- Model (taught in C1): less than 2: 14 goals in 10 matches, so the mean is 1.4.
- Prompt: "A team scored 0 goals in 2 matches, 1 goal in 3 matches, 2 goals in 4 matches and 3 goals in 1 match. 2
  goals was the most common score. Is the team's mean number of goals per match more than 2, less than 2, or exactly 2?
  Write one of the three. A guess is fine."
- Note: "Hook, not marked. Model: less than 2: 14 goals in 10 matches, so the mean is 1.4, taught later. Read what
  they wrote, don't teach yet. Quote a reason back only if they gave one. 1-2 lines."
- Answered in C1 (the same goals: mean 14 ÷ 10 = 1.4) and again in `close`. C1 is copied word for word and doesn't say
  "that answers the hook" (open decision 18).

#### Teach C: averages from a frequency table (`stat-averages`)

**`C1` Mean from a frequency table** (0.5 min, teaching, worked, next "Continue", `stat1-V9` f1; pack example "Multiply
each value by its frequency and add. Then divide by n"; 2023 OL Q4(b) scheme "μ = Σfx/Σf", read). In a frequency table, x
is the value (here, goals) and f is the frequency: how many times that value appears (here, matches). A frequency table
is a short way to write a list: 4 matches with 2 goals means the value 2 written 4 times. So the total of all the values is
the total of f × x, and how many values there are is the total of f. The mean is still total ÷ how many: the total of
f × x divided by the total of f. Worked: goals in 10 matches, 0 goals in 2, 1 in 3, 2 in 4, 3 in 1: total of f = 10,
total of f × x = 0 + 3 + 8 + 3 = 14, mean 14 ÷ 10 = 1.4. Trap, by name: don't average 0, 1, 2 and 3, and don't divide by
the 4 columns. Divide by the total of f, the 10 matches. The 2 matches with 0 goals still count in it. One tap names
how the marking scheme writes it, printed on the picture: "μ = Σfx ÷ Σf. μ is the mean, and Σ means 'the total of'.
Your Formulae and Tables booklet prints this formula on page 33, as the mean from a frequency table." (33 words by script; the
booklet sentence is open decision 7's default, and comes out if the user declines it.) Named once as a translation
(§7), never asked for. C2 checks it. The booklet sentence sits in the same tap, so C1's tap count does not grow.

**`C2` A real one: points per game** (5 min at 0.5 a mark, teaching, half-done typed, img `stat1-2023-q4b.webp`). 2023 OL
Q4(b). Bear says this is a real Ordinary Level part, that a calculator is fine, and starts it: the total of f is 4 + 5 +
4 + 2 + 3 + 1 = 19, and the first two products are 4 × 0 = 0 and 5 × 6 = 30.
- Model: total of f × x = 0 + 30 + 32 + 20 + 36 + 16 = 134; total of f = 19; 134 ÷ 19 = 7.0526… = 7.05.
- Prompt (the paper's facts, Bear's start, then its question): "Rohan scored 0 points in 4 games, 6 points in 5 games, 8
  points in 4 games, 10 points in 2 games, 12 points in 3 games and 16 points in 1 game. Here x is the number of points and f is the number of games. The total of f is 19. The first
  two products are 4 × 0 = 0 and 5 × 6 = 30. 2023 Ordinary Level Q4(b): Work out Rohan's mean number of points per game,
  based on the values in the table. Give your answer correct to 2 decimal places. Type the total of f × x, then the
  mean."
- Note: "Half-done 2023 OL Q4(b), 10 marks, scale 10C (0, 4, 6, 10). Model: products 0, 30, 32, 20, 36, 16, total 134;
  134 ÷ 19 = 7.0526…, 7.05. Low partial (4): some addition of the top or bottom terms, or 134 and/or 19 without work. High
  partial (6): correct formula fully substituted, or one error and finishes correctly. Full credit −1: incorrect
  rounding. If wrong, ask for their total of f × x first. If 8.93 (134 ÷ 15), the 4 games with 0 points were left out:
  they count. If 22.33, they divided by the 6 columns. If 8.67, they averaged the point values. 1 line."
- Scale read from `exam-images/maths/2023/ordinary-p2-q4-ms-2.webp`.

**`C3` The mode from a table** (0.5 min, teaching, choice, `stat1-V9` f2; pack example "The biggest frequency is 6, at
x = 3 … mode = 3"). The mode is the value with the biggest frequency: the x, not the f. In C1's goals, the biggest
frequency is 4 matches, at 2 goals, so the mode is 2 goals, not 4.
- Model: 3 people. (Not 2, the mode printed on `stat1-V9` f2.)
- Question: "25 cars were counted by the number of people in each: 1 person, 6 cars; 2 people, 5 cars; 3 people, 11
  cars; 4 people, 3 cars. What is the mode of the number of people in a car? Pick one." 11; 3 **(right)**; 2.5.
- Replies: "11 is how many cars had 3 people: that's the frequency. The mode is the value with the biggest frequency: 3
  people." "2.5 is halfway between 1 and 4 people, the middle of the values. The mode is the value with the biggest
  frequency: 11 cars had 3 people, so the mode is 3." Right: "Yes. The biggest frequency, 11 cars, is at 3 people, so the
  mode is 3."
- Counts checked: 6 + 5 + 11 + 3 = 25.

**`C4` The median from a table** (1 min, teaching, worked then half-done typed, `stat1-V9` f3; pack example "Running
total: 2, 5, 11, 15, 20. The 10th and 11th values are both in the group for x = 3"). For the median, add the
frequencies as you go, a running total, to find where the middle values sit. Worked on C1's goals: 10 values, so the
median is halfway between the 5th and 6th. Running total 2, 5, 9, 10: the 5th value is the last in the 1-goal column,
the 6th is the first in the 2-goal column, so the median is (1 + 2) ÷ 2 = 1.5. It sits at the middle place: 5 places
before it and 5 after, whatever the values. The median goes by the matches, not by
the middle of 0, 1, 2, 3. With an odd total there is one middle value, as in a list: for 21 values it is the 11th,
(21 + 1) ÷ 2, and the running total shows which column holds it. Half-done: Bear gives the running total for a new table.
- Model: the 10th and 11th students; both in the 1-day group; median 1 day.
- Prompt: "20 students were absent for these numbers of days: 0 days, 9 students; 1 day, 5 students; 2 days, 4
  students; 3 days, 2 students. The running total is 9, 14, 18, 20. Give the positions of the middle two students, then
  the median number of days absent."
- Note: "Half-done, invented. Model: the 10th and 11th; the running total passes 9 into the 1-day group (10th to 14th),
  so both are 1; median 1. If 1.5, they took halfway between 0 and 3 days (or copied the goals answer): the median goes
  by the students. If 0, that's the mode, the most common value. If 10.5, that's the position, not the value. 1 line."
- Counts checked: 9 + 5 + 4 + 2 = 20; median 1, mode 0.

#### Teach D: grouped data (`stat-grouped-mean`)

**`D1` Groups, and the middle of a group** (0.5 min, teaching, choice, `stat1-V10` f1; pack "what": "It estimates the
mean, because you no longer know the exact values. Pretend every value in a group sits at the middle of that group, the
mid-interval value"; boundary notes printed on 2021 OL Q7(a) ("25 − 35 means 25 years and over but less than 35
years"), 2023 OL Q9(a) and 2025 HL Q4(c) ("at least 24, and less than 30"), all read; 2015 OL Q9(b) prints none).
Sometimes a table gives groups, like 10-20 minutes, not exact values. Papers usually print what that means, as in
"10-20 means at least 10 and less than 20": then a value of 20 goes in the next group, 20-30. You can't know each value, so you can only **estimate** the mean. Pretend
every value in a group sits at its middle, the mid-interval value: add the two ends of the group and halve. For 10-20,
(10 + 20) ÷ 2 = 15.
- Model: 85.
- Question: "What is the mid-interval value of the group 80-90 kg? Pick one." 85 **(right)**; 5; 90.
- Replies: 5 is half the width of the group, not its middle: (80 + 90) ÷ 2 = 85. 90 is the top end of the group; the
  middle is (80 + 90) ÷ 2 = 85. Right: "Yes. Add the two ends and halve."

**`D2` Estimate the mean of grouped data** (1 min, teaching, worked then half-done typed, `stat1-V10` f2; learn tip B77
"Start by finding the mid-interval values. It is the first step the marks are tied to", source 2025 HL Q4(c) scheme
"Step 1. Finds mid-interval values" of four steps (`exam-images/maths/2025/higher-p2-q4-ms-2.webp`, read); 2021 OL Q7(a)(iv)
scheme, 10C (0, 3, 7, 10): High Partial "Consistent incorrect mid interval values, finished correctly", Low Partial
"Division by 100" (`exam-images/maths/2021/ordinary-p2-q7-ms-2.webp`, read)). Then it is C1's method: x is the
mid-interval value and f is the number in the group. Worked: journey times 0-10 minutes, 4 people; 10-20, 10
people; 20-30, 6 people. Mid-interval values 5, 15, 25; total of f × x = 20 + 150 + 150 = 320; total of f = 20; 320 ÷ 20
= 16 minutes, an estimate. Half-done: Bear gives the first mid-interval value of a new table.
- Model: mid-interval values 45, 55, 65, 75; total of f × x = 3(45) + 8(55) + 6(65) + 3(75) = 1190; 1190 ÷ 20 = 59.5 kg.
- Prompt: "The masses of 20 students: 40-50 kg, 3 students; 50-60 kg, 8 students; 60-70 kg, 6 students; 70-80 kg, 3
  students. Here x is the mid-interval value and f is the number of students. The first mid-interval value is 45. Give the other three mid-interval values, the total of f × x, and the
  estimated mean mass in kg."
- Note: "Half-done, invented. Model: 45, 55, 65, 75; 135 + 440 + 390 + 225 = 1190; 1190 ÷ 20 = 59.5 kg. If 64.5 or 54.5,
  they used the top or bottom ends of the groups: confront it, use the mid-interval values; done all through, that
  drops the part to 7 of 10 at best. If 59, they took the groups as 40-49, 50-59 (mid-values 44.5, 54.5…): accept it, a
  scheme allows it. If 297.5, they divided by
  the 4 groups: divide by the 20 students. 59.5 is an estimate: the exact mean can't be known from groups. If they ask
  about a table of percentages: the total of f is then 100. 1 line." (Stage 2d: the percentages line moved here from
  `say`, where it was an extra rule no step uses.)

**`D3` Which group holds the median** (1 min, teaching, worked then half-done typed, `stat1-V10` f3; `stat-averages`;
2021 OL Q7(a)(iii) "write down the age group which contains the median age", 5B (0, 2, 5), and 2023 OL Q9(a)(ii)
"Estimate the median time", 5C (0, 3, 4, 5): full credit "any value of median in the range 60 ≤ median < 90", High
Partial "[60–90] interval indicated", Zero Credit "Mean = 83·7", all read; C4's running total). From groups you can't
find the median exactly, only the group that holds it. Use C4's running total. Worked on D2's journey times: 20 people,
so the middle two are the 10th and 11th; the running total is 4, 14, 20, so both are in 10-20, and the median is in the
group 10-20 minutes. If a question asks for the group, give the group. If it asks you to estimate the median, give one
value inside that group, like 15. Trap, by name: the estimated mean, 16, is a different thing from the median.
Half-done: Bear gives the running total for D2's masses.
- Model: the 10th and 11th students; both in 50-60 kg.
- Prompt: "The masses of 20 students: 40-50 kg, 3 students; 50-60 kg, 8 students; 60-70 kg, 6 students; 70-80 kg, 3
  students. The running total is 3, 11, 17, 20. Give the positions of the middle two students, then the group that holds
  the median mass."
- Note: "Half-done, invented. Model: the 10th and 11th; the running total passes 3 and reaches 11 in 50-60, so both are
  in 50-60 kg. If 59.5, that's the estimated mean of these masses (1190 ÷ 20), not the median: give the group. If 60-70,
  check where the running total passes 10. If 10.5, that's the position. Accept the group with or without 'kg'. 1 line."
- Checked: running totals 4, 14, 20 and 3, 11, 17, 20.

**`round-1` Marked round 1** (2 min, practice, Sonnet; box title "Round 1"; invented, so no marks shown; 4 questions,
under §11's limit of 5; the unsplit `round-2`, renamed). Copybook first.
1. "The number of goals in 25 matches: 0 goals in 6 matches, 1 goal in 9, 2 goals in 5, 3 goals in 3, 4 goals in 2.
   Find the mean number of goals per match, correct to 1 decimal place." Model: 0 + 9 + 10 + 9 + 8 = 36; 36 ÷ 25 =
   1.44, so 1.4.
2. "The lengths of 40 fish: 20-30 cm, 8 fish; 30-40 cm, 12 fish; 40-50 cm, 14 fish; 50-60 cm, 6 fish. (20-30 means at
   least 20 and less than 30.) Estimate the mean length. Give the answer in cm." Model: mid-interval values 25, 35, 45,
   55; 200 + 420 + 630 + 330 = 1580; 1580 ÷ 40 = 39.5 cm.
3. "The times of 30 runners: 10-20 minutes, 5 runners; 20-30 minutes, 12 runners; 30-40 minutes, 9 runners; 40-50
   minutes, 4 runners. (10-20 means at least 10 and less than 20.) Write down the group that contains the median time."
   Model: running total 5, 17, 26, 30; the 15th and 16th runners are both in 20-30, so 20-30 minutes.
4. "15 students were absent for these numbers of days: 0 days, 6 students; 1 day, 4 students; 2 days, 3 students; 5
   days, 2 students. Find the median and the mode of the number of days absent." Model: running total 6, 10, 13, 15; the
   8th student is in the 1-day group, median 1; mode 0.
- Note draft (824 characters by `node` in version 2; version 3's two new conditions add 78, so about 902; stage 2d's
  changes to questions 2 and 5 add about 101, so about 1,003; the split drops question 5's model and its two conditions (193 characters
  by script), so about 810, before the wrapper and the "mark each one" line. **Recounted in the split review** by script,
  after question 3's swap and question 4's two median traps: the models as written (313 characters) and the conditions
  (644) come to about 959 raw, which with the wrapper (about 240, Statistics 1's allowance) is about 1,200, at §11's
  limit. So at build the note gives each model as its answer and key line only (177 characters: "1: 36 ÷ 25 = 1.44, so 1.4. 2: mid-values 25, 35, 45, 55; 1580 ÷ 40 = 39.5 cm. 3: running total 5, 17, 26, 30, so 20-30 minutes. 4: running total 6, 10, 13, 15; median 1, mode 0."), about 1,060 with
  the wrapper; count it at build): model answers as above, then "If 1 is 1.44, it is partly: the question asks 1 decimal place. If 1
  divides by 5, divide by the 25 matches. If 2 uses the ends of the groups (34.5 or 44.5), confront it: mid-interval values. If 2 is 39, they read the groups
  as 20-29: the question says less than 30, so 25, 35, 45, 55. If 3
  is 15.5, that's the position; if 29, the estimated mean: give the group. If 4 gives 6 as the mode, that is the
  frequency: the mode is the value, 0 days. If 4's median is 8, that's the position; if 2.5, halfway between 0 and 5
  days: the median goes by the students. Accept x,
  * or / for the signs. Mark each right, partly or wrong, and fix what is wrong."

**Fix reserve, Part 1** (2 min, teaching): one fix after `round-1`, by the rule below, before the exam (art. 17).

**`half`** (0.5 min, `milestone: "half"`, "Start the second half"). That's the averages from a frequency table and from
grouped data. The second half works backwards from a given median, and from a given mean when two values are unknown,
and ends on a real Higher Level question.

### Part 2: working backwards

#### Teach E: working backwards from a given average (`stat-averages`)

**`E2` What a median forces** (1 min, teaching, worked then half-done typed, `stat1-V12`; source: Statistics 1's B2 position rule
and the 2024 OL Q1(a) scheme's ordered row with X lowest and Y highest, read; for the even-count tap, the 2022 OL
Q3(a)(iii) scheme, 5C (0, 2, 3, 5), Low Partial "Indicates average of two numbers", High Partial "Works to 21", and the
2026 OL Q5(a)(iii) scheme's trial "8, 11, 15, 15, 17, 20, 20, 23, Median = 16", both read). With an odd number of values that are all
different, the median has exactly as many values below it as above it: for n values, (n − 1) ÷ 2 on each side, so of
7 values, 3 and 3. (When values repeat, only the
places before and after it in the list must match, not the counts below and above.) So if you know the median and all but one value,
count each side. Worked: seven different whole numbers have a median of 20; six are 8, 12, 20, 25, 31 and 40. Below 20:
8 and 12, two. Above 20: 25, 31 and 40, three. The median needs three on each side, so the seventh number is below 20.
"Different whole numbers" then gives a limit: the greatest it can be is 19. Half-done: Bear counts one side. Last tap,
worked, the even count: with an even number of values the median is halfway between the middle two, so knowing the
median and one of them gives the other. Four numbers in order are 2, 6, w and 15, with a median of 7: halfway between 6
and w is 7, so 6 + w = 14 and w = 8. (Checked: the median of 2, 6, 8, 15 is 7.)
- Model: k is above 50 (4 values below 50, only 3 above); the least k can be is 51.
- Prompt: "Nine different whole numbers have a median of 50. Eight of them are 31, 42, 45, 48, 50, 58, 63 and 70. Four
  of them, 31, 42, 45 and 48, are below 50. The ninth number is k. Is k above 50 or below 50? Then give the least whole
  number k could be."
- Note: "Half-done. Model: above 50, because 4 are below and only 58, 63, 70 are above, and the median of 9 needs 4 on
  each side; least k is 51. If 'below', confront it: count the values above 50. If 50, confront it: the numbers are all
  different and 50 is taken. If 59 or 71, k only needs to be above 50: 51 is the least. 1 line."

**`E2b` Two unknowns on one side of a median** (1 min, teaching, half-done typed, `stat1-V12`; new in the split
review, unreviewed; E2's count-each-side rule). When two values are unknown, count the known values on each side of
the median first. If one side is short by two, both unknowns go on that side, and each must still be different from
every known value. Half-done: Bear counts the values below the median.
- Model: both above 35 (3 known values below, only 41 above, and the median of 7 needs 3 on each side); the least p
  could be is 36.
- Prompt: "Seven different whole numbers have a median of 35. Five of them are 12, 20, 28, 35 and 41. Three of them, 12,
  20 and 28, are below 35. The other two are p and q, where p, q ∈ N (natural numbers: 1, 2, 3 and so on). Do p and q
  both go above 35, or both below 35? Then give the least value p could be."
- Note: "Half-done, invented. Model: both above 35, because 3 known values are below 35 and only 41 is above, and the
  median of 7 needs 3 on each side; least p is 36. If one above and one below, confront it: count the values above 35,
  only one. If 35, the numbers are all different and 35 is taken. If 42, p only needs to be above 35, not above 41:
  36 is the least. 1 line."
- Checked by script: with 12, 20, 28, 35, 41 known, every pair p, q of new whole numbers that keeps the median at 35
  has both above 35, and the least p is 36.

**`E3` Two unknowns that share a total** (1 min, teaching, worked then half-done typed, `stat1-V13`; source: Statistics 1's E1:
total = mean × how many; the reasoning step is in no source the lesson may cite, see "Analogies, and facts not in the
sources"). When two unknown values must add to a fixed total, one is as big as it can be when the other is as small as
it is allowed to be. Worked: four numbers have a mean of 10, so they add to 4 × 10 = 40. Two of them are 6 and 9.
Write the equation first: 6 + 9 + p + q = 40, so p + q = 25. p and q are whole numbers, each at least 8. p is greatest
when q is least, 8: p = 25 − 8 = 17. Half-done: Bear gives the mean, the known values and the lower limit; the student
writes the equation, then the greatest value.
- Model: 14 + 18 + 25 + a + b = 5 × 20 = 100, so a + b = 43; a is greatest when b is least, 15: a = 28.
- Prompt: "Five numbers have a mean of 20. Three of them are 14, 18 and 25. The other two, a and b, are whole numbers,
  each at least 15. Write an equation using a and b: the five numbers added together equal their total. Then give
  the greatest value a could be."
- Note: "Half-done, invented. Model: 14 + 18 + 25 + a + b = 100 (5 × 20), so a + b = 43; a is greatest when b is least,
  15: a = 43 − 15 = 28. Accept either 14 + 18 + 25 + a + b = 100 or a + b = 43 as the equation. If the line has no a
  and b (like 5 × 20 = 100), it's partly: ask for the equation with a and b in it. If the equation is missing, ask for
  it: that line earns marks on its own. If 21.5, they shared 43
  equally: confront it, the greatest a needs the least b. If 43, b can't be 0: it is at least 15. If 15, that is the
  least b, not the greatest a. 1 line."
- Checked: 14 + 18 + 25 + 28 + 15 = 100; 6 + 9 + 17 + 8 = 40.

**`before` Habits for the paper** (0.5 min, teaching, `redo: true`, next "I'm ready"). Missed taps come back first. Six
taps, §7's most (word counts by script, each under §7's 60; tap 2 is new in the split and reworded in the split review;
tap 5 is open decision 7's default; tap 6 is new in the split review):
- Tap 1, the median (46 words; the split review took out "To explain a median, use the question's people and numbers.",
  since this lesson doesn't teach the explanation, Statistics 1's B6): "Order the values before you find a median,
  repeats included. Ordering is one of the three things marked when a median is asked for (2024 Ordinary Level Q1(a)).
  The median is the middle of the ordered list: as many values come before it as after it."
- Tap 2, the mode and groups (56 words, new in the split): "The mode is a value, never a frequency: in a table, it is the x with the biggest f, not the f. From groups, give the group that holds the median. If the question says estimate, give one value inside the group, not its top end: the group alone loses a mark (2023 Ordinary Level Q9(a))."
- Tap 3, the working line (55 words): "Write total ÷ how many with every number in before you work it out. That line earns
  high partial credit if the arithmetic slips (2023 and 2024 Ordinary Level). A right answer with no working doesn't
  always earn full marks: on 2025 Higher Level Q4(c) it earned 3 of 10. So always write the line."
- Tap 4, the rest (31 words): "Round exactly as asked: wrong rounding costs a mark. A given mean gives you a total, mean ×
  how many. Work in your copybook; in the box, type the key lines."
- Tap 5, the booklet (35 words): "Copy the mean formula from page 33 of your Formulae and Tables booklet as your first line: the one labelled 'from list of n numbers' for a list, or 'from frequency table' for a table." (Open decision 7's default. It names both of
  the booklet's mean lines by their printed labels and says which data each fits, since this lesson's exam part is a
  list mean; 2024 OL Q1(b)'s scheme, a list mean, gives Low Partial for "Correct relevant formula", read. Its own tap,
  since joined to tap 4 it came to 66 words. Without it, `before` has five taps.)
- Tap 6, unknowns (54 words, new in the split review; cites no 2022 paper, §12): "Write the equation with the unknown letters in it as its own line: it earns marks even if the answer goes wrong (2025 Higher Level Q4(c) marks 'Writes an equation'). When two unknowns share a total, one is greatest when the other is least. Count the values each side of a given median first."

**`exam` A real exam question** (5 min, exam, Sonnet, img `stat1-2022-q8c.webp`). See "The exam".

**`close` Back to the goals** (1 min, unscored typed). At the start, whether the team's mean was more or less than 2
was a guess; now it is 1.4, less than 2, because the 0-goal and 1-goal matches pull the total down. A fresh case:
- Model: total of f × x = 0 + 1 + 6 + 15 = 22, total of f = 10, mean 22 ÷ 10 = 2.2; running total 1, 2, 5, 10, so the
  5th and 6th matches are 2 and 3 goals, median (2 + 3) ÷ 2 = 2.5.
- Prompt: "A team scored 0 goals in 1 match, 1 goal in 1 match, 2 goals in 3 matches and 3 goals in 5 matches. Find
  the mean number of goals per match, then the median."
- Note: "Close, not marked. Model: mean 22 ÷ 10 = 2.2; running total 1, 2, 5, 10, so the 5th and 6th are 2 and 3, median
  2.5. If 1.5, they took the middle of 0, 1, 2 and 3: the mean and median go by the matches. If the mean is 5.5, they
  divided by the 4 columns: divide by the 10 matches. If the median is 2 or 3, halfway between the 5th and 6th. 2
  lines." Then "A quick re-check in a few days will make it stick." (art. 6)
- Checked by script: total of f 10, total of f × x 22, mean 2.2, median 2.5, mode 3; 22 ÷ 4 = 5.5.

## Optional steps (short on time)
None. The unsplit lesson's one optional step, `A5`, is in Statistics 1. Every step here is asked on a past paper or
needed by a later step (§8's rule). No whole skill is optional: C keeps C1-C4; D keeps D1-D3; E keeps E2, E2b and E3. D3 is
on two OL papers, so it isn't optional by §8's rule.

## The exam
**2022 HL Q8(c), 10 marks, on `stat1-2022-q8c.webp`.** Bank id `maths-pp-2022-higher-p2-q8`, part "(c)", 10 marks
(bank), the same in the scheme.
- Question, as printed (quoted in the box too, since the picture's text is small on a phone): "13 customers rated their
  experience in a garage, by giving a whole-number score out of 100. The mean score was 52. The median score was 54. No
  two scores were the same. The table below shows the score for each of the 13 customers (in no particular order).
  Stephen gave a score of S and Mary gave a score of M, where S, M ∈ N. Find the least value and the greatest value that S
  could be." The table: 46, 68, 24, 74, 42, 30, 61, 54, 28, 50, 57, S, M. Answer lines "Least value of S:" and "Greatest
  value of S:".
- `say`: "This is 2022 Higher Level, Paper 2, Question 8(c). Answer as you would in the exam: no notes, no hints. Do your
  working in your copybook, then type the key lines of your working and both answers."
- Box title "2022 Higher Level, Q8(c): 10 marks". One question, starting "(c)" (§12): the printed text and the 13 scores as a
  list, ending "Find the least value and the greatest value that S could be. (10 marks)"
- **Model** (scheme, read on `exam-images/maths/2022/higher-p2-q8-ms-2.webp`): Mean = (534 + S + M) ÷ 13 = 52;
  534 + S + M = 676; S + M = 142. "Median = 54, so the least value S could be is 55". Greatest value of S = 142 − 55 =
  87. (Checked by script: the 11 known scores total 534; in order 24, 28, 30, 42, 46, 50, 54, 57, 61, 68, 74, so 6 are
  below 54 and 4 above; the median of 13 is the 7th, which needs 6 on each side, so S and M are both above 54; 55 and 87
  are not among the known scores.)
- **Scale read from the same image:** "Scale 10D (0, 3, 5, 8, 10). Low Partial Credit: Work of merit, for example, finds
  total of the scores (including or excluding S and/or M), or work towards finding the median (for example, rewriting
  the values in ascending order). Mid Partial Credit: Correct equation in S and M; Least value = 55. High Partial Credit:
  Correct equation in S and M and indicates effort to find values greater than 54; Finds answers of 54 and 88, 56 and
  86, etc. (that is, S + M = 142 and incorrect values, both ≥ 54, found); Correct answers (55 and 87) with insufficient
  supporting work."
- **Note draft** (774 characters by `node`; §11's limit is 1,200 with the wrapper and the "mark each one" line, to be
  counted at build): "Exam marking: 2022 HL Q8(c), out of 10. Scale 10D (0, 3, 5, 8, 10): award only 0, 3, 5, 8 or
  10. Model: the 11 known scores total 534; 13 × 52 = 676, so S + M = 142. In order, 6 known scores are below 54 and 4
  above, so S and M are both above 54: least S = 55, greatest S = 142 − 55 = 87. Scheme: 3 for work of merit, e.g. the
  total of the scores (with or without S and M), or the values written in order. 5 for the correct equation in S and M,
  or least value 55. 8 for the equation and effort to find values above 54; or S + M = 142 with wrong values both 54 or
  more (54 and 88, 56 and 86); or 55 and 87 with no working typed. 10 for 55 and 87 with the equation or S + M = 142
  typed. Accept x, * or / for the signs. Say which line they reached and give the score out of 10."
- **One line of that note is this outline's reading, not the scheme's** (open decision 5): what "insufficient supporting
  work" means in a typed box. Version 2 reads it as bare answers only: the equation (or S + M = 142) typed with 55 and 87
  earns 10, since the scheme's own model gives no more than that and a median line ("Median = 54, so …"), and Bear can't
  see the copybook. The box prompt does not tell the student to type the equation: that would be a hint.
- **Why this part.**
  - It is entirely on `stat-averages` (the bank tags it `stat-averages` alone): a given mean gives a total (Statistics 1's E1;
    `check-3` here), the median of an odd number of values has equal counts each side (Statistics 1's B2; E2), "no two the same" with "∈ N" sets the least
    value (E2), and two unknowns sharing a total (E3).
  - Higher Level, scheme image present, one answer box, 10 marks (§12, under 12). The maths bank has no `offSpec` field;
    the 2027 rule rests on `maths-exam-info.js` ("Maths keeps its current specification").
  - **Not walked anywhere else.** The pack `stat-line-best-fit.more.js` and older lesson `L20.json` walk 2022 HL Q8(a)
    and (a)(v), (b); learn files B69, B77 and B79 cite (a), (b) and (d). No pack, lesson or learn file cites (c) (grep,
    2026-12-14). **The 2022 HL Q8(c) citations in this outline (the misconception table, "Still in no source") are for
    the user only and must never go into an earlier step's note** (§12's test).
- **Every other Higher Level part tagged with these skills fails** (`skill-tags.json`, counted 2026-12-14: 8 HL parts):
  - 2024 HL Q1(a)(i)-(iii): one 15D (0, 4, 6, 8, 15) scale, over §11's 12, and it needs a stem-and-leaf plot (Statistics 4) as well
    as the range (taught in Statistics 1's B4b) (`exam-images/maths/2024/higher-p2-q1-ms-1.webp`, read).
  - 2025 HL Q4(c): the only HL grouped-mean part (an unknown frequency from a given mean, scale 10D (0, 3, 5, 7, 10),
    read for version 2), but walked in `stat-grouped-mean.more.js` and `L20.json`, and it needs `eq-linear-fractions`.
    The alternative ending if the user wants the grouped mean tested (open decision 2).
  - 2019 HL P1 Q6(a)(ii): the mean and median of a set of surds, `num-surds` as well (bank entry read).
  - Secondary tags only, with another skill as the main one: 2020 HL Q8(e) and 2025 HL Q4(a)(i)-(ii) (quartiles), 2023
    HL Q5(a) (correlation), 2026 HL Q1(a) (quartiles).
- **A different case from every worked example** (§5, §17.2): no earlier step has a mean and a median given together,
  or the exam's scores, garage, paper or picture. Statistics 1's E1 has one unknown and a mean; E2 one unknown and a median; E3 two
  unknowns and a mean with the lower limit given outright (the student writes the equation); E2b (split review) two unknowns on one side of a median, with no mean and no
  total. No worked example's model answer would score on (c).
  **Honestly:** E2 teaches the exam's lower-limit step, Statistics 1's E1 its mean-to-total step, and E3 both its equation in two unknowns
  (the line the scheme pays Mid Partial for) and its "greatest = total − least" step. E2b (split review) practises the lower limit with both unknowns
  on one side. What is left for the exam is joining E2b's lower limit to E3's equation and "greatest = total − least"
  move, alone (open decision 4).
- **Guided practice first** (art. 13): the median of an ordered list (Statistics 1's B2, B3; `check-2` here), mean to total
  (Statistics 1's E1; `check-3` here), counting each side of a median (E2, and E2b with two unknowns), two unknowns sharing a total (E3).
- **Its weakness:** it is a hard Higher Level part to end a lesson of Junior Cycle and Ordinary Level basics (29 of the
  37 tagged parts for this lesson are Ordinary Level, `check_lesson_series.cjs`, HL 8 / OL 29), and it tests none of
  Teach C or D (open decisions 2 and 3).

## The 15-minute version (12 minutes; teaching 8.5; not built)
Cut from the unsplit lesson's 15-minute version, whose list steps went to Statistics 1, with C4, E2 and E3 added, and
`check-3` in place of `check-1`.
1. `intro` (0.5), `check-3` mean back to a total (0.5).
2. Hook `A0` (1).
3. Teach (5 min): `C1` frequency-table mean, worked, then the unsplit's invented half-done (pets in 20 houses: total of f
   is 20; model 25 ÷ 20 = 1.25) (1); `C4` the median from a table (1); `D2` grouped mean, with D1's mid-interval line
   folded into its first tap (1); `E2` what a median forces (1); `E3` two unknowns that share a total (1). Plus one fix
   (2).
4. One marked box (2, Sonnet), 2 questions: the goals-table mean (`round-1` question 1); the fish lengths' estimated mean
   (`round-1` question 2).
5. `close` (1).
- Total 12: teaching 8.5 (intro 0.5, hook 1, five steps 5, the fix 2), testing 2.5 (check 0.5, box 2), close 1.
  **Teaching 71%**, or 6.5 of 10 (65%) without the fix. No real exam part is used and there is no exam.
- It drops the real part (C2), the table mode (C3), the boundary step (D1 as its own step), the median's group (D3), the
  full round and the exam. The exam needs at least 5 more minutes, so it goes to the next sitting.

## The 5-minute version (5 minutes; teaching 4, or 2 without the fix; not built): one idea, one check
1. `intro`, one line (0.5).
2. Teach one idea, a frequency table is a list written short, with `stat1-V9` f1 (1.5 min): C1's goals unfold into the
   list 0, 0, 1, 1, 1, 2, 2, 2, 2, 3; total of f × x ÷ total of f = 14 ÷ 10 = 1.4.
3. One question that checks transfer, not copying (1 min, typed, Haiku): "A shop sold 1 phone on 3 days, 2 phones on 5
   days and 4 phones on 2 days. Find the mean number of phones sold per day. Give a number." Model: 3 + 10 + 8 = 21; 21 ÷
   10 = 2.1. A new table, with a gap in the values (no 3), so it can't be copied from the goals. (Checked by script;
   averaging the values, (1 + 2 + 4) ÷ 3, gives 2.33.)
4. One fix (2 min) if it's wrong.
- Total 5: teaching 4 (intro 0.5, teach 1.5, fix 2), testing 1. Without the fix, teaching 2 against testing 1. No
  opening check.

## Branches that apply anywhere
- Distress: stop the lesson (art. 28). Pushback on a correct fact: Bear holds it (art. 33).
- "I used my calculator" or "my calculator's stats mode gave …": fine; Bear asks for the two totals (the total of f × x
  and the total of f), since he can't see it.
- Signs: every typed note accepts "x", "*" and "/" (decision 14).
- Level (not built): both skills are Junior Cycle or Ordinary Level; OL and HL take the same lesson. An OL ending, if
  one is wanted (open decision 3), from schemes read for the unsplit version 3:
  - **2026 OL Q5(a)(ii),(iii)**, 10 marks, 10D (0, 3, 5, 8, 10): the median of 7 guesses, then which box must be true of
    an eighth guess that makes the median 16, with a justification. Low Partial includes "correct box ticked or a value
    trialled". The latest paper, tagged `stat-averages`, walked nowhere (grep of packs, `lessons/out/` and `learn/out/`
    for `2026-ordinary-p2-q5`: 0 hits). Its question shares a page with (a)(i) (`ordinary-p2-q5-1.webp`), so quote the
    stem and the 7 values in full, or crop (ii)-(iii) with the list. If chosen, add the even-count case in open decision
    4 to `round-1` as question 5 (question 3 is now D3's only solo check, split review).
  - Ruled out: 2024 OL Q1(a)(i)-(ii) is 15D, over 12; 2022 OL Q3(a)(iii) is 5C (0, 2, 3, 5), too small, and needs
    (a)(i)-(ii) (read). 2020 OL Q8(a)(iii) is Statistics 1's E1's twin (scheme not opened).
  2025 OL Q6(b), the unsplit outline's other candidate, is now Statistics 1's exam. No note or tap before `exam` may
  cite whichever is chosen (§12). E2's even-count source line cites 2026 OL Q5(a)(iii); if that part is chosen, it is
  swapped for 2022 OL Q3(a)(iii), the swap the unsplit outline listed.

## Fix rule, by kind of mistake (art. 16)
- **Didn't know it:** teach it: two or three lines aimed at the gap, with the step's picture, then one check worded
  differently (new numbers, never the same question).
- **Misconception** (any row in the table below): confront it by name, show why it fails with the picture (the share-out
  level line, the ordered row, the unfolded frequency list, the values sliding to a group's middle), give the right idea,
  then one check worded differently.
- **Couldn't recall** (got it right earlier in the lesson): no re-teaching; a nudge, and it comes back in the next round
  or the re-check.
- **Exam technique** (knew it, wrote what the scheme doesn't pay): name the marks lost and the scheme line:
  - wrong rounding: full credit −1 (2023 OL Q4(b), read);
  - a bare wrong answer with no formula: nothing, where the substituted formula would have earned high partial credit
    (2023 OL Q4(b), 2024 OL Q1(b), read);
  - a bare right answer: full marks on some parts, not on others (2025 HL Q4(c) put it at Low Partial, 3 of 10, read), so
    Bear asks for the line;
  - the ends of the groups used as x all through: at best 7 of 10, not nothing (2021 OL Q7(a)(iv) High Partial
    "Consistent incorrect mid interval values, finished correctly"; on 2025 HL Q4(c) it fails Step 1 of 4, and "3 steps
    correct" is High Partial, 7, by this outline's reading of the step scale) (both read);
- **Slip** (one wrong product in the total of f × x, a misread value): point it out once; ignore unless it repeats.
  Maths schemes take a slip off within the scale ("One error and finishes correctly" is high partial in 2023 OL Q4(b);
  "Apply a * for one incorrect MIV" is full credit −1 in 2025 HL Q4(c), read), so say what it would cost.
- One mistake is a hint, two a pattern (art. 19). A student who gets C2, C4 and `round-1` question 1 wrong by dividing by
  the number of columns, or by using the middle of the x values, has the frequency table wrong, not the mean: fix the
  root (art. 15) with `stat1-V9` f1 (the table unfolded into a list).
- Copybook and calculator: Bear can't see either. If a typed answer is wrong, he asks for the line before it (the total,
  the count, the ordered list) rather than guessing where it went wrong.

## Misconceptions targeted, with their refutations
There are no maths point MCQs and no Chief Examiner's Report in the repo (`01-candidates.md`), so every source is a
scheme line (read on its image), a pack's text, the novice critic (2026-12-14) or a guess. Rows the novice critic held
while walking through version 1 say so; the step in brackets after "novice critic" is a **version 1** id (see the id map
in the unsplit file's critique log). The "Where" column uses this lesson's ids.


| Misconception | Source | Refutation (what Bear shows) | Where |
|---|---|---|---|
| Taking the middle of an unordered list as the median | novice critic, 2026-12-14 (`round-1`); 2024 OL Q1(a) scheme makes ordering one of three items (read) | `check-2`'s wrong reply: order first (Statistics 1's `stat1-V6` f1) | `check-2`, `before` |
| (n + 1) ÷ 2 is the median, not its position | guess | `check-2`'s wrong reply: 3 is the position, the value there is 9 | `check-2` |
| The mode is the frequency, not the value | guess | `stat1-V9` f2 ("mode = 2 goals (not 4)") | C3, `round-1` 4 |
| There are always as many values below the median as above it | teacher critic, 2026-12-14 (stage 2b): version 2's own wording; C4's table has 9 below and 6 above | the rule by place in the list: "as many values come before it as after it"; equal counts only for different values (E2) | C4, E2, `before` |
| Frequency-table mean = average of the x values, or ÷ the number of columns | novice critic, 2026-12-14 (C1); 2023 OL Q4(b) scheme Low Partial "Some addition of numerator or denominator terms" (read) | C1's trap line; `stat1-V9` f1: the table unfolds into the long list | C1, C2, `round-1` 1, `close` |
| A value of 0 doesn't count in the total of f | novice critic, 2026-12-14 (C1) | `stat1-V9` f1: the 0 column ringed, "still counted" | C1, C2 |
| Median from a table = the middle of the x values | novice critic, 2026-12-14 (C3) | `stat1-V9` f3: the running total | C4, `round-1` 4, `close` |
| Using the ends of the groups instead of the mid-interval values | novice critic, 2026-12-14 (D1). It costs marks, not all of them: 2021 OL Q7(a)(iv) High Partial, 7 of 10, "Consistent incorrect mid interval values, finished correctly"; on 2025 HL Q4(c) it misses Step 1 of 4 (3 steps correct is High Partial, 7, by this outline's reading), and "min or max in the class" is a Low Partial example of work of merit (both read) | `stat1-V10` f1: dots slide to the middle | D1, D2, `round-1` 2 |
| A value on a boundary (50 in 40-50, 50-60) could go in either group | novice critic, 2026-12-14 (D2) | D1: "10-20 means at least 10 and less than 20" (printed on 2021 OL Q7(a), 2023 OL Q9(a), 2025 HL Q4(c), read); `stat1-V10` f1 | D1, `round-1` 2 |
| The grouped mean is exact | novice critic, 2026-12-14 (D2); pack "what": "It estimates the mean" | D1: exact values unknown | D1, D2 |
| Dividing a grouped total by the number of groups | guess | D2 note: ÷ the students | D2, `round-1` 2 |
| The estimated mean of grouped data is the median | 2023 OL Q9(a)(ii) scheme, Zero Credit "Mean = 83·7" (read); syllabus critic, 2026-12-14 | `stat1-V10` f3: the running total puts the 10th and 11th in one group; D3's trap line | D3, `round-1` 3 |
| A bare right answer always earns full marks | 2025 HL Q4(c) scheme, "Correct answer with no supporting work" under Low Partial (read) | `before` tap 3 | `before`, fix rule |
| A given mean is the missing value, or the known values are averaged | novice critic, 2026-12-14 (E1); 2024 OL Q1(b) scheme Low Partial "Correct relevant formula" (read) | `check-3`'s wrong replies: total = mean × how many (Statistics 1's E1, `stat1-V11`) | `check-3` |
| The unknown sits wherever it's listed; it goes below because the median is "in the middle"; or it may equal the median | novice critic, 2026-12-14 (E2); 2022 HL Q8(c) scheme High Partial "54 and 88, 56 and 86" (outline only) | `stat1-V12`: count each side; "all different" | E2, E2b, exam |
| Two unknowns with a fixed total are each half of it | learning critic, 2026-12-14 (guess) | `stat1-V13`: q shrinks to its least, p grows | E3, exam |
| A mean with two unknowns needs no equation: just guess values | teacher critic, 2026-12-14 (stage 2b); the exam's own scheme pays Mid Partial for the equation (outline only) | E3's worked line "6 + 9 + p + q = 40" and its half-done | E3, exam |

## Analogies, and facts not in the sources (for you, §4)
- **Analogies used:** the share-out (the pack's own words, "the mean shares the total out equally", from Statistics 1).
  The table unfolding into a list, the dots sliding to a group's middle and the bar split into p and q are drawing
  devices with no fact claim.
- **Facts used and where they come from.** There is no `content/maths/`. `maths-content.js` has one short maths22 note
  set (line 519 on): "Mean: x̄ = Σx / n (or Σfx / Σf for grouped data). Median: middle value when sorted. Mode: most
  frequent value"; "Range = max − min"; "Use midpoints of class intervals for mean …. Modal class = the class with the
  highest frequency". It agrees with the lesson; it calls Σfx/Σf the grouped formula though it is also the
  frequency-table one. The lesson does not teach the modal class: no bank part asks it (0 hits for "modal" in
  `maths-exam-questions.js`). One other line in the same block needs context: "For a sample: use (n−1) in the denominator" (see "Content
  errors").
  - **In the syllabus** (`spec-syllabus.pdf`, tables checked with `pdftotext -layout`): "work with different types of
    data: categorical: nominal or ordinal; numerical: discrete or continuous" (1.4) and "central tendency: mean, median,
    mode; variability – range" (1.6) are in the **Foundation-level** tables, with the same caveat as Probability 1's
    decision 7 (the OL/HL tables assume the Junior Certificate content). "Describe the sample (both univariate and
    bivariate data)" is in the **OL and HL** 1.6 table. So the syllabus is OL/HL evidence for univariate and
    bivariate only; for the types of data, the averages and the range the evidence is the tagged OL/HL exam parts.
  - **In the Formulae and Tables booklet** (p. 33, "Statistics and probability", read on the page image): "μ = Σx/n,
    from list of n numbers"; "μ = Σfx/Σf, from frequency table"; σ for a list and for a frequency table, both with n or
    Σf. Booklet p. 34, under "Sampling", prints s = √(Σ(x − x̄)²/(n − 1)) as "estimate of population standard deviation
    from sample". The booklet's own label for Σfx/Σf is the frequency table, which settles the `maths-content.js` wording
    above for this lesson.
  - **In the packs**: mode read off as the x with the biggest frequency; frequency-table mean and running-total median;
    mid-interval values and "estimate".
  - **On a paper or scheme** (read): the boundary notes (2021 OL Q7(a), 2023 OL Q9(a), 2025 HL Q4(c) questions); "Finds
    mid-interval values" as the first marked step (2025 HL Q4(c) scheme); the median of grouped data given as its group
    (2021 OL Q7(a)(iii), 2023 OL Q9(a)(ii)); working back from an even-count
    median (2022 OL Q3(a)(iii) and 2026 OL Q5(a)(iii) schemes); a table of percentages divided by 100 (2021 OL
    Q7(a)(iv)).
  - **A convention, not a rule:** "10-20 means at least 10 and less than 20" is printed on 2021 OL Q7(a), 2023 OL Q9(a)
    and 2025 HL Q4(c); not on 2015 OL Q9(b). D1 presents it as what papers usually print.
  - **Still in no source**, each needing a line in the pack's learn text before build: the median of an odd count of
    different values has equal numbers each side, and what that forces (E2; only the 2022 HL Q8(c) scheme, outline only,
    and the bank's worked solution say it; the even-count case has sources, above); one of two unknowns with a fixed
    total is greatest when the other is least (E3; only the 2022 HL Q8(c) scheme, outline only).

## Ids used (checked in the repo, 2026-12-14)
- Lesson `maths-statistics-2`: not in `lessons/index.js` (0 hits). Chapter `maths22` in `skills.json`.
- Skills: `stat-averages` (JC, 1.6, needs `num-order-operations`; continued from Statistics 1), `stat-grouped-mean` (OL,
  1.6, needs `stat-averages`). The opening checks test `stat-averages` itself, as taught in Statistics 1 (B1, B2, E1).
  Later owners named here: `stat-distribution-shape` (Statistics 4), `stat-outlier-effect` (Statistics 6) (`skills.json`
  and `series.json`, read 2026-12-14).
- Packs read: `maths-skills/stat-averages.js`, `.more.js`; `stat-grouped-mean.js`, `.more.js`. Learn whiteboards
  `pipeline/requirements/maths/learn/out/B76.json`, `B77.json`.
- **Past parts already walked** for these skills (packs and older lessons `L19.json`, `L20.json`), none used as a
  question here: 2015 OL Q9(b)(i); 2021 OL Q7(a)(iii), (a)(iv); 2025 HL Q4(c).
- Bank parts used, with images (all present, `ls` 2026-12-14):
  - `maths-pp-2022-higher-p2-q8` (c), 10 marks: crop source `exam-images/maths/2022/higher-p2-q8-3.webp` (982 × 576,
    read; the new crop rows 300-576 checked in the scratchpad), scheme `higher-p2-q8-ms-2.webp` (read again for version
    2). The exam.
  - `maths-pp-2023-ordinary-p2-q4` (b), 10 marks: crop `exam-images/maths/2023/ordinary-p2-q4-2.webp` (980 × 245, read),
    scheme `ordinary-p2-q4-ms-2.webp` (read). `C2`.
  - Read for sources only: `exam-images/maths/2025/higher-p2-q4-c.webp` (the boundary note) and
    `higher-p2-q4-ms-2.webp` (the (c) scheme: "Finds mid-interval values", "min or max", "integer-valued", "Correct answer
    with no supporting work"), both read for version 2, the scheme again for version 3.
  - Read for version 3 (stage 2b checks): `exam-images/maths/2021/ordinary-p2-q7-a.webp`, `-ms-1.webp`, `-ms-2.webp`
    (D1, D2, D3); `2023/ordinary-p2-q9-a.webp`, `-ms-1.webp` (D1, D3); `2026/ordinary-p2-q5-1.webp`, `-ms-1.webp` (Statistics 1's
    B4b, E2, open decision 3); `2026/higher-p2-q1-ms-1.webp` (the range * line, Statistics 1's B4b and the fix rule); `2025/ordinary-p2-q6-2.webp`, `-ms-1.webp` (open decision 3); `2022/ordinary-p2-q3-1.webp`,
    `-ms-1.webp` (E2); `2024/higher-p2-q1-ms-1.webp` again (bare answers); `2015/ordinary-p2-q9-b.webp`, `-ms-1.webp`,
    `-ms-4.webp` again; `2024/ordinary-p2-q1-1.webp`, `-2.webp`, `-ms-1.webp` again; `2023/ordinary-p2-q4-2.webp`,
    `-ms-2.webp` again; `2022/higher-p2-q8-ms-2.webp` again. Tags from `skill-tags.json`; `series.json`, `series.md`
    line 46, `skills.json`; `maths-exam-info.js` lines 9, 117, 326, 330; `maths-content.js` lines 519-540; syllabus 1.6
    (pdftotext).
  - Read for stage 2c (the skeptic's checks, 2026-12-14): the Formulae and Tables booklet
    `pipeline/resources/physics/formulae-and-tables.pdf`, PDF pages 34 (statistics contents), 35 (printed p. 33) and 36
    (printed p. 34) as page images; the syllabus `relevant-resources/syllabi/maths.pdf` by `pdftotext -layout` (the
    Foundation and OL/HL Strand 1 tables, and the "listed separately" line); `skill-tags.json` and the bank text of every
    maths22 part, searched for "range"; `exam-images/maths/2018/ordinary-p2-q7-1.webp`, `2019/ordinary-p2-q7-1.webp`,
    `2020/higher-p2-q8-e.webp`, `2022/ordinary-p2-q4-2.webp`, `2024/higher-p2-q1-ms-1.webp`, `2026/higher-p2-q1-ms-1.webp`
    (the range parts); `2024/ordinary-p2-q1-2.webp`, `-ms-1.webp` (open decisions 3 and 14); `2023/ordinary-p2-q4-ms-2.webp`
    and `2015/ordinary-p2-q9-ms-4.webp` (open decision 14).
  - Read to rule out: `exam-images/maths/2024/higher-p2-q1-ms-1.webp`; bank entries for 2019 HL P1 Q6(a)(ii), 2025 HL
    Q4(a)-(c), 2022 HL Q8 (all parts); paper `exam-images/maths/2017/ordinary-p2-q9-1.webp` (the mistag).
  - **Not opened:** 2025 HL Q4 `-ms-1`; the schemes of 2016 OL Q5(a), 2018 OL Q7(c)-(d), 2019 OL Q7(b)-(c) and 2020 OL
    Q8(a)(iii).
- New, not yet in the repo: visual id `stat1-V16`, and `stat1-V9`, `V10`, `V12`, `V13` (taken over from the unsplit
  lesson; open decision 17 on their prefix), the `stat-` CSS classes (none exist; 0 hits for `.stat-` in
  `bear-chat.css`), `lessons/img/stat1-2023-q4b.webp`, `lessons/img/stat1-2022-q8c.webp`.

## Content errors and gaps found on the way (to fix at source after sign-off)
- **Split `stat-averages` in `skills.json`** (new, for sign-off). The skill now runs across Statistics 1 (lists, the
  range, the mean-to-total move, a list from its averages and range) and Statistics 2 (frequency tables, the median's group,
  working back from a median, two unknowns). `series.json` covers it with this lesson's `continues`, so the checker
  passes; at sign-off, split the skill in two (for example a list skill and a tables-and-working-back skill), retag its
  parts in `skill-tags.json`, and drop the `continues` entry.
- **Learn tip B77 cites the wrong part.** "The question tells you to use mid-interval values. Do it: using the group
  ends loses the marks." cites 2015 OL Q9(b)(i) with the quote "using mid-". That quote is the question's wording; the
  2015 scheme (`ordinary-p2-q9-ms-4.webp`, read) has only "Work of merit", "Correctly calculates Σfx and fails to finish"
  and "Finishes Σfx/Σf = Δ/500 (with only one error)". Version 2 said the advice holds; it overstates the cost. Using the group
  ends consistently and finishing earns High Partial, 7 of 10, on 2021 OL Q7(a)(iv) ("Consistent incorrect mid interval
  values, finished correctly", `exam-images/maths/2021/ordinary-p2-q7-ms-2.webp`, read), and on 2025 HL Q4(c) it misses
  Step 1 of 4, where "min or max in the class" is only an example of Low Partial work of merit (read). The tip should
  say "costs marks" (at best 7 of 10) and cite `maths-pp-2021-ordinary-p2-q7#(a)(iv)` and
  `maths-pp-2025-higher-p2-q4#(c)`.
- **One line in `maths-content.js` maths22 needs context** (lines 519-540, read), to fix before Statistics 5 cites it.
  "Measures of spread" gives "Standard deviation σ = √(Σ(x − x̄)² / n). … For a sample: use (n−1) in the denominator".
  The booklet prints σ with n "from list of n numbers" (p. 33), and prints s = √(Σ(x − x̄)²/(n − 1)) separately, under
  "Sampling", as the "estimate of population standard deviation from sample" (p. 34). So the n − 1 line is not off the
  course, but in a descriptive-statistics note with no context it reads as if every sample's σ uses n − 1. Reword it
  to say which is which, citing booklet pp. 33-34. (Version 3 called this line, and "Histogram: area proportional to
  frequency", off the course. Both rested on syllabus lines that are wrong evidence: "histograms (equal intervals)" is
  in the 1.6 **Foundation level** table, and with equal intervals area is still proportional to frequency, so the
  histogram line is not contradicted. That error is withdrawn.)
- **The facts listed under "Still in no source"** are missing from the maths sources.
- **`stat-grouped-mean` has no unwalked past part**, so the chapter test (§19) must test it with new questions.

## Needs that don't exist yet
- The 5 visuals, the `stat-` classes in `bear-chat.css` (dark-theme colours, version bumps; shared with Statistics 1),
  the copy of the 2023 crop and the new 2022 crop.
- A registry entry: `LESSONS["maths-statistics-2"] = { subject: "maths", title: "Statistics 2: Averages from tables,
  and working backwards", chapter: "maths22", minutes: 27, … }` (26.5, a guess), after Statistics 1 (§16).
- Voice: every line recorded with Imogen once the text is agreed.
- `tests/lessons.test.cjs` has no maths case and was not run (there is no build). Whether it accepts a scale-marked exam
  note ("out of 10" with levels, not mark points that add up) is not checked.
- Tap counts and words per tap are not counted at outline level. The steps most likely to pass §7's 6 taps or 60 words
  are C1 (f and x, and the μ = Σfx ÷ Σf line), C4, E2 (with the even-count tap), D2 and E3: check them first at build.
  C1's say is about 217 words by script (split review), so it needs at least 4 taps at build (the list idea, the
  worked mean, the trap, the μ and booklet line), and its 0.5 minutes, a guess, probably runs long.
  `before` is counted: six taps of 46, 56, 55, 31, 35 and 54 words. C1's μ tap is 33 words with the booklet sentence.
- Note lengths at build against §11's 1,200: `round-1`'s note (about 959 raw as written after the split review, about 823 with short models; see the step), D2's,
  E3's (raw counts in the unsplit file's stage 2b and 2d logs), and the exam note (774 by `node`).

## Open decisions for you
1. **Length: decided by you, 2026-12-14: split.** The unsplit lesson was about 45 minutes. This half is about 26.5 (a
   guess; 25.5 before the split review added `E2b`), Part 1 about 17 and Part 2 about 9.5; Statistics 1 is about 30.5.
2. **The ending tests averages only.** 2022 HL Q8(c) (default) is the one clean, unwalked Higher Level part. Teach C
   (tables) and Teach D (grouped mean) are checked only by their steps and `round-1`. Or end on 2025 HL Q4(c), 10
   marks, the grouped mean with an unknown frequency: it covers D (and Statistics 1's B), but it is already walked in
   `stat-grouped-mean.more.js` and `L20.json`, and needs a fraction equation not taught here. If it were chosen, the
   citations of 2025 HL Q4(c) before the exam (`before` taps 3 and 6, the D1 and D2 source lines) would have to go
   (§12). For
   Ordinary Level, see decision 3.
3. **A Higher Level ending for this lesson** (unsplit decision 4, adapted). The skills are Junior Cycle and Ordinary
   Level, and 29 of the 37 tagged parts for this lesson are Ordinary Level (`check_lesson_series.cjs`, HL 8 / OL 29); the
   ending is a 10D reasoning part. Keep it (default, as §12 says, until the level question in §18 is settled), or give
   Ordinary Level students an OL ending (not built)? The unsplit outline's two candidates were 2025 OL Q6(b), now
   Statistics 1's exam (forced there), and **2026 OL Q5(a)(ii),(iii)**, 10D (0, 3, 5, 8, 10): the median of 7 guesses,
   then what must be true of an eighth guess that makes the median 16. The latest paper, close to E2's even-count tap
   (it asks where an added value must fall, not for a middle value), walked nowhere; the unsplit teacher critic named it
   the leading candidate (details in "Branches"). If chosen, add the even-count case in decision 4 to
   `round-1` as question 5 (question 3 is now D3's only solo check, split review). Which, if either?
4. **Guided practice and marked rounds before the exam** (unsplit decision 5). E3 makes the student write its equation
   (14 + 18 + 25 + a + b = 100), because the exam's scheme pays Mid Partial for "Correct equation in S and M"; the exam
   still asks the student to find the lower limit from the median and join it to E3's move. Keep E3 as it is (default),
   go back to the unsplit version 2's E3, or drop it? Separately, the split leaves two Sonnet markings (`round-1` and the
   exam) and no solo check of E2, E2b or E3 (E2b, added in the split review, is half-done), as in the unsplit lesson, whose `round-2` never tested them either. Default: no
   second round. Or add a `round-2` after E3 (2 minutes and one more Sonnet marking, about 28.5 minutes), with the
   unsplit syllabus critic's even-count question, already checked: "The numbers 3, 5, 9, 12 and 15 have a median of 9.
   One more number, x, is added, and the median of the six numbers is 10. Find x. Give a whole number." (model x = 11:
   (9 + 11) ÷ 2 = 10, and no other x works; traps: 10 sets x equal to the median; 20 stops at 9 + x = 20). It would be
   the only check on E2's even-count tap.
5. **Typed working on the exam.** The scheme puts "55 and 87 with insufficient supporting work" at 8 of 10. Default now:
   the equation (or S + M = 142) typed with 55 and 87 earns 10; bare 55 and 87 earn 8. Or require a typed reason that
   both scores are above 54 for 10 (version 1's default), or accept bare correct answers as 10, since the copybook can't
   be seen?
6. **Calculators.** Default: teach the written method (total ÷ how many), allow the calculator for the division, and have
   Bear ask for the two totals. Or teach the statistics mode for a mean? Models differ (key presses can't be given
   generally), and many schemes accept a correct answer without work, though not all (see "What this version settles").
7. **The Formulae and Tables booklet.** Checked (stage 2c): the booklet is in the repo,
   `pipeline/resources/physics/formulae-and-tables.pdf`, and p. 33 ("Statistics and probability", PDF page 35, read on
   the page image) prints "μ = Σx/n, from list of n numbers" and "μ = Σfx/Σf, from frequency table". (Version 3 said
   the repo had no copy; that was wrong.) The app's own advice is to use it: "The Formulae and Tables booklet is handed
   out in the exam: learn where each formula sits so you don't burn time hunting" (`maths-exam-info.js` line 117; line
   9 says it is handed out). **New default: the booklet lines are in.**
   - C1's μ tap ends "Your Formulae and Tables booklet prints this formula on page 33, as the mean from a frequency
     table." (the tap is 33 words);
   - `stat1-V9` f1 labels the μ line "Formulae and Tables, page 33: from frequency table", and prints the booklet's
     list line above it, smaller, "μ = Σx ÷ n: from list of n numbers";
   - `before` gains a tap 5, the booklet habit: "Copy the mean formula from page 33 of your Formulae and Tables
     booklet as your first line: the one labelled 'from list of n numbers' for a list, or 'from frequency table' for
     a table." (35 words by script).
   **Changed in stage 2d.** Stage 2c's habit, inside tap 4, said "Copy the mean formula from page 33 …" with no data
   type, while the lesson named only the table formula and the exam part straight after `before` is a list mean (2022
   HL Q8(c), whose scheme pays for the total and the equation, not a formula line). The default now names both lines
   by the booklet's labels and says which data each fits. Joined to tap 4 that came to 66 words, over §7's 60, so it
   is its own tap; `before` stays one `next` step. A formula line does earn something on one list part: 2024 OL
   Q1(b)'s Low Partial is "Correct relevant formula" (`2024/ordinary-p2-q1-ms-1.webp`, read). Choose one:
   - (i) **both lines, by the booklet's labels** (default: tap 5 as above, 35 words; `stat1-V9` f1 prints the list
     line);
   - (ii) **the table only**: tap 5 is "For a frequency table, copy the formula labelled 'from frequency table' on page
     33 of your Formulae and Tables booklet as your first line." (24 words); `stat1-V9` f1 drops the list line;
   - (iii) **no habit**: no tap 5; C1's booklet sentence and `stat1-V9` f1's table-line label stay, and f1 drops the
     list line.
   No step is added under any of them (a tap is not a step), so the minutes don't change. You can still decline the
   booklet altogether: all the lines come out, and the taps say nothing about it. One thing not checked: that the booklet handed out in June 2027 has the same page
   numbers (the physics file says this is the edition the 2025 sample papers cite). If that is in doubt, the lines can
   say "the Statistics and probability page" instead of "page 33". Keep them?
8. **How to count a real past part used as a teaching step** (unsplit decision 2). Default: 0.5 a mark, like the exam,
   so C2 is 5 minutes. Probability 1 kept its typed real parts at 1 minute. At 1 minute, this lesson would be about 22.5
   minutes, teaching 12.5 (56%).
9. **Ordinary Level parts in the teaching** (unsplit decision 9). `C2` (2023 OL Q4(b)) is an OL part. §12 says Higher
   Level parts until the level question is settled, but no unwalked HL part does this step on its own. Keep it
   (default), or replace it with an invented question in the same style (which would also shorten the lesson by about
   4 minutes under decision 8)?
10. **One fix reserve** (unsplit decision 13, adapted). The unsplit lesson put its second fix after `round-2`, before the
    exam. Here the one fix sits after `round-1` (the unsplit `round-2`), before `half`; §6 allows two fixes. Default: one.
    A second, after E3, would make the lesson 28.5 minutes, teaching 18.5 (65%). Agree?
11. **Sources for the facts in no source** (§4): add them to the packs' learn text first (default), or drop them where
    possible?
12. **Worked example first, or a copybook attempt first?** This outline shows a worked example, then a half-done one,
    then the student alone (art. 9). The older maths skill lessons ask the student to try the problem in the copybook
    before the walkthrough (memory note maths-skill-teaching). Default: worked first. Or, a middle way: on C2
    the student tries in the copybook before Bear's first tap?
13. **Coloured terms.** The skill lessons keep a term in one colour from line to line (KaTeX classes). The lesson player
    has plain-text taps only. Default: the pictures colour f, x and f × x the same way every time, and the taps don't.
    Or wait for KaTeX in the player?
14. **How a maths note gives the marks** (unsplit decision 17; `01-candidates.md`, "How a Maths lesson differs" and
    "Brief problems found"). LESSONS.md §10 says to list the scheme's mark points word for word and the test checks that
    they add up to N. Maths schemes mark on levels with * penalties. Here the exam note (10D (0, 3, 5, 8, 10)) says
    "award only 0, 3, 5, 8 or 10" and gives the scheme's Low, Mid and High Partial lines; C2's note gives Low and High
    Partial (10C (0, 4, 6, 10)). Proposed rule for maths: a note gives the scale, quotes the partial-credit lines its
    scale has word for word, tells Bear to award only those scores, and says how a * (−1) applies; §10's additive rule
    and the test's "marks add up to N" are replaced for maths. Statistics 1's open decision 10 asks the same. Agree?
15. **Whole-number groups for measured data (new, stage 2d).** 2025 HL Q4(c)'s scheme says "No penalty if data is
    assumed to be integer-valued, i.e., intervals treated as 24 − 29, 30 − 35", for ages, even though the paper prints
    "at least 24, and less than 30" (both read). Stage 2d took the matching accept line out of the unsplit `round-2` question 2,
    because fish lengths are measured (Statistics 1's A3 teaches length as continuous) and the question prints "at least 20 and less
    than 30". D2's note still accepts 59 for the students' masses (groups read as 40-49, mid-values 44.5 …), since D2's
    prompt prints no boundary meaning. But masses are measured too, and D1 has just taught "10-20 means at least 10
    and less than 20". Default: keep D2's accept line, as a half-done teaching step where leniency costs little. Or
    treat 59 as a wrong-groups slip in D2 too ("If 59, they read the groups as 40-49: these groups mean at least 40
    and less than 50, so 45"), so measured data is never read as whole numbers anywhere in the lesson?
16. **No order-of-operations check here** (new). The unsplit `check-1` (2 × 5 + 3 × 4, closing "Every frequency table
    today multiplies before it adds") stayed in Statistics 1, as the one prerequisite `skills.json` lists, though the
    tables that multiply before they add are now here. Default: this lesson's checks test Statistics 1's mean, median and
    mean-to-total move, as the split brief asked. Or swap `check-2` (the median) for the order-of-operations check?
17. **Visual ids** (new). The pictures taken over keep `stat1-V9`, `V10`, `V12`, `V13`, and the new hook picture is
    `stat1-V16`, so the logs read true. Keep the `stat1-` prefix for the whole Statistics 1-2 set (default), or rename
    this lesson's to `stat2-` at build?
18. **The new text** (new, unreviewed): `intro`, the three checks, the hook, `half`, `before` tap 2 and `close`. The hook
    uses C1's goals, so C1 answers it, but C1 is copied word for word and doesn't say so. Default: leave C1 as it is
    (`close` ties back). Or add one tap to C1 at build: "That's the team from the start: 1.4, less than 2."?

## Split log
The unsplit outline is `drafts/lessons/maths/maths-statistics-1-outline-v3-unsplit.md` (unchanged); the other half is
`maths-statistics-1-outline.md`.

### Where every unsplit step went

| Unsplit step | Now in | Changed |
|---|---|---|
| `intro` | Statistics 1 | scope sentence changed |
| `check-1` | Statistics 1 | closing sentence changed; its not-built branch changed |
| `check-2` | Statistics 1 | word for word |
| `check-3` | Statistics 1 | source line: E3 → E1b |
| `A0` (families) | Statistics 1 | word for word |
| `A1`-`A4` | Statistics 1 | word for word |
| `A5` (optional) | Statistics 1 | "Statistics 6" → "Statistics 7" |
| `B1`-`B4`, `B5`, `B6` | Statistics 1 | word for word |
| `B4b` | Statistics 1 | source line swap (2026 OL Q5(a)(i) → 2024 OL Q1(a)(iii), with its scale "5C (0, 2, 3, 5)"); "Statistics 4" → "Statistics 5"; its picture `stat1-V14`'s values 4, 9, 15, 6, 11 → 4, 8, 15, 5, 13 (split review) |
| `round-1` | Statistics 1 | word for word |
| Fix reserve, Part 1 | Statistics 1 | word for word |
| `half` | Statistics 1 | second sentence rewritten |
| `C1`-`C4` | Statistics 2 | `C2`, `C3` word for word; `C1` one open-decision number (8 → 7); `C4` one odd-count line added (split review) |
| `D1`-`D3` | Statistics 2 | `D2`, `D3` word for word; `D1`'s group 50-60 kg → 80-90 kg (split review) |
| `E1` | Statistics 1 (moved into its Part 2) | word for word |
| `E2`, `E3` | Statistics 2 | source lines name B2 and E1 as Statistics 1's; E3's prompt reworded (split review) |
| `round-2` | Statistics 2, as `round-1` | renamed; question 5 (types of data) dropped; note recounted; question 3 replaced by a D3 question and two question 4 traps added (split review) |
| Fix reserve, Part 2 | Statistics 2, as "Fix reserve, Part 1" | now after `round-1` |
| `before` | both | Statistics 1: taps 1-4 word for word, tap 5 dropped, a new tap 5 (split review). Statistics 2: taps 3, 4, 5 word for word; tap 2 new (reworded in the split review); tap 1 cut by one sentence and tap 6 new (split review) |
| (new) `E1b` | Statistics 1 | new in the split; half-done replaced, rule lines and title changed (split review) |
| (new) `E2b` | Statistics 2 | new in the split review |
| `exam` (2022 HL Q8(c)) and its note | Statistics 2 | word for word; "The exam" section's reasoning lines updated |
| `close` (families) | Statistics 1 | word for word (see below) |
| 15- and 5-minute versions | both, cut in two | Statistics 1 keeps the 5-minute version word for word |

Dropped: nothing whole. Inside steps, only the unsplit `round-2` question 5 (classify a Higher Level grade, Statistics 1 content) and the unsplit `before` tap 5 in Statistics 1 (it pointed to a picture now in Statistics 2) are dropped. The four critique logs stay in the unsplit file.

### New text in this lesson (unreviewed)
- Split review (2026-12-14): step `E2b`, `before` tap 6 and tap 2's new wording, `round-1` question 3 (runners) and the
  new traps, C4's odd-count line, D1's group, E3's prompt, the hook's new benchmark (2), and the other changes in
  "Review log (split)".
- `intro` (written for this lesson; no `short` button).
- `check-1`, `check-2`, `check-3`: three unscored checks on Statistics 1's mean, median and mean-to-total move, with new
  numbers, their replies, closing sentences, source lines and a not-built branch line.
- `A0` "The mean number of goals": the hook, asked directly (more than, less than or exactly 2, the most common score;
  it was 1.5, halfway between 0 and 3, until the split review, which found 1.5 is this table's median, worked in C4),
  its note and visual `stat1-V16`.
- `half`; `before` tap 2; `close` "Back to the goals" (a fresh table: mean 2.2, median 2.5).
- The header, "Decisions carried over" 1-8 and 11, "What this version settles" (order, half break, ending), "What
  changed", the length readings, "Optional steps", the 15- and 5-minute versions, the Level branch's closing lines, the
  facts lines, the Ids, Content errors and Needs lines on the split, and open decisions 1, 3, 4, 8-10, 14, 16-18.

### What the brief asked for and what was done instead
- **A second marked round after E3:** not added by default. The unsplit `round-2` never tested E2 or E3 either, and the
  lesson is inside §3's 25-30 minutes without one. Open decision 4 offers it, with the already-checked x = 11 question.
- **The marked round:** question 3 (a mean back to a total) was kept at first, though Statistics 1 teaches the move.
  The split review replaced it with a D3 question, since it repeated a Statistics 1 question and D3 had no solo check.
  Question 5 (types of data) is dropped.
- **`close`:** new, because the hook is new (see Statistics 1's log for why the unsplit `close` went there).

### Open decisions: unsplit number → here
1 (length) → 1, decided. 3 → 2. 4 → 3. 5 → 4. 6 → 5. 7 → 6. 8 → 7. 2 → 8. 9 → 9. 13 → 10. 14 → 11. 15 → 12. 16 → 13.
17 → 14. 18 → 15. New: 16-18. Unsplit 10, 11 and 12 are Statistics 1's (its 5, 6, 7).

### Changed lines in copied text (each made false by the split, or a renumbered cross-reference)
- `before`: tap 2 was "The mode is a value, never a frequency. The range is one number, the largest value minus the smallest, never an interval like 'from 4 to 15'." (the range is Statistics 1). At the split it became "The mode is a value, never a frequency: in a table, it is the x with the biggest f, not the f. From groups, give the group that holds the median, or one value in it if the question says estimate." (41 words); the split review reworded its second half (56 words, see the step). At the split taps 1, 3, 4 and 5 were word for word; the split review then cut one sentence from tap 1 and added tap 6 (see "Review log (split)").
- Marked round: the unsplit `round-2` is now `round-1` (title "Marked round 1", box "Round 1"), 4 questions. Question 5 (classify a Higher Level grade, Statistics 1 content) and its model and two note conditions are dropped; at the split, questions 1-4, their models and the other conditions were word for word and the note was about 810 raw. The split review replaced question 3 and its condition (now a D3 question), added two question 4 conditions, and recounted the note by script (about 959 raw; see the step and "Review log (split)").
- misconception row (unsplit line 1000): "`stat1-V6` f1: the blocks slide into order first" → "`check-2`'s wrong reply: order first (Statistics 1's `stat1-V6` f1)"
- misconception row (unsplit line 1001): "B2's worked line: position 4, value 6" → "`check-2`'s wrong reply: 3 is the position, the value there is 9"
- misconception row (unsplit line 1003): "`stat1-V7` f1 ("3 is how often, not the mode"), " → "(removed)"
- misconception row (unsplit line 1017): "E1's trap line; `stat1-V11`: mean × how many = total" → "`check-3`'s wrong replies: total = mean × how many (Statistics 1's E1, `stat1-V11`)"
- Misconception table: rows kept whose "Where" is in this lesson, with "Where" cut to this lesson's steps and `round-2` read as `round-1`; the list-median, position and mean-to-total rows now point to this lesson's checks.
- unsplit lines 81-84: "C2 a real part half-done, `round-2` alone;" → "C2 a real part half-done, `round-1` alone;"
- unsplit lines 81-84: "C4 worked then half-done (median), `round-2` alone;" → "C4 worked then half-done (median), `round-1` alone;"
- unsplit lines 81-84: "D2 worked then half-done, `round-2` alone;" → "D2 worked then half-done, `round-1` alone;"
- unsplit lines 91-101: "8. **Plain-text" → "9. **Plain-text"
- unsplit lines 91-101: "9. Copybook" → "10. Copybook"
- unsplit lines 103-113: "11. No coursework" → "12. No coursework"
- unsplit lines 103-113: "12. Calculators" → "13. Calculators"
- unsplit lines 103-113: "13. Every typed" → "14. Every typed"
- unsplit lines 130-132: "The hook and B1 teach it;" → "Statistics 1's hook and B1 teach it;"
- unsplit lines 336-347: "in C2, E1 and the exam note." → "in C2 and the exam note (and E1's in Statistics 1)."
- Fix reserve: the unsplit "Fix reserve, Part 2 … one fix after `round-2`" is now "Fix reserve, Part 1 … one fix after `round-1`" (the same round, renamed; it now comes before `half`).
- `E2` source line: "B2's position rule" is now "Statistics 1's B2 position rule".
- `E3` source line: "E1's total = mean × how many" is now "Statistics 1's E1: total = mean × how many".
- "The exam", why this part: E1 and B2 are named as Statistics 1's.
- "The exam", rule-outs: "the range (taught here in B4b)" is now "taught in Statistics 1's B4b".
- "The exam", different case: E1 named as Statistics 1's.
- "The exam": `round-2` question 3 was renamed `round-1` question 3 at the split; the split review then replaced that question, so both mentions are gone.
- unsplit lines 831-895: "E2 teaches the exam's lower-limit step, E1 its mean-to-total step," → "E2 teaches the exam's lower-limit step, Statistics 1's E1 its mean-to-total step,"
- "The exam", guided practice: the list median and mean-to-total steps are named as Statistics 1's, with this lesson's checks (and, at the split, its round's question 3, removed in the split review).
- "The exam", weakness: the tagged-part count is now this lesson's (29 of 37 OL, was 31 of 39 for the unsplit lesson), and "none of Teach A or D" is now "none of Teach C or D".
- unsplit lines 831-895: "Statistics N" cross-references renumbered (old 2-6 are now 3-7)
- unsplit lines 929-932: "(decision 13)" → "(decision 14)"
- unsplit lines 938-945: "If chosen, `round-2` question 3 becomes the even-count case in open decision 5." → "If chosen, `round-1` question 3 becomes the even-count case in open decision 5." (The split review then changed it to "add the even-count case … to `round-1` as question 5", since question 3 is now D3's only solo check.)
- unsplit lines 938-945: "2020 OL Q8(a)(iii) is E1's twin" → "2020 OL Q8(a)(iii) is Statistics 1's E1's twin"
- unsplit lines 971-978: "C2, C4 and `round-2` question 1" → "C2, C4 and `round-1` question 1"
- unsplit lines 981-985: "(see the id map in the critique log)" → "(see the id map in the unsplit file's critique log)"
- unsplit lines 981-985: "The "Where" column uses version 2 ids." → "The "Where" column uses this lesson's ids."
- unsplit lines 1047-1053: ""Range: 15 (23 − 8)" (2026 OL Q5(a)(i));" → ""
- unsplit lines 1154-1163: "Statistics N" cross-references renumbered (old 2-6 are now 3-7)
- unsplit lines 1209-1214: "3. **The ending" → "2. **The ending"
- unsplit lines 1209-1214: "Teach A (data types) and Teach D (grouped mean) are checked only by their steps and rounds." → "Teach C (tables) and Teach D (grouped mean) are checked only by their steps and `round-1`."
- unsplit lines 1209-1214: "see decision 4." → "see decision 3."
- unsplit lines 1242-1277: "6. **Typed working" → "5. **Typed working"
- unsplit lines 1242-1277: "7. **Calculators.**" → "6. **Calculators.**"
- unsplit lines 1242-1277: "8. **The Formulae" → "7. **The Formulae"
- unsplit lines 1304-1312: "14. **Sources" → "11. **Sources"
- unsplit lines 1304-1312: "15. **Worked example" → "12. **Worked example"
- unsplit lines 1304-1312: "on C2 and E1 the student tries" → "on C2 the student tries"
- unsplit lines 1304-1312: "16. **Coloured" → "13. **Coloured"
- unsplit lines 1324-1332: "out of `round-2` question 2" → "out of the unsplit `round-2` question 2"
- unsplit lines 1324-1332: "18. **Whole-number" → "15. **Whole-number"
- Added in the split review (the verifier found these, left out of the first list):
  - open decision 2: "it covers D and B" → "it covers D (and Statistics 1's B)"; its list of 2025 HL Q4(c) citations now names `before` taps 3 and 6;
  - open decision 15: "(A3 teaches length as continuous)" → "(Statistics 1's A3 teaches length as continuous)";
  - `before`'s header: "tap 5 is open decision 8's default" became "tap 2 is new in the split; tap 5 is open decision 7's default" at the split, and the split review rewrote it again for six taps.
- Open-decision numbers inside copied text are renumbered to this file's list (map above).

## Review log (split)
Review of the split, 2026-12-14 (verifier, teacher and novice critics). The file before these fixes is
`/private/tmp/claude-501/s/237342769025/scratchpad/stats2-pre.md`. Each finding was re-checked against the repo before
it was applied. Minutes are guesses at §6's rates. **The lesson is now 26.5 minutes (was 25.5), teaching 16.5 (62%)**,
because of the new step `E2b` (finding 10); every minute figure in this file was recounted.

| # | Sev. | From | Step | Finding | What I did, and what I opened |
|---|---|---|---|---|---|
| 1 | must | verify | "What changed" | "Word for word" list contradicts the Split log | Held (`split_check.py` re-run after all fixes). Rewritten from that run: word for word `C2`, `C3`, `D2`, `D3`, the fix reserve and the exam; logged changes for `C1`, `C4`, `D1`, `E2`, `E3`, `round-1` and `before`. The header now points to this log. |
| 2 | must | verify | 15-minute version | Header leaves out C4 and check-3 | Held (unsplit lines 897-909 read). Now "with C4, E2 and E3 added, and `check-3` in place of `check-1`". |
| 3 | must | verify | open decisions 2, 15 | "covers D and B", "(A3 teaches …)" point to steps not in this lesson | Held. Now "covers D (and Statistics 1's B)" and "(Statistics 1's A3 teaches …)"; both added to "Changed lines". Also renamed two bare `B4b`s in the Ids section. |
| 4 | must | verify | Split log | `before`'s header change missing from "Changed lines" | Held; added, with decisions 2 and 15. The destination table (in both files) now records the review's changes. |
| 5 | must | teacher | `A0`, `stat1-V16`, `close` | The benchmark 1.5 is this table's median (C4 works it), so the hook sets up a right median as a wrong answer; and 1.4 against 1.5 is a coin toss | Held (script: mean 1.4, median 1.5, mode 2). Benchmark is now 2: "2 goals was the most common score. Is the team's mean … more than 2, less than 2, or exactly 2?" (the reviewer's "Most matches had 2 goals" is false, 4 of 10, so not used). Model "less than 2". `stat1-V16` labels 2 "the most common score"; `close` says "1.4, less than 2, because the 0-goal and 1-goal matches pull the total down"; open decision 18's proposed tap and the New text line updated; `A0` taken out of the "average of the x values" misconception row, which the hook no longer targets. C1 is unchanged. |
| 6 | should | teacher | `round-1` question 3 | D3 has no solo check (the reviewer also said it repeated Statistics 1's 15-minute half-done word for word; it used the same numbers in other words, and that version is not built) | Held (`exam-images/maths/2023/ordinary-p2-q9-ms-1.webp` opened: (a)(ii) 5C (0, 3, 4, 5)). Replaced by the reviewer's runners question (running total 5, 17, 26, 30; 15th and 16th in 20-30; estimated mean 29, all by script), with traps for 15.5 and 29. Propagated to "What changed", "Which numbers", the fade (decision 7), "The exam" (two places), the misconception "Where" cells, open decision 3 and the Level branch (the even-count case would now be added as question 5, not swapped for 3), and the brief log. Not opened: `2021/ordinary-p2-q7-ms-1.webp`. |
| 7 | should | teacher | `before` | Tap 1 teaches an explanation this lesson doesn't; nothing covers E2 or E3 | Held (`exam-images/maths/2025/higher-p2-q4-ms-2.webp` opened: Step 3 "Writes an equation in k"). Tap 1 loses "To explain a median, use the question's people and numbers." (46 words). New tap 6 (54 words by script, not the reviewer's 48; it quotes the scheme as 'Writes an equation', leaving out "in k"), citing 2025 HL Q4(c), not the 2022 paper (§12); open decision 2's list of 2025 HL Q4(c) citations now includes tap 6. Six taps is §7's most. I did not re-open the 2022 HL Q8 scheme. |
| 8 | minor | teacher | `before` tap 2 | Leaves out where the marks go for an estimated median | Held (2023 OL Q9(a)(ii): the interval alone is High Partial, "Gives answer as 90" Low Partial). Reworded to the reviewer's text; 56 words by script (the reviewer's "about 50" was low). |
| 9 | minor | teacher | `round-1` question 4 | No trap for its median | Held (script: running total 6, 10, 13, 15; median 1, mode 0). Added "If 4's median is 8, that's the position; if 2.5, halfway between 0 and 5 days". **Note length recounted by script:** models as written 313 and conditions 644, about 959 raw, about 1,200 with the wrapper, at §11's limit; the step now says to give short models at build (177 characters), about 1,060 with the wrapper. The earlier "about 810" was low. |
| 10 | should | novice | exam vs `E2` | Two unknowns on one side of a median is new at the exam | Held. A `type` step has one prompt (§8), so this is a new step, **`E2b`** (1 minute, half-done, `stat1-V12` again): seven different whole numbers, median 35, known 12, 20, 28, 35, 41; do p and q both go above or below, and the least p. Model: both above, 36 (script: every valid pair is above 35; least p 36). The reviewer's sketch ("3 below and 2 above" among five known) would have forced one unknown to be the median, so the median is one of the known five here, as in the exam. Its prompt glosses "∈ N" (finding 15). Its model can't score on the exam (55 needed). Length table, header, decision 4, the fade, "Which numbers", "The exam" (different case, honestly, guided practice), the misconception row, open decisions 1, 4, 8 and 10, the registry line and Statistics 1's open decision 1 recounted: 26.5 total, teaching 16.5 (62%); without the fix 14.5 of 24.5 (59%); real parts at 1 minute 12.5 of 22.5 (56%); with a second fix 18.5 of 28.5 (65%). |
| 11 | should | novice | `E3` prompt | Doesn't say what form the equation takes | Applied: "Write an equation using a and b: the five numbers added together equal their total. Then give the greatest value a could be." Note unchanged. |
| 12 | should | novice | `C4`, `round-1` question 4 | Every table whose median is asked before question 4 has an even count | Held. C4 gains one line: "With an odd total there is one middle value, as in a list: for 21 values it is the 11th, (21 + 1) ÷ 2, and the running total shows which column holds it." 21, not 15, so question 4 isn't given away. |
| 13 | minor | novice | prompts with tables | Inline tables are hard to read on a phone | Not rewritten (the prompts are reviewed text). Added one line to the steps preamble: at build each table goes one row per line, as "- " list lines (§7). |
| 14 | minor | novice | `D1`, `D2` | D1's 50-60 kg answer (55) carries into D2 | Held. D1's group is now 80-90 kg (model 85; distractors 5 and 90), in no other table (not 30-40, which the fish and runners use). |
| 15 | minor | novice | exam | "∈ N" not explained in this lesson | Glossed in `E2b`'s prompt ("p, q ∈ N (natural numbers: 1, 2, 3 and so on)"), which is new text, so no copied step changed for it. |
| 16 | minor | novice | `C1` | About 190 words in one 0.5-minute step | Counted: about 217 words of say by script. Not split at outline level (C1 is reviewed text); "Needs" now says split it into at least 4 taps at build, and that its 0.5 minutes is a guess that probably runs long. |
| 17 | minor | teacher | minutes | All guesses; checks not run | Kept as guesses and labelled. `tests/lessons.test.cjs` not run (no build). Tap counts of C1, C4, E2, E2b and E3 not counted. Not checked: that the 2027 booklet keeps p. 33. |

**Opened or run for this review:** `exam-images/maths/2023/ordinary-p2-q9-ms-1.webp`,
`exam-images/maths/2025/higher-p2-q4-ms-2.webp`; LESSONS.md §5, §7, §8, §11, §12, §17; LEARNING.md articles 8-18; the
unsplit outline's 15-minute version; scratchpad scripts `rv_chk.py` (hook table, runners, question 4, E2b's search) and
`split_check.py`; `node scripts/check_lesson_series.cjs maths` ("ok: 22 lessons, 58 skills, each taught once, every need
taught first").
