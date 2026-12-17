# Series plan brief (Opus, `lesson-planner`)

Plan the lesson series for history/hist-ire5. Read only this bundle; do not explore the repo. At most 3 turns.
- Output 1: the chapter's entry for `drafts/lessons/history/series.json`, in exactly the format of the example chapter
  below (`chapter`, `series`, `lessons[]` with `n`, `title`, `skills` (or the subsection ids for a non-maths subject),
  optional `continues`, optional `why`). Add it with Edit; never regenerate the file.
- Output 2: the matching section of `drafts/lessons/history/series.md`: per lesson, the exam part chosen from the evidence
  (its key from the summary table), and why the order is basic first (§3).
- Every skill/subsection is taught exactly once; no lesson needs one taught later. Use the prerequisites listed below.
- Then run `node scripts/check_lesson_series.cjs history` (maths) and report its last line. The user agrees the plan (§2 gate).


---

## Rules: LESSONS.md

## 3. Planning the series

(Until 2026-12-14 this section picked one skill from a top 3. The user replaced that with whole-chapter series;
the old candidate files, such as `drafts/lessons/maths/01-candidates.md`, are kept for their evidence.)
- **Basic first.** Order the chapter's topics by what each needs: prerequisites before the topics that use them,
  then by level (Junior Cycle, then Ordinary, then Higher). Lesson 1 is the most basic concepts of the chapter.
  Exam marks don't decide the order; they decide each lesson's ending and how much its chapter tests ask.
- **A few topics a lesson.** Usually two to four, grouped so the student meets the ones they must tell apart
  together. Aim for about 25-30 minutes at §6's rates. A single topic is a lesson only when it is big enough.
- **Pace: about 10 notes sections a lesson** (each `h` block in the subsection notes), the pace of the built
  lessons: about 1.4 teaching steps a section (user, 2026-12-17). Not slower, not faster; §21 counts on it.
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

Recounted 2026-12-17 from `content/<subject>/` (subsections, notes words; Accounting from master) and maths
`skills.json`. **Measured:** chapters, subsections, skills, notes words, and four built lessons. **Guessed:** every
lessons-per-chapter rate. Two ways to guess, which disagree by up to 3× (most for History, Geography, Physics):
- by subsections: about one lesson per two (bio10: 3 subsections, 2 lessons);
- by notes words, practical subsections left out: one lesson per 1,700-3,000 words (bio10: 3,418 words for 2
  lessons; Osmosis: 2,983 words for 1). Notes length varies by subject (PE about 1,270 words a subsection, History
  about 3,200), so this measures how the notes were written as much as what must be taught.
- The built lessons run short of §3's 25-30 minutes (Statistics 1: 17 measured; bio10: about 20 each), so fuller
  lessons would mean fewer of them.

| Subject | Chapters | Subsections or skills | Lessons by subsections | Lessons by words |
|---|---|---|---|---|
| Biology | 35 | 161 | 82 | 85-149 |
| Business | 20 | 66 | 33 | 35-61 |
| Chemistry | 26 | 67 | 34 | 47-82 |
| Economics | 18 | 59 | 30 | 35-60 |
| Geography | 25 | 98 | 49 | 100-175 |
| History | 12 | 128 | 64 | 137-240 |
| Home Economics | 36 | 199 | 100 | 86-151 |
| PE | 13 | 61 | 31 | 26-45 |
| Physics | 26 | 66 | 33 | 56-98 |
| Accounting | 28 | 46 | 23 | 36-63 |
| Maths | 26 | 361 skills | 137 at the current plan's rate (58 skills, 22 lessons); 106 if strand 1 is merged to 17 | |
| **Total** | **265** | | **about 620 + maths 106-137** | **about 640-1,120 + maths** |

**Sample series plans, 2026-12-17** (drafts only, `drafts/lessons/{history,physics,home-economics}/scope-sample.*`,
three chapters each, small to large; every notes section placed once, checked by script). Lessons per notes section
(each `h` block in a subsection's notes) is the steadiest ruler:
- Built lessons (measured): 43 teaching steps for 30 sections, about 1.4 steps a section, about 10 sections a lesson.
- The samples (planned, minutes guessed): History 47 lessons, 0.87 steps a section; Home Economics 19, 1.5; Physics
  25, 2.8 (it counted each section as needing worked examples and practice, so its lessons hold half as much).
- The user kept the built pace (2026-12-17, §3). At 10 sections a lesson, the ten notes subjects come to about 1,140 lessons (about 880 at 13, 1,510 at 7.6). With
  maths, about 1,250-1,280. This replaces the subsection and word guesses above, which were 1.5-3× too low.

Plus two chapter tests per chapter: 530. Not counted: English, Irish, French, Spanish, Art, Construction Studies
(languages get separate Higher and Ordinary series, §22). These are lessons to build: a student takes fewer where the
course has choices (History topics, Geography electives and options, Home Economics electives). What would firm it
up: series plans for two or three chapters of a few unlike subjects (History, Physics, Home Economics).

**Building it:** to be measured. The figure is the plan % per lesson from the first builds under §20, × the lesson count above,
plus the chapter tests and series plans. Log each build's plan % before and after in `drafts/lessons/cost-log.csv`
(`drafts/lessons/COST_PLAYBOOK.md` §3), and fill this in after the first three lessons.

Any estimate before then is a guess, and must say so. The only figure so far is the user's week: 3-4 lessons, plus a
lot of other work, used about 25% of the weekly limit. That isn't split by task, so it gives no per-lesson rate.

---

## Format example

history has no series.json yet. Use the format of drafts/lessons/maths/series.json:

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

## This chapter's subsections (10)

Chapter hist-ire5, from content/history/hist-ire5-s*.json. No prerequisite map exists for this subject: order by the notes. Parts tagged by their `notesRefs`; Higher/Ordinary counts are HL/OL.

| subsection | syllabus | title | HL/OL parts | marks |
|---|---|---|---|---|
| hist-ire5-s1 | I5 P; S | 1. Brookeborough's Northern Ireland and the welfare state, 1949–1963 | 104/266 | 12900 |
| hist-ire5-s2 | I5 P | 2. O'Neill and the Civil Rights movement, 1963–1969 | 104/266 | 12900 |
| hist-ire5-s3 | I5 S-CS | 3. Case study: the Coleraine University controversy | 104/266 | 12900 |
| hist-ire5-s4 | I5 P | 4. The outbreak of the Troubles: from 1969 to Direct Rule, 1972 | 104/266 | 12900 |
| hist-ire5-s5 | I5 P-CS | 5. Case study: the Sunningdale Agreement and the power-sharing executive, 1973–1974 | 104/266 | 12900 |
| hist-ire5-s6 | I5 P | 6. Direct Rule and the search for a settlement, 1974–1993 | 104/266 | 12900 |
| hist-ire5-s7 | I5 P | 7. Republican and Loyalist terrorism and the Republic's responses to the Troubles, 1969–1993 | 104/266 | 12900 |
| hist-ire5-s8 | I5 S | 8. The impact of the Troubles on the economy and society | 104/266 | 12900 |
| hist-ire5-s9 | I5 C | 9. Religious affiliation, cultural identity, ecumenism and cultural responses to the Troubles | 104/266 | 12900 |
| hist-ire5-s10 | I5 C-CS | 10. Case study: the Apprentice Boys of Derry | 104/266 | 12900 |


---

## Evidence summary (from drafts/lessons/history/hist-ire5-evidence.md; check_evidence.cjs it first)

| part | year | level | marks | scale |
|---|---|---|---|---|
| history-pp-2010-higher-q1#1(a) | 2010 | HL | 5 | 5M (single value per part; no sub-scale given) |
| history-pp-2010-higher-q1#1(b) | 2010 | HL | 5 | 5M (single value per part; no sub-scale given) |
| history-pp-2010-higher-q1#1(c) | 2010 | HL | 5 | 5M (single value per part; no sub-scale given) |
| history-pp-2010-higher-q1#1(d) | 2010 | HL | 5 | 5M (single value per part; no sub-scale given) |
| history-pp-2010-higher-q1#2(a) | 2010 | HL | 10 | 10M, each document marked Excellent 5 / Very good 4 / Good 3 / Fair 2 / Weak 0-1 mk (the scheme's words); answer referring to one document only = 5M max |
| history-pp-2010-higher-q1#2(b) | 2010 | HL | 10 | 10M, each reason marked Excellent 5 / Very good 4 / Good 3 / Fair 2 / Weak 0-1 mk (the scheme's words); answer referring to one person only = 5M max |
| history-pp-2010-higher-q1#3(a) | 2010 | HL | 10 | 10M, each of two reasons marked Excellent 5 / Very good 4 / Good 3 / Fair 2 / Weak 0-1 mk (the scheme's words) |
| history-pp-2010-higher-q1#3(b) | 2010 | HL | 10 | 10M: one strength well developed = max 5M; one weakness well developed = max 5M; each marked Excellent 5 / Very good 4 / Good 3 / Fair 2 / Weak 0-1 mk (the scheme's words) |
| history-pp-2010-higher-q1#4 | 2010 | HL | 40 | 40M: Cumulative Mark (CM) max 24, by paragraph: Excellent 11-12, Very good 8-10, Good 6-7, Fair 3-5, Poor 0-2. Overall Evaluation (OE) max 16: Excellent 14-16, Very good 11-13, Good 6-10, Fair 4-5, Weak 2-3, Very weak 0-1. |
| history-pp-2010-ordinary-q1#1(a) | 2010 | OL | 8 | 8M (single part, max 8M; the Section 1 Comprehension total is 40M across five parts) |
| history-pp-2010-ordinary-q1#1(b) | 2010 | OL | 8 | 8M (single part, max 8M) |
| history-pp-2010-ordinary-q1#1(c) | 2010 | OL | 8 | 8M (single part, max 8M) |
| history-pp-2010-ordinary-q1#1(d) | 2010 | OL | 8 | 8M (single part, max 8M) |
| history-pp-2010-ordinary-q1#1(e) | 2010 | OL | 8 | 8M (single part, max 8M) |
| history-pp-2010-ordinary-q1#2(a) | 2010 | OL | 10 | Document choice 2M, plus quality of explanation 4M + 4M (reference to each document), max 10M. Explanation marked on its merits. |
| history-pp-2010-ordinary-q1#2(b) | 2010 | OL | 10 | Document choice 2M, plus quality of explanation 4M + 4M (reference to both documents), max 10M. Explanation marked on its merits. |
| history-pp-2010-ordinary-q1#3(a) | 2010 | OL | 10 | Objective or biased 2M, plus reasons for selecting phrase 4M + 4M, max 10M. Explanation marked on its merits. |
| history-pp-2010-ordinary-q1#3(b) | 2010 | OL | 10 | Any two references to Document B, 5M + 5M, max 10M. Explanation marked on its merits. |
| history-pp-2010-ordinary-q1#4 | 2010 | OL | 20 | Marked by Core Statement. Each completed Core Statement 5M; an incomplete Core Statement at the end of an answer 1-4M; max 20M. Scheme: four Core Statements for the full 20M. |
| history-pp-2011-higher-q1#1(a) | 2011 | HL | 5 | 5M (point marking; the scheme gives no point split for this part) |
| history-pp-2011-higher-q1#1(b) | 2011 | HL | 5 | 5M (point marking; the scheme gives no point split for this part) |
| history-pp-2011-higher-q1#1(c) | 2011 | HL | 5 | 5M (point marking; the scheme gives no point split for this part) |
| history-pp-2011-higher-q1#1(d) | 2011 | HL | 5 | 5M (point marking; the scheme gives no point split for this part) |
| history-pp-2011-higher-q1#2(a) | 2011 | HL | 10 | sliding scale out of 10: Excellent = 9-10 mks; Very good = 7-8 mks; Good = 5-6 mks; Fair = 3-4 mks; Weak = 0-2 mks (10M) |
| history-pp-2011-higher-q1#2(b) | 2011 | HL | 10 | each group marked: Excellent = 5 mks; Very good = 4 mks; Good = 3 mks; Fair = 2 mks; Weak = 0-1 mk (10M total for both groups) |
| history-pp-2011-higher-q1#3(a) | 2011 | HL | 10 | sliding scale out of 10: Excellent = 9-10 mks; Very good = 7-8 mks; Good = 5-6 mks; Fair = 3-4 mks; Weak = 0-2 mks (10M) |
| history-pp-2011-higher-q1#3(b) | 2011 | HL | 10 | strengths and weaknesses marked separately: Excellent = 5 mks; Very good = 4 mks; Good = 3 mks; Fair = 2 mks; Weak = 0-1 mk (10M total) |
| history-pp-2011-higher-q1#4 | 2011 | HL | 40 | Cumulative Mark (CM) max 24, marked by paragraph: Excellent 11-12; Very good 8-10; Good 6-7; Fair 3-5; Poor 0-2 marks per paragraph. Overall Evaluation (OE) max 16: Excellent 14-16; Very good 11-13; Good 6-10; Fair 4-5; Weak 2-3; Very weak 0-1. Total 40. |
| history-pp-2011-ordinary-q1#1(a) | 2011 | OL | 8 | 8M |
| history-pp-2011-ordinary-q1#1(b) | 2011 | OL | 8 | 8M |
| history-pp-2011-ordinary-q1#1(c) | 2011 | OL | 8 | 8M |
| history-pp-2011-ordinary-q1#1(d) | 2011 | OL | 8 | 8M |
| history-pp-2011-ordinary-q1#1(e) | 2011 | OL | 8 | 8M |
| history-pp-2011-ordinary-q1#2(a) | 2011 | OL | 10 | 2M (agreement) + 4M (Document A point) + 4M (Document B point) = Max 10M |
| history-pp-2011-ordinary-q1#2(b) | 2011 | OL | 10 | 2M (choice of Document A or Document B) + 4M + 4M (two points to support answer) = Max 10M |
| history-pp-2011-ordinary-q1#3(a) | 2011 | OL | 10 | 2M (Yes or No) + 4M + 4M (two reasons) = Max 10M |
| history-pp-2011-ordinary-q1#3(b) | 2011 | OL | 10 | Quality of explanation on its merits, with reference to both documents = 5M + 5M = Max 10M |
| history-pp-2011-ordinary-q1#4 | 2011 | OL | 20 | Core Statement principle, 5 marks per completed Core Statement, 4 Core Statements = Max 20M. An incomplete Core Statement at the end of an answer may merit 1-4 marks. |
| history-pp-2022-higher-q1#1(a) | 2022 | HL | 5 | 5M (one answer; the scheme does not state a point count for this part) |
| history-pp-2022-higher-q1#1(b) | 2022 | HL | 5 | 5M (one answer; the scheme does not state a point count for this part) |
| history-pp-2022-higher-q1#1(c) | 2022 | HL | 5 | 5M (one answer; the scheme does not state a point count for this part) |
| history-pp-2022-higher-q1#1(d) | 2022 | HL | 5 | 5M (one answer; the scheme does not state a point count for this part) |
| history-pp-2022-higher-q1#2(a) | 2022 | HL | 10 | Each document marked on a sliding scale out of 5: Excellent = 5, Very good = 4, Good = 3, Fair = 2, Weak = 0-1. Answer referring to one document only = 5M max. Total 10M. |
| history-pp-2022-higher-q1#2(b) | 2022 | HL | 10 | Each document marked on a sliding scale out of 5: Excellent = 5, Very good = 4, Good = 3, Fair = 2, Weak = 0-1. Answer referring to one document only = 5M max. Total 10M. |
| history-pp-2022-higher-q1#3(a) | 2022 | HL | 10 | Mark quality of answer on a sliding scale out of 10: Excellent = 9-10, Very good = 7-8, Good = 5-6, Fair = 3-4, Weak = 0-2. Total 10M. |
| history-pp-2022-higher-q1#3(b) | 2022 | HL | 10 | Mark quality of answer on a sliding scale out of 10: Excellent = 9-10, Very good = 7-8, Good = 5-6, Fair = 3-4, Weak = 0-2. Total 10M. |
| history-pp-2022-higher-q1#4 | 2022 | HL | 40 | Total 40 = Cumulative Mark (CM), max 24, plus Overall Evaluation (OE), max 16. CM is per paragraph: Excellent = 11-12, Very good = 8-10, Good = 6-7, Fair = 3-5, Poor = 0-2. OE grading: Excellent = 14-16, Very good = 11-13, Good = 6-10, Fair = 4-5, Weak = 2-3, Very weak = 0-1. |
| history-pp-2022-ordinary-q1#1(a) | 2022 | OL | 8 | 8M (single figure; no sub-marks printed) |
| history-pp-2022-ordinary-q1#1(b) | 2022 | OL | 8 | 8M (single figure; no sub-marks printed) |
| history-pp-2022-ordinary-q1#1(c) | 2022 | OL | 8 | 8M (single figure; no sub-marks printed) |
| history-pp-2022-ordinary-q1#1(d) | 2022 | OL | 8 | 8M (single figure; no sub-marks printed) |
| history-pp-2022-ordinary-q1#1(e) | 2022 | OL | 8 | 8M (documents 4M and maps 4M) |
| history-pp-2022-ordinary-q1#2(a) | 2022 | OL | 10 | 2M + 4M + 4M (Max 10M); "Mark quality of explanation on its merits. Reference to both documents required." |
| history-pp-2022-ordinary-q1#2(b) | 2022 | OL | 10 | 5M + 5M (Max 10M); "Reference to both documents required." |
| history-pp-2022-ordinary-q1#3(a) | 2022 | OL | 10 | 5M + 5M (Max 10M); "Look for two examples." |
| history-pp-2022-ordinary-q1#3(b) | 2022 | OL | 10 | 5M + 5M (Max 10M); "Look for two points, well developed." |
| history-pp-2022-ordinary-q1#4 | 2022 | OL | 20 | Core Statement principle: each completed Core Statement 5 marks; an incomplete Core Statement at the end may merit 1-4 marks; "four Core Statements for the full 20 marks" (Max 20M) |
| history-pp-2023-higher-q1#1(a) | 2023 | HL | 5 | point marking, 5 marks (5M) |
| history-pp-2023-higher-q1#1(b) | 2023 | HL | 5 | point marking, 5 marks (5M), split as 3M + 2M |
| history-pp-2023-higher-q1#1(c) | 2023 | HL | 5 | point marking, 5 marks (5M) |
| history-pp-2023-higher-q1#1(d) | 2023 | HL | 5 | point marking, 5 marks (5M) |
| history-pp-2023-higher-q1#2(a) | 2023 | HL | 10 | each document on a sliding scale out of 5 (Excellent = 5, Very good = 4, Good = 3, Fair = 2, Weak = 0-1); total 10M; answer referring to one document only = 5M max |
| history-pp-2023-higher-q1#2(b) | 2023 | HL | 10 | each document on a sliding scale out of 5 (Excellent = 5, Very good = 4, Good = 3, Fair = 2, Weak = 0-1); total 10M; answer referring to one document only = 5M max |
| history-pp-2023-higher-q1#3(a) | 2023 | HL | 10 | mark quality of answer on a sliding scale out of 10 (Excellent = 9-10, Very good = 7-8, Good = 5-6, Fair = 3-4, Weak = 0-2) |
| history-pp-2023-higher-q1#3(b) | 2023 | HL | 10 | mark quality of answer on a sliding scale out of 10 (Excellent = 9-10, Very good = 7-8, Good = 5-6, Fair = 3-4, Weak = 0-2) |
| history-pp-2023-higher-q1#4 | 2023 | HL | 40 | paragraph marking. Cumulative Mark (CM), max 24: per paragraph Excellent = 11-12, Very good = 8-10, Good = 6-7, Fair = 3-5, Poor = 0-2. Overall Evaluation (OE), max 16: Excellent = 14-16, Very good = 11-13, Good = 6-10, Fair = 4-5, Weak = 2-3, Very weak = 0-1. CM 24 + OE 16 = 40. |
| history-pp-2023-ordinary-q1#1(a) | 2023 | OL | 8 | 8M (single value per part; scheme shows no breakdown). Part max 8M; Q1 Max = 40M |
| history-pp-2023-ordinary-q1#1(b) | 2023 | OL | 8 | 8M (single value per part; scheme shows no breakdown). Part max 8M; Q1 Max = 40M |
| history-pp-2023-ordinary-q1#1(c) | 2023 | OL | 8 | 8M (single value per part; scheme shows no breakdown). Part max 8M; Q1 Max = 40M |
| history-pp-2023-ordinary-q1#1(d) | 2023 | OL | 8 | 8M (single value per part; scheme shows no breakdown). Part max 8M; Q1 Max = 40M |
| history-pp-2023-ordinary-q1#1(e) | 2023 | OL | 8 | 8M (single value per part; scheme shows no breakdown). Part max 8M; Q1 Max = 40M |
| history-pp-2023-ordinary-q1#2(a) | 2023 | OL | 10 | 2M + 4M + 4M, Max = 10M (point marks as split by the scheme; "mark quality of explanation on its merits") |
| history-pp-2023-ordinary-q1#2(b) | 2023 | OL | 10 | 5M + 5M, Max = 10M ("identification of doc B and quote from doc B required") |
| history-pp-2023-ordinary-q1#3(a) | 2023 | OL | 10 | 5M + 5M, Max = 10M ("look for two reasons") |
| history-pp-2023-ordinary-q1#3(b) | 2023 | OL | 10 | 5M + 5M, Max = 10M ("primary/secondary and a valid reason") |
| history-pp-2023-ordinary-q1#4 | 2023 | OL | 20 | Core Statement principle: each completed Core Statement 5M; an incomplete Core Statement at the end may merit 1-4M. Max = 20M (four Core Statements at 5M each for full marks) |
