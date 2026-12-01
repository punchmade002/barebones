# English: subject package and build plan

Drafted 2026-11-30. Higher Level first. Data: every HL paper 2001–2026 (`exam-papers/english/`),
parsed by `scripts/english_exam_history.py` into `pipeline/exam-info/english-history.json`
(per-year theme, texts, Question B tasks, compositions, single-text questions, modes, unseen poet,
prescribed-poetry questions, and the frequency tables below). Re-run the script after adding a year.

## 1. Why English needs a different approach

Every other subject is a fixed body of facts → notes, flashcards, a question bank. English isn't:

- **Paper 1 has no content.** The three texts are unseen; marks are for reading and writing skill.
- **Paper 2 content is chosen per student.** One single text, three comparative texts (from a long
  list), and some of eight poets. Two students in the same class may share almost nothing.
- **Marking is the same everywhere:** PCLM: Purpose 30%, Coherence 30%, Language 30%, Mechanics 10%.
  So the useful "knowledge" is: quotes + points for *my* texts, plus genre/format skills for Paper 1.

So the package is a **personalised course**: the student picks their texts and poets once, and the
app shows only those, plus the Paper 1 skills everyone needs.

## 2. What's on each exam (HL, 2027)

Full breakdown with timings and tips already ships in the app: `english-exam-info.js`
(from `pipeline/exam-info/english.json`). Summary:

| Paper | Section | Marks | What you do |
|---|---|---|---|
| P1 (2h 50m) | I Comprehending | 100 | Read 3 unseen texts on a theme. One Question A (15+15+20) and one Question B (50, functional writing) on **different** texts |
| | II Composing | 100 | One composition from 7 titles |
| P2 (3h 20m) | I Single Text | 60 | One of 2 questions on your text |
| | II Comparative | 70 | One question in one mode, on 2–3 texts (not your single text) |
| | III Unseen poem | 20 | Q1 (a)+(b) 10+10, or Q2 (20) |
| | III Prescribed poetry | 50 | One poet, one statement-style essay |

Must write on Shakespeare somewhere in P2. No oral or coursework in 2027 (reform delayed).
2027 HL single texts: Girl on an Altar, Hamnet, The Great Gatsby, Othello, Dracula.
2027 poets: Bishop, Dickinson, Donne, Kavanagh, Mahon, Meehan, Rich, Yeats.

## 3. Frequency findings (HL 2001–2026)

### Prescribed poets: the 2027 eight

| Poet | Times on paper | Last | Years |
|---|---|---|---|
| Bishop | 9 | 2026 | 01 02 06 09 13 16 17 19 26 |
| Yeats | 8 | 2026 | 05 10 11 14 19 22 24 26 |
| Dickinson | 7 | 2024 | 05 11 14 16 20 22 24 |
| Donne | 6 | 2026 | 03 06 08 17 23 26 |
| Rich | 6 | 2023 | 08 10 12 20 22 23 |
| Kavanagh | 5 | 2025 | 04 10 12 23 25 |
| Mahon | 5 | 2025 | 04 08 13 23 25 |
| Meehan | 2 | 2026 | 23 26 (new to the course) |

(Times on paper is out of the years each poet was prescribed, which isn't in the data yet; see §6.)

- **Since 2021, 5 of the 8 poets appear** (4 of 8 before). So **4 poets prepared guarantees at
  least one comes up**; 3 is a gamble. This is the single most useful fact for students.
- **"They came up last year" is not safe.** Back-to-back repeats: Bishop 16→17, Yeats 10→11,
  Plath 13→14, Boland 20→21, Rich 22→23.
- **Question angle** (all 110 poetry questions; one can have several): language/style 57,
  themes 50, personal response 34, imagery 24, tone/mood 14, sound/form 6. Since 2017 it's almost
  always "statement about the poet's *style* + *themes*, discuss". Personal response has faded.

### Comparative modes

- **Since 2021 three modes appear every year**; before that, two. In 2025 the three on the paper
  were exactly the three prescribed. If that holds in 2027 (T/I, CC, GVV), every prescribed mode
  appears. Worth confirming against the 2027 circular before telling students to drop a mode.
- Count 2001–2026: Cultural Context 16, Literary Genre 15, Theme or Issue 14, GVV 13. No mode is
  favoured.

### Single text

Every prescribed HL single text is on the paper every year with two questions (i)/(ii). No gamble:
know your one text well. 2027 texts' history: Gatsby 2013, 15, 16, 17, 18; Othello 2008, 15, 22;
Hamnet and Dracula 2026 (first appearance); Girl on an Altar new. Since 2022 the questions often
share a template across texts (e.g. 2025: "the world X creates... insights into power" and
"literary techniques... credibility of two characters").

### Paper 1 composition (7 titles a year)

| Genre | Total 2001–26 | Since 2017 (70 titles) | Years with ≥1 since 2017 |
|---|---|---|---|
| Short story | 49 | 18 | 10/10 |
| Personal essay | 39 | 19 | 10/10 |
| Speech/talk | 31 | 10 | 10/10 |
| Feature article | 38 | 9 | 8/10 |
| Discursive essay | 11 | 10 | 10/10 |
| Descriptive essay | 8 | 3 | – |

Short story, personal essay, speech and discursive essay are guaranteed. A student can safely
specialise in **one** of short story or personal essay and keep one back-up.

### Paper 1 Question B (3 a year, you do 1)

Since 2017 (30): article 10, letter/email 5, podcast/radio/TV script 3, diary/reflection 3,
introduction 2, speech 2, report/proposal 2, other 3. All-time: letter 16, article 15, speech 12,
report/proposal 9, diary 8. Format conventions per type are the learnable bit.

### Paper 1 themes

Irishness, Family, Journeys, Work and Play, Ordinary Lives, Pretence, Change, Identity, Decisions,
The Future, Mystery, Memory, Story-telling, Influence, Challenges, Journeys, Different Worlds,
Young Writers, Feeding Our Imaginations, Exploring Genre, Reflections on Time, Powerful Voices,
Between Two Worlds, Connections, Perspectives, Influence. Themes repeat (Journeys 2003/2016,
Influence 2014/2026) and are broad; predicting the theme isn't useful.

## 4. Working backwards: what a student actually has to know

| Exam part | What to know | Where it comes from |
|---|---|---|
| P2 poetry (50) | 4+ poets: ~6 poems each, 3–4 key quotes per poem, the poet's themes and style, prepared paragraphs on language/imagery/themes | Per-poet pack |
| P2 single text (60) | Plot, characters, themes, key scenes, ~25 quotes, prepared points per likely angle (character, theme, technique, world of the text) | Per-text pack, filtered by student's choice |
| P2 comparative (70) | 3 texts × the prescribed modes: key moments per mode, comparison points, linking language | Per-text pack + mode notes |
| P2 unseen (20) | Poetic techniques and how to write about their effect | Technique learner |
| P1 Question A (50) | How to answer (i) insights, (ii) agree/disagree, (iii) style; language-of-style vocabulary | Skill lessons + past Question As |
| P1 Question B (50) | Format conventions for ~8 task types | Format cards + model answers |
| P1 composition (100) | One main genre + one backup: structure, techniques, a plan template | Genre lessons + model answers |
| All | PCLM, timing, paragraph structure | Already in the paper guide |

## 5. Features, in build order

Ranked by marks covered per unit of work. The first two reuse what exists.

**Built 2026-11-30** (1–3): sections "Your course", "Quotes" and "Past questions" on
`/app/english/`. Code in `english.js`; course lists and starter quotes in `english-course.js`; the
bank in `english-bank.js` (generated by `scripts/english_exam_history.py`). The student's picks,
own quotes and learned quotes live in `user.english` and sync with their study data.
Tests: `tests/english.test.cjs`.

1. **Course picker** ✓. Level comes from onboarding. Single text, poets (with appearance history
   and the "4 poets" advice), comparative texts, and a Shakespeare warning at HL.
2. **Paper 2 past-question bank** ✓. Single text (yours, plus recent template questions on other
   texts), comparative by mode, poetry per picked poet. HL only. Still to do: marking-scheme
   points per question (`pipeline/EXAM_BANK_REBUILD.md` flow).
3. **Quote learner** ✓. Starter quotes for public-domain works only (Othello, Gatsby, Dracula,
   Yeats, Dickinson, Donne). Students add their own for the rest. Practice: type from memory;
   case, punctuation, one-letter slips and Donne's old spellings are forgiven; a miss un-learns
   the quote. Still to do: the roadmap's "highlight a quote in the poem" (needs poem texts, so
   public-domain poets only), text-to-speech, spaced repetition across days.
   **Full poem texts (2026-12-01):** `english-poems.js`, built by `scripts/english_poems.py` from
   Project Gutenberg editions: 8 of 13 Yeats, all 10 Donne (Grierson 1912, the circular's spelling),
   Sonnet 18, Ozymandias, Reuben Bright. Students read a poem and tap lines to save a quote. Every
   starter quote is now letter for letter from a named edition (Othello #1531, Gatsby #64317,
   Dracula #345), and a test checks the poem ones. Not done: Dickinson (the dashed Johnson text
   students learn is claimed by Harvard; the free 1890s texts are edited and miss stanzas) and five
   late Yeats poems (1933–39: public domain in Ireland, US copyright until 2029–35, not on Gutenberg).
   Their starter quotes were removed until the texts are settled.
4. **Poet + text packs** (notes). Per poet: poems, themes, style, quotes, sample paragraphs. Per
   text: characters, themes, key moments, comparative-mode notes. This is the big content job:
   8 poets + 5 single texts + the comparative list.
5. **Poetic technique learner** (roadmap). Poem with techniques highlighted, then the student
   finds them. Serves the unseen poem and every poetry answer.
6. **Paper 1 skill lessons**: Question A (i)/(ii)/(iii) method, Question B format cards, composition
   genre guides, linking/comparative vocabulary (roadmap item). Mostly text; reuse notes.
7. **Written answer marking** (later). PCLM feedback on typed answers; ties to the apimarker
   branch. Most valuable for English, but needs 1–6 first.

Not doing yet: Ordinary Level (same papers, different poems and modes; add once HL works),
Crunch Mode for English (doesn't fit a skills subject until the picker exists).

## 6. Open questions for you

1. ~~Scope of first build~~: picker + bank + quotes (decided 2026-11-30, built).
2. **Content source** for poet/text packs: written by agents from public-domain texts and our own
   analysis, or do you have notes? Most 2027 poems are still in copyright (Bishop, Kavanagh, Mahon,
   Meehan, Rich), so the app can't ship full poems. Quotes are fine; full texts aren't.
3. ~~Comparative list~~: Circular 0021/2025 is now in `pipeline/resources/english/`, and its
   lists are in `english-course.js`.
4. **Prescribed lists for past years** (circulars), only if you want "came up X of Y years it
   was on the course" instead of raw counts.
