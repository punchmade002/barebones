# Series plan brief (Opus, `lesson-planner`)

Plan the lesson series for biology/bio25. Read only this bundle; do not explore the repo. At most 3 turns.
- Output 1: the chapter's entry for `drafts/lessons/biology/series.json`, in exactly the format of the example chapter
  below (`chapter`, `series`, `lessons[]` with `n`, `title`, `skills` (or the subsection ids for a non-maths subject),
  optional `continues`, optional `why`). Add it with Edit; never regenerate the file.
- Output 2: the matching section of `drafts/lessons/biology/series.md`: per lesson, the exam part chosen from the evidence
  (its key from the summary table), and why the order is basic first (§3).
- Every skill/subsection is taught exactly once; no lesson needs one taught later. Use the prerequisites listed below.
- Then run `node scripts/check_lesson_series.cjs biology` (maths) and report its last line. The user agrees the plan (§2 gate).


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

## Format example

biology has no series.json yet. Use the format of drafts/lessons/maths/series.json:

```json
{
  "chapter": "<id>",
  "series": "<name>",
  "lessons": [
    {
      "n": 1,
      "title": "...",
      "skills": [
        "<skill or subsection id>"
      ]
    },
    {
      "n": 2,
      "title": "...",
      "skills": [
        "..."
      ],
      "continues": [
        "<id started earlier>"
      ],
      "why": "..."
    }
  ]
}
```


---

## This chapter's subsections (3)

Chapter bio25, from content/biology/bio25-s*.json. No prerequisite map exists for this subject: order by the notes. Parts tagged by their `notesRefs`; Higher/Ordinary counts are HL/OL.

| subsection | syllabus | title | HL/OL parts | marks |
|---|---|---|---|---|
| bio25-s1 | 2.6.1 | Diffusion, osmosis and active transport | 44/30 | 250 |
| bio25-s2 | 2.6.1 | Osmosis in food preservation and plant health | 13/9 | 58 |
| bio25-s3 | 2.6.2 | Investigation: rate of osmosis | 8/13 | 104 |


---

## Evidence summary: the evidence file is MISSING, so this is the bank's list only (no scales yet)

Run evidence_bundle.cjs, the Haiku readers and check_evidence.cjs before relying on it.

| part | year | level | marks | tags |
|---|---|---|---|---|
| biology-pp-2015-higher-q5#(a) | 2015 | HL | 4 | bio25-s3, bio25-s1 |
| biology-pp-2015-higher-q5#(b) | 2015 | HL | 8 | bio25-s1, bio25-s3 |
| biology-pp-2015-higher-q5#(c) | 2015 | HL | 4 | bio25-s2 |
| biology-pp-2015-higher-q5#(d) | 2015 | HL | 4 | bio25-s1, bio25-s2 |
| biology-pp-2015-ordinary-q14#(a)(v) | 2015 | OL | 1 | bio25-s1 |
| biology-pp-2016-higher-q12#(a)(ii) | 2016 | HL | 3 | bio25-s1 |
| biology-pp-2016-higher-q14#(c)(i)1 | 2016 | HL | 3 | bio25-s1, bio25-s2 |
| biology-pp-2016-higher-q14#(c)(i)2 | 2016 | HL | 3 | bio25-s1, bio25-s2 |
| biology-pp-2016-higher-q14#(c)(i)3 | 2016 | HL | 3 | bio25-s2 |
| biology-pp-2016-higher-q14#(c)(i)4 | 2016 | HL | 6 | bio25-s1 |
| biology-pp-2016-higher-q14#(c)(ii)1 | 2016 | HL | 6 | bio25-s1 |
| biology-pp-2016-ordinary-q3#(a) | 2016 | OL | 1 | bio25-s1 |
| biology-pp-2016-ordinary-q3#(b) | 2016 | OL | 1 | bio25-s1 |
| biology-pp-2016-ordinary-q3#(c) | 2016 | OL | 1 | bio25-s1, bio25-s2 |
| biology-pp-2016-ordinary-q3#(d) | 2016 | OL | 1 | bio25-s2 |
| biology-pp-2016-ordinary-q3#(e) | 2016 | OL | 1 | bio25-s1 |
| biology-pp-2016-ordinary-q3#(f) | 2016 | OL | 1 | bio25-s1 |
| biology-pp-2016-ordinary-q3#(g) | 2016 | OL | 1 | bio25-s1 |
| biology-pp-2017-higher-q3#(a)A | 2017 | HL | 4 | bio25-s1 |
| biology-pp-2017-higher-q3#(a)B | 2017 | HL | 4 | bio25-s1 |
| biology-pp-2017-higher-q3#(b)(i) | 2017 | HL | 4 | bio25-s1 |
| biology-pp-2017-higher-q3#(b)(ii) | 2017 | HL | 4 | bio25-s1 |
| biology-pp-2017-higher-q9#(b)(iii)1 | 2017 | HL | 3 | bio25-s3 |
| biology-pp-2017-higher-q9#(b)(iii)2 | 2017 | HL | 3 | bio25-s3, bio25-s1 |
| biology-pp-2017-ordinary-q9#(a)(i) | 2017 | OL | 1 | bio25-s1 |
| biology-pp-2017-ordinary-q9#(a)(ii) | 2017 | OL | 1 | bio25-s1 |
| biology-pp-2017-ordinary-q9#(b)(i) | 2017 | OL | 9 | bio25-s3 |
| biology-pp-2017-ordinary-q9#(b)(ii) | 2017 | OL | 1 | bio25-s3 |
| biology-pp-2017-ordinary-q9#(b)(iii) | 2017 | OL | 1 | bio25-s3 |
| biology-pp-2017-ordinary-q9#(b)(iv) | 2017 | OL | 1 | bio25-s3, bio25-s1 |
| biology-pp-2017-ordinary-q9#(b)(v) | 2017 | OL | 1 | bio25-s2 |
| biology-pp-2018-higher-q15#(b)(v) | 2018 | HL | 6 | bio25-s2 |
| biology-pp-2018-ordinary-q6#(c) | 2018 | OL | 2 | bio25-s1 |
| biology-pp-2018-ordinary-q13#(b)(viii) | 2018 | OL | 3 | bio25-s1 |
| biology-pp-2019-higher-q7#(b)(iv)1 | 2019 | HL | 2 | bio25-s3, bio25-s1 |
| biology-pp-2019-higher-q7#(b)(iv)2 | 2019 | HL | 8 | bio25-s3 |
| biology-pp-2019-ordinary-q13#(c)(ii)1 | 2019 | OL | 0 | bio25-s1 |
| biology-pp-2019-ordinary-q13#(c)(ii)2 | 2019 | OL | 0 | bio25-s1 |
| biology-pp-2019-ordinary-q13#(c)(iii) | 2019 | OL | 0 | bio25-s1 |
| biology-pp-2019-ordinary-q13#(c)(iv) | 2019 | OL | 0 | bio25-s1 |
| biology-pp-2019-ordinary-q13#(c)(v)1 | 2019 | OL | 0 | bio25-s2 |
| biology-pp-2019-ordinary-q13#(c)(v)2 | 2019 | OL | 0 | bio25-s2 |
| biology-pp-2020-ordinary-q7#(a)(ii) | 2020 | OL | 1 | bio25-s1 |
| biology-pp-2020-ordinary-q7#(b)(i) | 2020 | OL | 4 | bio25-s3 |
| biology-pp-2020-ordinary-q7#(b)(ii) | 2020 | OL | 2 | bio25-s3 |
| biology-pp-2020-ordinary-q7#(b)(iii) | 2020 | OL | 2 | bio25-s3, bio25-s1 |
| biology-pp-2020-ordinary-q7#(b)(iv) | 2020 | OL | 2 | bio25-s3 |
| biology-pp-2020-ordinary-q7#(b)(v) | 2020 | OL | 2 | bio25-s3 |
| biology-pp-2020-ordinary-q7#(b)(vi) | 2020 | OL | 4 | bio25-s1, bio25-s3 |
| biology-pp-2020-ordinary-q7#(b)(vii) | 2020 | OL | 2 | bio25-s2 |
| biology-pp-2020-ordinary-q12#(a)(i) | 2020 | OL | 3 | bio25-s1 |
| biology-pp-2021-higher-q17#(d)(i) | 2021 | HL | 3 | bio25-s1, bio25-s2 |
| biology-pp-2021-higher-q17#(d)(ii) | 2021 | HL | 3 | bio25-s1, bio25-s2 |
| biology-pp-2021-higher-q17#(d)(iii) | 2021 | HL | 3 | bio25-s1 |
| biology-pp-2021-higher-q17#(d)(iv) | 2021 | HL | 9 | bio25-s1 |
| biology-pp-2021-higher-q17#(d)(v) | 2021 | HL | 3 | bio25-s1, bio25-s2 |
| biology-pp-2021-higher-q17#(d)(vi) | 2021 | HL | 3 | bio25-s2 |
| biology-pp-2021-ordinary-q15#(b)(i) | 2021 | OL | 3 | bio25-s1 |
| biology-pp-2022-higher-q5#(c) | 2022 | HL | 3 | bio25-s1 |
| biology-pp-2022-higher-q15#(c)(i) | 2022 | HL | 3 | bio25-s1 |
| biology-pp-2022-ordinary-q14#(c)(i) | 2022 | OL | 12 | bio25-s1 |
| biology-pp-2022-ordinary-q14#(c)(ii) | 2022 | OL | 2 | bio25-s1, bio25-s2 |
| biology-pp-2022-ordinary-q14#(c)(iii) | 2022 | OL | 2 | bio25-s1 |
| biology-pp-2022-ordinary-q14#(c)(iv) | 2022 | OL | 2 | bio25-s1 |
| biology-pp-2022-ordinary-q14#(c)(vi) | 2022 | OL | 4 | bio25-s1, bio25-s2 |
| biology-pp-2023-higher-q16#(a)(i) | 2023 | HL | 3 | bio25-s1 |
| biology-pp-2023-higher-q16#(a)(ii) | 2023 | HL | 3 | bio25-s1 |
| biology-pp-2023-higher-q16#(a)(iv) | 2023 | HL | 6 | bio25-s1 |
| biology-pp-2023-higher-q16#(a)(v)1 | 2023 | HL | 3 | bio25-s1, bio25-s2 |
| biology-pp-2023-higher-q16#(a)(v)2 | 2023 | HL | 3 | bio25-s1, bio25-s2 |
| biology-pp-2023-higher-q16#(a)(vi) | 2023 | HL | 6 | bio25-s1 |
| biology-pp-2023-higher-q16#(a)(vii) | 2023 | HL | 3 | bio25-s1 |
| biology-pp-2023-ordinary-q9#(a) | 2023 | OL | 6 | bio25-s1 |
| biology-pp-2023-ordinary-q9#(b)(i) | 2023 | OL | 19 | bio25-s3 |
| biology-pp-2023-ordinary-q9#(b)(ii) | 2023 | OL | 4 | bio25-s3 |
| biology-pp-2023-ordinary-q9#(b)(iii) | 2023 | OL | 1 | bio25-s3 |
| biology-pp-2024-higher-q5#(b) | 2024 | HL | 3 | bio25-s1 |
| biology-pp-2024-ordinary-q6#(f) | 2024 | OL | 3 | bio25-s1 |
| biology-pp-2024-ordinary-q6#(g) | 2024 | OL | 3 | bio25-s1 |
| biology-pp-2025-higher-q4#(a) | 2025 | HL | 4 | bio25-s1 |
| biology-pp-2025-higher-q4#(b) | 2025 | HL | 3 | bio25-s1 |
| biology-pp-2025-higher-q9#(a) | 2025 | HL | 6 | bio25-s1 |
| biology-pp-2025-higher-q9#(b)(i) | 2025 | HL | 3 | bio25-s3, bio25-s1 |
| biology-pp-2025-higher-q9#(b)(ii) | 2025 | HL | 21 | bio25-s3, bio25-s1 |
| biology-pp-2025-higher-q16#(b)(iii)2 | 2025 | HL | 3 | bio25-s1 |
| biology-pp-2025-ordinary-q3#(c) | 2025 | OL | 3 | bio25-s1 |
| biology-pp-2025-ordinary-q3#(d) | 2025 | OL | 3 | bio25-s2 |
| biology-pp-2026-higher-q16#(c)(i) | 2026 | HL | 3 | bio25-s1 |
| biology-pp-2026-higher-q16#(c)(ii) | 2026 | HL | 3 | bio25-s1 |
| biology-pp-2026-higher-q16#(c)(iii)1 | 2026 | HL | 3 | bio25-s1 |
| biology-pp-2026-higher-q16#(c)(iii)2 | 2026 | HL | 3 | bio25-s1 |
| biology-pp-2026-higher-q16#(c)(iii)3 | 2026 | HL | 3 | bio25-s1 |
| biology-pp-2026-higher-q16#(c)(iv) | 2026 | HL | 6 | bio25-s1 |
| biology-pp-2026-higher-q16#(c)(v) | 2026 | HL | 3 | bio25-s1 |
| biology-pp-2026-higher-q16#(c)(vi) | 2026 | HL | 3 | bio25-s1 |
| biology-pp-2026-higher-q16#(c)(vii) | 2026 | HL | 3 | bio25-s2, bio25-s1 |
