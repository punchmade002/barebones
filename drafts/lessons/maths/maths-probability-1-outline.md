# Maths, Probability 1, stage 2: outline (Outcomes and chance), version 2

Lesson id `maths-probability-1`, "Probability 1: Outcomes and chance", chapter maths20 Probability, lesson 1 of 8 in
`drafts/lessons/maths/series.json` (`node scripts/check_lesson_series.cjs maths` passes: "20 lessons, 58 skills, each
taught once, every need taught first").

Status: DRAFT for the user to agree. Version 1 is kept as `maths-probability-1-outline-v1.md`. Version 2 applies the
first critique (a learning scientist, a Leaving Cert maths teacher and a novice student, 2026-12-14); the log is at the
end. Outline level: Bear's exact taps come in stage 3, but every question below is written out in full, to LESSONS.md
§7 "Ask directly", with its model answer written first.

**How things are cited.**
- Skills by their `skills.json` id. Skill packs as `maths-skills/<id>.js` ("pack"); learn whiteboards as
  `pipeline/requirements/maths/learn/out/B66.json` and `B67.json` ("learn tip"), which quote scheme lines with the
  part they come from. Two of those part labels are wrong (see "Content errors"), so every scheme line used below was
  re-read on its image.
- Past papers as "YYYY HL Qn(x)" or "YYYY OL Qn(x)", Paper 2 unless marked "P1". "(read)" means the scheme image was
  opened for this version.
- Scales as the scheme writes them: "5C (0, 3, 4, 5)" means the part is marked in levels (none, low partial, high
  partial, full), not by adding mark points.
- The syllabus as `pipeline/resources/maths/spec-syllabus.pdf`, "syllabus 1.2".
- **Every minute in this file is a guess**, at LESSONS.md §6's rates (0.5 a `next` or `choice` step, 1 a `type`
  step, 2 a `questions` box, 0.5 an exam mark, 4 for two fixes). Nothing has been timed. Cost figures are guesses too.

## Decisions carried over
1. **The series rule** (user, 2026-12-14; LESSONS.md §1, §3): a chapter is a numbered series, basic first, each lesson
   a few topics, then a chapter test. This is lesson 1: the four Junior Cycle skills the rest of maths20 stands on.
   A Leaving Cert student may have forgotten all four, so nothing is assumed beyond fractions.
2. **The four skills, each with its own steps:** `prob-counting-principle` (Teach A), `prob-sample-space` (Teach B),
   `prob-equally-likely` (Teach C), `prob-relative-frequency` (Teach D). Every skill has a core step that is never
   optional.
3. Teaching is at least half (memory note feedback-teaching-first; user on osmosis v1: "just asking questions won't
   teach anyone anything"). Here about 19.5 of 29 minutes (67%), or 17.5 (60%) if the fix after the exam counts as
   testing. Guesses.
4. 3 Sonnet markings (2 rounds and the exam), as osmosis and the Biology lessons. 3 against 5 is still open (§18).
5. One model of a sample space all the way through: **a table, one row per result of the first experiment, one column
   per result of the second** (pack `prob-sample-space` example; 2015 HL Q1(a) and 2024 OL Q2(a) print the same
   layout; the 2021 OL Q1(a) scheme lists its 16 outcomes as a 4 × 4 grid, read). Listing in A1 uses the same table.
   Counting uses one picture too: **a box for each place or stage, the number of choices written in it, then
   multiply**. Never a second model of either.
6. The fade (art. 9): worked, then half-done, then alone, each on a different case, for each kind of question:
   counting (A3 worked and half-done, A4 alone), tables (B1 worked and half-done, B3 alone), favourable over total (C2
   worked, C3 half-done, C5 alone), fair games (C6 worked, C7 half-done, `round-2` question 4 alone, then the exam).
   No step uses the exam's case: one spinner with a repeated number, spun twice, its totals sorted by remainder
   between three players (§5, §17.2). B1's half-done uses a spinner numbered 1 to 4, spun once beside a coin, with no
   repeated number and no game. C7's counters 1, 2, 2 do repeat a value in a two-stage table, as the exam's spinner
   does: open decision 6.
7. Higher Level for the exam (§12). Two real parts are done alone as teaching steps, before the exam: `A4` (2024 HL
   Q10(c)(i)) and `C5` (2024 OL Q2(b), an Ordinary Level part: open decision 2).
8. Plain-text maths only: the lesson player has no KaTeX (`bear-chat.js`, 0 hits for "katex"). Fractions are written
   "3/8", products "4 × 3 × 2", powers written out ("3 × 3 × 3 × 3 × 3 = 243"). Every table is a drawn picture,
   never text.
9. Copybook first (memory note maths-skill-teaching): every typed step says "work it in your copybook, then type the
   answer"; prompts ask for the key numbers and the answer, never the whole working.
10. Steps marked `optional` are skipped when the student taps "I'm short on time" on `intro` (§8).
11. No coursework guard: no investigation outcome sits in 1.1-1.3.
12. No Formulae and Tables booklet and no calculator are needed: every answer is a count, a product of small whole
    numbers or a fraction. Which later lessons need the booklet (normal tables at least) was not checked here.

## What this version settles, and why
- **Order A, B, C, D** follows the prereqs in `skills.json`: `prob-counting-principle` has none;
  `prob-sample-space` needs it; `prob-equally-likely` needs `prob-sample-space` and `num-fractions`;
  `prob-relative-frequency` needs only `num-fractions` but is taught last, because it answers "what if the outcomes
  aren't equally likely?", which only makes sense after C.
- **The half break comes after Teach B**: Part 1 is counting and listing outcomes (no probabilities yet), Part 2 turns
  a list into a probability. That is the skills' own seam, not the clock's: Part 1 is about 13 minutes, Part 2
  about 16.
- **The ending is 2020 HL Q5(b), 5 marks** (see "The exam"). It tests B and C, and A inside them (4 × 4 = 16). It
  **cannot test relative frequency**: that skill has no Higher Level part 2015-2026, and its one real past part, 2017
  OL Q1(a)(ii), is already walked in `maths-skills/prob-relative-frequency.js` and older lessons `N23.json` and
  `N42.json` (2017 OL Q1(a)(i) is tagged with it too, but is a subtraction: see "Content errors"). Teach D is checked
  by its own steps and `round-2` only.
- **"A fair game" means only what the 2020 question says it means**: "all 3 participants equally likely to win".
  Probability 4 redefines a fair game by expected value (`prob-expected-value`). C6 says it this way and no other. "A
  fair die" (every face equally likely) is a different phrase, defined once in C2, since papers use it ("two fair,
  standard, six-sided dice", 2018 OL Q1(a)).
- **Unsimplified fractions earn full marks** in these schemes (2015 HL Q1(b)(i) scheme accepts 10/36 and 5/18, read;
  2024 OL Q2(b) scheme prints "6/14 [= 3/7]"). Prompts ask for "a fraction, like 3/8", not "simplest form", and every
  note accepts the unsimplified one. Bear shows the simplest form as tidier, never as required.
- **Decimals earn full marks too** where the answer is right: the 2015 HL Q1(b)(i) scheme accepts 0.27, 0.28 and 0.3,
  and the 2017 OL Q1(a)(ii) scheme gives full credit for a correct answer without work (read). The habit taught is
  to write the fraction first, because it earns partial credit if the arithmetic slips.

## What changed from version 1, and why
Every finding and what was done with it is in "Critique log (stage 2)". The main changes:
- **The fade now runs forwards** (art. 9). In v1, A3 and C2 asked the student to work alone before A4 and C4 gave
  help. Now: A3 is worked then half-done, A4 alone; C3 is half-done, C5 alone.
- **Fair games get the full fade.** v1 went from one worked example (C5) straight to a marked question and the exam.
  New typed step `C7` is a half-done fair game with a repeated value. C6's options are now similar in length, and the
  real trap ("each player has the same number of winning totals") is a named option.
- **v1's C2 is split** into `C2` (what an event and P( ) are, on one die) and `C3` (two dice, half-done), so each
  brings in one idea (art. 8). The C steps are renumbered: v1's C3, C4, C5 are now C4, C5, C6.
- **B1 is now worked plus half-done**: the student writes the T row of a coin-and-spinner table, so they build a
  sample space with help before being marked on one.
- **Questions no longer copy their picture.** B1, C1 and C5's pictures printed the answer, and B3's picture ringed
  half of its answer. Their numbers or pictures changed.
- **Three source errors fixed** (the teacher's checks, confirmed on the images):
  - The 2017 OL "fraction" line is on (a)(ii), not (a)(i). It is a Low Partial Credit condition, not a rule that a
    fraction is required, and that part asked for 2 decimal places. D1 now accepts a decimal.
  - The 2024 HL Q6(c) scheme accepts ordered or unordered pairs, so it can't show that counting (1, 4) once loses
    marks. B3 now rests on equal likelihood and the 2018 OL Q1(a)(ii) scheme, which counts both orders: (6 + 2)/36.
  - D2's fact is in the syllabus (1.2), so it is no longer held back as unsourced.
- **Words defined on first use:** experiment (B1), event and P( ) (C2), a fair die (C2), at random (C4), trial
  (D1), a fair game (C6).
- **Two traps are warned in advance** (art. 18): places and choices swapped (A3), and a probability given where a
  count is asked (`before`).
- **The 15- and 5-minute versions** were rebuilt so each teaches what it tests and stays over half teaching.
- **Close** is back on the dice (6 against 11), as §5 asks, instead of three coins, which needed a three-stage list
  never taught.
- Length is up from 26.5 to 29 minutes (guesses).

## Length: the honest count
At §6's rates. All guesses.

| Part | Steps | Minutes | Kind |
|---|---|---|---|
| `intro` | 1 next | 0.5 | teaching |
| Opening check | `check-1` to `check-3`, 3 choices | 1.5 | check |
| Hook | `A0`, typed | 1 | teaching |
| **Teach A: counting** | `A1`, `A2` choices; `A3`, `A4` typed | 3 | teaching |
| **Teach B: sample spaces** | `B2` choice; `B1`, `B3` typed | 2.5 | teaching |
| `round-1` | 1 box, 4 questions | 2 | practice (marked) |
| Fix reserve, Part 1 | one fix | 2 | teaching |
| `half` | 1 next | 0.5 | |
| **Teach C: equally likely outcomes** | `C1`, `C2`, `C4` choices (0.5 each); `C6` worked and choice (1); `C3`, `C5`, `C7` typed (1 each) | 5.5 | teaching |
| **Teach D: relative frequency** | `D2` choice (optional); `D1`, `D3` typed | 2.5 | teaching |
| `round-2` | 1 box, 4 questions | 2 | practice (marked) |
| `before` | 1 next | 0.5 | teaching |
| `exam` | 2020 HL Q5(b), 5 marks | 2.5 | exam |
| Fix reserve, Part 2 | one fix, after the exam marking | 2 | teaching, or testing (see below) |
| `close` | typed | 1 | |
| **Total** | | **29** | **teaching 19.5, testing 8 (check 1.5, practice 4, exam 2.5), half and close 1.5** |

- **Two readings of §6.** §6 lists "the fix reserve" under teaching and "the marking and its fixes" under testing.
  The Part 2 fix comes after the exam marking, so both apply to it (open decision 11).
  - Every fix counted as teaching: **19.5 of 29 (67%)**.
  - The fix after the exam counted as testing: **17.5 of 29 (60%)**, testing 10.
  - Without either fix, the share that is guaranteed: **15.5 of 25 (62%)**.
  Every reading is over half.
- Part 1 (to `half`) is 13 minutes; Part 2 is 16.
- **Short on time** (`D2` skipped): 28.5 minutes, teaching 19 (67%), or 17 (60%) on the strict reading.
- C6 is counted at 1 minute, not 0.5: it is a worked table plus a choice (teacher critic).
- **Where the rates are probably wrong, and which way:** too low, not too high.
  - `A4` and `C5` are real 5-mark parts done alone. They are counted as typed steps (1 minute), because each answer
    is one product or one fraction, and §6 keeps the per-mark rate for the exam. At 0.5 a mark they would be 2.5 each,
    and the lesson about 32 minutes.
  - `A4`, `C5`, `C7` and both rounds ask for copybook working before typing. A minute more for each would make the
    lesson about 34.
  - The exam's 4 × 4 table may take twice the 2.5 minutes guessed.
  - Timing one play-through would settle it before anyone decides to split the lesson (memory note
    feedback-label-estimates). The aim in §3 is 25-30 minutes.
- **Cost:** 3 Sonnet markings. The exam is one 5-mark box against osmosis's two-box exam, so about $0.10 a play is
  a guess, not measured.

## Visuals (drawn for this lesson; none exist yet)
Pre-drawn SVG, never generated (art. 4). Prefix `prob1-` for visual ids (unused in `lessons/`). No `prob` class exists
in `bear-chat.css` (0 hits), so new symbols get `prob-` classes there, with dark-theme colours and the version bumps
of §13: `.prob-red` and `.prob-blue` (the two dice, rows and columns of the table), `.prob-hit` (a highlighted
cell), `.prob-ctr-g` and `.prob-ctr-y` (counters), `.prob-slot` (a counting box). **Every coloured thing also carries
printed text** (R and B on dice, G and Y on counters, the number in a cell), so colour never carries meaning alone.
Motion uses `trav` only for cells filling and the estimate settling; a still label carries the meaning when motion is
off. **No picture prints the answer to its own step's question.**

| Id | Frames | Step | What it teaches |
|---|---|---|---|
| `prob1-V1` | 1 | `A0` | The hook: a red die and a blue die, and two cards, "total 7?" and "total 12?", with a `.t.q` "?" between. Sets the puzzle only, no counts. |
| `prob1-V2` | 2 | `A1`, `A2` | Listing, then multiplying, on the lesson's one table. f1: phone cases, 3 colours (black, white, red) down the side, 2 sizes (small, large) across, 6 cells written out "black small"… "red large", "6 cases". f2: the same table with "3 × 2 = 6" beside it and "3 + 2 = 5" struck through, then "× 2 chargers = 12" for a third stage. |
| `prob1-V3` | 1 | `A3` | The box method. Top: four `.prob-slot` boxes for a lock code, "10" in each, "10 × 10 × 10 × 10 = 10 000". Below: three boxes for a letter code, "4" in the first and "?" in the other two (the half-done). |
| `prob1-V4` | 2 | `B1` | A sample space as a table. f1: rows H and T (coin), columns 1 to 6 (die), 12 cells "(H, 1)"… "(T, 6)", "2 rows × 6 columns = 12". No row ringed, no count of heads. f2: rows H and T, columns 1 to 4 (spinner), the H row filled "(H, 1)"… "(H, 4)", the T row four empty cells. |
| `prob1-V5` | 3 | `B2`, `C3` (f1); `B3` (f2); `C6` (f3) | The two-dice table, the lesson's main picture. f1: red die down the side, blue die across the top, the 36 totals filling row by row (motion), then the six 7s ringed corner to corner and the single 12 ringed: "7: 6 ways, 12: 1 way". f2: total 2, one cell (1, 1); total 3, two cells (1, 2) and (2, 1); cells (1, 4) and (4, 1) ringed separately, both "5": "two cells, two outcomes". f3: every cell marked E (even total) or O (odd), "18 E, 18 O". Teaches that totals are not equally likely though cells are. |
| `prob1-V6` | 1 | `C1` | The probability scale: a line from 0 to 1, marks at 0, 1/2 and 1, labels "impossible", "even chance", "certain"; "1.2" drawn past 1 and struck through. Teaches the range. |
| `prob1-V12` | 1 | `C2` | One fair die's six faces, 1 to 6; the 2, 4 and 6 ringed: "event: even. P(even) = 3/6". |
| `prob1-V7` | 1 | `C4` | A bag of counters: three G counters and one Y, each also named G1, G2, G3, Y; "4 equally likely outcomes, 3 green: 3/4"; beside it "green or yellow: 1/2" struck through. |
| `prob1-V8` | 1 | `C5` | The 14 cards of 2024 OL Q2, drawn: G1-G7 above R1-R7. **No rings.** Drawn, not cropped, because the paper's table has blanks the student filled in (a). |
| `prob1-V11` | 1 | `C7` | Three counters numbered 1, 2 and 2, and a 3 × 3 table: 1, 2, 2 down the side (first draw), 1, 2, 2 across (second draw). First row filled: 2, 3, 3. The other six cells empty. |
| `prob1-V9` | 2 | `D1`, `D2` | Relative frequency. f1: a paper cup drawn three ways (on its base, upside down, on its side), labelled "3 results, not equally likely"; a tally bar "120 throws: 30 on its side"; "30/120 = 1/4 = 0.25". f2 (optional step): a running estimate plotted after 10, 50, 100, 500 and 1000 throws, wobbling and then settling, labelled "made-up results". |
| `prob1-V10` | 1 | `D3` | Expected frequency: "probability × number of trials", with "0.25 × 80 = 20" and "about 20: it could be 18 or 23". |
| Exam picture | | `exam` | `lessons/img/prob1-2020-q5b.webp`, a copy of `exam-images/maths/2020/higher-p2-q5-2.webp` (996 × 378, checked), which holds only part (b): text, spinner, "Fair Game (Yes / No):" line, no answers printed. |

A picture is on every teaching step that brings in a new idea: A0-A3, B1-B3, C1-C7 and D1-D3 (`C3` reuses
`prob1-V5` f1). `A4` has none: it applies A3's boxes to a real part, and a picture of boxes would half-do it. 12 drawn
visuals and 1 exam picture. Ids `V11` and `V12` were added in version 2; the numbers follow when they were made, not
the order of use.

**Where KaTeX or a picture would be needed:** nowhere in the taps if the conventions above hold. A stacked fraction
would read better than "21/36" in `C6` and the exam note. Every table is a picture because a 6 × 6 table in plain
text taps is unreadable. Students typing tables into a box is open decision 3.

## The steps
Ids follow §5. Choice steps have exactly 3 options; **(right)** marks the right one. Scored choices: A1, A2, B2, C1,
C2, C4, C6, D2 (8). Right answers sit in position 1 twice (C2, C4), position 2 three times (A1, C1, D2) and position 3
three times (A2, B2, C6): none holds more than half (§9). Each step gives its model answer first, then the question.

**Which case each two-dice step uses**, so no question repeats another: hook and C3 worked, totals 7 and 12; B2, total
10; B3, total 9; `round-1` question 4, total 8; C3 half-done, total 4; C6, 7 or more against 6 or less; `close`, 6
against 11. V5 f2 rings total 5 and totals 2 and 3, which no question asks.

### Part 1: counting and listing outcomes

**`intro`** (0.5 min, teaching, next "Go", `short` "I'm short on time"). What the lesson is: counting outcomes,
listing them in a table, turning the list into a probability, and estimating a probability from an experiment. Why:
every probability question on Paper 2 starts from these. `prob-equally-likely` is on the Ordinary paper in 10 of the
12 years 2015-2026, and `prob-counting-principle` on the Higher papers in 5 (4 as the main skill; mostly Paper 2)
(`skill-tags.json`, counted 2026-12-14). "Have your copybook and a pen ready." "Nothing's marked, and a guess is
fine."

**Opening check** (1.5 min, 3 unscored choices). Prerequisites only, never the lesson's own ideas. A wrong reply
teaches the basic in one or two lines and says why that option fails. Each check's three replies end on the same
sentence, word for word.
- **`check-1`** (`num-fractions`). Model: 3/4. Question: "Which fraction is equal to 12/16? Pick one." 6/16; 3/4
  **(right)**; 4/3.
  - 6/16 halves the top only. To keep a fraction the same, divide the top and the bottom by the same number: 12 ÷ 4
    = 3, 16 ÷ 4 = 4, so 3/4.
  - 4/3 is upside down: it is bigger than 1, and 12/16 is less than 1.
  - Closing sentence: "Probabilities are often fractions, and either form, 12/16 or 3/4, earns the marks."
- **`check-2`** (remainders: no `skills.json` id, see "Ids used"). Model: 2. Question: "What is the remainder when 2
  is divided by 3? Pick one." 0; 2 **(right)**; 1.
  - 0: 3 doesn't go into 2 at all, so all of the 2 is left over: remainder 2. (0 is the remainder for 3 ÷ 3.)
  - 1: 1 would be left only if 3 went in once, but 3 is bigger than 2. All of the 2 is left over: remainder 2.
  - Closing: "You'll need remainders to read the last question."
- **`check-3`** (`num-fractions`, a fraction of a number; needed in D3 and `round-2` question 3). Model: 50.
  Question: "What is 1/4 of 200? Pick one." 50 **(right)**; 800; 25.
  - 800 is 200 × 4: a quarter is smaller than the whole, so divide, 200 ÷ 4 = 50.
  - 25 is 200 ÷ 8, an eighth, not a quarter. 200 ÷ 4 = 50.
  - Closing: "You'll use this near the end."
- Branches (**not built**; the player runs straight through): check-1 wrong, C3 adds the simplifying line again;
  check-3 wrong, D3 adds a line.

**`A0` Seven or twelve?** (1 min, teaching, unscored typed, `prob1-V1`). The hook. Two dice are thrown and the scores
added. There are eleven possible totals, 2 to 12. This lesson shows how to tell which totals are more likely, and by
how much.
- Model (taught in B2 and C3): a total of 7 is more likely: 6 of the 36 outcomes give 7, only 1 gives 12.
- Prompt: "Two dice are thrown and the scores added. Which is more likely: a total of 7, a total of 12, or are they
  equally likely? Name one. A guess is fine."
- Note: "Hook, not marked. Model: 7 is more likely (6 of 36 outcomes against 1), taught later. Read what they wrote,
  don't teach yet. Quote a reason back only if they gave one. 1-2 lines."
- Looked back to in B2's replies, answered in C3, and again in `close`.

**`A1` Listing outcomes** (0.5 min, teaching, choice, `prob1-V2` f1; pack `prob-counting-principle` "what";
`prob-sample-space` example step "Do one row at a time so none are missed"). An outcome is one possible result. A
phone case comes in 3 colours and 2 sizes. Put the colours down the side and the sizes across: one cell for each
case, a row at a time, so none is missed or written twice. 6 cases.
- Model: 8.
- Question: "A sandwich is made with one bread and one filling. The bread is white or brown. The filling is ham,
  cheese, egg or tuna. How many different sandwiches are there? Pick a number." 6; 8 **(right)**; 4.
- Replies: 6 adds the choices (2 + 4), but every bread goes with every filling. 4 counts the fillings and forgets the
  bread choice: each filling comes on white and on brown. Right: "Yes. White with each of the 4 fillings, then brown
  with each: 2 rows of 4, 8."

**`A2` Multiply the stages** (0.5 min, teaching, choice, `prob1-V2` f2; pack `prob-counting-principle` "what": "if
there are m ways for the first stage and n for the second, there are m × n in all. Multiply the stages, do not add
them"). The fundamental principle of counting: every choice at one stage goes with every choice at the next, so
multiply. A third stage multiplies again: the 6 phone cases, each with a black or a white charger, make 6 × 2 = 12.
Trap, by name: adding the choices earns only partial credit (2022 OL Q3(b)(i), 5B (0, 2, 5), partial credit for
"Treats as 3 + 4 + 5", read; 2021 OL Q1(a), 10C (0, 3, 7, 10), low partial for "4 + 4" and high partial for "4 × 4",
read).
- Model: 4 × 3 × 2 = 24.
- Question: "A school hoodie comes in 4 colours, 3 sizes and 2 styles. How many different hoodies are there? Pick a
  number." 9; 14; 24 **(right)**.
- Replies: 9 adds all three (4 + 3 + 2). 14 multiplies two stages and adds the third (4 × 3 + 2): every one of the 12
  colour-and-size hoodies comes in 2 styles, so 12 × 2 = 24.

**`A3` The same choices at every place** (1 min, teaching, worked then half-done typed, `prob1-V3`; pack
`prob-counting-principle` problem 1, 2015 OL Q1(a), is the same idea, not shown). Worked: a 4-digit lock code where
digits can repeat. Draw a box for each place, write how many choices that place has (10 digits, 0 to 9), multiply:
10 × 10 × 10 × 10 = 10 000. **The number of places is the number of boxes; the choices go inside.** A 2-letter code
from 6 letters is two boxes with 6 in each, 6 × 6 = 36, not six boxes with 2 in each. (Codes where letters can't
repeat are Probability 5.)
- Half-done: Bear draws three boxes for a letter code and writes 4 in the first: "4 × _ × _".
- Model: 4 × 4 × 4 = 64.
- Prompt: "A code is 3 letters. Each letter is A, B, C or D, and letters can repeat. The first box holds 4. Fill in
  the other two boxes and give the number of different codes. Work it in your copybook, then give the multiplication
  and a whole number."
- Note: "Half-done, invented. Model: one box per letter, 4 choices in each: 4 × 4 × 4 = 64. If 12 (4 × 3) or 4 + 4 +
  4, confront it: one box for each letter, multiply what's in the boxes. If 81 (3 × 3 × 3 × 3), confront it: 3
  places, so 3 boxes, with 4 choices in each. 1 line."

**`A4` A real one: five traffic lights** (1 min, teaching, typed, done alone, no picture). 2024 HL Q10(c)(i), quoted
in full without its crop (the crop `exam-images/maths/2024/higher-p2-q10-4.webp` also prints (ii) and (iii)):
"Mattie is driving home. On the way, she passes five traffic lights. Each traffic light is either red (R), green (G),
or orange (O) when she arrives at it. One day, she notes the pattern made by the colour of each traffic light when she
arrives at it. For example, this pattern could be R R O G R." Bear says only that this is a real Higher Level part,
to try alone.
- Model: 3 × 3 × 3 × 3 × 3 = 243.
- Prompt (the paper's facts, then its question): "Mattie passes five traffic lights. Each is red (R), green (G) or
  orange (O) when she arrives at it. A pattern lists the colour of each light in order, for example R R O G R. 2024
  Higher Level Q10(c)(i): How many different patterns could the five traffic lights make? Give a whole number."
- Note: "Done alone, 2024 HL Q10(c)(i), 5 marks, scale 5B (0, 2, 5). Model: 3 × 3 × 3 × 3 × 3 = 243. The scheme
  accepts the correct answer without work; 'work of merit, for example, lists some correct patterns' earns 2. If
  wrong, ask for the multiplication before anything else. If 15 (3 × 5) or 125 (5 × 5 × 5), confront it: one box per
  light, 3 choices in every box. Help one step at a time, never the whole answer. 1 line."
- Scale read from `exam-images/maths/2024/higher-p2-q10-ms-2.webp`: "Scale 5B (0, 2, 5). Accept correct answer
  without work. Work of merit, for example, lists some correct patterns."

**`B1` A sample space** (1 min, teaching, worked then half-done typed, `prob1-V4` f1 then f2; pack
`prob-sample-space` "what": "pair each result of the first experiment with each result of the second"). An
experiment is one toss, throw or spin whose result you can't know in advance. The sample space is the list of every
possible outcome. For two experiments, a table does the pairing. Worked: a coin down the side (H, T), a die across
the top (1 to 6), one outcome per cell, (H, 1) to (T, 6): 2 rows × 6 columns = 12 outcomes, the counting principle
again. Half-done: a coin and a spinner numbered 1 to 4, with the H row filled in (f2).
- Model: (T, 1), (T, 2), (T, 3), (T, 4); 8 outcomes.
- Prompt: "A coin is tossed and a spinner numbered 1 to 4 is spun. The H row of the table is (H, 1), (H, 2), (H, 3),
  (H, 4). Write the T row of outcomes, like (T, 1), and give the number of outcomes in the sample space."
- Note: "Half-done, invented. Model: (T, 1), (T, 2), (T, 3), (T, 4); 2 × 4 = 8 outcomes. If they write only T or
  only 1 to 4, confront it: each outcome pairs the coin with the spinner, like (T, 3). If 6 (2 + 4), confront it:
  multiply the rows by the columns. 1 line."

**`B2` Two dice** (0.5 min, teaching, choice, `prob1-V5` f1; pack `prob-equally-likely` example counts the pairs
for each total). A red die down the side, a blue die across the top: 6 × 6 = 36 cells, each holding the total. Filled
row by row. Equal totals run in diagonal lines. Six cells hold 7; one cell holds 12, red 6 and blue 6.
- Model: 3: (4, 6), (5, 5), (6, 4).
- Question: "Two dice, one red and one blue, are thrown and the scores added. How many of the 36 outcomes give a total
  of 10? Pick a number." 2; 1; 3 **(right)**.
- Replies (each ends with the hook line):
  - 2: "(4, 6) and (6, 4) are two different cells in the picture: red 4 with blue 6, and red 6 with blue 4. With (5,
    5), that's 3."
  - 1: "(5, 5) is one, but red 4 with blue 6 and red 6 with blue 4 make 10 too: 3."
  - Right: "Yes: (4, 6), (5, 5) and (6, 4)."
  - Hook line, on all three: "At the start you were asked about 7 and 12: 6 cells make 7, 1 cell makes 12."

**`B3` (1, 4) and (4, 1) are two outcomes** (1 min, teaching, typed, `prob1-V5` f2; source: equal likelihood, and
the 2018 OL Q1(a)(ii) scheme, which counts both orders for a two-dice total: "(6 + 2)/36 = 8/36", read; the 2015 HL
Q1(b)(i) scheme's "10/36" does the same, read). Red 1 with blue 4 is a different throw from red 4 with blue 1: two
cells, two outcomes, even when the dice look the same. The proof is in the table: a total of 2 has one cell, (1, 1);
a total of 3 has two, (1, 2) and (2, 1). So a 3 is twice as likely as a 2. Write each outcome as (red, blue).
- Model: 4: (3, 6), (4, 5), (5, 4), (6, 3).
- Prompt: "Two dice, one red and one blue, are thrown. How many of the 36 outcomes give a total of 9? Give a whole
  number and list the outcomes as (red, blue)."
- Note: "Model: 4, (3, 6), (4, 5), (5, 4), (6, 3). If 2, confront it: red 3 with blue 6 and red 6 with blue 3 are two
  different cells. 1-2 lines."

**`round-1` Marked round 1** (2 min, practice, Sonnet; box title "Round 1"; invented, so no marks shown). Copybook
first; type the answers.
1. "A pizza has one base and one topping. There are 3 bases and 5 toppings. How many different pizzas are there? Give a
   whole number." Model 15.
2. "A spinner has three equal sections, A, B and C. It is spun and a coin is tossed. List every outcome, like (A, H)."
   Model (A, H), (A, T), (B, H), (B, T), (C, H), (C, T): 6.
3. "A bike lock code is 2 digits, each 0 to 9, and digits can repeat. How many different codes are there? Give a whole
   number." Model 10 × 10 = 100.
4. "Two dice are thrown and the scores added. How many of the 36 outcomes give a total of 8? Give a whole number."
   Model 5: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2).
- Note traps as conditions: "If they add (8 for question 1), confront: multiply the stages. If a list misses an
  outcome, name the missing one. If 20 for question 3, confront: 2 places, so 2 boxes with 10 in each. If 3 for
  question 4, they counted (2, 6) and (6, 2) once: two cells." Ends "Mark each right, partly or wrong, and fix what's
  wrong."

**Fix reserve, Part 1** (2 min, teaching): one fix by the rule below.

**`half`** (0.5 min, `milestone: "half"`, "Start the second half"). That's counting and listing. The second half
turns a list into a probability, estimates one from an experiment, and ends on a real exam question.

### Part 2: probability from the list, and from an experiment

**`C1` From 0 to 1** (0.5 min, teaching, choice, `prob1-V6`; syllabus 1.2: "probability is a measure on a scale of
0-1 of how likely an event is to occur"; pack `prob-equally-likely` "what": "a fraction between 0 and 1"; 2018 OL
Q1(a)(ii) and (iii) schemes: Zero Credit for "Probability > 1, without work", read). A probability says how likely
something is, as a number from 0 to 1: 0 for impossible, 1 for certain, 1/2 for an even chance. It can be a fraction,
a decimal or a percentage. "1 in 6" means 1/6. It is never more than 1: an answer above 1 has gone wrong.
- Model: 5/4.
- Question: "Which of these can't be a probability: 0.7, 5/4 or 0? Pick one." 0.7; 5/4 **(right)**; 0.
- Replies: 0.7 is between 0 and 1, so it can be; 5/4 is more than 1. 0 can be a probability, of something impossible;
  5/4 is more than 1. Right: "Yes. 5/4 is more than 1, and no probability is."

**`C2` Events and P( )** (0.5 min, teaching, choice, `prob1-V12`; pack `prob-equally-likely` "what": "the
probability is the number of favourable outcomes over the number of all outcomes"; 2015 HL Q1(b) scheme, Low Partial
Credit for "Favourable outcomes identified", read). An event is a set of outcomes, such as "the total is 7" or "an
even number". P(even) means the probability of an even number. A fair die is one where every face is equally likely.
When every outcome is equally likely, P(E) = #E / #S: the number of outcomes in the event over the number in the
sample space. One fair die: the event "even" is 2, 4, 6, so P(even) = 3/6. Write the fraction line first: it earns
marks even if the rest slips.
- Model: 2/6.
- Question: "A fair die is rolled. What is the probability of a number bigger than 4? Pick one." 2/6 **(right)**;
  1/6; 4/6.
- Replies: 1/6 counts only the 6, but 5 is bigger than 4 too: 2/6. 4/6 counts 1, 2, 3 and 4, the numbers that are
  not bigger than 4: the event is 5 and 6, 2/6. Right: "Yes. The event is 5 and 6: 2 outcomes out of 6."

**`C3` Two dice: 7 or 12?** (1 min, teaching, worked then half-done typed, `prob1-V5` f1). Worked: on the two-dice
table, P(total 7) = 6/36, and P(total 12) = 1/36. That answers the hook: a 7 is six times as likely as a 12. The 36
cells are equally likely; the 11 totals are not. Half-done: Bear names the first outcome for a total of 4, (1, 3).
- Model: 3/36, which is 1/12: (1, 3), (2, 2), (3, 1).
- Prompt: "Two dice are thrown and the scores added. (1, 3) is one outcome with a total of 4. List the others, then
  give the probability that the total is 4 as a fraction, like 3/8."
- Note: "Half-done, invented. Model: (1, 3), (2, 2), (3, 1), 3 out of 36: 3/36, which is 1/12. Accept 3/36 as right:
  the schemes pay unsimplified fractions. If 2/36, they counted (1, 3) and (3, 1) once: two cells. If 3/11 or 1/11,
  they divided by the 11 totals: confront it, the 36 cells are equally likely, the totals aren't. 1 line."

**`C4` Count what is equally likely** (0.5 min, teaching, choice, `prob1-V7`; refutes the "eleven totals" and "two
colours" errors; source: guess, confirmed by the novice critic). At random means every item is equally likely to be
picked. Favourable over total works only when every outcome is equally likely. A bag has 3 green counters and 1
yellow. "Green or yellow" is two results, but they are not equally likely, so P(green) is not 1/2. Name every
counter, G1, G2, G3, Y: four equally likely outcomes, three of them green, P(green) = 3/4. Count the things that are
equally likely (counters, faces, cards, cells), not the colours or labels.
- Model: 2/5.
- Question: "A bag has 2 green counters and 3 yellow counters. One is picked at random. What is the probability it is
  green? Pick one." 2/5 **(right)**; 1/2; 2/3.
- Replies: 1/2 counts the two colours, not the five counters: 2 of the 5 counters are green, 2/5. 2/3 is green over
  yellow, but the bottom must be all five counters: 2/5. Right: "Yes. 5 counters, each equally likely, 2 green."

**`C5` A real one: cards** (1 min, teaching, typed, done alone, `prob1-V8`, no rings). 2024 OL Q2(b), quoted: "Seán is
playing a game with 14 cards. 7 of the cards are green (G), numbered 1 to 7. The other 7 cards are red (R), also
numbered 1 to 7. A card is chosen at random. Work out the probability of getting a card with an even number." Bear
says only that this is a real Ordinary Level part, to try alone.
- Model: 6/14, which is 3/7.
- Prompt (the paper's facts, then its question): "There are 14 cards: G1 to G7 and R1 to R7. 2024 Ordinary Level
  Q2(b): A card is chosen at random. Work out the probability of getting a card with an even number. Give a fraction,
  like 3/8."
- Note: "Done alone, 2024 OL Q2(b), 5 marks, scale 5B (0, 2, 5). Model: G2, G4, G6, R2, R4, R6, so 6/14, which is
  3/7. Partial credit (2): 'Work of merit, for example, 6 or 14 in the correct position or on its own'. If wrong, ask
  which cards they counted. If 3/14, confront it: the even numbers are in both colours. If 3/7 from '3 of the 7
  numbers', it's the right value, but show the 14 cards. Help one step at a time. 1 line."
- Scale read from `exam-images/maths/2024/ordinary-p2-q2-ms-1.webp`.

**`C6` Is the game fair?** (1 min, teaching, worked then choice, `prob1-V5` f3; learn tip B66: "Finish with a
conclusion. A full table with no conclusion, or an unsound one, earns only high partial credit"). A fair game is one
where every player is equally likely to win. That is the only meaning of a fair game in this lesson (a fair die,
from C2, means every face is equally likely). Worked: two dice, Aoife wins if the total is even, Ben if it is odd.
Count in the table: 18 even, 18 odd. P(Aoife wins) = 18/36 and P(Ben wins) = 18/36. Equal, so the game is fair.
The answer ends in a sentence with the numbers in it.
- Model: the third answer.
- Question: "Cian wins if the total of two dice is 7 or more. Dara wins if it is 6 or less. Which answer to 'Is the
  game fair?' earns full marks? Pick one."
  1. "Cian's probability is 21/36 and Dara's is 15/36."
  2. "Cian wins on 6 totals and Dara on 5, so it is not fair."
  3. "Cian wins in 21 of the 36 outcomes and Dara in 15, so it is not fair." **(right)**
- Replies:
  - 1: "The calculations are right, but the conclusion is the only thing missing, and it costs the last mark: say
    whether the game is fair."
  - 2: "Right conclusion, wrong reason. Counting totals assumes each total is equally likely, and they aren't: the
    36 cells are. Cian wins in 21 cells, Dara in 15."
  - Right: "Yes. Calculations for both players, then a conclusion in words. Counts out of the same 36 do the job;
    probabilities, 21/36 and 15/36, are tidier."
- Counts checked by script: totals 7 to 12 have 6 + 5 + 4 + 3 + 2 + 1 = 21 cells; 2 to 6 have 15.

**`C7` A fair game, half-done** (1 min, teaching, half-done typed, `prob1-V11`). Bear starts a new game: a bag holds
three counters numbered 1, 2 and 2. A counter is drawn, put back, and a second is drawn. The two numbers are added.
The two counters marked 2 are two separate counters, so the table has 3 rows and 3 columns: nine equally likely
cells. The first row is filled in: 2, 3, 3.
- Model: rows 2, 3, 3 / 3, 4, 4 / 3, 4, 4; even 5, odd 4 (checked by script). Ann 5/9, Bob 4/9: not fair.
- Prompt: "A bag has three counters numbered 1, 2 and 2. A counter is drawn, put back, and a second is drawn. The two
  numbers are added. Ann wins if the total is even and Bob wins if it is odd. Is the game fair? Give both
  probabilities as fractions and a conclusion, in one line."
- Note: "Half-done, invented. Model: totals 2, 3, 3 / 3, 4, 4 / 3, 4, 4; Ann (even) 5/9, Bob (odd) 4/9, so not fair.
  If they used 1 and 2 once each (four cells 2, 3, 3, 4: 2/4 each, fair), confront it: three counters, so nine
  equally likely cells. If the numbers are right but there's no conclusion, it's partly: say fair or not fair. 1-2
  lines."

**`D1` Relative frequency** (1 min, teaching, typed, `prob1-V9` f1; pack `prob-relative-frequency` "what": "relative
frequency is successes divided by trials, and it is your best estimate of the probability"; syllabus 1.2: "estimate
probabilities from experimental data"). A paper cup can land on its base, upside down or on its side: three results,
but they are not equally likely, and you can't split the cup into equal parts to count. So you experiment. Each
throw is a trial. Relative frequency = number of times the event happened / number of trials. Worked: a cup thrown
120 times lands on its side 30 times: 30/120 = 1/4 = 0.25. Write the fraction first, then convert. Trap: dividing by
the times it didn't happen (30/90) (guess).
- Model: 70/200, which is 7/20, = 0.35.
- Prompt: "A drawing pin is dropped 200 times and lands point up 70 times. Find the relative frequency of landing
  point up. Write it as a fraction, then as a decimal."
- Note: "Model: 70/200 = 0.35 (7/20 is fine). Accept 70/200, 7/20 or 0.35 as right: a correct answer without work
  earns full credit (2017 OL Q1(a)(ii) scheme). If only the fraction, it's right; ask for the decimal in one line.
  If only 0.35 or 35%, it's right; add one line: write the fraction
  first, since it earns marks if the division slips. If 70/130, confront it: divide by all 200 drops. 1 line."

**`D2` More trials, a better estimate** (0.5 min, teaching, choice, `prob1-V9` f2, **optional**; syllabus 1.2:
"increasing the number of times an experiment is repeated generally leads to better estimates of probability" and
"associate the probability of an event with its long-run, relative frequency"). A relative frequency from a few
trials can be far from the probability; from many trials it is usually closer. The probability is the long-run
relative frequency: what the relative frequency settles to over very many trials. Never asked on a 2015-2026 paper
(no bank part tagged with it), and nothing later in this lesson needs it.
- Model: the estimate from 1000 throws.
- Question: "Three students each throw a drawing pin to estimate the probability it lands point up. Which estimate
  should you trust most? Pick one." 7/20, from 20 throws; 352/1000, from 1000 throws **(right)**; 18/50, from 50
  throws.
- Replies: 20 throws is the fewest, so a few lucky or unlucky throws move the estimate a lot. 50 throws is more than
  20, but 1000 throws gives an estimate that is usually closer still. Right: "Yes. The more trials, the closer the
  relative frequency usually is to the probability."

**`D3` Expected frequency** (1 min, teaching, typed, `prob1-V10`; pack `prob-relative-frequency` "what": "Multiply it
by a new number of trials to get an expected frequency"; past-paper evidence 2017 OL Q1(c)(ii), "Tuesday Babies =
1300 × 0.16 = 208", 5B (0, 3, 5), read, which `skill-tags.json` tags `prob-expected-value`: see open decision 12).
Expected number = probability × number of trials. The cup: 0.25 × 80 = 20 times on its side. It's an estimate: do it
again and you might get 18 or 23, but 20 is what you'd expect on average. It works with an equally likely probability
too: a fair die rolled 300 times, 1/6 × 300 = 50 sixes expected.
- Model: 0.8 × 150 = 120.
- Prompt: "The probability that a seed grows is 0.8. A gardener plants 150 seeds. How many seeds do you expect to grow?
  Give a whole number."
- Note: "Model: 0.8 × 150 = 120. If 187.5 (150 ÷ 0.8), confront it: multiply the probability by the number of trials.
  If 30, they found the seeds that don't grow. 1 line."

**`round-2` Marked round 2** (2 min, practice, Sonnet; box title "Round 2"; invented, so no marks shown). Copybook
first.
1. "The letters of the word BANANA are written on 6 cards, one letter on each. One card is picked at random. Find the
   probability that it shows the letter A. Give a fraction." Model 3/6 = 1/2. (Equally likely things, not labels: the
   C4 idea on a new object.)
2. "A coin is tossed and a die is rolled. Find the probability of a head and a number bigger than 4. Give a
   fraction." Model (H, 5), (H, 6): 2/12 = 1/6.
3. "A bus was late on 18 of the last 60 school days. Find the relative frequency of the bus being late, and use it to
   estimate how many of the next 40 days it will be late. Give a fraction and a whole number." Model 18/60 = 3/10;
   3/10 × 40 = 12.
4. "Two coins are tossed. Eve wins if they match (two heads or two tails). Fred wins if they don't match. Is the game
   fair? Give both probabilities and a conclusion, in one line." Model HH, HT, TH, TT: Eve 2/4, Fred 2/4, so fair.
- Note traps as conditions: "If 1/3 for question 1, they counted the letters B, A, N: confront it, 6 cards, 3 show A.
  If question 4 uses three outcomes (two heads, two tails, one of each) and gets 2/3 against 1/3, confront it: HT and
  TH are two outcomes. If question 4 has no conclusion, it's partly." Ends "Mark each right, partly or wrong, and fix
  what's wrong."

**`before` Habits for the paper** (0.5 min, teaching, `redo: true`, next "I'm ready"). Missed taps come back first.
Two taps, three habits each (about 50 words a tap, under §7's 60).
- Tap 1, listing and outcomes:
  - List in order, row by row, so nothing is missed. Stuck? List some outcomes: a correct start earns marks (2024
    HL Q10(c)(i) scheme: "lists some correct patterns").
  - (1, 4) and (4, 1) are two outcomes. Count the equally likely things, not the labels on them.
  - "How many" wants a whole number. A probability there earns zero (2021 OL Q1(a) scheme, read).
- Tap 2, answers and conclusions:
  - Write P(…) = favourable/total as a fraction first, even if a decimal is asked. 6/14 is fine as it is.
  - After "Is it fair?" or "Which is more likely?", finish with a sentence that has the numbers in it.
  - Work in the copybook; in the box, type the key numbers and the answer.

**`exam` A real exam question** (2.5 min, exam, Sonnet, img `prob1-2020-q5b.webp`). See "The exam".

**Fix reserve, Part 2** (2 min): one fix after the exam marking, by the rule below. Teaching or testing: open decision
11.

**`close` Back to the dice** (1 min, unscored typed). At the start, 7 or 12 was a guess; now it is 6/36 against 1/36.
A fresh case on the same dice:
- Model: total 6: (1, 5), (2, 4), (3, 3), (4, 2), (5, 1), 5/36. Total 11: (5, 6), (6, 5), 2/36. A total of 6 is
  more likely.
- Prompt: "Two dice are thrown and the scores added. Which is more likely: a total of 6 or a total of 11? Name one
  and give both probabilities as fractions."
- Note: "Close, not marked. Model above. If 1/11 each, confront it: 36 equally likely cells, not 11 totals. If 1/36
  for 11, they counted (5, 6) and (6, 5) once: two cells. 2 lines." Then "A quick re-check in a few days will make it
  stick." (art. 6)

## Optional steps (short on time)
| Step | Minutes | Why it can go |
|---|---|---|
| `D2` More trials, a better estimate | 0.5 | Never asked 2015-2026, and nothing later in the lesson needs it (§8's rule). Its fact is a syllabus 1.2 outcome, so skipping it skips a course outcome: open decision 8. |

- **With it:** 29 minutes, teaching 19.5 (67%; 60% on the strict reading), testing 8. **Without it:** 28.5 minutes,
  teaching 19 (67%; 60% strict), testing 8.
- Every other teaching step is asked on a past paper or needed by a later step, so it isn't marked (§8's rule).
  Candidates that fail the rule, for the user: `C1` (the 0-to-1 scale; never asked alone, but the 2018 OL scheme pays
  zero for an answer above 1) and `B1` (the coin tables; `B2` could open on the dice instead, but then no step builds
  a table with help). Making both optional would save 1.5 minutes more.
- No whole skill is optional: each of A, B, C, D keeps its core steps (A2, B2, C3, D1).

## The exam
**2020 HL Q5(b), 5 marks, on `prob1-2020-q5b.webp`.** Bank id `maths-pp-2020-higher-p2-q5`, part "(b)", 5 marks
(bank), the same in the scheme.
- Question, as printed (quoted in the box too, since the picture's text is small on a phone): "A spinner consists of 4
  segments, as shown. Each segment is equally likely to be landed on. Liam, Sorcha and Lee play a game in which the
  spinner is spun twice and the numbers landed on are added together. The result is divided by 3 and the remainder is
  recorded. If the remainder is 0 then Liam wins the game. If the remainder is 1 then Sorcha wins the game. If the
  remainder is 2 then Lee wins the game. Is this a fair game? (i.e. Are all 3 participants equally likely to win?)
  Justify your answer by relevant calculations. Fair Game (Yes / No):" The spinner's segments read 1, 1, 3, 2.
- `say`: "This is 2020 Higher Level, Paper 2, Question 5(b). Answer as you would in the exam: no notes, no hints. Do
  your working in your copybook, then type the key numbers and your answer."
- Box title "2020 Higher Level, Q5(b): 5 marks". One question: "(b) Is this a fair game? (i.e. Are all 3 participants
  equally likely to win?) Justify your answer by relevant calculations. (5 marks)"
- **Model** (scheme): a 4 × 4 table on 1, 1, 2, 3 by 1, 1, 2, 3: sums 2, 2, 3, 4 / 2, 2, 3, 4 / 3, 3, 4, 5 / 4, 4, 5,
  6; remainders 2, 2, 0, 1 / 2, 2, 0, 1 / 0, 0, 1, 2 / 1, 1, 2, 0. "Lee has 6 chances to win. The others only have 5
  chances. It is not a fair game." (16 outcomes: Liam 5/16, Sorcha 5/16, Lee 6/16; checked by script.)
- **Scale read from `exam-images/maths/2020/higher-p2-q5-ms-2.webp`:** "Scale 5C (0, 3, 4, 5). Low Partial Credit: Any
  relevant listing of remainders/sums. High Partial Credit: All remainders listed but no conclusion or incorrect
  conclusion or unsound conclusion."
- **Note draft** (734 characters by `node`; §11's limit is 1,200 with the wrapper and the "mark each one" line, to be
  counted at build): "Exam marking: 2020 HL Q5(b), out of 5. Scale 5C (0, 3, 4, 5): award only 0, 3, 4 or 5.
  Model: 16 equally likely outcomes, the two 1 segments counted separately; remainder 0 in 5, 1 in 5, 2 in 6; Liam
  5/16, Sorcha 5/16, Lee 6/16; not fair. Scheme: 3 for 'Any relevant listing of remainders/sums'. 4 for 'All
  remainders listed but no conclusion or incorrect conclusion or unsound conclusion'. 5 for all remainders, or the
  three counts from a full table, with 'not fair'. A bare 'No' with no calculation: 0, since the question demands
  relevant calculations. If they used 1, 2, 3 once each (9 outcomes, 3 each, 'fair'), that is a relevant listing of
  sums but not all remainders: 3. Say which line they reached and give the score out of 5."
- **Two lines of that note are this outline's reading, not the scheme's** (open decision 3):
  - A bare "No" earning 0: the scheme has no zero-credit line for this part. It follows from "Justify your answer by
    relevant calculations" and from the 5C scale having nothing below 3.
  - The 9-outcome answer (1, 2, 3 once each; 3, 3 and 3; "fair") earning 3: a 3 × 3 listing of sums is "any relevant
    listing", but it does not list all 16 remainders, so High Partial Credit's "All remainders listed" doesn't apply
    (teacher critic agrees).
- **Why this part.**
  - It is entirely on this lesson's skills: the sample space of two spins (B), favourable over total for each player
    (C), and 4 × 4 = 16 (A). The bank tags it `prob-sample-space` primary and `prob-equally-likely`.
  - Higher Level, scheme image present, one answer box, 5 marks (§12, under 12). The maths bank has no `offSpec` field;
    the 2027 rule rests on `maths-exam-info.js` ("Maths keeps its current specification").
  - Its crop is clean: `exam-images/maths/2020/higher-p2-q5-2.webp` holds (b) alone.
  - **Not walked anywhere else.** The packs walk 2020 HL Q5(a)(i) (`prob-conditional.js`) and (a)(ii)
    (`prob-independence-test.js`); older lessons `L15.json` and `L16.json` use (a)(i) and (a)(ii). Part (b) appears only
    as the source of a learn tip in `B66.json` ("Finish with a conclusion…"), which `before` and `C6` repeat. **The
    2020 HL Q5(b) citations in this outline (C6's source, the misconception table) are for the user only and must
    never go into a step's note** (§12's test).
- **Every other HL part tagged with these skills fails.** `skill-tags.json` (counted 2026-12-14) tags 20 different
  Higher Level parts with at least one of the four skills; 10 have one of them as the main skill: the exam's own part and these 9, each ruled out:
  - 2015 HL Q1(a): a drawn 36-cell W/L table, 10C (0, 4, 8, 10) (`exam-images/maths/2015/higher-p2-q1-ms-2.webp`).
  - 2015 HL Q1(b)(i), (ii): one 10C scale shared with (ii), three losses in a row, which is `prob-independent`
    (Probability 2). And `prob-equally-likely`'s learn example (two dice, sum 9 or more, 5/18) is its (b)(i) already.
  - 2024 HL Q10(c)(i): counting only, 5B (0, 2, 5), and its crop prints (ii) and (iii). Used as `A4` instead.
  - 2026 HL Q5(b)(i), (ii): one 10D (0, 2, 5, 8, 10) scale shared by (i), writing a circle's equation from dice values
    (`circ-eq-centre-radius`, maths8), and (ii), 6 × 6 × 6 = 216 (`exam-images/maths/2026/higher-p2-q5-ms-1.webp`). Not
    entirely on the skill. 2026 HL Q5(b)(iii), (iv) (15 marks, circles tangent to the axes) fails the same way and on
    marks; its scheme (`-ms-2.webp`) was not opened.
  - Ruled out from the bank entry only (scheme images not opened): 2018 HL Q3(a)(i), 15 marks, over §11's 12; 2016 HL
    Q5(a)(i), a drawn listing, and the rest of Q5 is independence; 2017 HL Q9(f) and 2022 HL Q10(d), probability
    inside trigonometry and inside an nCr question.
  - The other 10 carry these skills only as secondary tags, with another skill as the main one (independent events,
    expected value, nCr, arrangements, first success, prime factors), so none is "entirely on the skill": 2016 HL
    Q5(a)(ii), Q6(a), Q6(b); 2018 HL Q3(a)(ii); 2023 HL P1 Q9(a); 2023 HL Q1(a), Q1(c); 2024 HL Q6(c); 2024 HL
    Q10(c)(ii), (iii); 2026 HL Q10(b).
- **A different case from every worked example** (§5, §17.2): the worked and half-done tables are two ordinary dice
  (B2, B3, C3, C6), a coin with a die and a coin with a spinner numbered 1 to 4 (B1), and counters 1, 2, 2 (C7); the
  exam's spinner has a repeated number, is spun twice, and its totals are sorted by remainder between three players.
  No earlier step shows the exam's spinner, cites 2020 HL Q5, or uses remainders in a game. No worked example's model answer
  would score on (b). **Honestly:** C4 and `round-2` question 1 teach the idea the exam needs (count equally likely
  pieces, not labels), and C7 (counters 1, 2, 2) practises a repeated value in a two-stage table with a fair-game
  conclusion. That is the guided practice art. 13 asks for, on counters, two players and even against odd; it makes
  the exam easier for a student who did the lesson (open decision 6).
- **Guided practice first** (art. 13): tables of two experiments (B1-B3, `round-1`), favourable over total (C2, C3,
  C5), a fair-game conclusion (C6, C7, `round-2` question 4).
- **Its weakness:** 5 marks is a short ending (2.5 minutes, a guess that could be double for a 4 × 4 table), and 2020
  was a 25-mark-question paper; 2025 and 2026 Section A questions are 30 marks. The question type is still set. See
  open decision 1.

## The 15-minute version (15 minutes; teaching 11, or 9 strict; not built)
1. `intro` (0.5), `check-2` remainders (0.5).
2. Hook `A0` (1).
3. Teach (7 min, then `before`): `A2` multiply the stages, `prob1-V2` f2 (0.5); `B2` the two-dice table (0.5); `B3`
   ordered pairs (1); `C2` events, P( ) and #E/#S, the formula itself (0.5); `C3` two dice, half-done (1); `C4` equally likely things (0.5); `C6` the fair-game worked example and choice
   (1); `C7` a fair game, half-done (1); `D1` relative frequency (1). Plus `before` (0.5).
4. The exam, 2020 HL Q5(b) (2.5), one fix (2), `close` (1).
- Total 15: teaching 11 (intro 0.5, hook 1, the nine teaching steps 7, `before` 0.5, the fix 2), testing 3 (check
  0.5, exam 2.5), close 1. **Teaching 73%, or 9 of 15 (60%) if the fix after the exam counts as testing.**
- No marked round: the minutes go to teaching what the exam tests. Every idea the exam needs is taught first:
  multiplying (A2), the table and ordered pairs (B2, B3), favourable over total (C2, C3), counting equally likely pieces
  (C4), what fair means and the conclusion (C6, C7), and remainders (`check-2`).
- It drops listing (A1), codes (A3, A4), the coin tables (B1), the scale (C1), the cards (C5),
  more trials (D2), expected frequency (D3) and both rounds. D1 stays as the one taste of relative frequency.

## The 5-minute version (5 minutes; teaching 4, or 2 without the fix; not built): one idea, one check
1. `intro`, one line (0.5).
2. Teach one idea, favourable over total, with `prob1-V5` f1 (1.5 min): C2's formula line, P(E) = #E / #S when every
   outcome is equally likely, then the worked P(7) = 6/36 on the table, with ordered pairs carried only by the
   picture's red and blue labels (0.5); then `C3`'s half-done total of 4 (1).
3. One question that checks transfer, not copying (1 min, typed, Haiku): "Two dice are thrown and the scores
   multiplied. Find the probability that the product is 6. Give a fraction, like 3/8." Model (1, 6), (6, 1), (2, 3),
   (3, 2): 4/36, which is 1/9 (checked by script). It applies the table and ordered pairs to a product, which was
   never shown.
4. One fix (2 min) if it's wrong.
- Total 5: teaching 4 (intro 0.5, teach 1.5, fix 2), testing 1 (the question). Without the fix, teaching 2 against
  testing 1. No opening check: it would cost the half-minute that keeps teaching ahead without the fix.

## Branches that apply anywhere
- Distress: stop the lesson (art. 28). Pushback on a correct fact: Bear holds it (art. 33).
- "I used my calculator": fine; Bear asks for the numbers it gave, since he can't see it.
- Level (not built): all four skills are Junior Cycle. Counting, sample spaces and equally likely outcomes are
  examined at both levels; relative frequency only at Ordinary Level (2017). OL and HL take the same lesson. An OL
  ending, if one is wanted: 2026 OL Q2(a)(ii), (iii), 5 marks (bank; scheme not yet read).

## Fix rule, by kind of mistake (art. 16)
- **Didn't know it:** teach it: two or three lines aimed at the gap, with the step's picture, then one check worded
  differently (a new number, never the same question).
- **Misconception** (any row in the table below): confront it by name, show why it fails using the picture (the
  table, the boxes, the counters), give the right idea, then one check worded differently.
- **Couldn't recall** (got it right earlier in the lesson): no re-teaching; a nudge, and it comes back in the next
  round or the re-check.
- **Exam technique** (knew it, wrote what the scheme doesn't pay): name the marks lost and the scheme line:
  - no conclusion after "Is it fair?": high partial credit only (2020 HL Q5(b) scheme);
  - a probability given where a count was asked: zero (2021 OL Q1(a) scheme, Zero Credit: "Answer as a probability",
    read);
  - a bare percentage with no working: one mark off (2017 OL Q1(a)(ii) scheme, special case "51%" without work,
    "Full Credit -1", read). Habit: write favourable/total first, then convert.
- **Slip** (one wrong total in a table, an arithmetic slip): point it out once; ignore unless it repeats. Maths
  schemes take a slip off within the scale, so say what it would cost.
- One mistake is a hint, two a pattern (art. 19). A student who gets B3, C3 and `round-1` question 4 wrong has
  ordered pairs wrong, not probability: fix the root (art. 15), with `prob1-V5` f2.
- Copybook: Bear can't see it. If a typed answer is wrong, he asks for the line before the answer (the multiplication,
  the count, the fraction) rather than guessing where it went wrong.

## Misconceptions targeted, with their refutations
There are no maths point MCQs and no Chief Examiner's Report in the repo (`01-candidates.md`), so every source is a
scheme line (read on its image), a pack's text, the novice critic, or a guess. "Confirmed" means the novice critic
said they would hold the belief.

| Misconception | Source | Refutation (what Bear shows) | Where |
|---|---|---|---|
| Add the choices at each stage instead of multiplying | 2022 OL Q3(b)(i) scheme: "Treats as 3 + 4 + 5" earns partial credit only; 2021 OL Q1(a) scheme: "4 + 4" low partial (both read) | `prob1-V2` f2: every colour meets every size, 3 + 2 = 5 struck through | A1, A2, B1, `round-1` 1 |
| Places and choices swapped: a code of n places with k choices is k × n, or n × n × … (125 for five lights with 3 colours) | guess | A3's warning before the question; `prob1-V3`: one box per place, the choices inside | A3, A4, `round-1` 3 |
| Give a probability when a count is asked | 2021 OL Q1(a) scheme, Zero Credit: "Answer as a probability" (read) | "How many" wants a whole number | `before`, fix rule |
| Listing without an order, so outcomes are missed or repeated | pack `prob-sample-space` example: "Do one row at a time so none are missed" | `prob1-V2` f1, `prob1-V4`: row by row | A1, B1, `round-1` 2 |
| Every total of two dice is equally likely (the eleven totals) | guess (the hook); confirmed | `prob1-V5` f1: six 7s, one 12 | A0, B2, C3, `close` |
| (1, 4) and (4, 1) are the same outcome ("it's the same two numbers") | equal likelihood; the 2018 OL Q1(a)(ii) scheme counts both orders, (6 + 2)/36 (read); confirmed | `prob1-V5` f2: total 2 has one cell, total 3 has two; two cells, red and blue dice | B2, B3, C3, `round-1` 4, `close` |
| Divide by the number of different results (11 totals, 2 colours, 3 letters) instead of the equally likely outcomes | guess; confirmed (two colours give 1/2); the 2020 HL Q5(b) scheme lists segment 1 twice (outline only) | `prob1-V7`: name every counter | C3, C4, `round-2` 1, exam |
| A repeated value counts once (1, 2, 2 treated as 1, 2) | guess; confirmed (the 9-outcome spinner answer) | `prob1-V11`: three counters, nine cells | C7, exam |
| A probability can be more than 1 | 2018 OL Q1(a)(ii), (iii) schemes: Zero Credit for "Probability > 1, without work" (read) | `prob1-V6`: 1.2 is off the scale | C1 |
| A probability is written "1 in 6" and that's different from 1/6 | novice critic | C1: "1 in 6" means 1/6 | C1 |
| Fair means each player has as many winning results (totals, remainders) as the others | learning critic: the exam's own trap (one remainder each) | C6 option 2's reply: the totals are not equally likely, the 36 cells are | C6, C7, exam |
| A table with no conclusion answers "Is it fair?" | learn tip B66; 2020 HL Q5(b) scheme: "All remainders listed but no conclusion" is high partial credit (outline only) | C6 option 1's reply | C6, C7, `before`, exam |
| Relative frequency is successes over failures | guess | `prob1-V9` f1: divide by all 120 throws | D1 |
| A bare answer with no fraction shown first | 2017 OL Q1(a)(ii) scheme (read): Low Partial Credit needs #(E) or #(S) "shown in fraction format"; "51%" without work is "Full Credit -1"; confirmed (the decimal) | D1: write the fraction first, then convert | C2, D1, `before` |
| Expected frequency is guaranteed, or is trials ÷ probability | guess; confirmed ("expect 20 means it will be 20") | `prob1-V10`: "about 20: it could be 18 or 23"; multiply | D3, `round-2` 3 |
| A fraction must be simplified to earn the marks | guess; the schemes accept 6/14 and 10/36 | check-1's closing line; C3, C5 notes accept them | check-1, C3, C5, `before` |

## Analogies, and facts not in the sources (for the user, §4)
- **Analogies used:** none beyond drawing devices. The box per place (`prob1-V3`) makes no fact claim. Listing uses
  the sample-space table, not a branching list, so nothing looks like Probability 3's tree diagram.
- **Facts used and where they come from.** There is no `content/maths/`; `maths-content.js` maths20 has only the
  addition, conditional, binomial and expected-value rules. Version 1 said the scale and "more trials" were in no
  source; that was wrong.
  - **In the syllabus** (`spec-syllabus.pdf`, strand 1.2): "probability is a measure on a scale of 0-1" (C1); "estimate
    probabilities from experimental data" (D1); "increasing the number of times an experiment is repeated generally
    leads to better estimates of probability" and "associate the probability of an event with its long-run, relative
    frequency" (D2). **Caveat:** these lines sit in the Foundation level table. The OL and HL tables don't repeat them;
    the syllabus says instead that "knowledge of the content and learning outcomes at the corresponding level in the
    Junior Certificate Mathematics syllabus is assumed". The Junior Certificate syllabus is not in the repo, so that
    it holds the same lines is an inference. Whether a syllabus line counts as a source under §4 is open decision 7.
  - **Still in no source**, each needing a line in the pack's learn text before build: 0 means impossible, 1 certain,
    1/2 an even chance (C1); a probability can be a fraction, a decimal or a percentage, and "1 in 6" means 1/6 (C1);
    what an event and P( ) are (C2); a fair die means every face is equally likely (C2; papers do say "fair,
    standard, six-sided dice", 2018 OL Q1(a)); at random means every item is equally likely to be picked (C4); a fair
    game means every player is equally likely to win (C6; only the 2020 question's words and the `prob-sample-space`
    pack's "used to decide whether a game is fair" say it); expected frequency is "about", an average, not exact
    (D3).

## Ids used (checked in the repo, 2026-12-14)
- Lesson `maths-probability-1`: not in `lessons/index.js` (0 hits). Chapter `maths20` in `skills.json`.
- Skills: `prob-counting-principle`, `prob-sample-space`, `prob-equally-likely`, `prob-relative-frequency` (all JC,
  syllabus 1.1-1.3, chapter maths20). Direct prerequisites: `prob-sample-space` needs `prob-counting-principle`;
  `prob-equally-likely` needs `prob-sample-space` and `num-fractions`; `prob-relative-frequency` needs `num-fractions`.
  **No skill id exists for remainders** (`check-2`); `skills.json` has no division-with-remainder skill.
- Packs read: `maths-skills/prob-counting-principle.js`, `.more.js`; `prob-sample-space.js`, `.more.js`;
  `prob-equally-likely.js`, `.more.js`; `prob-relative-frequency.js`, `.more.js`. Learn whiteboards
  `pipeline/requirements/maths/learn/out/B66.json` (counting, sample space, relative frequency) and `B67.json`
  (equally likely).
- **Past parts already walked** for these skills (packs and `pipeline/requirements/maths/lessons/out/L15.json`,
  `L16.json`, `N23.json`, `N42.json`; N23 and N42 opened for version 2: N23 cites 2017 OL Q1(a)(i) and (a)(ii), N42
  cites (a)(ii)), none used here: 2015 OL Q1(a), (b)(i), (ii); 2020 OL Q1(a)(i); 2016 OL Q1(a)(ii); 2017 OL Q5(b);
  2018 OL Q1(a)(i), (a)(iii); 2023 OL Q10(c)(i), (c)(ii); 2017 OL Q1(a)(i), (a)(ii).
- Bank parts used, with images (all present, `ls` 2026-12-14):
  - `maths-pp-2020-higher-p2-q5` (b), 5 marks: crop `exam-images/maths/2020/higher-p2-q5-2.webp` (996 × 378), scheme
    `exam-images/maths/2020/higher-p2-q5-ms-2.webp` (read). The exam.
  - `maths-pp-2024-higher-p2-q10` (c)(i), 5 marks: paper `exam-images/maths/2024/higher-p2-q10-4.webp`, scheme
    `exam-images/maths/2024/higher-p2-q10-ms-2.webp` (read). `A4`.
  - `maths-pp-2024-ordinary-p2-q2` (b), 5 marks: paper `exam-images/maths/2024/ordinary-p2-q2-1.webp`, scheme
    `exam-images/maths/2024/ordinary-p2-q2-ms-1.webp` (read). `C5`.
  - Scheme lines cited in teaching and habits, read on their images for version 2: 2015 HL Q1 (`higher-p2-q1-ms-2`),
    2017 OL Q1 (`ordinary-p2-q1-ms-1`, `-ms-2`), 2018 OL Q1 (`ordinary-p2-q1-ms-1`), 2021 OL Q1 (`ordinary-p2-q1-ms-1`),
    2022 OL Q3 (`ordinary-p2-q3-ms-2`), 2024 HL Q6 (`higher-p2-q6-ms-2`). Paper pages read: 2017 OL Q1, 2018 OL Q1.
  - Read to rule out: `maths-pp-2015-higher-p2-q1` (`exam-images/maths/2015/higher-p2-q1-1.webp`,
    `higher-p2-q1-ms-1.webp`, `-ms-2.webp`); bank entries for 2016 HL Q5(a)(i), 2017 HL Q9(f), 2018 HL Q3(a)(i), 2022
    HL Q10(d).
  - **Not opened:** 2023 OL Q10 and 2026 OL Q2 schemes; 2026 HL Q5 `-ms-2.webp`.
- New, not yet in the repo: visual ids `prob1-V1` to `prob1-V12`, the `prob-` CSS classes,
  `lessons/img/prob1-2020-q5b.webp`.

## Content errors and gaps found on the way (to fix at source after sign-off)
- **`prob-equally-likely` learn example is a real past part.** Its "two dice, sum 9 or more, 5/18" (pack and `B67.json`)
  is the same problem as 2015 HL Q1(b)(i), but the pack presents it as an invented example. Harmless, but a
  student who read the learn page has seen that part.
- **`B66.json` misplaces the 2017 OL "fraction" line.** The tip "Show the probability as a fraction first. A
  percentage on its own loses a mark." cites 2017 OL Q1(a)(i) for "Answer must be shown in fraction". On the image
  (`ordinary-p2-q1-ms-1.webp`) the line is under (a)(ii), as the Low Partial Credit condition. The mark lost is the
  special case "51%" without work, "Full Credit -1".
- **2017 OL Q1(a)(i) is mistagged.** `skill-tags.json` tags it `prob-relative-frequency` (main skill), and B66 uses it
  for "write the subtraction". It is a subtraction, 65909 − 32290 = 33619. So relative frequency has one real past
  part, 2017 OL Q1(a)(ii), not two.
- **`B66.json` misplaces "Probability > 1, without work".** It cites 2018 OL Q1(a)(i); the line is under (a)(ii) and
  (a)(iii) (`ordinary-p2-q1-ms-1.webp`). `B67.json` cites (a)(ii) correctly.
- **`B67.json` misplaces "Prime Number identified".** It cites 2018 OL Q1(a)(ii); the line is under (a)(iii), the
  prime-total part.
- **Expected frequency sits in two lessons' skills.** D3 teaches "probability × trials" under
  `prob-relative-frequency` (the pack's own "what"), but its one past part, 2017 OL Q1(c)(ii), is tagged
  `prob-expected-value` (Probability 4). Open decision 12.
- **The facts listed under "Still in no source"** are missing from the maths sources.
- **No remainder skill** in `skills.json`, though 2020 HL Q5(b) needs one.
- **`prob-relative-frequency` has no Higher Level part 2015-2026** (pack `exam.higher.byYear` all 0) and one real OL
  part (above), already walked. Not an error; it means the chapter test (§19) must test it with a new question.
- **2024 OL Q2(a) scale reads "10C (0, 4, 5, 10)"** (`ordinary-p2-q2-ms-1.webp`): the gap between 5 and 10 is
  unusual for a C scale. Probably as printed; worth a second look before any lesson uses (a).
- The pack's `how.higher` for `prob-counting-principle` lists 2016, 2018, 2023 and 2024; `skill-tags.json` also tags
  2026 HL Q5(b) with it (its `byYear` stops at 2025). And its 2023 part is Paper 1 Q9, as a secondary tag. Not
  wrong, just short of 2026.

## Needs that don't exist yet
- The 12 visuals, the `prob-` classes in `bear-chat.css` (dark-theme colours, version bumps) and the exam crop copy.
- A registry entry: `LESSONS["maths-probability-1"] = { subject: "maths", title: "Probability 1: Outcomes and chance",
  chapter: "maths20", minutes: 29, … }`, first of the Probability series (§16). Whether the maths subject page shows
  Lesson tiles (`withLessonTile`) has not been checked.
- Voice: every line recorded with Imogen once the text is agreed.
- `tests/lessons.test.cjs` has no maths case and was not run (there is no build). Whether it accepts a scale-marked
  exam note ("out of 5" with no mark points to add) is not checked.

## Open decisions for the user
1. **A 5-mark ending.** 2020 HL Q5(b) is the only clean Higher Level part on these skills (see "The exam"). It takes
   about 2.5 minutes. Keep it (default)? Or end on two boxes from different papers, for example 2024 HL Q10(c)(i) then
   2020 HL Q5(b)? That breaks "one real exam question" and needs a new `A4`.
2. **An Ordinary Level part in the teaching.** `C5` is 2024 OL Q2(b), done alone. §12 says Higher Level parts until
   the level question (§18) is settled, but no unused HL part does favourable over total on its own. Keep the OL part
   (default), or replace it with an invented question in the same style?
3. **How the exam is typed and marked.**
   - The working is a 4 × 4 table in the copybook. Default: full marks for the three counts (5, 5, 6 of 16) and "not
     fair", since "all remainders listed" can't be typed sensibly in 500 characters. Or ask the student to type the
     16 remainders row by row (about 60 characters), closer to the scheme? The printed question isn't changed either
     way; telling the student to "give the count for each player" would be a hint.
   - The 9-outcome answer (each count 3, "fair"): 3 (default; it lists sums but not all remainders, so only "any
     relevant listing" fits), or 4 (reading it as "unsound conclusion")?
   - A bare "No" with no working: 0 (default; the question demands relevant calculations, though the scheme has no
     zero line)?
4. **Scale marking in notes.** §10 says list mark points word for word and make them add up to N. Maths parts are
   marked on scales (5C, 5B, 10D). This outline quotes the scale and its partial-credit lines, tells Bear the only
   scores allowed, and asks for a score out of N. Should §10 gain a maths line saying so?
5. **Remainders in `check-2`.** A prerequisite of the exam, not of the four skills, and it has no skill id. Keep it
   (default; it now asks the harder case, 2 ÷ 3), or swap it for fraction to decimal (`num-decimal-fraction`, OL) and
   trust the exam's own wording?
6. **How close the practice gets to the exam.** C4 and `round-2` question 1 teach "count equally likely pieces, not
   labels". New step C7 goes further: a repeated value (counters 1, 2, 2) in a two-stage table, with a fair-game
   conclusion. That is guided practice (art. 13), but the exam's repeated 1 is then less of a test. Keep both
   (default), drop C7 (and with it the fair-game fade, the learning critic's must), or cut `round-2` question 1?
7. **Sources for the facts above** (§4). Two questions:
   - Does a line in the syllabus PDF count as a source, given the Foundation-table caveat (default: yes, and the
     line is also added to the pack's learn text)?
   - For the facts in no source: add them to the packs' learn text first (default), or drop them where possible
     (say "estimate" instead of "about" in D3)?
8. **Optional steps.** Only `D2` meets §8's rule, and it teaches two syllabus outcomes that no paper has asked
   2015-2026. Keep it optional (default; a student short on time skips a course outcome), or make it core? And also
   mark `C1` and `B1` optional (saves 1.5 more minutes; B1 is the only step that builds a table with help)?
9. **"Fair"** is taught only as "every player equally likely to win", from the question's wording. The syllabus puts
   "explore the issue of fair games" with expected value (OL 1.2), and Probability 4 will define a fair game that way.
   Should this lesson add one line saying the word gets a second meaning later, or leave it to Probability 4?
10. **Level.** The lesson is Junior Cycle content, taught the same to OL and HL, ending on an HL part. An OL student
    meets an HL exam ending. Same lesson for both (default), or an OL ending for OL students (not built)?
11. **How to count the fix after the exam.** LESSONS.md §6 counts "the fix reserve" as teaching and "the marking and
    its fixes" as testing, and the Part 2 fix is both. This outline reports both (67% and 60%). Which should §6 say?
12. **Expected frequency: here or in Probability 4?** D3 teaches it, as the `prob-relative-frequency` pack does. Its
    only past part (2017 OL Q1(c)(ii)) is tagged `prob-expected-value`, Probability 4's skill. Keep D3 here and note
    in the series plan that Probability 4 must not teach "probability × trials" again (default; the series plan is
    not changed without you), or move it to Probability 4?

## Series renumbering (2026-12-14)
The series plan was reordered after this outline was written (series.json). References were remapped by lesson
title: arrangements are now Probability 5 (were 2), combining events and independence Probability 2 (were 3), tree
diagrams Probability 3 (were 4), expected value and fair games Probability 4 (were 5). Nothing else changed.

## Critique log (stage 2)
Three critics read version 1 on 2026-12-14: a learning scientist (17 findings), a Leaving Cert maths teacher (18) and
a novice student (19): 54 findings, 12 of them "must". Every factual claim acted on was re-checked against the repo
first; where a critic's claim did not hold, the row says so. "v1" ids are version 1's; v1's C3, C4, C5 are now C4, C5,
C6, and v1's C2 is now C2 and C3.

**Recounts.** All three critics recounted v1 at 26.5 minutes, teaching 17 (64%), and agreed the sums held. Version 2
recounts at 29 minutes, teaching 19.5 (67%), or 17.5 (60%) with the fix after the exam counted as testing, or 15.5 of
25 (62%) without either fix. All guesses at §6's rates; nothing timed.

### Learning scientist
| # | Sev. | Step | Finding | What changed, or why not |
|---|---|---|---|---|
| L1 | must | v1 C5, `round-2` 4, exam | Fair-game questions never go through the fade; repeated values in a two-stage table never practised with help; C5 carries three ideas in 0.5 min | Added `C7`, half-done, the critic's counters 1, 2, 2 game (5/9 against 4/9, checked by script), with its trap note. C6 is now counted at 1 minute. Closeness to the exam flagged in decision 6 and open decision 6. |
| L2 | must | v1 C2 | Four new things in one step; "event" and P( ) undefined | Split into `C2` (event, P( ), #E/#S on one die, choice: bigger than 4, 2/6) and `C3` (two dice, closes the hook, half-done total of 4). |
| L3 | must | 15-minute version | Tests the fair game and remainders without teaching them; under half on the strict reading | Rebuilt: no marked box; adds C6, C7, `check-2` and `before` (and C2, since the split put the formula there). 15 minutes, teaching 11 (73%) or 9 strict (60%). |
| L4 | should | A3/A4, C2/C4 | The fade runs backwards | A3 is worked then half-done ("4 × _ × _"); A4 is alone with no starting box. C3 is half-done (Bear gives (1, 3)); C5, the cards, is alone with no list. |
| L5 | should | B1-B3 | The student never builds a sample space with help | B1 is now worked then half-done (typed, 1 min): write the T row of a coin-and-spinner table. Merged with T5 and N1. |
| L6 | should | `check-2` | 11 ÷ 3 doesn't practise a remainder when 3 doesn't go in | Now "remainder when 2 is divided by 3", options 0, 2, 1, the critic's reply, same closing on all three. |
| L7 | should | A3, `before` | Two traps confronted only after the fact | A3 says the places-and-choices rule before its question, with a different example (6 × 6) so it doesn't give A3's answer away. `before` has "'How many' wants a whole number. A probability there earns zero." |
| L8 | should | v1 C5, misconception table | "Fair means someone can win" is an unlikely belief; the real trap is unnamed; the right option is the only long one | Row replaced with the critic's. C6 options are similar in length: one with no conclusion, one with the right conclusion for the wrong reason (6 totals against 5), whose reply names the idea. |
| L9 | should | C, D terms | event, P( ), trial, experiment, at random undefined; "fair die" breaks one-name-one-thing | Defined on first use: experiment (B1), event and P( ) (C2), fair die (C2), at random (C4), trial (D1). C6 says the fair-game meaning is the only one in this lesson and that a fair die means something else. |
| L10 | should | D1 | Question uses the worked case's cup | Question is now the critic's drawing pin (70 of 200). |
| L11 | should | 5-minute version | Teaches three ideas; teaching only equals testing without the fix | One idea, favourable over total, on V5 f1 with ordered pairs only in the picture; B2 dropped; product-is-6 question kept. Opening check dropped too, so without the fix teaching is 2 against testing 1. |
| L12 | should | Length table | A4 and C4 under-timed; error direction not shown | Not re-timed at 0.5 a mark: they are typed steps with a one-line answer, and §6 keeps the per-mark rate for the exam. The table now gives the 2.5-each figure (about 32 minutes), the copybook figure (about 34), and says the error runs low. Offers one timed play-through. |
| L13 | minor | B2 | "2" reply defers to B3 | Reply now stands alone, with the critic's wording. |
| L14 | minor | checks, A1 | Wrong replies don't say why; check-1 primes "simplest form" | Every wrong reply has a reason. check-1 asks "Which fraction is equal to 12/16?"; its closing says either form earns the marks. A1's numbers changed (N3), so the 8 distractor became 4, "counts the fillings and forgets the bread". |
| L15 | minor | D1 note | Calls 0.35 alone right while citing "must be in fraction" | The citation was wrong (T1). 0.35 stays right, as the 2017 scheme gives full credit without work; the note adds a one-line habit. Not tagged [partly]. |
| L16 | minor | `before` | About 90 words in one tap | Two taps of three habits, about 50 words each. |
| L17 | minor | A3 title, D2 | Title implies an untaught contrast; D2 held but counted | A3 renamed "The same choices at every place", with one line that no-repeat codes are Probability 5. D2 is now sourced (T3), so the default totals include it. |

### Leaving Cert maths teacher
| # | Sev. | Step | Finding | What changed, or why not |
|---|---|---|---|---|
| T1 | must | D1 note, misconception, fix rule | 2017 OL "fraction" line misread: it is (a)(ii), a Low Partial condition; the paper asked for 2 decimal places; the penalty is "51%" without work, F* −1 | Confirmed on `2017/ordinary-p2-q1-ms-1.webp` and the paper page. D1 accepts 70/200, 7/20 and 0.35; asks for the fraction then the decimal, so a decimal is asked once. Misconception now "a bare answer with no fraction shown first". Fix rule quotes the special case. Logged under Content errors. |
| T2 | must | B3, misconception | 2024 HL Q6(c) scheme says the opposite ("Accept … unordered or ordered") | Confirmed on `2024/higher-p2-q6-ms-2.webp`. B3 now rests on equal likelihood (total 2 one cell, total 3 two) and the 2018 OL Q1(a)(ii) scheme's (6 + 2)/36 (read); 2015 HL Q1(b)(i)'s 10/36 also read. 2024 HL Q6 dropped from both places. |
| T3 | must | D2, facts list, optional table | Syllabus 1.2 states D2's fact | Confirmed in `spec-syllabus.pdf`, with a caveat the critic didn't give: the lines are in the Foundation table, and the "assumed" sentence points to the Junior Certificate syllabus, which isn't in the repo. Cited with the caveat; "hold the step" dropped; "long-run relative frequency" used in D2; D2 stays optional by §8's rule, with the trade-off in open decision 8; sourcing question in open decision 7. |
| T4 | should | C5 reply, `before` | Right reply implies counts must become probabilities | C6's right reply is the critic's: counts out of the same 36 do the job. Option 1's reply says the conclusion is the only thing missing and costs the last mark. |
| T5 | should | B1, C1 | Pictures print the answers | B1's picture has no ring or head count, and B1 is now a half-done table (L5). C1's picture strikes 1.2; the question keeps 5/4. B3 asks total 9, which V5 f2 doesn't ring. |
| T6 | should | C2, D1, `before` | The marks-earning fraction line is never taught | C2 gives P(E) = #E / #S in plain text and says the fraction line earns marks (2015 HL Q1(b) "Favourable outcomes identified", read). D1 and `before` say write the fraction first. |
| T7 | should | A1 | A branching list is a third model and looks like a tree diagram | V2 f1 is now the lesson's table (3 colours down, 2 sizes across). 2021 OL Q1(a)'s 10C lines (read) cited in A2 as the evidence for the adding trap. |
| T8 | should | exam note, open decision 3 | Scores outside 0, 3, 4, 5 possible; bare-No line is an inference | Note says "award only 0, 3, 4 or 5"; the bare-No line is labelled the outline's reading; open decision 3 gives the 9-outcome reasoning. Note now 734 characters. |
| T9 | should | Length table | Post-exam fix should count as testing too | Both readings reported everywhere; open decision 11 added. C6 counted at 1 minute. |
| T10 | should | D3, series | Expected frequency's past part is tagged Probability 4's skill; "fair die" second meaning | Confirmed: 2017 OL Q1(c)(ii) tagged `prob-expected-value`; scheme read (1300 × 0.16 = 208, 5B (0, 3, 5)). Cited in D3. `series.md` doesn't exist and the series plan isn't changed without the user, so this is open decision 12 and a Content errors line. "Fair die" defined once in C2; the one-meaning rule now covers "a fair game" only. |
| T11 | should | 15-minute version | Conclusion habit and remainders not taught | Same rebuild as L3: `before`, `check-2`, C6 and C7 are in. |
| T12 | minor | The exam | "Every other HL part fails" overclaims | Recounted from `skill-tags.json`: 20 HL parts, 10 as the main skill (the exam's own part and 9 ruled out in the list), 10 secondary only, now listed by name. The critic's 23 and 13 didn't match my count. |
| T13 | minor | A4 | Quote drops a printed sentence | Quoted in full. |
| T14 | minor | A1 | "8 guesses" reply | A1's numbers changed (N3); every reply now gives its cause. |
| T15 | minor | intro, ids | Figures slightly off | Recounted: equally likely on the OL paper in 10 of 12 years 2015-2026; counting principle on the HL papers in 5 years (4 as main skill; 2023 is P1, secondary). "Paper 2 unless marked P1" in the citation rules. Direct prereqs stated. Branches line says relative frequency is OL only. |
| T16 | minor | C3, misconception table | Citing the exam's own part risks the §12 test | Every 2020 HL Q5(b) citation is marked "outline only" and the exam section says it must never go into a note. |
| T17 | minor | Content errors | More source errors in the learn tips | Checked each. B66's 2017 (a)(i) and 2018 (a)(i) citations and the 2017 (a)(i) tag are wrong, as the critic said: logged. The critic's other claim, that B66 cites 2018 (a)(i) for "Probability > 1", is right for B66; B67 cites (a)(ii), which is correct. Found one more: B67's "Prime Number identified" belongs to (a)(iii). Logged. |
| T18 | minor | Not checked | Files the critic didn't open | Opened N23 and N42 (both cite 2017 OL Q1(a); N23 both parts), checked the crop is 996 × 378, and read 2017 OL `-ms-2`. Still not opened, and listed as such: 2023 OL Q10 and 2026 OL Q2 schemes, 2026 HL Q5 `-ms-2`. |

### Novice student
| # | Sev. | Step | Finding | What changed, or why not |
|---|---|---|---|---|
| N1 | must | B1, V4 | Question repeats the worked case and the picture prints the answer | B1's question is now a different pair (coin and spinner 1-4), half-done; V4 has no ring or label. |
| N2 | must | v1 C4, V8 | Rings and Bear's start give the cards away | V8 has no rings; C5 is done alone with no starting list (L4). |
| N3 | must | A1, A2 | Same answer as the worked case; "with ham, cheese or egg" ambiguous; no worked three-stage case before the hoodie | A1 is now 2 breads × 4 fillings = 8, "one bread and one filling", distractors 6 (adds) and 4 (forgets bread). A2's say and V2 f2 add a worked third stage (6 cases × 2 chargers = 12). |
| N4 | must | C1, V6 | Picture gives the answer; fact unsourced; "1 in 6" belief | V6 strikes 1.2, the question asks 5/4. The 0-1 scale is now cited to syllabus 1.2 (T3). C1 adds "'1 in 6' means 1/6". Not added: "odds like 5 to 1 are not used here", since no source in the repo says so. |
| N5 | must | v1 C5 | Pick-the-long-one; the student never counts | Options are similar in length (L8), and the counting and the conclusion are done by the student in new step C7 (L1). Kept C6 as a choice rather than making it typed, since C7 now does the typed work. |
| N6 | must | A4, C4 prompts | Pattern not defined; extra demand added; A4 is A3 again | A4's prompt has the printed sentence on patterns and its example; "and the multiplication" removed (the note asks for it only if wrong). A4 is now done alone, after A3's half-done. C5's prompt already carried its paper's facts. |
| N7 | should | B2, B3 | B2 doesn't stand alone; "(B3 says why)"; B3 gives no proof | B2's question names red and blue dice and the 36 outcomes. Reply stands alone (L13). B3 adds the proof: total 2 has one cell, total 3 has two. |
| N8 | should | B1, C2 vocabulary | Words used before they are defined | As L9. "Favourable" is defined with #E / #S in C2. |
| N9 | should | A0, C2 | The hook's belief isn't named until C2 | All three B2 replies end with a line looking back to the hook. A0 still says there are eleven totals: drawing out that belief is what the hook is for, and B2 and C3 now answer it. |
| N10 | should | D1 note | Note contradicts itself on 0.35 | Resolved by T1: 0.35 is right, with a one-line habit. The novice's [partly] was not used, as it rested on the misread scheme line. |
| N11 | should | D1 teach | Why the cup can't be counted | D1 says the cup's three results are not equally likely and can't be split into equal parts; V9 f1 draws the three results. |
| N12 | should | D2, D3 | D2 answerable by "biggest number"; "expect 20" read as exact | D2's options now show three different estimates and three different reasons. The right answer is still the most throws, because that is the fact taught. D3 says "you might get 18 or 23, but 20 is what you'd expect on average"; V10 says the same. |
| N13 | should | A1, B2, D2 replies | Distractors with no cause | A1's distractors now each have a cause (N3); D2's replies each give a different reason. A2's 14 and B1's options were judged fine by the critic (B1 is now typed). |
| N14 | should | exam | Typed answer vs the scheme's 16 remainders; bare No; time | The 9-outcome default stays 3 and the bare-No line is labelled the outline's reading (T8). Not done: adding "give the number for each player" to the box, because that is a hint on a "no hints" exam and changes the printed wording; it is in open decision 3 instead. Exam time now flagged as possibly double. |
| N15 | should | close | Titled dice but about coins; three-stage list never taught | Close is now dice: a total of 6 against 11 (5/36 against 2/36), neither total used before. The critic's 6 against 8 was not used: round-1 asks total 8, and "equally likely" would match the eleven-totals belief, so the close couldn't tell them apart. |
| N16 | should | `check-2`, `check-3` | Reason for remainders; check-3 not needed by A; unbuilt branches | check-2's closing now says why ("You'll need remainders to read the last question"). check-3 kept: it is `num-fractions`, a real prerequisite of D3 and `round-2` question 3. Branches marked "not built; the player runs straight through". |
| N17 | minor | Timing | 64% includes the fix reserve; §6 is ambiguous | Both readings and the no-fix figure reported; open decision 11 asks the user. |
| N18 | minor | V5 f3, V1 | f3 doesn't match C6's question | Not changed: f3 is the worked even-and-odd example. Shading the 7-or-more region would show C6's counts, which the novice's own N1 and N4 ask pictures not to do. |
| N19 | minor | Misconception table | Missing "1 in 6" and unordered-dice rows; mark confirmed rows | Added "1 in 6" and "a repeated value counts once" rows; the unordered row quotes the novice's "same two numbers". Rows the novice confirmed are marked "confirmed". |
