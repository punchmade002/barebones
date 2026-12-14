> **Superseded 2026-12-14:** the user replaced "pick one skill" with numbered series, basic first (LESSONS.md §3; plan in `series.json`). Kept for its evidence: exam parts, crops, scheme readings and the bank errors at the end.

# Maths lesson 1, stage 1: which skill? (probability, statistics and inference)

This is stage 1 for the first Bear-led Maths lesson. The user set the scope: syllabus strand 1, probability,
statistics and inferential statistics. That is 58 skills in 4 chapters of `pipeline/requirements/maths/skills.json`:
maths20 Probability, maths22 Descriptive Statistics, maths23 Inferential Statistics and maths24 Z Scores. A first
pass grouped them into 12 lessons, each skill used once, by prerequisite chain. The user was told about the 12, and
that lesson 10 was recommended first, before any evidence was gathered.

Found by three lenses (marks, the specification, teaching), then each lens's set re-checked by a skeptic against
the repo (workflow run, 2026-12-14). Merged here: the same lesson under different wording counts once.

**LESSONS.md marks Maths out of scope.** §1 says "Maths keeps its own skill-lesson flow". The user has now asked
for a Bear-led Maths lesson, so the newer decision wins (LESSONS.md, "What wins"). §1 needs updating.

**How things are cited here.**
- "Primary" counts a bank part once, under the skill in its `primary` field in
  `pipeline/requirements/maths/skill-tags.json`. "Any tag" counts it under every skill in its `skills` list.
- Marks are the bank's, from `maths-exam-questions.js`. All lesson totals below were recounted by one script for
  this merge, and they match the lenses.
- HL means Higher Level and OL means Ordinary Level. "2024 HL Q7(d)" is always Paper 2 unless it says P1.
- Scales are the scheme's: "10D (0, 3, 5, 7, 10)" means the part is marked in levels, not in mark points.
- The spec is `pipeline/resources/maths/spec-syllabus.pdf`. Strand 1 is 1.1 to 1.7. 1.2 and 1.3 are on PDF page 17,
  1.6 on page 19 and 1.7 on page 21.
- Every time estimate below is a guess. None was measured.

**Which specification applies to 2027.** The repo has only the 2015 syllabus ("For examination from 2015";
`pipeline/resources/maths/manifest.json`; `pipeline/resources/README.md` line 54 lists Mathematics as first examined
2015, "aligned"). `maths-exam-info.js` line 77 says "Maths keeps its current specification, and the 2025 and 2026
format is the working model for 2027". So the 2015 syllabus is the 2027 spec. The maths bank has no `offSpec` field
(0 hits), so the §12 check "offSpec false" can't be run. It rests on that line instead.

## Shortlist after checking

| Lesson (as checked) | Fit /10 | One skill? | Exam parts 2015-2026, primary tags (HL / OL) | Claims checked / wrong |
|---|---|---|---|---|
| 10. Margin of error and testing a proportion, plus sampling variability as one step | 7.5 (lenses gave 5, 9, 9) | Yes: one chain, n to margin to interval to decision | HL 5 parts, 40 marks, 5 years (any tag: 13, 140). OL 24 parts, 145 marks, 11 of 12 years; 23 and 135 on the skill (one part mis-tagged) | 73 / 18 |
| 9. The normal curve and z-scores | 7.5 (9, 7, 7) | Yes for HL. OL gets only the empirical rule | HL 25 parts, 220 marks, every year 2016-2026. OL 13 parts, 100 marks, 9 years | 59 / 11 |
| 4. Expected value, trimmed to expected value and fair games | 6.5 (7, 6) | Yes, but it may run short | HL 12 parts, 120 marks, 8 years. OL 7 parts, 60 marks, 7 years | 35 / 6 |
| 3. Combined events, trimmed to trees, conditional and without replacement | 6.5 (7, 6) | Only once trimmed, and heavy | HL 29 parts, 295 marks, 11 years. OL 14 parts, 115 marks, 10 years | 32 / 7 |
| 6. Centre and spread, trimmed to averages, grouped mean and sd | 5 (5) | Yes | HL 4 parts, 40 marks. OL 32 parts, 285 marks, all 12 years | 10 / 1 |
| 1. Counting, trimmed to "order or not" | 4 (4) | Once trimmed | Whole lesson 1: HL 15 parts, 125 marks. OL 20 parts, 165 marks | 12 / 6 |
| 12. z-tests and p-values (HL) | 3 (3) | Yes, but it can't stand first | HL 11 parts, 105 marks, 9 years. OL 0 | 8 / 0 |

Total across the three lenses: 229 claims checked, 49 wrong or overstated. The fit scores are the skeptics'
corrected ones; where lenses differ, all are shown and the merged figure is their mean, rounded to the nearest half.

**How the tie for third place was broken.** Lessons 4 and 3 both average 6.5. A first lesson should, in order:
(1) need no earlier lesson of the 12, (2) serve both levels, (3) have a clean on-skill HL ending of 12 marks or
less, (4) carry HL marks. Lesson 4 passes (1) and (2): its only prerequisite, `prob-equally-likely`, is Junior Cycle
level, and it is examined at both levels. Lesson 3 fails both: `prob-conditional` needs `prob-venn` (lesson 2), and
its core skills are HL-only. Neither has a clean crop for (3). Lesson 3 wins only (4), with 295 HL marks against
120. So lesson 4 goes to the user, and lesson 3 is kept as a visible fourth (below).

## Dropped, and why

- **Lesson 3, trees and conditional probability (fourth).** The biggest HL mark pool in the strand (295 marks
  trimmed, every year 2021-2026). But: four skills is heavy for 40-60 minutes (a guess). `prob-conditional` and
  `prob-without-replacement` are HL-only, and OL has 0 `prob-conditional` parts. Many tree parts are drawn answers
  a text box can't hold: 2023 HL Q8(d)(i) ends "Tree completed as shown", and 2025 HL Q9(a)(i)-(ii) is scored on 7
  values in the tree (`exam-images/maths/2025/higher-p2-q9-ms-1.webp`). Teaching conditional probability from the
  tree, not a Venn diagram, departs from `skills.json`. The lenses also split on the ending: one picked 2019 HL
  Q1(a)(ii) (without replacement, 10 marks, 10D), the other 2025 HL Q9(a)(iii)-(iv) (P(diabetes | positive), 10
  marks, 10C, needs the tree values quoted from (a)(i)-(ii)). That would be the user's call. Swap it in if the user
  wants the most HL marks.
- **Lesson 6, centre and spread (OL-led).** The surest OL marks in the strand (285, on every OL paper). But only 40
  HL marks, and no HL ending was found, which goes against §12 "use Higher Level parts". Its core is calculator key
  presses Bear can't see, and a correct calculator answer earns full marks with no working
  (`exam-images/maths/2025/ordinary-p2-q1-ms-1.webp`; `pipeline/requirements/maths/learn/out/B02.json` stat-sd OL
  tip), so coloured steps add little.
- **Lesson 1, counting.** The cleanest start (no prerequisites at all), but `prob-ncr` has only 3 parts and 25 marks,
  most marks are in the counting principle, and the frequent restriction parts were cut. The teaching lens's set had
  6 of 12 claims wrong, including an off-skill guided practice (2019 HL Q1(b) is tagged
  `prob-selection-restrictions`).
- **Lesson 12, z-tests and p-values.** HL-only, 11 parts, and it sits at the end of the chain: it needs lessons 9,
  10 and 11 (`inf-z-test` needs `inf-ci-mean` and `inf-hypothesis-concept`; `inf-p-value` needs `stat-normal-prob`).
  An opening check can't fix three lessons in two lines.
- **The rest of lesson 4** (`prob-bernoulli-3`, `prob-first-success`, `prob-binomial`, `prob-kth-success`). It is a
  separate chain that needs `prob-ncr` and trees: 16 HL and 6 OL primary parts. It becomes its own later lesson.
- **Lessons 2, 5, 7, 8 and 11** were not put forward by any lens. Lesson 11 (HL confidence intervals, 145 HL marks)
  needs lesson 9's z-scores first.

## The three put to the user

### A. Lesson 10, margin of error and testing a proportion (regrouped)

- **Skill.** Test a claimed percentage against a sample. Find the margin of error 1/√n. Build the interval
  p̂ ± 1/√n. Write H0 and H1. Decide (reject or fail to reject) and give the reason in the question's words. One
  picture all the way through: a number line with the interval drawn around p̂ and the claimed value placed on it.
- **Covers.** All four lesson-10 skills (`inf-margin-of-error`, `inf-hypothesis-concept`, `inf-hypothesis-moe`,
  `inf-interpret`). Regrouped, said plainly: it adds `inf-sampling-variability` (from lesson 5) as one step, the
  reason a margin exists, and the OL interval step p̂ ± 1/√n. Three OL interval parts carry the HL tag
  `inf-ci-proportion` (2019 OL Q8(b)(ii), 2020 OL Q3(a)(ii), 2021 OL Q7(b)(ii)), though OL builds them with 1/√n.
  The 1.96 formula stays in lesson 11. For HL, one optional step uses the margin backwards to find n (2016 HL Q9(d),
  2026 HL Q2(a)).
- **Spec.** 1.7 OL column, PDF page 21, all common to OL and HL: "recognise how sampling variability influences the
  use of sample information", "recognise the concept of a hypothesis test", "calculate the margin of error for a
  population proportion", "conduct a hypothesis test on a population proportion using the margin of error", and
  interpret the analysis against the original question. The footnote defines the margin of error as "the maximum
  value of the radius of the 95% confidence interval". HL 1.7 says "build on the concept of margin of error".
- **Leaves out.** The HL margin 1.96√(p̂(1−p̂)/n), intervals for a mean, interval width (lesson 11). z-tests and
  p-values (lesson 12). The 2023 HL Q8(b)(ii) test on a mean. `stat-populations-samples` gets one sentence.
- **Exam evidence.**
  - OL: 24 primary parts, 145 marks, on every OL paper but 2016. One is mis-tagged: 2023 OL Q9(b)(i) (10 marks) is
    tagged `inf-margin-of-error` but only finds p̂ = 61/500 = 12.2%. On the skill, OL is 23 parts and 135 marks.
    A test part (`inf-hypothesis-moe`) is on every OL paper 2017-2026: 10 parts, 65 marks. OL sets it as a run:
    margin, interval, then test, 15 to 25 marks in all.
  - HL: 5 primary parts, 40 marks, in 5 years (2016, 2022, 2023, 2024, 2026). 13 parts and 140 marks counting any
    tag, because HL z-tests carry `inf-hypothesis-concept`. Only 2024 HL Q7(d) is an HL proportion test by margin
    of error.
  - `inf-hypothesis-concept` and `inf-interpret` are never a primary tag. `inf-interpret` is a secondary tag on one
    part (2021 OL Q7(b)(iii)); `inf-sampling-variability` on none.
- **Exam endings** (images checked with ls; neither main ending is used in `maths-skills/` or
  `pipeline/requirements/maths/lessons/`):
  - **HL: 2024 HL Q7(d), 10 marks.** 765 of 1000 customers, claim 75%, interval 0.7334 to 0.7966, fail to reject.
    Scale 10D (0, 3, 5, 7, 10), 4 steps: hypotheses, calculations, conclusion, reason. A part of 12 marks or less:
    yes. Paper `exam-images/maths/2024/higher-p2-q7-3.webp` (opened: part (d) only, a clean crop). Scheme
    `exam-images/maths/2024/higher-p2-q7-ms-3.webp` (opened). It also accepts the margin 1.96√((0.75)(0.25)/1000)
    or 1.96√((0.765)(0.235)/1000). About 5 minutes.
  - **OL: 2020 OL Q3(a)(i)-(iii), 15 marks** (5 + 5 + 5): margin 1/√1000, interval 76.2% ± 3.2%, test of the 80%
    claim "in the context of the question". Each answer box is 12 marks or less; the run is 15. No self-contained
    OL test of 12 marks or less exists: every OL test part leans on earlier parts. Paper
    `exam-images/maths/2020/ordinary-p2-q3-1.webp` (opened: Q3 header and (a) only). Schemes
    `exam-images/maths/2020/ordinary-p2-q3-ms-1.webp` and `ordinary-p2-q3-ms-2.webp`. **Scheme typo:** ms-2 writes
    the interval as "73% ≤ μ ≤ 79·2%" (opened); 76.2 + 3.2 is 79.4, and μ is the wrong symbol for a proportion.
    Bear must not copy either.
  - OL fallback: 2024 OL Q7(b)(iii), 10 marks, 10D (0, 3, 5, 7, 10). The stem gives 5.3% but not 27%, which the
    student must work out from 96/355 in (b)(ii) (a `fin-percentages` part), so quote it. Paper
    `exam-images/maths/2024/ordinary-p2-q7-4.webp` (opened: shows (b)(i)-(iii)). Scheme `ordinary-p2-q7-ms-3.webp`.
  - For the fade (teaching lens), each a different case: worked 2018 OL Q9(b) (TV show, reject, 20 marks; its crop
    `2018/ordinary-p2-q9-b.webp` carries cover-page text and needs a re-crop; (b)(i) is already a problem in
    `maths-skills/inf-margin-of-error.more.js`). Half-done 2023 OL Q9(b)(ii)-(iii) (500 students in Cork, inside, 10
    marks; quote p̂ = 12.2% from (b)(i); scheme `2023/ordinary-p2-q9-ms-3.webp`). Optional HL step 2026 HL Q2(a)
    (find n from a 3.4% margin, 10 marks, 10C; crop `2026/higher-p2-q2-1.webp` also shows (b)).
- **Opening check** (prerequisites only, new numbers, each says what answer it wants):
  1. "Use your calculator. What is the square root of 900? Give a whole number." (30; the root step of
     `ind-negative-fractional`.)
  2. "Write 0.125 as a percentage." (12.5%; `fin-percentages`.)
  3. "45 out of 300 people said yes. What percentage is that?" (15%; finding a sample percentage, `fin-percentages`.)
  The teaching lens's "Is 0.3 between 0.25 and 0.35?" was not used: it is too close to the lesson's own decision
  step.
  A wrong reply teaches the basic in a line or two. Replaced checks: 1 ÷ √400 is the margin formula itself
  (the `skills.json` example), 0.053 and 96/355 are the 2024 OL ending's numbers, and 0.034 is from 2026 HL Q2(a).
- **Main misconceptions.**
  - A conclusion with no interval: "if either a confidence interval or test statistic is not found, a conclusion
    cannot be drawn" (2024 HL Q7(d) scheme, `higher-p2-q7-ms-3.webp`).
  - Wrong hypotheses, e.g. H0 states the sample value: then "Step 3 (conclusion) cannot be considered correct", so
    Mid Partial Credit at most (same scheme).
  - Only one end of the interval: "one boundary formed" is Mid Partial Credit on 2024 OL Q7(b)(iii)
    (`2024/ordinary-p2-q7-ms-3.webp`) and High Partial Credit on 2018 OL Q9(b)(ii) (`2018/ordinary-p2-q9-ms-2.webp`).
    Learn tip: "Work out both ends of an interval" (`maths-skills/inf-hypothesis-moe.js`, 2021).
  - Conclusion without a reason, or not in context: Full Credit −1 (2024 OL ms-3); "not in context" is penalised in
    `2020/ordinary-p2-q3-ms-2.webp`.
  - Putting the margin in as 3.4 instead of 0.034: Low Partial Credit work in `2026/higher-p2-q2-ms-1.webp`.
  - No or wrong rounding of the margin: a * (`2024/ordinary-p2-q7-ms-2.webp`; `learn/out/B80.json` OL tips).
  - "Fail to reject" read as "the claim is proved". A guess, not repo evidence. The 2024 HL scheme accepts "there is
    not enough evidence to conclude that this percentage has changed", so teach that wording.
  - "A bigger sample gives a bigger margin". A guess; the learn text refutes it: "the margin shrinks as $n$ grows"
    (`maths-skills/inf-margin-of-error.js`).
  - Source gap: the repo has no maths point MCQs and no maths Chief Examiner's Report (see "Brief problems"). These
    are scheme notes and tips, not evidence of what students believe.
- **Level consequence.** Common core. All five skills are OL in `skills.json` (chapter maths23), and HL inherits
  them (spec page 21). OL students get the whole lesson and the 2020 OL ending. HL students get the same lesson,
  the find-n step and the 2024 HL ending. Nothing in it is HL-only.
- **Prerequisites from earlier lessons.** None of the 12. `inf-margin-of-error` needs `ind-negative-fractional`
  (maths17, strand 3). `inf-interpret` needs `inf-sampling-variability`, which needs `stat-populations-samples`
  (lesson 5, examined once: 2022 OL Q10(a), 5 marks); the lesson teaches that idea in one step. A student who fails
  a check gets a one-line fix and the Necessary Skills link to the learn page.
- **How the maths flow fits.** The arithmetic is short, so copybook-first works per step: the student writes the
  margin and the interval in the copybook, then types the two ends and the decision. Coloured steps already exist
  with a two-colour legend, "the value being tested" and "the ends of the 95% interval"
  (`maths-skills/inf-hypothesis-moe.js` and `.more.js`). Pictures: no diagram exists yet for
  `inf-margin-of-error`, `inf-hypothesis-moe` or `inf-hypothesis-concept` (`diagram` and `graph` are null). One is
  needed: the interval on a number line, with n changing its width and the claimed value inside or outside.
- **For.** It needs no earlier lesson. It is the same skill at both levels. The most regular OL routine in the
  strand (a test on every OL paper 2017-2026). Its HL ending is a clean, self-contained 10-mark crop whose 4 scheme
  steps become the shape of the student's answer. Coloured-step material exists, and neither ending is in it.
- **Against.** Light at HL: 40 primary marks, against lesson 9's 220. Only one HL proportion test exists (2024), so
  the worked and half-done examples come from OL parts. The skill is small: it may run 30-40 minutes (a guess) and
  need the "why" (sampling variability) and the find-n step to fill 40-60. Little algebra, so it tests the
  coloured-steps pattern less than lesson 9 would. No OL ending of 12 marks or less in one box run.
- **Time guess.** About 45 minutes: about 28 teaching and 17 testing, the exam about 5 of those. Not measured.

### B. Lesson 9, the normal curve and z-scores (whole, 4 skills)

- **Skill.** Turn a value into a z-score with z = (x − μ)/σ. Read the area from the normal tables, using symmetry
  and 1 − P for the other side. Then work backwards from a percentage to a value. The empirical rule (68%, 95%,
  99.7%) is the first, table-free version, and the whole of the OL lesson. One picture: a bell curve with a shaded
  area that moves with x.
- **Covers.** `stat-empirical-rule`, `stat-z-score`, `stat-normal-prob`, `stat-normal-inverse` (all of maths24).
  Related idea: the rule and the tables give slightly different answers, both accepted (81.5% and 81.85%; tip in
  `pipeline/requirements/maths/learn/out/B83.json`, on 2018 HL Q2(b)(iii)).
- **Spec.** OL 1.7 (page 21) "make decisions based on the empirical rule". HL 1.3 (page 17) "solve problems
  involving reading probabilities from the normal distribution tables". The spec has no separate z-score outcome;
  `skills.json` files `stat-z-score` under 1.6, whose HL outcomes are outliers and percentiles.
- **Leaves out.** Sampling distributions, confidence intervals and z-tests (lessons 11 and 12). Percentiles (lesson
  6). Calculating σ (exam parts give μ and σ). The normal approximation to the binomial ("not required", spec 1.3).
- **Exam evidence.**
  - HL: 25 primary parts, 220 marks, on every HL paper 2016-2026 (none in 2015; counting any tag, 2015 HL Q2(c)
    adds it, 30 parts and 265 marks in all 12 years). 2021-2026: 12 parts, 110 marks. By skill: `stat-normal-inverse`
    11 parts, 95 marks; `stat-normal-prob` 6, 60; `stat-z-score` 6, 55; `stat-empirical-rule` 2, 10. 22 of the 25
    are 10 marks or less.
  - OL: only `stat-empirical-rule`: 13 parts, 100 marks, 9 years (not 2016, 2018 or 2023). The other three skills
    are HL in `skills.json` and have 0 OL parts.
- **Exam endings** (images checked with ls; none has a clean crop):
  - **HL: 2026 HL Q10(a)(ii), 10 marks.** 90% spend less than X; μ = 46.02, σ = 11.72; X = €61. Tags
    `stat-normal-inverse`, `stat-z-score`. Scale 10D (0, 2, 5, 8, 10), 4 steps; 1.28 or 1.29 accepted. Paper
    `exam-images/maths/2026/higher-p2-q10-1.webp` (shows (a)(i) too: quote or crop). Scheme `higher-p2-q10-ms-2.webp`.
    Not used in any existing maths lesson.
  - HL alternatives. 2026 HL Q10(a)(i) shares a stem and a page with (a)(ii), so use one of the two only: 10 marks, P(X > 50) = 37%,
    10D in 4 different steps, a * for no rounding or a decimal where a percentage is asked (`higher-p2-q10-ms-1.webp`).
    Or, separately, 2023 HL Q8(a), 10 marks, a negative z (−1.03) handled by symmetry, 10D (0, 3, 5, 8, 10)
    (`2023/higher-p2-q8-1.webp` also shows the stem and (b)(i); no `-a` crop exists; scheme `higher-p2-q8-ms-1.webp`).
  - **OL: 2024 OL Q5(a)(ii), 10 marks.** Empirical rule, 2.5% slept at least 9 hours. Scale 10C (0, 4, 5, 10).
    "Use of Z score would merit at most L.P.C." Paper `exam-images/maths/2024/ordinary-p2-q5-1.webp` (needs the (a)(i)
    curve). Scheme `ordinary-p2-q5-ms-1.webp`. Or 2022 OL Q4(b)(i)-(ii), 10 marks, 10C (0, 3, 7, 10)
    (`2022/ordinary-p2-q4-2.webp` also shows (c); scheme `ordinary-p2-q4-ms-2.webp`). Avoid 2021 OL Q5(a): it is
    already a worked problem in `lessons/fixed/F07.json` and `lessons/out/L22.json`.
  - For the fade, the teaching lens proposed 2024 HL Q7(a)(i) worked and (a)(ii) half-done (5 + 10 marks). Caution:
    (a)(i) is already in `maths-skills/stat-z-score.js` and L23, and Q7 is the same question as lesson 10's exam
    (2024 HL Q7(d)), so if both lessons ship, pick other parts.
- **Opening check** (prerequisites only):
  1. "Does the standard deviation measure the centre or the spread of a set of data? Answer centre or spread."
     (Spread; the meaning of σ from lesson 6.)
  2. "Solve (x − 30) ÷ 8 = 2.5 for x. Give x." (50; `sim-linear-2`.)
  3. "Work out 1 − 0.8413. Give a decimal." (0.1587; needed for "more than".)
  Replaced checks: "2 standard deviations above the mean" and "95% in the middle" are the lesson's own idea;
  130/100/15 is the `skills.json` example for `stat-z-score`; 0.3669 to 37% is the 2026 exam's last step.
- **Main misconceptions.**
  - Reading the table value as the answer to "more than". The tables give only the left area
    (`maths-skills/stat-normal-prob.js` learn text; `learn/out/B84.json` tip: a diagram stops you using the wrong
    side). Model 1 − P(Z < z), as in the 2026 HL Q10 scheme.
  - Using the z for 10% when "top 10%" is asked: Low Partial Credit only (`2024/higher-p2-q7-ms-1.webp`); B84 tip,
    "Top 10% means 90% below" (2021 HL Q8(a)(i)).
  - Sign of z: z = 1.03 is accepted but "must be handled correctly for Step 3" (`2023/higher-p2-q8-ms-1.webp`).
  - Not rounding z to 2 places before the lookup (B84 tip, 2021 HL Q8(a)(ii)). Thinking only one table value is
    accepted (1.28 and 1.29 both are, `2026/higher-p2-q10-ms-2.webp`).
  - A decimal where a percentage is asked, or no rounding: a * (`2026/higher-p2-q10-ms-1.webp`).
  - OL: a 95% range is 4σ wide, not 2σ ("4σ = 178.7 − 147.9", `2021/ordinary-p2-q5-ms-1.webp`); forgetting to split
    the outside 5% between two tails (worked solutions 2024 OL Q5(a)(ii), 2022 OL Q4(b)); using z where the rule is
    asked (2024 OL scheme).
  - "A negative z means a negative probability". A guess, no repo source.
- **Level consequence.** Mostly HL. Three of four skills are HL-only. An OL student gets the empirical-rule half
  (about a third of the lesson, a guess) and an OL ending, so in effect it is two lessons sharing one picture.
- **Prerequisites from earlier lessons.** Lesson 6: `stat-z-score` and `stat-empirical-rule` need `stat-sd`. Only
  the meaning of σ is needed, since questions give μ and σ. `stat-normal-inverse` also needs `sim-linear-2`
  (maths5). A student who fails check 1 gets a one-line fix and the Necessary Skills link to the `stat-sd` learn
  page (`learn/out/B02.json`). A miss on check 2 adds one coloured rearranging line before the "equation in X" step.
- **How the maths flow fits.** The best fit for coloured steps: z, then the table value, then 1 − P, then the
  answer, each term keeping its colour. Copybook-first: the student sketches and shades the curve in the copybook,
  which the scheme pays for (2026 HL Q10 Low Partial Credit includes "a normal curve drawn with some relevant
  work"), then types z and the answer. Pictures: SVG diagrams exist for all four skills (`maths-skills/stat-*.js`
  `learn.diagram`); the moving shaded curve is the planned interactive graph. A picture of the normal table from the
  Formulae and Tables booklet is needed, and none is in the repo. Coloured-step lessons exist for all four skills
  (`pipeline/requirements/maths/lessons/out/L23.json`, L22, `lessons/fixed/F07.json`).
- **For.** The clearest HL marks in the strand (220, every HL paper 2016-2026). One procedure with a 4-step scheme
  that pays for method (2 steps = 5/10). The base for lessons 11 and 12. An unused 2026 ending.
- **Against.** Not one skill-set for both levels. Needs lesson 6's σ, which isn't built. No clean crop for any
  ending. Needs the student's own tables booklet. Four skills with lookups is long: 50-60 minutes HL, about 25 OL
  (guesses).

### C. Lesson 4, trimmed to expected value and fair games

- **Skill.** Find E(x) = Σ x·P(x) from a table of outcomes and probabilities. Use it to decide: is the game fair,
  which option is better, who gains. Work backwards to an unknown prize or probability.
- **Covers.** `prob-expected-value` only. Spec 1.2 OL column, page 17, common to both levels: "calculate expected
  value and understand that this does not need to be one of the outcomes" and "recognise the role of expected value
  in decision making and explore the issue of fair games".
- **Leaves out.** `prob-bernoulli-3`, `prob-first-success`, `prob-binomial`, `prob-kth-success` (their own chain,
  16 HL and 6 OL primary parts; `prob-binomial` alone is 85 HL marks). Sample spaces (lesson 2): exam parts give
  the probabilities in a table.
- **Exam evidence.** HL: 12 parts, 120 marks, in 8 years, on every HL exam 2021-2026 (8 parts, 80 marks; 2023's is
  on Paper 1, Q8(e)). OL: 7 parts, 60 marks, 7 years. Across both levels, 180 primary marks is the second-highest of
  the 58 strand-1 skills, behind `stat-averages` (230).
- **Exam endings.**
  - **HL: 2024 HL Q2(a), 10 marks.** A fair game costing €10; set E(winnings) = 10, x = 40. Tags
    `prob-expected-value` and `eq-linear`. Scale 10C (0, 4, 6, 10); "Fully correct equation" is High Partial Credit.
    Paper `exam-images/maths/2024/higher-p2-q2-1.webp` (also shows (b): quote (a) and its table). Scheme
    `higher-p2-q2-ms-1.webp`. Not in any existing maths lesson (`maths-skills/`, L14 and F05 use only (b)).
  - **OL: 2026 OL Q5(b), 5 marks.** Probabilities from sector angles, set E = 0, X = 22; "−20 written" is credited.
    Scale 5D (0, 2, 3, 4, 5). Paper `exam-images/maths/2026/ordinary-p2-q5-2.webp` ((b) only, clean). Scheme
    `ordinary-p2-q5-ms-1.webp`. Short (about 2.5 minutes). A 10-mark OL option is 2024 OL Q9(c) (10C;
    `2024/ordinary-p2-q9-c.webp`, scheme `ordinary-p2-q9-ms-2.webp`), but it is the first worked problem in
    `pipeline/requirements/maths/lessons/out/L15.json`.
- **Opening check** (prerequisites only):
  1. "A spinner has only red, blue and green. P(red) = 0.3 and P(blue) = 0.5. What is P(green)? Give a decimal."
     (0.2.)
  2. "Write 45% as a decimal." (0.45.)
  3. "Solve 0.5x − 3 = 7. Give x." (20; `eq-linear`.)
  Replaced checks: "4 × 0.25 + 10 × 0.05" is Σx·P(x), the lesson's own sum; 0.3x − 2 = 10 gives x = 40, the HL
  ending's answer; one set reused the ending's probabilities.
- **Main misconceptions.**
  - Leaving out the cost to play. 2024 HL Q2(a) defines fair as "the expected value of the winnings, taking the cost
    into account, is €0" (`2024/higher-p2-q2-1.webp`).
  - A loss not entered as negative: "Losing 20 points counts as −20" (worked solution 2026 OL Q5(b);
    `2026/ordinary-p2-q5-ms-1.webp`).
  - The wrong viewpoint: the organisers' gain is the player's loss (`learn/out/B69.json` tip, 2018 HL Q1(a)).
  - Finding both expected values but not saying which option is better (B69 tip, 2022 HL Q8(d)(i)).
  - Missing that the probabilities sum to 1 when one is unknown (B69 tip, 2025 HL Q10(e)).
  - Thinking the expected value must be one of the outcomes (spec 1.2 names it).
  - OL: a fair-game verdict without the reason (B69 OL tip, 2023 OL Q10(d)).
- **Level consequence.** Common core: OL in `skills.json`, examined at both levels. OL also sets an unknown prize
  (2026 OL Q5(b) is tagged `eq-linear`). HL adds harder unknowns (2026 HL Q10(c)(i), answer (4 − p)/9) and comparing
  options. No HL-only skill.
- **Prerequisites from earlier lessons.** `prob-equally-likely` (lesson 2) is the only `skills.json` prereq, and
  it is Junior Cycle level. Every ending gives its probabilities, so lesson 2 is not needed first. Unknowns need
  `eq-linear`. A miss on check 1 adds one line on "probabilities add to 1"; a miss on check 3 adds one coloured
  rearranging line before the "find x" example.
- **How the maths flow fits.** Copybook-first suits the table: the student writes each x·P(x) product, then the
  sum, then the equation. Coloured steps: each outcome keeps its colour from the table into its term. Pictures: the
  outcome table, and a spinner for the OL ending. Coloured-step material exists
  (`pipeline/requirements/maths/lessons/out/L15.json`).
- **For.** One skill a student can finish. On every HL exam 2021-2026 and examined at both levels. Needs no
  earlier lesson. The outcome is about deciding, and the scheme pays for setting up the equation (6/10). Easy
  everyday contexts.
- **Against.** Smaller totals (120 HL marks against 220 for lesson 9 and 295 for lesson 3). It may run under 40
  minutes (a guess, about 40 with about 25 teaching) unless fair games, comparing options and unknowns are all
  taught. The OL ending is only 5 marks. The HL ending needs quoting. Less of a "teach the why" lesson than A.

## Recommendation

**Agree: lesson 10 (A), regrouped with sampling variability as one step.** The earlier recommendation was made
before the evidence; the evidence supports it, for these reasons in order:

1. It needs no earlier lesson of the 12. Lesson 9 needs lesson 6's σ, which isn't built.
2. It serves both levels with one lesson. Lesson 9 is three-quarters HL-only.
3. It has the only clean, self-contained HL ending of the three: 2024 HL Q7(d), 10 marks, its own crop, unused.
4. Its 4-step scheme (hypotheses, calculations, conclusion, reason) gives the student a fixed answer shape.

The cost, in numbers: at HL it is 40 primary marks (140 with secondary tags), against lesson 9's 220. If the user
wants the most HL marks first, lesson 9 is the choice, and it should come second either way, since lessons 11 and
12 build on it. Lesson 4 is the safe short option if the user wants a single-formula lesson.

## How a Maths lesson differs from a Biology one

What LESSONS.md would need to change, for the user:

- **Notes.** §4 and the stage-4 fact-check use `content/<subject>/` notes. There is no `content/maths/`. Maths
  facts live in the learn whiteboards (`maths-learn.js`, `pipeline/requirements/maths/learn/out/`), the skill packs
  (`maths-skills/*.js`) and the bank's worked solutions. §4 needs a maths row.
- **Copybook first.** Agreed for maths (memory note maths-skill-teaching): the student works in the copybook before
  the walkthrough. Bear can't see the copybook, so a step must ask for the key numbers or the next line typed, not
  the whole working.
- **Working in KaTeX, in coloured steps.** `say` lines and model answers need maths notation, and a term keeps its
  colour line to line. The player and Bear's notes must render KaTeX; the 500-character box must hold typed maths
  (how a student types √, ±, H0: p = 0.75 or an interval is open).
- **Marks are levels, not points.** Maths schemes mark a part on a scale (10D: 0, 3, 5, 7, 10) by the number of
  steps correct, with a * slip penalty of 1 mark. §10's "list the scheme's mark points word for word" and "marks add
  up to N" don't fit. The exam note should list the scheme's steps and its Low, Mid and High Partial Credit lines.
- **The fade uses parts of one question.** Maths questions run in chains (margin, then interval, then test), so
  worked, half-done and exam steps are often parts of one question. §5 "a different case" and §12 "no earlier step
  cites the exam's own part" need a rule for this.
- **Calculators.** Many answers are calculator results (the scheme gives full marks for a correct calculator sd
  with no working). Bear can't see the calculator, so key presses must be general, or the user decides models.
- **Formulae and Tables booklet.** Normal tables, and later formulae, come from the booklet. Lessons need its pages
  as pictures, or must tell the student to open their own.
- **Graphs.** Interactive graphs are planned (JSXGraph, memory note maths-skill-teaching). §13 should say when a
  moving graph replaces a fixed SVG.
- **Necessary Skills.** Maths has a prereq graph. The opening check's "fix a basic in a line" can link to the
  prereq's learn page instead.
- **Level.** The app's maths level comes from onboarding, default Higher, with no switcher on lessons (memory note
  maths-skill-teaching). §18's level question matters more here: OL and HL papers differ more than in Biology.

## Brief problems found (LESSONS.md, for maths)

- **§1 "Maths keeps its own skill-lesson flow"** is now overridden by the user and should be updated.
- **§12 "offSpec false"** can't be checked: the maths bank has no `offSpec` field. The 2027 rule rests on
  `maths-exam-info.js` line 77.
- **§12 "a part of 12 marks or less"**: unclear whether it means one answer box or the run the student answers.
  2020 OL Q3(a) is 5 + 5 + 5: every box fits, the run is 15. The Biology file read it per box (2020 HL Q4(b)-(f),
  15 marks). §11 and §12 should say.
- **§10 assumes additive mark points.** Maths is scale-marked with * penalties (see above).
- **§4 Misconceptions sources don't exist for maths.** No maths point MCQs (`*-point-mcqs.js` and
  `drafts/point-mcqs/` cover 9 other subjects) and no Chief Examiner's Report (the "Chief Examiner" hits in
  `exam-papers/maths/text.json` are scheme boilerplate). Every trap here is a scheme note, a learn tip or a guess.
- **§12 reuse rule against existing maths material.** The skill packs and `lessons/out/` already walk through many
  past parts (2018 OL Q9(b)(i), 2021 OL Q5(a), 2024 OL Q9(c), 2024 HL Q7(a)(i)). The brief doesn't say whether a
  Bear lesson may reuse a part a student has already seen in a skill lesson.
- **No rule for parts the bank tags wrongly.** 2023 OL Q9(b)(i) is tagged `inf-margin-of-error` but finds p̂ only.
  The `skills.json` level of `inf-ci-proportion` (HL) clashes with three OL parts tagged with it.
- **§12 "stop and ask"** names only essay subjects. For maths every lens found a ≤12 box, so it didn't trigger, but
  the rule should say it covers any subject.
- **§2 file naming**: this is the first maths file, so `01-candidates.md` is fine, but the next maths lesson's re-run
  has the same naming problem the Biology file logged.

## Bank and content errors found (to fix at source after sign-off)

- `pipeline/requirements/maths/skill-tags.json`: `maths-pp-2023-ordinary-p2-q9#(b)(i)` tagged
  `inf-margin-of-error`; it only finds p̂ = 12.2% (`exam-images/maths/2023/ordinary-p2-q9-ms-2.webp`). Other tags were
  not audited.
- `skills.json` level HL for `inf-ci-proportion`, while 2019 OL Q8(b)(ii), 2020 OL Q3(a)(ii) and 2021 OL Q7(b)(ii)
  carry it as primary.
- `maths-skills/inf-margin-of-error.js` learn text says OL asks the margin "every year from 2015 to 2025", but its
  own OL `byYear` has 0 for 2016, and no 2016 OL part asks it.
- Scheme typo, 2020 OL Q3(a)(iii) (`exam-images/maths/2020/ordinary-p2-q3-ms-2.webp`): "79·2%" should be 79.4%, and μ
  is used for a proportion. The bank's worked solution already has [73%, 79.4%].
- `stat-normal-inverse` lists `sim-linear-2` as a prereq, though the step is a one-unknown linear equation. Possibly
  a `skills.json` slip; not checked further.
