# Maths, Statistics 1, stage 2: outline (Types of data and averages), version 1

Lesson id `maths-statistics-1`, "Statistics 1: Types of data and averages", chapter maths22 Statistics, lesson 1 of 6 in
`drafts/lessons/maths/series.json` (`node scripts/check_lesson_series.cjs maths`, run 2026-12-14: "Statistics 1: Types of
data and averages [OL/JC] 3 skills, tagged parts HL 8 / OL 31; from outside strand: num-order-operations" and "ok: 21
lessons, 58 skills, each taught once, every need taught first").

Status: DRAFT for the user to agree. No critic has walked through it yet (stage 4). Outline level: Bear's exact taps come
in stage 3, but every question below is written out in full, to LESSONS.md §7 "Ask directly", with its model answer
written first.

**How things are cited.**
- Skills by their `skills.json` id. Skill packs as `maths-skills/<id>.js` ("pack") and `.more.js` ("pack more"); learn
  whiteboards as `pipeline/requirements/maths/learn/out/B75.json` (data types), `B76.json` (averages), `B77.json`
  (grouped mean) ("learn tip"). Learn tips quote scheme lines with the part they come from; every scheme line used
  below was re-read on its image, and one tip is wrong (see "Content errors").
- Past papers as "YYYY HL Qn(x)" or "YYYY OL Qn(x)", Paper 2 unless marked "P1". "(read)" means the image was opened
  for this version.
- Scales as the scheme writes them: "10C (0, 4, 6, 10)" means the part is marked in levels (none, low partial, high
  partial, full), not by adding mark points.
- The syllabus as `pipeline/resources/maths/spec-syllabus.pdf` ("syllabus 1.4", "syllabus 1.6").
- **Every minute in this file is a guess**, at LESSONS.md §6's rates (0.5 a `next` or `choice` step, 1 a `type` step, 2
  a `questions` box, 0.5 an exam mark, 4 for two fixes). Nothing has been timed. Cost figures are guesses too.
- Every sum and count in a model answer was checked by script (2026-12-14).

## Decisions carried over
1. **The series rule** (user, 2026-12-14; LESSONS.md §1, §3): a chapter is a numbered series, basic first, each lesson a
   few topics, then a chapter test. This is lesson 1 of Statistics: the most basic ideas, for a Leaving Cert student
   who may have forgotten Junior Cycle. Nothing is assumed beyond arithmetic, rounding and a one-step equation.
2. **The three skills, each with its own steps:** `stat-data-types` (Teach A), `stat-averages` (Teach B for a list,
   Teach C for a frequency table, Teach E for working back from a given average), `stat-grouped-mean` (Teach D). Each
   skill has core steps that are never optional.
3. Teaching is at least half (memory note feedback-teaching-first; user on osmosis v1: "just asking questions won't
   teach anyone anything"). Here about 18.5 of 30.5 minutes (61%), or 16.5 (54%) if the fix after the exam counts as
   testing. Guesses.
4. 3 Sonnet markings (2 rounds and the exam), as osmosis, the Biology lessons and Probability 1. 3 against 5 is still
   open (§18).
5. **One model of the mean all the way through: the total, shared out equally** (pack `stat-averages` "what": "the mean
   shares the total out equally"). Every mean in the lesson, from a list, a frequency table or grouped data, and
   working backwards, is "total ÷ how many". A frequency table is the same list written short: f copies of x, so the
   total is the sum of f × x and "how many" is the sum of f. **One model of the median: the ordered row, with the middle
   marked and the counts below and above it.** Never a second model of either.
6. The fade (art. 9), each on a different case: classifying (A3 choice, A4 worked then alone); the mean (B1 worked then
   alone); the median (B2 worked then half-done, B4 a real part alone); frequency-table mean (C1 worked then half-done,
   C2 a real part alone); grouped mean (D2 worked then half-done, `round-2` alone); working back from a mean (E1 worked
   then half-done on a real part, `round-2` alone); what a median forces (E2 worked then alone); then the exam, which
   joins the last two with two unknowns. No step uses the exam's case (§5, §17.2).
7. Higher Level for the exam (§12). Three Ordinary Level parts are used as teaching steps (B4, C2, E1), because no unused
   Higher Level part teaches these steps on their own (open decision 7).
8. **Plain-text maths only:** the lesson player has no KaTeX (`bear-chat.js`, 0 hits for "katex", checked). Fractions
   as "39 ÷ 6" or "134/19", products as "3 × 45", the sum sign spelled out ("the total of f × x", with "Σfx" only as
   a printed label in a picture). Every table is a drawn picture, never text in a tap.
9. Copybook first (memory note maths-skill-teaching): typed steps say "work it in your copybook, then type"; prompts ask
   for the key numbers (a total, a count) and the answer, never the whole working. Bear can't see the copybook or the
   calculator.
10. Steps marked `optional` are skipped when the student taps "I'm short on time" on `intro` (§8).
11. No coursework guard: no investigation outcome is in these skills.
12. Calculators: allowed, and needed once (C2, 134 ÷ 19). The lesson teaches the written method and does not teach the
    calculator's statistics mode (open decision 5). The Formulae and Tables booklet is not used: whether it prints the
    mean formula was not checked, as the repo has no maths copy of it (open decision 6).

## What this version settles, and why
- **Order A, B, C, D, E** follows `skills.json`: `stat-data-types` has no prerequisite; `stat-averages` needs only
  `num-order-operations` (outside the strand); `stat-grouped-mean` needs `stat-averages`. Data types come first because
  they decide which average makes sense (B3: the mode is the only average for nominal data). Within `stat-averages`, a
  list (B) comes before a frequency table (C), since a table is a list written short. Grouped data (D) needs C's method.
  Working backwards (E) comes last, right before the exam that needs it.
- **The half break comes after Teach B**: Part 1 is the kinds of data and the three averages of a plain list; Part 2 is
  the same averages from tables, grouped data and working backwards. That is the skills' own seam, not the clock's:
  Part 1 is about 14 minutes, Part 2 about 16.5.
- **The ending is 2022 HL Q8(c), 10 marks** (see "The exam"). It tests `stat-averages` only: a given mean and a given
  median with two unknown scores. **It cannot test data types or the grouped mean.** `stat-data-types` has one real past
  part, 2015 OL Q9(a), which is walked in the pack and in older lessons `N25.json` and `N35.json` (its other tagged part,
  2017 OL Q9(a)(i), is a subtraction: see "Content errors"). Every `stat-grouped-mean` part (2015 OL Q9(b)(i), 2021 OL
  Q7(a)(iv), 2025 HL Q4(c)) is walked in the pack and `L20.json`. Teach A and D are checked by their own steps and the
  rounds (open decision 1).
- **The mean of counted data need not be a whole number, and is not rounded unless asked.** The hook and B1 teach it;
  the 2023 OL Q4(b) scheme pays 7.05 points per game and takes a mark for wrong rounding ("Full Credit (-1): Incorrect
  rounding", read).
- **Counted or measured** is the one test for discrete against continuous (pack more: "Numerical continuous data is
  measured"; "sorted into groups, not counted or measured"). The 2015 OL Q9(a) scheme also gives full credit for "a tick
  and a correct explanation for Numerical Discrete" for height (read). The lesson doesn't teach that second answer, but
  every note accepts it with a sound reason (open decision 9).
- **Univariate and bivariate** are in `stat-data-types`'s `skills.json` output and syllabus 1.6 ("describe the sample
  (both univariate and bivariate data)"), but no pack text teaches them and no tagged past part asks them. They get one
  optional step, A5 (open decision 8).
- **Range is not taught here.** No `skills.json` skill names range as its output, though syllabus 1.6 (Foundation table) lists
  "variability – range", `maths-content.js` maths22 has "Range = max − min", and two range parts are tagged `stat-averages` (2024 OL Q1(a)(iii), 2026 OL Q5(a)(i)). Open decision 10.
- **Correct answers without work earn full marks** in these schemes (2023 OL Q4(b), 2024 HL Q1(a), read), but the
  fully substituted formula is what earns high partial credit when the arithmetic slips (2023 OL Q4(b), 2024 OL Q1(b),
  read). The habit taught: write "total ÷ how many" with every number in, then work it out.

## What changed from the last version
None: this is version 1.

## Length: the honest count
At §6's rates. All guesses.

| Part | Steps | Minutes | Kind |
|---|---|---|---|
| `intro` | 1 next | 0.5 | teaching |
| Opening check | `check-1` to `check-3`, 3 choices | 1.5 | check |
| Hook | `A0`, typed | 1 | teaching |
| **Teach A: types of data** | `A1`, `A2`, `A3` choices; `A4` typed; `A5` choice (optional) | 3 | teaching |
| **Teach B: mean, median and mode of a list** | `B3` choice; `B1`, `B2`, `B4` typed | 3.5 | teaching |
| `round-1` | 1 box, 4 questions | 2 | practice (marked) |
| Fix reserve, Part 1 | one fix | 2 | teaching |
| `half` | 1 next | 0.5 | |
| **Teach C: frequency tables** | `C3` choice; `C1`, `C2` typed | 2.5 | teaching |
| **Teach D: grouped data** | `D1` choice; `D2` typed | 1.5 | teaching |
| **Teach E: working backwards** | `E1`, `E2` typed | 2 | teaching |
| `round-2` | 1 box, 4 questions | 2 | practice (marked) |
| `before` | 1 next | 0.5 | teaching |
| `exam` | 2022 HL Q8(c), 10 marks | 5 | exam |
| Fix reserve, Part 2 | one fix, after the exam marking | 2 | teaching, or testing (see below) |
| `close` | typed | 1 | |
| **Total** | | **30.5** | **teaching 18.5, testing 10.5 (check 1.5, practice 4, exam 5), half and close 1.5** |

- **Two readings of §6** (as Probability 1's open decision 11): §6 lists "the fix reserve" under teaching and "the
  marking and its fixes" under testing, and the Part 2 fix is both.
  - Every fix counted as teaching: **18.5 of 30.5 (61%)**.
  - The fix after the exam counted as testing: **16.5 of 30.5 (54%)**, testing 12.5.
  - Without either fix, the share that is guaranteed: **14.5 of 26.5 (55%)**.
  Every reading is over half, but the strict one only just.
- Part 1 (to `half`) is 14 minutes; Part 2 is 16.5.
- **Short on time** (`A5` skipped): 30 minutes, teaching 18 (60%), or 16 (53%) on the strict reading.
- **Where the rates are probably wrong, and which way:** too low, not too high.
  - `C2` is a real 10-mark part with six products and a calculator division, done alone, counted as a typed step (1
    minute). At 0.5 a mark it would be 5. `B4` (5 marks) and `E1` (10 marks, half-done) are counted the same way. At the
    per-mark rate the lesson would be about 40 minutes (C2 +4, B4 +1.5, E1 +4).
  - `C1`, `C2`, `D2` and both rounds ask for copybook working with several multiplications. A minute more for each would
    make it about 35.
  - The exam's 5 minutes is the per-mark rate; it needs ordering 11 numbers, a total and two lines of reasoning, and may
    take longer.
  - Timing one play-through would settle it before anyone cuts a step (memory note feedback-label-estimates). §3's aim
    is 25-30 minutes; this is at the top of it before any of these corrections.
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
| `stat1-V1` | 2 | `A0` (f1), `B1` (f2) | The mean as a share-out. f1: five houses with 0, 1, 2, 2 and 3 child figures, the number under each, a `.t.q` "?" for "mean". f2: the same 8 figures move (motion) so each house holds the same amount; a level line, "8 children ÷ 5 families = 1.6 each", and "no family has 1.6 children". |
| `stat1-V2` | 1 | `A1` | Numbers or labels: variable cards sorted into two piles, "numerical: you can add or average it" (number of goals, height) and "categorical: a label" (eye colour, county). A jersey card "No. 9" sits in the categorical pile with "a number used as a name". Doesn't show the step's own question cards. |
| `stat1-V3` | 1 | `A2` | Two kinds of label: S, M, L on an arrow "has an order: ordinal"; red, blue, green in a loose heap "no order: nominal". |
| `stat1-V4` | 2 | `A3` (f1), `A4` (f2) | Counted or measured. f1: left, a row of goal dots 0, 1, 2, 3 with gaps between, "separate values: discrete"; right, a ruler zoomed from 164 to 165 cm with 164.3 and 164.37 marked, "any value in a range: continuous". Shoe sizes 40, 40.5, 41 drawn as separate dots, "discrete, even with half sizes". f2: the exam's tick-box layout, four rows (categorical nominal, categorical ordinal, numerical discrete, numerical continuous), a tick on numerical continuous for "height", and an explanation line "a number that is measured, any value between two whole numbers". |
| `stat1-V5` | 1 | `A5` (optional) | One value or two: a one-column table "height" for 4 students, "univariate"; a two-column table "height, arm span" for the same 4, each row bracketed as a pair, "bivariate". |
| `stat1-V6` | 2 | `B2` | The ordered row. f1: 7 value blocks out of order (9, 3, 7, 4, 8, 6, 5) slide into order (motion), the 4th ringed "median = 6", "3 below, 3 above", "position (7 + 1) ÷ 2 = 4th". f2: 8 blocks in order, 12, 15, 15, 18, 21, 22, 26, 30, the 4th and 5th bracketed, "halfway between these two", no value written. |
| `stat1-V7` | 1 | `B3` | The mode: a tally list of favourite subjects (Maths ||||, English ||||| ||, Art |||), the longest tally ringed "mode: the most common" (a tally, not a bar chart, which is Statistics 3). Beside it, "mean of subjects?" and "median of subjects?" struck through: "you can't add or order these labels". |
| `stat1-V8` | 1 | `B4` | What a median means: 11 figures in a line from shortest to tallest, the 6th marked by a line "median", "5 at or below, 5 at or above: half each side". Different numbers from the step's own question. |
| `stat1-V9` | 2 | `C1` (f1), `C3` (f2) | A frequency table is a short list. f1: goals 0, 1, 2, 3 across, matches 2, 3, 4, 1 below; under it the long list 0, 0, 1, 1, 1, 2, 2, 2, 2, 3 unfolding (motion), a third row "f × x: 0, 3, 8, 3", and "total of f = 10, total of f × x = 14, mean = 14 ÷ 10 = 1.4". The 0 column is ringed: "2 matches, still counted". f2: the same table with a running-total row 2, 5, 9, 10, the 5th and 6th values marked "1 and 2: median 1.5"; the tallest frequency ringed "mode = 2 goals (not 4)". |
| Exam picture | | `C2` | `lessons/img/stat1-2023-q4b.webp`, a copy of `exam-images/maths/2023/ordinary-p2-q4-2.webp` (980 × 245, read): part (b) only, its table and question, no answers printed. |
| `stat1-V10` | 2 | `D1` (f1), `D2` (f2) | Grouped data. f1: a number line with a band 10-20, five dots scattered inside it, "exact values unknown", then all five slide to 15 (motion), "pretend each sits at the middle: (10 + 20) ÷ 2 = 15". f2: the D2 worked table (journey times 0-10, 10-20, 20-30; 4, 10, 6 people) with a new row "mid-interval value: 5, 15, 25", then f × x, "320 ÷ 20 = 16 minutes (an estimate)". |
| `stat1-V11` | 1 | `E1` | Working back from a mean: four bars levelled at 15 (the mean line), "4 × 15 = 60 in total"; three known bars 10, 12, 20 stacked "= 42"; a dashed bar "? = 60 − 42 = 18". |
| `stat1-V12` | 1 | `E2` | What a median forces: E2's worked row on a number line, 8, 12, 20, 25, 31, 40, the median 20 marked, "2 below, 3 above"; a dashed "?" block with an arrow into the left side, "needs 3 each side". |
| Exam picture | | `exam` | `lessons/img/stat1-2022-q8c.webp`, **a new crop to be made**: rows about 300 to 576 of `exam-images/maths/2022/higher-p2-q8-3.webp` (982 × 576, whose top half prints part (b)). A test crop of exactly those rows, made in the scratchpad, holds (c) alone: its text, the 13-cell score table and the two blank answer lines, nothing of (b). |

A picture is on every teaching step that brings in a new idea: A0-A5, B1-B4, C1-C3, D1-D2, E1-E2. 12 drawn visuals and 2
exam pictures. `round-1`, `round-2`, `before` and `close` have none.

**Where KaTeX or a picture would be needed:**
- A stacked fraction would read better than "134 ÷ 19" or "(15 + 16 + 19 + t + 26) ÷ 5 = 19.6" in C2's note, E1 and the
  exam note. Plain text works if the brackets are kept.
- Σ in a tap is a symbol many students won't read aloud; taps say "the total of f × x" and the pictures carry "Σfx" as a
  label, so the student meets the scheme's notation (the 2023 OL Q4(b) scheme writes μ = Σfx/Σf).
- Every table (frequency, grouped, the exam's scores) is a picture or quoted as a list; a table in plain-text taps is
  unreadable on a phone.

## The steps
Ids follow §5. Choice steps have exactly 3 options; **(right)** marks the right one. Scored choices: A1, A2, A3, A5, B3,
C3, D1 (7). Right answers sit in position 1 twice (A3, D1), position 2 twice (A1, A5) and position 3 three times (A2,
B3, C3): none holds more than half (§9). Each step gives its model answer first, then the question.

**Which numbers each step uses**, so no question repeats another or its picture: hook and B1 worked, families 0, 1, 2,
2, 3; B1 question 3, 5, 6, 6, 9, 10; B2 worked 9, 3, 7, 4, 8, 6, 5, question 12 … 30; V8 11 heights; B4 500 girls;
`round-1` 2, 4, 4, 5, 10 and 11, 3, 8, 6, 14, 9 and 5, 8, 2, 8, 5, 8, 1; C1 worked goals in 10 matches, question pets in
20 houses; C2 Rohan's points; C3 absences 9, 5, 4, 2; D1 group 50-60; D2 worked journey times, question masses;
`round-2` goals in 25 matches, ages of 40 people, six numbers with mean 12, absences 6, 4, 3, 2; E1 worked four numbers
with mean 15, question 2024 OL Q1(b); E2 worked median 20, question median 50; exam 13 garage scores; `close` families
0, 1, 1, 2, 3, 4.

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
- **`check-3`** (`eq-linear`, a one-step equation; needed in E1 and the exam, not a listed prerequisite, as Probability
  1's remainders check). Model: 16. Question: "Solve 34 + t = 50. Pick one." 16 **(right)**; 84; 1.47.
  - 84 adds 34. To undo "+ 34", take 34 away: t = 50 − 34 = 16.
  - 1.47 divides 50 by 34. t is added to 34, so subtract: 16.
  - Closing: "You'll solve one like this near the end."
- Branches (**not built**; the player runs straight through): check-1 wrong, C1 adds a line on multiplying first;
  check-3 wrong, E1 adds a line.

**`A0` A family with 1.6 children?** (1 min, teaching, unscored typed, `stat1-V1` f1). The hook. Five families have 0,
1, 2, 2 and 3 children. Every family has a whole number of children. This lesson shows three ways to give the typical
value of data like this, and what kind of data it is.
- Model (taught in B1): a decimal: 0 + 1 + 2 + 2 + 3 = 8, and 8 ÷ 5 = 1.6.
- Prompt: "Five families have 0, 1, 2, 2 and 3 children. Will the mean (the average) number of children per family be a
  whole number or a decimal? Name one. A guess is fine."
- Note: "Hook, not marked. Model: a decimal, 1.6 (8 children ÷ 5 families), taught later. Read what they wrote, don't
  teach yet. Quote a reason back only if they gave one. 1-2 lines."
- Answered in B1 and again in `close`.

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
- Model: the place in a race. (No option is named in `say` or drawn in `stat1-V3`.)
- Question: "Which of these is categorical ordinal data? Pick one." A student's type of pet; the way a student gets to
  school: walk, bus or car; a runner's place in a race: first, second or third **(right)**.
- Replies: "Types of pet have no natural order, so that's nominal. First, second and third do have an order, so the
  place in a race is ordinal." "Walk, bus and car have no natural order: nominal. The place in a race is ordinal: first
  comes before second." Right: "Yes. First, second and third go in an order, so it's ordinal."

**`A3` Counted or measured** (0.5 min, teaching, choice, `stat1-V4` f1; pack "discrete if it takes separate values you
could list … continuous if any value in a range is possible"; pack more "Numerical continuous data is measured"; 2015 OL
Q9(a) scheme: height "can take an infinity of values between any two consecutive whole numbers", read). Numerical data
comes in two kinds too. **Discrete**: separate values you could list, usually counted (goals, pets). **Continuous**:
measured, so any value in a range is possible (height, time, mass). Trap, by name: discrete doesn't mean "whole numbers
only". Shoe sizes 40, 40.5, 41 are separate values, so shoe size is discrete (pack example).
- Model: the length of a leaf. (No option is named in `say` or drawn in `stat1-V4` f1; the dress-size option tests the
  shoe-size idea on a new case.)
- Question: "Which of these is numerical continuous data? Pick one." The length of a leaf, in cm **(right)**; the number
  of cars in a car park; a dress size, like 8, 10 or 12.
- Replies: "Cars are counted, so only separate values (40 or 41, never 40.6): discrete. A leaf's length is measured,
  and any value like 6.37 cm is possible, so that one is continuous." "Dress sizes are only 8, 10, 12 and so on:
  separate values, so discrete. A leaf's length is measured, so it's continuous." Right: "Yes. Length is measured, and
  any value in a range is possible."

**`A4` Tick, then explain** (1 min, teaching, worked then typed alone, `stat1-V4` f2; 2015 OL Q9(a), scale 5C (0, 3, 4,
5): Low Partial "Tick in Numerical Continuous with no explanation", High Partial "A tick and an incomplete explanation",
read; pack tip "a correct choice with no reason earns only part of the marks"). On the paper this comes as "Tick one box
… Explain your choice." The tick alone earns only low partial credit: the reason earns the rest. Worked, thinking aloud,
on height: "Numerical continuous: height is a number that is measured, and it can take any value between two whole
numbers, like 164.37 cm." (That is 2015 OL Q9(a)'s own answer, already walked in the pack; used here as the worked case,
never as a question.)
- Model: numerical discrete: the number of messages is counted, so it can only be a whole number like 12 or 13, never
  12.5.
- Prompt: "A survey records the number of text messages each student sent yesterday. Classify this data as categorical
  nominal, categorical ordinal, numerical discrete or numerical continuous, and explain your choice in one line."
- Note: "Model: numerical discrete: messages are counted, so only separate values (12, 13), never 12.5. If the type is
  right with no reason, it's partly: a tick with no explanation earns only low partial credit on the papers. If
  'continuous because it's a number', confront it: counted, not measured. 1 line."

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

**`B2` The median** (1 min, teaching, worked then half-done typed, `stat1-V6` f1 then f2; pack "what": "the median is
the middle value once the data is in order"; 2024 OL Q1(a)(i)-(ii) scheme lists "Order of scores" as the first of three
items, read). Put the values in order, smallest to largest, first. With an odd number of values, the median is the one
in the middle: for n values it is at position (n + 1) ÷ 2. Worked: 9, 3, 7, 4, 8, 6, 5 in order is 3, 4, 5, 6, 7, 8,
9; (7 + 1) ÷ 2 = 4, the 4th value, 6, with 3 below and 3 above. Trap, by name: (n + 1) ÷ 2 gives the position, not the
median. With an even number there is no single middle: the median is halfway between the middle two (add them and
halve). Half-done: Bear shows 8 values in order and names the 4th and 5th as the middle two.
- Model: (18 + 21) ÷ 2 = 19.5.
- Prompt: "These 8 values are in order: 12, 15, 15, 18, 21, 22, 26, 30. The middle two are the 4th and the 5th. Find
  the median. Give a number."
- Note: "Half-done, invented. Model: 4th 18, 5th 21, (18 + 21) ÷ 2 = 19.5. If 18 or 21, confront it: with an even number
  of values the median is halfway between the middle two. If 4.5, they gave the position, not the value. 1 line."

**`B3` The mode, and which average fits** (0.5 min, teaching, choice, `stat1-V7`; pack "what": "the mode is the value
that turns up most"). The mode is the value that occurs most often. In the hook, 2 children (two families). There can be
two modes, or none if no value repeats. For categorical nominal data the mode is the only average: you can find the most
common favourite subject, but you can't add subjects for a mean or put them in order for a median.
- Model: the mode. (`say` and `stat1-V7` use favourite subjects; the question uses a different nominal case.)
- Question: "A class records the county each student was born in. Which average can be found for this data? Pick one."
  The mean; the median; the mode **(right)**.
- Replies: "The mean needs you to add the values, and you can't add counties. The mode can be found: the most common
  county." "The median needs the values in order, and counties have no order. The mode can be found: the most common
  county." Right: "Yes. The most common county is the mode."

**`B4` What the median tells you** (1 min, teaching, typed, done alone, `stat1-V8`; 2024 OL Q1(a)(ii) scheme
"Explanation: Half the students scored more than 74 and half scored less", read; learn tip B76 "The explanation is a
mark of its own"). The median splits the ordered data into two halves: half the values are at or below it, half at or
above. When a question asks what the median means, name both halves, the number and the people in the question. 2015
OL Q9(b)(iii), quoted in full without its crop (`exam-images/maths/2015/ordinary-p2-q9-b.webp` also prints the table
and (i), (ii)). Bear says only that this is a real Ordinary Level part, to try alone.
- Model: half of the 500 girls (250) are 164.5 cm or taller, and half (250) are 164.5 cm or shorter.
- Prompt (the paper's facts, then its question): "A sample of 500 girls had their heights measured. 2015 Ordinary Level
  Q9(b)(iii): The median height of the girls in the sample is 164.5 cm. Explain what this means in the context of the
  heights of the 500 girls. One or two lines."
- Note: "Done alone, 2015 OL Q9(b)(iii), 5 marks, scale 5B (0, 3, 5). Model: 250 girls are 164.5 cm or taller and 250
  are 164.5 cm or shorter. Full credit: indicates the middle of the sample. Partial credit (3): an incomplete
  explanation, e.g. 'Half are tall'. If 'the average height', confront it: say what is on each side of 164.5 cm. Help
  one step at a time, never the whole answer. 2 lines."
- Scale read from `exam-images/maths/2015/ordinary-p2-q9-ms-4.webp`: "(b)(iii) Scale 5B (0, 3, 5). Partial credit:
  Presents an incomplete explanation e.g. 'Half are tall'. Full Credit: Indicates 'middle' of the sample." Model answer
  from `ordinary-p2-q9-ms-1.webp`.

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
  middle two. If question 4 is 3, they gave how often, not the value." Ends "Mark each right, partly or wrong, and fix
  what's wrong."

**Fix reserve, Part 1** (2 min, teaching): one fix by the rule below.

**`half`** (0.5 min, `milestone: "half"`, "Start the second half"). That's the kinds of data and the three averages of a
list. The second half finds them from tables, estimates a mean from grouped data, works backwards from a given mean or
median, and ends on a real Higher Level question.

### Part 2: tables, grouped data and working backwards

#### Teach C: averages from a frequency table (`stat-averages`)

**`C1` Mean from a frequency table** (1 min, teaching, worked then half-done typed, `stat1-V9` f1; pack example
"Multiply each value by its frequency and add. Then divide by n"; 2023 OL Q4(b) scheme "μ = Σfx/Σf", read). A frequency
table is a short way to write a list: 4 matches with 2 goals means the value 2 written 4 times. So the total of all the
values is the total of f × x, and how many values there are is the total of f. The mean is still total ÷ how many: the
total of f × x divided by the total of f (written Σfx ÷ Σf; Σ means "add up"). Worked: goals in 10 matches, 0 goals in 2,
1 in 3, 2 in 4, 3 in 1: total of f = 10, total of f × x = 0 + 3 + 8 + 3 = 14, mean 14 ÷ 10 = 1.4. The matches with 0
goals still count in the total of f. Half-done: Bear gives the total of f for a new table.
- Model: total of f × x = 5(0) + 8(1) + 4(2) + 3(3) = 25; mean 25 ÷ 20 = 1.25.
- Prompt: "The number of pets in 20 houses: 0 pets in 5 houses, 1 pet in 8 houses, 2 pets in 4 houses and 3 pets in 3
  houses. Here x is the number of pets and f is the number of houses, and the total of f is 20. Find the total of f ×
  x, then the mean number of pets per house."
- Note: "Half-done, invented. Model: 0 + 8 + 8 + 9 = 25; 25 ÷ 20 = 1.25. If 1.5, they averaged 0, 1, 2, 3: confront it,
  each value counts as often as its frequency. If 6.25, they divided by the 4 columns: divide by the 20 houses. If
  1.67, they left out the 5 houses with no pets (25 ÷ 15): those houses count. 1 line."

**`C2` A real one: points per game** (1 min, teaching, typed, done alone, img `stat1-2023-q4b.webp`). 2023 OL Q4(b).
Bear says only that this is a real Ordinary Level part, to try alone, and that a calculator is fine.
- Model: total of f × x = 4(0) + 5(6) + 4(8) + 2(10) + 3(12) + 1(16) = 134; total of f = 19; 134 ÷ 19 = 7.0526… = 7.05.
- Prompt (the paper's facts, then its question): "Rohan scored 0 points in 4 games, 6 points in 5 games, 8 points in 4
  games, 10 points in 2 games, 12 points in 3 games and 16 points in 1 game. 2023 Ordinary Level Q4(b): Work out Rohan's
  mean number of points per game, based on the values in the table. Give your answer correct to 2 decimal places."
- Note: "Done alone, 2023 OL Q4(b), 10 marks, scale 10C (0, 4, 6, 10). Model: 134 ÷ 19 = 7.0526…, 7.05. Low partial
  (4): some addition of the top or bottom terms, or 134 and/or 19 without work. High partial (6): correct formula fully
  substituted, or one error and finishes correctly. Full credit −1: incorrect rounding. A correct answer without work
  earns full credit. If wrong, ask for their two totals first. If 8.93 (134 ÷ 15), the 4 games with 0 points were left
  out: they count. If 22.33, they divided by the 6 columns. If 8.67, they averaged the point values. 1 line."
- Scale read from `exam-images/maths/2023/ordinary-p2-q4-ms-2.webp`.

**`C3` Median and mode from a frequency table** (0.5 min, teaching, choice, `stat1-V9` f2; pack example "Running total:
2, 5, 11, 15, 20"). The mode is the value with the biggest frequency: the x, not the f. In C1's goals it's 2 goals (4
matches), not 4. For the median, add the frequencies as you go, a running total, to find where the middle value sits.
Goals: 10 values, so the median is halfway between the 5th and 6th. Running total 2, 5, 9, 10: the 5th value is in the
1-goal column, the 6th in the 2-goal column, so the median is 1.5.
- Model: 1 day.
- Question: "20 students were absent for these numbers of days: 0 days, 9 students; 1 day, 5 students; 2 days, 4
  students; 3 days, 2 students. Find the median number of days absent. Pick one." 1.5; 0; 1 **(right)**.
- Replies: 1.5 is halfway between the values 0 and 3, but the median goes by the students: running total 9, 14, 18, 20,
  so the 10th and 11th students are both in the 1-day group: 1. 0 is the mode, the most common value; the median is the
  middle student: 1. Right: "Yes. The running total passes 10 in the 1-day group, so the 10th and 11th students are both
  there."
- Counts checked: 9 + 5 + 4 + 2 = 20; mode 0, median 1.

#### Teach D: grouped data (`stat-grouped-mean`)

**`D1` Groups, and the middle of a group** (0.5 min, teaching, choice, `stat1-V10` f1; pack "what": "It estimates the
mean, because you no longer know the exact values. Pretend every value in a group sits at the middle of that group, the
mid-interval value"). Sometimes a table gives groups, like 10-20 minutes, not exact values. You can't know each value,
so you can only **estimate** the mean. Pretend every value in a group sits at its middle, the mid-interval value: add the
two ends of the group and halve. For 10-20, (10 + 20) ÷ 2 = 15.
- Model: 55.
- Question: "What is the mid-interval value of the group 50-60 kg? Pick one." 55 **(right)**; 5; 60.
- Replies: 5 is half the width of the group, not its middle: (50 + 60) ÷ 2 = 55. 60 is the top end of the group; the
  middle is (50 + 60) ÷ 2 = 55. Right: "Yes. Add the two ends and halve."

**`D2` Estimate the mean of grouped data** (1 min, teaching, worked then half-done typed, `stat1-V10` f2; learn tip
B77 "Start by finding the mid-interval values. It is the first step the marks are tied to", source 2025 HL Q4(c) scheme
"Finds mid-interval values" (quoted by the tip; that scheme image was not reopened for this version)). Then it is C1's
method with the mid-interval values as x. Worked: journey times 0-10 minutes, 4 people; 10-20, 10 people; 20-30, 6
people. Mid-interval values 5, 15, 25; total of f × x = 20 + 150 + 150 = 320; total of f = 20; 320 ÷ 20 = 16 minutes,
an estimate. Half-done: Bear gives the mid-interval values for a new table.
- Model: total of f × x = 3(45) + 8(55) + 6(65) + 3(75) = 1190; 1190 ÷ 20 = 59.5 kg.
- Prompt: "The masses of 20 students: 40-50 kg, 3 students; 50-60 kg, 8 students; 60-70 kg, 6 students; 70-80 kg, 3
  students. The mid-interval values are 45, 55, 65 and 75. Using x for the mid-interval value and f for the number of
  students, give the total of f × x, then the estimated mean mass in kg."
- Note: "Half-done, invented. Model: 135 + 440 + 390 + 225 = 1190; 1190 ÷ 20 = 59.5 kg. If 64.5 or 54.5, they used the
  top or bottom ends of the groups: confront it, use the mid-interval values. If 297.5, they divided by the 4 groups:
  divide by the 20 students. 59.5 is an estimate: the exact mean can't be known from groups. 1 line."

#### Teach E: working backwards from a given average (`stat-averages`)

**`E1` From a mean back to a total** (1 min, teaching, worked then half-done typed, `stat1-V11`; pack `how.ordinary` "a
missing value from a given mean"; 2024 OL Q1(b), scale 10C (0, 4, 5, 10), read). If the mean is total ÷ how many, then
total = mean × how many. Worked: four numbers have a mean of 15, so they add to 4 × 15 = 60; three of them are 10, 12 and
20, which add to 42; the fourth is 60 − 42 = 18. "t ∈ N" means t is a natural number: 1, 2, 3 and so on. Half-done, on
a real Ordinary Level part: Bear writes the first line, "15 + 16 + 19 + t + 26 = 19.6 × 5".
- Model: 19.6 × 5 = 98; 15 + 16 + 19 + 26 = 76; 76 + t = 98; t = 22.
- Prompt (the paper's facts, then its question): "Five students' scores were 15, 16, 19, t and 26, where t ∈ N. 2024
  Ordinary Level Q1(b): The mean of the five scores is 19.6. Work out the value of t. The first line is 15 + 16 + 19 + t
  + 26 = 19.6 × 5. Give a whole number."
- Note: "Half-done, 2024 OL Q1(b), 10 marks, scale 10C (0, 4, 5, 10). Model: 19.6 × 5 = 98; the four known scores add
  to 76; t = 98 − 76 = 22. Low partial (4): correct relevant formula, or some addition of terms. High partial (5):
  correct formula fully substituted. If wrong, ask for their total of the five scores. If 19, they averaged the four
  known scores: confront it, the mean gives the total, 19.6 × 5. Help one step at a time. 1 line."
- Scale read from `exam-images/maths/2024/ordinary-p2-q1-ms-1.webp`; question from `ordinary-p2-q1-2.webp`.

**`E2` What a median forces** (1 min, teaching, worked then typed alone, `stat1-V12`; source: B2's "3 below, 3 above",
and the 2024 OL Q1(a) scheme's ordered row with X lowest and Y highest, read). With an odd number of values, the median
has as many values below it as above it: of 7 values, 3 and 3. So if you know the median and all but one value, count
each side. Worked: seven different whole numbers have a median of 20; six are 8, 12, 20, 25, 31 and 40. Below 20: 8 and
12, two. Above 20: 25, 31 and 40, three. The median needs three on each side, so the seventh number is below 20.
"Different whole numbers" then gives a limit: the greatest it can be is 19.
- Model: k is above 50 (4 values below 50, only 3 above); the least k can be is 51.
- Prompt: "Nine different whole numbers have a median of 50. Eight of them are 31, 42, 45, 48, 50, 58, 63 and 70. The
  ninth number is k. Is k above 50 or below 50? Then give the least whole number k could be."
- Note: "Model: above 50, because 31, 42, 45, 48 are below and only 58, 63, 70 above, and the median of 9 needs 4 on
  each side; least k is 51. If 'below', confront it: count each side of 50. If 50, confront it: the numbers are all
  different and 50 is taken. If 59 or 71, k only needs to be above 50: 51 is the least. 1 line."
- Closest step to the exam: one unknown, a median only, no mean (open decision 3).

**`round-2` Marked round 2** (2 min, practice, Sonnet; box title "Round 2"; invented, so no marks shown). Copybook
first.
1. "The number of goals in 25 matches: 0 goals in 6 matches, 1 goal in 9, 2 goals in 5, 3 goals in 3, 4 goals in 2.
   Find the mean number of goals per match, correct to 1 decimal place." Model: 0 + 9 + 10 + 9 + 8 = 36; 36 ÷ 25 =
   1.44, so 1.4.
2. "The ages of 40 people: 20-30 years, 8 people; 30-40, 12 people; 40-50, 14 people; 50-60, 6 people. Estimate the mean
   age. Give the answer in years." Model: mid-interval values 25, 35, 45, 55; 200 + 420 + 630 + 330 = 1580; 1580 ÷ 40 = 39.5 years.
3. "Six numbers have a mean of 12. Five of them are 8, 10, 11, 15 and 20. Find the sixth number. Give a whole number."
   Model: 6 × 12 = 72; 72 − 64 = 8.
4. "15 students were absent for these numbers of days: 0 days, 6 students; 1 day, 4 students; 2 days, 3 students; 5
   days, 2 students. Find the median and the mode of the number of days absent." Model: running total 6, 10, 13, 15; the
   8th student is in the 1-day group, median 1; mode 0.
- Note traps as conditions: "If question 1 is 1.44, it's partly: the question asks 1 decimal place. If question 1 divides
  by 5, divide by the 25 matches. If question 2 uses the ends of the groups, confront it: mid-interval values. If
  question 3 averages the five known numbers, confront it: the mean gives the total, 6 × 12. If question 4 gives 6 as the
  mode, it's the frequency: the mode is the value, 0 days." Ends "Mark each right, partly or wrong, and fix what's wrong."

**`before` Habits for the paper** (0.5 min, teaching, `redo: true`, next "I'm ready"). Missed taps come back first. Two
taps, three habits each (about 45 words a tap).
- Tap 1, the averages:
  - Order the values before a median. The ordering earns marks of its own (2024 OL Q1(a) scheme, read).
  - Explain a median in the question's words: half at or below, half at or above, with the number.
  - The mode is a value, never a frequency.
- Tap 2, the working:
  - Write total ÷ how many with every number in before you work it out: that line earns high partial credit if the
    arithmetic slips (2023 OL Q4(b), 2024 OL Q1(b) schemes, read).
  - Round exactly as asked: wrong rounding costs a mark (2023 OL Q4(b)).
  - A given mean gives you a total, mean × how many. Work in the copybook; in the box, type the key lines.

**`exam` A real exam question** (5 min, exam, Sonnet, img `stat1-2022-q8c.webp`). See "The exam".

**Fix reserve, Part 2** (2 min): one fix after the exam marking, by the rule below. Teaching or testing: open decision
11.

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
| `A5` One value or two | 0.5 | No tagged past part asks univariate or bivariate, and nothing later in the lesson needs it (§8's rule). It is in the skill's `skills.json` output and syllabus 1.6, so skipping it skips a course idea; Statistics 6 needs it (open decision 8). |

- **With it:** 30.5 minutes, teaching 18.5 (61%; 54% strict), testing 10.5. **Without it:** 30 minutes, teaching 18
  (60%; 53% strict), testing 10.5.
- Every other teaching step is asked on a past paper or needed by a later step, so it isn't marked (§8's rule). Candidate
  that nearly fails the rule, for the user: `A2` (nominal against ordinal is never asked alone 2015-2026, but B3's "which
  average fits" leans on it, and the 2015 tick-box lists both). Making it optional would save 0.5 more.
- No whole skill is optional: A keeps A1, A3, A4; B keeps B1-B4; C keeps C1-C3; D keeps D1-D2; E keeps E1-E2.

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
- **Model** (scheme): mean = (534 + S + M) ÷ 13 = 52, so 534 + S + M = 676 and S + M = 142. Median = 54, so the least
  value S could be is 55. Greatest value of S = 142 − 55 = 87. (Checked by script: the 11 known scores total 534; in
  order 24, 28, 30, 42, 46, 50, 54, 57, 61, 68, 74, so 6 are below 54 and 4 above; the median of 13 is the 7th, which
  needs 6 on each side, so S and M are both above 54; 55 and 87 are not among the known scores.)
- **Scale read from `exam-images/maths/2022/higher-p2-q8-ms-2.webp`:** "Scale 10D (0, 3, 5, 8, 10). Low Partial
  Credit: Work of merit, for example, finds total of the scores (including or excluding S and/or M), or work towards
  finding the median (for example, rewriting the values in ascending order). Mid Partial Credit: Correct equation in S
  and M; Least value = 55. High Partial Credit: Correct equation in S and M and indicates effort to find values greater
  than 54; Finds answers of 54 and 88, 56 and 86, etc. (that is, S + M = 142 and incorrect values, both ≥ 54, found);
  Correct answers (55 and 87) with insufficient supporting work."
- **Note draft** (759 characters by `node`; §11's limit is 1,200 with the wrapper and the "mark each one" line, to be
  counted at build): "Exam marking: 2022 HL Q8(c), out of 10. Scale 10D (0, 3, 5, 8, 10): award only 0, 3, 5, 8 or
  10. Model: the 11 known scores total 534; 13 × 52 = 676, so S + M = 142. In order, 6 known scores are below 54 and 4
  above, so S and M are both above 54: least S = 55, greatest S = 142 − 55 = 87. Scheme: 3 for work of merit, e.g. the
  total of the scores (with or without S and M), or the values written in order. 5 for the correct equation in S and M,
  or least value 55. 8 for the equation and effort to find values above 54; or S + M = 142 with wrong values both 54 or
  more (54 and 88, 56 and 86); or 55 and 87 with insufficient supporting work. 10 for 55 and 87 with the equation and
  why both are above 54. Say which line they reached and give the score out of 10."
- **One line of that note is this outline's reading, not the scheme's** (open decision 4): what "sufficient supporting
  work" means in a typed box. The note reads it as the equation (or S + M = 142) plus a reason both scores are above 54.
- **Why this part.**
  - It is entirely on `stat-averages` (the bank tags it `stat-averages` alone): a given mean gives a total (Teach E),
    the median of an odd number of values has equal counts each side (B2, E2), and "no two the same" with "∈ N" sets the
    least value (E2).
  - Higher Level, scheme image present, one answer box, 10 marks (§12, under 12). The maths bank has no `offSpec` field;
    the 2027 rule rests on `maths-exam-info.js` ("Maths keeps its current specification").
  - **Not walked anywhere else.** The pack `stat-line-best-fit.more.js` and older lesson `L20.json` walk 2022 HL Q8(a)
    and (a)(v), (b); learn files B69, B77 and B79 cite (a), (b) and (d). No pack, lesson or learn file cites (c) (grep,
    2026-12-14). **The 2022 HL Q8(c) citations in this outline (the misconception table) are for the user only and must
    never go into an earlier step's note** (§12's test).
- **Every other Higher Level part tagged with these skills fails** (`skill-tags.json`, counted 2026-12-14: 8 HL parts):
  - 2024 HL Q1(a)(i)-(iii): one 15D (0, 4, 6, 8, 15) scale, over §11's 12, and it needs a stem-and-leaf plot and the
    range (Statistics 3 and 4) (`exam-images/maths/2024/higher-p2-q1-ms-1.webp`, read).
  - 2025 HL Q4(c): the only HL grouped-mean part (an unknown frequency from a given mean, 10 marks), but walked in
    `stat-grouped-mean.more.js` and `L20.json`, and it needs `eq-linear-fractions`. The alternative ending if the user
    wants the grouped mean tested (open decision 1); its scheme image was not reopened.
  - 2019 HL P1 Q6(a)(ii): the mean and median of a set of surds, `num-surds` as well (bank entry read).
  - Secondary tags only, with another skill as the main one: 2020 HL Q8(e) and 2025 HL Q4(a)(i)-(ii) (quartiles), 2023
    HL Q5(a) (correlation), 2026 HL Q1(a) (quartiles).
- **A different case from every worked example** (§5, §17.2): no earlier step has two unknowns, or a mean and a median
  given together, or the exam's scores, garage, paper or picture. E1 has one unknown and a mean; E2 has one unknown and a
  median; `round-2` question 3 has one unknown and a mean. No worked example's model answer would score on (c).
  **Honestly:** E2 teaches the exam's key step (count each side of the median, then the least whole number above it),
  and E1 its other step (mean × how many). The transfer left for the exam is doing both at once with two unknowns, and
  "greatest S = total − least M" (open decision 3).
- **Guided practice first** (art. 13): the median of an ordered list (B2, `round-1`), mean to total (E1, `round-2`
  question 3), counting each side of a median (E2).
- **Its weakness:** it is a hard Higher Level part to end a lesson of Junior Cycle and Ordinary Level basics, and it
  tests none of Teach A or D (open decisions 1 and 2).

## The 15-minute version (15 minutes; teaching 11.5; not built)
1. `intro` (0.5), `check-1` order of operations (0.5).
2. Hook `A0` (1).
3. Teach (8 min): `A3` counted or measured (0.5); `B1` the mean (1); `B2` the median (1); `B3` the mode (0.5); `B4`
   what the median means (1); `C1` frequency-table mean (1); `C2` 2023 OL Q4(b) done alone (1); `D2` grouped mean,
   with D1's mid-interval line folded into its first tap (1); `E1` mean back to a total (1). Plus one fix (2).
4. One marked box (2, Sonnet), 4 questions: classify the mass of a newborn baby with a reason; the median of 11, 3, 8, 6,
   14, 9; the goals table mean (round-2 question 1); six numbers with mean 12 (round-2 question 3).
5. `close` (1).
- Total 15: teaching 11.5 (intro 0.5, hook 1, nine steps 8, the fix 2), testing 2.5 (check 0.5, box 2), close 1.
  **Teaching 77%**, or 73% without the fix. No exam, so no strict reading applies.
- It drops nominal and ordinal (A1, A2, A4, A5), the frequency-table median (C3), what a median forces (E2), both full
  rounds and the exam. It needs the exam ending at least 5 more minutes, so the HL part goes to the next sitting.

## The 5-minute version (5 minutes; teaching 4, or 2 without the fix; not built): one idea, one check
1. `intro`, one line (0.5).
2. Teach one idea, the mean as a share-out, with `stat1-V1` f1 then f2 (1.5 min): A0's five families, 8 children shared
   equally, 1.6 each; total ÷ how many, and the mean need not be one of the values.
3. One question that checks transfer, not copying (1 min, typed, Haiku): "The mean of 5 numbers is 6. What is the total
   of the 5 numbers? Give a whole number." Model: 5 × 6 = 30. It runs the share-out backwards, which was never shown.
4. One fix (2 min) if it's wrong.
- Total 5: teaching 4 (intro 0.5, teach 1.5, fix 2), testing 1. Without the fix, teaching 2 against testing 1. No
  opening check.

## Branches that apply anywhere
- Distress: stop the lesson (art. 28). Pushback on a correct fact: Bear holds it (art. 33).
- "I used my calculator" or "my calculator's stats mode gave …": fine; Bear asks for the two totals (Σfx and Σf), since
  he can't see it.
- Level (not built): all three skills are Junior Cycle or Ordinary Level; OL and HL take the same lesson. An OL ending,
  if one is wanted: 2024 OL Q1(a)(i)-(ii) is 15D, over 12; 2022 OL Q3(a)(iii), 2025 OL Q6(b) and 2020 OL Q8(a)(iii) are
  unwalked candidates whose scheme images were **not** opened.

## Fix rule, by kind of mistake (art. 16)
- **Didn't know it:** teach it: two or three lines aimed at the gap, with the step's picture, then one check worded
  differently (new numbers, never the same question).
- **Misconception** (any row in the table below): confront it by name, show why it fails with the picture (the share-out
  bars, the ordered row, the unfolded frequency list, the values sliding to a group's middle), give the right idea, then
  one check worded differently.
- **Couldn't recall** (got it right earlier in the lesson): no re-teaching; a nudge, and it comes back in the next round
  or the re-check.
- **Exam technique** (knew it, wrote what the scheme doesn't pay): name the marks lost and the scheme line:
  - a type with no reason: low partial credit only (2015 OL Q9(a), read);
  - a median "explained" as "half are tall": partial credit only (2015 OL Q9(b)(iii), read);
  - wrong rounding: full credit −1 (2023 OL Q4(b), read);
  - a bare wrong answer with no formula: nothing, where the substituted formula would have earned high partial credit
    (2023 OL Q4(b), 2024 OL Q1(b), read).
- **Slip** (one wrong product in Σfx, a misread value): point it out once; ignore unless it repeats. Maths schemes take a
  slip off within the scale ("One error and finishes correctly" is high partial in 2023 OL Q4(b)), so say what it would
  cost.
- One mistake is a hint, two a pattern (art. 19). A student who gets C1, C2 and `round-2` question 1 wrong by dividing by
  the number of columns has the frequency table wrong, not the mean: fix the root (art. 15) with `stat1-V9` f1 (the
  table unfolded into a list).
- Copybook and calculator: Bear can't see either. If a typed answer is wrong, he asks for the line before it (the total,
  the count, the ordered list) rather than guessing where it went wrong.

## Misconceptions targeted, with their refutations
There are no maths point MCQs and no Chief Examiner's Report in the repo (`01-candidates.md`), so every source is a
scheme line (read on its image), a pack's text, or a guess. No novice critic has run yet, so nothing is "confirmed".

| Misconception | Source | Refutation (what Bear shows) | Where |
|---|---|---|---|
| The mean of whole-number data must be a whole number, or should be rounded to one | guess (the hook); 2023 OL Q4(b) scheme pays 7.05 points per game and takes a mark for wrong rounding (read) | `stat1-V1` f2: 8 shared by 5 is 1.6 each | A0, B1, `close` |
| A number used as a name (jersey number) is numerical data | guess, from the pack's "a number you can do arithmetic with" | `stat1-V2`: the jersey card in the label pile | A1 |
| Ordinal and nominal swapped, or any category is ordinal | guess; pack defines both | `stat1-V3`: S, M, L on an arrow against colours in a heap | A2 |
| Discrete means whole numbers only; any number with a decimal is continuous | pack example (shoe size with half sizes is discrete) | `stat1-V4` f1: 40, 40.5, 41 as separate dots | A3 |
| Continuous "because it's a number" | guess | counted against measured, `stat1-V4` f1 | A3, A4, `round-1` 1 |
| A tick with no reason answers "classify" | 2015 OL Q9(a) scheme: Low Partial "Tick … with no explanation" (read); pack tip | `stat1-V4` f2: the explanation line under the tick | A4, `round-1` 1, fix rule |
| Only "continuous" can be right for height | 2015 OL Q9(a) scheme also gives full credit for "Numerical Discrete" with a correct explanation (read) | not taught; notes accept discrete with a sound reason (open decision 9) | notes |
| Dividing by the wrong count, or leaving out a repeated value | guess | B1: count every value, repeats included | B1, `round-1` 2 |
| Taking the middle of an unordered list as the median | guess; 2024 OL Q1(a) scheme makes ordering one of three items (read) | `stat1-V6` f1: the blocks slide into order first | B2, `round-1` 3, `before` |
| (n + 1) ÷ 2 is the median, not its position | guess | B2's worked line: position 4, value 6 | B2 |
| With an even count, the median is one of the middle two | guess | `stat1-V6` f2: halfway between the bracketed pair | B2, `round-1` 3, `close` |
| The mode is the frequency, not the value | guess | `stat1-V9` f2: "mode = 2 goals (not 4)" | B3, C3, `round-1` 4, `round-2` 4 |
| You can find a mean or median of categorical nominal data | guess | `stat1-V7`: mean and median of subjects struck through | B3 |
| The median "means the average", or "half are tall" | 2015 OL Q9(b)(iii) scheme: partial credit for "Half are tall" (read) | `stat1-V8`: half each side of the line, named | B4, `before` |
| Frequency-table mean = average of the x values, or ÷ the number of columns | guess; 2023 OL Q4(b) scheme Low Partial "Some addition of numerator or denominator terms" (read) | `stat1-V9` f1: the table unfolds into the long list | C1, C2, `round-2` 1 |
| A value of 0 doesn't count in the total of f | guess | `stat1-V9` f1: the 0 column ringed, "still counted" | C1, C2 |
| Median from a table = the middle of the x values | guess | `stat1-V9` f2: the running total | C3, `round-2` 4 |
| Using the ends of the groups instead of the mid-interval values | guess; the 2015 OL Q9(b)(i) question says "using mid-interval values" (read); learn tip B77's claim that group ends lose the marks is not in that scheme (see "Content errors") | `stat1-V10` f1: dots slide to the middle | D1, D2, `round-2` 2 |
| The grouped mean is exact | pack "what": "It estimates the mean" | D1: exact values unknown | D1, D2 |
| Dividing a grouped total by the number of groups | guess | D2 note: ÷ the students | D2, `round-2` 2 |
| A given mean is the missing value, or the known values are averaged | guess; 2024 OL Q1(b) scheme Low Partial "Correct relevant formula" (read) | `stat1-V11`: mean × how many = total | E1, `round-2` 3 |
| The unknown sits wherever it's listed; or it may equal the median | guess; 2022 HL Q8(c) scheme High Partial "54 and 88, 56 and 86" (outline only) | `stat1-V12`: count each side; "all different" | E2, exam |

## Analogies, and facts not in the sources (for the user, §4)
- **Analogies used:** the share-out (the pack's own words, "the mean shares the total out equally"). The levelled bars,
  the ordered row of blocks and the dots sliding to a group's middle are drawing devices with no fact claim.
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
    as share-out; median as the middle in order; mode as most common; frequency-table mean and running-total median;
    mid-interval values and "estimate".
  - **Still in no source**, each needing a line in the pack's learn text before build: a number used as a name is
    categorical (A1); the definitions of univariate and bivariate (A5); the mode is the only average for nominal data,
    and a data set can have two modes or none (B3); the median's position (n + 1) ÷ 2 (B2; the bank's 2019 OL Q7(b) worked solution uses it, but no pack says it);
    "∈ N means a natural number, 1, 2, 3 and so on" (E1); the median of an odd count has equal numbers each side, and
    what that forces (E2; only the 2022 HL Q8(c) scheme, outline only, and the bank's worked solution say it).

## Ids used (checked in the repo, 2026-12-14)
- Lesson `maths-statistics-1`: not in `lessons/index.js` (0 hits). Chapter `maths22` in `skills.json`.
- Skills: `stat-data-types` (OL, syllabus 1.4, no prereqs), `stat-averages` (JC, 1.6, needs `num-order-operations`),
  `stat-grouped-mean` (OL, 1.6, needs `stat-averages`). Opening-check ids: `num-order-operations` (JC, maths10),
  `fin-estimate` (OL, maths13, rounding), `eq-linear` (OL, maths6).
- Packs read: `maths-skills/stat-data-types.js`, `.more.js`; `stat-averages.js`, `.more.js`; `stat-grouped-mean.js`,
  `.more.js`. Learn whiteboards `pipeline/requirements/maths/learn/out/B75.json`, `B76.json`, `B77.json`.
- **Past parts already walked** for these skills (packs and older lessons `L19.json`, `L20.json`, `N25.json`,
  `N35.json`), none used as a question here: 2015 OL Q9(a) (used only as A4's worked case), 2015 OL Q9(b)(i); 2016 OL
  Q5(b); 2020 OL Q8(a)(ii); 2021 OL Q7(a)(iii), (a)(iv); 2022 OL Q3(a)(i); 2025 HL Q4(c).
- Bank parts used, with images (all present, `ls` 2026-12-14):
  - `maths-pp-2022-higher-p2-q8` (c), 10 marks: crop source `exam-images/maths/2022/higher-p2-q8-3.webp` (982 × 576,
    read; the new crop rows 300-576 checked in the scratchpad), scheme `higher-p2-q8-ms-2.webp` (read). The exam.
  - `maths-pp-2023-ordinary-p2-q4` (b), 10 marks: crop `exam-images/maths/2023/ordinary-p2-q4-2.webp` (980 × 245, read),
    scheme `ordinary-p2-q4-ms-2.webp` (read). `C2`.
  - `maths-pp-2024-ordinary-p2-q1` (b), 10 marks: paper `exam-images/maths/2024/ordinary-p2-q1-2.webp`, scheme
    `ordinary-p2-q1-ms-1.webp` (read). `E1`. Its (a)(i)-(ii) scheme lines (same image) cited in B2, B4 and `before`;
    paper `ordinary-p2-q1-1.webp` read.
  - `maths-pp-2015-ordinary-p2-q9` (b)(iii), 5 marks: answer `exam-images/maths/2015/ordinary-p2-q9-ms-1.webp`, scale
    `ordinary-p2-q9-ms-4.webp` (both read). `B4`. Its (a) scale (same image) cited in A3, A4.
  - Read to rule out: `exam-images/maths/2024/higher-p2-q1-ms-1.webp`; bank entries for 2019 HL P1 Q6(a)(ii), 2025 HL
    Q4(a)-(c), 2022 HL Q8 (all parts); paper `exam-images/maths/2017/ordinary-p2-q9-1.webp` (the mistag).
  - **Not opened:** 2025 HL Q4 schemes; the schemes of the OL candidates 2016 OL Q5(a), 2018 OL Q7(c)-(d), 2019 OL
    Q7(b)-(c), 2020 OL Q8(a)(iii), 2022 OL Q3(a)(ii)-(iii), 2023 OL Q9(a)(ii), 2025 OL Q6(b), 2026 OL Q5(a).
- New, not yet in the repo: visual ids `stat1-V1` to `stat1-V12`, the `stat-` CSS classes (none exist; 0 hits for
  `.stat-` in `bear-chat.css`), `lessons/img/stat1-2023-q4b.webp`, `lessons/img/stat1-2022-q8c.webp`.

## Content errors and gaps found on the way (to fix at source after sign-off)
- **2017 OL Q9(a)(i) is mistagged.** `skill-tags.json` tags it `stat-data-types` (main skill). On the paper
  (`exam-images/maths/2017/ordinary-p2-q9-1.webp`, read) it asks for the invalid or blank votes, a subtraction (33 577 342
  − 33 551 983 = 25 359; the bank's worked solution agrees). So `stat-data-types` has one real past part, 2015 OL Q9(a),
  not two, and the pack's `exam.ordinary.byYear` (1 in 2017) and `main: 2` count it wrongly.
- **Learn tip B77 overstates a scheme.** "The question tells you to use mid-interval values. Do it: using the group ends
  loses the marks." cites 2015 OL Q9(b)(i) with the quote "using mid-". That quote is the question's wording; the scheme
  (`ordinary-p2-q9-ms-4.webp`, read) has only "Work of merit", "Correctly calculates Σfx and fails to finish" and
  "Finishes Σfx/Σf = Δ/500 (with only one error)". No line says group ends lose the marks.
- **Height as discrete.** The 2015 OL Q9(a) scheme gives full credit for "A tick and a correct explanation for Numerical
  Discrete" (read). The pack, B75 and the bank teach continuous only. Not wrong, but the learn text could say the reason
  is what earns the marks.
- **Univariate and bivariate** are in `stat-data-types`'s `skills.json` output, but the pack never teaches them and no
  past part is tagged with them.
- **Range has no owner.** No `skills.json` skill names range as its output, though syllabus 1.6 (Foundation table) lists
  "variability – range", `maths-content.js` maths22 gives "Range = max − min", and 2024 OL Q1(a)(iii) and 2026 OL Q5(a)(i) (range parts) are tagged `stat-averages`. Either `stat-averages`
  includes range (and this lesson should teach it) or the tags are wrong.
- **The facts listed under "Still in no source"** are missing from the maths sources.
- **`stat-grouped-mean` has no unwalked past part**, and `stat-data-types` none at all, so the chapter test (§19) must
  test both with new questions.

## Needs that don't exist yet
- The 12 visuals, the `stat-` classes in `bear-chat.css` (dark-theme colours, version bumps), the copy of the 2023 crop
  and the new 2022 crop.
- A registry entry: `LESSONS["maths-statistics-1"] = { subject: "maths", title: "Statistics 1: Types of data and
  averages", chapter: "maths22", minutes: 30, … }`, first of the Statistics series, after the Probability series (§16).
- Voice: every line recorded with Imogen once the text is agreed.
- `tests/lessons.test.cjs` has no maths case and was not run (there is no build). Whether it accepts a scale-marked exam
  note ("out of 10" with levels, not mark points that add up) is not checked.

## Open decisions for the user
1. **The ending tests averages only.** 2022 HL Q8(c) (default) is the one clean, unwalked Higher Level part. Teach A
   (data types) and Teach D (grouped mean) are checked only by their steps and rounds. Or end on 2025 HL Q4(c), 10
   marks, the grouped mean with an unknown frequency: it covers D and B, but it is already walked in
   `stat-grouped-mean.more.js` and `L20.json`, and needs a fraction equation not taught here.
2. **A hard Higher Level ending for a basics lesson.** The skills are Junior Cycle and Ordinary Level; the ending is a
   10D reasoning part. Keep it (default, as §12 says, until the level question in §18 is settled), or give Ordinary
   Level students an OL ending (not built; candidates in "Branches", schemes unread)?
3. **How close E2 gets to the exam.** E2 teaches the exam's key step on one unknown (count each side of the median, then
   the least whole number above it). That is guided practice (art. 13), but it leaves less for the exam to test. Keep it
   (default), or cut E2's "least value" half so only the counting is taught?
4. **Typed working on the exam.** The scheme puts "55 and 87 with insufficient supporting work" at 8 of 10. Default:
   full marks need S + M = 142 (or the equation) and a reason both scores are above 54, typed in the box; bare answers
   earn 8. Or accept bare correct answers as 10, since the copybook can't be seen?
5. **Calculators.** Default: teach the written method (total ÷ how many), allow the calculator for the division, and have
   Bear ask for the two totals. Or teach the statistics mode for a mean? Models differ (key presses can't be given
   generally), and the schemes accept a correct answer without work.
6. **The Formulae and Tables booklet.** Not checked whether it prints the mean of a frequency distribution: the repo has
   no maths copy. Default: say nothing about it. Or add the page as a picture once a copy is in the repo?
7. **Ordinary Level parts in the teaching.** `B4` (2015 OL Q9(b)(iii)), `C2` (2023 OL Q4(b)) and `E1` (2024 OL Q1(b))
   are OL parts. §12 says Higher Level parts until the level question is settled, but no unwalked HL part does these
   steps on their own. Keep them (default), or replace them with invented questions in the same style?
8. **Univariate and bivariate (`A5`).** Optional here by §8's rule (default), core here, or moved to Statistics 6 where
   scatter plots need it? Moving it changes the series plan, which isn't changed without you.
9. **Height as discrete.** The 2015 scheme accepts numerical discrete for height with a correct explanation. Default:
   teach counted against measured only, and let the notes accept a sound discrete answer. Or add one line saying the
   reason is what earns the marks?
10. **Range.** Not taught here (see "Content errors"). Add one step here (about 0.5 minutes; two range parts are tagged
    `stat-averages`), or leave it to Statistics 4, Measuring spread (default)? Either way the series plan should say who
    owns it.
11. **How to count the fix after the exam** (same as Probability 1's open decision 11). This outline reports both
    readings; the strict one is 54%, close to the line.
12. **Sources for the facts in no source** (§4): add them to the packs' learn text first (default), or drop them where
    possible (E1 could say "a positive whole number" instead of defining N, but the exam prints "S, M ∈ N")?

## Critique log (stage 2)
Not run yet. The learning scientist, the Leaving Cert maths teacher and the novice student (§2) read this version next;
their findings and what changed go here, with every critic's recount of the teaching share.
