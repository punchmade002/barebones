# Bundle: outline stage for `maths-statistics-2`

Everything this stage needs is below, in a fixed order: 1 rules, 2 chapter evidence, 3 template lesson, 4 this lesson. Read nothing else.

# PART 1: RULES (LESSONS.md, cut by heading)

## 2. (part)
**The outline's parts** (as in osmosis's `02-outline.md`):
1. The decisions carried over, and what changed from the last version, with the reason for each change.
2. An honest time table, with teaching and testing minutes (§6).
3. The visuals list.
4. The numbered steps, each with its minutes, purpose and check.
5. **The 15-minute and 5-minute versions**, each with its teaching and testing minutes. Each must work on its own,
   and the 5-minute one must still be genuinely valuable: one idea taught with its visual, and one question that
   checks transfer, not copying. They are "not built" until the player can run a chosen length (§14).
6. The fix rule by mistake kind (art. 16).
7. The misconceptions, each with its source and refutation.
8. Any analogy not in the notes, listed for the user (§4).
9. The ids used, checked in the repo.
10. Content errors found on the way.
11. Open decisions.

## 4. Sources of truth

Every fact, mark and misconception comes from the repo, and the outline says where:

| What | From |
|---|---|
| Facts, definitions, examples | `content/<subject>/<chapter>-s*.json` (the notes), cited by block, e.g. "bio25-s2 block 2" |
| Marks and scheme wording | the scheme images in `exam-images/<subject>/<year>/`, and the exam bank |
| Misconceptions | point-MCQ distractors (by id), Chief Examiner's Report statements, scheme tips, the novice critic |
| Exam questions | the exam bank, a part that is on-spec (`offSpec` false) with its scheme image present |

- Facts, marks and dates are never bent (art. 4).
- **A fact that isn't in the notes** doesn't go in a lesson until it has been checked and the notes have it too.
- **Analogies and comparisons not in the notes** are an open decision (§18). Osmosis A2's crowded room is one. Until
  the user decides:
  - keep any you use to an everyday image that adds no new fact;
  - list each one in the outline for the user.

## 5. The shape of a lesson

Osmosis's order. It is the starting point for the next subject's example, not yet a rule. Where a subject's
methods call for a different shape, propose it in the outline (stage 2) and let the user decide.

**Not too much scaffolding (user, 2026-12-15).** The user found Statistics 1 "already a little bit spoonfeedy" and
turned down splitting a step into worked plus half-done. Don't add scaffolding steps beyond the fade below. When a
reviewer asks for an extra worked or half-done step, leave it out and list it for the user instead.

| Step ids | What | Rules |
|---|---|---|
| `intro` | What the skill is and why it matters, in the exam and in life. "Nothing's marked, and a guess is fine." | task next, label "Go" |
| `check-1`… (2-3 checks) | Quick check. **Purpose (user, 2026-12-10): skip what they already know, and fix a missing basic.** | unscored. Prerequisites only, never the lesson's own idea, which a beginner can't know yet. A wrong reply teaches the basic in a line or two (osmosis check-3 does this for diffusion). The three replies end on the same closing sentence, word for word (check-2: "That difference matters a lot later."). |
| `A0` | The hook: a concrete everyday puzzle (limp celery goes crisp in water; salted cucumber goes limp), said plainly: what happens, why it's surprising, and what this lesson will explain | unscored typed step: a direct prediction about the outcome, with the choices named ("into the celery or out of it?"; **Ask directly**, §7). Bear reads what they wrote and doesn't teach yet. |
| `A1`… | Teach A: one model, one new idea per step (art. 8), a check after most | The model is the notes' own, kept all the way through. Never two models of one idea. |
| from `A5` on, through B and C | **The fade (art. 9):** worked example, then half-done, then the exam done alone | See below |
| `round-1` | First marked round | questions on Sonnet (§10) |
| `half` | Halfway | `milestone: "half"`, label "Start the second half", ends part 1 |
| `B0`…, `C1`… | Teach B, Teach C: the same pattern; misconceptions confronted by name (art. 16, 18) | |
| `round-2` | Second marked round | questions on Sonnet |
| `before` | Habits for the paper | `redo: true`: missed taps come back just before this |
| `exam` | A real past exam question (§12) | questions on Sonnet. No notes or hints. |
| `close` | Back to the hook with a fresh case. "A quick re-check in a few days will make it stick." (art. 6) | unscored typed step |

**The fade, as osmosis does it:**
- **Worked:** A5 shows water *entering* celery, followed by a trap-spotting check.
- **Half-done:** B2 is 2026 HL Q16(c)(iv). B4 works 2026 (c)(i), then leaves (c)(v) half-done. C1 is microbes on
  salted food, from the notes.
- **Solo:** `exam`, which is 2021 HL Q17(d), water *leaving* cells.

**"A different case"** means a different scenario, material or source: water entering instead of leaving, a
different organism, landform or river, a different paper's picture.
- Keeping the same command word and question type is expected (art. 13).
- Never before `exam`: the exam's own paper and question part, or its picture. A worked example that is the exam
  answer was rejected in osmosis v2.

**Ids:**
- The pattern is `intro`, `check-N`, a letter per teaching block (`A0`, `A1`… `B0`…), `round-N`, `half`, `before`,
  `exam`, `close`.
- A step inserted after the lesson ships gets a `b` suffix (`A4b`) instead of renumbering, because step times and
  missed taps are kept by id.
- Marked rounds are numbered `round-1`, `round-2`. The step title is "Marked round N" and the box title
  (`task.title`) is "Round N", with the same N.
- Osmosis's `round-2`/`round-3` ids and "Round 2/3" box titles are a leftover from its outline, kept so its stored
  times still line up. Don't copy them.

## 6. Length and teaching share

- Report teaching minutes against testing minutes up front, in every outline and every report to the user, and
  say they are guesses until timed (memory note feedback-teaching-first).
- Teaching is the largest part of a lesson: at least half. Osmosis is about 19.5 of 31 minutes (63%). A chapter
  test is all testing (§19).
- **How to count:**
  - **An exchange is one step:** Bear's taps, plus the student reading, thinking and answering that step's task.
    Count by the task: about 0.5 minutes for a `next` or `choice` step, 1 for a `type` step, 2 for a box of
    `questions` (user, 2026-12-14: both bio10 lessons took about 20 minutes each against guesses of 45 and 60;
    the old flat 2 minutes a step was two to three times too slow. These rates sit a little above that run, since
    its author knows the content and rarely needed a fix).
  - Count about 0.5 minutes per exam mark.
  - Allow two fixes, at about 2 minutes each, at the 4-in-5 right rate (art. 12).
  - Replace these rates with real student times once the player's end-of-lesson times are collected.
  - Recount after every change.
- **What counts as what** (the outline's kinds: check / teaching / practice / exam / feedback):
  - **Teaching:** teaching steps, including their checks; `intro`; the hook; the worked and half-done steps;
    `before`; the fix reserve.
  - **Testing:** the opening checks, the marked rounds, the exam, and the marking and its fixes.
- **Two parts**, split by the `half` step at the topic's natural break, not at the clock's midpoint. Osmosis splits
  after its first marked round: about 10 minutes, then about 21, roughly 1:2. The player expects two parts: its
  end message reports "first half" and "second half".
- Every series lesson ends on a real exam question on its own topics, where the bank has one. A lesson whose
  topics have no past-paper part (some Junior Cycle basics) ends on a question written to the scheme's style, and
  the outline says so. Shorter versions aren't built yet (§14).
- Osmosis is about 30 minutes in the registry, DNA and RNA 25, the genetic code 30 (guesses, by the rates above). Target length per subject is open (§18).

## 7. Writing for the stage

The stage shows one step at a time, under its title. `say` is split on blank lines into **taps**: one paragraph
appears per Continue. The step's picture appears after the first tap, so tap 1 sets the picture up ("These two
boxes…"). The user found long text overwhelming; that is why the stage exists.

- **At most 60 words a tap** *(proposed)*; aim for 40 or fewer. Osmosis averages 28, and its longest is 56.
- **At most 6 taps a step** *(proposed; osmosis's most)*.
- A blank line starts a new tap. A single line break is only for list lines ("1. " or "- "), which stay in the
  same tap. Anything else becomes a wall of text.
- **Bold** is allowed, sparingly.
- Bear's voice (BEAR.md): plain words, the point first, sentences of varied length.
  - No em dashes: use a colon, comma or full stop.
  - Nothing from BEAR.md's banned words, openers and constructions.
  - Call a thing by one name every time.
  - Every comparison says "than".
  - **No teasing, no figures of speech** (user, 2026-12-14, on the genetic-code hook: "language is too flowery
    and it's unclear what it's trying to teach"). Say the fact, not "here's something that sounds impossible".
    No metaphor the student must decode ("an instruction written for a human"): say what it means.
  - Every step says what it teaches before it asks anything. Its question asks only about something the
    student has had a way to think about, and is direct (**Ask directly**, below).
- **Scheme wording over textbook jargon.** Students learn and write what the scheme pays ("more concentrated
  than"). Jargon the scheme doesn't need (hypotonic, hypertonic, isotonic) is named once as a translation and
  never tested.
- Teach the sentence shape the scheme pays, then make the student apply it to a new case.
  - Osmosis: three parts, three marks each.
  - An SRP scheme: one clear point per sentence, N of them, plus the named items.
- **Ask directly** (user, 2026-12-14: "these questions seem too indirect, the user won't know what they're being
  asked". It kept recurring, so it is a rule here, and the test checks what a script can). A student who reads
  only the question, with the step's `say` covered, must know exactly what to write or tap. Every `prompt`,
  every question in a box, and a question left at the end of `say` follows these. A real exam part keeps its
  printed wording.
  1. **Start with what to do.** A command word the scheme uses (Name, State, Write, Give, Calculate, Explain,
     Describe), or a question word that names the thing (Which base…? How many…? What percentage…?).
  2. **Name the thing asked about**, by its taught name: "the mRNA", "the anticodon", "the cell wall". Never "it",
     "this", "that one" or "the message".
  3. **One thing per question.** Two only when both are named: "Name the process and explain why it happens".
     Never a tacked-on "and why?" or "which mark, and why?".
  4. **Say the form of the answer:** a word, a sequence of letters, a number, a choice between named options, or
     a length the student can see ("in one line", "two or three sentences", "(N marks)" on exam parts).
  5. **Stand alone.** Put the facts it needs in the question. Not "Back to the start:", "as before", "the one
     above". A picture on the same step may be named ("in the picture").
  6. **No hedging or guess-why.** Not "How could…", "Why might…", "What do you think…", "Why do you think…", "Can
     you…". Ask "Explain why…", "What happens to…?".
  7. **Literal verbs, the scheme's own.** A gene "codes for" a protein, not "decides" or "holds" it; a base "pairs
     with", it doesn't "stand for". No metaphor in a question, ever.
  8. **A whole sentence.** A question ends in "?", an instruction in "." or in ":" followed by what to write. A sentence for the student to
     finish is in quotes after "Finish this:" (osmosis C1). Never a bare half-sentence ending "…".
  9. **Predictions and hooks ask about an outcome the student can picture, with the choices named**: "In each
     one, did water move into the vegetable or out of it?" Not "why do you think it went that way?". The reason
     is taught after.
- **Two tests before a question is kept:**
  - **Cover test:** hide `say`. Could a student who did the earlier steps say what kind of answer is wanted?
  - **Model test:** write the model answer (`note`) first. If the question could fairly get a different kind of
    answer (a reason instead of a name, a story instead of a sequence), rewrite the question, not the note.
    Re-check the question whenever the model answer changes (memory note test-mode-question-wording).
- **Rewrites from the first three lessons**, so the pattern is clear:

  | Indirect | Direct |
  |---|---|
  | How could four letters be enough to store all those instructions? | Which changes from one instruction to the next: the letters used, or their order? One line, a guess is fine. |
  | Each of these answers loses a mark. Which mark, and why? | Each answer below loses one mark. For each, name the mistake and write the correct words, in one line each. |
  | A new nucleotide joins a strand by a bond between… | A new nucleotide joins a strand. Which two parts does the bond link? |
  | Explain how the gene decides the seed shape. | Explain how the gene controls the seed shape: gene, enzyme, starch, seed. Two or three sentences. |
  | Back to the start: how can a bacterium make human insulin from a human gene? | Explain why a bacterium given the human insulin gene makes human insulin, in one or two lines. |
  | Why might changing one base change a trait, and why might it change nothing at all? | One base in a gene changes. Give one way this can change the trait and one way it can change nothing, in one or two lines. |

## 9. Choice steps

- **Exactly 3 options** *(proposed; osmosis's count)*. One is `right`, or none for a prediction.
- **A prediction asked before the step that teaches its answer is `unscored`.** It shows orange, gives no XP,
  can't break the streak and isn't replayed. A prediction the student can reason out from what's already been
  taught may be scored: osmosis B5 is one, since the wall was taught in B1b. (Osmosis B1 is scored but asks about
  the wall before B1b teaches it: see §18.)
- **Vary where the right answer sits.** In a lesson with 4 or more scored choices, no position holds more than half
  of them. Osmosis had it first in 6 of 8 until this was checked.
- **A scored choice puts its question in `task.prompt`.** On a redo, `say` is replaced by "One you missed earlier.
  Second go:", so a question left at the end of `say` would vanish. Only unscored checks may leave the question
  at the end of `say`, where the stage moves it into the "Your turn" card.
- **Replies:** written per option, at most 60 words *(proposed)*.
  - A right reply usually opens "Yes." and gives the reason. If the reason is taught in the next step, it can be
    "Yes. Here's why…".
  - A wrong reply says why that option fails, then gives the right answer and its reason. Never just "wrong".

## 12. The exam ending

**Choose a part that:**
- is entirely on the skill;
- is on the 2027 spec (`offSpec` false), with its scheme image present and its marks checked against the bank;
- is **a different case from the worked example** (§5);
- has each question fit one answer box (§11), and fits the time (about 0.5 minutes a mark).

Use Higher Level parts, as osmosis does, until the level question in §18 is settled.

**Avoid:**
- parts the bank stores wrongly;
- formats gone from 2027;
- parts touching coursework that is still being written.

**If no on-skill part of 12 marks or less exists** (essay subjects: Geography Part B/C, History, Business long
questions), don't split a one-part answer or make up a question. Stop at the outline and ask (§18).

Guided practice on the same question type comes earlier in the lesson (art. 13). Osmosis does it on 2026 HL Q16(c),
before the exam, 2021 HL Q17(d).

**Format:**
- id `exam`, title "A real exam question";
- `say` names the paper and adds "Answer as you would in the exam: no notes, no hints";
- **`img`, when the part has a picture:** crop it to this part only, cutting out other parts and any printed
  answers. If no clean crop exists, leave `img` out and quote the question in full in `say`;
- each question carries its part label and "(N marks)";
- the box title names the paper and gives the total, e.g. "2021 Higher Level, Q17(d): 12 marks";
- the note's "out of N" equals the marks added up.

The test checks the format, and that no earlier step cites the exam's own part or shows its picture.

## Outline format (machine-checked: scripts/check_outline.cjs; the step list also feeds scripts/lesson_skeleton.cjs)
The outline is ONE markdown file, under 40 KB. Write it once, in one go. Keep prose short; no review logs (they go in <id>-log.md).
Use these level-2 headings, in this order, with these words at the start of the heading:
  ## Decisions carried over            (LESSONS.md §2 part 1: what carried over, what changed and why)
  ## Length: the honest count          (part 2: a table of the steps with minutes and kind; teaching minutes against testing minutes, both said to be guesses)
  ## Visuals                           (part 3: a table of ids: `<prefix>-V1`, `<prefix>-V2`..., frames, which step, what it shows; no picture prints its step's answer)
  ## The steps                         (part 4; the format is below)
  ## The 15-minute version / ## The 5-minute version   (part 5, each with its teaching and testing minutes, "not built")
  ## Fix rule, by kind of mistake      (part 6)
  ## Misconceptions targeted           (part 7: each with its source and its refutation)
  ## Analogies, and facts not in the sources   (part 8: listed for the user, LESSONS.md §4)
  ## Ids used                          (part 9: skill ids, paper parts, files, each checked to exist)
  ## Content errors and gaps found     (part 10)
  ## Open decisions                    (part 11)
Under "## The steps", optional "### Part 1: <name>" and "### Part 2: <name>" headings (the `half` step ends Part 1). Each step is ONE header line, then its detail:
  **`<id>` <Title>** (<N> min, <kind>, <task type>, [unscored|optional|redo: true|milestone: "half"], [`<prefix>-V<n>` f<frame>])
  - <id>: intro, check-1.., A0 A1.. (a letter per teaching block, B4b for an inserted step), round-1.., half, before, exam, close (LESSONS.md §5). Unique.
  - <kind>: teaching, check, practice, exam or feedback (§6). Teaching must be at least half the minutes. <N> follows §6's rates: 0.5 for a next or choice step, 1 for a type step, 2 for a box of questions; a real exam part is 0.5 a mark (say "at 0.5 a mark").
  - <task type>: one of next, choice, type, questions (written as the word "typed" for type).
  Then, as bullets under the header:
  - Tap 1: "<text>" ... one bullet per tap (at most 6 taps, at most 60 words a tap; aim for 40). The steps' taps are the Bear's fixed text; write them in full or leave them out and say "taps at build".
  - Prompt: "<the question, to LESSONS.md §7 Ask directly>"        (type, choice and questions steps)
  - Model: <the model answer, written first>
  - Reply: "<text>"  one bullet per wrong choice option (at most 60 words); a choice has exactly 3 options
  - Note: "<what Bear is told: aim, model answer, traps>"  (at most about 1040 characters, since the player cuts the note as sent at 1200)
  - Source: <notes block, scheme line, or paper part>
  Check steps (check-1..) may be bullets instead: "- **`check-1`** (<what it checks>)": the checker counts them as 0.5 minute choice steps, unscored.
  A part from a real paper is written "2025 OL Q6(b), 10 marks"; no question may be worth more than 12 marks. The `exam` step names the scheme image path, `exam-images/...`, which must exist.

# PART 2: CHAPTER EVIDENCE (`drafts/lessons/maths/maths22-evidence.md`)

(missing: the chapter's evidence file has not been written; do not invent exam parts or scheme marks)

# PART 3: TEMPLATE

Template lesson: `maths-statistics-1` (the last built lesson of this subject).

Step table of `drafts/lessons/maths/maths-statistics-1-outline.md` (headers only; the full outline is not included):

- intro  (0.5 min, teaching, next "Go", `short` "I'm short on time"). What the lesson is: the kinds of data, then the
- check-1  (`num-order-operations`, the one prerequisite `skills.json` lists). Model: 22. Question: "Calculate 2 × 5
- check-2  (`fin-estimate`, rounding; 2023 OL Q4(b) asks for 2 decimal places and its scheme takes a mark for wrong rounding, read). Model: 4.08. Question: "Round 4.0837 to 2 decimal places. Pick one." 4.08 **(right)**; 4.09; 4.1.
- check-3  (`eq-linear`, a one-step equation; needed in E1, E1b and the exam, not a listed prerequisite, as Probability 1's remainders check). Model: 16. Question: "Solve 34 + t = 50. Pick one." 16 **(right)**; 84; 1.47.
- A0 The mean number of children (1 min, teaching, unscored typed, `stat1-V1` f1). The hook. Five families have 0,
- A1 Numbers or labels (0.5 min, teaching, choice, `stat1-V2`; pack `stat-data-types` "what": "Is it a number you can do arithmetic with?"; syllabus 1.4, Foundation level table: "categorical: nominal or ordinal; numerical: discrete or continuous"; on types of da
- A2 Labels with an order (0.5 min, teaching, choice, `stat1-V3`; pack "A label with no natural order is nominal. A label with an order, like small, medium, large, is ordinal"). Categorical data comes in two kinds. **Ordinal**: the
- A3 Separate values or any value (0.5 min, teaching, choice, `stat1-V4` f1; pack "discrete if it takes separate values you could list … continuous if any value in a range is possible"; pack more "Numerical continuous data is measured"; 2015 OL Q9(a) scheme: hei
- A4 Tick, then explain (1 min, teaching, worked then half-done typed, `stat1-V4` f2; 2015 OL Q9(a), scale 5C (0, 3, 4, 5): Low Partial "Tick in Numerical Continuous with no explanation", High Partial "A tick and an incomplete explanation", read; pack tip "a cor
- A5 One value or two (0.5 min, teaching, choice, `stat1-V5`, **optional**; `skills.json` `stat-data-types` output "univariate/bivariate"; syllabus 1.6 "describe the sample (both univariate and bivariate data)"). **Univariate** data
- B1 The mean (1 min, teaching, worked then typed alone, `stat1-V1` f2; pack "what": "the mean shares the total out equally"). The mean is the total shared out equally: add all the values, then divide by how many there are. The hook:
- B2 The median: an odd number of values (1 min, teaching, worked then typed alone, `stat1-V6` f1; pack "what": "the median is the middle value once the data is in order"; 2024 OL Q1(a)(i)-(ii) scheme lists "Order of scores" as the first of three items, read). P
- B3 The median: an even number of values (1 min, teaching, worked then half-done typed, `stat1-V6` f2; same pack line). With an even number there is no single middle value. (n + 1) ÷ 2 then gives a half, like 3.5: the median is
- B4 The mode (1 min, teaching, worked then typed alone, `stat1-V7` f1; pack "what": "the mode is the value that turns up most"). The mode is the value that appears most often. The mode is the value, not how many times it appears.
- B4b The range (0.5 min, teaching, choice, `stat1-V14`; `maths-content.js` maths22 "Range = max − min"; the range is on 10 OL/HL parts, 7 OL papers and 3 HL (listed in "What this version settles"); syllabus 1.6's "variability – range" is in the Foundation level
- B5 Which average fits labels (0.5 min, teaching, choice, `stat1-V7` f2). For categorical nominal data the mode is
- B6 What the median tells you (2.5 min at 0.5 a mark, teaching, worked sentence then a real part alone, `stat1-V8`; 2015 OL Q9(b)(iii) model answer "250 girls are 164·5 cm tall or taller and 250 girls are 164·5 cm tall or shorter", read; 2024 OL Q1(a)(ii) schem
- round-1 Marked round 1 (2 min, practice, Sonnet; box title "Round 1"; invented, so no marks shown; 5 questions, the §11 limit). Copybook first; type the answers.
- half  (0.5 min, `milestone: "half"`, "Start the second half"). That's the kinds of data, the three averages of a list and
- E1 From a mean back to a total (5 min at 0.5 a mark, teaching, worked then half-done typed, `stat1-V11`; pack `how.ordinary` "a missing value from a given mean"; 2024 OL Q1(b), scale 10C (0, 4, 5, 10), read). If the mean is
- E1b Find the numbers from their averages and range (1 min, teaching, worked then half-done typed, `stat1-V15`; new in the split, unreviewed; pack `stat-averages` "what": "the mode is the value that turns up most"; `maths-content.js` maths22 "Range = max − min"
- before Habits for the paper (0.5 min, teaching, `redo: true`, next "I'm ready"). Missed taps come back first. Five
- exam A real exam question (5 min, exam, Sonnet, img `stat1-2025-q6b.webp`). See "The exam".
- close Back to the families (1 min, unscored typed). At the start, whether the mean of 0, 1, 2, 2 and 3 children

Its time table:

| Part | Steps | Minutes | Kind |
|---|---|---|---|
| `intro` | 1 next | 0.5 | teaching |
| Opening check | `check-1` to `check-3`, 3 choices | 1.5 | check |
| Hook | `A0`, typed | 1 | teaching |
| **Teach A: types of data** | `A1`, `A2`, `A3` choices; `A4` typed; `A5` choice (optional) | 3 | teaching |
| **Teach B: mean, median, mode and range of a list** | `B1`-`B4` typed (4); `B4b`, `B5` choices (1); `B6` 2015 OL Q9(b)(iii), 5 marks (2.5) | 7.5 | teaching (B6 practice on the strict reading) |
| `round-1` | 1 box, 5 questions | 2 | practice (marked) |
| Fix reserve, Part 1 | one fix | 2 | teaching |
| `half` | 1 next | 0.5 |  |
| **Teach E: working backwards from a mean** | `E1` 2024 OL Q1(b) half-done, 10 marks (5); `E1b` typed (1) | 6 | teaching |
| `before` | 1 next | 0.5 | teaching |
| `exam` | 2025 OL Q6(b), 10 marks | 5 | exam |
| `close` | typed | 1 |  |
| **Total** | | **30.5** | **teaching 20.5, testing 8.5 (check 1.5, practice 2, exam 5), half and close 1.5** |

# PART 4: THIS LESSON, `maths-statistics-2`

### Where it sits
Subject maths, chapter maths22, Statistics lesson 2 of 7 (`drafts/lessons/maths/series.json`).

### Series entry
```json
{"title":"Averages from tables, and working backwards","skills":["stat-grouped-mean"],"continues":["stat-averages"],"why":"Split from Statistics 1 on the user's say-so (2026-12-14): one lesson was about 45 minutes. stat-averages is taught across both (lists and the mean-to-total move in 1; frequency tables and working back from a median or two unknowns in 2); split the skill at source after sign-off.","n":2}
```

### Earlier lessons of this chapter (do not re-teach)
1. Types of data and averages

## Notes and skill material for this lesson's topics

### Skill `stat-grouped-mean` (skills.json)
```json
{"id":"stat-grouped-mean","level":"OL","syllabus":"1.6","chapter":"maths22","title":"Estimate the mean of grouped data","input":"grouped frequency table","output":"mean via mid-interval values","prereqs":["stat-averages"],"example":"0–10: 4, 10–20: 6 → 11","strand":1,"paper":2,"usedBy":[],"grade":"Beginner","rank":10}
```
### Skill pack `maths-skills/stat-grouped-mean.js`
```json
{"learn":{"id":"stat-grouped-mean","title":"Estimate the mean of grouped data","level":"OL","grade":"Beginner","chapter":"Statistics - Descriptive Statistics","rank":10,"ofRank":21,"needs":[{"id":"stat-averages","title":"Find mean, median and mode (incl. frequency tables)","grade":"Beginner","lesson":true}],"leadsTo":[],"exam":{"higher":{"byYear":[0,0,0,0,0,0,0,0,0,0,1],"main":1},"ordinary":{"byYear":[1,0,0,0,0,0,1,0,0,0,0],"main":2}},"lesson":true,"what":{"say":["You give it a frequency table with the data in groups. It estimates the **mean**, because you no longer know the exact values.","Pretend every value in a group sits at the middle of that group, the **mid-interval value**. Then find the mean the usual way."],"in":"grouped table","out":"estimated mean"},"how":{"higher":"It is a step in a longer Paper 2 statistics question, for example forming an equation in an unknown frequency from a given mean.","ordinary":"It appears as a part of its own on Paper 2, worth about 5 marks, or as a step in a longer question on a frequency table."},"graph":null,"diagram":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-26 -26 372 292\" role=\"img\" aria-label=\"Figure for the worked example\"><path d=\"M0.0,240.0L320.0,240.0\" style=\"stroke:var(--pencil, #3d3a36);fill:none\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M312.6,236.9L320.0,240.0L312.6,243.1\" style=\"stroke:var(--pencil, #3d3a36);fill:none\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M0.0,240.0L76.2,240.0L76.2,161.7L0.0,161.7Z\" style=\"stroke:var(--pencil, #3d3a36);fill:none\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"38.1\" y=\"154.7\" text-anchor=\"middle\" style=\"fill:var(--pencil, #3d3a36);font-family:Outfit,system-ui,sans-serif;font-size:13px\">3</text><circle cx=\"38.1\" cy=\"240.0\" r=\"4\" style=\"fill:var(--hl1)\"/><text x=\"38.1\" y=\"228.0\" text-anchor=\"middle\" style=\"fill:var(--hl1);font-family:Outfit,system-ui,sans-serif;font-size:13px;font-weight:700\">5</text><path d=\"M76.2,240.0L152.4,240.0L152.4,57.4L76.2,57.4Z\" style=\"stroke:var(--pencil, #3d3a36);fill:none\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"114.3\" y=\"50.4\" text-anchor=\"middle\" style=\"fill:var(--pencil, #3d3a36);font-family:Outfit,system-ui,sans-serif;font-size:13px\">7</text><circle cx=\"114.3\" cy=\"240.0\" r=\"4\" style=\"fill:var(--hl1)\"/><text x=\"114.3\" y=\"228.0\" text-anchor=\"middle\" style=\"fill:var(--hl1);font-family:Outfit,system-ui,sans-serif;font-size:13px;font-weight:700\">15</text><path d=\"M152.4,240.0L228.6,240.0L228.6,83.5L152.4,83.5Z\" style=\"stroke:var(--pencil, #3d3a36);fill:none\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"190.5\" y=\"76.5\" text-anchor=\"middle\" style=\"fill:var(--pencil, #3d3a36);font-family:Outfit,system-ui,sans-serif;font-size:13px\">6</text><circle cx=\"190.5\" cy=\"240.0\" r=\"4\" style=\"fill:var(--hl1)\"/><text x=\"190.5\" y=\"228.0\" text-anchor=\"middle\" style=\"fill:var(--hl1);font-family:Outfit,system-ui,sans-serif;font-size:13px;font-weight:700\">25</text><path d=\"M228.6,240.0L304.8,240.0L304.8,135.7L228.6,135.7Z\" style=\"stroke:var(--pencil, #3d3a36);fill:none\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"266.7\" y=\"128.7\" text-anchor=\"middle\" style=\"fill:var(--pencil, #3d3a36);font-family:Outfit,system-ui,sans-serif;font-size:13px\">4</text><circle cx=\"266.7\" cy=\"240.0\" r=\"4\" style=\"fill:var(--hl1)\"/><text x=\"266.7\" y=\"228.0\" text-anchor=\"middle\" style=\"fill:var(--hl1);font-family:Outfit,system-ui,sans-serif;font-size:13px;font-weight:700\">35</text><text x=\"0.0\" y=\"257.0\" text-anchor=\"middle\" style=\"fill:#a8a29a;font-family:Outfit,system-ui,sans-serif;font-size:11px\">0</text><text x=\"76.2\" y=\"257.0\" text-anchor=\"middle\" style=\"fill:#a8a29a;font-family:Outfit,system-ui,sans-serif;font-size:11px\">10</text><text x=\"152.4\" y=\"257.0\" text-anchor=\"middle\" style=\"fill:#a8a29a;font-family:Outfit,system-ui,sans-serif;font-size:11px\">20</text><text x=\"228.6\" y=\"257.0\" text-anchor=\"middle\" style=\"fill:#a8a29a;font-family:Outfit,system-ui,sans-serif;font-size:11px\">30</text><text x=\"304.8\" y=\"257.0\" text-anchor=\"middle\" style=\"fill:#a8a29a;font-family:Outfit,system-ui,sans-serif;font-size:11px\">40</text><path d=\"M156.2,240.0L156.2,23.5\" style=\"stroke:var(--hl2);fill:none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"5 4\"/><text x=\"156.2\" y=\"17.5\" text-anchor=\"middle\" style=\"fill:var(--hl2);font-family:Outfit,system-ui,sans-serif;font-size:13px;font-weight:700\">μ = 20.5</text></svg>","example":{"question":"The table shows the number of minutes 20 students spent on homework.\nMinutes: 0–10, 10–20, 20–30, 30–40\nNumber of students: 3, 7, 6, 4\nEstimate the mean time.","final":"\\mu = 20.5 \\text{ minutes}","steps":[{"title":"Find mid-interval values","say":"Take the middle of each group. Add the two ends and halve.","rows":[{"l":"\\hl{1}{x}","r":"= 5,\\ 15,\\ 25,\\ 35"},{"aside":"For example $\\frac{0+10}{2} = 5$."}]},{"title":"Multiply by frequency","say":"Multiply each mid-value $\\hl{1}{x}$ by the number of students $f$, then add them up.","rows":[{"l":"\\sum fx","r":"= 3(5)+7(15)+6(25)+4(35)"},{"l":"","r":"= 410"}]},{"title":"Divide by total frequency","say":"Add the frequencies to get the number of students, then divide.","rows":[{"l":"\\mu","r":"= \\frac{\\sum fx}{\\sum f} = \\frac{410}{20}"},{"l":"","r":"= \\hl{2}{20.5}"}]}]},"tips":{"higher":[],"ordinary":[]},"keywords":["mean of grouped data","estimate mean grouped frequency table","mid interval value","midpoint of class interval","estimate mean from frequency table","grouped data mean leaving cert","mean of frequency table","class midpoints mean","estimated mean grouped data","mean from grouped data","mean of grouped frequency distribution","frequency table mean estimate","fx over f mean","mean from class intervals","grouped data estimate leaving cert","estimated mean from class intervals","mean of data in groups","mid point method mean","estimate mean minutes homework table","grouped frequency mean ordinary level","leaving cert maths","leaving certificate mathematics","lc maths","estimate the mean of grouped data","statistics - descriptive statistics","leaving cert maths paper 2","leaving cert maths exam questions","leaving cert maths worked solutions","leaving cert higher level maths","leaving cert ordinary level maths"]},"lesson":{"id":"stat-grouped-mean","title":"Estimate the mean of grouped data","level":"OL","chapter":"maths22","grade":"Beginner","rank":10,"necessary":[{"id":"stat-averages","title":"Find mean, median and mode (incl. frequency tables)","level":"JC","depth":1},{"id":"num-order-operations","title":"Apply order of operations","level":"JC","depth":2}],"count":3},"problems":[{"source":"LC Ordinary 2015 · Paper 2 · Q9","part":"(b)(i)","marks":20,"image":"exam-images/maths/2015/ordinary-p2-q9-b.webp","question":null,"note":null,"legend":{"1":"the mid-interval value, x","2":"the frequency, f","3":"the sum of fx","4":"the sum of f, the total frequency"},"steps":[{"ask":"What is the middle value of a class that runs from 145 to 150?","title":"Find the mid-interval values","lines":[{"text":"The mid-interval value is halfway between the ends of each class, e.g. $\\frac{145+150}{2} = \\hl{1}{147.5}$."},{"tex":"\\hl{1}{x} &= 147.5, 152.5, 157.5, 162.5, 167.5, 172.5, 177.5, 182.5"}]},{"ask":"What do you do with each frequency and its mid-value before you add anything?","title":"Multiply each frequency by its mid-value","lines":[{"tex":"\\hl{2}{15} \\times \\hl{1}{147.5} &= 2212.5"},{"tex":"\\hl{2}{48} \\times \\hl{1}{152.5} &= 7320"},{"tex":"\\hl{2}{80} \\times \\hl{1}{157.5} &= 12600"},{"tex":"\\hl{2}{112} \\times \\hl{1}{162.5} &= 18200"},{"tex":"\\hl{2}{125} \\times \\hl{1}{167.5} &= 20937.5"},{"tex":"\\hl{2}{81} \\times \\hl{1}{172.5} &= 13972.5"},{"tex":"\\hl{2}{29} \\times \\hl{1}{177.5} &= 5147.5"},{"tex":"\\hl{2}{10} \\times \\hl{1}{182.5} &= 1825"}]},{"ask":"Which two totals do you need before you can divide?","title":"Add up the products and the frequencies","lines":[{"tex":"\\hl{3}{\\sum fx} &= 82215"},{"tex":"\\hl{4}{\\sum f} &= 500"}]},{"ask":"Which total goes on top and which on the bottom to get the mean?","title":"Divide to find the mean","lines":[{"tex":"\\text{Mean} &= \\frac{\\sum fx}{\\sum f}"},{"tex":"&= \\frac{\\hl{3}{82215}}{\\hl{4}{500}}"},{"tex":"&= 164.43 \\text{ cm}"}]}],"final":"164.43 \\text{ cm}","svg":null,"graph":null}]}
```
### Skill pack `maths-skills/stat-grouped-mean.more.js`
```json
(window.MATHS_MORE = window.MATHS_MORE || {})["stat-grouped-mean"] = [{"source":"LC Ordinary 2021 · Paper 2 · Q7","part":"(a)(iv)","marks":10,"image":"exam-images/maths/2021/ordinary-p2-q7-a.webp","question":null,"note":"What changed: the frequencies are percentages rather than counts, so they add to 100 and the total is divided by 100. What stays the same: each class is replaced by its mid-value, and the products are added.","legend":{"1":"the mid-interval value, x","2":"the frequency, f","3":"the sum of fx","4":"the sum of f, the total frequency"},"steps":[{"ask":"How do you find the middle of a class that runs from 15 to 25?","title":"Find the mid-interval value of each group","lines":[{"text":"Mid-value = (lower end + upper end) $\\div 2$."},{"tex":"\\frac{15 + 25}{2} &= \\hl{1}{20}"},{"tex":"\\frac{25 + 35}{2} &= \\hl{1}{30}"},{"tex":"\\frac{35 + 45}{2} &= \\hl{1}{40}"},{"tex":"\\frac{45 + 55}{2} &= \\hl{1}{50}"},{"tex":"\\frac{55 + 65}{2} &= \\hl{1}{60}"}]},{"ask":"Each class has a percentage and a mid-value. What do you do with each pair, and what do you divide the total by?","title":"Multiply each mid-value by its percentage and add","lines":[{"text":"The percentages add to 100, so divide the total by 100."},{"tex":"\\text{Mean} &= \\frac{(\\hl{2}{24} \\times \\hl{1}{20}) + (\\hl{2}{27} \\times \\hl{1}{30}) + (\\hl{2}{25} \\times \\hl{1}{40}) + (\\hl{2}{16} \\times \\hl{1}{50}) + (\\hl{2}{8} \\times \\hl{1}{60})}{\\hl{4}{100}}"},{"tex":"&= \\frac{480 + 810 + 1000 + 800 + 480}{\\hl{4}{100}}"},{"tex":"&= \\frac{\\hl{3}{3570}}{\\hl{4}{100}}"},{"tex":"&= 35.7"}]}],"final":"35.7 \\text{ years}","svg":null,"graph":null},{"source":"LC Higher 2025 · Paper 2 · Q4","part":"(c)","marks":10,"image":"exam-images/maths/2025/higher-p2-q4-c.webp","question":null,"note":"What changed: the frequencies are counts again, but the mean is given and one frequency, k, is unknown. What stays the same: each mid-value is multiplied by its frequency, and the mean is the sum of fx over the sum of f.","legend":{"1":"the mid-interval value, x","2":"the frequency, f","3":"the sum of fx","4":"the sum of f, the total frequency"},"steps":[{"ask":"What do you do with the two ends of each class to get its middle?","title":"Find the mid-interval value of each class","lines":[{"text":"Add the ends of each interval and halve: $24$–$30$ gives $\\hl{1}{27}$, $30$–$36$ gives $\\hl{1}{33}$, $36$–$42$ gives $\\hl{1}{39}$."},{"text":"$42$–$48$ gives $\\hl{1}{45}$, $48$–$54$ gives $\\hl{1}{51}$, $54$–$60$ gives $\\hl{1}{57}$."}]},{"ask":"One frequency is unknown. How do you write it, and what do you multiply it by?","title":"Find the sum of (mid-value × frequency)","lines":[{"tex":"\\hl{3}{\\sum fx} &= 27(4) + 33(5) + 39(9) + 45(\\hl{2}{k}) + 51(4) + 57(2)"},{"tex":"&= 108 + 165 + 351 + 45k + 204 + 114"},{"tex":"&= \\hl{3}{942 + 45k}"}]},{"ask":"What do you add up to get the total number of people?","title":"Find the total number of people","lines":[{"tex":"\\hl{4}{\\sum f} &= 4 + 5 + 9 + \\hl{2}{k} + 4 + 2"},{"tex":"&= \\hl{4}{k + 24}"}]},{"ask":"The mean is given. How does that turn into an equation in k?","title":"Set mean = 40.4 and solve for k","lines":[{"text":"The mean is $\\hl{3}{\\sum fx}$ divided by $\\hl{4}{\\sum f}$."},{"tex":"\\frac{\\hl{3}{942 + 45k}}{\\hl{4}{k + 24}} &= 40.4"},{"tex":"942 + 45k &= 40.4(k + 24)"},{"tex":"942 + 45k &= 40.4k + 969.6"},{"tex":"45k - 40.4k &= 969.6 - 942"},{"tex":"4.6k &= 27.6"},{"tex":"\\hl{2}{k} &= 6"}]}],"final":"\\hl{2}{k} = 6","svg":null,"graph":null}];

```
### Learn whiteboard `B77.json` for `stat-grouped-mean`
```json
{"skill":"stat-grouped-mean","what":{"say":["You give it a frequency table with the data in groups. It estimates the **mean**, because you no longer know the exact values.","Pretend every value in a group sits at the middle of that group, the **mid-interval value**. Then find the mean the usual way."],"in":"grouped table","out":"estimated mean"},"how":{"higher":"It is a step in a longer Paper 2 statistics question, for example forming an equation in an unknown frequency from a given mean.","ordinary":"It appears as a part of its own on Paper 2, worth about 5 marks, or as a step in a longer question on a frequency table."},"example":{"question":"The table shows the number of minutes 20 students spent on homework.\nMinutes: 0–10, 10–20, 20–30, 30–40\nNumber of students: 3, 7, 6, 4\nEstimate the mean time.","level":"ordinary","marks":10,"workedSolution":{"steps":[{"title":"Find mid-interval values","say":"Take the middle of each group. Add the two ends and halve.","lines":[{"tex":"\\hl{1}{x} &= 5,\\ 15,\\ 25,\\ 35","sym":"5","new":true},{"text":"For example $\\frac{0+10}{2} = 5$."}]},{"title":"Multiply by frequency","say":"Multiply each mid-value $\\hl{1}{x}$ by the number of students $f$, then add them up.","lines":[{"tex":"\\sum fx &= 3(5)+7(15)+6(25)+4(35)","sym":"3*5+7*15+6*25+4*35","new":true},{"tex":"&= 410","sym":"410"}]},{"title":"Divide by total frequency","say":"Add the frequencies to get the number of students, then divide.","lines":[{"tex":"\\mu &= \\frac{\\sum fx}{\\sum f} = \\frac{410}{20}","sym":"Rational(410,20)","new":true},{"tex":"&= \\hl{2}{20.5}","sym":"Rational(41,2)"}]}],"finalAnswer":"\\mu = 20.5 \\text{ minutes}"},"finalSym":"Rational(41,2)","answerSym":"Rational(5*3+15*7+25*6+35*4,3+7+6+4)"},"graph":null,"diagram":null,"tips":{"higher":[{"tip":"Start by finding the mid-interval values. It is the first step the marks are tied to.","sources":[{"part":"maths-pp-2025-higher-p2-q4#(c)","quote":"Finds mid-interval values"}]},{"tip":"With an unknown frequency, put it in both the top and the bottom of the mean, then write an equation.","sources":[{"part":"maths-pp-2025-higher-p2-q4#(c)","quote":"Writes an equation in"}]}],"ordinary":[{"tip":"Show each mid-value times its frequency, added together, before you divide.","sources":[{"part":"maths-pp-2021-ordinary-p2-q7#(a)(iv)","quote":"(24 × 20) + (27 × 30)"}]},{"tip":"The question tells you to use mid-interval values. Do it: using the group ends loses the marks.","sources":[{"part":"maths-pp-2015-ordinary-p2-q9#(b)(i)","quote":"using mid-"}]}]}}
```
### Skill `stat-averages` (skills.json)
```json
{"id":"stat-averages","level":"JC","syllabus":"1.6","chapter":"maths22","title":"Find mean, median and mode (incl. frequency tables)","input":"data set or frequency table","output":"mean, median, mode","prereqs":["num-order-operations"],"example":"2, 3, 3, 8 → mean 4, median 3, mode 3","strand":1,"paper":2,"usedBy":["stat-grouped-mean","stat-quartiles-iqr","stat-sd"],"grade":"Beginner","rank":3}
```
### Skill pack `maths-skills/stat-averages.js`
```json
{"learn":{"id":"stat-averages","title":"Find mean, median and mode (incl. frequency tables)","level":"JC","grade":"Beginner","chapter":"Statistics - Descriptive Statistics","rank":3,"ofRank":21,"needs":[{"id":"num-order-operations","title":"Apply order of operations","grade":"Beginner","lesson":true}],"leadsTo":[{"id":"stat-grouped-mean","title":"Estimate the mean of grouped data","grade":"Beginner","lesson":true},{"id":"stat-quartiles-iqr","title":"Find quartiles and the interquartile range","grade":"Beginner","lesson":true},{"id":"stat-sd","title":"Calculate standard deviation (calculator)","grade":"Intermediate","lesson":true}],"exam":{"higher":{"byYear":[0,0,0,0,1,1,0,1,1,1,1],"main":3},"ordinary":{"byYear":[1,2,1,4,2,2,1,3,2,4,2],"main":21}},"lesson":true,"what":{"say":["You give it a list of numbers, or a **frequency table**. It gives back three ways to say what is typical: the mean, the median and the mode.","The key idea: the mean shares the total out equally, the median is the middle value once the data is in order, and the mode is the value that turns up most."],"in":"data or frequency table","out":"mean, median, mode"},"how":{"higher":"Higher level uses it inside Paper 2 statistics questions, and three parts test it as the main skill: you are given a mean, median or mode and must find a missing value.","ordinary":"Ordinary level tests it almost every year on Paper 2, usually as a short part of 5 to 10 marks: a mean from a frequency table, a median with a reason, or a missing value from a given mean."},"graph":null,"diagram":null,"example":{"question":"The table shows the number of books 20 students read last month.\nBooks read, $x$: 1, 2, 3, 4, 5\nNumber of students, $f$: 2, 3, 6, 4, 5\nFind the mean, the median and the mode.","final":"\\hl{1}{\\text{mean}} = 3.35, \\quad \\hl{2}{\\text{median}} = 3, \\quad \\hl{3}{\\text{mode}} = 3","steps":[{"title":"Count the students","say":"The frequencies tell you how many values there are. Add them to find $n$.","rows":[{"l":"n","r":"= 2 + 3 + 6 + 4 + 5"},{"l":"","r":"= 20"}]},{"title":"Find the mean","say":"Multiply each value by its frequency and add. Then divide by $n$ to get the $\\hl{1}{\\text{mean}}$.","rows":[{"l":"\\sum fx","r":"= 1(2) + 2(3) + 3(6) + 4(4) + 5(5)"},{"l":"","r":"= 2 + 6 + 18 + 16 + 25"},{"l":"","r":"= 67"},{"l":"\\hl{1}{\\text{mean}}","r":"= \\frac{67}{20}"},{"l":"","r":"= 3.35"}]},{"title":"Find the median","say":"There are $20$ values, so the $\\hl{2}{\\text{median}}$ is halfway between the 10th and the 11th. Add the frequencies as you go to find where they sit.","rows":[{"aside":"Running total: $2, 5, 11, 15, 20$. The 10th and 11th values are both in the group for $x = 3$."},{"l":"\\hl{2}{\\text{median}}","r":"= \\frac{3 + 3}{2}"},{"l":"","r":"= 3"}]},{"title":"Find the mode","say":"The $\\hl{3}{\\text{mode}}$ is the value with the biggest frequency.","rows":[{"aside":"The biggest frequency is $6$, at $x = 3$."},{"l":"\\hl{3}{\\text{mode}}","r":"= 3"}]}]},"tips":{"higher":[{"tip":"Show your working even when a bare correct answer can earn full marks: if you slip, the working is what earns you marks, and a wrong answer with no working earns nothing.","years":[2024,2025]}],"ordinary":[{"tip":"Round exactly as the question asks (decimal places, nearest euro, whole number): a correct answer with wrong or no rounding loses a mark.","years":[2023]},{"tip":"Write the formula with every number put in before you work it out: a fully substituted formula earns most of the marks even if you slip on the arithmetic.","years":[2023]}]},"keywords":["mean median and mode","mean median mode from frequency table","find mean from frequency table","median from frequency table","mode from frequency table","mean of a data set","median of a data set","how to find the median","how to find the mode","find the mean median mode","averages from frequency table leaving cert","frequency table mean median mode","measures of central tendency","average of a set of numbers","mean of a frequency table","median of ungrouped data","mode of a frequency table","leaving cert mean median mode","mean of 2 3 3 8","measures of central tendency statistics","most common value mode","central tendency frequency table","leaving cert maths","leaving certificate mathematics","lc maths","find mean, median and mode (incl. frequency tables)","statistics - descriptive statistics","leaving cert maths paper 2","leaving cert maths exam questions","leaving cert maths worked solutions","leaving cert higher level maths","leaving cert ordinary level maths"]},"lesson":{"id":"stat-averages","title":"Find mean, median and mode (incl. frequency tables)","level":"JC","chapter":"maths22","grade":"Beginner","rank":3,"necessary":[{"id":"num-order-operations","title":"Apply order of operations","level":"JC","depth":1}],"count":3},"problems":[{"source":"LC Ordinary 2022 · Paper 2 · Q3","part":"(a)(i)","marks":5,"image":"exam-images/maths/2022/ordinary-p2-q3-a.webp","question":null,"note":null,"legend":{"1":"the total of all the values","2":"the answer, the mean"},"steps":[{"ask":"How many numbers are there, and what do you do with their total to get the mean?","title":"Add the numbers and divide by 7","lines":[{"tex":"\\text{Mean} &= \\frac{17 + 8 + 9 + 8 + 14 + 11 + 28}{7}"},{"tex":"&= \\frac{\\hl{1}{95}}{7}"},{"tex":"&\\approx \\hl{2}{13.6}"}]}],"final":"\\hl{2}{13.6}","svg":null,"graph":null}]}
```
### Skill pack `maths-skills/stat-averages.more.js`
```json
(window.MATHS_MORE = window.MATHS_MORE || {})["stat-averages"] = [{"source":"LC Ordinary 2016 · Paper 2 · Q5","part":"(b)","marks":5,"image":"exam-images/maths/2016/ordinary-p2-q5-b.webp","question":null,"note":"Changed from problem 1: the 16 values are given as a stem-and-leaf plot, so you total them stem by stem before dividing. Same idea: the mean is the total divided by the number of values.","legend":{"1":"the total of all the values","2":"the answer, the mean"},"steps":[{"ask":"The values are grouped by stem. How could you total each row before adding everything?","title":"Add up all 16 waiting times","lines":[{"text":"Add the values stem by stem."},{"tex":"\\text{Sum} &= (5+8) + (12+12+12+13) + (20+24+25+27) + (30+31+32+34+34) + 44"},{"tex":"&= 13 + 49 + 96 + 161 + 44"},{"tex":"&= \\hl{1}{363}"}]},{"ask":"What do you divide the total by to get the mean?","title":"Divide by the number of patients","lines":[{"tex":"\\text{Mean} &= \\frac{\\hl{1}{363}}{16}"},{"tex":"&= 22.6875"},{"tex":"&\\approx \\hl{2}{22.7}"}]}],"final":"\\hl{2}{22.7}\\text{ minutes}","svg":null,"graph":null},{"source":"LC Ordinary 2020 · Paper 2 · Q8","part":"(a)(ii)","marks":10,"image":"exam-images/maths/2020/ordinary-p2-q8-a.webp","question":null,"note":"Changed from problem 2: the values are a plain list of seven yearly totals in kilotonnes, not a stem-and-leaf plot. Same idea: the mean is the total divided by the number of values.","legend":{"1":"the total of all the values","2":"the answer, the mean"},"steps":[{"title":"Add the seven yearly totals and divide by 7","lines":[{"tex":"m &= \\frac{2779 + 3100 + 3175 + 3104 + 2825 + 2580 + 2547}{7}"},{"tex":"m &= \\frac{\\hl{1}{20110}}{7}"},{"tex":"m &\\approx 2872.857"},{"tex":"m &\\approx \\hl{2}{2872.9}"}],"ask":"There are seven yearly totals. What do you do with them, and what do you divide by to get the mean?"}],"final":"\\hl{2}{2872.9} \\text{ kilotonnes}","svg":null,"graph":null}];

```
### Learn whiteboard `B76.json` for `stat-averages`
```json
{"skill":"stat-averages","what":{"say":["You give it a list of numbers, or a **frequency table**. It gives back three ways to say what is typical: the mean, the median and the mode.","The key idea: the mean shares the total out equally, the median is the middle value once the data is in order, and the mode is the value that turns up most."],"in":"data or frequency table","out":"mean, median, mode"},"how":{"higher":"Higher level uses it inside Paper 2 statistics questions, and three parts test it as the main skill: you are given a mean, median or mode and must find a missing value.","ordinary":"Ordinary level tests it almost every year on Paper 2, usually as a short part of 5 to 10 marks: a mean from a frequency table, a median with a reason, or a missing value from a given mean."},"example":{"question":"The table shows the number of books 20 students read last month.\nBooks read, $x$: 1, 2, 3, 4, 5\nNumber of students, $f$: 2, 3, 6, 4, 5\nFind the mean, the median and the mode.","level":"ordinary","marks":10,"workedSolution":{"steps":[{"title":"Count the students","say":"The frequencies tell you how many values there are. Add them to find $n$.","lines":[{"tex":"n &= 2 + 3 + 6 + 4 + 5","sym":"2+3+6+4+5","new":true},{"tex":"&= 20","sym":"20"}]},{"title":"Find the mean","say":"Multiply each value by its frequency and add. Then divide by $n$ to get the $\\hl{1}{\\text{mean}}$.","lines":[{"tex":"\\sum fx &= 1(2) + 2(3) + 3(6) + 4(4) + 5(5)","sym":"1*2+2*3+3*6+4*4+5*5","new":true},{"tex":"&= 2 + 6 + 18 + 16 + 25","sym":"2+6+18+16+25"},{"tex":"&= 67","sym":"67"},{"tex":"\\hl{1}{\\text{mean}} &= \\frac{67}{20}","sym":"67/20","new":true},{"tex":"&= 3.35","sym":"335/100"}]},{"title":"Find the median","say":"There are $20$ values, so the $\\hl{2}{\\text{median}}$ is halfway between the 10th and the 11th. Add the frequencies as you go to find where they sit.","lines":[{"text":"Running total: $2, 5, 11, 15, 20$. The 10th and 11th values are both in the group for $x = 3$."},{"tex":"\\hl{2}{\\text{median}} &= \\frac{3 + 3}{2}","sym":"(3+3)/2","new":true},{"tex":"&= 3","sym":"3"}]},{"title":"Find the mode","say":"The $\\hl{3}{\\text{mode}}$ is the value with the biggest frequency.","lines":[{"text":"The biggest frequency is $6$, at $x = 3$."},{"tex":"\\hl{3}{\\text{mode}} &= 3","sym":"3","new":true}]}],"finalAnswer":"\\hl{1}{\\text{mean}} = 3.35, \\quad \\hl{2}{\\text{median}} = 3, \\quad \\hl{3}{\\text{mode}} = 3"},"finalSym":"(Rational(67,20), 3, 3)","answerSym":"(Rational(1*2+2*3+3*6+4*4+5*5,2+3+6+4+5), Rational(3+3,2), 3)"},"graph":null,"diagram":null,"tips":{"higher":[{"tip":"A part with several values to find is marked value by value. Find as many as you can, because each correct one earns marks on its own.","sources":[{"part":"maths-pp-2024-higher-p2-q1#(a)(i), (ii), (iii)","quote":"Work of merit in finding one value"}]},{"tip":"A correct final value earns full marks even with no working, but only if it is right. Show working in case it is not.","sources":[{"part":"maths-pp-2024-higher-p2-q1#(a)(i), (ii), (iii)","quote":"Full credit for correct answers without work"},{"part":"maths-pp-2025-higher-p2-q4#(a)(i), (ii)","quote":"Accept correct answer without work in (i)"}]}],"ordinary":[{"tip":"Write out the mean formula with your numbers in it. Writing it fully substituted earns high partial credit even if the arithmetic goes wrong.","sources":[{"part":"maths-pp-2023-ordinary-p2-q4#(b)","quote":"Correct formula fully substituted"}]},{"tip":"When asked for the median, say what it means. The explanation is a mark of its own: half the values are above it and half below.","sources":[{"part":"maths-pp-2024-ordinary-p2-q1#(a)(i), (ii)","quote":"Explanation: Half the students scored"}]},{"tip":"Round as the question asks and say so. A wrong or missing rounding costs a mark.","sources":[{"part":"maths-pp-2023-ordinary-p2-q4#(b)","quote":"Incorrect rounding"}]},{"tip":"For a short part like finding the range, a correct answer with no working still gets full marks.","sources":[{"part":"maths-pp-2024-ordinary-p2-q1#(a)(i), (ii)","quote":"Accept correct answer without work"}]}]}}
```

### The ids it may use
- Skill ids this lesson may name: `stat-grouped-mean`, `stat-averages`.
- Exam parts the bank tags to these skills (37; `id#part (primary skill)`; choose one on-spec, different from the worked example):
  maths-pp-2015-ordinary-p2-q9#(b)(i) (stat-grouped-mean); maths-pp-2015-ordinary-p2-q9#(b)(iii) (stat-averages); maths-pp-2016-ordinary-p2-q5#(a) (stat-averages); maths-pp-2016-ordinary-p2-q5#(b) (stat-averages); maths-pp-2017-ordinary-p2-q9#(b)(ii) (stat-averages); maths-pp-2018-ordinary-p2-q7#(c) (stat-averages); maths-pp-2018-ordinary-p2-q7#(d)(i) (stat-averages); maths-pp-2018-ordinary-p2-q7#(d)(ii) (stat-averages); maths-pp-2018-ordinary-p2-q7#(e) (stat-sd); maths-pp-2019-higher-p1-q6#(a)(ii) (stat-averages); maths-pp-2019-ordinary-p2-q7#(b) (stat-averages); maths-pp-2019-ordinary-p2-q7#(c)(i) (stat-averages); maths-pp-2020-higher-p2-q8#(e) (stat-quartiles-iqr); maths-pp-2020-ordinary-p2-q8#(a)(ii) (stat-averages); maths-pp-2020-ordinary-p2-q8#(a)(iii) (stat-averages); maths-pp-2021-ordinary-p2-q7#(a)(iii) (stat-averages); maths-pp-2021-ordinary-p2-q7#(a)(iv) (stat-grouped-mean); maths-pp-2022-higher-p2-q8#(c) (stat-averages); maths-pp-2022-ordinary-p2-q3#(a)(i) (stat-averages); maths-pp-2022-ordinary-p2-q3#(a)(ii) (stat-averages); maths-pp-2022-ordinary-p2-q3#(a)(iii) (stat-averages); maths-pp-2023-higher-p2-q5#(a)(i), (ii), (iii) (stat-correlation-calc); maths-pp-2023-ordinary-p2-q4#(b) (stat-averages); maths-pp-2023-ordinary-p2-q9#(a)(ii) (stat-averages); maths-pp-2024-higher-p2-q1#(a)(i), (ii), (iii) (stat-averages); maths-pp-2024-ordinary-p2-q1#(a)(i), (ii) (stat-averages); maths-pp-2024-ordinary-p2-q1#(a)(iii) (stat-averages); maths-pp-2024-ordinary-p2-q1#(b) (stat-averages); maths-pp-2024-ordinary-p2-q7#(a)(ii) (stat-sd); maths-pp-2025-higher-p2-q4#(a)(i), (ii) (stat-quartiles-iqr); maths-pp-2025-higher-p2-q4#(c) (stat-grouped-mean); maths-pp-2025-ordinary-p2-q1#(a)(ii) (stat-sd); maths-pp-2025-ordinary-p2-q6#(b) (stat-averages); maths-pp-2026-higher-p2-q1#(a) (stat-quartiles-iqr); maths-pp-2026-ordinary-p2-q5#(a)(i) (stat-averages); maths-pp-2026-ordinary-p2-q5#(a)(ii), (iii) (stat-averages); maths-pp-2026-ordinary-p2-q9#(a)(i) (stat-sd)
- Visual ids: use a new prefix `<topic>-V<n>`; check `lessons/*-visuals.js` for clashes.

### Your output
Write `drafts/lessons/maths/maths-statistics-2-outline.md` once, to the outline format above, under 40 KB. Report teaching minutes against testing minutes, and say they are guesses.
