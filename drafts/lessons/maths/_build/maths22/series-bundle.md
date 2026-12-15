# Series plan brief (Opus, `lesson-planner`)

Plan the lesson series for maths/maths22. Read only this bundle; do not explore the repo. At most 3 turns.
- Output 1: the chapter's entry for `drafts/lessons/maths/series.json`, in exactly the format of the example chapter
  below (`chapter`, `series`, `lessons[]` with `n`, `title`, `skills` (or the subsection ids for a non-maths subject),
  optional `continues`, optional `why`). Add it with Edit; never regenerate the file.
- Output 2: the matching section of `drafts/lessons/maths/series.md`: per lesson, the exam part chosen from the evidence
  (its key from the summary table), and why the order is basic first (§3).
- Every skill/subsection is taught exactly once; no lesson needs one taught later. Use the prerequisites listed below.
- Then run `node scripts/check_lesson_series.cjs maths` (maths) and report its last line. The user agrees the plan (§2 gate).


---

## Rules: LESSONS.md

## 3. Planning the series

(Until 2026-12-14 this section picked one skill from a top 3. The user replaced that with whole-chapter series;
the old candidate files, such as `drafts/lessons/maths/01-candidates.md`, are kept for their evidence.)
- **Basic first.** Order the chapter's topics by what each needs: prerequisites before the topics that use them,
  then by level (Junior Cycle, then Ordinary, then Higher). Lesson 1 is the most basic concepts of the chapter.
  Exam marks don't decide the order; they decide each lesson's ending and how much its chapter test asks.
- **A few topics a lesson.** Usually two to four, grouped so the student meets the ones they must tell apart
  together. Aim for about 25-30 minutes at §6's rates. A single topic is a lesson only when it is big enough.
- **Every topic exactly once.** Every skill (maths) or learning outcome of the chapter is in exactly one lesson,
  except practicals (§1), which are listed as left out. One exception is being tried, not yet agreed: a skill too big
  for one lesson is started in one and carried on in the next, which lists it under `continues` in series.json; the
  checker fails if no earlier lesson starts it (Statistics 1 and 2, `stat-averages`, 2026-12-14; series.md decision 4).
- **Chapters in order too.** A chapter whose topics need another chapter's comes after it (maths24, the normal
  curve, comes before maths23, inference). List needs from outside the series by id.
- **Higher Level only** topics are marked in the plan, so an Ordinary Level student can see where their course
  ends (the level question is open, §18).
- `scripts/check_lesson_series.cjs <subject>` checks the coverage and the order, and counts the tagged exam parts
  per lesson (maths has `skill-tags.json`; other subjects need an equivalent before the script can run for them).
- **Count exam frequency from the bank, not from memory.** Use real past-paper parts, with years, levels and marks.
  Keep 2027 sample-paper evidence separate, and flag formats that are gone from 2027.
- A skeptic re-checks every claim against the repo. For osmosis, 8 of 34 claims were wrong.

---

## 21. Scope: how many lessons

Counted 2026-12-15 from `content/<subject>/` (subsections) and maths `skills.json`. Lessons per chapter = about one
per two subsections (bio10: 3 subsections, 2 lessons), or one per 2.6 maths skills (strand 1: 58 skills, 22
lessons). All counts are guesses until each series plan is made. Not included: languages, English and Accounting,
which have no `content/` notes.

| Subject | Chapters | Subsections or skills | Lessons (guess) |
|---|---|---|---|
| Biology | 36 | 163 | 82 |
| Business | 20 | 66 | 33 |
| Chemistry | 26 | 67 | 34 |
| Economics | 18 | 59 | 30 |
| Geography | 25 | 98 | 49 |
| History | 12 | 128 | 64 |
| Home Economics | 36 | 199 | 100 |
| PE | 13 | 61 | 31 |
| Physics | 26 | 66 | 33 |
| Maths | 26 | 361 skills | 139 |
| **Total** | **238** | | **about 595, plus 238 chapter tests** |

**Building it:** to be measured. The figure is the plan % per lesson from the first builds under §20, × 595 lessons,
plus the chapter tests and series plans. Log each build's plan % before and after in `drafts/lessons/cost-log.csv`
(`drafts/lessons/COST_PLAYBOOK.md` §3), and fill this in after the first three lessons.

Any estimate before then is a guess, and must say so. The only figure so far is the user's week: 3-4 lessons, plus a
lot of other work, used about 25% of the weekly limit. That isn't split by task, so it gives no per-lesson rate.

---

## Format example: the agreed chapter maths20 from series.json

File note: Maths strand 1 lesson series, basic first (user, 2026-12-14). Each chapter: numbered lessons of a few skills, then one chapter test. Checked by scripts/check_lesson_series.cjs. Revised 2026-12-14 after a teacher review: without-replacement moved to Probability 3 for OL; arrangements next to selections; Collecting data second (syllabus 1.5 before 1.6); the normal curve split so OL has a whole lesson.

prereqOverrides (agreed, fixed at source later): {"prob-without-replacement":{"prereqs":["prob-tree"],"why":"OL papers ask it, solved by counting what is left (2022 OL Q7(c); 2024 OL Q2(c),(d), 15 marks): no P(B|A) needed. skills.json lists prob-conditional and level HL; fix at source once the user agrees the plan."}}

```json
{
  "chapter": "maths20",
  "series": "Probability",
  "lessons": [
    {
      "n": 1,
      "title": "Outcomes and chance",
      "skills": [
        "prob-counting-principle",
        "prob-sample-space",
        "prob-equally-likely",
        "prob-relative-frequency"
      ]
    },
    {
      "n": 2,
      "title": "Combining events",
      "skills": [
        "prob-venn",
        "prob-independent",
        "prob-addition-rule"
      ]
    },
    {
      "n": 3,
      "title": "Tree diagrams, with and without replacement",
      "skills": [
        "prob-tree",
        "prob-bernoulli-3",
        "prob-first-success",
        "prob-without-replacement"
      ]
    },
    {
      "n": 4,
      "title": "Expected value and fair games",
      "skills": [
        "prob-expected-value"
      ]
    },
    {
      "n": 5,
      "title": "Counting arrangements",
      "skills": [
        "prob-factorial",
        "prob-npr",
        "prob-arrangement-restrictions"
      ]
    },
    {
      "n": 6,
      "title": "Counting selections",
      "skills": [
        "prob-ncr",
        "prob-selection-restrictions"
      ]
    },
    {
      "n": 7,
      "title": "The binomial distribution",
      "skills": [
        "prob-binomial",
        "prob-kth-success"
      ]
    },
    {
      "n": 8,
      "title": "Conditional probability and independence",
      "skills": [
        "prob-conditional",
        "prob-independence-test"
      ]
    }
  ]
}
```


---

## This chapter's skills (21)

Chapter maths22. "Tagged parts" is HL/OL past-paper parts tagged to the skill (primary or secondary); marks are their total.

| skill | level | syllabus | title | prerequisites | HL/OL parts | marks |
|---|---|---|---|---|---|---|
| stat-data-types | OL | 1.4 | Classify data | none | 0/2 | 10 |
| stat-populations-samples | OL | 1.4 | Distinguish population and sample; judge generalisation | none | 0/1 | 5 |
| stat-averages | JC | 1.6 | Find mean, median and mode (incl. frequency tables) | num-order-operations (maths10) | 7/27 | 325 |
| stat-charts | JC | 1.6 | Draw bar, pie, line plot, histogram and stem-and-leaf | num-ratio-proportion (maths10) | 1/16 | 160 |
| stat-srs-bias | OL | 1.5 | Select a simple random sample and spot bias | stat-populations-samples (this chapter) | 0/1 | 10 |
| stat-study-types | OL | 1.5 | Identify surveys, observational studies and designed experiments | stat-populations-samples (this chapter) | 0/0 | 0 |
| stat-quartiles-iqr | OL | 1.6 | Find quartiles and the interquartile range | stat-averages (this chapter) | 3/4 | 70 |
| stat-scatter-correlation | OL | 1.6 | Read scatter plots and correlation | stat-charts (this chapter) | 4/10 | 135 |
| stat-outliers | OL | 1.6 | Recognise outliers | stat-quartiles-iqr (this chapter) | 0/1 | 5 |
| stat-grouped-mean | OL | 1.6 | Estimate the mean of grouped data | stat-averages (this chapter) | 1/2 | 40 |
| stat-choose-display | OL | 1.6 | Select an appropriate graphical/numerical summary | stat-data-types (this chapter), stat-charts (this chapter) | 0/2 | 10 |
| stat-distribution-shape | OL | 1.6 | Describe a distribution's shape | stat-charts (this chapter) | 0/0 | 0 |
| stat-back-to-back | OL | 1.6 | Compare data sets with back-to-back stem-and-leaf plots | stat-charts (this chapter), stat-quartiles-iqr (this chapter) | 0/6 | 45 |
| stat-plan-collect | OL | 1.5 | Design a plan and questions to collect data | stat-srs-bias (this chapter) | 0/0 | 0 |
| stat-sd | OL | 1.6 | Calculate standard deviation (calculator) | stat-averages (this chapter) | 1/9 | 85 |
| stat-percentiles | HL | 1.6 | Use percentiles for relative standing | stat-quartiles-iqr (this chapter) | 0/0 | 0 |
| stat-sampling-methods-hl | HL | 1.5 | Define stratified, cluster and quota sampling; role of randomisation and controls | stat-srs-bias (this chapter), stat-study-types (this chapter) | 1/0 | 5 |
| stat-correlation-calc | HL | 1.6 | Calculate the correlation coefficient (calculator) | stat-scatter-correlation (this chapter) | 4/0 | 45 |
| stat-line-best-fit | HL | 1.6 | Draw a line of best fit by eye and predict | stat-scatter-correlation (this chapter), line-equation (maths9) | 4/0 | 25 |
| stat-outlier-effect | HL | 1.6 | Explain the effect of outliers on summary statistics | stat-outliers (this chapter), stat-sd (this chapter) | 1/0 | 5 |
| stat-compare-hl | HL | 1.6 | Analyse plots to explain differences in centre and spread | stat-back-to-back (this chapter), stat-sd (this chapter), stat-distribution-shape (this chapter) | 0/1 | 5 |


---

## Evidence summary: the evidence file is MISSING, so this is the bank's list only (no scales yet)

Run evidence_bundle.cjs, the Haiku readers and check_evidence.cjs before relying on it.

| part | year | level | marks | tags |
|---|---|---|---|---|
| maths-pp-2015-ordinary-p2-q6#(a)(i), (ii), (iii) | 2015 | OL | 20 | stat-scatter-correlation |
| maths-pp-2015-ordinary-p2-q9#(a) | 2015 | OL | 5 | stat-data-types |
| maths-pp-2015-ordinary-p2-q9#(b)(i) | 2015 | OL | 20 | stat-grouped-mean |
| maths-pp-2015-ordinary-p2-q9#(b)(ii) | 2015 | OL | 5 | stat-quartiles-iqr |
| maths-pp-2015-ordinary-p2-q9#(b)(iii) | 2015 | OL | 5 | stat-averages |
| maths-pp-2015-ordinary-p2-q9#(c)(ii) | 2015 | OL | 10 | stat-charts |
| maths-pp-2015-ordinary-p2-q9#(c)(iii) | 2015 | OL | 5 | stat-back-to-back |
| maths-pp-2015-ordinary-p2-q9#(c)(iv) | 2015 | OL | 5 | stat-back-to-back |
| maths-pp-2015-ordinary-p2-q9#(d)(ii) | 2015 | OL | 5 | stat-sd |
| maths-pp-2016-ordinary-p2-q5#(a) | 2016 | OL | 15 | stat-averages |
| maths-pp-2016-ordinary-p2-q5#(b) | 2016 | OL | 5 | stat-averages |
| maths-pp-2016-ordinary-p2-q5#(c) | 2016 | OL | 5 | stat-back-to-back |
| maths-pp-2016-ordinary-p2-q8#(b)(i) | 2016 | OL | 5 | stat-charts |
| maths-pp-2016-ordinary-p2-q8#(b)(ii) | 2016 | OL | 5 | stat-charts |
| maths-pp-2017-higher-p2-q2#(a) | 2017 | HL | 5 | stat-correlation-calc |
| maths-pp-2017-higher-p2-q2#(b) | 2017 | HL | 5 | stat-line-best-fit |
| maths-pp-2017-ordinary-p2-q9#(a)(i) | 2017 | OL | 5 | stat-data-types |
| maths-pp-2017-ordinary-p2-q9#(b)(i) | 2017 | OL | 15 | stat-charts |
| maths-pp-2017-ordinary-p2-q9#(b)(ii) | 2017 | OL | 10 | stat-averages |
| maths-pp-2017-ordinary-p2-q9#(b)(iii) | 2017 | OL | 5 | stat-choose-display |
| maths-pp-2018-ordinary-p2-q7#(a) | 2018 | OL | 10 | stat-quartiles-iqr |
| maths-pp-2018-ordinary-p2-q7#(b) | 2018 | OL | 5 | stat-choose-display |
| maths-pp-2018-ordinary-p2-q7#(c) | 2018 | OL | 10 | stat-averages |
| maths-pp-2018-ordinary-p2-q7#(d)(i) | 2018 | OL | 10 | stat-averages |
| maths-pp-2018-ordinary-p2-q7#(d)(ii) | 2018 | OL | 5 | stat-averages |
| maths-pp-2018-ordinary-p2-q7#(e) | 2018 | OL | 5 | stat-sd, stat-averages |
| maths-pp-2018-ordinary-p2-q7#(f)(i) | 2018 | OL | 10 | stat-scatter-correlation |
| maths-pp-2018-ordinary-p2-q7#(f)(ii) | 2018 | OL | 5 | stat-scatter-correlation |
| maths-pp-2019-higher-p1-q6#(a)(ii) | 2019 | HL | 5 | stat-averages |
| maths-pp-2019-ordinary-p2-q1#(a) | 2019 | OL | 10 | stat-charts |
| maths-pp-2019-ordinary-p2-q1#(b) | 2019 | OL | 5 | stat-charts |
| maths-pp-2019-ordinary-p2-q7#(a) | 2019 | OL | 10 | stat-quartiles-iqr |
| maths-pp-2019-ordinary-p2-q7#(b) | 2019 | OL | 10 | stat-averages |
| maths-pp-2019-ordinary-p2-q7#(c)(i) | 2019 | OL | 15 | stat-averages |
| maths-pp-2019-ordinary-p2-q7#(c)(ii) | 2019 | OL | 5 | stat-sd |
| maths-pp-2020-higher-p2-q8#(e) | 2020 | HL | 10 | stat-quartiles-iqr, stat-averages |
| maths-pp-2020-ordinary-p2-q8#(a)(ii) | 2020 | OL | 10 | stat-averages |
| maths-pp-2020-ordinary-p2-q8#(a)(iii) | 2020 | OL | 5 | stat-averages |
| maths-pp-2020-ordinary-p2-q8#(b)(i) | 2020 | OL | 5 | stat-charts |
| maths-pp-2020-ordinary-p2-q8#(b)(ii) | 2020 | OL | 5 | stat-charts |
| maths-pp-2020-ordinary-p2-q8#(b)(iii) | 2020 | OL | 5 | stat-charts |
| maths-pp-2020-ordinary-p2-q8#(b)(iv) | 2020 | OL | 10 | stat-charts |
| maths-pp-2020-ordinary-p2-q8#(b)(v) | 2020 | OL | 10 | stat-charts |
| maths-pp-2021-ordinary-p2-q5#(b)(i) | 2021 | OL | 10 | stat-scatter-correlation |
| maths-pp-2021-ordinary-p2-q5#(b)(ii) | 2021 | OL | 5 | stat-scatter-correlation |
| maths-pp-2021-ordinary-p2-q5#(b)(iii) | 2021 | OL | 5 | stat-scatter-correlation |
| maths-pp-2021-ordinary-p2-q7#(a)(i) | 2021 | OL | 15 | stat-charts |
| maths-pp-2021-ordinary-p2-q7#(a)(iii) | 2021 | OL | 5 | stat-averages |
| maths-pp-2021-ordinary-p2-q7#(a)(iv) | 2021 | OL | 10 | stat-grouped-mean |
| maths-pp-2022-higher-p2-q8#(a)(i), (ii) | 2022 | HL | 10 | stat-line-best-fit |
| maths-pp-2022-higher-p2-q8#(a)(iii), (iv) | 2022 | HL | 5 | stat-line-best-fit |
| maths-pp-2022-higher-p2-q8#(a)(v), (b) | 2022 | HL | 5 | stat-correlation-calc, stat-scatter-correlation |
| maths-pp-2022-higher-p2-q8#(c) | 2022 | HL | 10 | stat-averages |
| maths-pp-2022-ordinary-p2-q3#(a)(i) | 2022 | OL | 5 | stat-averages |
| maths-pp-2022-ordinary-p2-q3#(a)(ii) | 2022 | OL | 5 | stat-averages |
| maths-pp-2022-ordinary-p2-q3#(a)(iii) | 2022 | OL | 5 | stat-averages |
| maths-pp-2022-ordinary-p2-q4#(a) | 2022 | OL | 15 | stat-charts |
| maths-pp-2022-ordinary-p2-q4#(c) | 2022 | OL | 5 | stat-sd |
| maths-pp-2022-ordinary-p2-q7#(a)(i) | 2022 | OL | 15 | stat-back-to-back |
| maths-pp-2022-ordinary-p2-q7#(a)(ii) | 2022 | OL | 5 | stat-back-to-back |
| maths-pp-2022-ordinary-p2-q7#(a)(iii) | 2022 | OL | 5 | stat-scatter-correlation |
| maths-pp-2022-ordinary-p2-q10#(a) | 2022 | OL | 5 | stat-populations-samples |
| maths-pp-2023-higher-p2-q5#(a)(i), (ii), (iii) | 2023 | HL | 20 | stat-correlation-calc, stat-sd, stat-averages, stat-scatter-correlation |
| maths-pp-2023-ordinary-p2-q3#(b)(i), (ii) | 2023 | OL | 10 | stat-scatter-correlation |
| maths-pp-2023-ordinary-p2-q4#(b) | 2023 | OL | 10 | stat-averages |
| maths-pp-2023-ordinary-p2-q9#(a)(i), (iii) | 2023 | OL | 10 | stat-srs-bias |
| maths-pp-2023-ordinary-p2-q9#(a)(ii) | 2023 | OL | 5 | stat-averages |
| maths-pp-2023-ordinary-p2-q9#(a)(iv) | 2023 | OL | 15 | stat-charts |
| maths-pp-2024-higher-p2-q1#(a)(i), (ii), (iii) | 2024 | HL | 15 | stat-averages |
| maths-pp-2024-higher-p2-q1#(b), (c) | 2024 | HL | 15 | stat-correlation-calc, stat-scatter-correlation |
| maths-pp-2024-ordinary-p2-q1#(a)(i), (ii) | 2024 | OL | 15 | stat-averages |
| maths-pp-2024-ordinary-p2-q1#(a)(iii) | 2024 | OL | 5 | stat-averages |
| maths-pp-2024-ordinary-p2-q1#(b) | 2024 | OL | 10 | stat-averages |
| maths-pp-2024-ordinary-p2-q7#(a)(i) | 2024 | OL | 10 | stat-back-to-back |
| maths-pp-2024-ordinary-p2-q7#(a)(ii) | 2024 | OL | 10 | stat-sd, stat-averages |
| maths-pp-2024-ordinary-p2-q7#(a)(iii) | 2024 | OL | 5 | stat-compare-hl |
| maths-pp-2024-ordinary-p2-q7#(a)(iv) | 2024 | OL | 5 | stat-scatter-correlation |
| maths-pp-2025-higher-p2-q4#(a)(i), (ii) | 2025 | HL | 15 | stat-quartiles-iqr, stat-averages |
| maths-pp-2025-higher-p2-q4#(b) | 2025 | HL | 5 | stat-outlier-effect |
| maths-pp-2025-higher-p2-q4#(c) | 2025 | HL | 10 | stat-grouped-mean |
| maths-pp-2025-higher-p2-q10#(d) | 2025 | HL | 5 | stat-sampling-methods-hl |
| maths-pp-2025-ordinary-p2-q1#(a)(ii) | 2025 | OL | 10 | stat-averages, stat-sd |
| maths-pp-2025-ordinary-p2-q1#(b) | 2025 | OL | 10 | stat-quartiles-iqr |
| maths-pp-2025-ordinary-p2-q6#(b) | 2025 | OL | 10 | stat-averages |
| maths-pp-2025-ordinary-p2-q8#(a)(i) | 2025 | OL | 5 | stat-charts |
| maths-pp-2025-ordinary-p2-q8#(a)(ii) | 2025 | OL | 15 | stat-charts |
| maths-pp-2025-ordinary-p2-q8#(b)(i), (ii) | 2025 | OL | 15 | stat-scatter-correlation |
| maths-pp-2026-higher-p2-q1#(a) | 2026 | HL | 10 | stat-quartiles-iqr, stat-averages |
| maths-pp-2026-higher-p2-q1#(b) | 2026 | HL | 10 | stat-charts |
| maths-pp-2026-higher-p2-q8#(a) | 2026 | HL | 5 | stat-scatter-correlation |
| maths-pp-2026-higher-p2-q8#(b)(i), (ii), (iii) | 2026 | HL | 5 | stat-line-best-fit |
| maths-pp-2026-ordinary-p2-q5#(a)(i) | 2026 | OL | 15 | stat-averages |
| maths-pp-2026-ordinary-p2-q5#(a)(ii), (iii) | 2026 | OL | 10 | stat-averages |
| maths-pp-2026-ordinary-p2-q9#(a)(i) | 2026 | OL | 15 | stat-sd, stat-averages |
| maths-pp-2026-ordinary-p2-q9#(a)(ii) | 2026 | OL | 5 | stat-outliers, stat-sd |
| maths-pp-2026-ordinary-p2-q9#(b) | 2026 | OL | 5 | stat-sd |
