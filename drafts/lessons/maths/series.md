# Maths, strand 1: the lesson series (plan for review)

The user's rule (2026-12-14): each chapter is a numbered series, basic first, each lesson a few topics, then a chapter
test that teaches nothing and tests everything (LESSONS.md §3, §19). The data is `series.json`; run
`node scripts/check_lesson_series.cjs maths`, which checks that every skill is taught once and before it's needed.
Chapters run Probability, then Statistics, then the normal curve, then inference, because inference needs the normal
curve and the normal curve needs standard deviation. Minutes are guesses: about 25-30 a lesson at §6's rates.

Levels come from `skills.json` (JC = Junior Cycle, revised in lesson 1s). "Parts" are tagged past-paper parts
2015-2026 (HL / OL), including parts where the skill is secondary.

```
Probability 1: Outcomes and chance [JC] 4 skills, tagged parts HL 23 / OL 37; from outside strand: num-fractions
Probability 2: Combining events [OL/HL] 3 skills, tagged parts HL 24 / OL 29
Probability 3: Tree diagrams, with and without replacement [OL/HL] 4 skills, tagged parts HL 20 / OL 14; from outside strand: ind-laws
Probability 4: Expected value and fair games [OL] 1 skills, tagged parts HL 12 / OL 7
Probability 5: Counting arrangements [OL] 3 skills, tagged parts HL 11 / OL 12
Probability 6: Counting selections [HL] 2 skills, tagged parts HL 11 / OL 1
Probability 7: The binomial distribution [HL] 2 skills, tagged parts HL 17 / OL 0
Probability 8: Conditional probability and independence [HL] 2 skills, tagged parts HL 12 / OL 1
Statistics 1: Types of data and averages [OL/JC] 2 skills, tagged parts HL 7 / OL 29; from outside strand: num-order-operations
Statistics 2: Averages from tables, and working backwards [OL] 1 skills (continues stat-averages), tagged parts HL 8 / OL 29
Statistics 3: Collecting data [OL/HL] 5 skills, tagged parts HL 1 / OL 2
Statistics 4: Charts and the shape of data [JC/OL] 3 skills, tagged parts HL 1 / OL 18; from outside strand: num-ratio-proportion
Statistics 5: Measuring spread [OL/HL] 4 skills, tagged parts HL 4 / OL 14
Statistics 6: Comparing data sets [OL/HL] 3 skills, tagged parts HL 1 / OL 7
Statistics 7: Scatter plots and correlation [OL/HL] 3 skills, tagged parts HL 12 / OL 10; from outside strand: line-equation
The normal curve 1: The empirical rule [OL] 1 skills, tagged parts HL 2 / OL 13
The normal curve 2: z-scores and normal tables [HL] 2 skills, tagged parts HL 38 / OL 0
The normal curve 3: Working backwards from a probability [HL] 1 skills, tagged parts HL 13 / OL 0; from outside strand: sim-linear-2
Inferential statistics 1: Samples, variability and margin of error [OL] 4 skills, tagged parts HL 6 / OL 24; from outside strand: ind-negative-fractional
Inferential statistics 2: Hypotheses and testing a proportion [OL/HL] 3 skills, tagged parts HL 16 / OL 22
Inferential statistics 3: Confidence intervals for a mean [HL] 3 skills, tagged parts HL 13 / OL 1
Inferential statistics 4: z-tests and p-values [HL] 2 skills, tagged parts HL 14 / OL 0
ok: 22 lessons, 58 skills, each taught once, every need taught first
```

Each chapter then has its test: Probability, Statistics, The normal curve and Inferential statistics chapter tests.

## Changed after a teacher's review (same day)

- **Without replacement moved to Probability 3**, so Ordinary Level gets it: OL papers ask it, solved by counting
  what's left (2022 OL Q7(c); 2024 OL Q2(c),(d), 15 marks). `skills.json` says it needs conditional probability
  and is HL; `series.json` overrides that prerequisite, to be fixed at source once you agree.
- **Arrangements sit just before selections** (Probability 5 and 6), so "does order matter?" is taught where
  students mix them up. Probability 1-5 are JC/OL; 6-8 are HL.
- **Collecting data is Statistics 3**, as close to the syllabus order as the split allows.
- **The normal curve is three lessons**, so OL has a whole lesson (the empirical rule) and the two big HL table
  methods each get room.

- **Statistics 1 split in two** (your decision, 2026-12-14): as one lesson it was about 45 minutes. Statistics 1,
  "Types of data and averages", teaches the types of data, the averages and range of a list, and the mean-to-total
  move. Statistics 2, "Averages from tables, and working backwards", teaches frequency tables, grouped data, and
  working back from a median or from two unknowns. `stat-averages` runs across both, so Statistics 2 lists it under
  `continues` (the checker requires an earlier lesson to start it). Split the skill in `skills.json` once you agree. The tagged-part counts for Statistics 1 and 2 above overlap: both
  count every `stat-averages` part.
  The unsplit outline and its four review logs are kept as `maths-statistics-1-outline-v3-unsplit.md`.

## Open decisions (yours)

1. **Where Ordinary Level ends.** In Probability and the normal curve, OL ends at a lesson boundary. In Statistics,
   HL skills sit inside lessons 3-7 (sampling methods, percentiles, outlier effect, comparing, correlation, line of
   best fit). Skip HL steps for OL students, or teach everyone everything? (LESSONS.md §18, Level.)
2. **Probability 4 is one skill** (expected value and fair games), likely about 20 minutes. Keep it short, or move
   relative frequency in from Probability 1 ("In the long run")? Probability 1's outline already teaches expected
   frequency, so Probability 4 must not repeat it.
3. **`prob-addition-rule` is labelled HL** in `skills.json`, but OL papers ask it. Fix the label at source?
4. **A skill across two lessons.** LESSONS.md §3 says every topic is taught exactly once. The Statistics split needs
   `continues` (a lesson may carry on a skill an earlier lesson started). Keep it as the way to split a skill that
   won't fit one lesson, or split `stat-averages` into two skills in `skills.json` so the rule stays exact?
