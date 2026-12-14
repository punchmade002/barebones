# Maths, Probability 1, stage 2: outline (Outcomes and chance), version 1

Lesson id `maths-probability-1`, "Probability 1: Outcomes and chance", chapter maths20 Probability, lesson 1 of 8 in
`drafts/lessons/maths/series.json` (`node scripts/check_lesson_series.cjs maths` passes: "20 lessons, 58 skills, each
taught once, every need taught first").

Status: DRAFT for the user to agree. Outline level: Bear's exact taps come in stage 3, but every question below is
written out in full, to LESSONS.md §7 "Ask directly", with its model answer written first. No critic has walked
through it yet (stage 4).

**How things are cited.**
- Skills by their `skills.json` id. Skill packs as `maths-skills/<id>.js` ("pack"); learn whiteboards as
  `pipeline/requirements/maths/learn/out/B66.json` and `B67.json` ("learn tip"), which quote scheme lines with the
  part they come from.
- Past papers as "YYYY HL Qn(x)" or "YYYY OL Qn(x)", always Paper 2. Every scale below was read off the scheme image
  named with it, not the bank.
- Scales as the scheme writes them: "5C (0, 3, 4, 5)" means the part is marked in levels (none, low partial, high
  partial, full), not by adding mark points.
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
   teach anyone anything"). Here about 17 of 26.5 minutes (64%), a guess.
4. 3 Sonnet markings (2 rounds and the exam), as osmosis and the Biology lessons. 3 against 5 is still open (§18).
5. One model of a sample space all the way through: **a table, one row per result of the first experiment, one column
   per result of the second** (pack `prob-sample-space` example; 2015 HL Q1(a) and 2024 OL Q2(a) print the same
   layout). Counting uses one picture too: **a box for each stage, the number of choices written in it, then
   multiply**. Never a second model of either.
6. The fade (art. 9): worked, half-done, solo, each on a different case; the worked examples never use the exam's
   object (a spinner with a repeated number) or its game (remainders) (§5, §17.2).
7. Higher Level for the exam (§12). Two OL parts are used as half-done practice: that is open decision 2.
8. Plain-text maths only: the lesson player has no KaTeX (`bear-chat.js`, 0 hits for "katex"). Fractions are written
   "3/8", products "4 × 3 × 2", powers written out ("3 × 3 × 3 × 3 × 3 = 243"; "3⁵" with a Unicode superscript at
   most). Every table is a drawn picture, never text.
9. Copybook first (memory note maths-skill-teaching): every typed step says "work it in your copybook, then type the
   answer"; prompts ask for the key numbers and the answer, never the whole working.
10. Steps marked `optional` are skipped when the student taps "I'm short on time" on `intro` (§8).
11. No coursework guard: no investigation outcome sits in 1.1-1.3.
12. No Formulae and Tables booklet and no calculator are needed: every answer is a count, a product of small whole
    numbers or a fraction. Which later lessons need the booklet (normal tables at least) was not checked here.

## What this version settles, and why
- **Order A, B, C, D** follows the prereqs in `skills.json`: `prob-counting-principle` has none;
  `prob-sample-space` needs it; `prob-equally-likely` needs both and `num-fractions`; `prob-relative-frequency` needs
  only `num-fractions` but is taught last, because it answers "what if the outcomes aren't equally likely?", which
  only makes sense after C.
- **The half break comes after Teach B**: Part 1 is counting and listing outcomes (no probabilities yet), Part 2 turns
  a list into a probability. That is the skills' own seam, not the clock's: Part 1 is about 12.5 minutes, Part 2
  about 14.
- **The ending is 2020 HL Q5(b), 5 marks** (see "The exam"). It tests B and C, and A inside them (4 × 4 = 16). It
  **cannot test relative frequency**: that skill has no Higher Level part 2015-2026, and its only past parts, 2017
  OL Q1(a)(i) and (a)(ii), are already walked in `maths-skills/prob-relative-frequency.js` and older lessons
  `N23.json` and `N42.json`. Teach D is checked by its own steps and `round-2` only.
- **"Fair" means only what the 2020 question says it means**: "all 3 participants equally likely to win". Probability
  5 redefines a fair game by expected value (`prob-expected-value`). Teach C says it this way and no other.
- **Unsimplified fractions earn full marks** in these schemes (2015 HL Q1(b)(i) scheme accepts 10/36 and 5/18; 2024
  OL Q2(b) scheme prints "6/14 [= 3/7]"). Prompts ask for "a fraction, like 3/8", not "simplest form", and every
  note accepts the unsimplified one. Bear shows the simplest form as tidier, never as required.

## Length: the honest count
At §6's rates. All guesses.

| Part | Steps | Minutes | Kind |
|---|---|---|---|
| `intro` | 1 next | 0.5 | teaching |
| Opening check | `check-1` to `check-3`, 3 choices | 1.5 | check |
| Hook | `A0`, typed | 1 | teaching |
| **Teach A: counting** | `A1`, `A2` choices; `A3`, `A4` typed | 3 | teaching |
| **Teach B: sample spaces** | `B1`, `B2` choices; `B3` typed | 2 | teaching |
| `round-1` | 1 box, 4 questions | 2 | practice (marked) |
| Fix reserve, Part 1 | one fix | 2 | teaching |
| `half` | 1 next | 0.5 | |
| **Teach C: equally likely outcomes** | `C1`, `C3`, `C5` choices; `C2`, `C4` typed | 3.5 | teaching |
| **Teach D: relative frequency** | `D2` choice (optional); `D1`, `D3` typed | 2.5 | teaching |
| `round-2` | 1 box, 4 questions | 2 | practice (marked) |
| `before` | 1 next | 0.5 | teaching |
| `exam` | 2020 HL Q5(b), 5 marks | 2.5 | exam |
| Fix reserve, Part 2 | one fix | 2 | teaching |
| `close` | typed | 1 | |
| **Total** | | **26.5** | **teaching 17, testing 8 (check 1.5, practice 4, exam 2.5), half and close 1.5** |

- Teaching is 17 of 26.5 minutes (64%). Without the 4-minute fix reserve it is 13 of 22.5 (58%), still over half.
- Part 1 (to `half`) is 12.5 minutes; Part 2 is 14.
- **Short on time** (`D2` skipped): 26 minutes, teaching 16.5 (63%). Only one step is optional, because every other
  teaching step is either asked on a past paper or needed later in this lesson (see "Optional steps").
- **Where the rates are probably wrong:** `A4`, `C4` and `round-1` ask for copybook working before typing. If the
  copybook adds a minute to each, the lesson is about 29.5 (a guess). Timing one play-through would settle it (memory
  note feedback-label-estimates).
- **Cost:** 3 Sonnet markings. The exam is one 5-mark box against osmosis's two-box exam, so about $0.10 a play is
  a guess, not measured.

## Visuals (drawn for this lesson; none exist yet)
Pre-drawn SVG, never generated (art. 4). Prefix `prob1-` for visual ids (unused in `lessons/`). No `prob` class exists
in `bear-chat.css` (0 hits), so new symbols get `prob-` classes there, with dark-theme colours and the version bumps
of §13: `.prob-red` and `.prob-blue` (the two dice, rows and columns of the table), `.prob-hit` (a highlighted
cell), `.prob-ctr-g` and `.prob-ctr-y` (counters), `.prob-slot` (a counting box). **Every coloured thing also carries
printed text** (R and B on dice, G and Y on counters, the number in a cell), so colour never carries meaning alone.
Motion uses `trav` only for cells filling and the estimate settling; a still label carries the meaning when motion is
off.

| Id | Frames | Step | What it teaches |
|---|---|---|---|
| `prob1-V1` | 1 | `A0` | The hook: a red die and a blue die, and two cards, "total 7?" and "total 12?", with a `.t.q` "?" between. Sets the puzzle only, no counts. |
| `prob1-V2` | 2 | `A1`, `A2` | Listing, then multiplying. f1: a branching list, 3 colours (black, white, red) each splitting into small and large, 6 ends written out "black small… red large", "6 cases". f2: the same with "3 × 2 = 6" beside it, and "3 + 2 = 5" struck through. Teaches that every first choice meets every second choice. |
| `prob1-V3` | 2 | `A3`, `A4` | The box method. f1: four `.prob-slot` boxes for a lock code, "10" in each, "10 × 10 × 10 × 10 = 10 000". f2: five empty boxes for five traffic lights, the first showing "R, G, O: 3", the rest "?" (the half-done). Teaches one box per place, the choices for that place inside it. |
| `prob1-V4` | 1 | `B1` | A sample space as a table: rows H and T (coin), columns 1 to 6 (die), 12 cells "(H, 1)"… "(T, 6)", the H row ringed: "6 outcomes with a head". Teaches rows times columns, and reading a row. |
| `prob1-V5` | 3 | `B2`, `C2` (f1); `B3` (f2); `C5` (f3) | The two-dice table, the lesson's main picture. f1: red die down the side, blue die across the top, the 36 totals filling row by row (motion), then the six 7s ringed corner to corner and the single 12 ringed: "7: 6 ways, 12: 1 way" (still, all shown at once). f2: cell (1, 4) and cell (4, 1) ringed separately, both "5": "two cells, two outcomes". f3: every cell marked E (even total) or O (odd), "18 E, 18 O". Teaches that totals are not equally likely though cells are. |
| `prob1-V6` | 1 | `C1` | The probability scale: a line from 0 to 1, marks at 0, 1/2 and 1, labels "impossible", "even chance", "certain"; "5/4" drawn past 1 and struck through. Teaches the range. |
| `prob1-V7` | 1 | `C3` | A bag of counters: three G counters and one Y, each also named G1, G2, G3, Y; "4 equally likely outcomes, 3 green: 3/4"; beside it "green or yellow: 1/2" struck through. Teaches counting equally likely things, not labels. |
| `prob1-V8` | 1 | `C4` | The 14 cards of 2024 OL Q2, drawn: G1-G7 above R1-R7, the six even cards ringed. Drawn, not cropped, because the paper's table has blanks the student filled in (a). |
| `prob1-V9` | 2 | `D1`, `D2` | Relative frequency. f1: a paper cup drawn on its side; a tally bar "120 throws: 30 on its side"; "30/120 = 1/4 = 0.25". f2 (optional step): a running estimate plotted after 10, 50, 100, 500 and 1000 throws, wobbling and then settling, labelled "made-up results". Teaches that it is an estimate from trials. |
| `prob1-V10` | 1 | `D3` | Expected frequency: "probability × number of trials", with "0.25 × 80 = 20" and "about 20, not exactly 20". |
| Exam picture | | `exam` | `lessons/img/prob1-2020-q5b.webp`, a copy of `exam-images/maths/2020/higher-p2-q5-2.webp` (996 × 378), which already holds only part (b): text, spinner, "Fair Game (Yes / No):" line, no answers printed. |

A picture is on every teaching step that brings in a new idea: A0-A4, B1-B3, C1-C5 and D1-D3 (`C2` and `C5` reuse
`prob1-V5`). 10 drawn visuals and 1 exam picture.

**Where KaTeX or a picture would be needed:** nowhere in the taps if the conventions above hold. A stacked fraction
would read better than "21/36" in `C5` and the exam note. Every table is a picture because a 6 × 6 table in plain text
taps is unreadable. Students typing tables into a box is open decision 3.

## The steps
Ids follow §5. Choice steps have exactly 3 options; **(right)** marks the right one. Scored choices: A1, A2, B1, B2,
C1, C3, C5, D2 (8). Right answers sit in position 1 twice (B1, C3), position 2 three times (A1, C1, D2) and position 3
three times (A2, B2, C5): none holds more than half (§9). Each step gives its model answer first, then the question.

### Part 1: counting and listing outcomes

**`intro`** (0.5 min, teaching, next "Go", `short` "I'm short on time"). What the lesson is: counting outcomes,
listing them in a table, turning the list into a probability, and estimating a probability from an experiment. Why:
every probability question on Paper 2 starts from these; `prob-equally-likely` is on the Ordinary paper in 9 of the
11 years 2015-2025 and `prob-counting-principle` on the Higher paper in 4 (pack `exam.byYear`). "Have your copybook
and a pen ready." "Nothing's marked, and a guess is fine."

**Opening check** (1.5 min, 3 unscored choices). Prerequisites only, never the lesson's own ideas. A wrong reply
teaches the basic in one or two lines. Each check's three replies end on the same sentence, word for word.
- **`check-1`** (`num-fractions`). Model: 3/4. Question: "Which fraction is 12/16 in its simplest form?" 6/8; 3/4
  **(right)**; 4/3. Wrong replies: divide the top and the bottom by the biggest number that goes into both, here 4;
  6/8 can still be halved. Closing sentence: "Probabilities are often fractions, so this comes up all lesson."
- **`check-2`** (remainders: no `skills.json` id, see "Ids used"). Model: 2. Question: "What is the remainder when 11
  is divided by 3?" 3; 2 **(right)**; 0. Wrong replies: 3 goes into 11 three times, making 9, and 11 − 9 = 2 is left
  over; 3 is how many times it goes in, not what is left. Closing: "Remainders come up once later on."
- **`check-3`** (`num-fractions`, a fraction of a number). Model: 50. Question: "What is 1/4 of 200?" 50 **(right)**;
  800; 25. Wrong replies: a quarter of 200 is 200 ÷ 4 = 50; 800 is 200 × 4. Closing: "You'll use this near the end."
- Branches (not built): check-1 wrong, C2 adds the simplifying line again; check-3 wrong, D3 adds a line.

**`A0` Seven or twelve?** (1 min, teaching, unscored typed, `prob1-V1`). The hook. Two dice are thrown and the scores
added. There are eleven possible totals, 2 to 12. This lesson shows how to tell which totals are more likely, and by
how much.
- Model (taught in B2 and C2): a total of 7 is more likely: 6 of the 36 outcomes give 7, only 1 gives 12.
- Prompt: "Two dice are thrown and the scores added. Which is more likely: a total of 7, a total of 12, or are they
  equally likely? Name one. A guess is fine."
- Note: "Hook, not marked. Model: 7 is more likely (6 of 36 outcomes against 1), taught later. Read what they wrote,
  don't teach yet. Quote a reason back only if they gave one. 1-2 lines."
- Closed in C2 and `close`.

**`A1` Listing outcomes** (0.5 min, teaching, choice, `prob1-V2` f1; pack `prob-counting-principle` "what";
`prob-sample-space` example step "Do one row at a time so none are missed"). An outcome is one possible result. A
phone case comes in 3 colours and 2 sizes: list them in order, every size for black, then every size for white, then
red, so none is missed or written twice. 6 cases.
- Model: 6.
- Question: "A sandwich is made on white or brown bread, with ham, cheese or egg. How many different sandwiches are
  there? Pick a number." 5; 6 **(right)**; 8.
- Replies: 5 adds the choices (2 + 3); 8 guesses. Right: "Yes. White with ham, cheese or egg, then brown with each:
  6."

**`A2` Multiply the stages** (0.5 min, teaching, choice, `prob1-V2` f2; pack `prob-counting-principle` "what": "if
there are m ways for the first stage and n for the second, there are m × n in all. Multiply the stages, do not add
them"). The fundamental principle of counting: every choice at one stage goes with every choice at the next, so
multiply. A third stage multiplies again. Trap, by name: adding the choices only earns partial credit (learn tip,
2022 OL Q3(b)(i) scheme: "Treats as 3 + 4 + 5").
- Model: 4 × 3 × 2 = 24.
- Question: "A school hoodie comes in 4 colours, 3 sizes and 2 styles. How many different hoodies are there? Pick a
  number." 9; 14; 24 **(right)**.
- Replies: 9 adds all three (4 + 3 + 2); 14 multiplies two stages and adds the third.

**`A3` When choices can repeat** (1 min, teaching, typed, `prob1-V3` f1; pack `prob-counting-principle` problem 1,
2015 OL Q1(a), is the same idea, not shown). Worked: a 4-digit lock code where digits can repeat: draw a box for each
place, write how many choices that place has (10 digits, 0 to 9), multiply: 10 × 10 × 10 × 10 = 10 000.
- Model: 4 × 4 × 4 = 64.
- Prompt: "A code is 3 letters. Each letter is A, B, C or D, and letters can repeat. How many different codes are
  there? Work it in your copybook, then give a whole number."
- Note: "Model: one box per letter, 4 choices in each: 4 × 4 × 4 = 64. If they write 12 (4 × 3) or 4 + 4 + 4, confront
  it: one box for each letter, multiply what's in the boxes. 1 line."

**`A4` A real one: five traffic lights** (1 min, teaching, half-done typed, `prob1-V3` f2). 2024 HL Q10(c)(i), quoted
without its crop (the crop `exam-images/maths/2024/higher-p2-q10-4.webp` also prints (ii) and (iii)): "Mattie is
driving home. On the way, she passes five traffic lights. Each traffic light is either red (R), green (G), or orange
(O) when she arrives at it. For example, this pattern could be R R O G R." Bear starts: five boxes, the first light
can be R, G or O, so 3 goes in the first box.
- Model: 3 × 3 × 3 × 3 × 3 = 243.
- Prompt (the paper's question, with the facts it needs): "Five traffic lights are each red (R), green (G) or orange
  (O). 2024 Higher Level Q10(c)(i): How many different patterns could the five traffic lights make? Give a whole
  number and the multiplication that gives it."
- Note: "Half-done 2024 HL Q10(c)(i), 5 marks, scale 5B (0, 2, 5). Model: 3 × 3 × 3 × 3 × 3 = 243. The scheme accepts
  the correct answer without work; 'work of merit, for example, lists some correct patterns' earns 2. If 15 (3 × 5) or
  125 (5 × 5 × 5), confront it: one box per light, 3 choices in every box. Help one step at a time, never the whole
  answer. 1 line."
- Scale read from `exam-images/maths/2024/higher-p2-q10-ms-2.webp`: "Scale 5B (0, 2, 5). Accept correct answer
  without work. Work of merit, for example, lists some correct patterns."

**`B1` A sample space** (0.5 min, teaching, choice, `prob1-V4`; pack `prob-sample-space` "what": "pair each result of
the first experiment with each result of the second"). The sample space is the list of every possible outcome. For two
experiments, a table does the pairing: a coin down the side (H, T), a die across the top (1 to 6), one outcome per
cell, (H, 1) to (T, 6). 2 rows × 6 columns = 12 outcomes: the counting principle again.
- Model: 6.
- Question: "A coin is tossed and a die is rolled. How many outcomes in the sample space have a head? Pick a number."
  6 **(right)**; 1; 12.
- Replies: 1 is a head alone, but each head goes with 6 die scores; 12 is the whole table.

**`B2` Two dice** (0.5 min, teaching, choice, `prob1-V5` f1; pack `prob-equally-likely` example counts the pairs
for each total). A red die down the side, a blue die across the top: 6 × 6 = 36 cells, each holding the total. Filled
row by row. Equal totals run in diagonal lines. Six cells hold 7; one cell holds 12, red 6 and blue 6. The hook's
answer is in the picture now: there are six ways to make 7 and one way to make 12.
- Model: 3: (4, 6), (5, 5), (6, 4).
- Question: "In the two-dice table, how many cells show a total of 10? Pick a number." 2; 1; 3 **(right)**.
- Replies: 2 counts (4, 6) and (6, 4) as one: they are different cells, red 4 with blue 6 and red 6 with blue 4 (B3
  says why). 1 counts only (5, 5).

**`B3` (1, 4) and (4, 1) are two outcomes** (1 min, teaching, typed, `prob1-V5` f2; learn tip B67, 2024 HL Q6(c)(i),
(ii) scheme: "treated as ordered in one part and unordered in the other"). Red 1 with blue 4 is a different throw from
red 4 with blue 1: two cells, two outcomes. Write each outcome as (red, blue). Counting them once loses marks.
- Model: 4: (1, 4), (2, 3), (3, 2), (4, 1).
- Prompt: "Two dice, one red and one blue, are thrown. How many of the 36 outcomes give a total of 5? Give a whole
  number and list the outcomes as (red, blue)."
- Note: "Model: 4, (1, 4), (2, 3), (3, 2), (4, 1). If 2, confront it: red 1 with blue 4 and red 4 with blue 1 are two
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
  outcome, name the missing one. If 3 for question 4, they counted (2, 6) and (6, 2) once: two cells." Ends "Mark
  each right, partly or wrong, and fix what's wrong."

**Fix reserve, Part 1** (2 min, teaching): one fix by the rule below.

**`half`** (0.5 min, `milestone: "half"`, "Start the second half"). That's counting and listing. The second half
turns a list into a probability, estimates one from an experiment, and ends on a real exam question.

### Part 2: probability from the list, and from an experiment

**`C1` From 0 to 1** (0.5 min, teaching, choice, `prob1-V6`; pack `prob-equally-likely` "what": "a fraction between 0
and 1"; learn tip B67, 2018 OL Q1(a)(ii) scheme: "Probability > 1, without work" earns zero). A probability says how
likely something is, as a number from 0 to 1: 0 for impossible, 1 for certain, 1/2 for an even chance. It can be a
fraction, a decimal or a percentage. It is never more than 1: an answer above 1 has gone wrong.
- Model: 5/4.
- Question: "Which of these can't be a probability: 0.7, 5/4 or 0? Pick one." 0.7; 5/4 **(right)**; 0.
- Replies: 0 can be a probability, of something impossible; 0.7 is between 0 and 1.

**`C2` Favourable over total** (1 min, teaching, typed, `prob1-V5` f1; pack `prob-equally-likely` "what": "the
probability is the number of favourable outcomes over the number of all outcomes"). Worked: when every outcome is
equally likely, P(event) = number of outcomes in the event / number of outcomes. One die: P(even) = 3/6 = 1/2. Two
dice: P(total 7) = 6/36 = 1/6, and P(total 12) = 1/36. That answers the hook: a 7 is six times as likely as a 12.
- Model: 3/36, which is 1/12: (1, 3), (2, 2), (3, 1).
- Prompt: "Two dice are thrown and the scores added. Find the probability that the total is 4. Work it in your
  copybook, then give a fraction, like 3/8."
- Note: "Model: 3 outcomes, (1, 3), (2, 2), (3, 1), out of 36: 3/36, which is 1/12. Accept 3/36 as right: the scheme
  pays unsimplified fractions. If 2/36, they counted (1, 3) and (3, 1) once: two cells. If 3/11 or 1/11, they divided
  by the 11 totals: confront it, the 36 cells are equally likely, the totals aren't. 1 line."

**`C3` Count what is equally likely** (0.5 min, teaching, choice, `prob1-V7`; refutes the "eleven totals" and
"two colours" errors; source: guess, and the 2020 HL Q5(b) scheme, which lists each outcome of the equally likely
pieces). Favourable over total works only when every outcome is equally likely. A bag has 3 green counters and 1
yellow. "Green or yellow" is two results, but they are not equally likely, so P(green) is not 1/2. Name every counter,
G1, G2, G3, Y: four equally likely outcomes, three of them green, P(green) = 3/4. Count the things that are equally
likely (counters, faces, cards, cells), not the colours or labels.
- Model: 2/5.
- Question: "A bag has 2 green counters and 3 yellow counters. One is picked at random. What is the probability it is
  green? Pick one." 2/5 **(right)**; 1/2; 2/3.
- Replies: 1/2 counts the two colours, not the five counters; 2/3 is green over yellow, not over all five.

**`C4` A real one: cards** (1 min, teaching, half-done typed, `prob1-V8`). 2024 OL Q2(b), quoted: "Seán is playing a
game with 14 cards. 7 of the cards are green (G), numbered 1 to 7. The other 7 cards are red (R), also numbered 1 to 7.
A card is chosen at random. Work out the probability of getting a card with an even number." Bear starts: 14 cards, all
equally likely; the even numbers are 2, 4 and 6, in both colours: G2, G4, G6…
- Model: 6/14, which is 3/7.
- Prompt (the paper's wording, with the facts it needs): "There are 14 cards: G1 to G7 and R1 to R7. 2024 Ordinary
  Level Q2(b): A card is chosen at random. Work out the probability of getting a card with an even number. Give a
  fraction, like 3/8."
- Note: "Half-done 2024 OL Q2(b), 5 marks, scale 5B (0, 2, 5). Model: G2, G4, G6, R2, R4, R6, so 6/14, which is 3/7.
  Partial credit (2): 'Work of merit, for example, 6 or 14 in the correct position or on its own'. If 3/14, confront
  it: the even numbers are in both colours. If 3/7 from '3 of the 7 numbers', it's the right value, but show the 14
  cards. Help one step at a time. 1 line."
- Scale read from `exam-images/maths/2024/ordinary-p2-q2-ms-1.webp`.

**`C5` Is the game fair?** (0.5 min, teaching, worked then choice, `prob1-V5` f3; learn tip B66: "Finish with a
conclusion. A full table with no conclusion, or an unsound one, earns only high partial credit"). A game is fair when
every player is equally likely to win. Worked: two dice, Aoife wins if the total is even, Ben if it is odd. Count in
the table: 18 even, 18 odd. P(Aoife wins) = 18/36 and P(Ben wins) = 18/36. Equal, so the game is fair. The answer ends
in a sentence with the numbers in it.
- Model: the third sentence.
- Question: "Cian wins if the total of two dice is 7 or more. Dara wins if it is 6 or less. Which answer to 'Is the game
  fair?' earns full marks? Pick one." "No, because Cian wins more often."; "Cian 21, Dara 15."; "Cian's probability is
  21/36 and Dara's is 15/36, so the game is not fair." **(right)**.
- Replies: the first has no calculation; the second has the counts but no conclusion. Right: "Yes. The counts, as
  probabilities, and a conclusion in words."
- Counts checked: totals 7 to 12 have 6 + 5 + 4 + 3 + 2 + 1 = 21 cells; 2 to 6 have 15.

**`D1` Relative frequency** (1 min, teaching, typed, `prob1-V9` f1; pack `prob-relative-frequency` "what": "relative
frequency is successes divided by trials, and it is your best estimate of the probability"). When the outcomes aren't
equally likely, like a paper cup landing on its side, there is nothing to count. So you experiment. Relative frequency
= number of times the event happened / number of trials. Worked: a cup thrown 120 times lands on its side 30 times:
30/120 = 1/4 = 0.25. Trap: dividing by the times it didn't happen (30/90) (guess).
- Model: 70/200, which is 7/20 or 0.35.
- Prompt: "A paper cup is thrown 200 times and lands on its side 70 times. Find the relative frequency of landing on its
  side. Give a fraction, like 3/8."
- Note: "Model: 70/200, which is 7/20 (0.35). Accept 70/200. If 0.35 or 35% alone, it's right, but say a question that
  asks for a fraction needs the fraction (learn tip B66, 2017 OL Q1(a)(i) scheme: 'Answer must be shown in
  fraction'). If 70/130, confront it: divide by all 200 throws. 1 line."

**`D2` More trials, a better estimate** (0.5 min, teaching, choice, `prob1-V9` f2, **optional**). A relative frequency
from a few trials can be far from the probability; from many trials it is usually closer, so more trials give a
better estimate. **This fact is not in any maths source in the repo** (see "Facts not in the sources"); hold the step
until the pack's learn text has it. Never asked on a 2015-2026 paper, and nothing later in this lesson needs it.
- Model: the 500 throws.
- Question: "Three students each estimate the probability that a paper cup lands on its side. Which estimate should
  you trust most? Pick one." The one from 50 throws; the one from 500 throws **(right)**; the one from 10 throws.
- Replies: fewer throws give an estimate that can be further off.

**`D3` Expected frequency** (1 min, teaching, typed, `prob1-V10`; pack `prob-relative-frequency` "what": "Multiply it
by a new number of trials to get an expected frequency"). Expected number = probability × number of trials. The cup:
0.25 × 80 = 20 times on its side, about 20, not exactly 20. It works with an equally likely probability too: a fair die
rolled 300 times, 1/6 × 300 = 50 sixes expected.
- Model: 0.8 × 150 = 120.
- Prompt: "The probability that a seed grows is 0.8. A gardener plants 150 seeds. How many seeds do you expect to grow?
  Give a whole number."
- Note: "Model: 0.8 × 150 = 120. If 187.5 (150 ÷ 0.8), confront it: multiply the probability by the number of trials.
  If 30, they found the seeds that don't grow. 1 line."

**`round-2` Marked round 2** (2 min, practice, Sonnet; box title "Round 2"; invented, so no marks shown). Copybook
first.
1. "The letters of the word BANANA are written on 6 cards, one letter on each. One card is picked at random. Find the
   probability that it shows the letter A. Give a fraction." Model 3/6 = 1/2. (Equally likely things, not labels: the
   C3 idea on a new object.)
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
- List in order, row by row, so nothing is missed. Stuck? List some outcomes: a correct start earns marks (learn tip
  B66, 2024 HL Q10(c)(i) scheme: "lists some correct patterns").
- (1, 4) and (4, 1) are two outcomes.
- Count the equally likely things, not the labels on them.
- A probability is from 0 to 1. A fraction like 6/14 is fine as it is.
- After "Is it fair?" or "Which is more likely?", finish with a sentence that has the numbers in it.
- Work in the copybook; in the box, type the key numbers and the answer.

**`exam` A real exam question** (2.5 min, exam, Sonnet, img `prob1-2020-q5b.webp`). See "The exam".

**Fix reserve, Part 2** (2 min, teaching): one fix after the exam marking, by the rule below.

**`close` Back to the dice** (1 min, unscored typed). At the start, 7 or 12 was a guess; now it is 6/36 against 1/36.
A fresh case:
- Model: 2 × 2 × 2 = 8 outcomes. Exactly two heads: HHT, HTH, THH, 3/8. Three heads: HHH, 1/8. Exactly two heads is
  more likely.
- Prompt: "Three coins are tossed. Which is more likely: exactly two heads, or three heads? Name one and give both
  probabilities as fractions."
- Note: "Close, not marked. Model above. If they give 1/4 for each (four results: 0, 1, 2 or 3 heads), confront it: 8
  equally likely outcomes. 2 lines." Then "A quick re-check in a few days will make it stick." (art. 6)

## Optional steps (short on time)
| Step | Minutes | Why it can go |
|---|---|---|
| `D2` More trials, a better estimate | 0.5 | Never asked 2015-2026; nothing later in the lesson needs it; its fact is not yet in a source |

- **With it:** 26.5 minutes, teaching 17 (64%), testing 8. **Without it:** 26 minutes, teaching 16.5 (63%), testing 8.
- Every other teaching step is asked on a past paper or needed by a later step, so it isn't marked (§8's rule).
  Candidates that fail the rule, for the user: `C1` (the 0-to-1 scale; never asked alone, but the 2018 OL scheme pays
  zero for an answer above 1) and `B1` (the coin-and-die table; `B2` could open on the dice instead). Making both
  optional would save 1 minute more.
- No whole skill is optional: each of A, B, C, D keeps its core steps (A2, B2, C2, D1).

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
  chances. It is not a fair game." (16 outcomes: Liam 5/16, Sorcha 5/16, Lee 6/16.)
- **Scale read from `exam-images/maths/2020/higher-p2-q5-ms-2.webp`:** "Scale 5C (0, 3, 4, 5). Low Partial Credit: Any
  relevant listing of remainders/sums. High Partial Credit: All remainders listed but no conclusion or incorrect
  conclusion or unsound conclusion."
- **Note draft** (to be counted against §11's 1,200 characters at build): "Exam marking: 2020 HL Q5(b), out of 5.
  Scale 5C (0, 3, 4, 5). Model: 16 equally likely outcomes, the two 1 segments counted separately; remainder 0 in 5,
  1 in 5, 2 in 6; Lee 6/16, Liam and Sorcha 5/16 each; not fair. Scheme: 3 for 'Any relevant listing of
  remainders/sums'. 4 for 'All remainders listed but no conclusion or incorrect conclusion or unsound conclusion'. 5
  for all remainders, or the three counts from a full table, with 'not fair'. A bare 'No' with no calculation earns
  0. If they used 1, 2, 3 once each (9 outcomes), that is a relevant listing of sums: 3. Say which line they reached
  and give the score out of 5."
- **The 9-outcome reading is this outline's, not the scheme's.** A student who uses 1, 2, 3 once each gets 3, 3 and
  3 and writes "fair". The scheme doesn't say whether that is Low Partial Credit (a relevant listing of sums, 3) or
  High (remainders listed, unsound conclusion, 4). The note says 3; see open decision 3.
- **Why this part.**
  - It is entirely on this lesson's skills: the sample space of two spins (B), favourable over total for each player
    (C), and 4 × 4 = 16 (A). The bank tags it `prob-sample-space` primary and `prob-equally-likely`.
  - Higher Level, scheme image present, one answer box, 5 marks (§12, under 12). The maths bank has no `offSpec` field;
    the 2027 rule rests on `maths-exam-info.js` ("Maths keeps its current specification").
  - Its crop is clean: `exam-images/maths/2020/higher-p2-q5-2.webp` holds (b) alone.
  - **Not walked anywhere else.** The packs walk 2020 HL Q5(a)(i) (`prob-conditional.js`) and (a)(ii)
    (`prob-independence-test.js`); older lessons `L15.json` and `L16.json` use (a)(i) and (a)(ii). Part (b) appears only
    as the source of a learn tip in `B66.json` ("Finish with a conclusion…"), which `before` and `C5` repeat without
    citing it.
- **Every other HL part tagged with these skills fails.** Checked against the scheme image:
  - 2015 HL Q1(a): a drawn 36-cell W/L table, 10C (0, 4, 8, 10) (`exam-images/maths/2015/higher-p2-q1-ms-2.webp`).
  - 2015 HL Q1(b)(i), (ii): one 10C scale shared with (ii), three losses in a row, which is `prob-independent`
    (Probability 3). And `prob-equally-likely`'s learn example (two dice, sum 9 or more, 5/18) is its (b)(i) already.
  - 2024 HL Q10(c)(i): counting only, 5B (0, 2, 5), and its crop prints (ii) and (iii). Used as `A4` instead.
  - 2026 HL Q5(b)(i), (ii): one 10D (0, 2, 5, 8, 10) scale shared by (i), writing a circle's equation from dice values
    (`circ-eq-centre-radius`, maths8), and (ii), 6 × 6 × 6 = 216 (`exam-images/maths/2026/higher-p2-q5-ms-1.webp`). Not
    entirely on the skill. 2026 HL Q5(b)(iii), (iv) (15 marks, circles tangent to the axes) fails the same way and on
    marks; its scheme (`-ms-2.webp`) was not opened.

  Ruled out from the bank entry only (scheme images not opened):
  - 2018 HL Q3(a)(i): 15 marks, over §11's 12.
  - 2016 HL Q5(a)(i): a drawn listing, and the rest of Q5 is independence.
  - 2017 HL Q9(f) and 2022 HL Q10(d): probability inside trigonometry and inside an nCr question, not this lesson.
- **A different case from every worked example** (§5, §17.2): the worked tables are two ordinary dice (B2, C2, C5)
  and a coin with a die (B1); the exam's spinner has a repeated number and asks for remainders. No earlier step
  shows the spinner, cites 2020 HL Q5, or uses remainders in a game. No worked example's model answer would score
  on (b). Honestly: C3 and `round-2` question 1 teach exactly the idea the exam needs (count equally likely pieces,
  not labels), on counters and cards. That is the guided practice art. 13 asks for, but it makes the exam easier
  for a student who did the lesson.
- **Guided practice first** (art. 13): tables of two experiments (B1-B3, `round-1`), favourable over total (C2, C4),
  a fair-game conclusion (C5, `round-2` question 4).
- **Its weakness:** 5 marks is a short ending (2.5 minutes), and 2020 was a 25-mark-question paper; 2025 and 2026
  Section A questions are 30 marks. The question type is still set. See open decision 1.

## The 15-minute version (teaching 9 of 15, testing 5; not built)
1. `intro` (0.5) and `check-1` (0.5).
2. Hook `A0` (1).
3. Teach (5.5 min): `A2` multiply the stages, with `prob1-V2` f2 (0.5); `B2` the two-dice table (0.5); `B3` ordered
   pairs (1); `C2` favourable over total (1); `C3` equally likely things (0.5); `D1` relative frequency (1); `D3`
   expected frequency (1).
4. One marked box (2 min, Sonnet): `round-2` questions 1, 3 and 4.
5. The exam, 2020 HL Q5(b) (2.5), one fix (2), `close` (1).
Total 15: teaching 9 (intro, hook, the seven teaching steps, the fix), testing 5 (check, box, exam), close 1. It
drops listing (A1), repeats (A3, A4), the coin table (B1), the scale (C1), the cards (C4) and the fair-game worked
example (C5), so the exam conclusion habit is taught only by `round-2` question 4.

## The 5-minute version (teaching 3.5 of 5, testing 1.5; not built): one idea, one check
1. Check (0.5 min, one unscored tap): `check-1`, simplifying 12/16.
2. Teach (1.5 min): `B2` the two-dice table, `prob1-V5` f1 (0.5); `C2` favourable over total, with (1, 4) and
   (4, 1) as two cells in one line (1).
3. One question that checks transfer, not copying (1 min, typed, Haiku): "Two dice are thrown and the scores
   multiplied. Find the probability that the product is 6. Give a fraction, like 3/8." Model (1, 6), (6, 1), (2, 3),
   (3, 2): 4/36, which is 1/9. It needs the table and ordered pairs applied to a product, which was never shown.
4. One fix (2 min) if it's wrong. Total 5: teaching 3.5 (teach 1.5, fix 2), testing 1.5 (check 0.5, question 1).

## Branches that apply anywhere
- Distress: stop the lesson (art. 28). Pushback on a correct fact: Bear holds it (art. 33).
- "I used my calculator": fine; Bear asks for the numbers it gave, since he can't see it.
- Level (not built): all four skills are Junior Cycle, examined at both levels, so OL and HL take the same lesson.
  An OL ending, if one is wanted: 2026 OL Q2(a)(ii), (iii), 5 marks (bank; scheme not yet read).

## Fix rule, by kind of mistake (art. 16)
- **Didn't know it:** teach it: two or three lines aimed at the gap, with the step's picture, then one check worded
  differently (a new number, never the same question).
- **Misconception** (any row in the table below): confront it by name, show why it fails using the picture (the
  table, the boxes, the counters), give the right idea, then one check worded differently.
- **Couldn't recall** (got it right earlier in the lesson): no re-teaching; a nudge, and it comes back in the next
  round or the re-check.
- **Exam technique** (knew it, wrote what the scheme doesn't pay): name the marks lost and the scheme line: no
  conclusion after "Is it fair?" (high partial credit only); a probability given where a count was asked (zero, learn
  tip B66, 2021 OL Q1(a) scheme: "Answer as a probability"); a percentage where a fraction was asked.
- **Slip** (one wrong total in a table, an arithmetic slip): point it out once; ignore unless it repeats. Maths
  schemes take a slip off within the scale, so say what it would cost.
- One mistake is a hint, two a pattern (art. 19). A student who gets B3, C2 and `round-1` question 4 wrong has
  ordered pairs wrong, not probability: fix the root (art. 15), with `prob1-V5` f2.
- Copybook: Bear can't see it. If a typed answer is wrong, he asks for the line before the answer (the multiplication,
  the count, the fraction) rather than guessing where it went wrong.

## Misconceptions targeted, with their refutations
There are no maths point MCQs and no Chief Examiner's Report in the repo (`01-candidates.md`), so every source is a
scheme line (quoted in the learn tips), a pack's text, or a guess. "Guess" rows are this outline's prediction of a
novice's beliefs; the novice critic (stage 4) should confirm or replace them.

| Misconception | Source | Refutation (what Bear shows) | Where |
|---|---|---|---|
| Add the choices at each stage instead of multiplying | learn tip B66, 2022 OL Q3(b)(i) scheme: "Treats as 3 + 4 + 5" | `prob1-V2` f2: every colour meets every size, 3 + 2 = 5 struck through | A1, A2, `round-1` 1 |
| A code of n places with k choices is k × n | guess | `prob1-V3` f1: one box per place, the choices inside, multiply the boxes | A3, A4 |
| Give a probability when a count is asked | learn tip B66, 2021 OL Q1(a) scheme: "Answer as a probability" earns zero | "How many" wants a whole number | fix rule |
| Listing without an order, so outcomes are missed or repeated | pack `prob-sample-space` example: "Do one row at a time so none are missed" | `prob1-V2` f1, `prob1-V4`: row by row | A1, B1, `round-1` 2 |
| Every total of two dice is equally likely (the eleven totals) | guess (the hook) | `prob1-V5` f1: six 7s, one 12 | A0, B2, C2 |
| (1, 4) and (4, 1) are the same outcome | learn tip B67, 2024 HL Q6(c)(i), (ii) scheme: "treated as ordered in one part and unordered in the other" | `prob1-V5` f2: two cells, red and blue dice | B2, B3, C2, `round-2` 4, `close` |
| Divide by the number of different results (11 totals, 2 colours, 3 letters) instead of the equally likely outcomes | guess; the 2020 HL Q5(b) scheme lists segment 1 twice | `prob1-V7`: name every counter | C2, C3, `round-2` 1, exam |
| A probability can be more than 1 | learn tip B67, 2018 OL Q1(a)(ii) scheme: "Probability > 1, without work" earns zero | `prob1-V6`: 5/4 is off the scale | C1 |
| A fair game is one where someone can win | guess | C5: fair means equally likely to win, shown by equal probabilities | C5, `round-2` 4 |
| A table with no conclusion answers "Is it fair?" | learn tip B66, 2020 HL Q5(b) scheme: "All remainders listed but no conclusion" is high partial credit | C5's three answers | C5, `before`, exam |
| Relative frequency is successes over failures | guess | `prob1-V9` f1: divide by all 120 throws | D1 |
| A percentage alone answers "give a fraction" | learn tip B66, 2017 OL Q1(a)(i) scheme: "Answer must be shown in fraction" | D1's note | D1 |
| Expected frequency is guaranteed, or is trials ÷ probability | guess | `prob1-V10`: "about 20, not exactly 20"; multiply | D3, `round-2` 3 |
| A fraction must be simplified to earn the marks | guess; the schemes accept 6/14 and 10/36 | C2, C4 notes accept them | C2, C4, `before` |

## Analogies, and facts not in the sources (for the user, §4)
- **Analogies used:** none beyond drawing devices. The box per stage (`prob1-V3`) and the branching list (`prob1-V2`
  f1) make no fact claim. The branching list is not Probability 4's tree diagram (no probabilities on branches); the
  learn tip B66 (2023 OL Q10(c)(i) scheme: "Some other acceptable list of outcomes") says any clear list is accepted.
- **Facts used that no maths source in the repo states** (there is no `content/maths/`; `maths-content.js` maths20
  has only the addition, conditional, binomial and expected-value rules). Each needs a line in the pack's learn text
  before build:
  - 0 means impossible, 1 means certain, 1/2 an even chance (C1). The pack says only "a fraction between 0 and 1".
  - A probability can be a fraction, a decimal or a percentage (C1).
  - More trials usually give a better estimate (D2, optional for this reason).
  - Expected frequency is "about", not exact (D3). The pack says "estimate how many".
  - A fair game means every player is equally likely to win (C5). Only the 2020 question's own words and the
    `prob-sample-space` pack ("used to decide whether a game is fair") say it.

## Ids used (checked in the repo, 2026-12-14)
- Lesson `maths-probability-1`: not in `lessons/index.js` (0 hits). Chapter `maths20` in `skills.json`.
- Skills: `prob-counting-principle`, `prob-sample-space`, `prob-equally-likely`, `prob-relative-frequency` (all JC,
  syllabus 1.1-1.3, chapter maths20); prerequisite `num-fractions` (JC). **No skill id exists for remainders**
  (`check-2`); `skills.json` has no division-with-remainder skill.
- Packs read: `maths-skills/prob-counting-principle.js`, `.more.js`; `prob-sample-space.js`, `.more.js`;
  `prob-equally-likely.js`, `.more.js`; `prob-relative-frequency.js`, `.more.js`. Learn whiteboards
  `pipeline/requirements/maths/learn/out/B66.json` (counting, sample space, relative frequency) and `B67.json`
  (equally likely).
- **Past parts already walked** for these skills (packs and `lessons/out/L15.json`, `L16.json`, `N23.json`,
  `N42.json`), none used here: 2015 OL Q1(a), (b)(i), (ii); 2020 OL Q1(a)(i); 2016 OL Q1(a)(ii); 2017 OL Q5(b);
  2018 OL Q1(a)(i), (a)(iii); 2023 OL Q10(c)(i), (c)(ii); 2017 OL Q1(a)(i), (a)(ii).
- Bank parts used, with images (all present, `ls` 2026-12-14):
  - `maths-pp-2020-higher-p2-q5` (b), 5 marks: crop `exam-images/maths/2020/higher-p2-q5-2.webp`, scheme
    `exam-images/maths/2020/higher-p2-q5-ms-2.webp` (read). The exam.
  - `maths-pp-2024-higher-p2-q10` (c)(i), 5 marks: paper `exam-images/maths/2024/higher-p2-q10-4.webp`, scheme
    `exam-images/maths/2024/higher-p2-q10-ms-2.webp` (read). `A4`.
  - `maths-pp-2024-ordinary-p2-q2` (b), 5 marks: paper `exam-images/maths/2024/ordinary-p2-q2-1.webp`, scheme
    `exam-images/maths/2024/ordinary-p2-q2-ms-1.webp` (read). `C4`.
  - Read to rule out: `maths-pp-2015-higher-p2-q1` (`exam-images/maths/2015/higher-p2-q1-1.webp`,
    `higher-p2-q1-ms-1.webp`, `-ms-2.webp`); bank entries for 2016 HL Q5(a)(i), 2017 HL Q9(f), 2018 HL Q3(a)(i), 2022
    HL Q10(d).
  - Cited only through the learn tips' quotes (scheme images not opened here): 2022 OL Q3(b)(i), 2021 OL Q1(a), 2018
    OL Q1(a)(ii), 2017 OL Q1(a)(i), 2024 HL Q6(c)(i), (ii), 2023 OL Q10(c)(i).
- New, not yet in the repo: visual ids `prob1-V1` to `prob1-V10`, the `prob-` CSS classes, `lessons/img/prob1-2020-q5b.webp`.

## Content errors and gaps found on the way (to fix at source after sign-off)
- **`prob-equally-likely` learn example is a real past part.** Its "two dice, sum 9 or more, 5/18" (pack and `B67.json`)
  is the same problem as 2015 HL Q1(b)(i), but the pack presents it as an invented example. Harmless, but a
  student who read the learn page has seen that part.
- **The four facts above** (scale words, more trials, "about", fair game) are missing from the maths sources.
- **No remainder skill** in `skills.json`, though 2020 HL Q5(b) needs one.
- **`prob-relative-frequency` has no Higher Level part 2015-2026** (pack `exam.higher.byYear` all 0) and only two OL
  parts, both in 2017 and both walked. Not an error; it means the chapter test (§19) must test it with a new question.
- **2024 OL Q2(a) scale reads "10C (0, 4, 5, 10)"** (`ordinary-p2-q2-ms-1.webp`): the gap between 5 and 10 is
  unusual for a C scale. Probably as printed; worth a second look before any lesson uses (a).
- The pack's `how.higher` for `prob-counting-principle` lists 2016, 2018, 2023 and 2024; `skill-tags.json` also tags
  2026 HL Q5(b) with it (its `byYear` stops at 2025). Not wrong, just short of 2026.

## Needs that don't exist yet
- The 10 visuals, the `prob-` classes in `bear-chat.css` (dark-theme colours, version bumps) and the exam crop copy.
- A registry entry: `LESSONS["maths-probability-1"] = { subject: "maths", title: "Probability 1: Outcomes and chance",
  chapter: "maths20", minutes: 27, … }`, first of the Probability series (§16). Whether the maths subject page shows
  Lesson tiles (`withLessonTile`) has not been checked.
- Voice: every line recorded with Imogen once the text is agreed.
- `tests/lessons.test.cjs` has no maths case and was not run (there is no build). Whether it accepts a scale-marked
  exam note ("out of 5" with no mark points to add) is not checked.

## Open decisions for the user
1. **A 5-mark ending.** 2020 HL Q5(b) is the only clean Higher Level part on these skills (see "The exam"), and it
   takes about 2.5 minutes. Keep it (default), or end on two boxes from different papers, for example 2024 HL
   Q10(c)(i) (5 marks, now `A4`) then 2020 HL Q5(b)? That breaks "one real exam question" and needs a new `A4`.
2. **OL parts as guided practice.** `C4` is 2024 OL Q2(b), half-done. §12 says Higher Level parts until the level
   question (§18) is settled, but no unused HL part does favourable-over-total on its own. Keep the OL part (default),
   or replace it with an invented question in the same style?
3. **Typed tables, and the 9-outcome answer.** The exam's working is a 4 × 4 table in the copybook. Default: full
   marks for the three counts (5, 5, 6 of 16) and "not fair", since the scheme's "all remainders listed" can't be
   typed sensibly in 500 characters. Or ask the student to type the 16 remainders row by row (about 60 characters),
   closer to the scheme? And the 9-outcome answer (each count 3, "fair"): 3 (default, Low Partial Credit) or 4 (High
   Partial Credit, "unsound conclusion")?
4. **Scale marking in notes.** §10 says list mark points word for word and make them add up to N. Maths parts are
   marked on scales (5C, 5B, 10D). This outline quotes the scale and its Low, Mid and High Partial Credit lines, and
   asks for a score out of N. Should §10 gain a maths line saying so?
5. **Remainders in `check-2`.** A prerequisite of the exam, not of the four skills, and it has no skill id. Keep it
   (default; HL students may have forgotten the word), or swap it for fraction to decimal (`num-decimal-fraction`,
   OL) and trust the exam's own wording?
6. **Teaching the exam's idea.** `C3` and `round-2` question 1 teach "count equally likely pieces, not labels" on
   counters and cards, which is what the exam's repeated 1 tests. That's guided practice (art. 13), not the exam's
   case. Agree, or cut `round-2` question 1 so the exam is a harder transfer?
7. **The four unsourced facts** (§4): add them to the packs' learn text first (default), or drop `D2` and say
   "estimate" instead of "about" in `D3`?
8. **Optional steps.** Only `D2` meets §8's rule. Also mark `C1` and `B1` (saves 1 more minute), or leave it?
9. **"Fair"** is taught only as "every player equally likely to win", from the question's wording. Probability 5
   will define a fair game by expected value. Should this lesson add one line saying the word gets a second meaning
   later, or leave it to Probability 5?
10. **Level.** The lesson is Junior Cycle content, taught the same to OL and HL, ending on an HL part. An OL student
   meets an HL exam ending. Same lesson for both (default), or an OL ending for OL students (not built)?
