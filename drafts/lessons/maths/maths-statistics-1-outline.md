# Maths, Statistics 1, stage 2: outline (Types of data and averages), version 3

Lesson id `maths-statistics-1`, "Statistics 1: Types of data and averages", chapter maths22 Statistics, lesson 1 of 6 in
`drafts/lessons/maths/series.json` (`node scripts/check_lesson_series.cjs maths`, run 2026-12-14: "Statistics 1: Types of
data and averages [OL/JC] 3 skills, tagged parts HL 8 / OL 31; from outside strand: num-order-operations" and "ok: 21
lessons, 58 skills, each taught once, every need taught first").

Status: DRAFT for the user to agree. Versions 1 and 2 are kept as `maths-statistics-1-outline-v1.md` and `-v2.md`.
Version 2 applied the first critique (a learning scientist and a novice student, 2026-12-14). Version 3 applies the
second (stage 2b, 2026-12-14: a Leaving Cert maths teacher and a syllabus reader, 26 findings); both logs are at the
end. A skeptic then re-checked version 3 against the repo (stage 2c, 2026-12-14: 6 errors, all upheld, plus 3 more
found while checking); the fixes are made in place in this file and listed in "Critique log (stage 2c: skeptic)" at the
very end. The main one: the Formulae and Tables booklet **is** in the repo and prints the frequency-table mean, so open
decision 8 now has the booklet lines as its default. A novice student walked this version and a second skeptic
re-checked it (stage 2d, 2026-12-14): 4 must-fix items, all upheld and fixed in place, plus 8 smaller findings, listed
with what was done in "Critique log (stage 2d: novice walk of v3 and second skeptic)" at the very end. No step was
added, so the length is unchanged. Outline level: Bear's exact taps come in stage 3, but every question below is written
out in full, to LESSONS.md §7 "Ask directly", with its model answer written first.

**Read this first: the lesson is now about 45 minutes** (a guess at §6's rates), over §3's 25-30 minute aim. Version 2's
fixes added steps and counted real exam parts at 0.5 a mark (43.5 minutes); version 3 adds the range (`B4b`) and the
group that holds the median (`D3`), 1.5 minutes more. Open decision 1 asks you how to bring it back into range, and now
offers moving the types of data to Statistics 2. Nothing in the series plan or in any source file has been changed.

**How things are cited.**
- Skills by their `skills.json` id. Skill packs as `maths-skills/<id>.js` ("pack") and `.more.js` ("pack more"); learn
  whiteboards as `pipeline/requirements/maths/learn/out/B75.json` (data types), `B76.json` (averages), `B77.json`
  (grouped mean) ("learn tip"). Learn tips quote scheme lines with the part they come from; every scheme line used
  below was re-read on its image, and one tip cites the wrong part (see "Content errors").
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
  the exam (open decision 2). Nothing has been timed. Cost figures are guesses too.
- Every sum, count, median and mode in a model answer, and every numeric trap value in the new notes (B2-B4, C3, C4,
  E1, E3), was checked by script (2026-12-14, versions 1 and 2). Version 3's new numbers (B4b, `round-1` question 5,
  D2's and `round-2` question 2's whole-number readings, D3, E2's even-count tap, E3's half-done, and the median counts
  in C4 and `round-2` question 4) were checked the same way.

## Decisions carried over
1. **The series rule** (user, 2026-12-14; LESSONS.md §1, §3): a chapter is a numbered series, basic first, each lesson a
   few topics, then a chapter test. This is lesson 1 of Statistics: the most basic ideas, for a Leaving Cert student
   who may have forgotten Junior Cycle. Nothing is assumed beyond arithmetic, rounding and a one-step equation.
2. **The three skills, each with its own steps:** `stat-data-types` (Teach A), `stat-averages` (Teach B for a list,
   with the range in `B4b`; Teach C for a frequency table; `D3` for the group that holds the median; Teach E for working
   back from a given average), `stat-grouped-mean` (`D1`, `D2`). Each
   skill has core steps that are never optional.
3. Teaching is at least half (memory note feedback-teaching-first; user on osmosis v1: "just asking questions won't
   teach anyone anything"). Here about 33 of 45 minutes (73%); 30.5 (68%) if the one real part done alone (B6) counts
   as practice; 27.5 (61%) if every step whose check is done alone counts as practice. Guesses; see "Length".
4. 3 Sonnet markings (2 rounds and the exam), as osmosis, the Biology lessons and Probability 1. 3 against 5 is still
   open (§18).
5. **One model of the mean all the way through: the total, shared out equally** (pack `stat-averages` "what": "the mean
   shares the total out equally"). Every mean in the lesson, from a list, a frequency table or grouped data, and
   working backwards, is "total ÷ how many". A frequency table is the same list written short: f copies of x, so the
   total is the total of f × x and "how many" is the total of f. **One model of the median: the ordered row, with the
   middle marked.** One sentence says it, word for word wherever it is said (B6, `stat1-V8`, `before`): "The median is
   the middle of the ordered list: as many values come before it as after it." (Version 2's "as many values below it as
   above it" is false when values repeat: in C4's table 9 values are below the median and 6 above.) Never a second model
   of either.
6. The fade (art. 9), each stage on a different case:
   - classifying: A3 choice, A4 worked then half-done (Bear gives the type, the student gives the reason), `round-1`
     and `round-2` alone;
   - the mean of a list: B1 worked then alone, `round-1` alone;
   - the median of a list: B2 worked then alone (odd count), B3 worked then half-done (even count), `round-1` alone;
   - the mode: B4 worked then alone, `round-1` alone;
   - the range: B4b taught then a choice, `round-1` alone;
   - what a median means: B6 a worked sentence, then a real part alone;
   - frequency-table mean: C1 worked, C2 a real part half-done, `round-2` alone;
   - frequency-table mode and median: C3 choice (mode), C4 worked then half-done (median), `round-2` alone;
   - grouped mean: D2 worked then half-done, `round-2` alone;
   - the group that holds the median: D3 worked then half-done;
   - working back from a mean: E1 worked then a real part half-done, `round-2` alone;
   - what a median forces: E2 worked then half-done (an odd count), with one worked tap on an even count;
   - two unknowns sharing a total: E3 worked then half-done (the student writes the equation);
   - then the exam, which joins E2 and E3. No step uses the exam's case (§5, §17.2).
7. Higher Level for the exam (§12). Three Ordinary Level parts are used as teaching steps (B6, C2, E1), because no unused
   Higher Level part teaches these steps on their own (open decision 9).
8. **Plain-text maths only:** the lesson player has no KaTeX (`bear-chat.js`, 0 hits for "katex", checked). Fractions
   as "39 ÷ 6" or "134/19", products as "3 × 45", the sum sign spelled out ("the total of f × x"). C1 names the
   scheme's first line, "μ = Σfx ÷ Σf", once as a translation (§7): μ is the mean, Σ means "the total of". It is also
   the booklet's own line: booklet p. 33 prints "μ = Σfx/Σf, from frequency table" (and "μ = Σx/n, from list of n
   numbers"). It is printed on `stat1-V9` f1, never asked for and never typed; the picture also prints the list line,
   μ = Σx ÷ n, smaller, so `before` tap 5's "from list of n numbers" has been seen (stage 2d). Every table is a drawn picture, never
   text in a tap.
9. Copybook: typed steps say "work it in your copybook, then type"; prompts ask for the key numbers (a total, a count)
   and the answer, never the whole working. Bear can't see the copybook or the calculator. **This outline puts the
   worked example first (art. 9). The older maths skill lessons put a copybook attempt first** (memory note
   maths-skill-teaching). That difference is open decision 15; coloured terms are open decision 16.
10. Steps marked `optional` are skipped when the student taps "I'm short on time" on `intro` (§8).
11. No coursework guard: no investigation outcome is in these skills.
12. Calculators: allowed, and needed once (C2, 134 ÷ 19). The lesson teaches the written method and does not teach the
    calculator's statistics mode (open decision 7). **The Formulae and Tables booklet** is in the repo and prints both
    mean formulas on p. 33, under "Statistics and probability": "μ = Σx/n, from list of n numbers" and "μ = Σfx/Σf,
    from frequency table" (read on the page image). The app's own advice is to "learn where each formula sits" in it
    (`maths-exam-info.js` line 117). By open decision 8's default, C1, `stat1-V9` f1 and `before` tap 5 now point the
    student to that page; `before` tap 5 names both mean lines by the booklet's labels ("from list of n numbers", "from
    frequency table"), since the exam part is a list mean (stage 2d). The user can decline, and the three lines come
    out.
13. Every typed note accepts "x", "*" and "/" for the signs (students type on a phone), and asks for totals and counts
    in words ("the total", "how many").

## What this version settles, and why
- **Order A, B, C, D, E** follows `skills.json`: `stat-data-types` has no prerequisite; `stat-averages` needs only
  `num-order-operations` (outside the strand); `stat-grouped-mean` needs `stat-averages`. Data types come first because
  they decide which average makes sense (B5: the mode is the only average for nominal data). Within `stat-averages`, a
  list (B) comes before a frequency table (C), since a table is a list written short. Grouped data (D) needs C's method.
  Working backwards (E) comes last, right before the exam that needs it.
- **The half break comes after Teach B**: Part 1 is the kinds of data, the three averages of a plain list and the range; Part 2 is
  the same averages from tables, grouped data and working backwards. That is the skills' own seam, not the clock's:
  Part 1 is about 18 minutes, Part 2 about 27.
- **The ending is 2022 HL Q8(c), 10 marks** (see "The exam"). It tests `stat-averages` only: a given mean and a given
  median with two unknown scores. **It cannot test data types or the grouped mean.** `stat-data-types` has one real past
  part, 2015 OL Q9(a), which is walked in the pack and in older lessons `N25.json` and `N35.json` (its other tagged part,
  2017 OL Q9(a)(i), is a subtraction: see "Content errors"). Every `stat-grouped-mean` part (2015 OL Q9(b)(i), 2021 OL
  Q7(a)(iv), 2025 HL Q4(c)) is walked in the pack and `L20.json`. Teach A and D are checked by their own steps and the
  rounds (open decision 3).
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
  decision 11). Version 2 also cited the 2025 HL Q4(c) line "No penalty if data is assumed to be integer-valued" for
  age. The full line goes on "i.e., intervals treated as 24 − 29, 30 − 35, and so on" (read): it is about mid-interval
  values in a grouped mean, not the type of data, so it is now used only in D2. (Stage 2d took it out of `round-2`
  question 2, whose fish are measured and whose question prints "at least 20 and less than 30".)
- **Univariate and bivariate** are in `stat-data-types`'s `skills.json` output and syllabus 1.6 ("describe the sample
  (both univariate and bivariate data)"), but no pack text teaches them and no tagged past part asks them. They get one
  optional step, A5 (open decision 10).
- **The range is taught here, in `B4b`** (version 2 left it to Statistics 4). No Statistics 4 skill outputs range:
  `series.json` gives Statistics 4 `stat-quartiles-iqr`, `stat-outliers`, `stat-sd` and `stat-percentiles`, whose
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
  - a given range used to find a value: 2024 OL Q1(a)(iii) (range 61, 5C), 2025 OL Q6(b) (item 3 of 4, "Range of 11"),
    2024 HL Q1(a)(ii) ("Range = 49 … So b = 0 and c = 9") and 2020 HL Q8(e) ("The range of the list is 21").
  That is 7 OL papers (2015, 2018, 2019, 2022, 2024, 2025, 2026) and 3 HL (2020, 2024, 2026). Six of the ten are
  tagged `stat-averages` (2020 HL Q8(e) and 2026 HL Q1(a) only as a second skill); four are not: 2015 OL Q9(b)(ii),
  2018 OL Q7(a) and 2019 OL Q7(a) are tagged `stat-quartiles-iqr` alone, and 2022 OL Q4(c) `stat-sd` alone.
  `skills.json` still gives `stat-averages` the output "mean, median, mode", so the series check can't see the range: a
  fix at source after sign-off (open decision 12, "Content errors").
- **Which average to use when the data has one very big value is not taught here.** `stat-distribution-shape`
  (Statistics 3, "effect on mean vs median") and `stat-outlier-effect` (Statistics 5, "effect on mean/median/σ/IQR") own
  it in `skills.json`. This lesson teaches only that the mode is the one average for nominal data (B5).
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

## What changed from version 2, and why
Every finding is in "Critique log (stage 2b: teacher)" at the end, with what was opened to check it. Step ids are
version 2's, plus two new steps: `B4b` (the range) and `D3` (the group that holds the median). `B4b` keeps version 2's
ids, so the stage 2 log still reads true; renumber B4b to B6 at build if you prefer (nothing has shipped, §5).
- **f, x and frequency are defined**: C1's first tap, `stat1-V9` f1's row labels ("x: goals", "f: matches"), and C2's
  and D2's prompts.
- **One true sentence for the median**, word for word in B6, `stat1-V8` and `before`: "The median is the middle of the
  ordered list: as many values come before it as after it." Version 2's "as many values below it as above it" is false
  when values repeat (C4: 9 below, 6 above). E2 now says the equal count only for values that are all different.
- **The range is taught** (`B4b`, a choice with its own picture, and `round-1` question 5), since no later lesson's
  skills output it.
- **The group that holds the median, from grouped data** (`D3`, worked then half-done): tagged `stat-averages` on two OL
  papers and taught nowhere in version 2.
- **E3's half-done makes the student write the equation** in the two unknowns. E1 says Bear's first line alone is worth
  5 of its 10 marks.
- **E2 gains an even-count tap**: the median is halfway between the middle two, so knowing it and one of them gives the
  other (2022 OL Q3(a)(iii), 2026 OL Q5(a)(iii) schemes).
- **Bare answers:** `before` and "What this version settles" now say it varies by part (2025 HL Q4(c) gave it 3 of 10).
- **Group ends cost marks, not all of them:** at best 7 of 10 (2021 OL Q7(a)(iv); 2025 HL Q4(c)), in D2's note, the fix
  rule, the misconception table and the B77 content error.
- **Discrete against continuous** uses the pack's test (separate values you could list, or any value in a range), with
  counted or measured as the usual sign, so shoe size no longer breaks the lesson's own rule.
- **The 2025 HL Q4(c) "integer-valued" line** is no longer used about types of data. D2 and `round-2` question 2 accept
  whole-number groups (40-49, mid-value 44.5) with no penalty. (Stage 2d: `round-2` question 2 no longer does.)
- **Smaller fixes:** the exam box question starts "(c)"; A4's worked answer is the scheme's own sentence; `before`'s
  ordering line no longer overclaims; the boundary note is cited on three papers; μ and Σ are named once in C1 as the
  scheme's translation; D2 says a table of percentages has a total of f of 100 (moved to D2's note in stage 2d, W11).
- **Open decisions:** 1 gains option (e), moving the types of data to Statistics 2; 4 names two Ordinary Level endings
  with their scales read; 5 asks again now that E3 writes the equation; 8's default was to check the booklet before
  build (stage 2c: the booklet was in the repo all along, so 8's default is now the booklet lines themselves);
  11 is narrowed to height; 12's default is flipped to teaching the range here; 17 is new (how a scale-marked note is
  written).
- **Length:** 45 minutes, teaching 33 (73%), by the table below.
- **Content errors** gain the B76 range citation, the B77 rewording, the range's owner (with the 2015 OL Q9(b)(ii) tag)
  and two off-course lines in `maths-content.js`. (Stage 2c corrected the last two: the retag now covers all four
  range parts not tagged `stat-averages`, the histogram line is withdrawn, and the n − 1 line is reworded as needing
  context, not off course.)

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
| **Teach B: mean, median, mode and range of a list** | `B1`-`B4` typed (4); `B4b`, `B5` choices (1); `B6` 2015 OL Q9(b)(iii), 5 marks (2.5) | 7.5 | teaching (B6 practice on the strict reading) |
| `round-1` | 1 box, 5 questions | 2 | practice (marked) |
| Fix reserve, Part 1 | one fix | 2 | teaching |
| `half` | 1 next | 0.5 | |
| **Teach C: frequency tables** | `C1` next (0.5); `C2` 2023 OL Q4(b) half-done, 10 marks (5); `C3` choice (0.5); `C4` typed (1) | 7 | teaching |
| **Teach D: grouped data** | `D1` choice (0.5); `D2`, `D3` typed (2) | 2.5 | teaching |
| **Teach E: working backwards** | `E1` 2024 OL Q1(b) half-done, 10 marks (5); `E2`, `E3` typed (2) | 7 | teaching |
| `round-2` | 1 box, 5 questions | 2 | practice (marked) |
| Fix reserve, Part 2 | one fix, after `round-2` | 2 | teaching |
| `before` | 1 next | 0.5 | teaching |
| `exam` | 2022 HL Q8(c), 10 marks | 5 | exam |
| `close` | typed | 1 | |
| **Total** | | **45** | **teaching 33, testing 10.5 (check 1.5, practice 4, exam 5), half and close 1.5** |

- **Readings of the teaching share** (all guesses):
  - §6 as written (teaching steps with their checks, worked and half-done steps, `before`, both fix reserves):
    **33 of 45 (73%)**.
  - Strict: B6, the one real part done alone, counted as practice: **30.5 of 45 (68%)**.
  - Strictest: every step whose check is done alone (B1, B2, B4 and B6) counted as practice: **27.5 of 45 (61%)**.
  - Without either fix (the share that is guaranteed): **29 of 41 (71%)**.
  - With real parts at the 1-minute typed rate instead (version 1's rule, and Probability 1's): **23.5 of 35.5 (66%)**.
  Every reading is over half. There is no post-exam fix any more, so version 1's "fix after the exam as testing" reading
  no longer applies.
- Part 1 (to `half`) is 18 minutes; Part 2 is 27.
- **Short on time** (`A5` skipped): 44.5 minutes, teaching 32.5 (73%), or 30 (67%) strict.
- **Against §3's aim of 25-30 minutes: about 15 minutes over.** Open decision 1.
- **Where the rates are probably wrong, and which way:**
  - Real parts at 0.5 a mark probably run high for the half-done ones (C2 and E1 leave the student a few lines, not a
    whole 10-mark part): perhaps 2-3 minutes each, which would make the lesson about 40.
  - Copybook working runs low: C2, C4, D2, E1 and both rounds ask for several multiplications. A minute more for each
    would add about 6.
  - A 5-question box at 2 minutes (`round-1` and `round-2`) is low.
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
| `stat1-V4` | 2 | `A3` (f1), `A4` (f2) | Separate values or any value in a range. f1: left, a row of goal dots 0, 1, 2, 3 with gaps between, "separate values you could list (usually counted): discrete"; right, a ruler zoomed from 164 to 165 cm with 164.3 and 164.37 marked, "any value in a range (usually measured): continuous". Shoe sizes 40, 40.5, 41 drawn as separate dots with nothing between them, "discrete, even with half sizes". f2: the exam's tick-box layout, four rows (categorical nominal, categorical ordinal, numerical discrete, numerical continuous), a tick on numerical continuous for "height", and an explanation line "any value between two whole numbers (measured)". |
| `stat1-V5` | 1 | `A5` (optional) | One value or two: a one-column table "height" for 4 students, "univariate"; a two-column table "height, arm span" for the same 4, each row bracketed as a pair, "bivariate". |
| `stat1-V6` | 2 | `B2` (f1), `B3` (f2) | The ordered row. f1: 7 value blocks out of order (9, 3, 7, 4, 7, 6, 5) slide into order (motion), 3, 4, 5, 6, 7, 7, 9, both 7s kept and labelled "a repeat counts every time"; the 4th ringed "median = 6", "3 before it, 3 after it", "position (7 + 1) ÷ 2 = 4th". f2: 6 blocks 4, 10, 7, 2, 9, 6 slide into order 2, 4, 6, 7, 9, 10; "(6 + 1) ÷ 2 = 3.5: halfway between the 3rd and 4th"; the 3rd and 4th bracketed, "(6 + 7) ÷ 2 = 6.5". |
| `stat1-V7` | 2 | `B4` (f1), `B5` (f2) | The mode. f1: the values 2, 6, 2, 9, 2, 6 stacked as dots over a number line, the 2 column ringed "mode = 2, the value"; beside it "2 appears 3 times: 3 is how often, not the mode". A key across the bottom: "mean: share out · median: middle · mode: most common". f2: a tally list of favourite subjects (Maths \|\|\|\|, English \|\|\|\| \|\|, Art \|\|\|), the longest tally ringed "mode: the most common" (a tally, not a bar chart, which is Statistics 3). Beside it, "mean of subjects?" and "median of subjects?" struck through: "you can't add or order these labels". |
| `stat1-V14` | 1 | `B4b` | The range: the values 4, 9, 15, 6 and 11 as dots on a number line, the smallest (4) and the largest (15) ringed, a bracket between them "range = 15 − 4 = 11"; beside it "4 to 15" struck through, "one number, not an interval". Different numbers from the step's question. |
| `stat1-V8` | 1 | `B6` | What a median means: 11 figures in a line from shortest to tallest, the 6th marked by a line "median"; the 5 to its left bracketed "5 before it (shorter)", the 5 to its right "5 after it (taller)"; under it, the rule sentence word for word: "The median is the middle of the ordered list: as many values come before it as after it." Different numbers from the step's own question. |
| `stat1-V9` | 3 | `C1` (f1), `C3` (f2), `C4` (f3) | A frequency table is a short list. f1: a top row labelled "x: goals" (0, 1, 2, 3) and a second row labelled "f: matches (the frequency)" (2, 3, 4, 1); under it the long list 0, 0, 1, 1, 1, 2, 2, 2, 2, 3 unfolding (motion), a third row "f × x: 0, 3, 8, 3", the scheme's line "μ = Σfx ÷ Σf", labelled "Formulae and Tables, page 33: from frequency table", with the booklet's line above it, smaller, "μ = Σx ÷ n: from list of n numbers" (open decision 8's default; the one place the lesson shows the list formula), with "total of f × x = 14, total of f = 10, mean = 14 ÷ 10 = 1.4" under it. The 0 column is ringed: "2 matches, still counted". f2: the same table, the tallest frequency ringed "mode = 2 goals (not 4)". f3: the same table with a running-total row 2, 5, 9, 10; the 5th and 6th values marked in the unfolded list, "1 and 2: median 1.5". |
| Exam picture | | `C2` | `lessons/img/stat1-2023-q4b.webp`, a copy of `exam-images/maths/2023/ordinary-p2-q4-2.webp` (980 × 245, read): part (b) only, its table and question, no answers printed. |
| `stat1-V10` | 3 | `D1` (f1), `D2` (f2), `D3` (f3) | Grouped data. f1: a number line with a band 10-20, five dots scattered inside it, "exact values unknown", then all five slide to 15 (motion), "pretend each sits at the middle: (10 + 20) ÷ 2 = 15"; a dot at 20 sits in the next band, "20 goes in 20-30". f2: the D2 worked table (journey times 0-10, 10-20, 20-30; 4, 10, 6 people) with a new row "mid-interval value: 5, 15, 25", then f × x, "320 ÷ 20 = 16 minutes (an estimate)". f3: the same table with a running-total row 4, 14, 20; the 10th and 11th people marked inside 10-20, "the median is in the group 10-20". |
| `stat1-V11` | 1 | `E1` | Working back from a mean: four bars levelled at 15 (the mean line), "4 × 15 = 60 in total"; three known bars 10, 12, 20 stacked "= 42"; a dashed bar "? = 60 − 42 = 18". |
| `stat1-V12` | 1 | `E2` | What a median forces: E2's worked row on a number line, 8, 12, 20, 25, 31, 40, the median 20 marked, "2 below, 3 above"; a dashed "?" block with an arrow into the left side, "(7 − 1) ÷ 2 = 3: needs 3 each side". |
| `stat1-V13` | 1 | `E3` | Two unknowns sharing a total: a bar of length 25 split into p and q; q shrinks to its least, 8 (motion), and p grows to 17; labels "p + q = 25", "q at least 8", "p is greatest when q is least". |
| Exam picture | | `exam` | `lessons/img/stat1-2022-q8c.webp`, **a new crop to be made**: rows about 300 to 576 of `exam-images/maths/2022/higher-p2-q8-3.webp` (982 × 576, whose top half prints part (b)). A test crop of exactly those rows, made in the scratchpad, holds (c) alone: its text, the 13-cell score table and the two blank answer lines, nothing of (b). |

A picture is on every teaching step that brings in a new idea: A0-A5, B1-B4, B4b, B5, B6, C1-C4, D1-D3, E1-E3. 14 drawn
visuals and 2 exam pictures. E2's even-count tap has no picture of its own (`stat1-V12` shows the odd case). `round-1`, `round-2`, `before` and `close` have none.

**Where KaTeX or a picture would be needed:**
- A stacked fraction would read better than "134 ÷ 19" or "(15 + 16 + 19 + t + 26) ÷ 5 = 19.6" in C2, E1 and the exam
  note. Plain text works if the brackets are kept.
- Σ in a tap is a symbol many students won't read aloud; taps say "the total of f × x". C1 names "μ = Σfx ÷ Σf" once as
  the scheme's translation and `stat1-V9` f1 prints it, so the student meets the line the scheme pays for (the 2023 OL
  Q4(b) scheme opens μ = Σfx/Σf, and its High Partial is "Correct formula fully substituted"). It is the line booklet
  p. 33 prints, "from frequency table". The picture also prints the booklet's list line, μ = Σx ÷ n, "from list of n
  numbers", smaller, because `before` tap 5 names both lines by those labels (open decision 8, stage 2d). No tap says
  Σx ÷ n aloud.
- Every table (frequency, grouped, the exam's scores) is a picture or quoted as a list; a table in plain-text taps is
  unreadable on a phone.
- Coloured terms (f, x and f × x keeping one colour from line to line, as the skill lessons do) can be done in the
  pictures but not in plain-text taps (open decision 16).

## The steps
Ids follow §5. Choice steps have exactly 3 options; **(right)** marks the right one. Scored choices: A1, A2, A3, A5, B4b,
B5, C3, D1 (8). Right answers sit in position 1 three times (A3, B4b, D1), position 2 three times (A1, A5, C3) and
position 3 twice (A2, B5): none holds more than half (§9). Each step gives its model answer first, then the question. Every typed note
also carries "Accept x, * or / for the signs" (decision 13); it is left out below to save space.

**Which numbers each step uses**, so no question repeats another or its picture: hook and B1 worked, families 0, 1, 2,
2, 3; B1 question 3, 5, 6, 6, 9, 10; B2 worked 9, 3, 7, 4, 7, 6, 5, question 14, 9, 21, 6, 17; B3 worked 4, 10, 7, 2, 9,
6, half-done 26, 15, 30, 12, 15, 21, 22, 18; B4 picture 2, 6, 2, 9, 2, 6, question 4, 9, 2, 9, 5, 1, 9; B4b question 12, 30, 7, 25, 18, picture 4, 9, 15, 6, 11;
V8 11 heights;
B6 worked 30 students' marks, question 500 girls; `round-1` 2, 4, 4, 5, 10 and 11, 3, 8, 6, 14, 9 and 5, 8, 2, 8, 5, 8,
1 and 41, 18, 33, 52, 26, 47; C1 worked goals in 10 matches; C2 Rohan's points; C3 people in 25 cars; C4 worked C1's goals, half-done absences 9,
5, 4, 2; D1 group 50-60; D2 worked journey times, half-done masses; D3 the same two tables; E1 worked four numbers with mean 15, half-done 2024
OL Q1(b); E2 worked median 20, half-done median 50, even-count tap 2, 6, w, 15; E3 worked mean 10, half-done mean 20; `round-2` goals in 25 matches,
lengths of 40 fish, six numbers with mean 12, absences 6, 4, 3, 2, a Higher Level grade H1-H8; exam 13 garage scores;
`close` families 0, 1, 1, 2, 3, 4.

### Part 1: types of data, and the averages of a list

**`intro`** (0.5 min, teaching, next "Go", `short` "I'm short on time"). What the lesson is: the kinds of data, then the
three averages, mean, median and mode, from a list, from a frequency table and from grouped data; the range of a list;
and how to work backwards from a given mean or median. Why: `stat-averages` is on the Ordinary Level Paper 2 every year 2015-2026, and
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
kept in pairs (the height and arm span of each student). Bivariate data is what scatter plots show (Statistics 6). No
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
range" is in the Foundation level table only, so it is not cited as OL/HL evidence; 2026 OL Q5(a)(i) scheme "Range: 15 [mins] (23 − 8)", read; trap from `maths-exam-info.js`
line 330, "Writing the range as an interval 54 to 85 instead of 31", and the 2026 HL Q1(a) scheme's "Apply a * once
if the range and/or the IQR are given as an interval instead of a value", read). The range is not an average: it says how spread
out the values are. The range is the largest value minus the smallest. It is one number, never an interval like "from
4 to 15". (Statistics 4 measures spread in other ways.)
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
the range. The second half finds them from tables, estimates a mean from grouped data, works backwards from a given mean or
median, and ends on a real Higher Level question.

### Part 2: tables, grouped data and working backwards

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
booklet sentence is open decision 8's default, and comes out if the user declines it.) Named once as a translation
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
mid-interval value"; boundary notes printed on 2021 OL Q7(a) ("25 − 35 means 25 years and over but less than 35
years"), 2023 OL Q9(a) and 2025 HL Q4(c) ("at least 24, and less than 30"), all read; 2015 OL Q9(b) prints none).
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

**`E2` What a median forces** (1 min, teaching, worked then half-done typed, `stat1-V12`; source: B2's position rule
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

**`E3` Two unknowns that share a total** (1 min, teaching, worked then half-done typed, `stat1-V13`; source: E1's
total = mean × how many; the reasoning step is in no source the lesson may cite, see "Analogies, and facts not in the
sources"). When two unknown values must add to a fixed total, one is as big as it can be when the other is as small as
it is allowed to be. Worked: four numbers have a mean of 10, so they add to 4 × 10 = 40. Two of them are 6 and 9.
Write the equation first: 6 + 9 + p + q = 40, so p + q = 25. p and q are whole numbers, each at least 8. p is greatest
when q is least, 8: p = 25 − 8 = 17. Half-done: Bear gives the mean, the known values and the lower limit; the student
writes the equation, then the greatest value.
- Model: 14 + 18 + 25 + a + b = 5 × 20 = 100, so a + b = 43; a is greatest when b is least, 15: a = 28.
- Prompt: "Five numbers have a mean of 20. Three of them are 14, 18 and 25. The other two, a and b, are whole numbers,
  each at least 15. Write an equation for the total of all five numbers, then use it to give the greatest value a
  could be."
- Note: "Half-done, invented. Model: 14 + 18 + 25 + a + b = 100 (5 × 20), so a + b = 43; a is greatest when b is least,
  15: a = 43 − 15 = 28. Accept either 14 + 18 + 25 + a + b = 100 or a + b = 43 as the equation. If the line has no a
  and b (like 5 × 20 = 100), it's partly: ask for the equation with a and b in it. If the equation is missing, ask for
  it: that line earns marks on its own. If 21.5, they shared 43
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
5. "Classify a student's Higher Level grade in a subject (H1, H2, and so on to H8) as categorical nominal, categorical
   ordinal, numerical discrete or numerical continuous, and give a reason in one line." Model: categorical ordinal:
   the grades are labels with a natural order, H1 above H2. (Stage 2d: version 3's Maths paper level, Foundation,
   Ordinary or Higher, could fairly be called nominal.)
- Note draft (824 characters by `node` in version 2; version 3's two new conditions add 78, so about 902; stage 2d's
  changes to questions 2 and 5 add about 101, so about 1,003, before the wrapper and the "mark each one" line; to be counted at build against §11's 1,200): model answers as above, then "If 1 is 1.44, it is partly: the question asks 1 decimal place. If 1
  divides by 5, divide by the 25 matches. If 2 uses the ends of the groups (34.5 or 44.5), confront it: mid-interval values. If 2 is 39, they read the groups
  as 20-29: the question says less than 30, so 25, 35, 45, 55. If 3
  averages the five known numbers, confront it: the mean gives the total, 6 × 12. If 4 gives 6 as the mode, that is the
  frequency: the mode is the value, 0 days. If 5 says nominal: H1 to H8 go in an order. If 5 says numerical: the grades are labels, not amounts you add. Accept x,
  * or / for the signs. Mark each right, partly or wrong, and fix what is wrong."

**Fix reserve, Part 2** (2 min, teaching): one fix after `round-2`, by the rule below, before the exam (art. 17).

**`before` Habits for the paper** (0.5 min, teaching, `redo: true`, next "I'm ready"). Missed taps come back first. Five
taps (word counts by script, each under §7's 60; tap 5 is open decision 8's default):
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
- Tap 5, the booklet (35 words): "Copy the mean formula from page 33 of your Formulae and Tables booklet as your first line: the one labelled 'from list of n numbers' for a list, or 'from frequency table' for a table." (Open decision 8's default. It names both of
  the booklet's mean lines by their printed labels and says which data each fits, since this lesson's exam part is a
  list mean; 2024 OL Q1(b)'s scheme, a list mean, gives Low Partial for "Correct relevant formula", read. Its own tap,
  since joined to tap 4 it came to 66 words. Without it, `before` has four taps.)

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

- **With it:** 45 minutes, teaching 33 (73%; 68% strict), testing 10.5. **Without it:** 44.5 minutes, teaching 32.5
  (73%; 67% strict), testing 10.5.
- Every other teaching step is asked on a past paper or needed by a later step, so it isn't marked (§8's rule). Candidate
  that nearly fails the rule, for the user: `A2` (nominal against ordinal is never asked alone 2015-2026, but B5's "which
  average fits" leans on it, the 2015 tick-box lists both, and `round-2` question 5 asks it). Making it optional would
  save 0.5 more.
- No whole skill is optional: A keeps A1-A4; B keeps B1-B6 and B4b; C keeps C1-C4; D keeps D1-D3; E keeps E1-E3. B4b
  (range) is on 10 past parts, on 7 OL papers and 3 HL (see "What this version settles"), and D3 on two OL papers, so
  neither is optional by §8's rule.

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
  - 2024 HL Q1(a)(i)-(iii): one 15D (0, 4, 6, 8, 15) scale, over §11's 12, and it needs a stem-and-leaf plot (Statistics 3) as well
    as the range (taught here in B4b) (`exam-images/maths/2024/higher-p2-q1-ms-1.webp`, read).
  - 2025 HL Q4(c): the only HL grouped-mean part (an unknown frequency from a given mean, scale 10D (0, 3, 5, 7, 10),
    read for version 2), but walked in `stat-grouped-mean.more.js` and `L20.json`, and it needs `eq-linear-fractions`.
    The alternative ending if the user wants the grouped mean tested (open decision 3).
  - 2019 HL P1 Q6(a)(ii): the mean and median of a set of surds, `num-surds` as well (bank entry read).
  - Secondary tags only, with another skill as the main one: 2020 HL Q8(e) and 2025 HL Q4(a)(i)-(ii) (quartiles), 2023
    HL Q5(a) (correlation), 2026 HL Q1(a) (quartiles).
- **A different case from every worked example** (§5, §17.2): no earlier step has a mean and a median given together,
  or the exam's scores, garage, paper or picture. E1 has one unknown and a mean; E2 one unknown and a median; E3 two
  unknowns and a mean with the lower limit given outright (the student writes the equation); `round-2` question 3 one unknown and a mean. No worked
  example's model answer would score on (c).
  **Honestly:** E2 teaches the exam's lower-limit step, E1 its mean-to-total step, and E3 both its equation in two unknowns
  (the line the scheme pays Mid Partial for) and its "greatest = total − least" step. What is left for the exam is joining them: finding the lower limit from the median (both unknowns, not one) and
  using it in E3's move (open decision 5).
- **Guided practice first** (art. 13): the median of an ordered list (B2, B3, `round-1`), mean to total (E1, `round-2`
  question 3), counting each side of a median (E2), two unknowns sharing a total (E3).
- **Its weakness:** it is a hard Higher Level part to end a lesson of Junior Cycle and Ordinary Level basics (31 of the
  39 tagged parts for this lesson are Ordinary Level), and it tests none of Teach A or D (open decisions 3 and 4).

## The 15-minute version (15 minutes; teaching 11.5; not built)
1. `intro` (0.5), `check-1` order of operations (0.5).
2. Hook `A0` (1).
3. Teach (8 min): `A1` numbers or labels (0.5); `A3` separate values or any value (0.5); `B1` the mean (1); `B2` the median, odd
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
  E1), the table mode and median (C3, C4), the range (B4b), the median's group (D3), E2, E3, both full rounds and the
  exam. The exam ending needs at least 5 more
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
  if one is wanted (open decision 4), from schemes read for version 3:
  - **2025 OL Q6(b)**, 10 marks, 10D (0, 3, 5, 7, 10), "Four items involved in solution: Median of 9; Mode of 6, 6; Range
    of 11; Mean of 10". Five whole numbers from all three averages and the range. Walked nowhere (learn B83 cites only
    (a)(i)). Question `exam-images/maths/2025/ordinary-p2-q6-2.webp` holds (b) alone; scheme `-ms-1.webp`.
  - **2026 OL Q5(a)(ii),(iii)**, 10 marks, 10D (0, 3, 5, 8, 10): the median of 7 guesses, then which box must be true of
    an eighth guess that makes the median 16, with a justification. Low Partial includes "correct box ticked or a value
    trialled". The latest paper, tagged `stat-averages`, walked nowhere (grep of packs, `lessons/out/` and `learn/out/`
    for `2026-ordinary-p2-q5`: 0 hits). Its question shares a page with (a)(i) (`ordinary-p2-q5-1.webp`), so quote the
    stem and the 7 values in full, or crop (ii)-(iii) with the list. If chosen, `round-2` question 3 becomes the
    even-count case in open decision 5.
  - Ruled out: 2024 OL Q1(a)(i)-(ii) is 15D, over 12; 2022 OL Q3(a)(iii) is 5C (0, 2, 3, 5), too small, and needs
    (a)(i)-(ii) (read). 2020 OL Q8(a)(iii) is E1's twin (scheme not opened).
  No note or tap before `exam` may cite whichever is chosen (§12). B4b's and E2's source lines cite 2026 OL Q5(a), and
  the "settles" bullet cites 2025 OL Q6(b); none of these is in a note or tap, but if either part is chosen, B4b's
  range source and E2's even-count source would be swapped for 2024 OL Q1(a)(iii) and 2022 OL Q3(a)(iii).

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
    (2023 OL Q4(b), 2024 OL Q1(b), read);
  - a bare right answer: full marks on some parts, not on others (2025 HL Q4(c) put it at Low Partial, 3 of 10, read), so
    Bear asks for the line;
  - the ends of the groups used as x all through: at best 7 of 10, not nothing (2021 OL Q7(a)(iv) High Partial
    "Consistent incorrect mid interval values, finished correctly"; on 2025 HL Q4(c) it fails Step 1 of 4, and "3 steps
    correct" is High Partial, 7, by this outline's reading of the step scale) (both read);
  - the range written as an interval: full credit −1 (2026 HL Q1(a) scheme: "Apply a * once if the range and/or the IQR
    are given as an interval instead of a value", read).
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
| Discrete means whole numbers only; any number with a decimal is continuous | novice critic, 2026-12-14 (A3); pack example (shoe size with half sizes is discrete) | `stat1-V4` f1: 40, 40.5, 41 as separate dots, nothing between them | A3, A4 |
| Discrete means counted, so anything not counted (shoe size) is continuous | teacher critic, 2026-12-14 (stage 2b); pack test "separate values you could list" | A3: separate values or any value in a range is the test, counted or measured only the usual sign | A3 |
| Continuous "because it's a number" | guess | separate values against any value in a range, `stat1-V4` f1 | A3, A4, `round-1` 1 |
| A tick with no reason answers "classify" | 2015 OL Q9(a) scheme: Low Partial "Tick … with no explanation" (read); pack tip | `stat1-V4` f2: the explanation line under the tick | A4, `round-1` 1, `round-2` 5, fix rule |
| Only "continuous" can be right for height | 2015 OL Q9(a) scheme gives full credit for "A tick and a correct explanation for Numerical Discrete" (read) | not taught either way; no step asks the type of height; a note meeting it accepts discrete with a sound reason (open decision 11). (Version 2 also cited 2025 HL Q4(c)'s "integer-valued" line here; that line is about grouped intervals, so it moved to D2.) | notes |
| Dividing by the wrong count, or leaving out a repeated value | guess | B1: count every value, repeats included | B1, `round-1` 2 |
| A repeated value is dropped when ordering | novice critic, 2026-12-14 (B2) | `stat1-V6` f1: both 7s kept, "a repeat counts every time"; B3's half-done has two 15s | B2, B3 |
| Taking the middle of an unordered list as the median | novice critic, 2026-12-14 (`round-1`); 2024 OL Q1(a) scheme makes ordering one of three items (read) | `stat1-V6` f1: the blocks slide into order first | B2, B3, `round-1` 3, `before` |
| (n + 1) ÷ 2 is the median, not its position | guess | B2's worked line: position 4, value 6 | B2, B3 |
| With an even count, the median is one of the middle two | novice critic, 2026-12-14 (B2) | `stat1-V6` f2: halfway between the bracketed pair | B3, `round-1` 3, `close` |
| The mode is the frequency, not the value | guess | `stat1-V7` f1 ("3 is how often, not the mode"), `stat1-V9` f2 ("mode = 2 goals (not 4)") | B4, C3, `round-1` 4, `round-2` 4 |
| The range is an interval ("from 4 to 15"), or the largest value | `maths-exam-info.js` line 330 trap "Writing the range as an interval 54 to 85 instead of 31"; 2026 HL Q1(a) scheme applies a * for it (read) | `stat1-V14`: "4 to 15" struck through, one number | B4b, `round-1` 5, `before` |
| You can find a mean or median of categorical nominal data | guess | `stat1-V7` f2: mean and median of subjects struck through | B5 |
| The median "means the average", or "half are tall" | novice critic, 2026-12-14 (B4); 2015 OL Q9(b)(iii) scheme: partial credit for "Half are tall" (read) | B6's worked sentence; `stat1-V8`: 5 before it, 5 after it | B6, `before` |
| There are always as many values below the median as above it | teacher critic, 2026-12-14 (stage 2b): version 2's own wording; C4's table has 9 below and 6 above | the rule by place in the list: "as many values come before it as after it"; equal counts only for different values (E2) | B6, C4, E2, `before` |
| Frequency-table mean = average of the x values, or ÷ the number of columns | novice critic, 2026-12-14 (C1); 2023 OL Q4(b) scheme Low Partial "Some addition of numerator or denominator terms" (read) | C1's trap line; `stat1-V9` f1: the table unfolds into the long list | C1, C2, `round-2` 1 |
| A value of 0 doesn't count in the total of f | novice critic, 2026-12-14 (C1) | `stat1-V9` f1: the 0 column ringed, "still counted" | C1, C2 |
| Median from a table = the middle of the x values | novice critic, 2026-12-14 (C3) | `stat1-V9` f3: the running total | C4, `round-2` 4 |
| Using the ends of the groups instead of the mid-interval values | novice critic, 2026-12-14 (D1). It costs marks, not all of them: 2021 OL Q7(a)(iv) High Partial, 7 of 10, "Consistent incorrect mid interval values, finished correctly"; on 2025 HL Q4(c) it misses Step 1 of 4 (3 steps correct is High Partial, 7, by this outline's reading), and "min or max in the class" is a Low Partial example of work of merit (both read) | `stat1-V10` f1: dots slide to the middle | D1, D2, `round-2` 2 |
| A value on a boundary (50 in 40-50, 50-60) could go in either group | novice critic, 2026-12-14 (D2) | D1: "10-20 means at least 10 and less than 20" (printed on 2021 OL Q7(a), 2023 OL Q9(a), 2025 HL Q4(c), read); `stat1-V10` f1 | D1, `round-2` 2 |
| The grouped mean is exact | novice critic, 2026-12-14 (D2); pack "what": "It estimates the mean" | D1: exact values unknown | D1, D2 |
| Dividing a grouped total by the number of groups | guess | D2 note: ÷ the students | D2, `round-2` 2 |
| The estimated mean of grouped data is the median | 2023 OL Q9(a)(ii) scheme, Zero Credit "Mean = 83·7" (read); syllabus critic, 2026-12-14 | `stat1-V10` f3: the running total puts the 10th and 11th in one group; D3's trap line | D3 |
| A bare right answer always earns full marks | 2025 HL Q4(c) scheme, "Correct answer with no supporting work" under Low Partial (read) | `before` tap 3 | `before`, fix rule |
| A given mean is the missing value, or the known values are averaged | novice critic, 2026-12-14 (E1); 2024 OL Q1(b) scheme Low Partial "Correct relevant formula" (read) | E1's trap line; `stat1-V11`: mean × how many = total | E1, `round-2` 3 |
| The unknown sits wherever it's listed; it goes below because the median is "in the middle"; or it may equal the median | novice critic, 2026-12-14 (E2); 2022 HL Q8(c) scheme High Partial "54 and 88, 56 and 86" (outline only) | `stat1-V12`: count each side; "all different" | E2, exam |
| Two unknowns with a fixed total are each half of it | learning critic, 2026-12-14 (guess) | `stat1-V13`: q shrinks to its least, p grows | E3, exam |
| A mean with two unknowns needs no equation: just guess values | teacher critic, 2026-12-14 (stage 2b); the exam's own scheme pays Mid Partial for the equation (outline only) | E3's worked line "6 + 9 + p + q = 40" and its half-done | E3, exam |

## Analogies, and facts not in the sources (for the user, §4)
- **Analogies used:** the share-out (the pack's own words, "the mean shares the total out equally"). The level line, the
  ordered row of blocks, the dots sliding to a group's middle and the bar split into p and q are drawing devices with no
  fact claim.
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
  - **In the packs**: categorical and numerical; nominal and ordinal; discrete and continuous; shoe size discrete; mean
    as share-out; median as the middle in order; mode as most common, read off as the x with the biggest frequency;
    frequency-table mean and running-total median; mid-interval values and "estimate".
  - **On a paper or scheme** (read): the boundary notes (2021 OL Q7(a), 2023 OL Q9(a), 2025 HL Q4(c) questions); "Finds
    mid-interval values" as the first marked step (2025 HL Q4(c) scheme); the median of grouped data given as its group
    (2021 OL Q7(a)(iii), 2023 OL Q9(a)(ii)); "Range: 15 (23 − 8)" (2026 OL Q5(a)(i)); working back from an even-count
    median (2022 OL Q3(a)(iii) and 2026 OL Q5(a)(iii) schemes); a table of percentages divided by 100 (2021 OL
    Q7(a)(iv)).
  - **A convention, not a rule:** "10-20 means at least 10 and less than 20" is printed on 2021 OL Q7(a), 2023 OL Q9(a)
    and 2025 HL Q4(c); not on 2015 OL Q9(b). D1 presents it as what papers usually print.
  - **Still in no source**, each needing a line in the pack's learn text before build: a number used as a name is
    categorical (A1); the definitions of univariate and bivariate (A5); the mode is the only average for nominal data
    (B5); the median's position (n + 1) ÷ 2, and "a half position means halfway between the two values" (B2, B3; the
    bank's 2019 OL Q7(b) worked solution uses (n + 1) ÷ 2, but no pack says it); "∈ N means a natural number, 1, 2, 3
    and so on" (E1's prompt gloss); the median of an odd count of different values has equal numbers each side, and what
    that forces (E2; only the 2022 HL Q8(c) scheme, outline only, and the bank's worked solution say it; the even-count
    case now has sources, above); one of two unknowns with a fixed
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
    `higher-p2-q4-ms-2.webp` (the (c) scheme: "Finds mid-interval values", "min or max", "integer-valued", "Correct answer
    with no supporting work"), both read for version 2, the scheme again for version 3.
  - Read for version 3 (stage 2b checks): `exam-images/maths/2021/ordinary-p2-q7-a.webp`, `-ms-1.webp`, `-ms-2.webp`
    (D1, D2, D3); `2023/ordinary-p2-q9-a.webp`, `-ms-1.webp` (D1, D3); `2026/ordinary-p2-q5-1.webp`, `-ms-1.webp` (B4b,
    E2, open decision 4); `2026/higher-p2-q1-ms-1.webp` (the range * line, B4b and the fix rule); `2025/ordinary-p2-q6-2.webp`, `-ms-1.webp` (open decision 4); `2022/ordinary-p2-q3-1.webp`,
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
    (the range parts); `2024/ordinary-p2-q1-2.webp`, `-ms-1.webp` (open decisions 4 and 17); `2023/ordinary-p2-q4-ms-2.webp`
    and `2015/ordinary-p2-q9-ms-4.webp` (open decision 17).
  - Read to rule out: `exam-images/maths/2024/higher-p2-q1-ms-1.webp`; bank entries for 2019 HL P1 Q6(a)(ii), 2025 HL
    Q4(a)-(c), 2022 HL Q8 (all parts); paper `exam-images/maths/2017/ordinary-p2-q9-1.webp` (the mistag).
  - **Not opened:** 2025 HL Q4 `-ms-1`; the schemes of 2016 OL Q5(a), 2018 OL Q7(c)-(d), 2019 OL Q7(b)-(c) and 2020 OL
    Q8(a)(iii).
- New, not yet in the repo: visual ids `stat1-V1` to `stat1-V14`, the `stat-` CSS classes (none exist; 0 hits for
  `.stat-` in `bear-chat.css`), `lessons/img/stat1-2023-q4b.webp`, `lessons/img/stat1-2022-q8c.webp`.

## Content errors and gaps found on the way (to fix at source after sign-off)
- **2017 OL Q9(a)(i) is mistagged.** `skill-tags.json` tags it `stat-data-types` (main skill). On the paper
  (`exam-images/maths/2017/ordinary-p2-q9-1.webp`, read) it asks for the invalid or blank votes, a subtraction (33 577 342
  − 33 551 983 = 25 359; the bank's worked solution agrees). So `stat-data-types` has one real past part, 2015 OL Q9(a),
  not two, and the pack's `exam.ordinary.byYear` (1 in 2017) and `main: 2` count it wrongly.
- **Learn tip B77 cites the wrong part.** "The question tells you to use mid-interval values. Do it: using the group
  ends loses the marks." cites 2015 OL Q9(b)(i) with the quote "using mid-". That quote is the question's wording; the
  2015 scheme (`ordinary-p2-q9-ms-4.webp`, read) has only "Work of merit", "Correctly calculates Σfx and fails to finish"
  and "Finishes Σfx/Σf = Δ/500 (with only one error)". Version 2 said the advice holds; it overstates the cost. Using the group
  ends consistently and finishing earns High Partial, 7 of 10, on 2021 OL Q7(a)(iv) ("Consistent incorrect mid interval
  values, finished correctly", `exam-images/maths/2021/ordinary-p2-q7-ms-2.webp`, read), and on 2025 HL Q4(c) it misses
  Step 1 of 4, where "min or max in the class" is only an example of Low Partial work of merit (read). The tip should
  say "costs marks" (at best 7 of 10) and cite `maths-pp-2021-ordinary-p2-q7#(a)(iv)` and
  `maths-pp-2025-higher-p2-q4#(c)`.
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
  None of Statistics 4's skills outputs range (`series.json`, `skills.json`), so the series check can't see that it is
  taught nowhere. Fix after sign-off: add "range" to `stat-averages`' output; retag 2015 OL Q9(b)(ii), 2018 OL Q7(a)
  and 2019 OL Q7(a) `stat-averages` (2015's with `stat-grouped-mean` too, since it reads the range from groups); and add
  `stat-averages` beside `stat-sd` on 2022 OL Q4(c). The series check then sees the range taught here, and its tagged
  part counts for Statistics 1 and 4 change (open decision 12).
- **Learn tip B76 (stat-averages, ordinary) cites the wrong part.** "For a short part like finding the range, a correct
  answer with no working still gets full marks" cites `maths-pp-2024-ordinary-p2-q1#(a)(i), (ii)` with the quote "Accept
  correct answer without work". On `exam-images/maths/2024/ordinary-p2-q1-ms-1.webp` (read) that line sits under (a)(iii)
  (Scale 5C, the range part); the (a)(i)-(ii) 15D block has no such line. It should cite
  `maths-pp-2024-ordinary-p2-q1#(a)(iii)`.
- **One line in `maths-content.js` maths22 needs context** (lines 519-540, read), to fix before Statistics 4 cites it.
  "Measures of spread" gives "Standard deviation σ = √(Σ(x − x̄)² / n). … For a sample: use (n−1) in the denominator".
  The booklet prints σ with n "from list of n numbers" (p. 33), and prints s = √(Σ(x − x̄)²/(n − 1)) separately, under
  "Sampling", as the "estimate of population standard deviation from sample" (p. 34). So the n − 1 line is not off the
  course, but in a descriptive-statistics note with no context it reads as if every sample's σ uses n − 1. Reword it
  to say which is which, citing booklet pp. 33-34. (Version 3 called this line, and "Histogram: area proportional to
  frequency", off the course. Both rested on syllabus lines that are wrong evidence: "histograms (equal intervals)" is
  in the 1.6 **Foundation level** table, and with equal intervals area is still proportional to frequency, so the
  histogram line is not contradicted. That error is withdrawn.)
- **The facts listed under "Still in no source"** are missing from the maths sources.
- **`stat-grouped-mean` has no unwalked past part**, and `stat-data-types` none at all, so the chapter test (§19) must
  test both with new questions.

## Needs that don't exist yet
- The 14 visuals, the `stat-` classes in `bear-chat.css` (dark-theme colours, version bumps), the copy of the 2023 crop
  and the new 2022 crop.
- A registry entry: `LESSONS["maths-statistics-1"] = { subject: "maths", title: "Statistics 1: Types of data and
  averages", chapter: "maths22", minutes: 45, … }` (a guess, and open decision 1 may change it), first of the Statistics
  series, after the Probability series (§16).
- Voice: every line recorded with Imogen once the text is agreed.
- `tests/lessons.test.cjs` has no maths case and was not run (there is no build). Whether it accepts a scale-marked exam
  note ("out of 10" with levels, not mark points that add up) is not checked.
- Tap counts and words per tap are not counted at outline level. The steps most likely to pass §7's 6 taps or 60 words
  are C1 (now also f and x, and the μ = Σfx ÷ Σf line), C4, E2 (now with the even-count tap), D2 and E3: check them first
  at build. `before` is counted: five taps of 56, 27, 55, 31 and 35 words (tap 5 is open decision 8's booklet habit; without it, four taps). C1's μ tap
  is 33 words with the booklet sentence.
- Note lengths at build against §11's 1,200: `round-1` now has 5 questions, and D2's, E3's and `round-2`'s notes grew
  (raw counts in the stage 2b log).

## Open decisions for the user
1. **Length: about 45 minutes, against §3's aim of 25-30** (a guess at §6's rates; Part 1 about 18, Part 2 about 27).
   The critics' fixes added steps (version 3 adds the range and the median's group, 1.5 minutes), and real parts are now
   counted at 0.5 a mark (decision 2 below). Choose one:
   - (a) keep one lesson and run it in two sittings, split at `half` (no change to the series plan);
   - (b) split it into two lessons at `half`, making the Statistics series 7 lessons: "Types of data and the averages
     of a list" (Teach A and B, about 22.5 with its own `before`, exam and `close`) and "Averages from tables, and working
     back" (Teach C, D and E, about 30 with its own `intro`, checks and hook). The first would need its own ending: no
     unwalked Higher Level part fits. 2025 OL Q6(b) (scheme now read) tests its mean, median, mode and range, but also
     needs E1's mean-to-total move; 2022 OL Q3(a)(iii) is 5 marks;
   - (c) move `A5` to Statistics 6 (saves 0.5) or Teach E to another lesson (saves 7). Teach E is part of
     `stat-averages`, so moving it splits a skill across lessons, which `check_lesson_series.cjs` may reject;
   - (d) time one play-through first. The per-mark count probably runs high on the half-done real parts (C2, E1);
   - (e) **new (syllabus critic):** move `stat-data-types` (A1-A5) to Statistics 2, "Collecting data", which has only 1
     HL and 2 OL tagged parts (`check_lesson_series.cjs`, run 2026-12-14), and keep B5 as one line ("for labels, like
     county, only the mode works"). That saves about 3.5 minutes (Teach A's 3 and B5's 0.5; a guess), to about 41.5, and
     lets the hook lead straight into B1's mean. `stat-data-types` is used only by `stat-choose-display` (Statistics 3,
     `skills.json`), so "taught first" still holds. `round-1` question 1 and `round-2` question 5 would become average
     questions, and A3's tie-back to the hook would go. Against it: `stat-data-types` is labelled 1.4 in `skills.json`
     (the four types are in the 1.4 Foundation level table; the OL/HL 1.4 table has types of bivariate data), and
     `series.md` line 46 orders the series by the syllabus ("1.4 and 1.5 before 1.6"); this option teaches a 1.4 skill
     after 1.6's averages.
   All of (b), (c) and (e) change the series plan, which isn't changed without you.
2. **How to count a real past part used as a teaching step.** Default (new in version 2, at both critics' request):
   0.5 a mark, like the exam, so B6 is 2.5 minutes, C2 and E1 5 each. Probability 1 kept its typed real parts at 1
   minute. Which rule should maths use? At 1 minute, this lesson would be about 35.5 minutes.
3. **The ending tests averages only.** 2022 HL Q8(c) (default) is the one clean, unwalked Higher Level part. Teach A
   (data types) and Teach D (grouped mean) are checked only by their steps and rounds. Or end on 2025 HL Q4(c), 10
   marks, the grouped mean with an unknown frequency: it covers D and B, but it is already walked in
   `stat-grouped-mean.more.js` and `L20.json`, and needs a fraction equation not taught here. If it were chosen, the
   citations of 2025 HL Q4(c) before the exam (`before` tap 3, the D1 and D2 source lines) would have to go (§12). For
   Ordinary Level, see decision 4.
4. **A hard Higher Level ending for a basics lesson.** The skills are Junior Cycle and Ordinary Level, and 31 of the 39
   tagged parts are Ordinary Level; the ending is a 10D reasoning part. Keep it (default, as §12 says, until the level
   question in §18 is settled), or give Ordinary Level students an OL ending (not built)? Both critics named one, and
   both schemes are now read (details in "Branches"):
   - **2025 OL Q6(b)**, 10D (0, 3, 5, 7, 10), four items: median 9; mode 6, 6; range 11; mean 10. Five numbers from all
     three averages and the range, so it tests most of Teach B and E on one 10-mark part. The syllabus critic recommends
     it if one OL ending is to serve everyone. E3 could then be `optional`: among the OL parts tagged `stat-averages`,
     none found needs two unknowns that share a total (a read of the bank's text for those parts, 2026-12-14). The
     nearest OL case is 2024 OL Q1(a)(iii) ("Work out the maximum possible value of X and the corresponding value of Y",
     with a range of 61, `ordinary-p2-q1-2.webp`, read): two unknowns tied by a fixed difference, with X greatest under
     a limit, as in E3's reasoning. Whether that counts as E3's skill is your judgement.
   - **2026 OL Q5(a)(ii),(iii)**, 10D (0, 3, 5, 8, 10): the median of 7 guesses, then what must be true of an eighth
     guess that makes the median 16. The latest paper, and close to E2's even-count tap (it asks where an added value must fall, not for a middle value). The teacher critic
     names it the leading candidate. If chosen, swap `round-2` question 3 for the even-count case in decision 5.
   Neither is walked anywhere. Which, if either?
5. **How much guided practice before the exam.** Version 1 had no step on two unknowns, so the exam's "greatest S"
   was untaught. Version 2 added E3 (two unknowns sharing a total, with the lower limit given outright). **Version 3 has
   the student write E3's equation** (14 + 18 + 25 + a + b = 100), because the exam's scheme pays Mid Partial for
   "Correct equation in S and M" and no step practised it; E3 is now closer to the exam. The exam still asks the student
   to find the lower limit from the median and join it to E3's move. Keep E3 as it is (default), go back to version 2's
   E3, or drop it? Separately, the syllabus critic asked to swap `round-2` question 3 (a mean back to a total, E1's
   move) for an even-count median case: "The numbers 3, 5, 9, 12 and 15 have a median of 9. One more number, x, is
   added, and the median of the six numbers is 10. Find x. Give a whole number." (model x = 11, checked: (9 + 11) ÷ 2 =
   10, and no other x works; traps: 10 sets x equal to the median; 20 stops at 9 + x = 20). Not done by default: it
   would remove the only solo mean-to-total question before an exam that needs it. Version 3 adds an even-count worked
   tap to E2 instead; under this default that tap is taught but never checked. Swap it if you choose 2026 OL Q5(a) in
   decision 4?
6. **Typed working on the exam.** The scheme puts "55 and 87 with insufficient supporting work" at 8 of 10. Default now:
   the equation (or S + M = 142) typed with 55 and 87 earns 10; bare 55 and 87 earn 8. Or require a typed reason that
   both scores are above 54 for 10 (version 1's default), or accept bare correct answers as 10, since the copybook can't
   be seen?
7. **Calculators.** Default: teach the written method (total ÷ how many), allow the calculator for the division, and have
   Bear ask for the two totals. Or teach the statistics mode for a mean? Models differ (key presses can't be given
   generally), and many schemes accept a correct answer without work, though not all (see "What this version settles").
8. **The Formulae and Tables booklet.** Checked (stage 2c): the booklet is in the repo,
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
9. **Ordinary Level parts in the teaching.** `B6` (2015 OL Q9(b)(iii)), `C2` (2023 OL Q4(b)) and `E1` (2024 OL Q1(b))
   are OL parts. §12 says Higher Level parts until the level question is settled, but no unwalked HL part does these
   steps on their own. Keep them (default), or replace them with invented questions in the same style (which would
   also shorten the lesson by about 9 minutes under decision 2)?
10. **Univariate and bivariate (`A5`).** Optional here by §8's rule (default), core here, or moved to Statistics 6 where
    scatter plots need it? As an optional step, a student short on time never meets an idea Statistics 6 relies on.
    Moving it changes the series plan.
11. **Height as discrete.** The 2015 OL Q9(a) scheme accepts numerical discrete for height with a correct explanation.
    (Version 2 also named age, from a 2025 HL Q4(c) line that turned out to be about grouped intervals, not data types.)
    Default: teach the pack's test (separate values or any value in a range), ask no question about height itself, and
    accept a sound discrete answer only for height, where a scheme allows it. Leaf length (A3) and a baby's mass
    (`round-1`) are taught as continuous, since no scheme says otherwise. Or add one line saying the reason is what earns
    the marks?
12. **Range.** **New default: taught here**, in `B4b` (a 0.5-minute choice with `stat1-V14`) and `round-1` question 5.
    Version 2 left it to Statistics 4, but none of Statistics 4's skills outputs range, so it was taught nowhere. The
    range is on 10 OL/HL past parts, on 7 OL papers and 3 HL ("What this version settles"); six are tagged
    `stat-averages` (2024 OL Q1(a)(iii), 2025 OL Q6(b), 2026 OL Q5(a)(i), 2024 HL Q1(a), and 2020 HL Q8(e) and 2026 HL
    Q1(a) as a second skill). (Version 3 also cited syllabus 1.6's "variability – range"; that line is in the
    Foundation level table, so it is dropped as evidence.) After sign-off, add "range" to `stat-averages`' output in
    `skills.json`; retag 2015 OL Q9(b)(ii), 2018 OL Q7(a) and 2019 OL Q7(a) (`stat-quartiles-iqr` alone now) as
    `stat-averages`; and add `stat-averages` to 2022 OL Q4(c) (`stat-sd` alone now), so the series check sees it (see
    "Content errors"). Or move it to Statistics 4 by adding range to `stat-quartiles-iqr`'s output and retagging the four range
    parts whose main skill is `stat-averages` (2024 OL Q1(a)(iii), 2025 OL Q6(b), 2026 OL Q5(a)(i), 2024 HL Q1(a); 2020
    HL Q8(e) and 2026 HL Q1(a) already have `stat-quartiles-iqr` as main) and 2022 OL Q4(c) instead. Agree?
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
17. **How a maths note gives the marks** (new; `01-candidates.md`, "How a Maths lesson differs" and "Brief problems
    found"). LESSONS.md §10 says to list the scheme's mark points word for word and the test checks that they add up to
    N. Maths schemes mark on levels with * penalties, so this outline already writes notes another way, without asking:
    the exam note says "award only 0, 3, 5, 8 or 10" and gives the scheme's Low, Mid and High Partial lines (10D, the
    one note in the lesson on a D scale); the C2, E1 and B6 notes give the scheme's partial-credit lines for their C or B scales, which have no Mid Partial
    level: C2 Low and High Partial (10C (0, 4, 6, 10)), E1 High Partial only (10C (0, 4, 5, 10); its Low Partial
    "Correct relevant formula" is not quoted), B6 one "Partial credit" line (5B (0, 3, 5)) (read on
    `2023/ordinary-p2-q4-ms-2.webp`, `2024/ordinary-p2-q1-ms-1.webp` and `2015/ordinary-p2-q9-ms-4.webp`).
    Proposed rule for maths: a note gives the scale (e.g. "10D (0, 3, 5, 8, 10)"), quotes the partial-credit lines its
    scale has word for word (Low, Mid and High for a D scale; Low and High for a C scale; one line for a B scale), tells Bear to award only those scores, and says how a * (−1) applies; §10's additive rule and
    the test's "marks add up to N" are replaced for maths. Agree? (The test would need a maths case; it was not run.)
18. **Whole-number groups for measured data (new, stage 2d).** 2025 HL Q4(c)'s scheme says "No penalty if data is
    assumed to be integer-valued, i.e., intervals treated as 24 − 29, 30 − 35", for ages, even though the paper prints
    "at least 24, and less than 30" (both read). Stage 2d took the matching accept line out of `round-2` question 2,
    because fish lengths are measured (A3 teaches length as continuous) and the question prints "at least 20 and less
    than 30". D2's note still accepts 59 for the students' masses (groups read as 40-49, mid-values 44.5 …), since D2's
    prompt prints no boundary meaning. But masses are measured too, and D1 has just taught "10-20 means at least 10
    and less than 20". Default: keep D2's accept line, as a half-done teaching step where leniency costs little. Or
    treat 59 as a wrong-groups slip in D2 too ("If 59, they read the groups as 40-49: these groups mean at least 40
    and less than 50, so 45"), so measured data is never read as whole numbers anywhere in the lesson?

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

## Critique log (stage 2b: teacher)
Two critics read version 2 on 2026-12-14: a Leaving Cert maths teacher (15 findings: 2 "must", 7 "should", 6 "minor")
and a syllabus reader (11 findings: 2 "must", 6 "should", 3 "minor"): 26 in all. Every factual claim was re-checked
against the repo before anything changed, and every scheme image named below was opened for this version. Where a
critic was right on the facts but the fix as written would break something else, the row says what was done instead.
Only the outline was edited: every source-file fix is in "Content errors", for after sign-off.

**Ids.** Version 2's ids stand. New: `B4b` (the range, after B4) and `D3` (the group that holds the median, after D2).
`B4b` rather than a renumber, so the stage 2 log above still reads true; renumber at build if preferred (§5).

**Recount** (by script, all guesses at §6's rates; nothing timed). Version 2: 43.5 minutes, teaching 31.5 (72%).
Version 3: B4b +0.5 (choice), D3 +1 (typed); `round-1` grows to 5 questions inside one 2-minute box; E2's extra tap and
E3's rewording add no step. **45 minutes, teaching 33 (73%)**; strict (B6 as practice) 30.5 (68%); strictest (B1, B2,
B4, B6 as practice) 27.5 (61%); without either fix 29 of 41 (71%); real parts at 1 minute 23.5 of 35.5 (66%). Part 1 18,
Part 2 27. Short on time 44.5, teaching 32.5 (73%). Every reading is over half. Scored choices 8; right answers in
positions 1, 2, 3: 3, 3, 2 (none over half, §9).

**Note lengths** (raw characters by script, before the wrapper and the "mark each one" line; §11's limit is 1,200 with
them, so each is to be counted again at build): D2 499, D3 347, E1 437, E2 321, E3 382, A4 362; `round-1` models and traps
about 608; `round-2` about 902 (824 in version 2, plus 78).

### Teacher
| # | Sev. | Step | Finding | What changed, or why not | Opened to check |
|---|---|---|---|---|---|
| T1 | must | C1, C2, C3, D2, `stat1-V9` f1 | f, x and "frequency" are never defined; C2's prompt says "the total of f × x" while the paper's rows say "Number of points", "Number of games" | Done as proposed. C1's first tap: "In a frequency table, x is the value (here, goals) and f is the frequency: how many times that value appears (here, matches)." V9 f1's rows are labelled "x: goals" and "f: matches (the frequency)". C2's prompt adds "Here x is the number of points and f is the number of games"; D2's adds "Here x is the mid-interval value and f is the number of students". | `exam-images/maths/2023/ordinary-p2-q4-2.webp` (row labels confirmed), `-ms-2.webp` (μ = Σfx/Σf); grep of the outline for a definition (none) |
| T2 | must | B6, `stat1-V8`, `before` tap 1 | "As many values below it as above it" is false with repeats; `before` words it a second way | The finding holds: by script, C4's table has 9 values below the median 1 and 6 above; `round-2` question 4 has 6 and 5. **The critic's sentence was not used**: "half the values are at or below the median and half are at or above it" also fails on C4 by count (14 at or below, 11 at or above, of 20). Used instead, a rule by place in the list that holds for any data: "The median is the middle of the ordered list: as many values come before it as after it", word for word in B6, V8's caption and `before` tap 1, and in carried decision 5. B2's worked line and V6 f1 say "3 before it, 3 after it". E2 now says the equal count below and above holds only for an odd number of values that are all different. V8 keeps 11 figures (version 2's N1 fix), labelled "5 before it (shorter)", "5 after it (taller)". B6's worked sentence (15 scored 62 or less, 15 scored 62 or more) and the scheme's 250/250 model are true by position. | `2024/ordinary-p2-q1-ms-1.webp` ("Half the students scored more than 74 and half scored less", distinct scores); `2015/ordinary-p2-q9-ms-1.webp` (250 or taller, 250 or shorter); counts by script |
| T3 | should | E3, E1 | No step makes the student write the equation the exam scheme pays Mid Partial for; E1's half-done hands over the High Partial line | Done. E3's worked case now writes "6 + 9 + p + q = 40, so p + q = 25" first; its half-done gives the mean, the three known values and the lower limit, and the prompt is "Write the equation for a + b, then give the greatest value a could be" (model 14 + 18 + 25 + a + b = 100, a + b = 43, a = 28, checked). E1 gains a tap saying Bear's first line alone is worth 5 of the 10 marks, and its note now reads "Bear's line is High Partial (5); 98 and t = 22 complete it to 10." Open decision 5 says E3 is now closer to the exam. **Changed in stage 2d (W1):** the prompt now names the equation: "Write an equation for the total of all five numbers, then use it to give the greatest value a could be", and the note accepts either line. | `2022/higher-p2-q8-ms-2.webp` (Mid Partial "Correct equation in S and M"); `2024/ordinary-p2-q1-ms-1.webp` ((b) 10C (0, 4, 5, 10), High Partial "Correct formula fully substituted", no line accepting a bare answer) |
| T4 | should | `before` tap 2, "What this version settles" | A bare right answer is not always safe: 2025 HL Q4(c) gives it 3 of 10 | Done, with a narrower wording than the critic's. The critic's "not on find-the-missing-value questions" is too broad: 2022 OL Q3(a)(iii) (a find-a-value part) and 2024 HL Q1(a) (find a, b, c, d) both give full credit without work. The bullet now says it varies by part, listing both kinds with sources; `before` tap 3 says "A right answer with no working doesn't always earn full marks: on 2025 Higher Level Q4(c) it earned 3 of 10. So always write the line." 2022 HL Q8(c) is not cited (§12). A new fix-rule line and misconception row. | `2025/higher-p2-q4-ms-2.webp` ("Correct answer with no supporting work" under Low Partial); `2022/ordinary-p2-q3-ms-1.webp`; `2024/higher-p2-q1-ms-1.webp` ("Full credit for correct answers without work"); `2015/ordinary-p2-q9-ms-4.webp`; `2021/ordinary-p2-q7-ms-2.webp`; `2023/ordinary-p2-q4-ms-2.webp` |
| T5 | should | E2 source, "Still in no source", decision 4, Branches | 2026 OL Q5(a)(ii),(iii) is what-a-median-forces reasoning, unwalked, missing from the OL candidates | Partly. The part is as described: 10D (0, 3, 5, 8, 10), Low Partial includes "correct box ticked or a value trialled", tagged `stat-averages` alone, 0 hits in packs, `lessons/out/` and `learn/out/`. It is named in open decision 4 and Branches, with the note that its question shares a page with (a)(i), and moved out of "Not opened". **But it is an even-count case** (8 guesses), so it sources E2's new even-count tap, not E2's odd-count rule: "the median of an odd count of different values has equal numbers each side" stays in "Still in no source". The critic's "leading candidate" is reported as theirs; the syllabus critic recommends 2025 OL Q6(b); decision 4 puts both to you. | `2026/ordinary-p2-q5-1.webp`, `-ms-1.webp`; `skill-tags.json`; grep for `2026-ordinary-p2-q5` |
| T6 | should | Decision 12, Content errors | Range is left to Statistics 4, whose skills don't output it; three range parts are split over two skills | Done (same as S2). `B4b` teaches the range (choice, 0.5 minutes, `stat1-V14`, model 23, checked), `round-1` question 5 asks it (model 34), `before` tap 2 recalls it. Decision 12's default is now "taught here". The `skills.json` output and the 2015 OL Q9(b)(ii) retag are logged in "Content errors" for after sign-off, not made now (§2: the series plan isn't changed without you). **Corrected in stage 2c:** the range is on 10 OL/HL parts, not three; four are not tagged `stat-averages` (2015 OL Q9(b)(ii), 2018 OL Q7(a), 2019 OL Q7(a), 2022 OL Q4(c)), and the retag now covers all four; the syllabus line is Foundation level only. | `series.json`; `skills.json` (Statistics 4 outputs); `skill-tags.json` (2015 OL Q9(b)(ii) is `stat-quartiles-iqr`; 2024 OL Q1(a)(iii), 2026 OL Q5(a)(i), 2025 OL Q6(b) are `stat-averages`); `2026/ordinary-p2-q5-ms-1.webp`; syllabus 1.6 (pdftotext); `maths-exam-info.js` lines 326, 330; `2026/higher-p2-q1-ms-1.webp` (the range * line) |
| T7 | should | A3, `stat1-V4` f1, "settles" | Shoe size breaks "counted or measured": it isn't counted | Done, by the critic's first option. The test is now the pack's ("separate values you could list" against "any value in a range"), with counted or measured as the usual sign, in A3's say and title ("Separate values or any value"), V4 f1's labels, A4's note and the misconception rows. Shoe size stays as the trap, now consistent with the rule. | `maths-skills/stat-data-types.js` ("Shoe size: only 40, 40.5, 41, and so on. Separate values"; "discrete if it takes separate values you could list"); `.more.js` |
| T8 | should | Misconception row, decision 11, Content errors, "settles" | The 2025 HL Q4(c) "integer-valued" line is about grouped intervals, not data types | Done. Its full line is quoted where it's discussed, and it is dropped as data-type evidence in all four places; decision 11 is narrowed to height; age is withdrawn from the content error. It is now used where it applies: D2's note accepts 59 (groups read as 40-49, mid-values 44.5…) and `round-2` question 2's accepts 39, both checked by script. The notes say "a scheme allows it" without citing the paper, since 2025 HL Q4(c) is decision 3's alternative ending. **Changed in stage 2d:** `round-2` question 2 no longer accepts 39 (fish lengths are measured, and the question prints the groups' meaning); D2 still accepts 59. | `2025/higher-p2-q4-ms-2.webp` (the full line) |
| T9 | should | Open decisions | The outline set a new marking-note rule for maths without asking | Done: open decision 17 puts it to you in the critic's terms. | `01-candidates.md` lines 335-386; LESSONS.md §10 |
| T10 | minor | `exam` | The box question doesn't start with its part label | Done: it starts "(c)". | LESSONS.md §12 |
| T11 | minor | A4 | The worked answer paraphrases the scheme | Done: "Numerical continuous. Height is a number and can take an infinity of values between any two consecutive whole numbers (it is measured)." V4 f2's line is shortened to fit a picture. | `2015/ordinary-p2-q9-ms-1.webp` |
| T12 | minor | `before` tap 1 | "Ordering earns marks of its own" overclaims: ordering was the asked part (i) | Done with the critic's wording: "Ordering is one of the three things marked when a median is asked for (2024 Ordinary Level Q1(a))." | `2024/ordinary-p2-q1-1.webp` ("(i) Write the scores in order"); `-ms-1.webp` |
| T13 | minor | D1, facts section | The boundary note is on more than one paper | Done (with S9): cited on 2021 OL Q7(a), 2023 OL Q9(a) and 2025 HL Q4(c); none on 2015 OL Q9(b). | `2021/ordinary-p2-q7-a.webp`; `2023/ordinary-p2-q9-a.webp`; `2015/ordinary-p2-q9-b.webp` |
| T14 | minor | Content errors | Learn tip B76's range tip cites (a)(i),(ii) for a line under (a)(iii) | Done: added to "Content errors". | `pipeline/requirements/maths/learn/out/B76.json`; `2024/ordinary-p2-q1-ms-1.webp` |
| T15 | minor | Decision 8 | "Say nothing about the booklet" goes against the app's own advice | Partly, in version 3: decision 8's default was to add and check the booklet's page before build. **Corrected in stage 2c:** version 3 said the repo had no copy and asked you to download one; the booklet was in the repo all along (`pipeline/resources/physics/formulae-and-tables.pdf`), and p. 33 prints μ = Σfx/Σf "from frequency table". The download request is withdrawn, and decision 8's default is now the booklet lines themselves (C1, `stat1-V9` f1, `before` tap 4). | `find` for formulae or tables files (none for maths; the full booklet in the physics folder was missed); `maths-exam-info.js` lines 9, 117 |

### Syllabus
| # | Sev. | Step | Finding | What changed, or why not | Opened to check |
|---|---|---|---|---|---|
| S1 | must | D2 note, fix rule, misconception row, B77 | Group ends don't "lose the marks": at most High Partial | Holds. Checked further: on 2025 HL Q4(c), wrong mid-interval values with the other three steps right would be "3 steps correct", High Partial, 7 of 10, so "at best 7 of 10" holds at both levels. At Higher Level this is my reading of the 4-step scale, not a printed line. D2's note: "done all through, that drops the part to 7 of 10 at best"; the fix rule, the misconception row and the B77 content error say the same, citing both parts. `round-2` question 2's note names the end-value answers (34.5, 44.5). | `2021/ordinary-p2-q7-ms-2.webp` (10C (0, 3, 7, 10)); `2025/higher-p2-q4-ms-2.webp` (4 steps, 10D (0, 3, 5, 7, 10)); `learn/out/B77.json` |
| S2 | must | "settles", decision 12, Content errors | Range is taught nowhere under the default | Done, as T6. The critic's step id `B4b` is used. As a choice it is 0.5 minutes, as the critic and decision 12 said. **Corrected in stage 2c:** see T6 for the full list of range parts. | as T6, plus `2025/ordinary-p2-q6-ms-1.webp` (item 3 "Range of 11"), `2024/ordinary-p2-q1-2.webp` ((a)(iii) "different scores", range 61) |
| S3 | should | D2, `round-2` question 2 | The median of grouped data is tagged but never taught | Done, but as its own step, not folded into D2 (which would put the mean, the median's group and a five-part prompt in one exchange, against art. 8). New `D3`: worked on D2's journey times (running total 4, 14, 20; 10th and 11th in 10-20), half-done on D2's masses (running total 3, 11, 17, 20 given; model 50-60 kg; the trap 59.5 is the mean). It also teaches what 2023 OL Q9(a)(ii)'s scheme pays: asked for the group, give the group; asked to estimate the median, give a value in it (the group alone was High Partial, 4 of 5). **The modal class is left out**: no bank part asks it (0 hits for "modal"). `round-2` question 2 is unchanged: its fish table puts the 20th and 21st in different groups. 1 minute more (a guess). | `2023/ordinary-p2-q9-a.webp`, `-ms-1.webp`; `2021/ordinary-p2-q7-a.webp`, `-ms-1.webp`; `skill-tags.json`; grep of `L19.json`, `N26.json`, `B76.json` (2023 OL Q9 cited only as (a)(i), (iii) and (a)(iv)) |
| S4 | should | E2, `round-2` question 3 | Working back from an even-count median isn't taught | Partly. The facts hold: 2022 OL Q3(a)(iii) is 5C (0, 2, 3, 5) with Low Partial "Indicates average of two numbers" and High Partial "Works to 21" (answer 10); 2026 OL Q5(a)(iii) is an even count. **E2 gains a worked even-count tap** (2, 6, w, 15 with median 7, so w = 8; checked). **The `round-2` swap was not made by default**: it would remove the only solo mean-to-total question before an exam that needs it. The critic's question (x = 11) is checked and put to you in open decision 5, with one trap corrected: the critic's "If 21" is copied from the 2022 paper; here stopping at 9 + x = 20 gives 20. | `2022/ordinary-p2-q3-1.webp`, `-ms-1.webp`; `2026/ordinary-p2-q5-1.webp`, `-ms-1.webp`; script (only x = 11 gives a median of 10) |
| S5 | should | `exam`, decisions 3 and 4, Branches | The HL ending tests none of the tables or the mode; name 2025 OL Q6(b) as the OL ending | Partly. 2022 HL Q8(c) stays the default (§12). 2025 OL Q6(b) is named with its scale and four items in decision 4 and Branches, as the syllabus critic's recommendation, beside the teacher's 2026 OL Q5(a)(ii),(iii); the choice is yours. Checked: 6, 6, 9, 12, 17 has median 9, mode 6, range 11, mean 10; the part is walked nowhere (B83 cites only (a)(i)). E3 is not made optional, since the default ending needs it; decision 4 says it could be if one OL ending is chosen. 2022 OL Q3(a)(iii) is ruled out (5C, and needs (a)(i)-(ii)). 2020 OL Q8(a)(iii)'s scheme was not opened. | `2022/higher-p2-q8-3.webp` (from version 2), `-ms-2.webp`; `2025/ordinary-p2-q6-2.webp`, `-ms-1.webp`; `2022/ordinary-p2-q3-ms-1.webp`; grep of `learn/out` and `lessons/out` for 2025 OL Q6 |
| S6 | should | `before` tap 2, "settles" | A bare answer is safe at OL only, not on HL find-the-unknown parts | Done with T4, but not as "OL only": 2024 HL Q1(a), a find-the-unknown part, gives full credit without work, and 2024 OL Q1(b) has no such line. So the wording is "varies by part". | as T4 |
| S7 | should | C1, `stat1-V9` f1, `before`, decision 8 | Name μ and Σ once; use the booklet's formula | Partly. **Done:** C1 names "μ = Σfx ÷ Σf" once as the scheme's translation (μ the mean, Σ "the total of"), printed on V9 f1, never asked for or typed. This changes version 2's L11 resolution (Σ out of every tap), because the 2023 OL scheme's first line and its High Partial "Correct formula fully substituted" are written that way, and §7 allows a scheme's term named once; carried decision 8 now says so. **Not done in version 3:** the booklet label and the "copy the formula from the booklet" habit, because the booklet had not been checked (decision 8). **Done in stage 2c:** the booklet (in the repo, p. 33) prints μ = Σfx/Σf "from frequency table", so C1, `stat1-V9` f1 and `before` tap 4 now carry the lines, as decision 8's default. **Corrected in stage 2d:** a new `before` tap 5 names both of the booklet's mean lines by their labels, and `stat1-V9` f1 prints the list line too (see K1, and W2 in the stage 2d log). | `2023/ordinary-p2-q4-ms-2.webp`; `2015/ordinary-p2-q9-ms-1.webp` (μ = Σfx/Σf), `-ms-4.webp` ("Finishes Σfx/Σf"); grep for the booklet |
| S8 | should | Decision 1, Teach A | Offer moving `stat-data-types` to Statistics 2 | Done as option (e) in decision 1, with its cost: about 3.5 minutes saved (Teach A 3, B5 0.5; a guess), and the note that it puts a skill `skills.json` labels 1.4 after 1.6, against `series.md` line 46 (the four types are in the 1.4 Foundation level table; the OL/HL 1.4 table has types of bivariate data; wording corrected in stage 2d, W4). Checked: Statistics 2 has HL 1 / OL 2 tagged parts; `stat-data-types` is used only by `stat-choose-display` (Statistics 3). A series change, so yours. | `series.json`; `series.md` line 46; `skills.json` (usedBy); `node scripts/check_lesson_series.cjs maths` |
| S9 | minor | D1, facts section | The boundary note is printed on OL papers too | Done with T13. | `2021/ordinary-p2-q7-a.webp`; `2023/ordinary-p2-q9-a.webp`; `2015/ordinary-p2-q9-b.webp` |
| S10 | minor | D2 | Some tables give percentages; the total of f is then 100 | Done: one clause in D2's say. A note condition wouldn't help, since no table in the lesson uses percentages. **Changed in stage 2d (W11):** the clause loaded D2's say with a rule no step uses, so it is now a note condition after all, for a student who asks. | `2021/ordinary-p2-q7-ms-2.webp` (Low Partial "Division by 100") |
| S11 | minor | Facts section, Content errors | Two `maths-content.js` lines are off the LC course | Done: both added to "Content errors", flagged for Statistics 3 and 4. **Corrected in stage 2c:** both syllabus lines quoted are from the 1.6 Foundation level table; the histogram error is withdrawn (with equal intervals, area is still proportional to frequency), and the n − 1 line is reworded as needing context, since booklet p. 34 prints s with n − 1 under "Sampling". | `maths-content.js` lines 519-540; syllabus 1.6 (pdftotext: "use a calculator to calculate standard deviation", "histograms (equal intervals)") |

**Not checked in this round:** 2020 OL Q8(a)(iii)'s scheme; the Higher
Level "7 of 10 at best" for group ends, which is a reading of 2025 HL Q4(c)'s step scale, not a printed line; tap counts other than `before`'s; and
`tests/lessons.test.cjs` (no build). The novice student has not walked version 3; §2 asks for that after fixes.

## Critique log (stage 2c: skeptic)
A skeptic re-checked version 3 against the repo on 2026-12-14 and listed 6 errors. Each was re-checked here against the
files it names before anything changed, and all 6 hold. Three more of the same kind turned up while checking (rows X1-X3).
Only this outline was edited; `-v1.md` and `-v2.md` are untouched, and every source-file fix stays in "Content errors"
for after sign-off.

**Recount** (all guesses at §6's rates; nothing timed). No step, tap or box was added or removed: C1's booklet sentence
joins its existing μ tap, and `before` tap 4 grows inside the same `next` step. **Still 45 minutes, teaching 33 (73%),
testing 10.5**; every other reading in "Length" is unchanged.

| # | Error found | What I found | What changed | Opened to check |
|---|---|---|---|---|
| K1 | The booklet: "the repo has no copy", so nobody can check whether it prints the frequency-table mean (facts, decision 8, T15, S7, "Not checked") | Holds. `pipeline/resources/physics/formulae-and-tables.pdf` is the full SEC bilingual booklet. Printed p. 33 (PDF page 35), "Statistics and probability", prints "μ = Σx/n, from list of n numbers" and "μ = Σfx/Σf, from frequency table", then σ for both; p. 34 (PDF page 36) prints s with n − 1 under "Sampling". pdftotext returns only the page buttons' text ("Clár Staitisticí / Statistics Contents") for these pages, so they were read as page images. The physics file's "PDF page = printed + 3" does not hold here: it is + 2. | Decision 8 is rewritten: checked, and **the booklet lines are the new default**, which you can still decline: C1's μ tap gains "Your Formulae and Tables booklet prints this formula on page 33, as the mean from a frequency table." (33 words); `stat1-V9` f1 labels the line "Formulae and Tables, page 33"; `before` tap 4 gains "Copy the mean formula from page 33 of the Formulae and Tables booklet as your first line." (version 3's drafted habit with the page added; 48 words). A first wording naming both formulas came to 61 words, over §7's 60, and named μ = Σx/n, which no tap shows, so it was dropped. The booklet is now cited by page in "How things are cited", carried decisions 8 and 12, the KaTeX bullet, the facts section and the read list. T15's download request is withdrawn; T15 and S7 carry "corrected in stage 2c" notes; the booklet is gone from "Not checked". New in decision 8: the June 2027 booklet's page numbers are not checked. **Corrected in stage 2d (W2):** the drafted habit said "the mean formula" with no data type, while the lesson named only Σfx/Σf and the exam part after `before` is a list mean. The habit is now its own `before` tap 5, naming both lines by the booklet's labels and the data each fits (35 words by script; joined to tap 4 it came to 66, over §7's 60); `stat1-V9` f1 prints the list line smaller; decision 8 offers the table-only and no-habit versions. Dropping μ = Σx/n because "no tap shows" it is superseded: the picture now shows it, and no tap says it aloud. | `formulae-and-tables.pdf` PDF pages 34-36 (`pdftotext`, then `pdftoppm` page images); `formulae-and-tables-physics.md`; `maths-exam-info.js` lines 9, 117 |
| K2 | Range parts: "three", plus 2015 OL Q9(b)(ii) to retag (settles, decision 12, Content errors, Optional steps) | Holds, and the skeptic's list was short by one. A text search for "range" in every maths22 part of `maths-exam-questions.js`, each hit then opened, finds 10 range parts. Asked for directly: 2015 OL Q9(b)(ii), 2018 OL Q7(a)(i), 2019 OL Q7(a), **2022 OL Q4(c)** ("Find the range and the standard deviation", tagged `stat-sd` alone, not in the skeptic's list), 2026 OL Q5(a)(i) and 2026 HL Q1(a) (Step 2, "Finds range"). A given range used: 2024 OL Q1(a)(iii), 2025 OL Q6(b), 2024 HL Q1(a)(ii) ("Range = 49") and 2020 HL Q8(e) ("The range of the list is 21"). That is 7 OL papers and 3 HL. Six carry `stat-averages`, two of them only as a second skill (2020 HL Q8(e), 2026 HL Q1(a)). Four do not: three are `stat-quartiles-iqr` alone and one is `stat-sd` alone. False hits dropped, among others: 2018 OL Q7(d)(ii) (a range of values around a mean), 2024 OL Q7(a)(iii) (the word only in the bank's solution), 2015 OL Q9(a) ("any value in a range"), 2021 OL Q5(a) (the empirical rule), 2026 HL Q1(c) ("the range 70 to 79"), the IQR-only parts, and trigonometry parts. | The settles bullet lists all 10 and says they came from a search, so the list is not proven complete. B4b's source line, Content errors ("Range has no owner") and decision 12 give the real counts, and the after-sign-off retag now covers all four parts without `stat-averages`, with the note that the series check's tagged counts for Statistics 1 and 4 will change. "Three OL papers" under Optional steps is now "10 past parts, on 7 OL papers and 3 HL". The changelog bullet, T6 and S2 carry "corrected in stage 2c" notes. | `skill-tags.json`; bank text of every maths22 part; `exam-images/maths/2018/ordinary-p2-q7-1.webp`, `2019/ordinary-p2-q7-1.webp`, `2020/higher-p2-q8-e.webp`, `2022/ordinary-p2-q4-2.webp`, `2024/higher-p2-q1-ms-1.webp`, `2026/higher-p2-q1-ms-1.webp` |
| K3 | Syllabus 1.6's "central tendency: mean, median, mode" / "variability – range" and "histograms (equal intervals)" quoted as OL/HL content | Holds. In `relevant-resources/syllabi/maths.pdf` (byte-for-byte the same as `pipeline/resources/maths/spec-syllabus.pdf`, `cmp`), both lines are in the table headed "Strand 1: Statistics and Probability – Foundation level". The OL/HL 1.6 table names standard deviation, quartiles and the IQR, not the range. The syllabus says "The Foundation level learning outcomes are distinct from the Ordinary level and Higher level outcomes and are listed separately." | "How things are cited" now says how Foundation lines are cited and that they are not OL/HL evidence. The range argument now rests on the tagged OL/HL parts (K2) in the settles bullet, B4b's source line, decision 12 and Content errors. The facts section, which already said "Foundation-level", gains one line saying so. The histogram content error is withdrawn: with equal intervals, area is still proportional to frequency. | `pdftotext -layout` of the syllabus, Strand 1 Foundation and OL/HL tables and the "Structure" page |
| K4 | "For a sample: use (n−1) in the denominator" is off the course | Holds. Booklet p. 34 prints s = √(Σ(x − x̄)²/(n − 1)) as "estimate of population standard deviation from sample", under "Sampling". | The content error is reworded: "One line in `maths-content.js` maths22 needs context". The booklet has σ with n for a list (p. 33) and s with n − 1 only for estimating a population SD from a sample (p. 34), so the note should say which is which. It no longer claims where the course uses s. The facts section and S11 are corrected to match. | booklet PDF page 36 (image); `maths-content.js` lines 519-540 |
| K5 | Decision 17: "the C2, E1 and B6 notes give Low, Mid and High Partial lines" | Holds. C2's 10C (0, 4, 6, 10) has Low and High Partial only; E1's 10C (0, 4, 5, 10) has Low and High, and its note quotes only High; B6's 5B (0, 3, 5) has one "Partial credit" line. No C or B scale has a Mid Partial level. | Decision 17 now says the C2, E1 and B6 notes give the partial-credit lines of their C or B scales, and that the exam note (10D) is the one with Low, Mid and High. The proposed rule says a note quotes whichever partial-credit lines its scale has. | `2023/ordinary-p2-q4-ms-2.webp`, `2024/ordinary-p2-q1-ms-1.webp`, `2015/ordinary-p2-q9-ms-4.webp` |
| K6 | Decision 4: "E3 could then be optional, since no OL part needs two unknowns" | Holds as stated. 2024 OL Q1(a)(iii) asks for "the maximum possible value of X and the corresponding value of Y" with a range of 61: two unknowns tied by a fixed difference, with X greatest under a limit. In the bank's full worked solutions for the 27 OL parts tagged `stat-averages` (scanned by script for unknowns and for any "a + b = N" line, then the hits read), none has two unknowns that share a total; 2025 OL Q6(b) names a, b, c, d and x, but the median, mode and range fix all but d before the mean is used. | Narrowed to "among the OL parts tagged `stat-averages`, none found needs two unknowns that share a total", with 2024 OL Q1(a)(iii) named as the nearest OL case and left to your judgement. | `2024/ordinary-p2-q1-2.webp`; bank text for every part tagged `stat-averages` |
| X1 | (found while checking K3) A1's source line quotes syllabus 1.4 "categorical: nominal or ordinal; numerical: discrete or continuous" with no qualifier | It is in the 1.4 Foundation level table. On types of data, the OL/HL 1.4 table lists only "work with different types of bivariate data" (its other two outcomes are "discuss populations and samples" and "decide to what extent conclusions can be generalised"; wording corrected in stage 2d, W3). | A1's source line says "Foundation level table" and names 2015 OL Q9(a) as the OL/HL evidence. | syllabus, pdftotext |
| X2 | (found while checking K2) The rule-out of 2024 HL Q1(a) said it needs "a stem-and-leaf plot and the range (Statistics 3 and 4)" | That contradicts B4b, which now teaches the range in this lesson. | Reworded: a stem-and-leaf plot (Statistics 3), as well as the range taught here in B4b. The part is still ruled out by its 15D scale. | `2024/higher-p2-q1-ms-1.webp` |
| X3 | (found while checking K1) Page offset | `formulae-and-tables-physics.md` gives "PDF page = printed + 3 up to p. 77". For the statistics pages it is + 2 (printed 33 is PDF page 35). | This outline cites printed pages and gives the PDF pages it read. The physics file is not changed (not this lesson's file); logged here for whoever cites it next. | `formulae-and-tables.pdf` PDF pages 35-36 |

**Not checked in stage 2c:** whether the booklet handed out in June 2027 keeps the same page numbers (decision 8);
whether a range part exists that the bank's text doesn't call "range"; the schemes of 2018 OL Q7(a), 2019 OL Q7(a)
and 2022 OL Q4(c) (only their questions were opened).

## Critique log (stage 2d: novice walk of v3 and second skeptic)
A novice student walked version 3 (after stage 2c's fixes) and a second skeptic re-checked it on 2026-12-14: 4
"must" items, then 5 "should" and 3 "minor" from the novice. I re-checked every factual claim against the repo before
changing anything. All four must items hold and are fixed. Of the eight others, four are applied (W5, W7, W8, W11), two in part (W9,
W12) and two not (W6, W10), each with a reason. Ids W1-W12 are this log's own, kept apart from step ids. Only this outline was edited.

**Recount** (all guesses at §6's rates; nothing timed). No step, tap or box was added or removed, and no task changed
kind: the booklet habit moves out of `before` tap 4 into a tap 5 of the same `next` step (a tap, not a step), the E3, A4 and `round-2` edits change wording only, and the
places clauses in B6 and C4, E2's (n − 1) ÷ 2 clause and the D2 move change words, not steps. **Still 45 minutes,
teaching 33 (73%), testing 10.5**; every other reading in "Length" is unchanged. Choice positions unchanged (3, 3, 2).
Note lengths grow (raw characters by script, before the wrapper): E3 about 556 (+174), A4 about 426 (+64), D2 about
569 (+70, by `node`), and `round-2` about 1,003 (+101). **`round-2` is now the note nearest §11's 1,200 with the wrapper and the
"mark each one" line: count it first at build.**

### Must
| # | Step | Finding | What I found | What changed | Opened to check |
|---|---|---|---|---|---|
| W1 | E3 half-done prompt | "Write the equation for a + b" doesn't say which equation; the model has two lines; the cover test fails | Holds: the worked example writes both "6 + 9 + p + q = 40" and "p + q = 25", and the prompt names neither | Prompt now: "Write an equation for the total of all five numbers, then use it to give the greatest value a could be." The note accepts either 14 + 18 + 25 + a + b = 100 or a + b = 43, and a line with no a and b (like 5 × 20 = 100) is partly right, with Bear asking for the equation with a and b. The 2022 HL Q8(c) scheme's Mid Partial is "Correct equation in S and M", so an equation without the unknowns is not the line it pays for. | `exam-images/maths/2022/higher-p2-q8-ms-2.webp` |
| W2 | `before` tap 4, decision 8, carried decisions 8 and 12, KaTeX bullet, K1, S7 | "Copy the mean formula from page 33" names no data type; the lesson shows only Σfx/Σf; the exam part after `before` is a list mean whose scheme pays for the total and the equation | Holds. Booklet PDF page 35 (printed 33), read again as an image: "μ = Σx/n, from list of n numbers" and "μ = Σfx/Σf, from frequency table". 2022 HL Q8(c)'s model opens "Mean = (534 + S + M)/13 = 52"; Low Partial is "finds total of the scores", Mid "Correct equation in S and M", and no line names a formula. One thing the critic didn't have: **2024 OL Q1(b), a list mean, gives Low Partial for "Correct relevant formula"**, so a formula line does earn something on at least one list part. Naming both formulas is therefore a live option, not only dropping the habit. | **Default now: both lines, named by the booklet's labels, in their own tap.** `before` gains tap 5: "Copy the mean formula from page 33 of your Formulae and Tables booklet as your first line: the one labelled 'from list of n numbers' for a list, or 'from frequency table' for a table." (35 words by script). Joined to tap 4 it came to 66 words, over §7's 60, so tap 4 goes back to its 31 words and `before` stays one `next` step. `stat1-V9` f1 prints the list line, μ = Σx ÷ n, smaller, above the table line, so the list formula is shown once; no tap says it aloud. Decision 8 offers (i) this default, (ii) the table only (24 words; the picture drops the list line), and (iii) no habit (no tap 5; C1's sentence and the picture's table label stay). Carried decisions 8 and 12, the KaTeX bullet, the "Needs" word counts (56, 27, 55, 31, 35), K1 and S7 are updated to match. Tap 3, the list habit, is unchanged. | booklet PDF page 35 (`pdftoppm`); `2022/higher-p2-q8-ms-2.webp`; `2024/ordinary-p2-q1-ms-1.webp`; word counts by `node` |
| W3 | A1 source line, X1 | "the OL/HL 1.4 table says only 'work with different types of bivariate data'" | Holds: `pdftotext -layout` of `relevant-resources/syllabi/maths.pdf` shows three outcomes in the OL/HL 1.4 row, under the "Ordinary level and Higher level" heading: "discuss populations and samples", "decide to what extent conclusions can be generalised" and "work with different types of bivariate data" | A1: "on types of data, the OL/HL 1.4 table lists only 'work with different types of bivariate data'". X1 says the same and names the other two outcomes. A grep for "says only" and "1.4" finds no other place that calls the four types OL/HL 1.4 content. The Ids list's "`stat-data-types` (OL, syllabus 1.4 …)" stays, since it reports `skills.json`. | syllabus, pdftotext (lines 504-513 Foundation, 556-560 OL/HL) |
| W4 | Decision 1(e), S8 | "data types are syllabus 1.4" / "puts syllabus 1.4 after 1.6" | Holds: the four types are in the 1.4 Foundation level table only. The 1.4 label comes from `skills.json` (`stat-data-types` "syllabus": "1.4"), and `series.md` line 46 orders by it | Decision 1(e) and S8 now cite the label: "`stat-data-types` is labelled 1.4 in `skills.json` (the four types are in the 1.4 Foundation level table; the OL/HL 1.4 table has types of bivariate data)". The argument about series order stands, since the label is real. | `skills.json` line 5859; `series.md` line 46; syllabus, pdftotext |

### Novice's other findings
| # | Sev. | Step | Finding | Done? | What changed, or why not |
|---|---|---|---|---|---|
| W5 | should | `round-2` question 2 note | "If 2 is 39 … accept it" contradicts the question, which prints "20-30 means at least 20 and less than 30" | **Applied, for a different reason** | The novice's reason doesn't hold by itself. 2025 HL Q4(c), the source of the allowance, prints "at least 24, and less than 30" on the paper, and its scheme still says "No penalty if data is assumed to be integer-valued, i.e., intervals treated as 24 − 29" (both images read again). So a printed boundary did not cancel the allowance there. But that allowance is for data assumed to be whole numbers (ages), and fish lengths are measured, which A3 teaches as continuous. So the accept line goes. The note now says: "If 2 is 39, they read the groups as 20-29: the question says less than 30, so 25, 35, 45, 55." **Kept:** D2's "accept 59", since D2's prompt prints no boundary meaning (the novice's own second option). **Left for you, as open decision 18:** D2's masses are also measured, so the same reasoning would question D2's accept line too. The "settles" bullet, the version 3 changelog and T8 say `round-2` no longer accepts 39. |
| W6 | should | C1 | The densest step in the lesson: 0.5 minutes, no check, then a 10-mark half-done | **Not applied** | Both proposed fixes cost something the brief rules out or that would break the fade. A typed check inside C1 would put a solo check before C2's half-done (worked, then alone, then half-done, against art. 9's order) and add 0.5-1 minute. Moving the μ / Σ / booklet tap to after C2 would put a second idea into C3, the mode step (art. 8). C2's note already catches the two errors the novice predicts (22.33 for the 6 columns, 8.67 for averaging the points). C1 is already first on "Needs"' list of steps to count for §7's 6 taps and 60 words at build. If the build count passes 6 taps, splitting C1 is the first fix, and it would need your say on adding a step. |
| W7 | should | `round-2` question 5 | "Foundation, Ordinary or Higher" could fairly be called nominal; the model test fails | **Applied** | Now: "Classify a student's Higher Level grade in a subject (H1, H2, and so on to H8) …". Model: categorical ordinal, labels with a natural order, H1 above H2. Note: "If 5 says nominal: H1 to H8 go in an order. If 5 says numerical: the grades are labels, not amounts you add." Not a star rating (a number, the N3 problem), not a rating like A2's film, not the pack's coffee sizes (pack more). No pack or lesson uses H1-H8 (grep). It also recalls A1's "a number used as a name". |
| W8 | should | A4 half-done prompt | "Explain why it is numerical discrete" doesn't say what to include | **Applied** | Prompt: "… Explain why it is numerical discrete: say what kind of values the number of messages can take. One line." Note: "'It is counted' or 'you can't send part of a message' is right." The partly cases ("it's a number", "a whole number") stay. |
| W9 | should | E2 and the exam bridge | The equal-sides rule is stated only for 7 values; the even-count tap is never checked | **Applied in part** | E2's say now states the rule for n values: "(n − 1) ÷ 2 on each side, so of 7 values, 3 and 3". `stat1-V12` adds "(7 − 1) ÷ 2 = 3". **Not done:** changing the half-done to ask how many are needed on each side, which would make three asks in one prompt (§7 rule 3); and a check on the even-count tap, which would add a step. Whether to check the even count stays in open decision 5 (the `round-2` swap), as before. The exam's two-unknowns-above-54 step is the "joining" that "The exam" already says is left to the exam. |
| W10 | minor | D3 | "Estimate the median" (give a value) is said but never practised | **Not applied** | D3's say already shows both forms ("If it asks you to estimate the median, give one value inside that group, like 15"). A third ask in the half-done prompt (positions, group, value) breaks §7 rule 3. 2023 OL Q9(a)(ii)'s full credit for a value in the group is in D3's source line for the build. |
| W11 | minor | D2 say | "If a table gives percentages … the total of f is 100" is an unused extra rule | **Applied** | Moved out of D2's `say` into D2's note as a condition ("If they ask about a table of percentages: the total of f is then 100"). The source (2021 OL Q7(a)(iv) Low Partial "Division by 100") stays in D2's source line and the facts section. |
| W12 | minor | B6, C4, D3 | "As many values come before it as after it" is ambiguous as a count when values repeat | **Applied in part** | The rule sentence is unchanged, word for word, in B6, `stat1-V8` and `before`. B6's say adds after it: "Count places in the list: a repeated value takes a place each time it appears." C4's worked case adds: "It sits at the middle place: 5 places before it and 5 after, whatever the values." **D3 not changed:** it already names the positions (the 10th and 11th) and has no repeated values to count. |

**Not checked in stage 2d:** the note lengths with the wrapper (raw counts only; `round-2` at about 1,003 is the risk);
tap counts for C1, C4, E2 and E3 (still for the build); whether the June 2027 booklet keeps page 33; whether any other
list-mean scheme pays for a formula line (only 2024 OL Q1(b) was read for it). D2's "accept 59" for measured masses is
left to you as open decision 18.
