# Maths, Statistics 1, stage 2: outline (Types of data and averages), version 4 (split)

The four review rounds (stages 2, 2b, 2c and 2d, all 2026-12-14) that every copied step below went through are logged at
the end of `drafts/lessons/maths/maths-statistics-1-outline-v3-unsplit.md`, the unsplit lesson this file and
`maths-statistics-2-outline.md` were cut from. They are not copied here; "stage 2", "2b", "2c" and "2d" and ids like L2,
T6, K1 or W5 below refer to those logs.

Lesson id `maths-statistics-1`, "Statistics 1: Types of data and averages", chapter maths22 Statistics, lesson 1 of 7 in
`drafts/lessons/maths/series.json` (`node scripts/check_lesson_series.cjs maths`, run 2026-12-14: "Statistics 1: Types of
data and averages [OL/JC] 2 skills, tagged parts HL 7 / OL 29; from outside strand: num-order-operations" and "ok: 22
lessons, 58 skills, each taught once, every need taught first").

Status: DRAFT for the user to agree. **You decided on 2026-12-14 to split the unsplit lesson** (about 45 minutes, a
guess; its open decision 1) into two lessons. This is the first: the types of data, the mean, median, mode and range of
a list, and the mean-to-total move. Statistics 2 (`maths-statistics-2-outline.md`) has the frequency tables, grouped
data and the rest of working backwards. **The split partitions; it does not rewrite.** At the split, every step copied from the
unsplit outline was copied word for word (id, taps, task, model answer, note, source line, visual). The lines the split
made false, the renumbered cross-references and the new text (step `E1b`, the exam and its note, `half`, and one line
each in `intro` and `check-1`) are listed in "Split log" at the end; what the split review (2026-12-14) changed is in "Review log (split)" after it. **The split text has had one review (teacher, novice and a
script check); some copied steps were changed by it, such as B4b's picture `stat1-V14`, as "Review log (split)" lists. That
review's own fixes (`E1b`'s half-done, `before` tap 5, the exam note's two new lines) have only had a skeptic check.** Outline level: Bear's exact taps come in stage 3, but every question below is written out in full, to
LESSONS.md §7 "Ask directly", with its model answer written first.

**Read this first: the lesson is now about 30.5 minutes** (a guess at §6's rates), against §3's aim of 25-30. Teaching
is about 20.5 of them (67%). It ends on an **Ordinary Level** part, 2025 OL Q6(b), because no unwalked Higher Level part
tests this lesson's topics: that is forced by the bank, not a ruling on LESSONS.md §18's level question (open decision 2).

**How things are cited.**
- Skills by their `skills.json` id. Skill packs as `maths-skills/<id>.js` ("pack") and `.more.js` ("pack more"); learn
  whiteboards as `pipeline/requirements/maths/learn/out/B75.json` (data types) and `B76.json` (averages) ("learn tip").
  Learn tips quote scheme lines with the part they come from; every scheme line used below was re-read on its image, and
  one tip cites the wrong part (see "Content errors").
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
  the exam (open decision 3). Nothing has been timed. Cost figures are guesses too.
- Every sum, count, median and mode in a model answer, and every numeric trap value in the notes, was checked by script
  (2026-12-14, for the unsplit versions). The split's new numbers (E1b's worked list 3, 4, 8, 10, 10 and, after the split
  review, its half-done 4, 4, 7, d, 14 with d from 8 to 13; `stat1-V14`'s new 4, 8, 15, 5, 13; the exam's 6, 6, 9, 12, 17, the only answer by a brute-force search of every list of five positive
  whole numbers up to 59) were checked the same way.

## Decisions carried over
1. **The series rule** (user, 2026-12-14; LESSONS.md §1, §3): a chapter is a numbered series, basic first, each lesson a
   few topics, then a chapter test. This is lesson 1 of Statistics: the most basic ideas, for a Leaving Cert student
   who may have forgotten Junior Cycle. Nothing is assumed beyond arithmetic, rounding and a one-step equation.
2. **The split** (user, 2026-12-14): the unsplit lesson's Teach A, Teach B, `round-1` and `E1` are here; Teach C, D, E2,
   E3 and its exam are Statistics 2. `stat-averages` runs across both lessons (`series.json` lists it under Statistics
   2's `continues`; split the skill in `skills.json` at sign-off, "Content errors").
3. **The skills, each with its own steps:** `stat-data-types` (Teach A) and the list half of `stat-averages` (Teach B
   for a list, with the range in `B4b`; Teach E for working back from a given mean, `E1`, and finding a list from its
   averages, `E1b`). Each skill has core steps that are never optional.
4. Teaching is at least half (memory note feedback-teaching-first; user on osmosis v1: "just asking questions won't
   teach anyone anything"). Here about 20.5 of 30.5 minutes (67%); 18 (59%) if B6, the one real part done alone,
   counts as practice. On the strictest reading (every step whose check is done alone counts as practice) it is 15 of
   30.5, **49%, under half**. Guesses; see "Length".
5. **2 Sonnet markings** (`round-1` and the exam). The unsplit lesson had 3, as osmosis, the Biology lessons and
   Probability 1 do; 3 against 5 is still open (§18). Open decision 12.
6. **One model of the mean all the way through, in both Statistics 1 and 2: the total, shared out equally** (pack
   `stat-averages` "what": "the mean shares the total out equally"). Every mean, from a list here and from a frequency
   table or grouped data in Statistics 2, and working backwards, is "total ÷ how many". **One model of the median: the
   ordered row, with the middle marked.** One sentence says it, word for word wherever it is said (B6, `stat1-V8`,
   `before`): "The median is the middle of the ordered list: as many values come before it as after it." ("As many
   values below it as above it" is false when values repeat: in Statistics 2's C4 table 9 values are below the median
   and 6 above.) Never a second model of either.
7. The fade (art. 9), each stage on a different case:
   - classifying: A3 choice, A4 worked then half-done (Bear gives the type, the student gives the reason), `round-1`
     alone;
   - the mean of a list: B1 worked then alone, `round-1` alone;
   - the median of a list: B2 worked then alone (odd count), B3 worked then half-done (even count), `round-1` alone;
   - the mode: B4 worked then alone, `round-1` alone;
   - the range: B4b taught then a choice, `round-1` alone;
   - what a median means: B6 a worked sentence, then a real part alone;
   - working back from a mean: E1 worked then a real part half-done;
   - finding a list from its averages and range: E1b worked (median, mode above it and mean, the smallest value given)
     then half-done (median, mode below it and range, no mean);
   - then the exam, which joins B2, B4, B4b, E1 and E1b. No step uses the exam's case (§5, §17.2).
8. **An Ordinary Level exam**, 2025 OL Q6(b). §12 says Higher Level parts until §18's level question is settled, but no
   unwalked Higher Level part tests these topics ("The exam"). Two Ordinary Level parts are used as teaching steps (B6,
   E1), because no unwalked Higher Level part teaches these steps on their own (open decision 4).
9. **Plain-text maths only:** the lesson player has no KaTeX (`bear-chat.js`, 0 hits for "katex", checked). Fractions
   as "39 ÷ 6", products as "5 × 7". μ and Σ are not named in this lesson: Statistics 2's C1 names them once, with the
   booklet line. Every list of numbers in a question is short enough to quote; the tally and the exam's answer boxes are
   pictures.
10. Copybook: typed steps say "work it in your copybook, then type"; prompts ask for the key numbers (a total, a count)
   and the answer, never the whole working. Bear can't see the copybook or the calculator. **This outline puts the
   worked example first (art. 9). The older maths skill lessons put a copybook attempt first** (memory note
   maths-skill-teaching). That difference is open decision 9; coloured terms are Statistics 2's open decision 13.
11. Steps marked `optional` are skipped when the student taps "I'm short on time" on `intro` (§8).
12. No coursework guard: no investigation outcome is in these skills.
13. Calculators: allowed (E1's 19.6 × 5); the lesson teaches the written method and not the calculator's statistics mode
    (Statistics 2's open decision 6). **The Formulae and Tables booklet** prints both mean formulas on p. 33; Statistics
    2 points the student to it (C1, `stat1-V9` f1, its `before` tap 5). This lesson does not (open decision 13).
14. Every typed note accepts "x", "*" and "/" for the signs (students type on a phone), and asks for totals and counts
    in words ("the total", "how many").

## What this version settles, and why
- **Order A, B, E** follows `skills.json`: `stat-data-types` has no prerequisite; `stat-averages` needs only
  `num-order-operations` (outside the strand). Data types come first because they decide which average makes sense (B5:
  the mode is the only average for nominal data). Working back from a mean (E1, E1b) comes last, right before the exam
  that needs it.
- **The half break comes after Teach B and `round-1`**, the unsplit lesson's own break: Part 1 is the kinds of data, the
  three averages of a list and the range (about 18 minutes); Part 2 is working backwards from a given mean, then the
  exam (about 12.5).
- **The ending is 2025 OL Q6(b), 10 marks** (see "The exam"). It tests `stat-averages` only: the median, the mode, the
  range and the mean of five numbers, worked backwards. **It cannot test data types.** `stat-data-types` has one real
  past part, 2015 OL Q9(a), which is walked in the pack and in older lessons `N25.json` and `N35.json` (its other tagged
  part, 2017 OL Q9(a)(i), is a subtraction: see "Content errors"). Teach A is checked by its own steps and `round-1`.
- **The mean of counted data need not be a whole number, and is not rounded unless asked.** The hook and B1 teach it;
  the 2023 OL Q4(b) scheme pays 7.05 points per game and takes a mark for wrong rounding ("Full Credit (-1): Incorrect
  rounding", read).
- **The test for discrete against continuous is the pack's**: discrete takes "separate values you could list",
  continuous "any value in a range" (`stat-data-types.js`, read). **Counted or measured is the usual sign, not the
  definition** (pack more: "Numerical continuous data is measured"). Shoe size is not counted, yet the pack calls it
  discrete because its values (40, 40.5, 41) are separate, so a counted-or-measured rule would break on the lesson's own
  trap. Every say, model and note gives the pack's test first. The 2015 OL Q9(a) scheme gives full credit for "A tick
  and a correct explanation for Numerical Discrete" for height as well as for continuous (read), so **no step asks the
  type of height as a question**, and a note that meets height accepts discrete with a sound reason. The other measured
  cases (a leaf's length in A3, a baby's mass in `round-1`) are taught as continuous, since no scheme says otherwise (open
  decision 6). Version 2 also cited the 2025 HL Q4(c) line "No penalty if data is assumed to be integer-valued" for
  age. The full line goes on "i.e., intervals treated as 24 − 29, 30 − 35, and so on" (read): it is about mid-interval
  values in a grouped mean, not the type of data, so it is used only in Statistics 2's D2.
- **Univariate and bivariate** are in `stat-data-types`'s `skills.json` output and syllabus 1.6 ("describe the sample
  (both univariate and bivariate data)"), but no pack text teaches them and no tagged past part asks them. They get one
  optional step, A5 (open decision 5).
- **The range is taught here, in `B4b`** (version 2 left it to Statistics 5). No Statistics 5 skill outputs range:
  `series.json` gives Statistics 5 `stat-quartiles-iqr`, `stat-outliers`, `stat-sd` and `stat-percentiles`, whose
  `skills.json` outputs are Q1-Q3 and IQR, outliers, σ and percentiles. Under version 2's default it was taught nowhere.
  The case rests on the exam parts, not the syllabus: "variability – range" beside "central tendency: mean, median,
  mode" is a line of syllabus 1.6's **Foundation level table** only; the OL/HL 1.6 table names standard deviation, the
  IQR and quartiles but not the range (pdftotext, stage 2c). **The range is on 10 OL/HL parts** (a text search of every
  maths22 part in `maths-exam-questions.js` for "range", 2026-12-14, each part opened on its image or scheme, for version 3
  or stage 2c; a search, so not proven complete):
  - asked for directly: 2015 OL Q9(b)(ii) ("largest possible value for the range", from groups, 5C), 2018 OL Q7(a)(i)
    ("the range of the rainfall data"), 2019 OL Q7(a) ("the maximum value, the minimum value and the range"), 2022 OL
    Q4(c) ("Find the range and the standard deviation"), 2026 OL Q5(a)(i) (mode and range share one 15C; "Mode or range
    correct" is only High Partial) and 2026 HL Q1(a) (scheme Step 2 of 4, "Finds range");
  - a given range used to find a value: 2024 OL Q1(a)(iii) (range 61, 5C), 2025 OL Q6(b) (item 3 of 4, "Range of 11"; this lesson's exam, so outline only),
    2024 HL Q1(a)(ii) ("Range = 49 … So b = 0 and c = 9") and 2020 HL Q8(e) ("The range of the list is 21").
  That is 7 OL papers (2015, 2018, 2019, 2022, 2024, 2025, 2026) and 3 HL (2020, 2024, 2026). Six of the ten are
  tagged `stat-averages` (2020 HL Q8(e) and 2026 HL Q1(a) only as a second skill); four are not: 2015 OL Q9(b)(ii),
  2018 OL Q7(a) and 2019 OL Q7(a) are tagged `stat-quartiles-iqr` alone, and 2022 OL Q4(c) `stat-sd` alone.
  `skills.json` still gives `stat-averages` the output "mean, median, mode", so the series check can't see the range: a
  fix at source after sign-off (open decision 7, "Content errors").
- **Which average to use when the data has one very big value is not taught here.** `stat-distribution-shape`
  (Statistics 4, "effect on mean vs median") and `stat-outlier-effect` (Statistics 6, "effect on mean/median/σ/IQR") own
  it in `skills.json`. This lesson teaches only that the mode is the one average for nominal data (B5).
- **Whether a right answer with no working earns full marks varies by part.** Many schemes here say it does: 2023 OL
  Q4(b), 2015 OL Q9(b)(i), 2021 OL Q7(a)(iv), 2022 OL Q3(a)(iii) and 2024 HL Q1(a), the last two find-a-value parts (all
  read). 2024 OL Q1(b) has no such line, and 2025 HL Q4(c) puts "Correct answer with no supporting work" under Low
  Partial Credit, 3 of 10 (read). The fully substituted formula earns high partial credit when the arithmetic slips (2023
  OL Q4(b), 2024 OL Q1(b), read). The habit taught: write "total ÷ how many" with every number in, then work it out,
  every time.

## What changed from the unsplit version 3, and why
- **The split itself** (your decision, 2026-12-14). Steps kept here word for word: `check-2`, `A0`,
  `A1`-`A4`, `B1`-`B6` except `B4b`, `round-1`, the Part 1 fix reserve, `E1` and `close`. Kept with the changes listed
  in "Split log": `intro`, `check-1`, `check-3`, `half`, `A5`, `B4b` and `before` (taps 1-4 word for word, its header
  line and tap 5 changed). Everything else went to Statistics 2. Every step's destination is in "Split log".
- **E1 moved here**, from the unsplit Part 2: the mean-to-total move is a list skill, and this lesson's exam needs it.
- **New step `E1b`**: finding a list from its averages and range, worked then half-done, so the exam (which reads a
  median, a mode and a range backwards as well as a mean) has guided practice first (art. 13). Its half-done was
  replaced in the split review (mode below the median, the range read backwards).
- **New exam**: 2025 OL Q6(b), the Ordinary Level ending the unsplit outline named in its open decision 4, now forced
  because the unsplit's Higher Level exam needs Statistics 2's E2 and E3.
- **Lines the split made false**: `intro`'s scope sentence, `check-1`'s closing sentence (it named frequency tables),
  `check-3`'s source line (it named E3), the not-built branch for `check-1` (it named C1), and `half`'s text.
- **`before` drops tap 5** (the booklet habit): the booklet's lines are shown only on `stat1-V9` f1, now in Statistics 2.
  The split review added a new tap 5, finding a list from its facts.
- **B4b's range source** now cites 2024 OL Q1(a)(iii) in place of 2026 OL Q5(a)(i), the swap the unsplit outline listed
  for when an Ordinary Level ending is chosen.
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
| **Teach A: types of data** | `A1`, `A2`, `A3` choices; `A4` typed; `A5` choice (optional) | 3 | teaching |
| **Teach B: mean, median, mode and range of a list** | `B1`-`B4` typed (4); `B4b`, `B5` choices (1); `B6` 2015 OL Q9(b)(iii), 5 marks (2.5) | 7.5 | teaching (B6 practice on the strict reading) |
| `round-1` | 1 box, 5 questions | 2 | practice (marked) |
| Fix reserve, Part 1 | one fix | 2 | teaching |
| `half` | 1 next | 0.5 |  |
| **Teach E: working backwards from a mean** | `E1` 2024 OL Q1(b) half-done, 10 marks (5); `E1b` typed (1) | 6 | teaching |
| `before` | 1 next | 0.5 | teaching |
| `exam` | 2025 OL Q6(b), 10 marks | 5 | exam |
| `close` | typed | 1 |  |
| **Total** | | **30.5** | **teaching 20.5, testing 8.5 (check 1.5, practice 2, exam 5), half and close 1.5** |

- **Readings of the teaching share** (all guesses):
  - §6 as written (teaching steps with their checks, worked and half-done steps, `before`, the fix reserve):
    **20.5 of 30.5 (67%)**.
  - Strict: B6, the one real part done alone, counted as practice: **18 of 30.5 (59%)**.
  - Strictest: every step whose check is done alone (B1, B2, B4 and B6) counted as practice: **15 of 30.5
    (49%), under half.** The unsplit lesson was 61% on this reading; this half holds most of its worked-then-
    alone steps.
  - Without the fix (the share that is guaranteed): **18.5 of 28.5 (65%)**.
  - With real parts at the 1-minute typed rate (B6 and E1 at 1 each; Probability 1's rule): **15 of 25 (60%)**.
  - With a second fix, which §6 allows (open decision 12): **22.5 of 32.5 (69%)**.
- Part 1 (to `half`) is 18 minutes; Part 2 is 12.5.
- **Short on time** (`A5` skipped): 30 minutes, teaching 20 (67%), or 17.5 (58%) strict.
- **Against §3's aim of 25-30 minutes: about 0.5 over.**
- **Where the rates are probably wrong, and which way:**
  - E1 at 0.5 a mark (5 minutes) probably runs high: it is half-done and leaves the student two lines.
  - Copybook working runs low: B1-B4, E1, E1b and `round-1` ask for sums and orderings.
  - A 5-question box at 2 minutes (`round-1`) is low.
  - One timed play-through would settle it (memory note feedback-label-estimates). The two Biology series lessons took
    about 20 minutes each against guesses of 45 and 60 under the old rates.
- **Cost:** 2 Sonnet markings (`round-1` and the exam). About $0.07 a play is a guess, not measured.

## Visuals (drawn for this lesson; none exist yet)
Pre-drawn SVG, never generated (art. 4). Prefix `stat1-` for visual ids (0 hits in `lessons/` and `bear-chat.css`,
checked); Statistics 2 keeps the `stat1-` ids of the pictures it took over (its open decision 17). New symbols get `stat-`
classes in `bear-chat.css`, with dark-theme colours and the version bumps of §13: `.stat-val` (a value block in an
ordered row), `.stat-mid` (the median block or line), `.stat-mean` (the level line of a mean). **Every coloured thing
also carries printed text** (the number in a block, "median", "mean = 1.6"), so colour never carries meaning alone.
Motion uses `trav` for sharing out and for values sliding into order; a still label carries the meaning when motion is
off. **No picture prints the answer to its own step's question.**

| Id | Frames | Step | What it teaches |
|---|---|---|---|
| `stat1-V1` | 2 | `A0` (f1), `B1` (f2) | The mean as a share-out. f1: five columns (families) holding 0, 1, 2, 2 and 3 blocks, each block labelled "child", the number under each column, a `.t.q` "?" for "mean". f2: the 8 blocks shown as a total, "8 children ÷ 5 families", and a `.stat-mean` level line across the five columns at height 1.6, labelled "mean = 1.6", with "no family has 1.6 children". No block is cut into parts. |
| `stat1-V2` | 1 | `A1` | Numbers or labels: variable cards sorted into two piles, "numerical: you can add or average it" (number of goals, height) and "categorical: a label" (eye colour, county). A jersey card "No. 9" sits in the categorical pile with "a number used as a name". Doesn't show the step's own question cards. |
| `stat1-V3` | 1 | `A2` | Two kinds of label: S, M, L on an arrow "has an order: ordinal"; red, blue, green in a loose heap "no order: nominal". |
| `stat1-V4` | 2 | `A3` (f1), `A4` (f2) | Separate values or any value in a range. f1: left, a row of goal dots 0, 1, 2, 3 with gaps between, "separate values you could list (usually counted): discrete"; right, a ruler zoomed from 164 to 165 cm with 164.3 and 164.37 marked, "any value in a range (usually measured): continuous". Shoe sizes 40, 40.5, 41 drawn as separate dots with nothing between them, "discrete, even with half sizes". f2: the exam's tick-box layout, four rows (categorical nominal, categorical ordinal, numerical discrete, numerical continuous), a tick on numerical continuous for "height", and an explanation line "any value between two whole numbers (measured)". |
| `stat1-V5` | 1 | `A5` (optional) | One value or two: a one-column table "height" for 4 students, "univariate"; a two-column table "height, arm span" for the same 4, each row bracketed as a pair, "bivariate". |
| `stat1-V6` | 2 | `B2` (f1), `B3` (f2) | The ordered row. f1: 7 value blocks out of order (9, 3, 7, 4, 7, 6, 5) slide into order (motion), 3, 4, 5, 6, 7, 7, 9, both 7s kept and labelled "a repeat counts every time"; the 4th ringed "median = 6", "3 before it, 3 after it", "position (7 + 1) ÷ 2 = 4th". f2: 6 blocks 4, 10, 7, 2, 9, 6 slide into order 2, 4, 6, 7, 9, 10; "(6 + 1) ÷ 2 = 3.5: halfway between the 3rd and 4th"; the 3rd and 4th bracketed, "(6 + 7) ÷ 2 = 6.5". |
| `stat1-V7` | 2 | `B4` (f1), `B5` (f2) | The mode. f1: the values 2, 6, 2, 9, 2, 6 stacked as dots over a number line, the 2 column ringed "mode = 2, the value"; beside it "2 appears 3 times: 3 is how often, not the mode". A key across the bottom: "mean: share out · median: middle · mode: most common". f2: a tally list of favourite subjects (Maths \|\|\|\|, English \|\|\|\| \|\|, Art \|\|\|), the longest tally ringed "mode: the most common" (a tally, not a bar chart, which is Statistics 4). Beside it, "mean of subjects?" and "median of subjects?" struck through: "you can't add or order these labels". |
| `stat1-V14` | 1 | `B4b` | The range: the values 4, 8, 15, 5 and 13 as dots on a number line, the smallest (4) and the largest (15) ringed, a bracket between them "range = 15 − 4 = 11"; beside it "4 to 15" struck through, "one number, not an interval". Different numbers from the step's question. |
| `stat1-V8` | 1 | `B6` | What a median means: 11 figures in a line from shortest to tallest, the 6th marked by a line "median"; the 5 to its left bracketed "5 before it (shorter)", the 5 to its right "5 after it (taller)"; under it, the rule sentence word for word: "The median is the middle of the ordered list: as many values come before it as after it." Different numbers from the step's own question. |
| `stat1-V11` | 1 | `E1` | Working back from a mean: four bars levelled at 15 (the mean line), "4 × 15 = 60 in total"; three known bars 10, 12, 20 stacked "= 42"; a dashed bar "? = 60 − 42 = 18". |
| `stat1-V15` | 1 | `E1b` | Finding a list from its averages: five empty boxes in a row, "smallest to largest". 8 drops into the 3rd box, "median: the 3rd of 5"; two 10s drop into the 4th and 5th, "mode 10: at least twice, and above 8"; 3 sits in the 1st, "given"; the 2nd box fills last, "total = 5 × 7 = 35, so 35 − 3 − 8 − 10 − 10 = 4". Motion: each number drops in, in that order; with motion off the labels carry it. Different numbers from the step's half-done and from the exam. |
| Exam picture | | `exam` | `lessons/img/stat1-2025-q6b.webp`, a copy of `exam-images/maths/2025/ordinary-p2-q6-2.webp` (908 × 368, read 2026-12-14): part (b) alone, its text and five empty answer boxes, nothing of (a) and no answers printed. |

A picture is on every teaching step that brings in a new idea: A0-A5, B1-B4, B4b, B5, B6, E1, E1b. 11 drawn visuals
(`stat1-V1` to `V8`, `V11`, `V14`, `V15`) and 1 exam picture. `round-1`, `before` and `close` have none.

**Where KaTeX or a picture would be needed:**
- A stacked fraction would read better than "(15 + 16 + 19 + t + 26) ÷ 5 = 19.6" in E1. Plain text works if the
  brackets are kept.
- The exam's five answer boxes are on its picture; the box question quotes the four facts as a list.

## The steps
Ids follow §5. `E1b` is new, inserted after `E1`; the `b` keeps the unsplit ids (and so the four logs) valid, and it can
be renumbered at build, since nothing has shipped (§5). Choice steps have exactly 3 options; **(right)** marks the right
one. Scored choices: A1, A2, A3, A5, B4b, B5 (6). Right answers sit in position 1 twice (A3, B4b), position 2 twice (A1,
A5) and position 3 twice (A2, B5): none holds more than half (§9). Each step gives its model answer first, then the
question. Every typed note also carries "Accept x, * or / for the signs" (decision 14); it is left out below to save
space.

**Which numbers each step uses**, so no question repeats another or its picture: hook and B1 worked, families 0, 1, 2,
2, 3; B1 question 3, 5, 6, 6, 9, 10; B2 worked 9, 3, 7, 4, 7, 6, 5, question 14, 9, 21, 6, 17; B3 worked 4, 10, 7, 2, 9,
6, half-done 26, 15, 30, 12, 15, 21, 22, 18; B4 picture 2, 6, 2, 9, 2, 6, question 4, 9, 2, 9, 5, 1, 9; B4b question 12,
30, 7, 25, 18, picture 4, 8, 15, 5, 13; V8 11 heights; B6 worked 30 students' marks, question 500 girls; `round-1` 2, 4,
4, 5, 10 and 11, 3, 8, 6, 14, 9 and 5, 8, 2, 8, 5, 8, 1 and 41, 18, 33, 52, 26, 47; E1 worked four numbers with mean 15,
half-done 2024 OL Q1(b); E1b worked 3, 4, 8, 10, 10, half-done 4, 4, 7, d, 14; exam 2025 OL Q6(b), Eoin's five numbers;
`close` families 0, 1, 1, 2, 3, 4.

### Part 1: types of data, and the averages of a list

**`intro`** (0.5 min, teaching, next "Go", `short` "I'm short on time"). What the lesson is: the kinds of data, then the
three averages, mean, median and mode, of a list; the range of a list;
and how to work backwards from a given mean. Why: `stat-averages` is on the Ordinary Level Paper 2 every year 2015-2026, and
on the Higher papers in 7 of those 12 years (3 as the main skill) (`skill-tags.json`, counted 2026-12-14); every later
statistics lesson uses the mean and the median. "Have your copybook, a pen and a calculator ready." "Nothing's marked,
and a guess is fine."

**Opening check** (1.5 min, 3 unscored choices). Prerequisites only, never the lesson's own ideas. A wrong reply teaches
the basic in one or two lines and says why that option fails. Each check's three replies end on the same sentence, word
for word.
- **`check-1`** (`num-order-operations`, the one prerequisite `skills.json` lists). Model: 22. Question: "Calculate 2 × 5
  + 3 × 4. Pick one." 52; 22 **(right)**; 64.
  - 52 works left to right ((10 + 3) × 4). Multiply before you add: 10 + 12 = 22.
  - 64 adds 5 + 3 first. There are no brackets, so multiply first: 10 + 12 = 22.
  - Closing sentence: "Getting this order right matters in every working line today."
- **`check-2`** (`fin-estimate`, rounding; 2023 OL Q4(b) asks for 2 decimal places and its scheme takes a mark for wrong
  rounding, read). Model: 4.08. Question: "Round 4.0837 to 2 decimal places. Pick one." 4.08 **(right)**; 4.09; 4.1.
  - 4.09 rounds up, but the third decimal place is 3, less than 5, so keep 4.08.
  - 4.1 has 1 decimal place, not 2. Keep two digits after the point: 4.08.
  - Closing: "Exam questions often say how many decimal places, and the wrong number costs a mark."
- **`check-3`** (`eq-linear`, a one-step equation; needed in E1, E1b and the exam, not a listed prerequisite, as
  Probability 1's remainders check). Model: 16. Question: "Solve 34 + t = 50. Pick one." 16 **(right)**; 84; 1.47.
  - 84 adds 34. To undo "+ 34", take 34 away: t = 50 − 34 = 16.
  - 1.47 divides 50 by 34. t is added to 34, so subtract: 16.
  - Closing: "You'll solve one like this near the end."
- Branches (**not built**; the player runs straight through): check-1 wrong, E1 adds a line on the brackets in its
  first line; check-3 wrong, E1 adds a line.

**`A0` The mean number of children** (1 min, teaching, unscored typed, `stat1-V1` f1). The hook. Five families have 0,
1, 2, 2 and 3 children. Every family has a whole number of children. The mean, the median and the mode are three ways to
give the typical value of data like this. This lesson teaches all three, and how to tell what kind of data it is.
- Model (taught in B1): a decimal: 0 + 1 + 2 + 2 + 3 = 8, and 8 ÷ 5 = 1.6.
- Prompt: "Five families have 0, 1, 2, 2 and 3 children. Is the mean (the average) number of children per family a
  whole number or a decimal? Write one of the two. A guess is fine."
- Note: "Hook, not marked. Model: a decimal, 1.6 (8 children ÷ 5 families), taught later. Read what they wrote, don't
  teach yet. Quote a reason back only if they gave one. 1-2 lines."
- Answered in A3 (what kind of data: counted, so numerical discrete), in B1 (the mean, 1.6) and again in `close`.

#### Teach A: types of data (`stat-data-types`)

**`A1` Numbers or labels** (0.5 min, teaching, choice, `stat1-V2`; pack `stat-data-types` "what": "Is it a number you
can do arithmetic with?"; syllabus 1.4, Foundation level table: "categorical: nominal or ordinal; numerical: discrete
or continuous"; on types of data, the OL/HL 1.4 table lists only "work with different types of bivariate data", and
assumes the Junior Certificate content; the OL/HL evidence is 2015 OL Q9(a), which asks the four types). Data is
**numerical** when each answer is an amount you could add up or average: goals, height, age. It is **categorical** when
each answer is a label: eye colour, county. A number used as a name, like a jersey number, is a label: the average of
jersey numbers means nothing.
- Model: the number of brothers and sisters. (No option is named in `say` or drawn in `stat1-V2`.)
- Question: "Which of these is numerical data? Pick one." A student's favourite band; the number of brothers and
  sisters a student has **(right)**; a student's phone number.
- Replies: "A favourite band is a label, so it's categorical. The number of brothers and sisters is an amount you can
  add up and average, so that one is numerical." "A phone number is a number used as a name: adding or averaging phone
  numbers means nothing, so it's categorical. The number of brothers and sisters is numerical: you can add it up."
  Right: "Yes. You can add up brothers and sisters and find an average, so it's numerical."

**`A2` Labels with an order** (0.5 min, teaching, choice, `stat1-V3`; pack "A label with no natural order is nominal. A
label with an order, like small, medium, large, is ordinal"). Categorical data comes in two kinds. **Ordinal**: the
labels have a natural order (small, medium, large). **Nominal**: they have none (red, blue, green; Cork, Mayo).
- Model: the film rating. (No option is named in `say` or drawn in `stat1-V3`.)
- Question: "Which of these is categorical ordinal data? Pick one." A student's type of pet; the way a student gets to
  school: walk, bus or car; a film rating: poor, fair or good **(right)**.
- Replies: "Types of pet have no natural order, so that's nominal. Poor, fair and good do have an order, so the film
  rating is ordinal." "Walk, bus and car have no natural order: nominal. The film rating is ordinal: poor comes before
  fair, and fair before good." Right: "Yes. Poor, fair and good go in an order, so it's ordinal."

**`A3` Separate values or any value** (0.5 min, teaching, choice, `stat1-V4` f1; pack "discrete if it takes separate values you
could list … continuous if any value in a range is possible"; pack more "Numerical continuous data is measured"; 2015 OL
Q9(a) scheme: height "can take an infinity of values between any two consecutive whole numbers", read). Numerical data
comes in two kinds too. **Discrete**: only separate values you could list, usually because it is counted (goals, pets).
The number of children in a family, from the start, is counted: numerical discrete. **Continuous**: any value in a range
is possible, usually because it is measured (time, mass, length). Separate values or any value in a range is the test;
counted or measured is the usual sign. Trap, by name: discrete doesn't mean "whole numbers only". Shoe sizes 40, 40.5,
41 are separate values you could list, with nothing allowed between them, so shoe size is discrete (pack example).
- Model: the length of a leaf. (No option is named in `say` or drawn in `stat1-V4` f1.)
- Question: "Which of these is numerical continuous data? Pick one." The length of a leaf, in cm **(right)**; the number
  of cars in a car park; the number of pages in a book.
- Replies: "Cars are counted, so only separate values (40 or 41, never 40.6): discrete. A leaf's length is measured,
  and any value like 6.37 cm is possible, so that one is continuous." "Pages are counted: separate values you could
  list, so discrete. A leaf's length is measured, so it's continuous." Right: "Yes. Length is measured, and any value in
  a range is possible."

**`A4` Tick, then explain** (1 min, teaching, worked then half-done typed, `stat1-V4` f2; 2015 OL Q9(a), scale 5C (0, 3,
4, 5): Low Partial "Tick in Numerical Continuous with no explanation", High Partial "A tick and an incomplete
explanation", read; pack tip "a correct choice with no reason earns only part of the marks"). On the paper this comes as
"Tick one box … Explain your choice." The tick alone earns only low partial credit: the reason earns the rest. Worked,
thinking aloud, on height: "Numerical continuous. Height is a number and can take an infinity of values between any two
consecutive whole numbers (it is measured)." (That is the 2015 OL Q9(a) scheme's own sentence, read, with "(it is
measured)" added. The part is already walked in the pack; it is used here as the worked case, never as a question.) Half-done: Bear gives the type; the student writes the reason.
- Model: the number of messages is counted, so it takes separate values you could list (12, 13, 14), not any value in a
  range.
- Prompt: "The number of text messages each student sent yesterday is numerical discrete data. Explain why it is
  numerical discrete: say what kind of values the number of messages can take. One line."
- Note: "Half-done. Model: messages are counted, so they take separate values you could list (12, 13, 14), not any value
  in a range. 'It is counted' or 'you can't send part of a message' is right. If they only say 'it's a number', it's partly: that makes it numerical, not discrete; ask whether it
  takes separate values or any value in a range. If 'because it's a whole number', it's partly: say separate values you
  could list. 1 line."

**`A5` One value or two** (0.5 min, teaching, choice, `stat1-V5`, **optional**; `skills.json` `stat-data-types` output
"univariate/bivariate"; syllabus 1.6 "describe the sample (both univariate and bivariate data)"). **Univariate** data
records one value for each person or thing (the heights of a class). **Bivariate** data records two values for each,
kept in pairs (the height and arm span of each student). Bivariate data is what scatter plots show (Statistics 7). No
tagged past part asks this, and nothing later in this lesson needs it.
- Model: the age and the price of each car. (No option is named in `say` or drawn in `stat1-V5`.)
- Question: "Which of these is bivariate data? Pick one." The weights of 30 dogs; the age and the price of each of 30
  used cars **(right)**; the favourite colours of 30 students.
- Replies: "The weights are one value for each dog, so univariate. The cars have two values each, age and price, kept in
  pairs: that one is bivariate." "Colours are one value for each student (and categorical): univariate. The cars, with
  an age and a price each, are bivariate." Right: "Yes. Two values for each car, kept in pairs."

#### Teach B: mean, median, mode and range of a list (`stat-averages`)

**`B1` The mean** (1 min, teaching, worked then typed alone, `stat1-V1` f2; pack "what": "the mean shares the total out
equally"). The mean is the total shared out equally: add all the values, then divide by how many there are. The hook:
0 + 1 + 2 + 2 + 3 = 8 children, 8 ÷ 5 = 1.6. No family has 1.6 children. The mean doesn't have to be one of the values,
or a whole number, even for counted data, so don't round it unless the question asks. Every value counts, repeats
included.
- Model: total 39; mean 39 ÷ 6 = 6.5.
- Prompt: "Find the mean of 3, 5, 6, 6, 9 and 10. Give the total, then the mean."
- Note: "Model: 3 + 5 + 6 + 6 + 9 + 10 = 39; 39 ÷ 6 = 6.5. If 7.8, they divided by 5: count the values, there are 6. If
  6.6, they left out the second 6: every value counts. If 7 or 6, they rounded: the mean can be a decimal. 1 line."

**`B2` The median: an odd number of values** (1 min, teaching, worked then typed alone, `stat1-V6` f1; pack "what": "the
median is the middle value once the data is in order"; 2024 OL Q1(a)(i)-(ii) scheme lists "Order of scores" as the
first of three items, read). Put the values in order, smallest to largest, first. A repeated value stays in every time
it appears. With an odd number of values, the median is the one in the middle: for n values it is at position
(n + 1) ÷ 2. Worked: 9, 3, 7, 4, 7, 6, 5 in order is 3, 4, 5, 6, 7, 7, 9; (7 + 1) ÷ 2 = 4, the 4th value, 6, with 3
values before it and 3 after it in the ordered row. Trap, by name: (n + 1) ÷ 2 gives the position, not the median.
- Model: in order 6, 9, 14, 17, 21; the 3rd value, 14.
- Prompt: "Find the median of 14, 9, 21, 6 and 17. Give the ordered list, then the median."
- Note: "Model: 6, 9, 14, 17, 21; (5 + 1) ÷ 2 = 3, the 3rd value, 14. If 21, they took the middle of the unordered list:
  confront it, order first. If 3, they gave the position, not the value. 1 line."

**`B3` The median: an even number of values** (1 min, teaching, worked then half-done typed, `stat1-V6` f2; same pack
line). With an even number there is no single middle value. (n + 1) ÷ 2 then gives a half, like 3.5: the median is
halfway between the two values either side of that position. Add them and halve. Worked: 4, 10, 7, 2, 9, 6 in order is
2, 4, 6, 7, 9, 10; (6 + 1) ÷ 2 = 3.5, so halfway between the 3rd and 4th values, (6 + 7) ÷ 2 = 6.5. Half-done: Bear
gives the count and the position; the student orders and finds the middle two.
- Model: 12, 15, 15, 18, 21, 22, 26, 30; the 4th and 5th are 18 and 21; (18 + 21) ÷ 2 = 19.5.
- Prompt: "These 8 values are not in order: 26, 15, 30, 12, 15, 21, 22, 18. (8 + 1) ÷ 2 = 4.5, so the median is halfway
  between the 4th and 5th values. Put the values in order, then give the median."
- Note: "Half-done, invented. Model: 12, 15, 15, 18, 21, 22, 26, 30; (18 + 21) ÷ 2 = 19.5. If 21, check their list: both
  15s stay in. If 18, confront it: halfway between the middle two. If 4.5, that's the position, not the value. If 13.5,
  they took the middle two of the unordered list (12 and 15): order first. 1 line."

**`B4` The mode** (1 min, teaching, worked then typed alone, `stat1-V7` f1; pack "what": "the mode is the value that
turns up most"). The mode is the value that appears most often. The mode is the value, not how many times it appears.
In the hook, 2 children (two families had 2). The three names, once more: the mean shares out, the median is the middle,
the mode is the most common.
- Model: 9 (it appears three times).
- Prompt: "Find the mode of 4, 9, 2, 9, 5, 1, 9. Give a number."
- Note: "Model: 9, which appears 3 times. If 3, that's how often, not the value: the mode is 9. If 5, that's the
  median, the middle. If 5.57 or 5.6, that's the mean. The mode is the most common value. 1 line."

**`B4b` The range** (0.5 min, teaching, choice, `stat1-V14`; `maths-content.js` maths22 "Range = max − min"; the range
is on 10 OL/HL parts, 7 OL papers and 3 HL (listed in "What this version settles"); syllabus 1.6's "variability –
range" is in the Foundation level table only, so it is not cited as OL/HL evidence; 2024 OL Q1(a)(iii) scheme "X = 36, Range = 61, 36 + 61 = 97", 5C (0, 2, 3, 5), read; trap from `maths-exam-info.js`
line 330, "Writing the range as an interval 54 to 85 instead of 31", and the 2026 HL Q1(a) scheme's "Apply a * once
if the range and/or the IQR are given as an interval instead of a value", read). The range is not an average: it says how spread
out the values are. The range is the largest value minus the smallest. It is one number, never an interval like "from
4 to 15". (Statistics 5 measures spread in other ways.)
- Model: 23. (`stat1-V14` uses different numbers.)
- Question: "Find the range of 12, 30, 7, 25 and 18. Pick one." 23 **(right)**; 7 to 30; 18.
- Replies: "7 to 30 gives the smallest and the largest, but the range is one number: 30 − 7 = 23." "18 is the median,
  the middle of 7, 12, 18, 25, 30. The range is the largest minus the smallest: 30 − 7 = 23." Right: "Yes. The largest
  minus the smallest, 30 − 7 = 23: one number."
- Checked: range 23, median 18.

**`B5` Which average fits labels** (0.5 min, teaching, choice, `stat1-V7` f2). For categorical nominal data the mode is
the only average: you can find the most common favourite subject, but you can't add subjects for a mean or put them in
order for a median.
- Model: the mode. (`say` and `stat1-V7` f2 use favourite subjects; the question uses a different nominal case.)
- Question: "A class records the county each student was born in. Which average can be found for this data? Pick one."
  The mean; the median; the mode **(right)**.
- Replies: "The mean needs you to add the values, and you can't add counties. The mode can be found: the most common
  county." "The median needs the values in order, and counties have no order. The mode can be found: the most common
  county." Right: "Yes. The most common county is the mode."

**`B6` What the median tells you** (2.5 min at 0.5 a mark, teaching, worked sentence then a real part alone, `stat1-V8`;
2015 OL Q9(b)(iii) model answer "250 girls are 164·5 cm tall or taller and 250 girls are 164·5 cm tall or shorter",
read; 2024 OL Q1(a)(ii) scheme "Explanation: Half the students scored more than 74 and half scored less", read; learn tip
B76 "The explanation is a mark of its own"). The median is the middle of the ordered list: as many values come before
it as after it. Count places in the list: a repeated value takes a place each time it appears. When a question asks what the median means, name both halves, with the number and the people in the
question. Worked, on a different case: "The median mark of 30 students is 62. This means half the students, 15, scored
62 or more, and half, 15, scored 62 or less." Then 2015 OL Q9(b)(iii), quoted in full without its crop
(`exam-images/maths/2015/ordinary-p2-q9-b.webp` also prints the table and (i), (ii)). Bear says this is a real Ordinary
Level part, to try alone.
- Model (scheme): 250 girls are 164.5 cm tall or taller and 250 girls are 164.5 cm tall or shorter.
- Prompt (the paper's facts, then its question): "A sample of 500 girls had their heights measured. 2015 Ordinary Level
  Q9(b)(iii): The median height of the girls in the sample is 164.5 cm. Explain what this means in the context of the
  heights of the 500 girls. One or two lines."
- Note: "Done alone, 2015 OL Q9(b)(iii), 5 marks, scale 5B (0, 3, 5). Model: 250 girls are 164.5 cm tall or taller and
  250 are 164.5 cm tall or shorter. Full credit: indicates the middle of the sample. Partial credit (3): an incomplete
  explanation, e.g. 'Half are tall'. If 'the average height', confront it: say what is on each side of 164.5 cm. Help
  one step at a time, never the whole answer. 2 lines."
- Scale read from `exam-images/maths/2015/ordinary-p2-q9-ms-4.webp`: "(b)(iii) Scale 5B (0, 3, 5). Partial credit:
  Presents an incomplete explanation e.g. 'Half are tall'. Full Credit: Indicates 'middle' of the sample." Model answer
  from `ordinary-p2-q9-ms-1.webp` (both read).

**`round-1` Marked round 1** (2 min, practice, Sonnet; box title "Round 1"; invented, so no marks shown; 5 questions,
the §11 limit). Copybook first; type the answers.
1. "Classify the mass of a newborn baby as categorical nominal, categorical ordinal, numerical discrete or numerical
   continuous, and give a reason in one line." Model: numerical continuous: mass is measured and can take any value in a
   range, like 3.45 kg.
2. "Find the mean of 2, 4, 4, 5 and 10. Give a number." Model: 25 ÷ 5 = 5.
3. "Find the median of 11, 3, 8, 6, 14 and 9. Give a number." Model: in order 3, 6, 8, 9, 11, 14; (8 + 9) ÷ 2 = 8.5.
4. "Find the mode of 5, 8, 2, 8, 5, 8 and 1. Give a number." Model: 8 (three times).
5. "Find the range of 41, 18, 33, 52, 26 and 47. Give a number." Model: 52 − 18 = 34.
- Note traps as conditions: "If question 1 has the type with no reason, it's partly. If question 3 is 7, they took the
  middle two of the unordered list (8 and 6): confront it, order first. If question 3 is 8 or 9, halfway between the
  middle two. If question 3 is 3.5, that's the position. If question 4 is 3, they gave how often, not the value. If
  question 5 is '18 to 52', the range is one number: 34. If 52, that's the largest value: take away the smallest." Ends
  "Mark each right, partly or wrong, and fix what's wrong."

**Fix reserve, Part 1** (2 min, teaching): one fix by the rule below.

**`half`** (0.5 min, `milestone: "half"`, "Start the second half"). That's the kinds of data, the three averages of a list and
the range. The second half works backwards from a given mean, finds a list of numbers from its
averages and range, and ends on a real Ordinary Level question.

### Part 2: working backwards from a given mean

#### Teach E: working backwards from a given average (`stat-averages`)

**`E1` From a mean back to a total** (5 min at 0.5 a mark, teaching, worked then half-done typed, `stat1-V11`; pack
`how.ordinary` "a missing value from a given mean"; 2024 OL Q1(b), scale 10C (0, 4, 5, 10), read). If the mean is
total ÷ how many, then total = mean × how many. Worked: four numbers have a mean of 15, so they add to 4 × 15 = 60; three
of them are 10, 12 and 20, which add to 42; the fourth is 60 − 42 = 18. Trap, by name: the mean is not one of the
values, and averaging the known numbers gives nothing. Use mean × how many. Half-done, on a real Ordinary Level part:
Bear writes the mean as total ÷ how many, "(15 + 16 + 19 + t + 26) ÷ 5 = 19.6". One tap says that this first line alone,
the formula with every number in, is worth 5 of the 10 marks on this part's scheme.
- Model: 19.6 × 5 = 98; 15 + 16 + 19 + 26 = 76; 76 + t = 98; t = 22.
- Prompt (the paper's facts, then its question): "Five students' scores were 15, 16, 19, t and 26, where t ∈ N (t is a
  natural number: 1, 2, 3 and so on). 2024 Ordinary Level Q1(b): The mean of the five scores is 19.6. Work out the value
  of t. The first line is (15 + 16 + 19 + t + 26) ÷ 5 = 19.6. Type the total of the five scores, then t."
- Note: "Half-done, 2024 OL Q1(b), 10 marks, scale 10C (0, 4, 5, 10). Model: total 19.6 × 5 = 98; the four known scores
  add to 76; t = 98 − 76 = 22. Bear's line is High Partial (5); 98 and t = 22 complete it to 10. If wrong, ask for their total of the five scores. If 19, they averaged the four
  known scores: confront it, the mean gives the total, 19.6 × 5. If 3.92 or 4, they divided by 5 instead of multiplying.
  Help one step at a time. 1 line."
- Scale read from `exam-images/maths/2024/ordinary-p2-q1-ms-1.webp`; question from `ordinary-p2-q1-2.webp`.

**`E1b` Find the numbers from their averages and range** (1 min, teaching, worked then half-done typed, `stat1-V15`; new in the
split, unreviewed; pack `stat-averages` "what": "the mode is the value that turns up most"; `maths-content.js` maths22
"Range = max − min"; E1's total = mean × how many; B2's median of an odd count). Some questions give the averages and the
range, and ask for the values. Write the values in order as blanks, then use one fact at a time. The median of five
values is the 3rd. The mode turns up most, so at least twice: it fills at least two places on its side of the median,
the 1st and 2nd if it is below the median, the 4th and 5th if it is above. The range is the largest minus the smallest,
so it works backwards too: the largest is the smallest + the range. The mean gives the total, mean × how many. Worked: five whole numbers, smallest to largest, have a median of 8, a mode of 10 and a mean of 7, and the
smallest is 3. The 3rd is 8. 10 must appear at least twice, and it is above 8, so the 4th and 5th are 10. The total is
5 × 7 = 35, so the 2nd is 35 − 3 − 8 − 10 − 10 = 4. The numbers: 3, 4, 8, 10, 10. Half-done, with the mode below the
median and no mean: Bear gives three facts and says the 4th number isn't fixed; the student places the median, the
mode and the largest. (The mean was practised in the worked case and in E1.)
- Model: 1st and 2nd 4, 3rd 7, 5th 4 + 10 = 14 (the 4th is any whole number from 8 to 13).
- Prompt: "Five whole numbers, written from smallest to largest, have a median of 7, a mode of 4 and a range of 10.
  The 4th number can't be found from these facts. Give the 1st, 2nd, 3rd and 5th numbers."
- Note: "Half-done, invented. Model: 4, 4, 7, then the 5th is 4 + 10 = 14; the 4th is any whole number from 8 to 13.
  The mode 4 is below the median 7, so the two 4s are the 1st and 2nd. If the 4s are 4th and 5th, the list is out of
  order: 4 is below 7. If the 5th is 10, they gave the range: the largest is the smallest + the range, 4 + 10 = 14. If
  the 3rd is 4, the median is the 3rd: 7. Help one step at a time. 1 line."
- Checked by script: 3, 4, 8, 10, 10 has median 8, mode 10 and mean 7; the half-done's facts fit exactly 4, 4, 7, d,
  14 with d from 8 to 13 (whole numbers 0-40 searched), so its four asked numbers are fixed.

**`before` Habits for the paper** (0.5 min, teaching, `redo: true`, next "I'm ready"). Missed taps come back first. Five
taps: the unsplit lesson's taps 1-4 word for word, and tap 5, new in the split review (word counts by script, each
under §7's 60):
- Tap 1, the median (56 words): "Order the values before you find a median, repeats included. Ordering is one of the
  three things marked when a median is asked for (2024 Ordinary Level Q1(a)). To explain a median, use the question's
  people and numbers. The median is the middle of the ordered list: as many values come before it as after it."
- Tap 2, mode and range (27 words): "The mode is a value, never a frequency. The range is one number, the largest value
  minus the smallest, never an interval like 'from 4 to 15'."
- Tap 3, the working line (55 words): "Write total ÷ how many with every number in before you work it out. That line earns
  high partial credit if the arithmetic slips (2023 and 2024 Ordinary Level). A right answer with no working doesn't
  always earn full marks: on 2025 Higher Level Q4(c) it earned 3 of 10. So always write the line."
- Tap 4, the rest (31 words): "Round exactly as asked: wrong rounding costs a mark. A given mean gives you a total, mean ×
  how many. Work in your copybook; in the box, type the key lines."
- Tap 5, a list from its facts (new in the split review, 58 words): "When a question gives the median, mode, range or
  mean and asks for the values, write the values in order as blanks and fill one fact at a time: the median is the
  middle place, the mode fills at least two places, the largest is the smallest plus the range, and the total is
  mean × how many."
- (The unsplit tap 5, the booklet habit, is not here: the booklet's mean lines are printed only on `stat1-V9` f1, which is
  now in Statistics 2, so this lesson would point to a line it never showed. Open decision 13.)

**`exam` A real exam question** (5 min, exam, Sonnet, img `stat1-2025-q6b.webp`). See "The exam".

**`close` Back to the families** (1 min, unscored typed). At the start, whether the mean of 0, 1, 2, 2 and 3 children
was a whole number was a guess; now it is 1.6. A fresh case:
- Model: mean 11 ÷ 6 = 1.83 (to 2 decimal places); median (1 + 2) ÷ 2 = 1.5. No family has either number of children.
- Prompt: "Six families have 0, 1, 1, 2, 3 and 4 children. Find the mean number of children per family, correct to 2
  decimal places, and the median."
- Note: "Close, not marked. Model: mean 11 ÷ 6 = 1.83; median halfway between the 3rd and 4th, (1 + 2) ÷ 2 = 1.5. If
  the mean is rounded to 2, say the mean can be a decimal. If the median is 1 or 2, halfway between the middle two.
  2 lines." Then "A quick re-check in a few days will make it stick." (art. 6)

## Optional steps (short on time)
| Step | Minutes | Why it can go |
|---|---|---|
| `A5` One value or two | 0.5 | No tagged past part asks univariate or bivariate, and nothing later in this lesson needs it (§8's rule). But it is in the skill's `skills.json` output and syllabus 1.6, and Statistics 7 (scatter plots) relies on it, so a student who skips it misses a course idea (open decision 5). |

- **With it:** 30.5 minutes, teaching 20.5 (67%; 59% strict), testing 8.5. **Without it:** 30 minutes, teaching 20 (67%;
  58% strict), testing 8.5.
- Every other teaching step is asked on a past paper or needed by a later step, so it isn't marked (§8's rule). Candidate
  that nearly fails the rule, for you: `A2` (nominal against ordinal is never asked alone 2015-2026, but B5's "which
  average fits" leans on it and the 2015 tick-box lists both; the unsplit's `round-2` question 5, which asked it, was
  dropped in the split). Making it optional would save 0.5 more.
- No whole skill is optional: A keeps A1-A4; B keeps B1-B6 and B4b; E1 and E1b are core, since the exam needs both. B4b
  (range) is on 10 past parts, on 7 OL papers and 3 HL (see "What this version settles"), so it isn't optional by §8's
  rule.

## The exam
**2025 OL Q6(b), 10 marks, on `stat1-2025-q6b.webp`.** Bank id `maths-pp-2025-ordinary-p2-q6`, part "(b)", 10 marks
(bank), the same in the scheme (`exam-images/maths/2025/ordinary-p2-q6-ms-1.webp`, read 2026-12-14). `skill-tags.json`
tags it `stat-averages` (main) and `eq-linear`. (The bank files the whole question under maths24, since (a) is the
empirical rule; part (b)'s topic is maths22.)
- **Why Ordinary Level.** §12 says Higher Level parts until §18's level question is settled. No unwalked Higher Level
  part tests this lesson's topics (`skill-tags.json`, the unsplit outline's count of 8 HL parts, each re-read for it):
  2022 HL Q8(c) needs a median's forcing and two unknowns, which are Statistics 2's E2 and E3, and is Statistics 2's
  exam; 2024 HL Q1(a)(i)-(iii) is one 15D scale, over §11's 12, and needs a stem-and-leaf plot (Statistics 4); 2025 HL
  Q4(c) is a grouped mean (Statistics 2), walked in `stat-grouped-mean.more.js` and `L20.json`; 2019 HL P1 Q6(a)(ii)
  needs surds; 2020 HL Q8(e), 2023 HL Q5(a), 2025 HL Q4(a) and 2026 HL Q1(a) have another skill as the main one. **So
  the Ordinary Level ending is forced by what the bank has for these topics. It is not a ruling on LESSONS.md §18's
  level question**, which stays open (open decision 2).
- Question, as printed: "Eoin writes down 5 positive whole numbers, from smallest to largest. For these 5 numbers: the
  median is 9; the mode is 6; the range is 11; the mean is 10. Find the 5 numbers that Eoin writes down." (The paper
  prints the four facts as bullets.) Answer: five empty boxes.
- `say`: "This is 2025 Ordinary Level, Paper 2, Question 6(b). Answer as you would in the exam: no notes, no hints. Do
  your working in your copybook, then type the key lines of your working and the five numbers."
- Box title "2025 Ordinary Level, Q6(b): 10 marks". One question, starting "(b)" (§12): "(b) Eoin writes down 5
  positive whole numbers, from smallest to largest. For these 5 numbers: the median is 9; the mode is 6; the range is
  11; the mean is 10. Find the 5 numbers that Eoin writes down. (10 marks)"
- **Model** (worked for this split, and the same as the scheme's model, 6, 6, 9, 12, 17, and the bank's worked
  solution): the median of 5 numbers in order is the 3rd, so the 3rd is 9. The mode, 6, must appear at least twice; it
  is below 9, so only the 1st and 2nd can be 6. The range is 11, so the largest is 6 + 11 = 17. The mean is 10, so the
  five add to 5 × 10 = 50; 6 + 6 + 9 + 17 = 38, so the 4th is 50 − 38 = 12. Checked by script: 6, 6, 9, 12, 17 is the
  only list of five positive whole numbers (up to 59) with median 9, mode 6, range 11 and mean 10.
- **Scale read from the same image:** "Scale 10D (0, 3, 5, 7, 10). Four items involved in solution: 1. Median of 9 2.
  Mode of 6, 6 3. Range of 11 4. Mean of 10. Low Partial Credit: Work of merit, for example, displays some knowledge of
  mean or median or range or mode; One item correct. Mid Partial Credit: Two items correct. High Partial Credit: Three
  items correct." For (b) the scheme prints no line on answers without work and no * penalty ("Accept correct answers
  without work" is printed for (a)(i) only).
- **Note draft** (934 characters by script after the split review; §11's limit is 1,200 with the wrapper and the "mark
  each one" line, about 1173 with them, by the same 239-character allowance as before, so under, but tight: count it at
  build), written to open decision 10's proposed rule (the scale, the partial-credit lines word for
  word, award only those scores, how a * applies): "Exam marking: 2025 OL Q6(b), out of 10. Scale 10D (0, 3, 5, 7, 10): award only 0, 3, 5, 7 or 10. Model: 6, 6, 9, 12, 17 (3rd: the median, 9; the mode 6 is below 9, so 1st and 2nd; largest 6 + 11 = 17; total 5 × 10 = 50, 4th 50 − 38 = 12). Scheme items: 1. Median of 9; 2. Mode of 6, 6; 3. Range of 11; 4. Mean of 10. Count an item correct when their five numbers have it (6, 6, 9, 10, 17 has the median, mode and range, but a mean of 9.6: three items). Fewer than five numbers: count the items their working shows. The mode item needs 6 more often than any other number. Low Partial (3): work of merit, for example, displays some knowledge of mean or median or range or mode; or one item correct. Mid Partial (5): two items correct. High Partial (7): three items correct. 10: all four, with or without working. No * applies on this part. Accept x, * or / for the signs. Say which items their numbers meet and give the score out of 10."
- **Four lines of that note are this outline's reading, not the scheme's** (open decision 11): "count an item correct
  when their five numbers have it" (the scheme lists the items, not how to count them on a wrong list); "fewer than
  five numbers: count the items their working shows" and "the mode item needs 6 more often than any other number"
  (added in the split review, for a list left unfinished or with a tied mode); and "10 with or without working" (the
  scheme's (b) prints no line on bare answers, and its model is the five numbers alone).
- **Why this part.**
  - It is entirely on `stat-averages`: the median of an odd count (B2), the mode (B4), the range (B4b), the mean to a
    total (E1), and filling an ordered list from its averages and range (E1b). The `eq-linear` tag is the one-step equation
    38 + d = 50 (check-3's skill).
  - One answer box, 10 marks (§12, under 12), scheme image present. The maths bank has no `offSpec` field; the 2027
    rule rests on `maths-exam-info.js` ("Maths keeps its current specification").
  - **Not walked anywhere.** Learn B83 cites only 2025 OL Q6(a)(i) (grep, 2026-12-14); no pack, older lesson or other
    learn file cites (b). **Before `exam`, no tap, note, prompt or picture cites 2025 OL Q6(b)** (§12's test). Its
    mentions in this file ("What this version settles"' range list, "Content errors", the open decisions) are for you
    only and must never go into an earlier step's note. B4b's source line, which cited 2026 OL Q5(a)(i), now cites 2024
    OL Q1(a)(iii), the swap the unsplit outline listed for this choice.
- **A different case from every worked example** (§5, §17.2): E1b's worked list (3, 4, 8, 10, 10) has its mode above
  the median, gives the smallest value outright and uses no range; its half-done (4, 4, 7, d, 14) has its mode below
  the median and a range, but no mean, and leaves the 4th open. E1 has one unknown and a mean only. Every list shown or
  asked before `exam` was scripted against the exam's four items (split review): none meets more than one. B1's list (3, 5, 6, 6,
  9, 10) has a mode of 6, but six numbers. Three share only the range of 11: `stat1-V14` (4, 8, 15, 5, 13, B4b's picture; it was 4, 9, 15, 6, 11, which had the median 9 as
  well, so it is changed), `round-1` question 3, and E1's 2024 list (15, 16, 19, 22, 26), each one item, Low Partial at
  most. No worked example's model answer would score more than that on (b).
  **Honestly:** E1b now teaches every move the exam needs: the mode's places on both sides of the median, the range
  read backwards and the mean to a total. What is left for the exam is doing all four in one list, alone.
- **Guided practice first** (art. 13): the median of a list (B2, B3, `round-1`), the mode (B4, `round-1`), the range
  (B4b, `round-1`), mean to total (E1), filling a list from its averages and range (E1b).
- **Its weakness:** it tests none of Teach A (data types, whose one real part is walked) and no explanation of a median
  (B6); and it is an Ordinary Level ending for a lesson Higher Level students take too (open decision 2).

## The 15-minute version (13.5 minutes; teaching 10; not built)
Cut from the unsplit lesson's 15-minute version, whose frequency-table and grouped steps went to Statistics 2, with B4b
added.
1. `intro` (0.5), `check-1` order of operations (0.5).
2. Hook `A0` (1).
3. Teach (6.5 min): `A1` numbers or labels (0.5); `A3` separate values or any value (0.5); `B1` the mean (1); `B2` the
   median, odd (1); `B3` the median, even (1); `B4` the mode (1); `B4b` the range (0.5); `E1` mean back to a total, worked,
   then an invented half-done ("Six numbers have a mean of 12, so they add to 6 × 12 = 72. Five of them are 8, 10, 11, 15
   and 20. Find the sixth number."; model 8) (1). Plus one fix (2).
4. One marked box (2, Sonnet), 2 questions: classify the mass of a newborn baby as numerical discrete or numerical
   continuous, with a reason; the median of 11, 3, 8, 6, 14, 9.
5. `close` (1).
- Total 13.5: teaching 10 (intro 0.5, hook 1, eight steps 6.5, the fix 2), testing 2.5 (check 0.5, box 2), close 1.
  **Teaching 74%**, or 8 of 11.5 (70%) without the fix. No real exam part is used and there is no exam.
- It drops nominal and ordinal (A2, A4, A5), "which average fits" (B5), what a median means (B6), the real part E1's
  2024 paper, E1b, the full round and the exam. The exam needs at least 5 more minutes, so it goes to the next sitting.

## The 5-minute version (5 minutes; teaching 4, or 2 without the fix; not built): one idea, one check
1. `intro`, one line (0.5).
2. Teach one idea, the mean as a share-out, with `stat1-V1` f1 then f2 (1.5 min): A0's five families, 8 children, a
   level line at 1.6 each; total ÷ how many, and the mean need not be one of the values.
3. One question that checks transfer, not copying (1 min, typed, Haiku): "The mean of 5 numbers is 6. What is the total
   of the 5 numbers? Give a whole number." Model: 5 × 6 = 30. It runs the share-out backwards, which was never shown.
4. One fix (2 min) if it's wrong.
- Total 5: teaching 4 (intro 0.5, teach 1.5, fix 2), testing 1. Without the fix, teaching 2 against testing 1. No
  opening check.

## Branches that apply anywhere
- Distress: stop the lesson (art. 28). Pushback on a correct fact: Bear holds it (art. 33).
- "I used my calculator" or "my calculator's stats mode gave …": fine; Bear asks for the total and how many values, since he
  can't see it.
- Signs: every typed note accepts "x", "*" and "/" (decision 14).
- Level (not built): both skills are Junior Cycle or Ordinary Level; OL and HL take the same lesson, and its ending is
  Ordinary Level (open decision 2). A Higher Level student who wants a harder ending can take Statistics 2's, 2022 HL
  Q8(c).

## Fix rule, by kind of mistake (art. 16)
- **Didn't know it:** teach it: two or three lines aimed at the gap, with the step's picture, then one check worded
  differently (new numbers, never the same question).
- **Misconception** (any row in the table below): confront it by name, show why it fails with the picture (the share-out
  level line, the ordered row, the boxes filled one fact at a time), give the right idea, then one check worded
  differently.
- **Couldn't recall** (got it right earlier in the lesson): no re-teaching; a nudge, and it comes back in the next round
  or the re-check.
- **Exam technique** (knew it, wrote what the scheme doesn't pay): name the marks lost and the scheme line:
  - a type with no reason: low partial credit only (2015 OL Q9(a), read);
  - a median "explained" as "half are tall": partial credit only (2015 OL Q9(b)(iii), read);
  - wrong rounding: full credit −1 (2023 OL Q4(b), read);
  - a bare wrong answer with no formula: nothing, where the substituted formula would have earned high partial credit
    (2023 OL Q4(b), 2024 OL Q1(b), read);
  - a bare right answer: full marks on some parts, not on others (2025 HL Q4(c) put it at Low Partial, 3 of 10, read), so
    Bear asks for the line;
  - the range written as an interval: full credit −1 (2026 HL Q1(a) scheme: "Apply a * once if the range and/or the IQR
    are given as an interval instead of a value", read).
- **Slip** (a wrong total, a misread value): point it out once; ignore unless it repeats. Maths schemes take a slip off
  within the scale, so say what it would cost.
- One mistake is a hint, two a pattern (art. 19). A student who gets B1, `round-1` question 2 and E1 wrong by dividing
  by the wrong count has the count wrong, not the mean: fix the root (art. 15) with `stat1-V1` f2 (the share-out).
- Copybook and calculator: Bear can't see either. If a typed answer is wrong, he asks for the line before it (the total,
  the count, the ordered list) rather than guessing where it went wrong.

## Misconceptions targeted, with their refutations
There are no maths point MCQs and no Chief Examiner's Report in the repo (`01-candidates.md`), so every source is a
scheme line (read on its image), a pack's text, the novice critic (2026-12-14) or a guess. Rows the novice critic held
while walking through version 1 say so; the step in brackets after "novice critic" is a **version 1** id (see the id map
in the unsplit file's critique log). The "Where" column uses this lesson's ids.


| Misconception | Source | Refutation (what Bear shows) | Where |
|---|---|---|---|
| The mean of whole-number data must be a whole number, or should be rounded to one | novice critic, 2026-12-14 (A0); 2023 OL Q4(b) scheme pays 7.05 points per game and takes a mark for wrong rounding (read) | `stat1-V1` f2: 8 shared by 5 is a level line at 1.6 | A0, B1, `close` |
| The mean must be one of the values in the list | novice critic, 2026-12-14 (B1) | `stat1-V1` f2: no family has 1.6 children | B1, E1b |
| Mixing up which word is mean, median and mode; "average" always means the middle | novice critic, 2026-12-14 (A0, B4) | A0 names all three; B4's recall line and `stat1-V7` f1's key: share out, middle, most common | A0, B4, `round-1` |
| A number used as a name (jersey number, phone number) is numerical data | novice critic, 2026-12-14 (A1); guess from the pack's "a number you can do arithmetic with" | `stat1-V2`: the jersey card in the label pile | A1 |
| Ordinal and nominal swapped, or any category is ordinal | novice critic, 2026-12-14 (A2); pack defines both | `stat1-V3`: S, M, L on an arrow against colours in a heap | A2 |
| Discrete means whole numbers only; any number with a decimal is continuous | novice critic, 2026-12-14 (A3); pack example (shoe size with half sizes is discrete) | `stat1-V4` f1: 40, 40.5, 41 as separate dots, nothing between them | A3, A4 |
| Discrete means counted, so anything not counted (shoe size) is continuous | teacher critic, 2026-12-14 (stage 2b); pack test "separate values you could list" | A3: separate values or any value in a range is the test, counted or measured only the usual sign | A3 |
| Continuous "because it's a number" | guess | separate values against any value in a range, `stat1-V4` f1 | A3, A4, `round-1` 1 |
| A tick with no reason answers "classify" | 2015 OL Q9(a) scheme: Low Partial "Tick … with no explanation" (read); pack tip | `stat1-V4` f2: the explanation line under the tick | A4, `round-1` 1, fix rule |
| Only "continuous" can be right for height | 2015 OL Q9(a) scheme gives full credit for "A tick and a correct explanation for Numerical Discrete" (read) | not taught either way; no step asks the type of height; a note meeting it accepts discrete with a sound reason (open decision 6). (Version 2 also cited 2025 HL Q4(c)'s "integer-valued" line here; that line is about grouped intervals, so it moved to D2.) | notes |
| Dividing by the wrong count, or leaving out a repeated value | guess | B1: count every value, repeats included | B1, `round-1` 2 |
| A repeated value is dropped when ordering | novice critic, 2026-12-14 (B2) | `stat1-V6` f1: both 7s kept, "a repeat counts every time"; B3's half-done has two 15s | B2, B3 |
| Taking the middle of an unordered list as the median | novice critic, 2026-12-14 (`round-1`); 2024 OL Q1(a) scheme makes ordering one of three items (read) | `stat1-V6` f1: the blocks slide into order first | B2, B3, `round-1` 3, `before` |
| (n + 1) ÷ 2 is the median, not its position | guess | B2's worked line: position 4, value 6 | B2, B3 |
| With an even count, the median is one of the middle two | novice critic, 2026-12-14 (B2) | `stat1-V6` f2: halfway between the bracketed pair | B3, `round-1` 3, `close` |
| The mode is the frequency, not the value | guess | `stat1-V7` f1 ("3 is how often, not the mode") | B4, `round-1` 4 |
| The range is an interval ("from 4 to 15"), or the largest value | `maths-exam-info.js` line 330 trap "Writing the range as an interval 54 to 85 instead of 31"; 2026 HL Q1(a) scheme applies a * for it (read) | `stat1-V14`: "4 to 15" struck through, one number | B4b, `round-1` 5, `before` |
| You can find a mean or median of categorical nominal data | guess | `stat1-V7` f2: mean and median of subjects struck through | B5 |
| The median "means the average", or "half are tall" | novice critic, 2026-12-14 (B4); 2015 OL Q9(b)(iii) scheme: partial credit for "Half are tall" (read) | B6's worked sentence; `stat1-V8`: 5 before it, 5 after it | B6, `before` |
| There are always as many values below the median as above it | teacher critic, 2026-12-14 (stage 2b): version 2's own wording; Statistics 2's C4 table has 9 below and 6 above | the rule by place in the list: "as many values come before it as after it"; equal counts only for different values (Statistics 2's E2) | B6, `before` |
| A bare right answer always earns full marks | 2025 HL Q4(c) scheme, "Correct answer with no supporting work" under Low Partial (read) | `before` tap 3 | `before`, fix rule |
| A given mean is the missing value, or the known values are averaged | novice critic, 2026-12-14 (E1); 2024 OL Q1(b) scheme Low Partial "Correct relevant formula" (read) | E1's trap line; E1b's worked case (total 5 × 7 = 35); `stat1-V11`: mean × how many = total | E1, E1b |
| A given mode can appear once, or sit anywhere in the ordered list | guess (split, 2026-12-14; split review) | `stat1-V15`: the two 10s fill two places side by side, above the median, "at least twice"; E1b's half-done: the two 4s go 1st and 2nd, below the median | E1b, `before` |
| The largest value is the range itself, or the range minus the smallest | guess (split, 2026-12-14; unreviewed) | E1b's note: the largest is the smallest plus the range; `stat1-V14`: the range is the largest minus the smallest | E1b |

## Analogies, and facts not in the sources (for you, §4)
- **Analogies used:** the share-out (the pack's own words, "the mean shares the total out equally"). The level line, the
  ordered row of blocks and the boxes filled one fact at a time are drawing devices with no fact claim.
- **Facts used and where they come from.** There is no `content/maths/`. `maths-content.js` has one short maths22 note
  set (line 519 on): "Mean: x̄ = Σx / n … Median: middle value when sorted. Mode: most frequent value"; "Range = max −
  min". It agrees with the lesson.
  - **In the syllabus** (`spec-syllabus.pdf`, tables checked with `pdftotext -layout`): "work with different types of
    data: categorical: nominal or ordinal; numerical: discrete or continuous" (1.4) and "central tendency: mean, median,
    mode; variability – range" (1.6) are in the **Foundation-level** tables, with the same caveat as Probability 1's
    decision 7 (the OL/HL tables assume the Junior Certificate content). "Describe the sample (both univariate and
    bivariate data)" is in the **OL and HL** 1.6 table. So the syllabus is OL/HL evidence for univariate and
    bivariate only; for the types of data, the averages and the range the evidence is the tagged OL/HL exam parts.
  - **In the packs**: categorical and numerical; nominal and ordinal; discrete and continuous; shoe size discrete; mean
    as share-out; median as the middle in order; mode as most common.
  - **On a paper or scheme** (read): "X = 36, Range = 61, 36 + 61 = 97" (2024 OL Q1(a)(iii), B4b); the range written as
    an interval takes a * (2026 HL Q1(a)); the median's explanation (2015 OL Q9(b)(iii), 2024 OL Q1(a)(ii)).
  - **Still in no source**, each needing a line in the pack's learn text before build: a number used as a name is
    categorical (A1); the definitions of univariate and bivariate (A5); the mode is the only average for nominal data
    (B5); the median's position (n + 1) ÷ 2, and "a half position means halfway between the two values" (B2, B3; the
    bank's 2019 OL Q7(b) worked solution uses (n + 1) ÷ 2, but no pack says it); "∈ N means a natural number, 1, 2, 3
    and so on" (E1's prompt gloss); **new in the split:** a given mode appears at least twice, so it fills two places
    beside each other in the ordered list, on its side of the median (E1b; only the bank's worked solution of 2025 OL
    Q6(b), this lesson's exam, says it: outline only).
  - **Cut in version 2:** "a data set can have two modes, or none" (no source; some texts call every value a mode when
    none repeats).

## Ids used (checked in the repo, 2026-12-14)
- Lesson `maths-statistics-1`: not in `lessons/index.js` (0 hits). Chapter `maths22` in `skills.json`.
- Skills: `stat-data-types` (OL, syllabus 1.4, no prereqs), `stat-averages` (JC, 1.6, needs `num-order-operations`).
  Opening-check ids: `num-order-operations` (JC, maths10), `fin-estimate` (OL, maths13, rounding), `eq-linear` (OL,
  maths6). Later owners named here: `stat-distribution-shape` (Statistics 4, output "effect on mean vs median"),
  `stat-outlier-effect` (Statistics 6), `stat-scatter-correlation` (Statistics 7) (`skills.json` and `series.json`, read
  2026-12-14).
- Packs read: `maths-skills/stat-data-types.js`, `.more.js`; `stat-averages.js`, `.more.js`. Learn whiteboards
  `pipeline/requirements/maths/learn/out/B75.json`, `B76.json`; `B83.json` (grep for 2025 OL Q6: (a)(i) only).
- **Past parts already walked** for these skills (packs and older lessons `L19.json`, `N25.json`, `N35.json`), none used
  as a question here: 2015 OL Q9(a) (used only as A4's worked case), 2016 OL Q5(b), 2020 OL Q8(a)(ii), 2022 OL Q3(a)(i).
- Bank parts used, with images (all present, `ls` 2026-12-14):
  - `maths-pp-2025-ordinary-p2-q6` (b), 10 marks: question `exam-images/maths/2025/ordinary-p2-q6-2.webp` (908 × 368,
    holds (b) alone, read 2026-12-14), scheme `ordinary-p2-q6-ms-1.webp` (read 2026-12-14). The exam.
  - `maths-pp-2024-ordinary-p2-q1` (b), 10 marks: paper `exam-images/maths/2024/ordinary-p2-q1-2.webp`, scheme
    `ordinary-p2-q1-ms-1.webp` (read). `E1`. Its (a)(i)-(ii) scheme lines (same image) cited in B2, B6 and `before`;
    paper `ordinary-p2-q1-1.webp` read.
  - `maths-pp-2015-ordinary-p2-q9` (b)(iii), 5 marks: question `exam-images/maths/2015/ordinary-p2-q9-b.webp`, answer
    `ordinary-p2-q9-ms-1.webp`, scale `ordinary-p2-q9-ms-4.webp` (all read). `B6`. Its (a) scale (same image) cited in
    A3, A4.
  - Read for B4b's swapped source: `exam-images/maths/2024/ordinary-p2-q1-ms-1.webp` ((a)(iii): "X = 36, Range = 61,
    36 + 61 = 97", Scale 5C (0, 2, 3, 5), "Accept correct answer without work", read 2026-12-14).
  - Read for the unsplit versions and relied on here: `2026/higher-p2-q1-ms-1.webp` (the range * line); the range parts
    listed in "What this version settles" (stage 2c).
- New, not yet in the repo: visual ids `stat1-V1` to `stat1-V8`, `stat1-V11`, `stat1-V14`, `stat1-V15`, the `stat-` CSS
  classes (none exist; 0 hits for `.stat-` in `bear-chat.css`), `lessons/img/stat1-2025-q6b.webp`.

## Content errors and gaps found on the way (to fix at source after sign-off)
- **Split `stat-averages` in `skills.json`** (new, for sign-off). The skill now runs across Statistics 1 (lists, the
  range, the mean-to-total move, a list from its averages and range) and Statistics 2 (frequency tables, the median's group,
  working back from a median, two unknowns). `series.json` covers it with Statistics 2's `continues`, so the checker
  passes; at sign-off, split the skill in two (for example a list skill and a tables-and-working-back skill), retag its
  parts in `skill-tags.json`, and drop the `continues` entry.
- **2017 OL Q9(a)(i) is mistagged.** `skill-tags.json` tags it `stat-data-types` (main skill). On the paper
  (`exam-images/maths/2017/ordinary-p2-q9-1.webp`, read) it asks for the invalid or blank votes, a subtraction (33 577 342
  − 33 551 983 = 25 359; the bank's worked solution agrees). So `stat-data-types` has one real past part, 2015 OL Q9(a),
  not two, and the pack's `exam.ordinary.byYear` (1 in 2017) and `main: 2` count it wrongly.
- **Height as discrete.** The 2015 OL Q9(a) scheme gives full credit for "A tick and a correct explanation for
  Numerical Discrete" for height (read). The pack, B75 and the bank teach continuous only. Not wrong, but the learn text
  could say the reason is what earns the marks. (Version 2 added age here from the 2025 HL Q4(c) line "No penalty if data
  is assumed to be integer-valued"; its full line, "i.e., intervals treated as 24 − 29, 30 − 35, and so on", is about
  mid-interval values, not the type of data, so age is withdrawn.)
- **Univariate and bivariate** are in `stat-data-types`'s `skills.json` output, but the pack never teaches them and no
  past part is tagged with them.
- **Range has no owner.** No `skills.json` skill names range as its output, though `maths-content.js` maths22 gives
  "Range = max − min" and the range is on 10 OL/HL past parts, 7 OL papers and 3 HL (listed in "What this version
  settles"; found by a text search of the bank, so not proven complete). (Syllabus 1.6's "variability – range" is in the
  Foundation level table only, so it is not OL/HL evidence.) The range parts are tagged across three skills: six carry
  `stat-averages` (2024 OL Q1(a)(iii), 2025 OL Q6(b), 2026 OL Q5(a)(i), 2024 HL Q1(a); 2020 HL Q8(e) and 2026 HL Q1(a)
  as a second skill), but four do not: 2015 OL Q9(b)(ii) ("largest possible value for the range", 5C), 2018 OL Q7(a)
  ("the range of the rainfall data") and 2019 OL Q7(a) ("the maximum value, the minimum value and the range") are
  tagged `stat-quartiles-iqr` alone, and 2022 OL Q4(c) ("Find the range and the standard deviation") `stat-sd` alone.
  None of Statistics 5's skills outputs range (`series.json`, `skills.json`), so the series check can't see that it is
  taught nowhere. Fix after sign-off: add "range" to `stat-averages`' output; retag 2015 OL Q9(b)(ii), 2018 OL Q7(a)
  and 2019 OL Q7(a) `stat-averages` (2015's with `stat-grouped-mean` too, since it reads the range from groups); and add
  `stat-averages` beside `stat-sd` on 2022 OL Q4(c). The series check then sees the range taught here, and its tagged
  part counts for Statistics 1 and 5 change (open decision 7).
- **Learn tip B76 (stat-averages, ordinary) cites the wrong part.** "For a short part like finding the range, a correct
  answer with no working still gets full marks" cites `maths-pp-2024-ordinary-p2-q1#(a)(i), (ii)` with the quote "Accept
  correct answer without work". On `exam-images/maths/2024/ordinary-p2-q1-ms-1.webp` (read) that line sits under (a)(iii)
  (Scale 5C, the range part); the (a)(i)-(ii) 15D block has no such line. It should cite
  `maths-pp-2024-ordinary-p2-q1#(a)(iii)`.
- **The facts listed under "Still in no source"** are missing from the maths sources.
- **`stat-data-types` has no unwalked past part** (its one real part, 2015 OL Q9(a), is walked), so the chapter test
  (§19) must test it with new questions.

## Needs that don't exist yet
- The 11 visuals, the `stat-` classes in `bear-chat.css` (dark-theme colours, version bumps), and the copy of the 2025
  crop.
- A registry entry: `LESSONS["maths-statistics-1"] = { subject: "maths", title: "Statistics 1: Types of data and
  averages", chapter: "maths22", minutes: 31, … }` (30.5, a guess), first of the Statistics series, after the
  Probability series (§16).
- Voice: every line recorded with Imogen once the text is agreed.
- `tests/lessons.test.cjs` has no maths case and was not run (there is no build). Whether it accepts a scale-marked exam
  note ("out of 10" with levels, not mark points that add up) is not checked.
- Tap counts and words per tap are not counted at outline level. The steps most likely to pass §7's 6 taps or 60 words
  are E1b (four rules, a worked case and a half-done in one typed step) and A3: check them first at build. If E1b runs
  over, split it into E1b (worked) and E1c (half-done): that adds 1 minute (31.5, teaching 21.5, 68%, guesses). `before`
  is counted: five taps of 56, 27, 55, 31 and 58 words.
- Note lengths at build against §11's 1,200: `round-1` has 5 questions (models and traps about 608 characters raw), the
  exam note 934 raw.

## Open decisions for you
1. **Length: decided by you, 2026-12-14: split.** The unsplit lesson was about 45 minutes. This half is about 30.5 (a
   guess), Part 1 about 18 and Part 2 about 12.5; Statistics 2 is about 26.5 (after its split review).
2. **The level of the ending.** The ending is 2025 OL Q6(b), an Ordinary Level part, because no unwalked Higher Level
   part tests these topics ("The exam"). **That is forced by the bank, not a ruling on LESSONS.md §18's level
   question,** which stays yours: do Higher Level students take this Ordinary Level ending (default), skip it, or go on
   to Statistics 2's Higher Level ending? The 31 of 39 tagged parts that were Ordinary Level in the unsplit count are
   now 29 of 36 here (`check_lesson_series.cjs`, HL 7 / OL 29), so an Ordinary Level ending fits this lesson's evidence.
3. **How to count a real past part used as a teaching step** (unsplit decision 2). Default: 0.5 a mark, like the exam, so
   B6 is 2.5 minutes and E1 5. Probability 1 kept its typed real parts at 1 minute. At 1 minute, this lesson would be
   about 25 minutes, teaching 15 (60%).
4. **Ordinary Level parts in the teaching** (unsplit decision 9). `B6` (2015 OL Q9(b)(iii)) and `E1` (2024 OL Q1(b)) are
   OL parts. Keep them (default), or replace them with invented questions in the same style (which would also shorten
   the lesson by about 5.5 minutes under decision 3)?
5. **Univariate and bivariate (`A5`).** Optional here by §8's rule (default), core here, or moved to Statistics 7 where
    scatter plots need it? As an optional step, a student short on time never meets an idea Statistics 7 relies on.
    Moving it changes the series plan.
6. **Height as discrete.** The 2015 OL Q9(a) scheme accepts numerical discrete for height with a correct explanation.
    (Version 2 also named age, from a 2025 HL Q4(c) line that turned out to be about grouped intervals, not data types.)
    Default: teach the pack's test (separate values or any value in a range), ask no question about height itself, and
    accept a sound discrete answer only for height, where a scheme allows it. Leaf length (A3) and a baby's mass
    (`round-1`) are taught as continuous, since no scheme says otherwise. Or add one line saying the reason is what earns
    the marks?
7. **Range.** **New default: taught here**, in `B4b` (a 0.5-minute choice with `stat1-V14`) and `round-1` question 5.
    Version 2 left it to Statistics 5, but none of Statistics 5's skills outputs range, so it was taught nowhere. The
    range is on 10 OL/HL past parts, on 7 OL papers and 3 HL ("What this version settles"); six are tagged
    `stat-averages` (2024 OL Q1(a)(iii), 2025 OL Q6(b), 2026 OL Q5(a)(i), 2024 HL Q1(a), and 2020 HL Q8(e) and 2026 HL
    Q1(a) as a second skill). (Version 3 also cited syllabus 1.6's "variability – range"; that line is in the
    Foundation level table, so it is dropped as evidence.) After sign-off, add "range" to `stat-averages`' output in
    `skills.json`; retag 2015 OL Q9(b)(ii), 2018 OL Q7(a) and 2019 OL Q7(a) (`stat-quartiles-iqr` alone now) as
    `stat-averages`; and add `stat-averages` to 2022 OL Q4(c) (`stat-sd` alone now), so the series check sees it (see
    "Content errors"). Or move it to Statistics 5 by adding range to `stat-quartiles-iqr`'s output and retagging the four range
    parts whose main skill is `stat-averages` (2024 OL Q1(a)(iii), 2025 OL Q6(b), 2026 OL Q5(a)(i), 2024 HL Q1(a); 2020
    HL Q8(e) and 2026 HL Q1(a) already have `stat-quartiles-iqr` as main) and 2022 OL Q4(c) instead. Agree?
8. **Sources for the facts in no source** (§4): add them to the packs' learn text first (default), or drop them where
    possible?
9. **Worked example first, or a copybook attempt first?** (unsplit decision 15.) This outline shows a worked example,
   then a half-done one, then the student alone (art. 9). The older maths skill lessons ask the student to try the
   problem in the copybook before the walkthrough (memory note maths-skill-teaching). Default: worked first. Or, a
   middle way: on E1 and E1b the student tries in the copybook before Bear's first tap?
10. **How a maths note gives the marks** (unsplit decision 17; `01-candidates.md`, "How a Maths lesson differs" and
    "Brief problems found"). LESSONS.md §10 says to list the scheme's mark points word for word and the test checks that
    they add up to N. Maths schemes mark on levels with * penalties. Here the exam note (10D (0, 3, 5, 7, 10)) quotes
    the Low, Mid and High Partial lines and says "award only 0, 3, 5, 7 or 10"; E1's note gives High Partial only (10C
    (0, 4, 5, 10)); B6's gives its one "Partial credit" line (5B (0, 3, 5)). Proposed rule for maths: a note gives the
    scale, quotes the partial-credit lines its scale has word for word (Low, Mid and High for a D scale; Low and High for
    a C scale; one line for a B scale), tells Bear to award only those scores, and says how a * (−1) applies; §10's
    additive rule and the test's "marks add up to N" are replaced for maths. Agree? (The test would need a maths case;
    it was not run.)
11. **Reading the exam's scheme for a typed answer** (new). The 2025 OL Q6(b) scheme counts "items correct" but doesn't
    say how to count them on a wrong list. Default: an item is correct when the student's five numbers have it (6, 6,
    9, 10, 17 has three, so 7 of 10), and the right five numbers earn 10 with or without working, since the scheme's
    model is the five numbers alone. Or require a working line for 10, as Statistics 2's exam note does? Two more readings
    the scheme doesn't print, both in the note: fewer than five numbers counts the items their working shows (default; or
    score it 0 as no list); and the mode item needs 6 more often than any other number, so a tie (no single mode) loses
    it (default; or accept a list where 6 ties).
12. **Two Sonnet markings and one fix reserve** (new). The split leaves this lesson with `round-1` and the exam (2
    markings, about $0.07 a play, a guess) and one fix reserve, where §6 allows two fixes (a second would make it 32.5
    minutes, teaching 22.5, 69%). Keep it lean (default), or add a second fix after E1b?
13. **The booklet in this lesson** (new). The unsplit `before` tap 5 named both of the booklet's mean lines, and only
    `stat1-V9` f1 (now in Statistics 2) printed them, so the tap is dropped here. Default: no booklet line in this
    lesson; Statistics 2 teaches it (its open decision 7). Or print the list line on `stat1-V11` ("μ = Σx ÷ n: from list
    of n numbers", Formulae and Tables page 33) and add a `before` tap (tap 6, §7's most): "Your Formulae and Tables booklet prints the
    mean of a list on page 33, labelled 'from list of n numbers'. Copy it as your first line." (26 words, by script)? That would
    name μ and Σ here for the first time, on a picture only.
14. **The new step `E1b`** (new; revised in the split review). Default: keep it, as guided practice for the exam (art.
    13). Its worked case puts the mode above the median and uses the mean; its half-done puts the mode below the median
    and reads the range backwards, with no mean, so every move of the exam is shown first but never all four facts in
    one list. Or drop it (saves 1 minute) and let the exam be the first time a median, a mode and a range are read
    backwards? `stat1-V14` shares the exam's range of 11 (one item, see "The exam"); E1's 2024 list and `round-1`
    question 3 do too.
15. **Teach A at the ending** (new, split review). After the split, Teach A (data types, half of the title) is checked
    only by `round-1` question 1: the exam can't test it, and `close` repeats `round-1`'s list mean and median. Default:
    keep `close` word for word, as reviewed. Or swap close's median for the data type, at no extra minutes: "Six
    families have 0, 1, 1, 2, 3 and 4 children. Find the mean number of children per family, correct to 2 decimal
    places, and name the type of data the number of children is." Model: 1.83; numerical discrete (separate values you
    could list, counted), with a note line accepting "discrete" with "counted".

## Split log
The unsplit outline is `drafts/lessons/maths/maths-statistics-1-outline-v3-unsplit.md` (unchanged); the other half is
`maths-statistics-2-outline.md`.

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
- Split review (2026-12-14): `E1b`'s new rule lines and half-done (4, 4, 7, d, 14), `before` tap 5, the exam note's
  "fewer than five numbers" and mode-tie lines, open decision 15, and the other changes in "Review log (split)".
- `E1b` "Find the numbers from their averages and range": its say, worked case (3, 4, 8, 10, 10), half-done prompt
  and note (at the split 2, 4, 5, 8, 11; since the split review 4, 4, 7, d, 14), visual `stat1-V15`.
- `exam`: 2025 OL Q6(b), its `say`, box title, box question, model and note (written to open decision 10's rule), and
  its picture `lessons/img/stat1-2025-q6b.webp`.
- `half`'s second sentence; `intro`'s scope sentence; `check-1`'s closing sentence; the opening-check branch line.
- The header, "Decisions carried over" 2-5, 8, 9 and 13, "What this version settles" (order, half break, ending),
  "What changed", the length readings, the optional-steps notes, "The exam", the 15-minute version, the Level branch,
  two fix-rule lines, two misconception rows, the facts lines on E1b and B4b's source, the Ids, Content errors and
  Needs lines on the split, and open decisions 1, 2, 11-14 (15 added in the split review).

### What the brief asked for and what was done instead
- **`close`:** the brief asked for a new `close` here. The unsplit `close` returns to this lesson's own hook (the five
  families) and asks only this lesson's content (the mean and the median of a list), so it is kept word for word, which
  keeps its reviewed wording. Statistics 2 has the new `close`, back to its own hook.
- **`before`:** the brief asked for a new `before`. The unsplit taps 1-4 all fit this lesson (the median, the mode and
  range, the working line, rounding and mean × how many), so they are kept word for word; the unsplit tap 5 is dropped.
  The split review added a new tap 5 on finding a list from its facts, which the exam straight after needs.
- **A short practice after E1:** added as `E1b`, because the exam reads a median, a mode and a range backwards and only
  the mean had been practised that way (art. 13). After the split review its half-done has the mode below the median
  and the range, but no mean, so the exam's four-fact case is never shown before the exam.
- **A second fix reserve and a second marked round:** not added (open decision 12).

### Open decisions: unsplit number → here
1 (length) → 1, decided. 4 (level) → 2. 2 → 3. 9 → 4. 10 → 5. 11 → 6. 12 → 7. 14 → 8. 15 → 9. 17 → 10. New: 11-14, and 15 (split review).
Unsplit 3, 5, 6, 7, 8, 13, 16 and 18 are Statistics 2's (its 2, 4, 5, 6, 7, 10, 13, 15).

### Changed lines in copied text (each made false by the split, or a renumbered cross-reference)
- `before`: taps 1-4 copied word for word; the header line said four taps at the split (five since the split review, which added a new tap 5); tap 5 (the booklet habit) and its note are dropped, with a line saying why (open decision 13).
- misconception row (unsplit line 1003): ", `stat1-V9` f2 ("mode = 2 goals (not 4)")" → "(removed)"
- misconception row (unsplit line 1007): "equal counts only for different values (E2)" → "equal counts only for different values (Statistics 2's E2)"
- misconception row (unsplit line 1007): "C4's table has 9 below and 6 above" → "Statistics 2's C4 table has 9 below and 6 above"
- misconception row (unsplit line 1017): "E1's trap line;" → "E1's trap line; E1b's note;" (since the split review, "E1's trap line; E1b's worked case (total 5 × 7 = 35);", as E1b's new half-done has no mean)
- Misconception table: rows kept whose "Where" is in this lesson, with "Where" cut to this lesson's steps; the `stat1-V9` f2 refutation dropped from the mode row; two new rows for E1b (guesses, unreviewed).
- Added in the split review (the verifier's reverse line check found these, left out of the first list):
  - decision 6 (unsplit 5): "all the way through" → "all the way through, in both Statistics 1 and 2"; "Every mean in the lesson, from a list, a frequency table or grouped data" → "Every mean, from a list here and from a frequency table or grouped data in Statistics 2"; the frequency-table sentence dropped; "(Version 2's "as many values below it as above it" … in C4's table" → "("As many values below it as above it" … in Statistics 2's C4 table";
  - decision 7 (unsplit 6), the fade: the frequency-table, grouped and working-back lines dropped; the E1b line added; the closing line → "then the exam, which joins B2, B4, B4b, E1 and E1b";
  - decision 10 (unsplit 9): "coloured terms are open decision 16" → "coloured terms are Statistics 2's open decision 13";
  - the steps preamble: "Scored choices: A1, A2, A3, A5, B4b, B5, C3, D1 (8)" → "A1, A2, A3, A5, B4b, B5 (6)", with new position counts (position 1 twice, 2 twice, 3 twice; checked by script), and a new first sentence on `E1b`'s id;
  - B4b's source line also gains the scale "5C (0, 2, 3, 5)" (true to `exam-images/maths/2024/ordinary-p2-q1-ms-1.webp`).
- unsplit lines 74-80: "`round-1` and `round-2` alone;" → "`round-1` alone;"
- unsplit lines 98-103: "9. Copybook" → "10. Copybook"
- unsplit lines 98-103: "10. Steps marked" → "11. Steps marked"
- unsplit lines 98-103: "11. No coursework" → "12. No coursework"
- unsplit lines 112-113: "13. Every typed" → "14. Every typed"
- unsplit lines 133-144: "so it is now used only in D2. (Stage 2d took it out of `round-2` question 2, whose fish are measured and whose question prints "at least 20 and less than 30".)" → "so it is used only in Statistics 2's D2."
- unsplit lines 148-166: "2025 OL Q6(b) (item 3 of 4, "Range of 11")," → "2025 OL Q6(b) (item 3 of 4, "Range of 11"; this lesson's exam, so outline only),"
- unsplit lines 148-166: "Statistics N" cross-references renumbered (old 2-6 are now 3-7)
- unsplit lines 167-169: "Statistics N" cross-references renumbered (old 2-6 are now 3-7)
- unsplit lines 315-323: "Statistics N" cross-references renumbered (old 2-6 are now 3-7)
- `intro`: the scope sentence now names only this lesson's topics (was: "from a list, from a frequency table and from grouped data; the range of a list; and how to work backwards from a given mean or median")
- `check-1`: the closing sentence (all three replies) was "Every frequency table today multiplies before it adds." Frequency tables are now Statistics 2, so it is "Getting this order right matters in every working line today."
- `check-3` source line: "needed in E1, E3 and the exam" is now "needed in E1, E1b and the exam" (E3 is Statistics 2).
- Opening-check branch (not built): "check-1 wrong, C1 adds a line on multiplying first" is now "check-1 wrong, E1 adds a line on the brackets in its first line" (C1 is Statistics 2).
- unsplit lines 408-475: "Statistics N" cross-references renumbered (old 2-6 are now 3-7)
- `B4b` source line: 2026 OL Q5(a)(i) scheme "Range: 15 [mins] (23 − 8)" swapped for 2024 OL Q1(a)(iii) scheme "X = 36, Range = 61, 36 + 61 = 97" (read 2026-12-14), the swap the unsplit outline listed for an Ordinary Level ending. No tap or note changes.
- unsplit lines 477-564: "Statistics N" cross-references renumbered (old 2-6 are now 3-7)
- `half`: the second sentence was "The second half finds them from tables, estimates a mean from grouped data, works backwards from a given mean or median, and ends on a real Higher Level question." It is now "The second half works backwards from a given mean, finds a list of numbers from its averages and range, and ends on a real Ordinary Level question." ("and range" added in the split review.)
- unsplit lines 818-818: "Statistics N" cross-references renumbered (old 2-6 are now 3-7)
- unsplit lines 929-932: "Bear asks for the two totals (the total of f × x and the total of f), since he can't see it." → "Bear asks for the total and how many values, since he can't see it."
- unsplit lines 929-932: "(decision 13)" → "(decision 14)"
- unsplit lines 981-985: "(see the id map in the critique log)" → "(see the id map in the unsplit file's critique log)"
- unsplit lines 981-985: "The "Where" column uses version 2 ids." → "The "Where" column uses this lesson's ids."
- unsplit lines 1136-1153: "its tagged part counts for Statistics 1 and 4 change" → "its tagged part counts for Statistics 1 and 5 change"
- unsplit lines 1136-1153: "Statistics N" cross-references renumbered (old 2-6 are now 3-7)
- unsplit lines 1282-1284: "10. **Univariate" → "5. **Univariate"
- unsplit lines 1282-1284: "Statistics N" cross-references renumbered (old 2-6 are now 3-7)
- unsplit lines 1285-1290: "11. **Height" → "6. **Height"
- unsplit lines 1291-1301: "12. **Range.**" → "7. **Range.**"
- unsplit lines 1291-1301: "Statistics N" cross-references renumbered (old 2-6 are now 3-7)
- unsplit lines 1304-1305: "14. **Sources" → "8. **Sources"
- Open-decision numbers inside copied text are renumbered to this file's list (map above).

## Review log (split)
Review of the split, 2026-12-14 (verifier, teacher and novice critics). The file before these fixes is
`/private/tmp/claude-501/s/237342769025/scratchpad/stats1-pre.md`. Each finding was re-checked against the repo before
it was applied. Minutes are guesses at §6's rates; this lesson's total does not change (30.5, teaching 20.5, 67%).

| # | Sev. | From | Step | Finding | What I did, and what I opened |
|---|---|---|---|---|---|
| 1 | must | verify | `stat1-V14`, "The exam" | B4b's picture 4, 9, 15, 6, 11 has median 9 and range 11, two of the exam's four items (Mid Partial, 5 of 10) | Held (script). V14 is now 4, 8, 15, 5, 13: median 8, range 11, mean 9, no mode. The smallest and largest stay 4 and 15, so B4b's say, `before` tap 2 and the misconception row ("from 4 to 15") stay true and word for word; range 11 stays. I scripted every list shown or asked before `exam` against the four items: none meets more than one; V14, `round-1` question 3 and E1's 2024 list share only the range, and B1's six-number list only a mode of 6 (one item each, Low Partial at most). "The exam"'s different-case paragraph and open decision 14 now say so. The reviewer's example (3, 8, 14, 6, 10) would have changed the endpoints and kept range 11 anyway. |
| 2 | must | verify | "What changed" | "Word for word" list contradicts the Split log | Held (`split_check.py` re-run after all fixes). Rewritten from that run: word for word `check-2`, `A0`, `A1`-`A4`, `B1`-`B6` except `B4b`, `round-1`, the fix reserve, `E1`, `close`; with logged changes `intro`, `check-1`, `check-3`, `half`, `A5`, `B4b`, `before`. The header now points to this log too. |
| 3 | must | verify | 15-minute version | Header doesn't say B4b was added | Held (unsplit lines 897-909 read: no B4b). Header now "with B4b added". |
| 4 | must | verify | open decision 13 | Booklet tap is 26 words, not 25 | Held (`len(s.split())` = 26). Now "(26 words, by script)", and it says the tap would be tap 6, §7's most. |
| 5 | must | verify | Split log | Changed lines missing from the lists | Held (unsplit decision 5 and the steps preamble, lines 65-72 and 350-353, read). Added: decisions 6, 7 and 10, the steps preamble (scored choices 8 → 6, positions), and B4b's "5C (0, 2, 3, 5)". The destination table (in both files) now also records the split review's changes and the new `E1b`/`E2b` rows. |
| 6 | should | teacher | `E1b` | Range backwards and mode-below-median chain never shown before the exam | Held (`exam-images/maths/2025/ordinary-p2-q6-ms-1.webp` opened: 10D (0, 3, 5, 7, 10), four items). E1b's say gains "it fills at least two places on its side of the median, the 1st and 2nd if it is below the median, the 4th and 5th if it is above" and "the largest is the smallest + the range". The half-done is replaced: median 7, mode 4, range 10, give the 1st, 2nd, 3rd and 5th (model 4, 4, 7, 14; the 4th is 8-13), with the reviewer's two traps and one more (3rd is 4). Script: those facts fit exactly 4, 4, 7, d, 14 with d 8-13; no item of the exam is met. Propagated to the header, decision 7, "Which numbers", "The exam", open decision 14, the brief log and a misconception row. I did not open `ordinary-p2-q6-2.webp` this round. |
| 7 | should | teacher | `before` | No tap recaps E1b; tap 3's habit isn't what this exam pays | Held. New tap 5 (58 words by script), the reviewer's text, citing no paper. Taps 1-4 unchanged. Header, Needs and the brief log updated. Tap 3 is kept: it is true for the other parts. |
| 8 | minor | teacher | exam note | Fewer than five numbers, or a tied mode, not covered | Held. Added "Fewer than five numbers: count the items their working shows. The mode item needs 6 more often than any other number." To stay under §11, the model's reasoning was shortened and "6, 6, 9, 12, 17" dropped from the 10-mark line (it is in the model). 934 raw by script; about 1,173 with the 239-character allowance the outline used before, so under 1,200 but tight. "Three lines are this outline's reading" updated (it should have read "Four"; corrected by the final check). |
| 9 | minor | teacher | `E1b`, `half` | "From its averages" but the range isn't an average (§7, one name) | Applied: title "Find the numbers from their averages and range", say "give the averages and the range", `half` "from its averages and range", and the same name in decision 7, "The exam" and Content errors. `stat1-V15`'s row keeps "from its averages": its worked case uses no range. |
| 10 | minor | teacher | `close` | Teach A is checked only by `round-1` question 1 | Not changed: `close` keeps its reviewed wording. Offered as new open decision 15, with the reviewer's swap (model 1.83; numerical discrete). |
| 11 | minor | teacher | minutes | E1b at 1 minute is likely low | Noted in "Needs": split E1b into E1b and E1c at build if it passes §7's 6 taps or 60 words (+1 minute: 31.5, teaching 21.5, 68%, guesses). Not timed; `tests/lessons.test.cjs` not run (no build). |
| 12 | should | novice | exam vs `E1b` | Worked case has the mode above the median; a student copies "mode at the end" | Same fix as 6: the half-done now has the mode below the median. |

**Also changed:** open decision 1 now gives Statistics 2 as 26.5 minutes (its review added `E2b`).

**Opened or run for this review:** `exam-images/maths/2025/ordinary-p2-q6-ms-1.webp`; LESSONS.md §5, §7, §8, §11, §12,
§17; LEARNING.md articles 8-18; the unsplit outline's decision 5, steps preamble and 15-minute version; scripts
`rv_chk.py` (every pre-exam list against the exam's four items, E1b's half-done search, word counts) and
`split_check.py` in the scratchpad; `node scripts/check_lesson_series.cjs maths` ("ok: 22 lessons, 58 skills"). Not
opened this round: the 2024 OL Q1 images (finding 7's tap 1 and tap 3 claims rest on the reviewer's reading and the
earlier rounds').

## Build log (stage 3-4)
Built 2026-12-15 from this outline (version 4, split) with its open decisions' defaults; reviewed the same day by
four critics (facts, teacher, learning scientist, novice) and fixed. Files before the review fixes:
`/private/tmp/claude-501/s/237342769025/scratchpad/stat1-lesson-pre.js` and `stat1-visuals-pre.js` (same folder).
Minutes are guesses at §6's rates; nothing has been timed.

### What was built
- `lessons/maths-statistics-1.js`: 24 steps in this outline's order. Part 1: `intro`, `check-1`-`check-3`, `A0`,
  `A1`-`A5`, `B1`-`B4`, `B4b`, `B5`, `B6`, `round-1`, `half`. Part 2: `E1`, `E1b`, `before`, `exam`, `close`. `A5`
  optional (the intro's "I'm short on time"); `check-*`, `A0` and `close` unscored; `before` is the redo round. The
  fix reserve is not a step (the player has no fix steps, §14). The exam step is the stub's, unchanged.
- `lessons/maths-statistics-1-visuals.js`: the 11 pictures, 15 frames, of "Visuals", with `.stat-*` classes in
  `bear-chat.css`; preview page `drafts/lessons/maths/maths-statistics-1-visuals-preview.html`.
- Wiring (§16): `lessons/index.js` lists the visuals file first, then the lesson (both `?v=3`), `minutes: 31` (this
  outline's Needs line: 30.5, a guess). `app.html`: `lessons/index.js?v=24`, `bear-chat.js?v=72`; `bear-chat.js` loads
  `bear-chat.css?v=45` (the `.stat-*` classes were added without a bump). `deno run -A scripts/build_subject_pages.ts` run.
- Checker: `deno test -A tests/lessons.test.cjs` 60 passed, 0 failed (it was 58/2 before the registry fix).

### Steps split, and text written at build
- **No step was split.** `E1b` stays one step: 6 taps of 27, 47, 48, 27, 52 and 40 words after the fixes (§7: 6 taps,
  60 words), so the Needs line's trigger ("if E1b runs over") is not met. The learning critic's E1b/E1c split is a
  question for you (below).
- Text the outline only describes, written at build: the `intro` taps; the check titles ("Quick check N of 3"), says
  and right replies; A4's "Here's how I'd answer it for height:" and "Your turn. I'll give the type; you write the
  reason."; B3's "Your turn. I'll give you the count and the position…"; B6's "A worked example:" and "Now a real
  Ordinary Level part… Try it alone."; `round-1`'s say and assembled note; E1's taps 4-5; E1b's "Your turn, with the
  mode below the median and no mean."; `before`'s header tap; `close`'s say; "Work it in your copybook, then type." on
  B1, B2, B3, B4, E1 and E1b (decision 10); "Accept x, * or / for the signs." in every typed and box note.
- Build-time wording changes from the outline's quoted text: A0's prompt gains "in one line" and B3's "as a number"
  (the checker's answer-form rule); "Trap, by name:" → "A trap:"; "Worked:" → "Worked example:"; "the hook" → "the
  five families from the start"; A3's "(pack example)", A5's last sentence and the source brackets left out of `say`.

### Review findings, and what I did
Each was re-checked against the repo first: the 2015 OL Q9 scheme (`exam-images/maths/2015/ordinary-p2-q9-ms-4.webp`)
was opened (Q9(a) is 5C (0, 3, 4, 5), Low Partial "Tick in Numerical Continuous with no explanation"; (b)(iii) is 5B
(0, 3, 5), Full Credit "Indicates 'middle' of the sample"); every new number was recomputed; the changed pictures were
measured in a browser (getBBox: no text overlaps, none leaves its viewBox).

| # | Sev. | From | Step | Finding | What I did |
|---|---|---|---|---|---|
| 1 | must | facts, teacher, learning | registry | Visuals file not in `lessons/index.js`; checker 58/2 | Fixed as above (visuals first, as §16 and Biology; the teacher's lesson-first order was not used). 60/0. |
| 2 | minor | facts | registry | `minutes: 30`, outline asks 31 | Set to 31. |
| 3 | must (teacher), minor (facts), should (learning) | all three | B5, `stat1-V7` f2 | The say and the picture give the county answer away | Question changed to a case the student must classify first (learning's version, which also interleaves A1's trap): "A coach writes down the jersey number of the player who scored each goal this season. Which average can be used for this data? Pick one." Options and right answer unchanged (mode, 3rd); replies say a jersey number is a label. V7 f2 now prints "mode = English (not 6)", aria-label to match. The teacher's ordinal version (teach the median of ordinal labels) is new teaching: a question for you. |
| 4 | minor | facts | `close` | Model line "No family has either number of children." missing | Added to the note's model. |
| 5 | minor | facts | checks 3, 5, 6 | No errors | None needed. |
| 6 | should | teacher | A4 note | "Whole number" marked partly, though it is the same reason as "can't send part of a message" | Note rewritten to the teacher's text: "'It is counted', 'it can only be a whole number' or 'you can't send part of a message' is right…"; the whole-number = partly line removed. |
| 7 | must (learning), should (teacher) | learning, teacher | E1 trap tap | "The mean is not one of the values" is false and contradicts B1 | Tap now "A trap: the given mean is not the missing number, and averaging the known numbers gives nothing. Use mean × how many." (the teacher's wording: the learning wording names t before the tap that introduces it). Note gains "If 19.6, they took the mean as t: … 19.6 × 5 = 98." |
| 8 | should | teacher | B4, E1b | A tied mode never taught | B4 gains "If two values tie for most often, both are modes. So when a question says the mode is 4, 4 appears more often than any other value." (4, not the exam's 6). E1b's note gains the 7-or-14 tie line. This fact is not in the `stat-averages` learn pack (B76): listed for you under §4. |
| 9 | should | teacher | E1b, `before` | No check of the finished list against every fact | E1b's last tap now starts "Check: 3, 4, 8, 10, 10 has median 8, only 10 repeats, and 35 ÷ 5 = 7, so every fact holds." (kept in tap 6, so E1b stays at 6 taps). `before`'s last tap ends "Check your finished list against every fact: each fact it meets earns marks." |
| 10 | should | teacher | E1, `stat1-V11` | "four numbers" under four bars of 15 reads as "the numbers are 15" | Label now "shared out:" / "each 15", aria-label to match (the teacher's first option; drawing 10, 12, 20, 18 would print the ? block's 18 on the left). |
| 11 | minor | teacher | A4 say | "Only low partial credit" undersells 3 of 5 | Held (scheme opened). Now "The tick alone earned 3 of 5 marks on 2015 Ordinary Level Q9(a): the reason earns the last 2." |
| 12 | minor | teacher | A3, `stat1-V4` f1 | EU half sizes feel invented | UK sizes 5, 5.5, 6 in the say, the picture and its aria-label. |
| 13 | minor | teacher, novice | `close` note | 1.8 or 1.833 not covered | Added "If 1.8 or 1.833, round exactly as asked: 2 decimal places, 1.83." |
| 14 | minor | teacher | intro | Plan omits finding the numbers from their averages | Tap 1 now ends "Then how to work backwards: from a given mean to a total, and from the averages and range to the numbers themselves." |
| 15 | must | learning | E1 | (same as 7) | See 7. |
| 16 | should | learning | E1b | Three new ideas in one step; range backwards never worked before the task; split into E1b/E1c | Not split (adding a step is yours, §2; the outline's trigger is not met, see above). Within the step, tap 3 gains a worked line on a different case: "If the smallest is 5 and the range is 8, the largest is 5 + 8 = 13." (not the worked example's smallest 3, nor the exam's range 11). Split offered below. |
| 17 | should | learning, novice | `before` | Last tap gives the exam's whole method; "Five habits" but about nine | Last tap shortened to the general habit, with the check line from 9: "When a question gives averages and asks for the values, write the values in order as blanks first, then fill them one fact at a time." The header says "A few habits." (as the Biology `before` steps word it). This reverses the split review's finding 7 (its fact-by-fact recipe). Not numbered "1."-"5.": the Biology `before` steps don't number across taps. Tap 3's 3-of-10 line kept (true, scheme opened by the facts critic); see the question on the exam note. |
| 18 | should | learning | A3 | Shoe-size trap never checked | The "pages in a book" option is now "A student's shoe size: 5, 5.5, 6 and so on" (wrong; reply: discrete, even with half sizes). |
| 19 | should | learning | B5 | No retrieval effort | See 3 (jersey numbers). |
| 20 | should | learning | B2, B6 | Two misconceptions only in notes | B2 tap 1 gains "The middle of an unordered list is not the median." B6 tap 2 gains "Saying 'it's the average height' doesn't explain it: say how many are on each side." ("earns no marks" was not used: the scheme doesn't say it.) |
| 21 | minor | learning | B1, B2, B6 fade | Half-done skipped | Not changed: B6's 2015 part stays a true solo; its fade is worked, then alone, by choice. |
| 22 | minor | learning | `close` | Median's answer form not said | Prompt ends "Give two numbers." (open decision 15 kept `close` word for word; this is its one change). |
| 23 | minor | learning | B4b | No worked range before the check | Tap 1 gains "For 4, 8, 15, 5 and 13, the range is 15 − 4 = 11." (the picture's own list, so no new list meets an exam item). |
| 24 | minor | learning | timing | Recount | Recorded: about 30.5 minutes plus about 0.5 for the added taps (B4, E1b, B6), so 31; teaching about 67% (59% strict). All guesses; copybook arithmetic in B1-B4, E1, E1b and `round-1` probably runs over, `before` under. One timed play-through should replace these. |
| 25 | minor | learning | wiring | (same as 1) | See 1. |
| 26 | should | novice | `before` | Wall of text; 3 of 10 vs "with or without working" | See 17. The exam note's "10 with or without working" is Sonnet's (open decision 11), not shown to the student: kept, and asked below. |
| 27 | should | novice | B4, `stat1-V7` f1 | The picture's list is never introduced | Tap 1 now says "in the picture, 2 appears 3 times, so the mode is 2, not 3." The picture was not redrawn with the families: their mode 2 appears 2 times, which would blur "the value, not how often". |
| 28 | should | novice | A0 | The hook is never answered where expected | A0's note: "say they'll find out in the averages part of the lesson." |
| 29 | should | novice | B6 | Stray "count places" line; "sample" undefined; middle answers not in the note | "Count places in the list: a repeated value takes a place each time it appears." deleted (B2 teaches repeats). Tap 4: "about a sample of girls (a sample is the group that was measured)" (the exam prompt keeps its printed wording). Note: "If 'the middle height' or 'half are taller, half shorter', that indicates the middle (full credit): ask them to add the 250 girls on each side." |
| 30 | should | novice | E1b | "The 4th can't be found" with no reason | Prompt: "The 4th number can't be found from these facts: several whole numbers fit." Note: "If asked why…: it is above 7 and below 14, so 8 to 13 all fit." and the tie line from 8. |
| 31 | minor | novice | A4, `stat1-V4` f2 | Two wordings of the height reason | V4 f2 now prints the scheme sentence the say quotes, on two lines: "an infinity of values between any two / consecutive whole numbers (it is measured)"; aria-label to match; viewBox 214 tall. |
| 32 | minor | novice | E1 | t = 19.6 and 98 + 76 not handled | Note gains both (19.6, see 7; "If 174, they added 98 and 76: ask what the 98 stands for (all five scores)."). |
| 33 | minor | novice | `stat1-V1` f2 | Sliding block confuses | Sliding block removed; the level line at 1.6 carries the share-out. Aria-label to match. |

**Checked after the fixes:** every tap at most 60 words and every step at most 6 taps (script); notes under §11's
1,200 (the changed notes: E1 620 and E1b 616 raw; the longest notes, the exam at about 1,173 and `round-1` at about 940 as sent, are unchanged; the checker's own count passes); every new number recomputed (98 + 76 = 174,
19.6 × 5 = 98, 15 − 4 = 11, 5 + 8 = 13, 35 ÷ 5 = 7); no new list meets an exam item (B4b's line is V14's list: range
11 only, as before). "mode = English (not 6)" prints a tally count of 6, not a list. Not done: a browser play-through
(§17.3) and voice recording.

### Questions for you (not changed: they add a step, or new teaching)
1. **Split `E1b` into E1b (worked) and E1c (half-done)?** The learning critic says one step holds three new ideas. It
   fits §7 now, so the outline's trigger isn't met. Splitting adds 1 minute (about 32, teaching about 68%, guesses).
2. **B5, ordinal labels:** the teacher's version adds "for ordinal labels the median can be found too; the mean still
   can't" and asks which average can't be found for film ratings. That is new teaching (not in this outline). Built:
   the jersey-number question. Add the ordinal line too?
3. **Exam note, open decision 11:** it awards 10 "with or without working", while `before` tells the student a right
   answer with no working earned 3 of 10 on 2025 HL Q4(c). Both are true for their own schemes. Keep, or require a
   working line for 10?
4. **Facts not in the sources (§4):** the tied-mode rule (B4, "both are modes") and "a sample is the group that was
   measured" (B6) are not in the `stat-averages` pack. Add them to the pack's learn text?
5. **`before`'s last tap (changed at build).** The agreed tap 5 gave the fact-by-fact recipe (median is the middle
   place, mode fills two places, largest = smallest + range, total = mean × how many). Two reviewers said it hands over
   the exam's whole method one step before the exam, so the build shortened it to "write the values in order as blanks,
   fill one fact at a time, check against every fact". Keep the short habit (built), or restore the recipe?
6. Open decisions 1-15 above are unchanged and still yours, with their defaults built.

### Skeptic fixes after the build fix (2026-12-15)
- A3: the half-step trap option is now a test score in half marks, since shoe sizes were named in the say and drawn in
  `stat1-V4` f1 (the outline's A3 rule: no option named in `say` or drawn).
- A4: "a full reason earns the last 2" (the 2015 scheme also gives 4 for an incomplete reason); the note accepts
  "whole number" but has Bear add the separate-values test, so A3's trap isn't undone.
- B6: double quotes inside the say; the note's "middle" answers get the marks, then Bear asks for 164.5 cm and the
  250 girls, as the say asks.
- `before`: reversal of the agreed tap 5 moved into Questions for you (item 5).

### User decisions on the build questions (2026-12-15)
- Q1 split E1b: **no**: "lesson is already a little bit spoonfeedy". Not split. Written into LESSONS.md §5.
- Q3 working for full marks: **"always encourage showing workings in maths"**. Marks stay as the scheme gives
  (a bare right exam answer is still 10/10). B1, B2, B3, E1, E1b, the close, round-1 and the exam notes now have Bear
  urge the working after a bare answer. Round-1 questions 2 to 5 ask "Show your working, then give the number."
  The exam note dropped "No * applies on this part" to stay under 1200 characters as sent. Written into LESSONS.md §10.
- Q4 tied mode and "sample" in the pack: **no**. The pack is unchanged.
- Q2 (B5 ordinal labels) and Q5 (`before`'s last tap): not answered. The built defaults stand.
- Measured: the user played the lesson in 17 min (the §6 estimate was about 31). Registry `minutes: 20`.
