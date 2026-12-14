# Maths, Statistics 1, stage 2: outline (Types of data and averages), version 2

Lesson id `maths-statistics-1`, "Statistics 1: Types of data and averages", chapter maths22 Statistics, lesson 1 of 6 in
`drafts/lessons/maths/series.json` (`node scripts/check_lesson_series.cjs maths`, run 2026-12-14: "Statistics 1: Types of
data and averages [OL/JC] 3 skills, tagged parts HL 8 / OL 31; from outside strand: num-order-operations" and "ok: 21
lessons, 58 skills, each taught once, every need taught first").

Status: DRAFT for the user to agree. Version 1 is kept as `maths-statistics-1-outline-v1.md`. Version 2 applies the
first critique (a learning scientist and a novice student, 2026-12-14; the Leaving Cert maths teacher returned no
findings); the log is at the end. Outline level: Bear's exact taps come in stage 3, but every question below is written
out in full, to LESSONS.md §7 "Ask directly", with its model answer written first.

**Read this first: the lesson is now about 43.5 minutes** (a guess at §6's rates), over §3's 25-30 minute aim. The
critics' fixes added steps, and real exam parts used as steps are now counted at 0.5 a mark. Open decision 1 asks you
how to bring it back into range. Nothing in the series plan has been changed.

**How things are cited.**
- Skills by their `skills.json` id. Skill packs as `maths-skills/<id>.js` ("pack") and `.more.js` ("pack more"); learn
  whiteboards as `pipeline/requirements/maths/learn/out/B75.json` (data types), `B76.json` (averages), `B77.json`
  (grouped mean) ("learn tip"). Learn tips quote scheme lines with the part they come from; every scheme line used
  below was re-read on its image, and one tip cites the wrong part (see "Content errors").
- Past papers as "YYYY HL Qn(x)" or "YYYY OL Qn(x)", Paper 2 unless marked "P1". "(read)" means the image was opened
  for this version or version 1.
- Scales as the scheme writes them: "10C (0, 4, 6, 10)" means the part is marked in levels (none, low partial, high
  partial, full), not by adding mark points.
- The syllabus as `pipeline/resources/maths/spec-syllabus.pdf` ("syllabus 1.4", "syllabus 1.6").
- **Every minute in this file is a guess**, at LESSONS.md §6's rates (0.5 a `next` or `choice` step, 1 a `type` step, 2
  a `questions` box, 0.5 an exam mark, 4 for two fixes). A real past part used as a step is counted at 0.5 a mark, like
  the exam (open decision 2). Nothing has been timed. Cost figures are guesses too.
- Every sum, count, median and mode in a model answer, and every numeric trap value in the new notes (B2-B4, C3, C4,
  E1, E3), was checked by script (2026-12-14, versions 1 and 2).

## Decisions carried over
1. **The series rule** (user, 2026-12-14; LESSONS.md §1, §3): a chapter is a numbered series, basic first, each lesson a
   few topics, then a chapter test. This is lesson 1 of Statistics: the most basic ideas, for a Leaving Cert student
   who may have forgotten Junior Cycle. Nothing is assumed beyond arithmetic, rounding and a one-step equation.
2. **The three skills, each with its own steps:** `stat-data-types` (Teach A), `stat-averages` (Teach B for a list,
   Teach C for a frequency table, Teach E for working back from a given average), `stat-grouped-mean` (Teach D). Each
   skill has core steps that are never optional.
3. Teaching is at least half (memory note feedback-teaching-first; user on osmosis v1: "just asking questions won't
   teach anyone anything"). Here about 31.5 of 43.5 minutes (72%); 29 (67%) if the one real part done alone (B6) counts
   as practice; 26 (60%) if every step whose check is done alone counts as practice. Guesses; see "Length".
4. 3 Sonnet markings (2 rounds and the exam), as osmosis, the Biology lessons and Probability 1. 3 against 5 is still
   open (§18).
5. **One model of the mean all the way through: the total, shared out equally** (pack `stat-averages` "what": "the mean
   shares the total out equally"). Every mean in the lesson, from a list, a frequency table or grouped data, and
   working backwards, is "total ÷ how many". A frequency table is the same list written short: f copies of x, so the
   total is the total of f × x and "how many" is the total of f. **One model of the median: the ordered row, with the
   middle marked and as many values below it as above it.** Never a second model of either.
6. The fade (art. 9), each stage on a different case:
   - classifying: A3 choice, A4 worked then half-done (Bear gives the type, the student gives the reason), `round-1`
     and `round-2` alone;
   - the mean of a list: B1 worked then alone, `round-1` alone;
   - the median of a list: B2 worked then alone (odd count), B3 worked then half-done (even count), `round-1` alone;
   - the mode: B4 worked then alone, `round-1` alone;
   - what a median means: B6 a worked sentence, then a real part alone;
   - frequency-table mean: C1 worked, C2 a real part half-done, `round-2` alone;
   - frequency-table mode and median: C3 choice (mode), C4 worked then half-done (median), `round-2` alone;
   - grouped mean: D2 worked then half-done, `round-2` alone;
   - working back from a mean: E1 worked then a real part half-done, `round-2` alone;
   - what a median forces: E2 worked then half-done;
   - two unknowns sharing a total: E3 worked then half-done;
   - then the exam, which joins E2 and E3. No step uses the exam's case (§5, §17.2).
7. Higher Level for the exam (§12). Three Ordinary Level parts are used as teaching steps (B6, C2, E1), because no unused
   Higher Level part teaches these steps on their own (open decision 9).
8. **Plain-text maths only:** the lesson player has no KaTeX (`bear-chat.js`, 0 hits for "katex", checked). Fractions
   as "39 ÷ 6" or "134/19", products as "3 × 45", the sum sign spelled out ("the total of f × x"). "Σfx" appears only as
   a printed label in a picture, never in a tap. Every table is a drawn picture, never text in a tap.
9. Copybook: typed steps say "work it in your copybook, then type"; prompts ask for the key numbers (a total, a count)
   and the answer, never the whole working. Bear can't see the copybook or the calculator. **This outline puts the
   worked example first (art. 9). The older maths skill lessons put a copybook attempt first** (memory note
   maths-skill-teaching). That difference is open decision 15; coloured terms are open decision 16.
10. Steps marked `optional` are skipped when the student taps "I'm short on time" on `intro` (§8).
11. No coursework guard: no investigation outcome is in these skills.
12. Calculators: allowed, and needed once (C2, 134 ÷ 19). The lesson teaches the written method and does not teach the
    calculator's statistics mode (open decision 7). The Formulae and Tables booklet is not used: whether it prints the
    mean formula was not checked, as the repo has no maths copy of it (open decision 8).
13. Every typed note accepts "x", "*" and "/" for the signs (students type on a phone), and asks for totals and counts
    in words ("the total", "how many").

## What this version settles, and why
- **Order A, B, C, D, E** follows `skills.json`: `stat-data-types` has no prerequisite; `stat-averages` needs only
  `num-order-operations` (outside the strand); `stat-grouped-mean` needs `stat-averages`. Data types come first because
  they decide which average makes sense (B5: the mode is the only average for nominal data). Within `stat-averages`, a
  list (B) comes before a frequency table (C), since a table is a list written short. Grouped data (D) needs C's method.
  Working backwards (E) comes last, right before the exam that needs it.
- **The half break comes after Teach B**: Part 1 is the kinds of data and the three averages of a plain list; Part 2 is
  the same averages from tables, grouped data and working backwards. That is the skills' own seam, not the clock's:
  Part 1 is about 17.5 minutes, Part 2 about 26.
- **The ending is 2022 HL Q8(c), 10 marks** (see "The exam"). It tests `stat-averages` only: a given mean and a given
  median with two unknown scores. **It cannot test data types or the grouped mean.** `stat-data-types` has one real past
  part, 2015 OL Q9(a), which is walked in the pack and in older lessons `N25.json` and `N35.json` (its other tagged part,
  2017 OL Q9(a)(i), is a subtraction: see "Content errors"). Every `stat-grouped-mean` part (2015 OL Q9(b)(i), 2021 OL
  Q7(a)(iv), 2025 HL Q4(c)) is walked in the pack and `L20.json`. Teach A and D are checked by their own steps and the
  rounds (open decision 3).
- **The mean of counted data need not be a whole number, and is not rounded unless asked.** The hook and B1 teach it;
  the 2023 OL Q4(b) scheme pays 7.05 points per game and takes a mark for wrong rounding ("Full Credit (-1): Incorrect
  rounding", read).
- **Counted or measured** is the one test for discrete against continuous, in every say, model and note (pack more:
  "Numerical continuous data is measured"; "sorted into groups, not counted or measured"). The 2015 OL Q9(a) scheme also
  gives full credit for "a tick and a correct explanation for Numerical Discrete" for height (read), and the 2025 HL
  Q4(c) scheme says "No penalty if data is assumed to be integer-valued" for ages (read). So **no step asks the type of
  height or age as a question**. Where a scheme allows discrete (height, age), notes accept it with a sound reason; for
  the other measured cases in the lesson (a leaf's length in A3, a baby's mass in `round-1`), no scheme says so, and the
  lesson teaches continuous (open decision 11).
- **Univariate and bivariate** are in `stat-data-types`'s `skills.json` output and syllabus 1.6 ("describe the sample
  (both univariate and bivariate data)"), but no pack text teaches them and no tagged past part asks them. They get one
  optional step, A5 (open decision 10).
- **Range is not taught here.** No `skills.json` skill names range as its output, though syllabus 1.6 (Foundation
  table) lists "variability – range", `maths-content.js` maths22 has "Range = max − min", and two range parts are tagged
  `stat-averages` (2024 OL Q1(a)(iii), 2026 OL Q5(a)(i)). Open decision 12.
- **Which average to use when the data has one very big value is not taught here.** `stat-distribution-shape`
  (Statistics 3, "effect on mean vs median") and `stat-outlier-effect` (Statistics 5, "effect on mean/median/σ/IQR") own
  it in `skills.json`. This lesson teaches only that the mode is the one average for nominal data (B5).
- **Correct answers without work earn full marks** in these schemes (2023 OL Q4(b), 2024 HL Q1(a), read), but the
  fully substituted formula is what earns high partial credit when the arithmetic slips (2023 OL Q4(b), 2024 OL Q1(b),
  read). The habit taught: write "total ÷ how many" with every number in, then work it out.
- **Groups on a boundary:** the 2025 HL Q4(c) question prints "Note: 24 – 30 means 'at least 24, and less than 30', and
  so on" (read). Every grouped table in the lesson is written "40-50" and D1 says once what that means.

## What changed from version 1, and why
Every finding and what was done with it is in "Critique log (stage 2)", which starts with a map of old ids to new. The
main changes:
- **The median is split in two** (L2, N5). B2 is an odd count, worked on a row with a repeated value, then a new
  unordered list alone. B3 is an even count, worked, then half-done on an unordered list, so the student orders and
  picks the middle two before the marked round.
- **The mode gets its own typed check** (L5, N13). B4 teaches the mode, says "the mode is the value, not how many times
  it appears", and recalls all three names; B5 is version 1's "which average fits" choice. "Two modes, or none" is cut:
  no source says it (N16).
- **The frequency-table steps are re-faded** (L1, L3, N12). C1 is a worked example only. C2, the real 2023 OL part, is
  now half-done (Bear gives the total of f and the first two products), so it counts as teaching under §6. The mode
  from a table (C3, choice) and the median from a table (C4, worked then half-done with the running total) are separate.
- **New step E3: two unknowns that share a total** (L4, N9), guided practice on the reasoning the exam needs and no
  earlier step taught: one is greatest when the other is least.
- **More half-done steps** (N6, N8): A4 gives the type and asks for the reason; E1 gives "(15 + 16 + 19 + t + 26) ÷ 5 =
  19.6", so the student still turns a mean into a total; E2 counts one side for the student.
- **B6 (v1's B4) has a worked sentence** before the real part (L6, N6), and its picture and wording are now exact for an
  odd count: "5 shorter, 5 taller" (N1).
- **Traps warned in advance** (L8): C1 names averaging the x values and dividing by the columns; E1 names averaging the
  known values.
- **The Part 2 fix reserve moved** from after the exam to just after `round-2` (L1), where it is plainly teaching.
- **Counting** (L1, N2): B6, C2 and E1 are real exam parts, now counted at 0.5 a mark (2.5, 5, 5). With the new steps the
  lesson is about 43.5 minutes, not 30.5 (open decision 1).
- **Distractors and cases** (N3, N18, L9, N4): A3's dress size became the number of pages in a book; A2's race place
  became a film rating; `round-2` gains a fifth question on ordinal data; its grouped question uses fish lengths, not
  ages.
- **The hook** (N11, L12): titled "The mean number of children", names mean, median and mode first, and asks for one
  of two named words. A3 classifies the hook's data, so Teach A answers the hook's second promise.
- **Wording** (L7, L11): A4's model uses "separate values you could list", not "only a whole number"; Σ is gone from
  taps; "∈ N" is glossed in E1's prompt, not taught in its taps.
- **The exam note** (N10): the equation (or S + M = 142) with 55 and 87 now earns 10; bare 55 and 87 earn 8.
- **Open decisions** 1, 2, 15 and 16 are new; the others are version 1's, renumbered and reworded where the critique
  changed them.

## Length: the honest count
At §6's rates, with real parts at 0.5 a mark. All guesses. Built by script, one row per step.

| Part | Steps | Minutes | Kind |
|---|---|---|---|
| `intro` | 1 next | 0.5 | teaching |
| Opening check | `check-1` to `check-3`, 3 choices | 1.5 | check |
| Hook | `A0`, typed | 1 | teaching |
| **Teach A: types of data** | `A1`, `A2`, `A3` choices; `A4` typed; `A5` choice (optional) | 3 | teaching |
| **Teach B: mean, median and mode of a list** | `B1`-`B4` typed (4); `B5` choice (0.5); `B6` 2015 OL Q9(b)(iii), 5 marks (2.5) | 7 | teaching (B6 practice on the strict reading) |
| `round-1` | 1 box, 4 questions | 2 | practice (marked) |
| Fix reserve, Part 1 | one fix | 2 | teaching |
| `half` | 1 next | 0.5 | |
| **Teach C: frequency tables** | `C1` next (0.5); `C2` 2023 OL Q4(b) half-done, 10 marks (5); `C3` choice (0.5); `C4` typed (1) | 7 | teaching |
| **Teach D: grouped data** | `D1` choice; `D2` typed | 1.5 | teaching |
| **Teach E: working backwards** | `E1` 2024 OL Q1(b) half-done, 10 marks (5); `E2`, `E3` typed (2) | 7 | teaching |
| `round-2` | 1 box, 5 questions | 2 | practice (marked) |
| Fix reserve, Part 2 | one fix, after `round-2` | 2 | teaching |
| `before` | 1 next | 0.5 | teaching |
| `exam` | 2022 HL Q8(c), 10 marks | 5 | exam |
| `close` | typed | 1 | |
| **Total** | | **43.5** | **teaching 31.5, testing 10.5 (check 1.5, practice 4, exam 5), half and close 1.5** |

- **Readings of the teaching share** (all guesses):
  - §6 as written (teaching steps with their checks, worked and half-done steps, `before`, both fix reserves):
    **31.5 of 43.5 (72%)**.
  - Strict: B6, the one real part done alone, counted as practice: **29 of 43.5 (67%)**.
  - Strictest: every step whose check is done alone (B1, B2, B4 and B6) counted as practice: **26 of 43.5 (60%)**.
  - Without either fix (the share that is guaranteed): **27.5 of 39.5 (70%)**.
  - With real parts at the 1-minute typed rate instead (version 1's rule, and Probability 1's): **22 of 34 (65%)**.
  Every reading is over half. There is no post-exam fix any more, so version 1's "fix after the exam as testing" reading
  no longer applies.
- Part 1 (to `half`) is 17.5 minutes; Part 2 is 26.
- **Short on time** (`A5` skipped): 43 minutes, teaching 31 (72%), or 28.5 (66%) strict.
- **Against §3's aim of 25-30 minutes: about 13 minutes over.** Open decision 1.
- **Where the rates are probably wrong, and which way:**
  - Real parts at 0.5 a mark probably run high for the half-done ones (C2 and E1 leave the student a few lines, not a
    whole 10-mark part): perhaps 2-3 minutes each, which would make the lesson about 39.
  - Copybook working runs low: C2, C4, D2, E1 and both rounds ask for several multiplications. A minute more for each
    would add about 6.
  - A 5-question box at 2 minutes (`round-2`) is low.
  - The exam's 5 minutes is the per-mark rate; it needs ordering 11 numbers, a total and two lines of reasoning.
  - One timed play-through would settle it before anyone cuts a step (memory note feedback-label-estimates). The two
    Biology series lessons took about 20 minutes each against guesses of 45 and 60 under the old rates.
- **Cost:** 3 Sonnet markings. The exam is one 10-mark box; about $0.10 a play is a guess, not measured.

## Visuals (drawn for this lesson; none exist yet)
Pre-drawn SVG, never generated (art. 4). Prefix `stat1-` for visual ids (0 hits in `lessons/` and `bear-chat.css`,
checked). New symbols get `stat-` classes in `bear-chat.css`, with dark-theme colours and the version bumps of §13:
`.stat-val` (a value block in an ordered row), `.stat-mid` (the median block or line), `.stat-mean` (the level line of a
mean), `.stat-grp` (a group band on a number line). **Every coloured thing also carries printed text** (the number in a
block, "median", "mean = 1.6"), so colour never carries meaning alone. Motion uses `trav` for sharing out and for values
sliding to a group's middle; a still label carries the meaning when motion is off. **No picture prints the answer to its
own step's question.**

| Id | Frames | Step | What it teaches |
|---|---|---|---|
| `stat1-V1` | 2 | `A0` (f1), `B1` (f2) | The mean as a share-out. f1: five columns (families) holding 0, 1, 2, 2 and 3 blocks, each block labelled "child", the number under each column, a `.t.q` "?" for "mean". f2: the 8 blocks shown as a total, "8 children ÷ 5 families", and a `.stat-mean` level line across the five columns at height 1.6, labelled "mean = 1.6", with "no family has 1.6 children". No block is cut into parts. |
| `stat1-V2` | 1 | `A1` | Numbers or labels: variable cards sorted into two piles, "numerical: you can add or average it" (number of goals, height) and "categorical: a label" (eye colour, county). A jersey card "No. 9" sits in the categorical pile with "a number used as a name". Doesn't show the step's own question cards. |
| `stat1-V3` | 1 | `A2` | Two kinds of label: S, M, L on an arrow "has an order: ordinal"; red, blue, green in a loose heap "no order: nominal". |
| `stat1-V4` | 2 | `A3` (f1), `A4` (f2) | Counted or measured. f1: left, a row of goal dots 0, 1, 2, 3 with gaps between, "counted: separate values you could list: discrete"; right, a ruler zoomed from 164 to 165 cm with 164.3 and 164.37 marked, "measured: any value in a range: continuous". Shoe sizes 40, 40.5, 41 drawn as separate dots, "discrete, even with half sizes". f2: the exam's tick-box layout, four rows (categorical nominal, categorical ordinal, numerical discrete, numerical continuous), a tick on numerical continuous for "height", and an explanation line "measured: any value between two whole numbers". |
| `stat1-V5` | 1 | `A5` (optional) | One value or two: a one-column table "height" for 4 students, "univariate"; a two-column table "height, arm span" for the same 4, each row bracketed as a pair, "bivariate". |
| `stat1-V6` | 2 | `B2` (f1), `B3` (f2) | The ordered row. f1: 7 value blocks out of order (9, 3, 7, 4, 7, 6, 5) slide into order (motion), 3, 4, 5, 6, 7, 7, 9, both 7s kept and labelled "a repeat counts every time"; the 4th ringed "median = 6", "3 below, 3 above", "position (7 + 1) ÷ 2 = 4th". f2: 6 blocks 4, 10, 7, 2, 9, 6 slide into order 2, 4, 6, 7, 9, 10; "(6 + 1) ÷ 2 = 3.5: halfway between the 3rd and 4th"; the 3rd and 4th bracketed, "(6 + 7) ÷ 2 = 6.5". |
| `stat1-V7` | 2 | `B4` (f1), `B5` (f2) | The mode. f1: the values 2, 6, 2, 9, 2, 6 stacked as dots over a number line, the 2 column ringed "mode = 2, the value"; beside it "2 appears 3 times: 3 is how often, not the mode". A key across the bottom: "mean: share out · median: middle · mode: most common". f2: a tally list of favourite subjects (Maths \|\|\|\|, English \|\|\|\| \|\|, Art \|\|\|), the longest tally ringed "mode: the most common" (a tally, not a bar chart, which is Statistics 3). Beside it, "mean of subjects?" and "median of subjects?" struck through: "you can't add or order these labels". |
| `stat1-V8` | 1 | `B6` | What a median means: 11 figures in a line from shortest to tallest, the 6th marked by a line "median"; the 5 to its left bracketed "5 shorter", the 5 to its right "5 taller"; under it, "as many below the median as above it". Different numbers from the step's own question. |
| `stat1-V9` | 3 | `C1` (f1), `C3` (f2), `C4` (f3) | A frequency table is a short list. f1: goals 0, 1, 2, 3 across, matches 2, 3, 4, 1 below; under it the long list 0, 0, 1, 1, 1, 2, 2, 2, 2, 3 unfolding (motion), a third row "f × x: 0, 3, 8, 3", the label "Σfx = 14, Σf = 10" with "total of f × x = 14, total of f = 10, mean = 14 ÷ 10 = 1.4" under it. The 0 column is ringed: "2 matches, still counted". f2: the same table, the tallest frequency ringed "mode = 2 goals (not 4)". f3: the same table with a running-total row 2, 5, 9, 10; the 5th and 6th values marked in the unfolded list, "1 and 2: median 1.5". |
| Exam picture | | `C2` | `lessons/img/stat1-2023-q4b.webp`, a copy of `exam-images/maths/2023/ordinary-p2-q4-2.webp` (980 × 245, read): part (b) only, its table and question, no answers printed. |
| `stat1-V10` | 2 | `D1` (f1), `D2` (f2) | Grouped data. f1: a number line with a band 10-20, five dots scattered inside it, "exact values unknown", then all five slide to 15 (motion), "pretend each sits at the middle: (10 + 20) ÷ 2 = 15"; a dot at 20 sits in the next band, "20 goes in 20-30". f2: the D2 worked table (journey times 0-10, 10-20, 20-30; 4, 10, 6 people) with a new row "mid-interval value: 5, 15, 25", then f × x, "320 ÷ 20 = 16 minutes (an estimate)". |
| `stat1-V11` | 1 | `E1` | Working back from a mean: four bars levelled at 15 (the mean line), "4 × 15 = 60 in total"; three known bars 10, 12, 20 stacked "= 42"; a dashed bar "? = 60 − 42 = 18". |
| `stat1-V12` | 1 | `E2` | What a median forces: E2's worked row on a number line, 8, 12, 20, 25, 31, 40, the median 20 marked, "2 below, 3 above"; a dashed "?" block with an arrow into the left side, "needs 3 each side". |
| `stat1-V13` | 1 | `E3` | Two unknowns sharing a total: a bar of length 25 split into p and q; q shrinks to its least, 8 (motion), and p grows to 17; labels "p + q = 25", "q at least 8", "p is greatest when q is least". |
| Exam picture | | `exam` | `lessons/img/stat1-2022-q8c.webp`, **a new crop to be made**: rows about 300 to 576 of `exam-images/maths/2022/higher-p2-q8-3.webp` (982 × 576, whose top half prints part (b)). A test crop of exactly those rows, made in the scratchpad, holds (c) alone: its text, the 13-cell score table and the two blank answer lines, nothing of (b). |

A picture is on every teaching step that brings in a new idea: A0-A5, B1-B6, C1-C4, D1-D2, E1-E3. 13 drawn visuals and 2
exam pictures. `round-1`, `round-2`, `before` and `close` have none.

**Where KaTeX or a picture would be needed:**
- A stacked fraction would read better than "134 ÷ 19" or "(15 + 16 + 19 + t + 26) ÷ 5 = 19.6" in C2, E1 and the exam
  note. Plain text works if the brackets are kept.
- Σ in a tap is a symbol many students won't read aloud; taps say "the total of f × x" and `stat1-V9` f1 carries "Σfx"
  as a label, so the student meets the scheme's notation (the 2023 OL Q4(b) scheme writes μ = Σfx/Σf).
- Every table (frequency, grouped, the exam's scores) is a picture or quoted as a list; a table in plain-text taps is
  unreadable on a phone.
- Coloured terms (f, x and f × x keeping one colour from line to line, as the skill lessons do) can be done in the
  pictures but not in plain-text taps (open decision 16).

## The steps
Ids follow §5. Choice steps have exactly 3 options; **(right)** marks the right one. Scored choices: A1, A2, A3, A5, B5,
C3, D1 (7). Right answers sit in position 1 twice (A3, D1), position 2 three times (A1, A5, C3) and position 3 twice
(A2, B5): none holds more than half (§9). Each step gives its model answer first, then the question. Every typed note
also carries "Accept x, * or / for the signs" (decision 13); it is left out below to save space.

**Which numbers each step uses**, so no question repeats another or its picture: hook and B1 worked, families 0, 1, 2,
2, 3; B1 question 3, 5, 6, 6, 9, 10; B2 worked 9, 3, 7, 4, 7, 6, 5, question 14, 9, 21, 6, 17; B3 worked 4, 10, 7, 2, 9,
6, half-done 26, 15, 30, 12, 15, 21, 22, 18; B4 picture 2, 6, 2, 9, 2, 6, question 4, 9, 2, 9, 5, 1, 9; V8 11 heights;
B6 worked 30 students' marks, question 500 girls; `round-1` 2, 4, 4, 5, 10 and 11, 3, 8, 6, 14, 9 and 5, 8, 2, 8, 5, 8,
1; C1 worked goals in 10 matches; C2 Rohan's points; C3 people in 25 cars; C4 worked C1's goals, half-done absences 9,
5, 4, 2; D1 group 50-60; D2 worked journey times, half-done masses; E1 worked four numbers with mean 15, half-done 2024
OL Q1(b); E2 worked median 20, half-done median 50; E3 worked mean 10, half-done mean 20; `round-2` goals in 25 matches,
lengths of 40 fish, six numbers with mean 12, absences 6, 4, 3, 2, a Maths paper's level; exam 13 garage scores;
`close` families 0, 1, 1, 2, 3, 4.

### Part 1: types of data, and the averages of a list

**`intro`** (0.5 min, teaching, next "Go", `short` "I'm short on time"). What the lesson is: the kinds of data, then the
three averages, mean, median and mode, from a list, from a frequency table and from grouped data, and how to work
backwards from a given mean or median. Why: `stat-averages` is on the Ordinary Level Paper 2 every year 2015-2026, and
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
  - Closing sentence: "Every frequency table today multiplies before it adds."
- **`check-2`** (`fin-estimate`, rounding; 2023 OL Q4(b) asks for 2 decimal places and its scheme takes a mark for wrong
  rounding, read). Model: 4.08. Question: "Round 4.0837 to 2 decimal places. Pick one." 4.08 **(right)**; 4.09; 4.1.
  - 4.09 rounds up, but the third decimal place is 3, less than 5, so keep 4.08.
  - 4.1 has 1 decimal place, not 2. Keep two digits after the point: 4.08.
  - Closing: "Exam questions often say how many decimal places, and the wrong number costs a mark."
- **`check-3`** (`eq-linear`, a one-step equation; needed in E1, E3 and the exam, not a listed prerequisite, as
  Probability 1's remainders check). Model: 16. Question: "Solve 34 + t = 50. Pick one." 16 **(right)**; 84; 1.47.
  - 84 adds 34. To undo "+ 34", take 34 away: t = 50 − 34 = 16.
  - 1.47 divides 50 by 34. t is added to 34, so subtract: 16.
  - Closing: "You'll solve one like this near the end."
- Branches (**not built**; the player runs straight through): check-1 wrong, C1 adds a line on multiplying first;
  check-3 wrong, E1 adds a line.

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
can do arithmetic with?"; syllabus 1.4: "categorical: nominal or ordinal; numerical: discrete or continuous"). Data is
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

**`A3` Counted or measured** (0.5 min, teaching, choice, `stat1-V4` f1; pack "discrete if it takes separate values you
could list … continuous if any value in a range is possible"; pack more "Numerical continuous data is measured"; 2015 OL
Q9(a) scheme: height "can take an infinity of values between any two consecutive whole numbers", read). Numerical data
comes in two kinds too. **Discrete**: counted, so it takes separate values you could list (goals, pets). The number of
children in a family, from the start, is counted: numerical discrete. **Continuous**: measured, so any value in a range
is possible (time, mass, length). Trap, by name: discrete doesn't mean "whole numbers only". Shoe sizes 40, 40.5, 41 are
separate values you could list, so shoe size is discrete (pack example).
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
thinking aloud, on height: "Numerical continuous: height is measured, and it can take any value between two whole
numbers, like 164.37 cm." (That is 2015 OL Q9(a)'s own answer, already walked in the pack; used here as the worked case,
never as a question.) Half-done: Bear gives the type; the student writes the reason.
- Model: the number of messages is counted, so it takes separate values you could list (12, 13, 14), not any value in a
  range.
- Prompt: "The number of text messages each student sent yesterday is numerical discrete data. Explain why it is
  numerical discrete, in one line."
- Note: "Half-done. Model: messages are counted, so they take separate values you could list (12, 13, 14), not any value
  in a range. If they only say 'it's a number', it's partly: that makes it numerical, not discrete; ask counted or
  measured. If 'because it's a whole number', it's partly: say counted, separate values. 1 line."

**`A5` One value or two** (0.5 min, teaching, choice, `stat1-V5`, **optional**; `skills.json` `stat-data-types` output
"univariate/bivariate"; syllabus 1.6 "describe the sample (both univariate and bivariate data)"). **Univariate** data
records one value for each person or thing (the heights of a class). **Bivariate** data records two values for each,
kept in pairs (the height and arm span of each student). Bivariate data is what scatter plots show (Statistics 6). No
tagged past part asks this, and nothing later in this lesson needs it.
- Model: the age and the price of each car. (No option is named in `say` or drawn in `stat1-V5`.)
- Question: "Which of these is bivariate data? Pick one." The weights of 30 dogs; the age and the price of each of 30
  used cars **(right)**; the favourite colours of 30 students.
- Replies: "The weights are one value for each dog, so univariate. The cars have two values each, age and price, kept in
  pairs: that one is bivariate." "Colours are one value for each student (and categorical): univariate. The cars, with
  an age and a price each, are bivariate." Right: "Yes. Two values for each car, kept in pairs."

#### Teach B: mean, median and mode of a list (`stat-averages`)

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
below and 3 above. Trap, by name: (n + 1) ÷ 2 gives the position, not the median.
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
B76 "The explanation is a mark of its own"). The median splits the ordered data in two: there are as many values below
it as above it. When a question asks what the median means, name both halves, with the number and the people in the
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

**`round-1` Marked round 1** (2 min, practice, Sonnet; box title "Round 1"; invented, so no marks shown). Copybook
first; type the answers.
1. "Classify the mass of a newborn baby as categorical nominal, categorical ordinal, numerical discrete or numerical
   continuous, and give a reason in one line." Model: numerical continuous: mass is measured and can take any value in a
   range, like 3.45 kg.
2. "Find the mean of 2, 4, 4, 5 and 10. Give a number." Model: 25 ÷ 5 = 5.
3. "Find the median of 11, 3, 8, 6, 14 and 9. Give a number." Model: in order 3, 6, 8, 9, 11, 14; (8 + 9) ÷ 2 = 8.5.
4. "Find the mode of 5, 8, 2, 8, 5, 8 and 1. Give a number." Model: 8 (three times).
- Note traps as conditions: "If question 1 has the type with no reason, it's partly. If question 3 is 7, they took the
  middle two of the unordered list (8 and 6): confront it, order first. If question 3 is 8 or 9, halfway between the
  middle two. If question 3 is 3.5, that's the position. If question 4 is 3, they gave how often, not the value." Ends
  "Mark each right, partly or wrong, and fix what's wrong."

**Fix reserve, Part 1** (2 min, teaching): one fix by the rule below.

**`half`** (0.5 min, `milestone: "half"`, "Start the second half"). That's the kinds of data and the three averages of a
list. The second half finds them from tables, estimates a mean from grouped data, works backwards from a given mean or
median, and ends on a real Higher Level question.

### Part 2: tables, grouped data and working backwards

#### Teach C: averages from a frequency table (`stat-averages`)

**`C1` Mean from a frequency table** (0.5 min, teaching, worked, next "Continue", `stat1-V9` f1; pack example "Multiply
each value by its frequency and add. Then divide by n"; 2023 OL Q4(b) scheme "μ = Σfx/Σf", read). A frequency table is a
short way to write a list: 4 matches with 2 goals means the value 2 written 4 times. So the total of all the values is
the total of f × x, and how many values there are is the total of f. The mean is still total ÷ how many: the total of
f × x divided by the total of f. Worked: goals in 10 matches, 0 goals in 2, 1 in 3, 2 in 4, 3 in 1: total of f = 10,
total of f × x = 0 + 3 + 8 + 3 = 14, mean 14 ÷ 10 = 1.4. Trap, by name: don't average 0, 1, 2 and 3, and don't divide by
the 4 columns. Divide by the total of f, the 10 matches. The 2 matches with 0 goals still count in it. (The picture
carries "Σfx" and "Σf" as labels; the taps don't use Σ.) C2 checks it.

**`C2` A real one: points per game** (5 min at 0.5 a mark, teaching, half-done typed, img `stat1-2023-q4b.webp`). 2023 OL
Q4(b). Bear says this is a real Ordinary Level part, that a calculator is fine, and starts it: the total of f is 4 + 5 +
4 + 2 + 3 + 1 = 19, and the first two products are 4 × 0 = 0 and 5 × 6 = 30.
- Model: total of f × x = 0 + 30 + 32 + 20 + 36 + 16 = 134; total of f = 19; 134 ÷ 19 = 7.0526… = 7.05.
- Prompt (the paper's facts, Bear's start, then its question): "Rohan scored 0 points in 4 games, 6 points in 5 games, 8
  points in 4 games, 10 points in 2 games, 12 points in 3 games and 16 points in 1 game. The total of f is 19. The first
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
the 6th is the first in the 2-goal column, so the median is (1 + 2) ÷ 2 = 1.5. The median goes by the matches, not by
the middle of 0, 1, 2, 3. Half-done: Bear gives the running total for a new table.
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
mid-interval value"; 2025 HL Q4(c) question "Note: 24 – 30 means 'at least 24, and less than 30', and so on", read).
Sometimes a table gives groups, like 10-20 minutes, not exact values. Papers usually print what that means, as in
"10-20 means at least 10 and less than 20": then a value of 20 goes in the next group, 20-30. You can't know each value, so you can only **estimate** the mean. Pretend
every value in a group sits at its middle, the mid-interval value: add the two ends of the group and halve. For 10-20,
(10 + 20) ÷ 2 = 15.
- Model: 55.
- Question: "What is the mid-interval value of the group 50-60 kg? Pick one." 55 **(right)**; 5; 60.
- Replies: 5 is half the width of the group, not its middle: (50 + 60) ÷ 2 = 55. 60 is the top end of the group; the
  middle is (50 + 60) ÷ 2 = 55. Right: "Yes. Add the two ends and halve."

**`D2` Estimate the mean of grouped data** (1 min, teaching, worked then half-done typed, `stat1-V10` f2; learn tip B77
"Start by finding the mid-interval values. It is the first step the marks are tied to", source 2025 HL Q4(c) scheme
"Step 1. Finds mid-interval values" of four steps (`exam-images/maths/2025/higher-p2-q4-ms-2.webp`, read for version
2)). Then it is C1's method with the mid-interval values as x. Worked: journey times 0-10 minutes, 4 people; 10-20, 10
people; 20-30, 6 people. Mid-interval values 5, 15, 25; total of f × x = 20 + 150 + 150 = 320; total of f = 20; 320 ÷ 20
= 16 minutes, an estimate. Half-done: Bear gives the first mid-interval value of a new table.
- Model: mid-interval values 45, 55, 65, 75; total of f × x = 3(45) + 8(55) + 6(65) + 3(75) = 1190; 1190 ÷ 20 = 59.5 kg.
- Prompt: "The masses of 20 students: 40-50 kg, 3 students; 50-60 kg, 8 students; 60-70 kg, 6 students; 70-80 kg, 3
  students. The first mid-interval value is 45. Give the other three mid-interval values, the total of f × x, and the
  estimated mean mass in kg."
- Note: "Half-done, invented. Model: 45, 55, 65, 75; 135 + 440 + 390 + 225 = 1190; 1190 ÷ 20 = 59.5 kg. If 64.5 or 54.5,
  they used the top or bottom ends of the groups: confront it, use the mid-interval values. If 297.5, they divided by
  the 4 groups: divide by the 20 students. 59.5 is an estimate: the exact mean can't be known from groups. 1 line."

#### Teach E: working backwards from a given average (`stat-averages`)

**`E1` From a mean back to a total** (5 min at 0.5 a mark, teaching, worked then half-done typed, `stat1-V11`; pack
`how.ordinary` "a missing value from a given mean"; 2024 OL Q1(b), scale 10C (0, 4, 5, 10), read). If the mean is
total ÷ how many, then total = mean × how many. Worked: four numbers have a mean of 15, so they add to 4 × 15 = 60; three
of them are 10, 12 and 20, which add to 42; the fourth is 60 − 42 = 18. Trap, by name: the mean is not one of the
values, and averaging the known numbers gives nothing. Use mean × how many. Half-done, on a real Ordinary Level part:
Bear writes the mean as total ÷ how many, "(15 + 16 + 19 + t + 26) ÷ 5 = 19.6".
- Model: 19.6 × 5 = 98; 15 + 16 + 19 + 26 = 76; 76 + t = 98; t = 22.
- Prompt (the paper's facts, then its question): "Five students' scores were 15, 16, 19, t and 26, where t ∈ N (t is a
  natural number: 1, 2, 3 and so on). 2024 Ordinary Level Q1(b): The mean of the five scores is 19.6. Work out the value
  of t. The first line is (15 + 16 + 19 + t + 26) ÷ 5 = 19.6. Type the total of the five scores, then t."
- Note: "Half-done, 2024 OL Q1(b), 10 marks, scale 10C (0, 4, 5, 10). Model: total 19.6 × 5 = 98; the four known scores
  add to 76; t = 98 − 76 = 22. Low partial (4): correct relevant formula, or some addition of terms. High partial (5):
  correct formula fully substituted. If wrong, ask for their total of the five scores. If 19, they averaged the four
  known scores: confront it, the mean gives the total, 19.6 × 5. If 3.92 or 4, they divided by 5 instead of multiplying.
  Help one step at a time. 1 line."
- Scale read from `exam-images/maths/2024/ordinary-p2-q1-ms-1.webp`; question from `ordinary-p2-q1-2.webp`.

**`E2` What a median forces** (1 min, teaching, worked then half-done typed, `stat1-V12`; source: B2's "3 below, 3
above", and the 2024 OL Q1(a) scheme's ordered row with X lowest and Y highest, read). With an odd number of values, the
median has as many values below it as above it: of 7 values, 3 and 3. So if you know the median and all but one value,
count each side. Worked: seven different whole numbers have a median of 20; six are 8, 12, 20, 25, 31 and 40. Below 20:
8 and 12, two. Above 20: 25, 31 and 40, three. The median needs three on each side, so the seventh number is below 20.
"Different whole numbers" then gives a limit: the greatest it can be is 19. Half-done: Bear counts one side.
- Model: k is above 50 (4 values below 50, only 3 above); the least k can be is 51.
- Prompt: "Nine different whole numbers have a median of 50. Eight of them are 31, 42, 45, 48, 50, 58, 63 and 70. Four
  of them, 31, 42, 45 and 48, are below 50. The ninth number is k. Is k above 50 or below 50? Then give the least whole
  number k could be."
- Note: "Half-done. Model: above 50, because 4 are below and only 58, 63, 70 are above, and the median of 9 needs 4 on
  each side; least k is 51. If 'below', confront it: count the values above 50. If 50, confront it: the numbers are all
  different and 50 is taken. If 59 or 71, k only needs to be above 50: 51 is the least. 1 line."

**`E3` Two unknowns that share a total** (1 min, teaching, worked then half-done typed, `stat1-V13`; source: E1's
total = mean × how many; the reasoning step is in no source the lesson may cite, see "Analogies, and facts not in the
sources"). When two unknown values must add to a fixed total, one is as big as it can be when the other is as small as
it is allowed to be. Worked: four numbers have a mean of 10, so they add to 40. Two of them are 6 and 9, which add to
15, so the other two, p and q, add to 25. p and q are whole numbers, each at least 8. p is greatest when q is least, 8:
p = 25 − 8 = 17. Half-done: Bear gives the sum of the two unknowns.
- Model: b is least at 15, so a = 43 − 15 = 28.
- Prompt: "Five numbers have a mean of 20. Three of them are 14, 18 and 25, so the other two, a and b, add to
  100 − 57 = 43. a and b are whole numbers, each at least 15. Find the greatest value a could be. Give a whole number."
- Note: "Half-done, invented. Model: a is greatest when b is least, 15: a = 43 − 15 = 28. If 21.5, they shared 43
  equally: confront it, the greatest a needs the least b. If 43, b can't be 0: it is at least 15. If 15, that is the
  least b, not the greatest a. 1 line."
- Checked: 14 + 18 + 25 + 28 + 15 = 100; 6 + 9 + 17 + 8 = 40.

**`round-2` Marked round 2** (2 min, practice, Sonnet; box title "Round 2"; invented, so no marks shown; 5 questions, the
§11 limit). Copybook first.
1. "The number of goals in 25 matches: 0 goals in 6 matches, 1 goal in 9, 2 goals in 5, 3 goals in 3, 4 goals in 2.
   Find the mean number of goals per match, correct to 1 decimal place." Model: 0 + 9 + 10 + 9 + 8 = 36; 36 ÷ 25 =
   1.44, so 1.4.
2. "The lengths of 40 fish: 20-30 cm, 8 fish; 30-40 cm, 12 fish; 40-50 cm, 14 fish; 50-60 cm, 6 fish. (20-30 means at
   least 20 and less than 30.) Estimate the mean length. Give the answer in cm." Model: mid-interval values 25, 35, 45,
   55; 200 + 420 + 630 + 330 = 1580; 1580 ÷ 40 = 39.5 cm.
3. "Six numbers have a mean of 12. Five of them are 8, 10, 11, 15 and 20. Find the sixth number. Give a whole number."
   Model: 6 × 12 = 72; 72 − 64 = 8.
4. "15 students were absent for these numbers of days: 0 days, 6 students; 1 day, 4 students; 2 days, 3 students; 5
   days, 2 students. Find the median and the mode of the number of days absent." Model: running total 6, 10, 13, 15; the
   8th student is in the 1-day group, median 1; mode 0.
5. "Classify the level of a student's Maths paper (Foundation, Ordinary or Higher) as categorical nominal, categorical
   ordinal, numerical discrete or numerical continuous, and give a reason in one line." Model: categorical ordinal: a
   label with a natural order.
- Note draft (824 characters by `node`, before the wrapper and the "mark each one" line; to be counted at build against
  §11's 1,200): model answers as above, then "If 1 is 1.44, it is partly: the question asks 1 decimal place. If 1
  divides by 5, divide by the 25 matches. If 2 uses the ends of the groups, confront it: mid-interval values. If 3
  averages the five known numbers, confront it: the mean gives the total, 6 × 12. If 4 gives 6 as the mode, that is the
  frequency: the mode is the value, 0 days. If 5 says nominal: Foundation, Ordinary and Higher have an order. Accept x,
  * or / for the signs. Mark each right, partly or wrong, and fix what is wrong."

**Fix reserve, Part 2** (2 min, teaching): one fix after `round-2`, by the rule below, before the exam (art. 17).

**`before` Habits for the paper** (0.5 min, teaching, `redo: true`, next "I'm ready"). Missed taps come back first. Two
taps, three habits each (about 45 words a tap).
- Tap 1, the averages:
  - Order the values before a median, repeats included. The ordering earns marks of its own (2024 OL Q1(a) scheme,
    read).
  - Explain a median in the question's words: as many at or above it as at or below it, with the number.
  - The mode is a value, never a frequency.
- Tap 2, the working:
  - Write total ÷ how many with every number in before you work it out: that line earns high partial credit if the
    arithmetic slips (2023 OL Q4(b), 2024 OL Q1(b) schemes, read).
  - Round exactly as asked: wrong rounding costs a mark (2023 OL Q4(b)).
  - A given mean gives you a total, mean × how many. Work in the copybook; in the box, type the key lines.

**`exam` A real exam question** (5 min, exam, Sonnet, img `stat1-2022-q8c.webp`). See "The exam".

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
| `A5` One value or two | 0.5 | No tagged past part asks univariate or bivariate, and nothing later in this lesson needs it (§8's rule). But it is in the skill's `skills.json` output and syllabus 1.6, and Statistics 6 (scatter plots) relies on it, so a student who skips it misses a course idea (open decision 10). |

- **With it:** 43.5 minutes, teaching 31.5 (72%; 67% strict), testing 10.5. **Without it:** 43 minutes, teaching 31
  (72%; 66% strict), testing 10.5.
- Every other teaching step is asked on a past paper or needed by a later step, so it isn't marked (§8's rule). Candidate
  that nearly fails the rule, for the user: `A2` (nominal against ordinal is never asked alone 2015-2026, but B5's "which
  average fits" leans on it, the 2015 tick-box lists both, and `round-2` question 5 asks it). Making it optional would
  save 0.5 more.
- No whole skill is optional: A keeps A1-A4; B keeps B1-B6; C keeps C1-C4; D keeps D1-D2; E keeps E1-E3.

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
- Box title "2022 Higher Level, Q8(c): 10 marks". One question: the printed text and the 13 scores as a list, ending
  "Find the least value and the greatest value that S could be. (10 marks)"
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
- **One line of that note is this outline's reading, not the scheme's** (open decision 6): what "insufficient supporting
  work" means in a typed box. Version 2 reads it as bare answers only: the equation (or S + M = 142) typed with 55 and 87
  earns 10, since the scheme's own model gives no more than that and a median line ("Median = 54, so …"), and Bear can't
  see the copybook. The box prompt does not tell the student to type the equation: that would be a hint.
- **Why this part.**
  - It is entirely on `stat-averages` (the bank tags it `stat-averages` alone): a given mean gives a total (E1), the
    median of an odd number of values has equal counts each side (B2, E2), "no two the same" with "∈ N" sets the least
    value (E2), and two unknowns sharing a total (E3).
  - Higher Level, scheme image present, one answer box, 10 marks (§12, under 12). The maths bank has no `offSpec` field;
    the 2027 rule rests on `maths-exam-info.js` ("Maths keeps its current specification").
  - **Not walked anywhere else.** The pack `stat-line-best-fit.more.js` and older lesson `L20.json` walk 2022 HL Q8(a)
    and (a)(v), (b); learn files B69, B77 and B79 cite (a), (b) and (d). No pack, lesson or learn file cites (c) (grep,
    2026-12-14). **The 2022 HL Q8(c) citations in this outline (the misconception table, "Still in no source") are for
    the user only and must never go into an earlier step's note** (§12's test).
- **Every other Higher Level part tagged with these skills fails** (`skill-tags.json`, counted 2026-12-14: 8 HL parts):
  - 2024 HL Q1(a)(i)-(iii): one 15D (0, 4, 6, 8, 15) scale, over §11's 12, and it needs a stem-and-leaf plot and the
    range (Statistics 3 and 4) (`exam-images/maths/2024/higher-p2-q1-ms-1.webp`, read).
  - 2025 HL Q4(c): the only HL grouped-mean part (an unknown frequency from a given mean, scale 10D (0, 3, 5, 7, 10),
    read for version 2), but walked in `stat-grouped-mean.more.js` and `L20.json`, and it needs `eq-linear-fractions`.
    The alternative ending if the user wants the grouped mean tested (open decision 3).
  - 2019 HL P1 Q6(a)(ii): the mean and median of a set of surds, `num-surds` as well (bank entry read).
  - Secondary tags only, with another skill as the main one: 2020 HL Q8(e) and 2025 HL Q4(a)(i)-(ii) (quartiles), 2023
    HL Q5(a) (correlation), 2026 HL Q1(a) (quartiles).
- **A different case from every worked example** (§5, §17.2): no earlier step has a mean and a median given together,
  or the exam's scores, garage, paper or picture. E1 has one unknown and a mean; E2 one unknown and a median; E3 two
  unknowns and a mean with the lower limit given outright; `round-2` question 3 one unknown and a mean. No worked
  example's model answer would score on (c).
  **Honestly:** E2 teaches the exam's lower-limit step, E1 its mean-to-total step and E3 its "greatest = total − least"
  step. What is left for the exam is joining them: finding the lower limit from the median (both unknowns, not one) and
  using it in E3's move (open decision 5).
- **Guided practice first** (art. 13): the median of an ordered list (B2, B3, `round-1`), mean to total (E1, `round-2`
  question 3), counting each side of a median (E2), two unknowns sharing a total (E3).
- **Its weakness:** it is a hard Higher Level part to end a lesson of Junior Cycle and Ordinary Level basics (31 of the
  39 tagged parts for this lesson are Ordinary Level), and it tests none of Teach A or D (open decisions 3 and 4).

## The 15-minute version (15 minutes; teaching 11.5; not built)
1. `intro` (0.5), `check-1` order of operations (0.5).
2. Hook `A0` (1).
3. Teach (8 min): `A1` numbers or labels (0.5); `A3` counted or measured (0.5); `B1` the mean (1); `B2` the median, odd
   (1); `B3` the median, even (1); `B4` the mode (1); `C1` frequency-table mean, worked, then version 1's invented
   half-done (pets in 20 houses: total of f is 20; model 25 ÷ 20 = 1.25) (1); `D2` grouped mean, with D1's mid-interval
   line folded into its first tap (1); `E1` mean back to a total, worked, then an invented half-done ("Six numbers have a
   mean of 12, so they add to 6 × 12 = 72. Five of them are 8, 10, 11, 15 and 20. Find the sixth number."; model 8)
   (1). Plus one fix (2).
4. One marked box (2, Sonnet), 4 questions: classify the mass of a newborn baby as numerical discrete or numerical
   continuous, with a reason; the median of 11, 3, 8, 6, 14, 9; the goals-table mean (`round-2` question 1); the fish
   lengths' estimated mean (`round-2` question 2).
5. `close` (1).
- Total 15: teaching 11.5 (intro 0.5, hook 1, nine steps 8, the fix 2), testing 2.5 (check 0.5, box 2), close 1.
  **Teaching 77%**, or 9.5 of 13 (73%) without the fix. No real exam part is used, so the per-mark question doesn't
  arise, and there is no exam, so no strict reading applies.
- It drops nominal and ordinal (A2, A4, A5), "which average fits" (B5), what a median means (B6), the real parts (C2,
  E1), the table mode and median (C3, C4), E2, E3, both full rounds and the exam. The exam ending needs at least 5 more
  minutes, so the HL part goes to the next sitting.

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
- "I used my calculator" or "my calculator's stats mode gave …": fine; Bear asks for the two totals (the total of f × x
  and the total of f), since he can't see it.
- Signs: every typed note accepts "x", "*" and "/" (decision 13).
- Level (not built): all three skills are Junior Cycle or Ordinary Level; OL and HL take the same lesson. An OL ending,
  if one is wanted: 2024 OL Q1(a)(i)-(ii) is 15D, over 12; 2022 OL Q3(a)(iii), 2025 OL Q6(b) and 2020 OL Q8(a)(iii) are
  unwalked candidates whose scheme images were **not** opened.

## Fix rule, by kind of mistake (art. 16)
- **Didn't know it:** teach it: two or three lines aimed at the gap, with the step's picture, then one check worded
  differently (new numbers, never the same question).
- **Misconception** (any row in the table below): confront it by name, show why it fails with the picture (the share-out
  level line, the ordered row, the unfolded frequency list, the values sliding to a group's middle), give the right idea,
  then one check worded differently.
- **Couldn't recall** (got it right earlier in the lesson): no re-teaching; a nudge, and it comes back in the next round
  or the re-check.
- **Exam technique** (knew it, wrote what the scheme doesn't pay): name the marks lost and the scheme line:
  - a type with no reason: low partial credit only (2015 OL Q9(a), read);
  - a median "explained" as "half are tall": partial credit only (2015 OL Q9(b)(iii), read);
  - wrong rounding: full credit −1 (2023 OL Q4(b), read);
  - a bare wrong answer with no formula: nothing, where the substituted formula would have earned high partial credit
    (2023 OL Q4(b), 2024 OL Q1(b), read).
- **Slip** (one wrong product in the total of f × x, a misread value): point it out once; ignore unless it repeats.
  Maths schemes take a slip off within the scale ("One error and finishes correctly" is high partial in 2023 OL Q4(b);
  "Apply a * for one incorrect MIV" is full credit −1 in 2025 HL Q4(c), read), so say what it would cost.
- One mistake is a hint, two a pattern (art. 19). A student who gets C2, C4 and `round-2` question 1 wrong by dividing by
  the number of columns, or by using the middle of the x values, has the frequency table wrong, not the mean: fix the
  root (art. 15) with `stat1-V9` f1 (the table unfolded into a list).
- Copybook and calculator: Bear can't see either. If a typed answer is wrong, he asks for the line before it (the total,
  the count, the ordered list) rather than guessing where it went wrong.

## Misconceptions targeted, with their refutations
There are no maths point MCQs and no Chief Examiner's Report in the repo (`01-candidates.md`), so every source is a
scheme line (read on its image), a pack's text, the novice critic (2026-12-14) or a guess. Rows the novice critic held
while walking through version 1 say so; the step in brackets after "novice critic" is a **version 1** id (see the id map
in the critique log). The "Where" column uses version 2 ids.

| Misconception | Source | Refutation (what Bear shows) | Where |
|---|---|---|---|
| The mean of whole-number data must be a whole number, or should be rounded to one | novice critic, 2026-12-14 (A0); 2023 OL Q4(b) scheme pays 7.05 points per game and takes a mark for wrong rounding (read) | `stat1-V1` f2: 8 shared by 5 is a level line at 1.6 | A0, B1, `close` |
| The mean must be one of the values in the list | novice critic, 2026-12-14 (B1) | `stat1-V1` f2: no family has 1.6 children | B1 |
| Mixing up which word is mean, median and mode; "average" always means the middle | novice critic, 2026-12-14 (A0, B4) | A0 names all three; B4's recall line and `stat1-V7` f1's key: share out, middle, most common | A0, B4, `round-1` |
| A number used as a name (jersey number, phone number) is numerical data | novice critic, 2026-12-14 (A1); guess from the pack's "a number you can do arithmetic with" | `stat1-V2`: the jersey card in the label pile | A1 |
| Ordinal and nominal swapped, or any category is ordinal | novice critic, 2026-12-14 (A2); pack defines both | `stat1-V3`: S, M, L on an arrow against colours in a heap | A2, `round-2` 5 |
| Discrete means whole numbers only; any number with a decimal is continuous | novice critic, 2026-12-14 (A3); pack example (shoe size with half sizes is discrete) | `stat1-V4` f1: 40, 40.5, 41 as separate dots | A3, A4 |
| Continuous "because it's a number" | guess | counted against measured, `stat1-V4` f1 | A3, A4, `round-1` 1 |
| A tick with no reason answers "classify" | 2015 OL Q9(a) scheme: Low Partial "Tick … with no explanation" (read); pack tip | `stat1-V4` f2: the explanation line under the tick | A4, `round-1` 1, `round-2` 5, fix rule |
| Only "continuous" can be right for height, or for age | 2015 OL Q9(a) scheme gives full credit for "Numerical Discrete" with a correct explanation (read); 2025 HL Q4(c) scheme "No penalty if data is assumed to be integer-valued" (read); novice critic, 2026-12-14, believed age is discrete | not taught either way; no step asks the type of height or age; a note meeting either accepts discrete with a sound reason (open decision 11) | notes |
| Dividing by the wrong count, or leaving out a repeated value | guess | B1: count every value, repeats included | B1, `round-1` 2 |
| A repeated value is dropped when ordering | novice critic, 2026-12-14 (B2) | `stat1-V6` f1: both 7s kept, "a repeat counts every time"; B3's half-done has two 15s | B2, B3 |
| Taking the middle of an unordered list as the median | novice critic, 2026-12-14 (`round-1`); 2024 OL Q1(a) scheme makes ordering one of three items (read) | `stat1-V6` f1: the blocks slide into order first | B2, B3, `round-1` 3, `before` |
| (n + 1) ÷ 2 is the median, not its position | guess | B2's worked line: position 4, value 6 | B2, B3 |
| With an even count, the median is one of the middle two | novice critic, 2026-12-14 (B2) | `stat1-V6` f2: halfway between the bracketed pair | B3, `round-1` 3, `close` |
| The mode is the frequency, not the value | guess | `stat1-V7` f1 ("3 is how often, not the mode"), `stat1-V9` f2 ("mode = 2 goals (not 4)") | B4, C3, `round-1` 4, `round-2` 4 |
| You can find a mean or median of categorical nominal data | guess | `stat1-V7` f2: mean and median of subjects struck through | B5 |
| The median "means the average", or "half are tall" | novice critic, 2026-12-14 (B4); 2015 OL Q9(b)(iii) scheme: partial credit for "Half are tall" (read) | B6's worked sentence; `stat1-V8`: 5 shorter, 5 taller | B6, `before` |
| Frequency-table mean = average of the x values, or ÷ the number of columns | novice critic, 2026-12-14 (C1); 2023 OL Q4(b) scheme Low Partial "Some addition of numerator or denominator terms" (read) | C1's trap line; `stat1-V9` f1: the table unfolds into the long list | C1, C2, `round-2` 1 |
| A value of 0 doesn't count in the total of f | novice critic, 2026-12-14 (C1) | `stat1-V9` f1: the 0 column ringed, "still counted" | C1, C2 |
| Median from a table = the middle of the x values | novice critic, 2026-12-14 (C3) | `stat1-V9` f3: the running total | C4, `round-2` 4 |
| Using the ends of the groups instead of the mid-interval values | novice critic, 2026-12-14 (D1); 2025 HL Q4(c) scheme gives only Low Partial for multiplying by "a relevant age (for example, min or max in the class)" (read) | `stat1-V10` f1: dots slide to the middle | D1, D2, `round-2` 2 |
| A value on a boundary (50 in 40-50, 50-60) could go in either group | novice critic, 2026-12-14 (D2) | D1: "10-20 means at least 10 and less than 20" (2025 HL Q4(c) note, read); `stat1-V10` f1 | D1, `round-2` 2 |
| The grouped mean is exact | novice critic, 2026-12-14 (D2); pack "what": "It estimates the mean" | D1: exact values unknown | D1, D2 |
| Dividing a grouped total by the number of groups | guess | D2 note: ÷ the students | D2, `round-2` 2 |
| A given mean is the missing value, or the known values are averaged | novice critic, 2026-12-14 (E1); 2024 OL Q1(b) scheme Low Partial "Correct relevant formula" (read) | E1's trap line; `stat1-V11`: mean × how many = total | E1, `round-2` 3 |
| The unknown sits wherever it's listed; it goes below because the median is "in the middle"; or it may equal the median | novice critic, 2026-12-14 (E2); 2022 HL Q8(c) scheme High Partial "54 and 88, 56 and 86" (outline only) | `stat1-V12`: count each side; "all different" | E2, exam |
| Two unknowns with a fixed total are each half of it | learning critic, 2026-12-14 (guess) | `stat1-V13`: q shrinks to its least, p grows | E3, exam |

## Analogies, and facts not in the sources (for the user, §4)
- **Analogies used:** the share-out (the pack's own words, "the mean shares the total out equally"). The level line, the
  ordered row of blocks, the dots sliding to a group's middle and the bar split into p and q are drawing devices with no
  fact claim.
- **Facts used and where they come from.** There is no `content/maths/`. `maths-content.js` has one short maths22 note
  set (line 519 on): "Mean: x̄ = Σx / n (or Σfx / Σf for grouped data). Median: middle value when sorted. Mode: most
  frequent value"; "Range = max − min"; "Use midpoints of class intervals for mean …. Modal class = the class with the
  highest frequency". It agrees with the lesson; it calls Σfx/Σf the grouped formula though it is also the
  frequency-table one, and the lesson does not teach the modal class (a grouped-data idea, left for the chapter test or
  Statistics 3 to decide).
  - **In the syllabus** (`spec-syllabus.pdf`, tables checked with `pdftotext -layout`): "work with different types of
    data: categorical: nominal or ordinal; numerical: discrete or continuous" (1.4) and "central tendency: mean, median,
    mode; variability – range" (1.6) are in the **Foundation-level** tables, with the same caveat as Probability 1's
    decision 7 (the OL/HL tables assume the Junior Certificate content). "Describe the sample (both univariate and
    bivariate data)" is in the **OL and HL** 1.6 table.
  - **In the packs**: categorical and numerical; nominal and ordinal; discrete and continuous; shoe size discrete; mean
    as share-out; median as the middle in order; mode as most common, read off as the x with the biggest frequency;
    frequency-table mean and running-total median; mid-interval values and "estimate".
  - **On a paper or scheme** (read): "24 – 30 means at least 24, and less than 30" (2025 HL Q4(c) question); "Finds
    mid-interval values" as the first marked step (2025 HL Q4(c) scheme).
  - **A convention, not a rule:** "10-20 means at least 10 and less than 20" is one paper's printed note (2025 HL
    Q4(c)); the 2015 OL Q9(b) table prints none. D1 presents it as what papers usually say.
  - **Still in no source**, each needing a line in the pack's learn text before build: a number used as a name is
    categorical (A1); the definitions of univariate and bivariate (A5); the mode is the only average for nominal data
    (B5); the median's position (n + 1) ÷ 2, and "a half position means halfway between the two values" (B2, B3; the
    bank's 2019 OL Q7(b) worked solution uses (n + 1) ÷ 2, but no pack says it); "∈ N means a natural number, 1, 2, 3
    and so on" (E1's prompt gloss); the median of an odd count has equal numbers each side, and what that forces (E2;
    only the 2022 HL Q8(c) scheme, outline only, and the bank's worked solution say it); one of two unknowns with a fixed
    total is greatest when the other is least (E3; only the 2022 HL Q8(c) scheme, outline only).
  - **Cut in version 2:** "a data set can have two modes, or none" (no source; some texts call every value a mode when
    none repeats).

## Ids used (checked in the repo, 2026-12-14)
- Lesson `maths-statistics-1`: not in `lessons/index.js` (0 hits). Chapter `maths22` in `skills.json`.
- Skills: `stat-data-types` (OL, syllabus 1.4, no prereqs), `stat-averages` (JC, 1.6, needs `num-order-operations`),
  `stat-grouped-mean` (OL, 1.6, needs `stat-averages`). Opening-check ids: `num-order-operations` (JC, maths10),
  `fin-estimate` (OL, maths13, rounding), `eq-linear` (OL, maths6). Later owners named here: `stat-distribution-shape`
  (Statistics 3, output "effect on mean vs median"), `stat-outlier-effect` (Statistics 5), `stat-scatter-correlation`
  (Statistics 6) (`skills.json` and `series.json`, read 2026-12-14).
- Packs read: `maths-skills/stat-data-types.js`, `.more.js`; `stat-averages.js`, `.more.js`; `stat-grouped-mean.js`,
  `.more.js`. Learn whiteboards `pipeline/requirements/maths/learn/out/B75.json`, `B76.json`, `B77.json`.
- **Past parts already walked** for these skills (packs and older lessons `L19.json`, `L20.json`, `N25.json`,
  `N35.json`), none used as a question here: 2015 OL Q9(a) (used only as A4's worked case), 2015 OL Q9(b)(i); 2016 OL
  Q5(b); 2020 OL Q8(a)(ii); 2021 OL Q7(a)(iii), (a)(iv); 2022 OL Q3(a)(i); 2025 HL Q4(c).
- Bank parts used, with images (all present, `ls` 2026-12-14):
  - `maths-pp-2022-higher-p2-q8` (c), 10 marks: crop source `exam-images/maths/2022/higher-p2-q8-3.webp` (982 × 576,
    read; the new crop rows 300-576 checked in the scratchpad), scheme `higher-p2-q8-ms-2.webp` (read again for version
    2). The exam.
  - `maths-pp-2023-ordinary-p2-q4` (b), 10 marks: crop `exam-images/maths/2023/ordinary-p2-q4-2.webp` (980 × 245, read),
    scheme `ordinary-p2-q4-ms-2.webp` (read). `C2`.
  - `maths-pp-2024-ordinary-p2-q1` (b), 10 marks: paper `exam-images/maths/2024/ordinary-p2-q1-2.webp`, scheme
    `ordinary-p2-q1-ms-1.webp` (read). `E1`. Its (a)(i)-(ii) scheme lines (same image) cited in B2, B6 and `before`;
    paper `ordinary-p2-q1-1.webp` read.
  - `maths-pp-2015-ordinary-p2-q9` (b)(iii), 5 marks: question `exam-images/maths/2015/ordinary-p2-q9-b.webp`, answer
    `ordinary-p2-q9-ms-1.webp`, scale `ordinary-p2-q9-ms-4.webp` (all read). `B6`. Its (a) scale (same image) cited in
    A3, A4.
  - Read for sources only: `exam-images/maths/2025/higher-p2-q4-c.webp` (the boundary note) and
    `higher-p2-q4-ms-2.webp` (the (c) scheme: "Finds mid-interval values", "min or max", "integer-valued"), both read
    for version 2.
  - Read to rule out: `exam-images/maths/2024/higher-p2-q1-ms-1.webp`; bank entries for 2019 HL P1 Q6(a)(ii), 2025 HL
    Q4(a)-(c), 2022 HL Q8 (all parts); paper `exam-images/maths/2017/ordinary-p2-q9-1.webp` (the mistag).
  - **Not opened:** 2025 HL Q4 `-ms-1`; the schemes of the OL candidates 2016 OL Q5(a), 2018 OL Q7(c)-(d), 2019 OL
    Q7(b)-(c), 2020 OL Q8(a)(iii), 2022 OL Q3(a)(ii)-(iii), 2023 OL Q9(a)(ii), 2025 OL Q6(b), 2026 OL Q5(a).
- New, not yet in the repo: visual ids `stat1-V1` to `stat1-V13`, the `stat-` CSS classes (none exist; 0 hits for
  `.stat-` in `bear-chat.css`), `lessons/img/stat1-2023-q4b.webp`, `lessons/img/stat1-2022-q8c.webp`.

## Content errors and gaps found on the way (to fix at source after sign-off)
- **2017 OL Q9(a)(i) is mistagged.** `skill-tags.json` tags it `stat-data-types` (main skill). On the paper
  (`exam-images/maths/2017/ordinary-p2-q9-1.webp`, read) it asks for the invalid or blank votes, a subtraction (33 577 342
  − 33 551 983 = 25 359; the bank's worked solution agrees). So `stat-data-types` has one real past part, 2015 OL Q9(a),
  not two, and the pack's `exam.ordinary.byYear` (1 in 2017) and `main: 2` count it wrongly.
- **Learn tip B77 cites the wrong part.** "The question tells you to use mid-interval values. Do it: using the group
  ends loses the marks." cites 2015 OL Q9(b)(i) with the quote "using mid-". That quote is the question's wording; the
  2015 scheme (`ordinary-p2-q9-ms-4.webp`, read) has only "Work of merit", "Correctly calculates Σfx and fails to finish"
  and "Finishes Σfx/Σf = Δ/500 (with only one error)". The advice itself holds on another part: the 2025 HL Q4(c) scheme
  gives only Low Partial for multiplying by "min or max in the class" (read). The tip should cite that part.
- **Height (and age) as discrete.** The 2015 OL Q9(a) scheme gives full credit for "A tick and a correct explanation for
  Numerical Discrete" for height, and the 2025 HL Q4(c) scheme accepts ages treated as whole numbers (both read). The
  pack, B75 and the bank teach continuous only. Not wrong, but the learn text could say the reason is what earns the
  marks.
- **Univariate and bivariate** are in `stat-data-types`'s `skills.json` output, but the pack never teaches them and no
  past part is tagged with them.
- **Range has no owner.** No `skills.json` skill names range as its output, though syllabus 1.6 (Foundation table) lists
  "variability – range", `maths-content.js` maths22 gives "Range = max − min", and 2024 OL Q1(a)(iii) and 2026 OL
  Q5(a)(i) (range parts) are tagged `stat-averages`. Either `stat-averages` includes range (and this lesson should teach
  it) or the tags are wrong.
- **The facts listed under "Still in no source"** are missing from the maths sources.
- **`stat-grouped-mean` has no unwalked past part**, and `stat-data-types` none at all, so the chapter test (§19) must
  test both with new questions.

## Needs that don't exist yet
- The 13 visuals, the `stat-` classes in `bear-chat.css` (dark-theme colours, version bumps), the copy of the 2023 crop
  and the new 2022 crop.
- A registry entry: `LESSONS["maths-statistics-1"] = { subject: "maths", title: "Statistics 1: Types of data and
  averages", chapter: "maths22", minutes: 43, … }` (a guess, and open decision 1 may change it), first of the Statistics
  series, after the Probability series (§16).
- Voice: every line recorded with Imogen once the text is agreed.
- `tests/lessons.test.cjs` has no maths case and was not run (there is no build). Whether it accepts a scale-marked exam
  note ("out of 10" with levels, not mark points that add up) is not checked.
- Tap counts and words per tap are not counted at outline level. The steps most likely to pass §7's 6 taps or 60 words
  are C1 (table as a list, the rule, the worked case, the trap), C4 and E3 (worked case and half-done): check them first
  at build.

## Open decisions for the user
1. **Length: about 43.5 minutes, against §3's aim of 25-30** (a guess at §6's rates; Part 1 about 17.5, Part 2 about
   26). The critics' fixes added steps, and real parts are now counted at 0.5 a mark (decision 2 below). Choose one:
   - (a) keep one lesson and run it in two sittings, split at `half` (no change to the series plan);
   - (b) split it into two lessons at `half`, making the Statistics series 7 lessons: "Types of data and the averages
     of a list" (Teach A and B, about 22 with its own `before`, exam and `close`) and "Averages from tables, and working
     back" (Teach C, D and E, about 29 with its own `intro`, checks and hook). The first would need its own ending: no
     unwalked Higher Level part fits, so it would end on an Ordinary Level part whose scheme hasn't been read (2022 OL
     Q3(a)(iii), 2025 OL Q6(b) or 2020 OL Q8(a)(iii));
   - (c) move `A5` to Statistics 6 (saves 0.5) or Teach E to another lesson (saves 7). Teach E is part of
     `stat-averages`, so moving it splits a skill across lessons, which `check_lesson_series.cjs` may reject;
   - (d) time one play-through first. The per-mark count probably runs high on the half-done real parts (C2, E1).
   All of (b) and (c) change the series plan, which isn't changed without you.
2. **How to count a real past part used as a teaching step.** Default (new in this version, at both critics' request):
   0.5 a mark, like the exam, so B6 is 2.5 minutes, C2 and E1 5 each. Probability 1 kept its typed real parts at 1
   minute. Which rule should maths use? At 1 minute, this lesson would be about 34 minutes.
3. **The ending tests averages only.** 2022 HL Q8(c) (default) is the one clean, unwalked Higher Level part. Teach A
   (data types) and Teach D (grouped mean) are checked only by their steps and rounds. Or end on 2025 HL Q4(c), 10
   marks, the grouped mean with an unknown frequency: it covers D and B, but it is already walked in
   `stat-grouped-mean.more.js` and `L20.json`, and needs a fraction equation not taught here.
4. **A hard Higher Level ending for a basics lesson.** The skills are Junior Cycle and Ordinary Level, and 31 of the 39
   tagged parts are Ordinary Level; the ending is a 10D reasoning part. Keep it (default, as §12 says, until the level
   question in §18 is settled), or give Ordinary Level students an OL ending (not built; candidates in "Branches",
   schemes unread)?
5. **How much guided practice before the exam.** Version 1 had no step on two unknowns, so the exam's "greatest S"
   was untaught. Version 2 adds E3 (two unknowns sharing a total, with the lower limit given outright). The exam still
   asks the student to find the lower limit from the median and join it to E3's move. Keep E3 (default), or is that too
   close to the exam?
6. **Typed working on the exam.** The scheme puts "55 and 87 with insufficient supporting work" at 8 of 10. Default now:
   the equation (or S + M = 142) typed with 55 and 87 earns 10; bare 55 and 87 earn 8. Or require a typed reason that
   both scores are above 54 for 10 (version 1's default), or accept bare correct answers as 10, since the copybook can't
   be seen?
7. **Calculators.** Default: teach the written method (total ÷ how many), allow the calculator for the division, and have
   Bear ask for the two totals. Or teach the statistics mode for a mean? Models differ (key presses can't be given
   generally), and the schemes accept a correct answer without work.
8. **The Formulae and Tables booklet.** Not checked whether it prints the mean of a frequency distribution: the repo has
   no maths copy. Default: say nothing about it. Or add the page as a picture once a copy is in the repo?
9. **Ordinary Level parts in the teaching.** `B6` (2015 OL Q9(b)(iii)), `C2` (2023 OL Q4(b)) and `E1` (2024 OL Q1(b))
   are OL parts. §12 says Higher Level parts until the level question is settled, but no unwalked HL part does these
   steps on their own. Keep them (default), or replace them with invented questions in the same style (which would
   also shorten the lesson by about 9 minutes under decision 2)?
10. **Univariate and bivariate (`A5`).** Optional here by §8's rule (default), core here, or moved to Statistics 6 where
    scatter plots need it? As an optional step, a student short on time never meets an idea Statistics 6 relies on.
    Moving it changes the series plan.
11. **Height and age as discrete.** The 2015 scheme accepts numerical discrete for height with a correct explanation, and
    the 2025 HL Q4(c) scheme accepts ages treated as whole numbers. Default: teach counted against measured only, ask no
    question about height or age themselves, and accept a sound discrete answer only for those two, where a scheme
    allows it. Leaf length (A3) and a baby's mass (`round-1`) are taught as continuous, since no scheme says otherwise. Or add one line saying the reason is
    what earns the marks?
12. **Range.** Not taught here (see "Content errors"). Add one step here (about 0.5 minutes; two range parts are tagged
    `stat-averages`), or leave it to Statistics 4, Measuring spread (default)? Either way the series plan should say who
    owns it.
13. **Where the second fix goes.** Version 1 put it after the exam, which could count as teaching or testing. Default
    now: after `round-2`, before the exam, where it is plainly teaching (art. 17). Agree?
14. **Sources for the facts in no source** (§4): add them to the packs' learn text first (default), or drop them where
    possible?
15. **Worked example first, or a copybook attempt first?** This outline shows a worked example, then a half-done one,
    then the student alone (art. 9). The older maths skill lessons ask the student to try the problem in the copybook
    before the walkthrough (memory note maths-skill-teaching). Default: worked first. Or, a middle way: on C2 and E1
    the student tries in the copybook before Bear's first tap?
16. **Coloured terms.** The skill lessons keep a term in one colour from line to line (KaTeX classes). The lesson player
    has plain-text taps only. Default: the pictures colour f, x and f × x the same way every time, and the taps don't.
    Or wait for KaTeX in the player?

## Critique log (stage 2)
Two critics read version 1 on 2026-12-14: a learning scientist (13 findings, 3 "must") and a novice student (22
findings, 3 "must"): 35 findings in all. **The Leaving Cert maths teacher returned no findings.** That means the scheme
wording and fit to the 2027 spec were not critiqued in this round, not that they passed; the teacher should read
version 2. Every factual claim acted on was re-checked against the repo first; where a critic's claim did not hold, the
row says so.

**Id map, version 1 to version 2.** A0-A5, B1, C1, C2, D1, D2, E1, E2 keep their ids. v1 `B2` is now `B2` (odd count)
and `B3` (even count). v1 `B3` is now `B4` (the mode, typed) and `B5` (which average fits, choice). v1 `B4` is now
`B6`. v1 `C3` is now `C3` (mode from a table, choice) and `C4` (median from a table, typed). `E3` is new. Rows below use
version 1's ids in the "Step" column.

**Recounts** (all guesses at §6's rates; nothing timed).
- Version 1's own table: 30.5 minutes, teaching 18.5 (61%), or 16.5 (54%) with the post-exam fix as testing.
- Learning scientist on version 1: C2 is practice, so 17.5 of 30.5 (57%), strict 15.5 (50.8%); at 0.5 a mark for C2,
  15.5 of 34.5 (45%); with B4 and E1 per mark too, about 18.5 of 40 (46%). Their proposed changes would give about 60%
  at 42-43 minutes.
- Novice on version 1: at 0.5 a mark, about 40 minutes; 28 of 40 (70%) if the solo parts are teaching, about 18.5 of 40
  (46%) if they are practice.
- **Version 2 (mine, by script):** 43.5 minutes, teaching 31.5 (72%); 29 (67%) with B6 as practice; 26 (60%) with every
  solo check as practice; 27.5 of 39.5 (70%) without fixes; 22 of 34 (65%) at the 1-minute rate for real parts. Every
  reading is over half. The critics' recounts were checked and their sums hold.

### Learning scientist
| # | Sev. | Step | Finding | What changed, or why not |
|---|---|---|---|---|
| L1 | must | Length table (C2, B4, E1, post-exam fix) | C2 is solo practice counted as teaching, at 1 minute not 5; the strict share falls under half | C2 is now half-done: Bear gives the total of f (19) and the first two products (4 × 0, 5 × 6), so it is teaching under §6; C1 is worked only; `round-2` question 1 is alone. The Part 2 fix moved to just after `round-2`. Real parts are counted at 0.5 a mark (B6 2.5, C2 5, E1 5; open decision 2). Every reading is reported; all are over half. Old open decision 11 is now 13, with the new default. |
| L2 | must | B2 | Three new ideas in one exchange; ordering and the odd case never practised before `round-1`; half-done on an unworked case | Split: B2 (odd) worked on 9, 3, 7, 4, 7, 6, 5 (with a repeat, N5), then 14, 9, 21, 6, 17 alone (model 14, checked). B3 (even) worked on 4, 10, 7, 2, 9, 6 (6.5), then the 8 values unordered with only the count and the position given. Renumbered rather than "B2b", since nothing has shipped (§5). |
| L3 | must | C3 | Mode and running-total median in one 0.5-minute choice; mode from a table never checked; the 1.5 distractor is printed on the step's own picture | Split: C3 (mode from a table, choice on a new cars table, mode 3, so `stat1-V9` f2's "mode = 2 goals" doesn't give it away) and C4 (median: worked running total on C1's goals, then the critic's absence table half-done with the running total 9, 14, 18, 20 given). The 1.5 trap is now a note condition covering both reasons. The goals answer 1.5 sits on f3, which C3's question doesn't use. |
| L4 | should | exam / open decision 3 | "Greatest S" needs an untaught step; the gap is on the add side, not the cut side | Added E3, worked (mean 10, p + q = 25, q ≥ 8, p = 17) then half-done (mean 20, a + b = 43, b ≥ 15, a = 28; checked). I changed the critic's numbers, since "four numbers with a mean of 15" is already E1's worked case. Open decision 5 now asks about adding, not cutting. Same resolution as N9. |
| L5 | should | B3 | Three ideas, one checked; mode first found in a marked round; "two modes or none" unsourced and unchecked; "the mode is the frequency" not named | New typed B4 before the choice: "Find the mode of 4, 9, 2, 9, 5, 1, 9" (model 9; median 5 and mean 5.57 differ, so the note can tell the three names apart), with "the mode is the value, not how many times it appears" in its say. "Two modes, or none" cut (no pack or scheme has it, grep 2026-12-14). The choice is now B5. |
| L6 | should | B4 / decision 6 | B4 is not a median computation; no worked sentence before the real part | Decision 6 rewritten: the median runs B2 worked then alone, B3 worked then half-done, `round-1` alone. B6 (v1 B4) says the critic's worked sentence on a different case (30 students, median 62) before 2015 OL Q9(b)(iii). |
| L7 | should | A4 | The model reason ("only a whole number, never 12.5") brings back the misconception A3 confronts | Model now "counted, so it takes separate values you could list (12, 13, 14), not any value in a range". Say, model and note all use counted or measured. |
| L8 | should | C1, E1 | The commonest table and working-back errors are named only after the fact | C1's say names both traps (don't average 0, 1, 2, 3; don't divide by the 4 columns) before C2. E1's say names "the mean is not one of the values; averaging the known numbers gives nothing; use mean × how many" before its half-done. |
| L9 | should | Teach A retrieval | Teach A is never recalled after `round-1`; nominal against ordinal never produced | `round-2` question 5 added (5 is §11's limit): classify a Maths paper's level, Foundation, Ordinary or Higher. I didn't use the critic's coffee sizes, because pack more already walks "size of coffee ordered (small, medium, large)" as ordinal. |
| L10 | should | Decision 9 | Changes an agreed maths rule (copybook attempt first) without saying so; coloured steps dropped silently | Decision 9 now states the difference. Open decisions 15 (worked first or copybook first, with the critic's middle way on C2 and E1) and 16 (coloured terms in plain text) added. |
| L11 | minor | C1 / E1 notation | Σ in a tap contradicts decision 8; "t ∈ N" is an extra idea in E1 | Σ dropped from C1's say; `stat1-V9` f1 carries "Σfx", "Σf" as labels. "∈ N" is a one-line gloss in E1's prompt (the paper prints it), not a teaching tap (as N7). Not moved to E2, which would put the exam's notation in the step nearest to it. |
| L12 | minor | A0 | Five data-type steps before B1 answers the hook; the hook's "what kind of data" is never tied back | A3's say now classifies the hook's data: "The number of children in a family, from the start, is counted: numerical discrete." The gap to B1 stays: Teach A has to come first (B5 needs it). |
| L13 | minor | 15-minute version | Counts C2 as 1 minute of teaching | Rebuilt with no real parts (C2, B6, E1 out; invented half-dones in C1 and E1). 15 minutes, teaching 11.5 (77%), 73% without the fix. |

### Novice student
| # | Sev. | Step | Finding | What changed, or why not |
|---|---|---|---|---|
| N1 | must | V8, B4 | 11 values with "5 at or below, 5 at or above" is wrong; "half at or below" exact only for an even count | V8 now labels "5 shorter" and "5 taller", the median unlabelled by count. B6's say: "as many values below it as above it". "250 … or taller, 250 … or shorter" kept only for the 500 girls, where it is the scheme's own model (`ordinary-p2-q9-ms-1.webp`, read). |
| N2 | must | Length, 15-minute version | Real parts counted at 1 minute; about 40 minutes really; 15-minute version is really about 24 | Real parts at 0.5 a mark throughout (same as L1). Total now 43.5, reported up front, with open decision 1 offering two sittings, a split, moving steps, or a timed play first. The 15-minute version has no real parts (L13). Round boxes stay at §6's 2 minutes, flagged as low under "Where the rates are probably wrong". |
| N3 | must | A3 | The dress-size distractor contradicts A1 (a number as a name) and is contested | Replaced with "the number of pages in a book" (counted, clean). Shoe size stays only as the taught trap in `say`. |
| N4 | should | A3, `round-2` 2 (age) | Age called continuous without confronting "age is discrete" | Checked: the 2025 HL Q4(c) scheme says "No penalty if data is assumed to be integer-valued" for ages (read), so "age is continuous" is contested, the same problem as N3. Not taught as a rule. Instead, no step asks the type of age or height itself (A3's leaf and `round-1`'s baby's mass are still measured cases, taught as continuous, since no scheme accepts discrete for them): `round-2` question 2 now uses fish lengths (same numbers, 39.5 cm), and the row is in the table as "not taught either way". Open decision 11 widened to age. |
| N5 | should | B2 | Five ideas in one step; the middle two are handed over; repeats dropped | Split as L2. B2's worked row has a repeated 7 and the line "a repeat counts every time"; B3's half-done gives only the count and the position (4.5), so the student orders (two 15s) and picks the 4th and 5th. Misconception rows added for repeats and for the even case. |
| N6 | should | A4, B1, E2, B4 | Worked then straight to alone; B4 a first-time explanation alone | A4 half-done (Bear gives the type, the student the reason). E2 half-done (Bear counts the values below 50). B6 gets a worked sentence (L6). **B1 not changed:** the mean of a list is a Junior Cycle basic, its worked case shows every line, and a half-done would leave only one division; `round-1` question 2 gives a second solo go. |
| N7 | should | C1, E1 overload | Too many ideas in each; probably over 6 taps | C1 is now a worked step only, Σ is gone from its taps (L11), and the zero column is one clause of its trap line, so I did not split it into a C1a; it is flagged for the tap count at build. "∈ N" moved out of E1's taps into a one-line gloss in its prompt. |
| N8 | should | E1 | The half-done gives away the step's one idea (mean × how many) | Bear now writes "(15 + 16 + 19 + t + 26) ÷ 5 = 19.6", the scheme's form, so the student still turns the mean into a total. A "÷ 5 instead of × 5" condition added. The same resolution covers L8's E1 point. |
| N9 | should | exam, E2 | Nothing teaches two unknowns; an Ordinary Level student would probably earn 3 to 5 of 10 | E3 added (as L4). Ending an OL student on an OL part stays open decision 4; not changed without you. |
| N10 | should | exam note | Full marks needing a typed "both above 54" is harsher than the scheme | Re-read the scheme: its model gives the equation, S + M = 142, "Median = 54, so the least value S could be is 55" and 142 − 55 = 87, and no more. The note now gives 10 for the equation (or S + M = 142) with 55 and 87; 8 for bare answers. **Not done:** telling the student in the box to "type the equation", which would be a hint on an exam step. Open decision 6 updated. |
| N11 | should | A0 | Teaser title; "Name one" unclear; three averages not named | Title "The mean number of children". The say names mean, median and mode first. Prompt: "… a whole number or a decimal? Write one of the two." The hook stays on the mean (moving it to Teach B would leave Teach A without a hook). |
| N12 | should | C3 | A 0.5-minute choice teaching three things; the 1.5 reply doesn't match the misconception | Split as L3: C4 is a typed half-done, and its note's 1.5 condition names both causes (the middle of 0-3 days, or the goals answer). |
| N13 | should | Misconception table | Novice beliefs missing; most rows "guess" | Rows added: naming mix-up, the mean must be a value in the list, repeats dropped, age, boundaries, two unknowns shared equally. Rows the novice held are marked "novice critic, 2026-12-14". B4 now recalls all three names (share out, middle, most common) and `stat1-V7` f1 carries them as a key. |
| N14 | should | Teach B, when to use which average | Nothing says the median isn't pulled by one big value | Checked `skills.json`: `stat-distribution-shape` (Statistics 3, "effect on mean vs median") and `stat-outlier-effect` (Statistics 5) own it. The critic's guess, Statistics 2, is "Collecting data". Not added here, so the idea is taught once, where its skill sits; "What this version settles" says so. |
| N15 | should | A5 | Optional, but Statistics 6 needs it; in no source | Kept optional (§8's rule) and the optional table now says a student short on time misses an idea Statistics 6 relies on. Moving it to Statistics 6 is open decision 10 (a series change). The 15-minute version already lists A5 as dropped. |
| N16 | minor | B3 | "Two modes, or none" unsourced and arguable | Cut (as L5). |
| N17 | minor | D2, `round-2` 2 | Group boundaries overlap; D2 hands over all mid-interval values | D1's say now gives "10-20 means at least 10 and less than 20", from the 2025 HL Q4(c) question's own note (read); `round-2` question 2 prints the same note. D2's half-done gives only the first mid-interval value (45). Kept the "40-50" form, since that is how the papers print it. |
| N18 | minor | A2 | Race place can read as a number | Replaced with "a film rating: poor, fair or good". |
| N19 | minor | V1 f2 | Moving 8 children to give 1.6 each draws a fraction of a child | V1 now uses blocks labelled "child" in columns, and f2 shows 1.6 as a level line across the five columns; no block is split. |
| N20 | minor | D2 source line | The 2025 HL Q4(c) quote was not reopened | Opened `exam-images/maths/2025/higher-p2-q4-ms-2.webp`: "Step 1. Finds mid-interval values" is the first of four steps, so the tip's quote holds. Also used its "min or max" Low Partial line (misconception table, Content errors) and "Apply a * for one incorrect MIV" (fix rule). |
| N21 | minor | typed steps | Phones may lack ×, ÷, Σ | Decision 13: every typed note accepts x, * and /, and prompts ask for "the total" and "how many" in words. Σ is no longer in any tap or prompt. |
| N22 | minor | B4 prompt | "This" in the printed wording | Kept: it is the paper's own wording (§7 keeps printed wording), and the prompt already puts "The median height of the girls in the sample is 164.5 cm." directly before "Explain what this means", so "this" points at a named sentence. |
