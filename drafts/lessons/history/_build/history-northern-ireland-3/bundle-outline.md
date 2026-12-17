# Bundle: outline stage for `history-northern-ireland-3`

Everything this stage needs is below, in a fixed order: 1 rules, 2 chapter evidence, 3 template lesson, 4 this lesson. Read nothing else.

# PART 1: RULES (LESSONS.md, cut by heading)

## 2. (part)
**The outline's parts** (as in osmosis's `02-outline.md`):
1. The decisions carried over, and what changed from the last version, with the reason for each change.
2. An honest time table, with teaching and testing minutes (§6).
3. The visuals list.
4. The numbered steps, each with its minutes, purpose and check. Each marked round and the exam has a `Teaches:`
   line (§23).
5. **The 15-minute and 5-minute versions**, each with its teaching and testing minutes. Each must work on its own,
   and the 5-minute one must still be genuinely valuable: one idea taught with its visual, and one question that
   checks transfer, not copying. They are not built. The short option a student sees is now the refresher (§23), not
   a chosen length (user, 2026-12-16), so these versions feed nothing planned for now (§18).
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
| `round-1` | First marked round | questions on Sonnet (§10), with `teaches` (§23) |
| `half` | Halfway | `milestone: "half"`, label "Start the second half", ends part 1 |
| `B0`…, `C1`… | Teach B, Teach C: the same pattern; misconceptions confronted by name (art. 16, 18) | |
| `round-2` | Second marked round | questions on Sonnet, with `teaches` (§23) |
| `before` | Habits for the paper | `redo: true`: missed taps come back just before this |
| `exam` | A real past exam question (§12) | questions on Sonnet, with `teaches` (§23). No notes or hints. |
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
  the outline says so. The short option is the refresher (§23); the outline's 15- and 5-minute versions aren't
  built (§14).
- Osmosis is about 30 minutes in the registry, DNA and RNA 25, the genetic code 30 (guesses, by the rates above). Target length per subject is open (§18).
- A lesson's `minutes` in the registry are the full lesson's, never the refresher's (user, 2026-12-16).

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

**No essays or long answers in lessons** (user, 2026-12-17: "lessons are supposed to be short and sweet"). A student
never writes an essay, a composition or a 30-mark answer in a lesson. A lesson may teach the content those questions
need, and may show a model essay or long answer (Bear's, annotated with where each mark comes from), but the student
only reads it. What they write stays within one answer box (§11).
- **Essay subjects** (History, Geography Part B/C, Business long questions, English, language compositions): end on
  a short real part on the lesson's topics where the bank has one (History's documents comprehension, Geography's
  short questions, Business Section 1). If it has none, end on a short question written to the scheme's style, and
  the outline says so (§6). Never split a long question into pieces to make it fit.
- Writing whole essays against the clock belongs outside lessons (the chapter tests, §19, or a separate essay tool),
  not decided yet.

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

## 23. The refresher

Decided by the user, 2026-12-16. It replaces the "I'm short on time" button and its `optional` steps, which are
removed (§8, §14).

**The choice.**
- Before a lesson starts, Bear asks on his own screen whether the student wants the full lesson or a refresher. It
  is a message in the chat, before the lesson's full-screen stage, not part of the `intro` step.
- The choice appears only for a lesson whose `questions` steps all have `teaches`. Never for a chapter test.

**What a refresher plays.**
- The lesson's marked rounds and its exam, in lesson order, starting with the first round.
- Bear marks each round. For every question not fully right, the player then plays the teaching steps linked to
  that question, then moves on to the next round.
- After the exam, if it isn't full marks, the player plays the linked steps of the exam questions.
- A linked step the refresher already taught comes back once more (user, 2026-12-17): Bear opens it with "That one
  slipped again, so here it is once more." A step still to come isn't added twice. Played in lesson order.
- Not played: unscored steps, the hook, the checks, the halfway milestone, the habits step (`before`) and the close.

**How the player knows what was missed.**
- In a refresher, the player adds a line to the marking note telling Bear to start his reply with `[missed: 1, 3]`
  (the boxes not fully right, counted from 1, never the paper's part labels) or `[missed: none]`. The player strips the tag before the student
  sees the reply.
- Authors never write that line or the tag in a note: the player adds it (`REFRESH_ASK` in `bear-chat.js`, about 90
  characters). It counts against §11's 1,200 characters, and the player leaves it out when it won't fit. So a box
  of two or more questions leaves that much room in its note; `tests/lessons.test.cjs` checks it.
- The player trusts Bear's own marking lines over the tag, which he sometimes miscounts. In order: for a one-question
  box, its score; his "1. Right / 2. Wrong" lines, in his reply or in the marking of a follow-up question box he
  sends; labelled exam lines, "(iv) 0/9", one per box in order; then the tag, unless it names a box past the last
  (he counted (iv) as 4). If it can read none of these, it re-teaches all the round's linked steps.

**Writing `teaches`** (every lesson from now on).
- Every `questions` step (each marked round and the exam) has `task.teaches`: one list of step ids per question, in
  question order (§8).
- Each list names the teaching steps whose text teaches what that question's model answer needs, in lesson order.
  Usually 1-3, at most 4.
- Any step may be named except `intro`, `check-N`, `A0`, `half`, `before`, `close`, other `questions` steps
  (`round-N`, `exam`) and unscored steps, which a refresher never plays.
- Together, the rounds and the exam give every important teaching step a question that leads back to it. A part of
  the lesson that no round tests is reached only through the exam's links, so the exam's lists must name it.
- The outline gives each round and the exam a `- Teaches:` line ("1: A1, A2; 2: B3"), so the build copies it.
- Re-check `teaches` whenever a question, a model answer or a step id changes.
- `scripts/check_lesson_extra.cjs` fails a lesson whose `teaches` is missing, the wrong length, empty for a
  question, longer than 4, out of lesson order, or names a step that doesn't exist or can't be named, or whose note
  leaves no room for the player's line. It warns about teaching steps no
  question links to: whether each matters is a judgement.

**Tracking and minutes.**
- Refresher runs are tracked as refresh runs. They are kept out of the step stats and out of the full lesson's
  minutes, and get minutes of their own.
- A lesson's `minutes` in the registry are the full lesson's (§6).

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
Under "## The steps", "### Part 1: <name>" and "### Part 2: <name>" headings may be used (the `half` step ends Part 1). Each step is ONE header line, then its detail:
  **`<id>` <Title>** (<N> min, <kind>, <task type>, [unscored|redo: true|milestone: "half"], [`<prefix>-V<n>` f<frame>])
  - <id>: intro, check-1.., A0 A1.. (a letter per teaching block, B4b for an inserted step), round-1.., half, before, exam, close (LESSONS.md §5). Unique.
  - <kind>: teaching, check, practice, exam or feedback (§6). Teaching must be at least half the minutes. <N> follows §6's rates: 0.5 for a next or choice step, 1 for a type step, 2 for a box of questions; a real exam part is 0.5 a mark (say "at 0.5 a mark").
  - <task type>: one of next, choice, type, questions (written as the word "typed" for type).
  Then, as bullets under the header:
  - Tap 1: "<text>" ... one bullet per tap (at most 6 taps, at most 60 words a tap; aim for 40). The steps' taps are the Bear's fixed text; write them in full or leave them out and say "taps at build".
  - Prompt: "<the question, to LESSONS.md §7 Ask directly>"        (type, choice and questions steps)
  - Model: <the model answer, written first>
  - Reply: "<text>"  one bullet per wrong choice option (at most 60 words); a choice has exactly 3 options
  - Note: "<what Bear is told: aim, model answer, traps>"  (at most about 1040 characters, since the player cuts the note as sent at 1200; a box of two or more questions about 90 fewer, for the refresher's line, LESSONS.md §23)
  - Source: <notes block, scheme line, or paper part>
  - Teaches: 1: A1, A2; 2: B3   (round-N and exam only: per question, in order, the teaching steps whose text teaches what its model answer needs; usually 1-3, at most 4; in lesson order; never intro, check-N, A0, half, before, close, round-N, exam or an unscored step; together the rounds and the exam lead back to every important teaching step, LESSONS.md §23)
  Check steps (check-1..) may be bullets instead: "- **`check-1`** (<what it checks>)": the checker counts them as 0.5 minute choice steps, unscored.
  A part from a real paper is written "2025 OL Q6(b), 10 marks"; no question may be worth more than 12 marks. The `exam` step names the scheme image path, `exam-images/...`, which must exist.

# PART 2: CHAPTER EVIDENCE (`drafts/lessons/history/hist-ire5-evidence.md`)

# Chapter evidence: history/hist-ire5

Read from the exam images by Haiku (each image once). Summary table made by script from the bank; later stages read this file, not the images.

## Summary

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

## Parts

## Q history-pp-2022-higher-q1  (LC History Higher 2022 — Section 1 — Q1)
- question images: exam-images/history/2022/higher-q1-1.webp, exam-images/history/2022/higher-q1-2.webp
- scheme images: exam-images/history/2022/higher-q1-ms-1.webp, exam-images/history/2022/higher-q1-ms-2.webp, exam-images/history/2022/higher-q1-ms-3.webp, exam-images/history/2022/higher-q1-ms-4.webp, exam-images/history/2022/higher-q1-ms-5.webp, exam-images/history/2022/higher-q1-ms-6.webp

### history-pp-2022-higher-q1#1(a)
- marks: 5
- levels: HL (2022 Section 1 Q1)
- tags: hist-ire5-s1, hist-ire5-s10, hist-ire5-s2, hist-ire5-s3, hist-ire5-s4, hist-ire5-s5, hist-ire5-s6, hist-ire5-s7, hist-ire5-s8, hist-ire5-s9
- question: In document A, why was the public meeting held? (Document A: Edward Daly's autobiographical extract on reaction in Derry to rumours that the second NI university would not be located in the city.)
- scale: 5M (one answer; the scheme does not state a point count for this part)
- scheme: Answer: in reaction to the Lockwood recommendation that a second NI university would not be located in Derry.
- model answer: In reaction to the Lockwood recommendation that a second NI university would not be located in Derry.
- lost marks: none stated

### history-pp-2022-higher-q1#1(b)
- marks: 5
- levels: HL (2022 Section 1 Q1)
- tags: hist-ire5-s1, hist-ire5-s10, hist-ire5-s2, hist-ire5-s3, hist-ire5-s4, hist-ire5-s5, hist-ire5-s6, hist-ire5-s7, hist-ire5-s8, hist-ire5-s9
- question: In document A, what form of protest was decided upon by the University for Derry Committee? 
- scale: 5M (one answer; the scheme does not state a point count for this part)
- scheme: Answer: a motorcade to the parliament buildings in Belfast/Stormont.
- model answer: A motorcade to parliament buildings in Belfast/Stormont.
- lost marks: none stated

### history-pp-2022-higher-q1#1(c)
- marks: 5
- levels: HL (2022 Section 1 Q1)
- tags: hist-ire5-s1, hist-ire5-s10, hist-ire5-s2, hist-ire5-s3, hist-ire5-s4, hist-ire5-s5, hist-ire5-s6, hist-ire5-s7, hist-ire5-s8, hist-ire5-s9
- question: In document B, why was rage felt against the "Faceless Men"? (Document B: Inez McCormack's recollection of her student days in Derry.)
- scale: 5M (one answer; the scheme does not state a point count for this part)
- scheme: Answer: they were seen as traitors to Derry, i.e. they supported Coleraine rather than their own city.
- model answer: They were seen as traitors to Derry / they supported Coleraine rather than their own city.
- lost marks: none stated

### history-pp-2022-higher-q1#1(d)
- marks: 5
- levels: HL (2022 Section 1 Q1)
- tags: hist-ire5-s1, hist-ire5-s10, hist-ire5-s2, hist-ire5-s3, hist-ire5-s4, hist-ire5-s5, hist-ire5-s6, hist-ire5-s7, hist-ire5-s8, hist-ire5-s9
- question: What lesson did the people of Derry learn, according to document B?
- scale: 5M (one answer; the scheme does not state a point count for this part)
- scheme: Answer: a lesson in organisation / how to protest against injustice.
- model answer: A lesson in organisation / how to protest against injustice.
- lost marks: none stated

### history-pp-2022-higher-q1#2(a)
- marks: 10
- levels: HL (2022 Section 1 Q1)
- tags: hist-ire5-s1, hist-ire5-s10, hist-ire5-s2, hist-ire5-s3, hist-ire5-s4, hist-ire5-s5, hist-ire5-s6, hist-ire5-s7, hist-ire5-s8, hist-ire5-s9
- question: Do both documents agree on what was recommended by the Lockwood Committee and on the government's response to its recommendations? Refer to both documents in your answer.
- scale: Each document marked on a sliding scale out of 5: Excellent = 5, Very good = 4, Good = 3, Fair = 2, Weak = 0-1. Answer referring to one document only = 5M max. Total 10M.
- scheme: Yes. Both documents agree that the Lockwood committee rejected Derry as the site and that the NI government accepted the recommendation. Accept answers arguing both documents disagree with the Lockwood Report. Supporting points: doc A (recommendation implied; "intense feeling of disbelief"; Derry protest against it; "outrage" at prominent Unionists not backing Derry; Stormont sited the university at Coleraine after O'Neill rejected the protest). Doc B (report "recommended the siting ... at Coleraine" and Derry was "bypassed"; "direct action of a modest sort"; demands for Derry "failed", implying government accepted the recommendation).
- model answer: Yes. Both agree Lockwood rejected Derry as the site of the new NI university and that the NI government accepted this (doc A: Stormont sited the second university at Coleraine; doc B: the report recommended Coleraine, bypassing Derry, and the demand for Derry "failed"). Either answer is accepted if it argues the documents disagree with the Lockwood Report, using supporting points from both documents.
- lost marks: Answer referring to one document only = 5M max.

### history-pp-2022-higher-q1#2(b)
- marks: 10
- levels: HL (2022 Section 1 Q1)
- tags: hist-ire5-s1, hist-ire5-s10, hist-ire5-s2, hist-ire5-s3, hist-ire5-s4, hist-ire5-s5, hist-ire5-s6, hist-ire5-s7, hist-ire5-s8, hist-ire5-s9
- question: Do both documents suggest that Nationalists and Unionists alike opposed Lockwood's recommendations? Refer to both documents in your answer.
- scale: Each document marked on a sliding scale out of 5: Excellent = 5, Very good = 4, Good = 3, Fair = 2, Weak = 0-1. Answer referring to one document only = 5M max. Total 10M.
- scheme: Both documents suggest Nationalists and Unionists were united in opposition to the Lockwood Report, but both also state that some Unionists undermined the protests by secretly supporting Coleraine. Supporting points: doc A (both sides of the Derry community attended, "all were at one"; "most of the cars" in the motorcade; division among Unionists, "outrage" at prominent Unionist figures). Doc B ("united the city in outrage"; "Seven Faceless Men" called "modern-day Lundys" supporting Coleraine; Unionist MP Desmond Boal's "ferocious attack" on the Report).
- model answer: Yes, in part. Both show Nationalists and Unionists united against the Report (doc A: both sides at the packed meeting, most cars in the motorcade; doc B: the Report "united the city in outrage", Boal attacked it), but both also show some Unionists secretly backing Coleraine (doc A: prominent Unionist figures; doc B: the "Seven Faceless Men" as Lundys/traitors).
- lost marks: Answer referring to one document only = 5M max.

### history-pp-2022-higher-q1#3(a)
- marks: 10
- levels: HL (2022 Section 1 Q1)
- tags: hist-ire5-s1, hist-ire5-s10, hist-ire5-s2, hist-ire5-s3, hist-ire5-s4, hist-ire5-s5, hist-ire5-s6, hist-ire5-s7, hist-ire5-s8, hist-ire5-s9
- question: In what ways does document A illustrate the value of an autobiography as historical source material? Make detailed reference to the document in your answer.
- scale: Mark quality of answer on a sliding scale out of 10: Excellent = 9-10, Very good = 7-8, Good = 5-6, Fair = 3-4, Weak = 0-2. Total 10M.
- scheme: Positive or negative views may be offered. Positive points: primary source by an eyewitness; personal reaction to events (the "intense feeling of disbelief" showing the shock of being bypassed); ground-up view rather than top-down politician or outsider account; empathy (passionate speeches, first visit to Stormont); shows growing public awareness of Daly (first public meeting, first visit to Stormont); conveys emotion as well as fact (frustration at O'Neill, "impressive" Stormont and protestors); places events in context ("things would never be the same again"). Possible drawbacks: limited to one person's perspective; Daly's views may be biased as a Catholic priest (later bishop), e.g. calling O'Neill "allegedly liberal"; his later status as bishop may have constrained tone; he does not address sectarianism in this extract.
- model answer: Points of value: a primary eyewitness account giving a ground-up view and personal reaction (e.g. "intense feeling of disbelief", the sense of Derry being bypassed); empathy with the passionate meeting and the first visit to Stormont; shows Daly's growing public involvement; places the controversy in context ("things would never be the same again"). Credit a balanced view that also notes drawbacks (single perspective, possible bias, moderated tone, no mention of sectarianism). No single model answer is given beyond these points.
- lost marks: none stated

### history-pp-2022-higher-q1#3(b)
- marks: 10
- levels: HL (2022 Section 1 Q1)
- tags: hist-ire5-s1, hist-ire5-s10, hist-ire5-s2, hist-ire5-s3, hist-ire5-s4, hist-ire5-s5, hist-ire5-s6, hist-ire5-s7, hist-ire5-s8, hist-ire5-s9
- question: Would you consider that document B is an objective source? Give reasons for your answer, referring to the document.
- scale: Mark quality of answer on a sliding scale out of 10: Excellent = 9-10, Very good = 7-8, Good = 5-6, Fair = 3-4, Weak = 0-2. Total 10M.
- scheme: Candidates may argue for and/or against; evaluate the quality of the points made in support of the opinion. Points may include: defining objectivity (fair account, all sides, freedom from bias); against objectivity: McCormack writes as a trade unionist and human rights activist; strong opinions and emotive terms ("blatantly political decision", "modern-day Lundys", "sectarian purposes", "peaceful and determined", "humiliate"). For objectivity: she gives a range of views (the "outrage" of Derry citizens, the "Seven Faceless Men", Desmond Boal as a "maverick Unionist"); her Protestant background and opposition to Lockwood, rather than following the hardline Unionist view, may show objectivity.
- model answer: Either view is accepted if argued from the document. Against: her activist background, emotive wording and strong opinions. For: she presents a range of views, including Unionist critics of the Report, and her Protestant background and opposition to the hardline Unionist line. Marks depend on the quality of the points, not the conclusion.
- lost marks: none stated

### history-pp-2022-higher-q1#4
- marks: 40
- levels: HL (2022 Section 1 Q1)
- tags: hist-ire5-s1, hist-ire5-s10, hist-ire5-s2, hist-ire5-s3, hist-ire5-s4, hist-ire5-s5, hist-ire5-s6, hist-ire5-s7, hist-ire5-s8, hist-ire5-s9
- question: How did the Coleraine controversy and other issues contribute to tension in Derry in the mid-to-late 1960s? (Note two parts.)
- scale: Total 40 = Cumulative Mark (CM), max 24, plus Overall Evaluation (OE), max 16. CM is per paragraph: Excellent = 11-12, Very good = 8-10, Good = 6-7, Fair = 3-5, Poor = 0-2. OE grading: Excellent = 14-16, Very good = 11-13, Good = 6-10, Fair = 4-5, Weak = 2-3, Very weak = 0-1.
- scheme: Marking by paragraph. The examiner divides the answer into paragraphs or paragraph equivalents (introduction; episode or stage in a sequence; aspect of a topic with factual references; point in an argument with references; explanation of a concept with references; group of related facts; good concluding summation). CM awards accuracy and relevance of historical content. OE awards how well the candidate deals with the set question. CM and OE remain 60/40 throughout the paper.
- model answer: none in the scheme images (marking guidance only, no content model answer given)
- lost marks: Summation which is mere repetition = max 4 marks. For OE, the examiner should not expect answers of more than 40% in quantity compared to the longer topic questions in Sections 2 and 3.

# PART 3: TEMPLATE

Template lesson: `maths-statistics-1` (another subject's: this subject has no built lesson yet, so copy the shape, not the content).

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

# PART 4: THIS LESSON, `history-northern-ireland-3`

### Where it sits
Subject history, chapter hist-ire5, Northern Ireland lesson 3 of 14 (`drafts/lessons/history/series.json`).

### Series entry
```json
{"n":3,"title":"The Coleraine University controversy, 1963-1968","skills":["hist-ire5-s3"],"subsections":["hist-ire5-s3"],"sections":["hist-ire5-s3#0","hist-ire5-s3#1","hist-ire5-s3#2","hist-ire5-s3#3","hist-ire5-s3#4","hist-ire5-s3#5","hist-ire5-s3#6","hist-ire5-s3#7","hist-ire5-s3#8"],"ending":["history-pp-2022-higher-q1#1(a)","history-pp-2022-higher-q1#1(b)","history-pp-2022-higher-q1#1(c)","history-pp-2022-higher-q1#1(d)"],"why":"Needs O'Neill's modernisation and the west-of-the-Bann grievances (lesson 2); it feeds the Derry protests of lesson 4."}
```

### Earlier lessons of this chapter (do not re-teach)
1. Brookeborough's Northern Ireland, 1949-1963
2. O'Neill's modernisation and the roots of civil rights, 1963-1967

## Notes and skill material for this lesson's topics

### Notes `content/history/hist-ire5-s3.json`
```json
{"loId":"hist-ire5-s3","chapterId":"hist-ire5","subsection":"3. Case study: the Coleraine University controversy","syllabusRef":"I5 S-CS","notes":[{"h":"Background: Northern Ireland, Derry and higher education","b":"To see why the choice of a university site caused a row, you first need to know how Northern Ireland was governed and what Derry's position in it was. Derry had a college but not a university, and its nationalist majority saw the choice of site as a test of fair treatment.","points":["Northern Ireland was governed by a Unionist (mainly Protestant) government at Stormont, the seat of its parliament. Catholics and nationalists (who wanted a united Ireland) were a large minority, and Derry (Londonderry) had a Catholic nationalist majority.","Derry's local council, Londonderry Corporation, was controlled by unionists despite that majority, because ward boundaries were redrawn in 1936 in their favour. This meant the city's own representatives could not influence decisions about it.","Derry, the second largest city in Northern Ireland, suffered high unemployment and more emigration than the Belfast area. Its traditional industry of shirt-making employed mainly women, so male unemployment was especially high.","Magee College in Derry was founded in 1865 by the Presbyterian Church and taught degrees of Trinity College Dublin, so it was a college rather than a university. Before 1968 the only university in Northern Ireland was Queen's University Belfast.","The Robbins Report of 1963 recommended a large expansion of higher education across the United Kingdom. Robbins and the Lockwood Committee (appointed the same year) belong to the same wave of expansion, which made a second Northern Ireland university a live question.","Terence O'Neill became Prime Minister in 1963. His government's modernisation programme included expanding higher education, building new towns and economic planning, so the new university was part of a wider plan.","Derry nationalists argued that their city, with its existing college and decades of neglect, deserved the university, and many Derry unionists agreed. The site was therefore a test of whether Stormont treated the west of the province fairly.","Only one new university was planned, so choosing one town meant that no other town could host it. This is why the contest between towns was bound to leave a loser."],"tip":"Examiners expect you to place any document or event in context: Lockwood, 1965, Derry. Be ready to say why Derry expected the university (second city, existing college, high unemployment, long neglect)."},{"h":"The Lockwood Committee and the University for Derry campaign, 1963-1965","b":"The Lockwood Committee was set up to advise on the site, and in response a campaign in Derry, backed across the community, pressed for the city to be chosen.","points":["The Lockwood Committee, chaired by Sir John Lockwood, was appointed in 1963 to advise on higher education in Northern Ireland, including the second university and where to place it.","The committee took evidence from the Derry campaign and from other towns, such as Coleraine, that were competing for the university.","The University for Derry Committee was formed to campaign for the city. John Hume, then a young teacher, was its chair, and it ran in 1964-65.","The campaign drew support from across the community: nationalists, some unionists and business people in Derry. This cross-community base made it harder for the government to dismiss it as purely nationalist.","The campaign argued that Derry had the population, the existing Magee College buildings and the need for jobs, and that the west deserved fair treatment.","Campaigners used meetings, pamphlets and slogans to put the case that Derry had been overlooked. This is propaganda in the sense of material used to shape opinion, not necessarily to deceive."],"tip":"For a comparison of two documents on cross-community opposition, remember that nationalists and some unionists and business people backed the campaign. Say who supported it, not just that it existed."},{"h":"The Lockwood report and the Stormont decision, February 1965","b":"The Lockwood report chose Coleraine over Derry, Derry protested, and the government accepted the choice. Each step fed the belief in Derry that the decision was unfair.","points":["The Lockwood report of February 1965 recommended Coleraine, in County Londonderry, rather than Derry. Coleraine is about 30 miles from Derry and much smaller. Do not confuse County Londonderry with the city.","Derry supporters answered with a motorcade (a convoy of vehicles) to Stormont in February 1965 to protest against the report.","Derry supporters alleged that 'faceless men', unseen people rather than an open process, had really decided the matter. No proof was offered, so this was an allegation and not an established fact.","The government accepted the report and won the Stormont debate and vote by its majority. Nationalist members and some Derry unionists opposed the decision.","The government's case for Coleraine was that it offered a central site, good access and room for expansion, as a planned new university town. It said Derry's case had been fully considered.","The campaign continued after the vote, and the grievance lasted for years. In Derry the decision was widely seen as a sign that Stormont would not give the city equal treatment in public investment."],"tip":"For the Ordinary Level case for Coleraine, give the standard government reasons: central site, access, room for expansion. Always present 'faceless men' as an allegation by Derry supporters."},{"h":"Key personality: John Hume (part 1, the University for Derry campaign)","b":"Hume was the chair of the University for Derry campaign. The campaign made him a public figure, was an early step in his career and shaped the constitutional, cross-community approach that marked his later politics.","points":["Who he was: John Hume was born in Derry in 1937, was educated in Derry and at St Patrick's College, Maynooth, and worked as a teacher. About 1960 he helped found a credit union (a community savings and loan society) in Derry.","What he did: he chaired the University for Derry Committee in 1964-65, organised across the community, and led public meetings and the protest. He was a leader of the campaign, a participant and not an observer.","Shaped by events: the defeat taught him that protest needed organisation and cross-community support, and the campaign made him a public figure in Derry.","Contemporaries: supporters saw him as a moderate and effective campaigner who could organise across the community. Some unionists saw him as a nationalist agitator.","Historians: they see the campaign as the start of his career and of his constitutional, cross-community approach to politics.","Pointer only: his later roles include the Derry Citizens' Action Committee in 1968, Stormont MP for Foyle in 1969, founder of the SDLP in 1970 and MP for Foyle from 1983."],"tip":"On Hume as a part-1 personality, cover his role as chair, his cross-community base and what the campaign meant for his career. Do not narrate his later SDLP career."},{"h":"Outcome and timeline, 1963-1968","b":"Putting the dates in order matters because essays on this controversy are rewarded for facts in sequence. The result was that Coleraine got the university and Derry did not.","points":["1963: the Robbins Report, the Benson Report and the Matthew Report all appear (three separate reports), and the Lockwood Committee is appointed.","1963 to 1965: the Lockwood Committee investigates sites and takes evidence, while the University for Derry Committee campaigns for Derry.","February 1965: the Lockwood report recommends Coleraine, and Derry supporters travel to Stormont by motorcade to protest.","1965: the Stormont government accepts the report and wins the vote by its majority.","1965 to 1968: planning and building of the new university at Coleraine proceed while the Derry campaign continues.","1968: the New University of Ulster opens at Coleraine, so Derry is left without a new university.","Magee College remained in Derry. In 1984 the New University of Ulster merged with Ulster Polytechnic to form the University of Ulster, and Magee later became a campus of that university."],"tip":"Use the order Lockwood 1963, report February 1965, motorcade, Stormont vote, 1968 opening. Essays that only list the decision score poorly, so link each step to Derry's reaction."},{"h":"Propaganda, discrimination and the 'west of the Bann' grievance","b":"Both sides used the controversy to argue about fairness, and the decision became a symbol of regional and religious inequality. Two key concepts apply here: discrimination and propaganda.","points":["Discrimination means unequal treatment because of religion or background. Here it is the claim that the location decision favoured the unionist east over the nationalist west.","Derry campaigners used posters, pamphlets, public meetings and the motorcade to present their case, and their message was that Derry had been overlooked.","The government and its supporters presented Coleraine as a sound academic and economic choice, and rejected charges of sectarian motives. This too was propaganda: material shaping opinion.","The 'west of the Bann' grievance (the River Bann runs through the north of the province) held that new industry, investment and public bodies were placed east of it, leaving Derry and the west with fewer jobs.","Critics linked the decision to other public investment decisions, such as Craigavon, designated in 1965, so it seemed one of a pattern rather than a single choice.","The controversy therefore fed a wider belief that discrimination was built into government decisions, not only into local councils. Nationalists argued they had no fair share of public investment, a view the civil rights movement later made central."],"tip":"Define discrimination and propaganda as used in this case, and say that both sides used propaganda, not just the Derry campaign."},{"h":"Other west of the Bann grievances in the mid-1960s","b":"The university decision was one of several decisions of the mid-1960s that Derry nationalists saw as favouring the east, so examiners expect you to name at least two others.","points":["The Benson Report of 1963 (by Sir Henry Benson) recommended closing unprofitable railway lines. The Derry Road line from Portadown through Omagh to Derry closed in 1965.","The closure ended the line through Omagh to Portadown and weakened the city's links with the south-west and the Dublin direction, which nationalists argued reinforced Derry's isolation.","The Matthew Report of 1963 (by Sir Robert Matthew) was a regional plan for growth around Belfast and proposed a new city between Lurgan and Portadown.","Craigavon, the new city between Lurgan and Portadown in County Armagh, was designated in 1965. It was seen in Derry as drawing investment east. It is named after Lord Craigavon, the first Prime Minister.","Derry's economic decline, with high unemployment, emigration and few new industries, made each decision against the west feel worse.","Unionist control of Londonderry Corporation meant Derry's own representatives could not influence these decisions.","Housing in Derry was overcrowded, which added to the sense that the city's needs were ignored."],"tip":"Name at least two other grievances beyond the university, such as the rail closure, Craigavon, housing or local government."},{"h":"Significance for Derry, Hume and the civil rights movement","b":"The controversy mattered beyond one university because it gave Derry a concrete example of unfair treatment and gave Hume his first campaign.","points":["For Derry, the decision confirmed a sense of neglect and gave nationalists a clear example of the discrimination grievance, which fed the civil rights movement in Derry.","For Hume, chairing a broad campaign gave him experience of organising across the community and a public reputation.","For the civil rights movement, the controversy showed that public investment could be a political issue, and it added to housing and voting grievances.","Unionists regarded the decision as a rational choice of site and an example of the government's modernising programme.","Historians view the decision as one of several episodes that deepened nationalist distrust of Stormont in the mid-1960s."],"tip":"In essays on how Coleraine contributed to tension in Derry or to civil rights, state a clear thesis and link the decision to the wider west of the Bann pattern."},{"h":"Assessment: the Coleraine decision and discrimination","b":"Judging this controversy means weighing both sides' cases, strengths against limits, and contemporary views against later ones.","points":["Strength of the nationalist case: Derry was larger, had Magee College's existing buildings and had high unemployment, which gave a strong economic argument.","Strength of the government's case: Coleraine offered a central site and room to grow, and a formal committee, the Lockwood Committee, had made the recommendation.","Limit of the nationalist case: the 'faceless men' allegation came with no proof of a plot, so it could not show that the decision was made on sectarian grounds.","Limit of the government's case: Coleraine was a small town, and the wider pattern of investment in the east weakened the claim that spending was spread evenly.","Contemporary view: Derry nationalists saw discrimination, while unionists saw a planning decision.","Later view: historians tend to see the controversy as a symbol of wider inequality rather than proof of a single plot.","Both sides agreed that Derry deserved higher education, so the dispute was about the site and not the principle."],"tip":"Paired judgement points are rewarded: give the strength and limit of each side's case, contemporary against later views, and conclude that it was a symbol of inequality rather than proof of a plot."}],"keyTerms":[{"term":"Discrimination","definition":"Unequal treatment of people because of their religion or background; nationalists saw the siting of the new university away from Derry as an example."},{"term":"Propaganda","definition":"Materials and messages used to shape public opinion, which both the University for Derry campaign and the government used to argue their case."},{"term":"Lockwood Committee","definition":"The committee appointed in 1963 to examine possible sites for a new university in Northern Ireland and to recommend one."},{"term":"University for Derry","definition":"The cross-community campaign of 1964 to 1965 that pressed for the new university to be sited in Derry, chaired by John Hume."},{"term":"New University of Ulster","definition":"The university opened at Coleraine in 1968 as a result of the Lockwood recommendation."},{"term":"West of the Bann","definition":"The nationalist grievance that public investment and new industry were concentrated east of the River Bann, leaving the west and Derry with fewer jobs."},{"term":"Magee College","definition":"The Presbyterian college in Derry, founded in 1865, whose lack of university status was central to the case for a university in the city."},{"term":"Robbins Report","definition":"The 1963 report that recommended expanding higher education across the United Kingdom and prompted Northern Ireland's plan for a second university."},{"term":"Benson Report","definition":"The 1963 transport report that recommended railway closures, including the Derry Road line, closed in 1965."}],"factCards":[{"term":"Lockwood Committee: date and task","definition":"Appointed in 1963 to examine sites for a new university and to report to the government."},{"term":"Lockwood Report: site recommended","definition":"The Lockwood Committee reported in February 1965 and recommended Coleraine rather than Derry."},{"term":"University for Derry: chair","definition":"The University for Derry Committee was chaired by John Hume, who led cross-community support for the city."},{"term":"Motorcade to Stormont: date","definition":"Derry supporters travelled to Stormont by motorcade in February 1965 to protest against the Lockwood decision."},{"term":"Faceless men allegation","definition":"Derry supporters alleged that unseen people had shaped the Coleraine decision, a charge the government rejected."},{"term":"New University of Ulster: opened","definition":"The New University of Ulster opened at Coleraine in 1968."},{"term":"Magee College: status","definition":"Magee College in Derry was founded by the Presbyterian Church in 1865 and had no full university status at the time."},{"term":"Robbins Report: year","definition":"The Robbins Report of 1963 recommended the expansion of higher education across the United Kingdom."},{"term":"Craigavon: designated","definition":"Craigavon, a new city between Lurgan and Portadown, was designated in 1965 and was cited by critics of public investment decisions."},{"term":"John Hume: birth and training","definition":"John Hume was born in Derry in 1937 and trained as a teacher before entering public life."},{"term":"Coleraine: the chosen site","definition":"Coleraine, County Londonderry, was the site recommended by the Lockwood Committee and accepted by Stormont in 1965."},{"term":"West of the Bann: the grievance","definition":"The claim that new industry and public bodies were placed east of the River Bann, to the disadvantage of Derry and the west."},{"term":"Magee College: foundation","definition":"Magee College in Derry was founded by the Presbyterian Church in 1865 and taught Trinity College Dublin degrees."},{"term":"Derry Road railway: closure","definition":"The Derry Road line from Portadown to Derry was closed in 1965 following the Benson Report of 1963."}]}
```
### Point MCQs for these subsections (63; the `d` lists are the wrong answers students pick, the source of misconceptions)
```json
{"hist-ire5-s3.0.0":{"q":"Who governed Northern Ireland from Stormont, and which community held the majority in Derry?","a":"A Unionist government sat at Stormont, with Catholics and nationalists a large minority and a Catholic nationalist majority in Derry.","d":["A Unionist government sat at Stormont, with Catholics and nationalists a large minority and a Protestant unionist majority in Derry.","A coalition government sat at Stormont, with Catholics and nationalists a large minority and a Catholic nationalist majority in Derry.","A coalition government sat at Stormont, with Catholics and nationalists a large minority and a Protestant unionist majority in Derry."]},"hist-ire5-s3.0.1":{"q":"How did unionists control Londonderry Corporation despite Derry's nationalist majority, and when did the key change happen?","a":"Ward boundaries were redrawn in 1936 in unionists' favour, so the city's own representatives could not influence decisions about it.","d":["Ward boundaries were redrawn in 1946 in unionists' favour, so the city's own representatives could not influence decisions about it.","Commissioners were appointed in 1936 in unionists' favour, so the city's own representatives could not influence decisions about it.","Commissioners were appointed in 1946 in unionists' favour, so the city's own representatives could not influence decisions about it."]},"hist-ire5-s3.0.2":{"q":"What was Derry's rank and economic position, and who did its shirt-making industry mainly employ, with what result?","a":"Derry, the second largest city, suffered high unemployment and more emigration than the Belfast area; shirt-making employed mainly women, so male unemployment was especially high.","d":["Derry, the second largest city, suffered high unemployment and less emigration than the Belfast area; shirt-making employed mainly men, so female unemployment was especially high.","Derry, the third largest city, suffered high unemployment and more emigration than the Belfast area; shirt-making employed mainly men, so female unemployment was especially high.","Derry, the third largest city, suffered high unemployment and less emigration than the Belfast area; shirt-making employed mainly women, so male unemployment was especially high."]},"hist-ire5-s3.0.3":{"q":"When and by which Church was Magee College founded, which degrees did it teach, and what was Northern Ireland's only university before 1968?","a":"Founded in 1865 by the Presbyterian Church, it taught Trinity College Dublin degrees; before 1968 the only university was Queen's University Belfast.","d":["Founded in 1885 by the Church of Ireland, it taught University College Dublin degrees; before 1968 the only university was Trinity College Dublin.","Founded in 1845 by the Methodist Church, it taught London University degrees; before 1968 the only university was the Royal University of Ireland.","Founded in 1905 by Londonderry Corporation, it taught University of Wales degrees; before 1968 the only university was the University of Ulster."]},"hist-ire5-s3.0.4":{"q":"What did the Robbins Report of 1963 recommend, and how did the Lockwood Committee relate to it?","a":"A large expansion of higher education across the United Kingdom; the Lockwood Committee, appointed the same year, belonged to the same wave of expansion.","d":["A large expansion of higher education across the United Kingdom; the Lockwood Committee, appointed the same year, belonged to a separate programme of reform.","A large expansion of higher education in England only; the Lockwood Committee, appointed the same year, belonged to the same wave of expansion.","A large expansion of higher education in England only; the Lockwood Committee, appointed the same year, belonged to a separate programme of reform."]},"hist-ire5-s3.0.5":{"q":"When did Terence O'Neill become Prime Minister, and what did his modernisation programme include?","a":"In 1963; his modernisation programme included expanding higher education, building new towns and economic planning.","d":["In 1965; his modernisation programme included expanding higher education, building new towns and economic planning.","In 1963; his modernisation programme included introducing proportional representation, abolishing Stormont's upper house and nationalising the shipyards.","In 1965; his modernisation programme included introducing proportional representation, abolishing Stormont's upper house and nationalising the shipyards."]},"hist-ire5-s3.0.6":{"q":"What case did Derry nationalists make for the university, who else agreed, and what did the site test?","a":"They argued Derry, with its existing college and decades of neglect, deserved it; many Derry unionists agreed, so the site tested Stormont's fairness to the west of the province.","d":["They argued Derry, with its existing college and decades of neglect, deserved it; many Derry unionists opposed, so the site tested Stormont's fairness to the west of the province.","They argued Derry, with its existing college and decades of neglect, deserved it; many Derry unionists agreed, so the site tested Stormont's fairness to the east of the province.","They argued Derry, with its existing college and decades of neglect, deserved it; many Derry unionists opposed, so the site tested Stormont's fairness to the east of the province."]},"hist-ire5-s3.0.7":{"q":"How many new universities were planned, and why was the contest between towns bound to be contentious?","a":"Only one new university was planned, so no other town could host it and the contest was bound to leave a loser.","d":["Two new universities were planned, so two towns could host one each and the contest was bound to be over which pair of towns won.","Three new colleges were planned, so three towns could host one and the contest was bound to concern which college was largest.","A new university was planned for each county, so every county town could host one and the contest was bound to concern the size of grants."]},"hist-ire5-s3.0.b":{"q":"What higher education did Derry have before the dispute, and how did its nationalist majority view the choice of site?","a":"Derry had a college but not a university, and its nationalist majority saw the choice of site as a test of fair treatment.","d":["Derry had neither a college nor a university, and its nationalist majority saw the choice of site as a test of fair treatment.","Derry had a college but not a university, and its nationalist majority saw the choice of site as a matter of local pride.","Derry had neither a college nor a university, and its nationalist majority saw the choice of site as a matter of local pride."]},"hist-ire5-s3.1.0":{"q":"Who chaired the committee set up to advise on a second university in Northern Ireland, when was it appointed, and what was its remit?","a":"Sir John Lockwood chaired it; appointed in 1963 to advise on higher education in Northern Ireland, including the second university and where to place it.","d":["Lord Robbins chaired it; appointed in 1963 to advise on higher education in Northern Ireland, including the second university and where to place it.","Sir John Lockwood chaired it; appointed in 1966 to advise on higher education in Northern Ireland, including the second university and where to place it.","Lord Robbins chaired it; appointed in 1966 to advise on higher education in Northern Ireland, including the second university and where to place it."]},"hist-ire5-s3.1.1":{"q":"From whom did the Lockwood Committee take evidence on the site, and what was the position of the other towns?","a":"It took evidence from the Derry campaign and from other towns, such as Coleraine, that were competing for the university.","d":["It took evidence from the Derry campaign and from other towns, such as Coleraine, that were opposing any new university.","It took evidence from the Derry campaign but not from other towns, such as Coleraine, that were competing for the university.","It took evidence from the Derry campaign but not from other towns, such as Coleraine, that were opposing any new university."]},"hist-ire5-s3.1.2":{"q":"Who chaired the University for Derry Committee, what was his job then, and when did it run?","a":"John Hume, then a young teacher, chaired it, and it ran in 1964-65.","d":["John Hume, then a young solicitor, chaired it, and it ran in 1966-67.","Eddie McAteer, then a young teacher, chaired it, and it ran in 1966-67.","Eddie McAteer, then a young solicitor, chaired it, and it ran in 1964-65."]},"hist-ire5-s3.1.3":{"q":"Who supported the University for Derry campaign, and how did that affect the government's ability to dismiss it as purely nationalist?","a":"It drew nationalists, some unionists and business people in Derry, and this cross-community base made it harder for the government to dismiss it as purely nationalist.","d":["It drew mainly nationalists and clergy in Derry, and this narrow base made it easier for the government to dismiss it as purely nationalist.","It drew mainly nationalists and trade unionists in Derry, and this class-based support made it harder for the government to dismiss it as purely nationalist.","It drew mainly nationalists and farmers in Derry, and this narrow base made it easier for the government to dismiss it as purely nationalist."]},"hist-ire5-s3.1.4":{"q":"What three arguments did the Derry campaign make for the university, and what did it say the west deserved?","a":"Derry had the population, the existing Magee College buildings and the need for jobs, and the west deserved fair treatment.","d":["Derry had the population, the existing Queen's University buildings and the need for housing, and the west deserved fair treatment.","Derry had the transport links, the existing Magee College buildings and the need for housing, and the west deserved fair treatment.","Derry had the transport links, the existing Queen's University buildings and the need for jobs, and the west deserved fair treatment."]},"hist-ire5-s3.1.5":{"q":"What methods did the University for Derry campaigners use, and what does 'propaganda' mean here?","a":"They used meetings, pamphlets and slogans; this is propaganda in the sense of material used to shape opinion, not necessarily to deceive.","d":["They used meetings, pamphlets and slogans; this is propaganda in the sense of material used to deceive, not just to shape opinion.","They used marches, petitions and boycotts; this is propaganda in the sense of material used to shape opinion, not necessarily to deceive.","They used marches, petitions and boycotts; this is propaganda in the sense of material used to deceive, not just to shape opinion."]},"hist-ire5-s3.1.b":{"q":"Why was the Lockwood Committee set up, which campaign arose in response, and who backed it?","a":"To advise on the site; in response a campaign in Derry, backed across the community, pressed for the city to be chosen.","d":["To decide the site; in response a campaign in Coleraine, backed by local business people, pressed for the town to be chosen.","To advise on funding; in response a campaign in Belfast, backed mainly by nationalists, pressed for the city to be chosen.","To advise on funding; in response a campaign in Armagh, backed by local churches, pressed for the city to be chosen."]},"hist-ire5-s3.2.0":{"q":"When did the Lockwood report choose a site, which town and county did it name, and how far was it from Derry?","a":"February 1965: Coleraine, in County Londonderry, rather than Derry; about 30 miles from Derry and much smaller.","d":["February 1965: Coleraine, in County Antrim, rather than Derry; about 60 miles from Derry and much smaller.","June 1965: Coleraine, in County Londonderry, rather than Derry; about 60 miles from Derry and much smaller.","June 1965: Coleraine, in County Antrim, rather than Derry; about 30 miles from Derry and much smaller."]},"hist-ire5-s3.2.1":{"q":"How did Derry supporters protest against the Lockwood report in February 1965, and where did they go?","a":"A motorcade to Stormont in February 1965 to protest against the report.","d":["A motorcade to Westminster in February 1965 to protest against the report.","A mass petition to Stormont in February 1965 to protest against the report.","A mass petition to Westminster in February 1965 to protest against the report."]},"hist-ire5-s3.2.2":{"q":"What did Derry supporters allege about who really decided the university matter, and what was the status of that claim?","a":"That 'faceless men', unseen people rather than an open process, decided it; no proof was offered, so it was only an allegation.","d":["That 'faceless men', unseen people rather than an open process, decided it; documents later confirmed it, so it was an established fact.","That 'hired lobbyists', paid people rather than an open process, decided it; no proof was offered, so it was only an allegation.","That 'hired lobbyists', paid people rather than an open process, decided it; documents later confirmed it, so it was an established fact."]},"hist-ire5-s3.2.3":{"q":"What happened to the Lockwood report in the Stormont debate and vote, and who opposed the decision?","a":"The government accepted the report and won the vote by its majority; Nationalist members and some Derry unionists opposed it.","d":["The government accepted the report and won the vote by its majority; Nationalist members and some Belfast unionists opposed it.","The government accepted the report and won the vote with Labour backing; Nationalist members and some Derry unionists opposed it.","The government accepted the report and won the vote with Labour backing; Nationalist members and some Belfast unionists opposed it."]},"hist-ire5-s3.2.4":{"q":"What was the government's case for choosing Coleraine, and what did it say about Derry's case?","a":"A central site, good access and room for expansion as a planned new university town; Derry's case had been fully considered.","d":["A coastal site, good access and room for expansion as a planned new university town; Derry's case had come too late to be considered.","A central site, cheap land and room for expansion as an established market town; Derry's case had been fully considered.","A coastal site, cheap land and room for expansion as an established market town; Derry's case had come too late to be considered."]},"hist-ire5-s3.2.5":{"q":"What happened to the Derry campaign after the Stormont vote, and what did Derry take the decision to show?","a":"The campaign continued and the grievance lasted for years; Derry saw it as a sign Stormont would not treat the city equally in investment.","d":["The campaign faded within a year and the grievance was forgotten; Derry saw it as a fair judgement between the competing sites.","The campaign continued and the grievance lasted for years; Derry saw it as a sign Stormont would not draw fair electoral boundaries for the city.","The campaign faded within a year and the grievance was forgotten; Derry saw it as a sign Stormont would treat the city fairly in investment."]},"hist-ire5-s3.2.b":{"q":"What was the sequence of events around the Coleraine choice, and what effect did each step have on opinion in Derry?","a":"The Lockwood report chose Coleraine over Derry, Derry protested, the government accepted the choice, and each step fed the belief the decision was unfair.","d":["The Matthew report chose Derry over Coleraine, Coleraine protested, the government sent the choice back for review, and each step fed the belief the decision was unfair.","The Benson report chose Coleraine over Derry, Derry protested, the government sent the choice back for review, and each step fed the belief the decision was unfair.","The Matthew report chose Derry over Coleraine, Coleraine protested, the government accepted the choice, and each step fed the belief the decision was unfair."]},"hist-ire5-s3.3.0":{"q":"What are the key facts of John Hume's birth year, education, job and the community society he helped found about 1960?","a":"Born in Derry in 1937, educated at Maynooth, he worked as a teacher and about 1960 helped found a credit union.","d":["Born in Derry in 1932, educated at Maynooth, he worked as a journalist and about 1960 helped found a housing association.","Born in Derry in 1937, educated at Queen's, he worked as a civil servant and about 1960 helped found a trade co-operative.","Born in Derry in 1932, educated at Queen's, he worked as a solicitor and about 1960 helped found a building society."]},"hist-ire5-s3.3.1":{"q":"What role did John Hume play in the University for Derry campaign, when, and how did he work?","a":"He chaired the University for Derry Committee in 1964-65, organised across the community and was a leader of the protest.","d":["He served as secretary of the University for Derry Committee in 1964-65, organised within the Nationalist Party and was a leader of the protest.","He chaired the University for Derry Committee in 1966-67, organised through church networks and was a leader of the protest.","He served as vice-chair of the University for Derry Committee in 1966-67, organised through trade union branches and was a leader of the protest."]},"hist-ire5-s3.3.2":{"q":"What did the defeat of the University for Derry campaign teach Hume, and what did the campaign make him?","a":"The defeat taught him that protest needed organisation and cross-community support, and made him a public figure in Derry.","d":["The defeat taught him that protest needed publicity and cross-community support, and made him a trade union leader.","The defeat taught him that protest needed organisation and nationalist support, and made him a trade union leader.","The defeat taught him that protest needed publicity and nationalist support, and made him a public figure in Derry."]},"hist-ire5-s3.3.3":{"q":"How did Hume's supporters see him during the campaign, and how did some unionists see him?","a":"Supporters saw him as a moderate and effective campaigner; some unionists saw him as a nationalist agitator.","d":["Supporters saw him as a moderate and effective campaigner; some unionists saw him as a useful go-between.","Supporters saw him as a militant and uncompromising campaigner; some unionists saw him as a respected local leader.","Supporters saw him as a militant and uncompromising campaigner; some unionists saw him as a loyal critic of the government."]},"hist-ire5-s3.3.4":{"q":"How do historians see the University for Derry campaign in relation to Hume's career and his approach to politics?","a":"They see the campaign as the start of his career and of his constitutional, cross-community approach to politics.","d":["They see the campaign as the high point of his career and of his socialist, class-based approach to politics.","They see the campaign as the start of his career and of his republican, abstentionist approach to politics.","They see the campaign as a detour from his career and from his constitutional, cross-community approach to politics."]},"hist-ire5-s3.3.b":{"q":"What was Hume's position in the University for Derry campaign, and what did the campaign do for his career and politics?","a":"Hume chaired the University for Derry campaign, which made him a public figure, was an early step in his career and shaped his constitutional, cross-community approach.","d":["Hume was treasurer of the University for Derry campaign, which made him a public figure, was an early step in his career and shaped his constitutional, cross-community approach.","Hume chaired the University for Derry campaign, which made him a public figure, was an early step in his career and shaped his militant nationalist approach.","Hume was treasurer of the University for Derry campaign, which made him a public figure, was an early step in his career and shaped his militant nationalist approach."]},"hist-ire5-s3.4.1":{"q":"When did the Lockwood Committee gather evidence on sites, and which committee campaigned for Derry at the same time?","a":"1963 to 1965: the Lockwood Committee investigates sites and takes evidence, while the University for Derry Committee campaigns for Derry.","d":["1965 to 1968: the Lockwood Committee investigates sites and takes evidence, while the University for Derry Committee campaigns for Derry.","1963 to 1965: the Lockwood Committee investigates sites and takes evidence, while the Derry Citizens' Action Committee campaigns for Derry.","1965 to 1968: the Lockwood Committee investigates sites and takes evidence, while the Derry Citizens' Action Committee campaigns for Derry."]},"hist-ire5-s3.4.2":{"q":"When was the Lockwood report published, what did it recommend, and where did Derry supporters go to protest?","a":"February 1965: the Lockwood report recommends Coleraine, and Derry supporters travel to Stormont by motorcade to protest.","d":["February 1963: the Lockwood report recommends Coleraine, and Derry supporters travel to Westminster by motorcade to protest.","February 1965: the Lockwood report recommends Armagh, and Derry supporters travel to Westminster by motorcade to protest.","February 1963: the Lockwood report recommends Armagh, and Derry supporters travel to Stormont by motorcade to protest."]},"hist-ire5-s3.4.3":{"q":"In which year did the Stormont government deal with the Lockwood report, and what was the outcome of the vote?","a":"1965: the Stormont government accepts the report and wins the vote by its majority.","d":["1968: the Stormont government accepts the report and wins the vote by its majority.","1965: the Stormont government accepts the report but loses the vote and must revise the site.","1968: the Stormont government accepts the report but loses the vote and must revise the site."]},"hist-ire5-s3.4.4":{"q":"What happened between 1965 and 1968 with the new university and the Derry campaign?","a":"1965 to 1968: planning and building of the new university at Coleraine proceed while the Derry campaign continues.","d":["1965 to 1968: planning and building of the new university at Coleraine are postponed while the Derry campaign is abandoned.","1965 to 1968: planning and building of the new university at Magee proceed while the Derry campaign wins government backing.","1965 to 1968: planning and building of the new university at Derry are approved as the Derry campaign succeeds."]},"hist-ire5-s3.4.5":{"q":"What opened in 1968 as the outcome of the controversy, where, and what did this mean for Derry?","a":"1968: the New University of Ulster opens at Coleraine, so Derry is left without a new university.","d":["1968: the New University of Ulster opens at Magee, so Derry gets a second campus.","1968: the Ulster Polytechnic opens at Coleraine, so Derry is left without a new university.","1968: the Ulster Polytechnic opens at Derry, so Coleraine is left without a new university."]},"hist-ire5-s3.4.b":{"q":"Why does putting the dates in order matter in essays on this controversy, and what was the overall result?","a":"Essays are rewarded for facts in sequence; the result was that Coleraine got the university and Derry did not.","d":["Essays are rewarded for facts in sequence; the result was that Derry got the university and Coleraine did not.","Essays are rewarded for long quotations; the result was that Coleraine got the university and Derry did not.","Essays are rewarded for long quotations; the result was that Derry got the university and Coleraine did not."]},"hist-ire5-s3.5.0":{"q":"What does discrimination mean, and what is the discrimination claim in the Coleraine controversy?","a":"Unequal treatment because of religion or background; here, the claim that the decision favoured the unionist east over the nationalist west.","d":["Unequal treatment because of religion or background; here, the claim that the decision favoured the nationalist west over the unionist east.","Unequal treatment because of income or education; here, the claim that the decision favoured the unionist east over the nationalist west.","Unequal treatment because of income or education; here, the claim that the decision favoured the nationalist west over the unionist east."]},"hist-ire5-s3.5.1":{"q":"What methods did Derry campaigners use to present their case, and what was their message?","a":"Posters, pamphlets, public meetings and the motorcade; their message was that Derry had been overlooked.","d":["Posters, pamphlets, public meetings and the motorcade; their message was that Derry had been misled.","Radio broadcasts, newspaper adverts, a boycott and a petition; their message was that Derry had been overlooked.","Radio broadcasts, newspaper adverts, a boycott and a petition; their message was that Derry had been misled."]},"hist-ire5-s3.5.2":{"q":"How did the government and its supporters present Coleraine, and what kind of material did this amount to?","a":"As a sound academic and economic choice, rejecting charges of sectarian motives; this was propaganda, material shaping opinion.","d":["As a sound academic and economic choice, admitting some sectarian motives; this was propaganda, material shaping opinion.","As a sound political and strategic choice, rejecting charges of sectarian motives; this was propaganda, material shaping opinion.","As a fair compromise between east and west, admitting some sectarian motives; this was propaganda, material shaping opinion."]},"hist-ire5-s3.5.3":{"q":"What was the 'west of the Bann' grievance about, and who was left worse off?","a":"New industry, investment and public bodies were placed east of the Bann, leaving Derry and the west with fewer jobs.","d":["New industry, investment and public bodies were placed east of the Bann, leaving Armagh and the south with fewer jobs.","New roads, hospitals and housing were placed east of the Bann, leaving Derry and the west with fewer jobs.","New roads, hospitals and housing were placed east of the Bann, leaving Armagh and the south with fewer jobs."]},"hist-ire5-s3.5.4":{"q":"Which other public investment decision did critics link to the Coleraine choice, and why did that matter?","a":"Critics linked it to other decisions such as Craigavon, designated in 1965, so it seemed one of a pattern.","d":["Critics linked it to other decisions such as Craigavon, designated in 1963, so it seemed one of a pattern.","Critics linked it to other decisions such as Bangor, designated in 1965, so it seemed one of a pattern.","Critics linked it to other decisions such as Bangor, designated in 1963, so it seemed one of a pattern."]},"hist-ire5-s3.5.b":{"q":"Who used the controversy to argue about fairness, what did the decision become, and which two key concepts apply?","a":"Both sides argued about fairness, the decision became a symbol of regional and religious inequality, and the key concepts are discrimination and propaganda.","d":["Both sides argued about fairness, the decision became a symbol of economic decline and emigration, and the key concepts are discrimination and propaganda.","Both sides argued about fairness, the decision became a symbol of regional and religious inequality, and the key concepts are gerrymandering and partition.","Both sides argued about fairness, the decision became a symbol of economic decline and emigration, and the key concepts are gerrymandering and partition."]},"hist-ire5-s3.6.0":{"q":"Which 1963 report urged closing unprofitable railway lines, and in which year did the Derry Road line close?","a":"The Benson Report of 1963 recommended closing unprofitable railway lines, and the Derry Road line from Portadown through Omagh to Derry closed in 1965.","d":["The Matthew Report of 1963 recommended closing unprofitable railway lines, and the Derry Road line from Portadown through Omagh to Derry closed in 1965.","The Benson Report of 1963 recommended closing unprofitable railway lines, and the Derry Road line from Portadown through Omagh to Derry closed in 1968.","The Matthew Report of 1963 recommended closing unprofitable railway lines, and the Derry Road line from Portadown through Omagh to Derry closed in 1968."]},"hist-ire5-s3.6.1":{"q":"What did the 1965 closure of the Derry Road line do to Derry's links, and what did nationalists argue it reinforced?","a":"It ended the line through Omagh to Portadown and weakened links with the south-west and Dublin direction, which nationalists argued reinforced Derry's isolation.","d":["It ended the line through Coleraine to Larne and weakened links with the north coast and Belfast direction, which nationalists argued reinforced Derry's isolation.","It ended the line through Strabane to Letterkenny and weakened links with Donegal and the west coast, which nationalists argued reinforced Derry's isolation.","It ended the line through Enniskillen to Bundoran and weakened links with Fermanagh and the Sligo direction, which nationalists argued reinforced Derry's isolation."]},"hist-ire5-s3.6.2":{"q":"What was the Matthew Report of 1963 and what did it propose?","a":"A regional plan for growth around Belfast, which proposed a new city between Lurgan and Portadown.","d":["A regional plan for growth around Belfast, which proposed a new university town at Coleraine.","A regional plan for growth around Derry, which proposed a new city between Lurgan and Portadown.","A regional plan for growth around Derry, which proposed a new university town at Coleraine."]},"hist-ire5-s3.6.3":{"q":"For the new city between Lurgan and Portadown, when was it designated, how was it seen in Derry, and who is it named after?","a":"Designated in 1965, seen in Derry as drawing investment east, and named after Lord Craigavon, the first Prime Minister.","d":["Designated in 1963, seen in Derry as a boost for the west, and named after Lord Craigavon, the first Prime Minister.","Designated in 1963, seen in Derry as drawing investment east, and named after Lord Brookeborough, the third Prime Minister.","Designated in 1965, seen in Derry as a boost for the west, and named after Lord Brookeborough, the third Prime Minister."]},"hist-ire5-s3.6.4":{"q":"What features of Derry's economic decline are listed, and what effect did they have on decisions against the west?","a":"High unemployment, emigration and few new industries, which made each decision against the west feel worse.","d":["High unemployment, a shrinking port and few new roads, which made each decision against the west feel worse.","Low wages, emigration and few new industries, which made each decision against the west feel worse.","Low wages, a shrinking port and few new roads, which made each decision against the west feel worse."]},"hist-ire5-s3.6.5":{"q":"Who controlled Londonderry Corporation, and what did that mean for Derry's own representatives in these decisions?","a":"Unionist control of Londonderry Corporation meant Derry's own representatives could not influence these decisions.","d":["Unionist control of Londonderry Corporation meant Derry's own representatives could only delay these decisions.","Nationalist control of Londonderry Corporation meant Derry's own representatives could not influence these decisions.","Nationalist control of Londonderry Corporation meant Derry's own representatives could only delay these decisions."]},"hist-ire5-s3.6.6":{"q":"What was the state of housing in Derry, and what sense did it add to?","a":"Housing in Derry was overcrowded, which added to the sense that the city's needs were ignored.","d":["Housing in Derry was in surplus, which added to the sense that the city's needs were being met.","Housing in Derry was of high quality, which added to the sense that the city had been favoured.","Housing in Derry was mostly privately owned, which added to the sense that the city's needs were met by the market."]},"hist-ire5-s3.6.b":{"q":"How did Derry nationalists see the university decision, from when, and how many other such decisions should examiners expect you to name?","a":"One of several mid-1960s decisions seen as favouring the east, with at least two others to be named.","d":["One of several late-1960s decisions seen as favouring the south, with at least two others to be named.","One of several late-1960s decisions seen as favouring the east, with at least four others to be named.","One of several mid-1960s decisions seen as favouring the south, with at least four others to be named."]},"hist-ire5-s3.7.0":{"q":"What did the Coleraine decision confirm for Derry, which grievance did it exemplify, and what did that feed?","a":"It confirmed a sense of neglect and gave nationalists a clear example of the discrimination grievance, which fed the civil rights movement in Derry.","d":["It confirmed a sense of neglect and gave nationalists a clear example of the discrimination grievance, which fed a revived IRA border campaign.","It confirmed a sense of neglect and gave nationalists a clear example of the partition grievance, which fed the civil rights movement in Derry.","It confirmed a sense of neglect and gave nationalists a clear example of the partition grievance, which fed a revived IRA border campaign."]},"hist-ire5-s3.7.1":{"q":"What did chairing the broad campaign over the university give John Hume?","a":"Experience of organising across the community and a public reputation.","d":["Experience of organising across the community and a place on the Lockwood Committee.","Experience of negotiating with government ministers and a public reputation.","Experience of negotiating with government ministers and a place on the Lockwood Committee."]},"hist-ire5-s3.7.2":{"q":"What did the controversy show the civil rights movement, and which grievances did it add to?","a":"It showed that public investment could be a political issue, and it added to housing and voting grievances.","d":["It showed that public investment could be a political issue, and it added to policing and Special Powers grievances.","It showed that peaceful marches could win concessions, and it added to housing and voting grievances.","It showed that peaceful marches could win concessions, and it added to policing and Special Powers grievances."]},"hist-ire5-s3.7.3":{"q":"How did unionists regard the Coleraine decision, and what was it an example of?","a":"A rational choice of site and an example of the government's modernising programme.","d":["A rational choice of site and an example of the government's cost-cutting programme.","A hurried choice of site and an example of the government's modernising programme.","A hurried choice of site and an example of the government's cost-cutting programme."]},"hist-ire5-s3.7.4":{"q":"How do historians place the Coleraine decision among mid-1960s episodes, and what did those episodes deepen?","a":"One of several episodes that deepened nationalist distrust of Stormont in the mid-1960s.","d":["One of several episodes that deepened unionist distrust of Westminster in the mid-1960s.","One of several episodes that deepened unionist distrust of Stormont in the mid-1960s.","One of several episodes that deepened nationalist distrust of Westminster in the mid-1960s."]},"hist-ire5-s3.7.b":{"q":"Why did the controversy matter beyond one university, for Derry and for Hume?","a":"It gave Derry a concrete example of unfair treatment and gave Hume his first campaign.","d":["It gave Derry a concrete example of unfair treatment and gave Hume his first seat in Stormont.","It gave Derry a concrete example of broken promises and gave Hume his first campaign.","It gave Derry a concrete example of broken promises and gave Hume his first seat in Stormont."]},"hist-ire5-s3.8.0":{"q":"What made up the strength of the nationalist case for Derry, and what kind of argument did it give?","a":"Derry was larger, had Magee College's existing buildings and had high unemployment, which gave a strong economic argument.","d":["Derry was more central, had Queen's University's existing buildings and had high unemployment, which gave a strong economic argument.","Derry was more central, had Magee College's existing buildings and had a good rail link, which gave a strong transport argument.","Derry was larger, had Queen's University's existing buildings and had a good rail link, which gave a strong transport argument."]},"hist-ire5-s3.8.1":{"q":"What was the strength of the government's case for Coleraine, and which committee had made the recommendation?","a":"Coleraine offered a central site and room to grow, and a formal committee, the Lockwood Committee, had made the recommendation.","d":["Coleraine offered a coastal site and existing buildings, and a formal committee, the Lockwood Committee, had made the recommendation.","Coleraine offered a coastal site and room to grow, and a formal committee, the Matthew Committee, had made the recommendation.","Coleraine offered a central site and existing buildings, and a formal committee, the Matthew Committee, had made the recommendation."]},"hist-ire5-s3.8.2":{"q":"What limited the nationalist case based on the 'faceless men' allegation?","a":"The 'faceless men' allegation came with no proof of a plot, so it could not show that the decision was made on sectarian grounds.","d":["The 'faceless men' allegation came with no proof of a plot, so it could not show that the committee had ignored Magee College.","The 'faceless men' allegation rested on a single leaked memo, so it could not show that the decision was made on sectarian grounds.","The 'faceless men' allegation rested on a single leaked memo, so it could not show that the committee had ignored Magee College."]},"hist-ire5-s3.8.3":{"q":"What limited the government's case for Coleraine?","a":"Coleraine was a small town, and the wider pattern of investment in the east weakened the claim that spending was spread evenly.","d":["Coleraine was a small town, and the lack of any formal committee weakened the claim that the decision was independent.","Coleraine was a small town, and the 'faceless men' allegation weakened the claim that spending was spread evenly.","Coleraine was a small town, and the Lockwood Committee's own findings weakened the claim that the site was central."]},"hist-ire5-s3.8.4":{"q":"How did Derry nationalists and unionists each see the Coleraine decision at the time?","a":"Derry nationalists saw discrimination, while unionists saw a planning decision.","d":["Derry nationalists saw discrimination, while unionists saw a political compromise.","Derry nationalists saw a broken promise, while unionists saw a planning decision.","Derry nationalists saw a broken promise, while unionists saw a political compromise."]},"hist-ire5-s3.8.5":{"q":"What do historians tend to see the Coleraine controversy as a symbol of, and what do they not see it as?","a":"A symbol of wider inequality rather than proof of a single plot.","d":["Proof of a single plot rather than a symbol of wider inequality.","A symbol of Stormont's incompetence rather than proof of a single plot.","Proof of a deliberate sectarian plot rather than a symbol of Stormont's incompetence."]},"hist-ire5-s3.8.6":{"q":"What did both sides agree about Derry's claim to higher education, and what was the dispute about?","a":"Both sides agreed that Derry deserved higher education, so the dispute was about the site and not the principle.","d":["Both sides agreed that Derry deserved higher education, so the dispute was about the funding and not the principle.","Both sides agreed that Derry deserved a technical college, so the dispute was about the site and not the principle.","Both sides agreed that Derry deserved a technical college, so the dispute was about the funding and not the principle."]},"hist-ire5-s3.8.b":{"q":"What three comparisons are involved in judging the Coleraine controversy?","a":"Weighing both sides' cases, strengths against limits, and contemporary views against later ones.","d":["Weighing the two committees' reports, costs against benefits, and contemporary views against later ones.","Weighing the two committees' reports, strengths against limits, and Irish views against British ones.","Weighing both sides' cases, costs against benefits, and Irish views against British ones."]}}
```

### The ids it may use
- Skill ids this lesson may name: `hist-ire5-s3`.
- Visual ids: use a new prefix `<topic>-V<n>`; check `lessons/*-visuals.js` for clashes.

### Your output
Write `drafts/lessons/history/history-northern-ireland-3-outline.md` once, to the outline format above, under 40 KB. Report teaching minutes against testing minutes, and say they are guesses.
