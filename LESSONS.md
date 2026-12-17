# How a Bear lesson is made

Status: DRAFT for the user to review (2026-12-13). Written from one finished lesson, Biology osmosis
(`lessons/biology-osmosis.js`), the user's decisions about it, and a blind trial in which two agents built lessons
from what was written before this file existed. They drifted on everything listed here.

**What wins:**
- When a newer user decision disagrees with this file, the decision wins, and this file gets fixed.
- When osmosis and this file differ, this file wins. Point out the difference to the user rather than copying
  osmosis.
- Numbers marked *(proposed)* are not agreed yet (§18): follow them until the user decides.

**Content subjects come first.** Language subjects and Maths are later or separate. Language lessons follow §22 where
it differs from the rest of this file. Each subject's first lesson is
an example: it should show how that subject's methods and goals differ. Once several subjects are agreed, this
file becomes the principles Bear uses to make the rest. Until then it is a working draft.

`tests/lessons.test.cjs` checks every rule below that a script can check, and a failure names the section here.
Run it with `deno test -A tests/lessons.test.cjs`.

**Read with:**
- `LEARNING.md`: why. Its articles are cited here as "art. N".
- `BEAR.md`: Bear's voice.
- `DESIGN.md`: the look.

**The worked example of every stage:**
- `drafts/lessons/biology/` (`01-candidates-v1.md`, `02-outline.md`, `visuals-preview.html`);
- `lessons/biology-osmosis*.js`.

## 1. What a lesson is

- **Lessons are the product.** In the user's words: "a lesson should be something sacred, this is the product. It
  needs to have a lot of time and thought behind it." Design before code.
- Bear leads it. Bear's teaching is fixed text, written and checked here. The model only answers what the
  student types, and marks their boxes.
- **A chapter is a numbered series, then two chapter tests** (two since user, 2026-12-16; the series and one test,
  user, 2026-12-14: "break them up into prob 1, 2, 3 etc, each covering a few different topics, then create a
  revision package for the end as well, where nothing is taught but everything is tested. This should become
  standard practice"):
  - The chapter's lessons are numbered and titled by the series, basic first: "Probability 1: Outcomes and
    chance", "Probability 2: Counting arrangements"… Planning the series is §3.
  - Each lesson covers a few related topics (skills, or the chapter's learning outcomes), so a student can tell
    them apart. Osmosis gained step A4b on diffusion and active transport (the rest of bio25.1), which exams ask
    students to distinguish.
  - Every chapter ends with two premade **chapter tests**, a basic test and a master test (working names; user,
    2026-12-16). Nothing is taught in either (§19).
- It leaves practical and investigation outcomes alone (bio25.3, rate of osmosis, has no lesson). Where a topic
  touches coursework, Bear says once that he can't help with the student's own Investigation, and the note carries
  the coursework guard.
- It is mostly teaching. Checks serve the teaching: they come after each idea, they don't replace it. The user
  rejected osmosis v1 (about 7 of 35 minutes teaching): "just asking questions won't teach anyone anything".
  The chapter tests are the one exception, by design: they come after the teaching and teach nothing (§19).
- It is as visual as is helpful: each new idea gets the picture that teaches it best (§13).
- **Out of scope:**
  - Maths now gets Bear-led series like every subject (user, 2026-12-14). The older maths skill lessons
    (`maths-skills/`, memory note maths-skill-teaching) stay as they are; a series lesson may link to them.
  - `drafts/lessons/english.md` and `spanish.md` are unreviewed leftovers: don't build on them.
  - Osmosis outlines v1 and v2 are history, not models.

## 2. The process, and where the user decides

**One subject at a time, with the user reviewing each stage.** Never several subjects in parallel. When all 16
were launched at once, the user stopped it: "you're jumping the gun". Taking days is fine.

| Stage | Output (`<id>` is the lesson id, e.g. `biology-enzymes`) | Who decides |
|---|---|---|
| 1. Series plan | `drafts/lessons/<subject>/series.json` and `series.md`: for each chapter, its numbered lessons, basic first, each with its topics, levels, exam evidence and likely ending (§3). `node scripts/check_lesson_series.cjs <subject>` must pass. Then each lesson in order, stages 2-5. | The user agrees the plan |
| 2. Outline | `drafts/lessons/<subject>/<id>-outline.md` (old versions kept as `<id>-outline-v1.md`…) | The user agrees it, usually after a round or two |
| 3. Build | `lessons/<id>.js`, `lessons/<id>-visuals.js`, `drafts/lessons/<subject>/<id>-visuals-preview.html` (copy osmosis's preview and change its one `<script src>`) | |
| 4. Fact-check and critique | A log at the end of the outline: what each critic found and what changed | |
| 5. Play-through | §17's checks, then the user plays it | The user's changes, then sign-off |
| 6. Chapter tests | After the chapter's last lesson is signed off: two tests, the basic test and the master test (§19). Each gets an outline in `drafts/lessons/<subject>/`, then the build, checks and play-through as above. Their file names wait on their names (§19, open) | The user agrees each outline, then signs each test off |

Osmosis's drafts keep their older names (`02-outline*.md`, `visuals-preview.html`).

**An agent may, without asking:**
- draft any stage;
- run critics and checks;
- fix what they find, within the agreed outline.

**An agent asks before:**
- agreeing the series plan, or changing a lesson's topics or order in it;
- changing the agreed outline's steps or ending;
- deleting or merging steps;
- anything in §18.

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

**Critique** (stage 4), run on the outline and again on the build:
- **A learning scientist:** is it teaching, one idea per exchange, does the fade end in transfer, are the
  LEARNING.md articles kept?
- **A Leaving Cert teacher of the subject:** is it on the 2027 spec, does it use the scheme's wording, would a
  student gain marks?
- **A novice student** who walks through it, saying what they believe at each step. Their beliefs become the
  misconceptions to confront.

Fix what they find, then the novice walks through again. Every critic recounts the teaching share.

**Fact-check** (stage 4), covering the 15- and 5-minute versions too. Two checks:
1. Every say, reply, model answer and diagram label against the `content/<subject>/` notes.
2. Every mark allocation and quoted scheme wording against the scheme images, `exam-images/<subject>/<year>/*-ms-*`.

Content errors found in the app (a wrong mark in the bank, a wrong tip) are logged and fixed at source after
sign-off.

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

## 8. Step reference

A lesson file is an IIFE with `"use strict"` and a header comment citing the outline version. It ends:

```js
window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {
  "<id>": { subject, title, parts: { 1: "…", 2: "…" }, steps: [ … ] },
});
```

The file is `lessons/<id>.js`. It must load under node with no page, because the voice script and the test load
it with no `BEAR_LESSONS` set.

| Field | Meaning |
|---|---|
| `id` | unique; letters, digits and hyphens, up to 40 (§5) |
| `title` | the stage heading |
| `part` | **required**, 1 or 2; part 1's steps all come first |
| `say` | Bear's words, split into taps (§7) |
| `visual` | `{ id, frame }`, a drawn diagram (§13); frame defaults to 1 |
| `img` | `{ src: "./lessons/img/…", alt, caption }`, a picture from the paper (§13) |
| `task` | what the student does: one of the four below |
| `unscored` | no badge, no XP, can't break the streak, never replayed: the opening check, the hook, early predictions, the close |
| `milestone` | `"half"`: the halfway card |
| `redo` | on `before`: missed taps replay before this step |

There is no `optional` flag and no short-on-time skipping. The "I'm short on time" button and its `optional` steps were removed
(user, 2026-12-16); the refresher (§23) replaced them.

| Task | Fields | What happens |
|---|---|---|
| `next` | `label` (default "Continue") | a button |
| `choice` | `prompt`, `options: [{ text, reply, right }]` | tap one; its hand-written reply shows. No model call. |
| `type` | `prompt`, `note` | the student types; Bear replies on Haiku using the note, tagged [right]/[partly]/[not yet] |
| `questions` | `title`, `questions` (an array of plain strings), `note`, `teaches` | answer boxes marked on Sonnet using the note. `teaches` (§23) is one list of step ids per question, in question order: the teaching steps whose text teaches what that question's model answer needs, e.g. `teaches: [["A1"], ["B2", "B3"]]`. Required on every marked round and the exam (not in a chapter test). |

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

## 10. Notes: what Bear is told

Bear sees the step's note and the student's answer, plus the last 20 turns of the chat. Those turns include
earlier `say` lines, the `[Diagram shown: …]`, `[Exam picture shown: …]` and `[Options shown: …]` tags, earlier
answers and earlier notes. Older steps drop out without warning, so **a note can't count on anything from an
earlier step being there.** Each note carries everything its step needs.

- **Open with its kind:** "Hook, not marked.", "Explain-back.", "Half-done 2026 HL Q16(c)(iv), 6 marks.",
  "Exam marking: …, out of 12.". A plain teaching check may open with "Model:", and a box of several invented
  questions with "Model answers.".
- **Cite any past paper** as "YYYY HL Qn(x)", so the test can see when a step reuses the exam's own part.
- **Give the model answer**, in scheme wording.
- **Write the traps as conditions:** "If they say X, confront it." Never assume the mistake. Bear quotes only what
  the student actually wrote and never mentions a mistake they didn't make. An early A0 note listed example
  misconceptions, and Bear put them in the student's mouth.
- **Free-reply notes end with a length cue** ("2 lines").
- **Marked boxes come in two kinds:**
  - **The exam, and any round built on a real paper:** give each question "(N marks)". List the scheme's mark
    points word for word, and what earns nothing. Ask for each point credited and the total as "out of N"; the
    test checks that the marks add up to N. Don't tell Bear how to write the score: the system prompt has him
    write it as got/N (e.g. 9/12), which the app reads (90% or more counts as right, 40% or more as partly).
  - **A round built from invented questions** (osmosis's rounds): no marks and no "(N marks)". Give the model
    answers and the conditional traps, and end "Mark each right, partly or wrong, and fix what's wrong." Bear's
    verdict tag sets the badge.
- Bear replies to what they wrote. He doesn't teach ahead and doesn't move the lesson on: the app does that.
- **Maths: always encourage the working (user, 2026-12-15).** Every calculating step's note says: a bare right
  answer still counts, then Bear tells them to write the working line every time. Marked boxes keep the scheme's
  marks (a bare right answer gets what the scheme gives), and Bear urges the working anyway. Box questions that
  calculate ask for it: "Show your working, then give the number."

## 11. Hard limits

The player quietly drops or cuts anything outside these, so a lesson can look fine and be broken.
`tests/lessons.test.cjs` checks them. "Box" here means a `questions` step; an "answer box" is one question's
textarea.

| Limit | Value | What happens past it |
|---|---|---|
| Questions per box | 5 | the stage still shows the box, but Bear's history and the chat view drop it, so Bear isn't told it was shown |
| Characters per answer box | 500 | the student can't type more |
| Marks per question | 12 *(proposed)* | a bigger answer doesn't fit in one answer box; split it by part |
| Note as sent | 1,200 characters, counting the wrapper and, for a box, the "mark each one" line with the box title | Bear gets only the first 1,200, so the end of the note is lost |
| Visual id | letters, digits, hyphens, up to 40; whole-number frame | the diagram is dropped |
| Picture path | starts `./lessons/img/`, with `alt` | the picture is dropped |
| Diagram label | an `aria-label` on the svg | the visuals file fails to load |

The 12-mark figure comes from a Biology estimate of about 3 marks a sentence; it hasn't been measured on real
answers. The box stays at 500: no lesson asks for an essay or a 30-mark answer (user, 2026-12-17, §12).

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

## 13. Diagrams and pictures

Visuals are hand-written SVG, drawn in advance and checked, never made by the model (art. 4, 35). A visuals file
ends:

```js
const pic = (html) => ({ html, desc: html.match(/aria-label="([^"]*)"/)[1] });
window.BEAR_VISUALS = Object.assign(window.BEAR_VISUALS || {}, {
  "<topic>-V1": { 1: pic(svg(320, 200, "full description…", body)), 2: pic(…) },
});
```

- **Ids** carry a topic prefix, because all lessons share one namespace. The test fails if two lessons set the
  same id.
- **Frames** reveal across steps (osmosis V3: frame 1 on A2, frame 2 on A3).
- **Copy the helpers** (`svg`, `A`, `M`, `places`) from `lessons/biology-osmosis-visuals.js`.

**How many:**
- **Every teaching step that brings in a new idea gets a picture:** a drawn visual, a frame of one, or an exam
  picture, whichever teaches it best.
- Steps that only check, recap or apply an idea already shown can go without (osmosis A5, B1, B4, C2).
- Osmosis has 9 drawn visuals and 2 exam pictures, with a picture on 13 of its 17 teaching steps.
- Keep them prominent. The user liked the diagrams, so the drawing sits where the student looks.

**Drawing rules:**
- `viewBox` width 320; the height suits the drawing.
- Arrows are a line plus a triangle (`A()`), never `<marker>`, because marker ids clash between pictures.
- **The `aria-label` is all Bear knows** about the picture: it reaches him as a `[Diagram shown: …]` tag. Write a
  full account of what is drawn, counts included. No double quotes inside it.

**Colours come from classes in `bear-chat.css`'s `.bl-vis` block, never inline `fill`, `stroke` or `color`.** The
classes there use `--bl-*` variables with dark-theme versions, and each colour has one meaning.
- **Any lesson may use:**
  - text: `.t`, `.t.m` (muted), `.t.q` (a big ?);
  - `.box` (a neutral panel) and `.hide` (a dashed cover);
  - the grey arrow: `.arr-ink` with `.arr-ink-h`.
- **Osmosis-only symbols:**
  - water = blue dot `.w`, and the blue arrow `.arr`/`.arr-h`, which means water moving;
  - sugar = orange hexagon `.s`;
  - membrane = dashed `.mem`;
  - cell wall = thick green `.wall`;
  - ion = small square `.salt`;
  - the rest of the block.

  Reuse one only where it means the same thing (water is always `.w`). Sugar is not "substrate".
- **New symbols** get a topic prefix (`.enz-site`, `.riv-bed`). Define them in `bear-chat.css` under a comment
  naming the subject, with dark-theme colours. Then bump `bear-chat.css?v=` (in `bear-chat.js`) and
  `bear-chat.js?v=` (in `app.html`), and rebuild the subject pages (§16).

**Motion:**
- Use motion where it teaches: molecules crossing a membrane, cells swelling and shrinking, a reveal. The user
  asked for "as much motion as possible".
- A moving piece gets class `trav` and an inline `style="--dx:40px;--dy:0px;animation-delay:0.4s"` (see `M()`).
  Inline custom properties for motion are fine; inline colours are not.
- `.w` and `.s` jiggle unless they have `.trav`.
- `prefers-reduced-motion` stops it all and hides moving pieces, so a still arrow must carry the meaning too.

**Checking:**
- Look at every frame in the preview page, in light and dark, at phone width.
- Look for labels that overlap or are cut off, and lines through text.

**Exam pictures:**
- a webp in `lessons/img/`, named `<topic>-<year>-q<part>.webp`;
- the `alt` describes what is visible (Bear is told only that);
- the caption is like "2026 Higher Level, Question 16(c)".

## 14. Gates, branches and short versions

The full lesson runs straight through: no gates, no branches, no easier fallback exam, no skipped steps. What is
signed off is what plays.

**Built: the refresher (§23).** Before the lesson, Bear offers the full lesson or a refresher. It is the one short
option a student sees (user, 2026-12-16). It replaces the "I'm short on time" button and its `optional` steps, which
are removed, and the idea of choosing a 15- or 5-minute version.

**Decided but not built:**
- skipping steps the opening check shows they know;
- the weak-prerequisite branch (osmosis outline decision 4: fix diffusion on the spot, then pass and take the
  easier ending, or fail and switch the session to diffusion);
- the gate after the marked rounds.

Outlines still write these (§2), marked "not built". Building them is open (§18). Outlines also still write the 15-
and 5-minute versions (§2 part 5), which are not built and no longer feed a choice.

## 15. Rewards and cost

- **XP:**
  - 10 for a right tap, 5 on a redo;
  - 15 for a typed reply;
  - 20 for a box marked by verdict alone;
  - 2 per mark when Bear's got/N score is read, and 4 per mark on `exam`.
  - "Partly" earns half of the flat amounts.
- There's a streak for right answers in a row, and halfway and end cards.
- No hearts and no penalties: nothing is taken away (art. 22).
- Missed scored taps come back once in the redo round. Typed and marked misses don't.
- **Model calls per play:** choice replies cost nothing, typed replies are Haiku, marked boxes are Sonnet.
- **Osmosis cost:** 3 Sonnet markings (2 rounds and the exam). About $0.12 per play is a guess, not measured, and
  about 95% of it is the Sonnet markings. Label any cost figure as a guess until measured.

## 16. Wiring

1. **Registry.** Add the lesson to `lessons/index.js` as
   `LESSONS["<id>"] = { subject, title, chapter, minutes, files, audio }`. A series lesson's id is
   `<subject>-<series>-<n>`, e.g. `maths-probability-1`, titled "Probability 1: Outcomes and chance" (the Biology
   lessons built before 2026-12-14 keep their skill ids):
   - `chapter` is the chapter id, e.g. `bio25`, with notes in `content/<subject>/`;
   - `minutes` is a guess;
   - `files` lists the visuals file before the lesson, each with `?v=N`.
2. **Versions.**
   - Bump a file's `?v=` whenever it changes.
   - Bump `lessons/index.js?v=` in `app.html` whenever the registry changes.
   - After any `app.html` change, run `deno run -A scripts/build_subject_pages.ts`.
3. **Who sees it.** Lessons show only to admins, or locally with `?bear=sim`.
4. **How students reach it.**
   - The subject page has one Lesson tile per lesson, in registry order (app.js `withLessonTile`), so register a
    series in its order, with the chapter tests last.
  - A lesson's end card offers the next lesson of its chapter (`next()` in `lessons/index.js`).
   - Every lesson of the subject gets a "Lesson: <title>" starter in an empty Bear chat.
   - A study-plan session on its chapter offers it.
   - `?lesson=<id>` starts any lesson of that subject page.
5. **Voice (trial).**
   - Record the fixed text with `uv run --with ptts python scripts/lesson_audio.py <id> Imogen` (Imogen is the
     user's pick, 2026-12-13).
   - Phonon 31m only: the 40m models are non-commercial.
   - Clips are keyed by the exact text, so after editing a line, re-run the script, or that line goes silent.
   - `lessons/audio/` is gitignored during the trial.

## 17. Checks before the user reviews

1. **Tests:** `deno test -A tests/lessons.test.cjs` passes, then the whole suite with `deno test -A tests/`.
2. **Read the worked example against the exam's scheme.** If its model answer would score full marks on the exam,
   pick a different exam part or a different worked case. The test only catches a cited paper.
3. **Play it through** at `http://localhost:<port>/app/<subject>/?bear=sim`, with the simulator running
   (`deno run -A scripts/bear-sim/server.ts`):
   - every step, every tap, every diagram frame;
   - a right and a wrong pick on a choice step;
   - a typed answer that's right and one that's wrong;
   - both marked rounds;
   - a missed tap coming back in the redo round;
   - the exam;
   - the end card;
   - a refresher run (§23): pick Refresher on Bear's screen, get one question of a round wrong and check its linked
     steps play, then the next round; get the exam less than full marks and check its linked steps play. Check the
     hook, checks, `half`, `before` and `close` don't play.
4. **Look at it:** phone width, light and dark. Click with real taps: a script's `.click()` doesn't count as a tap,
   so the voice won't start.
5. **Report:** teaching and testing minutes (guesses until timed), the number of Sonnet markings, and anything not
   checked.

## 18. Open decisions (the user's call)

- **Marked rounds.** On 2026-12-11 the user chose 5 bigger marked rounds instead of about 10, for time and cost.
  The rewritten outline kept "fewer, bigger rounds" with no number, and osmosis was built with 3 Sonnet markings.
  Is 3 the standard now, or 5?
- **Length:**
  - Is about 30 minutes in two parts the standard, or does it differ by subject?
  - The refresher (§23) is now the short option (user, 2026-12-16). Should outlines keep writing the 15- and
    5-minute versions (§2 part 5), or drop them?
  - Should the parts be near even, or should each fit one sitting (osmosis's outline option (b) runs them on
    separate days)?
- **Gates and branches** (§14): build them, or keep lessons linear?
- **Level.** Osmosis teaches to Higher Level. Do Ordinary Level students get the same lesson, an OL version, or
  none? May OL parts serve as checks, guided practice or an easier exam?
- **Analogies not in the notes** (§4): allow comparisons that make no fact claim, or put every analogy into the
  notes first? Osmosis left out a turgor-balloon comparison pending this.
- **Where osmosis breaks this file.** Left alone because it is signed off and its voice clips are keyed by exact
  text (an edit means re-recording that line). Fix them, or loosen the rules?
  - B1 asks a scored prediction before B1b teaches the wall (§9). Mark it `unscored`?
  - check-1's right reply ends on a different sentence from its two wrong replies (§5).
  - Check-1 and check-3's right replies don't open "Yes.", and B5b's gives no reason (§9).
  - The A4, B1b, B3 and explain-back notes have no length cue (§10).
- **Several lessons per subject:** settled. One tile per lesson, in series order (§16).
- **The two chapter tests** (§19; two per chapter is decided, user 2026-12-16). Still open:
  - their names ("basic test" and "master test" are working names);
  - which level the two built tests become (`lessons/biology-bio25-test.js`, `biology-bio10-test.js`);
  - whether a student may take them before the lessons, and whether passing marks lessons done or points at weak
    lessons;
  - whether Ordinary Level students take the master test.
- **Bear's voice:** on or muted by default? With it on, screen-reader users hear two voices.
- **Does the shape differ by subject?** The next subject's example lesson should answer this. For languages it does
  (§22).
- **Marking typed answers in a language lesson** (§22): code against accepted forms, Sonnet, or something else?
  Haiku can't do it. Left for later on purpose (user, 2026-12-15: "needs proper thought later").
- **When Bear is unavailable:** what happens mid-lesson?
- **Proposed limits** (follow until agreed):
  - 60 words a tap (osmosis's longest is 56, average 28);
  - 6 taps a step (osmosis's most);
  - 3 options (osmosis's count);
  - no more than half the right answers in one position (after the trials put 8 of 9 first);
  - 60 words a reply (osmosis's longest is about 43);
  - 12 marks per question (a Biology estimate; measure it on real answers);
  - rounds numbered from `round-1` (a naming fix).

## 19. The chapter tests

Every chapter has two, after its last lesson: a **basic test** and a **master test** (user, 2026-12-16; the names
are working names, to be decided by the user, §18). One chapter test each was the rule before (user, 2026-12-14:
"a revision package for the end as well, where nothing is taught but everything is tested … every chapter should
have a premade understanding test as well as lessons to teach it"). Built 2026-12-14, under that rule, for bio25 and
bio10 (`lessons/biology-bio25-test.js`, `biology-bio10-test.js`; build log
`drafts/lessons/biology/chapter-tests-log.md`). Which of the two tests each becomes is open (§18). Those two were
made on the user's direct request without a separate outline stage; later ones follow stage 6 (§2).

**What each test is for:**
- **The basic test** asks the easiest material of the chapter: does the student have a low-level understanding?
  The definitions, the core idea of each topic, the simplest calculation, the first part of a typical exam question.
- **The master test** asks the hardest questions that could come up on the exam about the chapter, at master
  level: multi-step working, explain and evaluate questions, questions that join topics, the scheme's lost-mark
  traps.

**Rules for both:**
- **Nothing taught.** No hook, no teaching steps, no worked or half-done examples, no fix or redo steps. Bear opens
  in two lines: what it covers, how long it takes, and that it's marked. Then questions only.
- **What "everything tested" means now** (chosen 2026-12-16, for the user to confirm):
  - **Basic test: every lesson's basics.** Every lesson of the chapter, and every skill or learning outcome in it,
    gets at least one question on its basics. Practicals are left out, as in the lessons (§1).
  - **Master test: the chapter's hardest exam demands.** Every lesson gets at least one question, at the hardest
    level the exam has asked or could ask on it. Topics with more exam marks get two or three questions. A topic the
    exam only ever asks simply needn't be in it: the basic test has it.
  - Each question carries the ids it tests (`skills: [...]` or `outcomes: [...]`), so the checker can prove the
    coverage.
- **Understanding, not recall of the lessons.** New numbers, new cases and new contexts, never a lesson's own
  question or example again (as with the opening checks, §5). Include the chapter's misconceptions as wrong options
  and the scheme's lost-mark traps. The two tests don't share a question either.
- **Mixed, not in lesson order** (LEARNING.md art. 11, "Mix once you have the pieces"): the student must spot which
  idea a question needs.
- **The ending is a real exam question.** The master test ends on one that joins two or more of the chapter's
  topics. The basic test ends on a short, straightforward real exam part on the chapter's basics, where the bank has
  one (chosen 2026-12-16, for the user to confirm).
- **After each answer:** right or wrong, the correct answer in one line, and the lesson that teaches it ("This is
  Probability 3."). No re-teaching. The end card shows the score per lesson and links each weak one.
- **Cost.** Mostly choice steps and short typed answers (Haiku). Sonnet marks the exam ending and at most one other
  box, per test. Report the Sonnet markings.
- **Length:** §6's rates, about 15-25 minutes each for most chapters (a guess). All of it counts as testing; report
  0 teaching minutes and say it's by design.
- **Every rule in §7 applies**, Ask directly above all: a test question has no lesson around it, so it must stand
  completely alone.
- **No `teaches`, and no refresher.** A test's questions name lessons (`lessons: [...]`), not steps (§23).
- **Shape in the file:** `intro` (next), the questions, `half` (next, the halfway milestone), more questions, then
  `exam`. No other next steps. Every question step carries `lessons: [ids that teach it]` and
  `outcomes: [subsection ids it tests]`. Wrong choice replies end "This is in <lesson title>."; typed notes say to
  give the correct answer in one line and name the lesson.
- **Registry:** `kind: "test"`, registered after the chapter's lessons, the basic test first (chosen 2026-12-16), so
  the last lesson's end card offers it ("Next: <title>"). Tiles and starters drop the "Lesson:" prefix for a test; a
  study-plan session never offers one in place of a lesson. Ids and titles wait on the names: until then the
  tooling (`lessons/index.js`, `scripts/next_lesson.cjs`, `tests/lessons.test.cjs`, `bear-chat.js`) knows one test
  per chapter, `<subject>-<chapter>-test`, titled "<Series>: chapter test".
- **End card:** "Test complete!", then each lesson's score (marks per step: right 1, partly 0.5; the exam counts as
  one step), with "Go over this lesson" under 4 in 5 (bear-chat.js `byLesson`).
- **Checked by** `tests/lessons.test.cjs` ("nothing taught, everything tested"): no teaching steps, every non-practical
  subsection tested, each lesson at least twice, no lesson question repeated word for word, mixed order, the exam
  not used in the chapter's lessons, at most two Sonnet boxes, wrong replies naming the lesson. Those checks were
  written for the one test per chapter. They fit the basic test; the master test's coverage check changes when the
  two are built.
- **"Everything" is checked per subsection only.** Finer points (a key term, a Crunch point) can go untested:
  bio25's guard cells, and bio10's gene expression and base-percentage sums, are not asked.

## 20. Building cost (what an agent spends making a lesson)

§15 is what a lesson costs to *play*; this is what it costs to *build*. Building runs on the user's Max plan (extra
usage is off), so the cost is **plan capacity: the weekly percent from `get_usage`, measured before and after a build**.
`python3 scripts/lesson_cost.py <workflow run dir>` prices a run at API rates. Use those dollars only to compare runs:
they don't convert to plan %. (An earlier dollar-to-percent conversion was wrong. The user built 3-4 lessons this week, plus a
lot of other work, at about 25% of the weekly limit.) How to measure: `drafts/lessons/COST_PLAYBOOK.md` §3. A measured
replay of one stage (Statistics 1's build: 3.9 times fewer output tokens, 24 times fewer API-priced dollars, the same
scripted checks passing, agents only) is in its §4. It measured one rule, only the lesson agent types, and points to
two more that are not measured yet: a fresh session for `/add-lesson`, and one `node scripts/lesson_phase.cjs <id>
<phase>` command per stage.

**The model split (user, 2026-12-15):** "lets keep it to sonnet for the writing, opus for the planning. Apart from
those we should be working at the absolute cost floor".

**The process for each lesson and the 100 ways to save** are in `drafts/lessons/COST_PLAYBOOK.md`. The cost rules
never override §2's gates, §17's checks, teaching first (§6) or plain language (§7).

**What Statistics 1's build showed** (measured 2026-12-15 from the agents' transcripts):
- Working agents ran 40-70 turns, and their context grew to 400-630k tokens, re-read every turn. Context was about
  three quarters of the API-priced cost; the text written was the smallest part.
- Every agent started at about 72k tokens before reading anything.
- One agent opened the same scheme image four times.
- There were four review rounds, each fixing errors the one before had made.
- A 3-turn agent given its inputs up front cost $0.34.

**Budget:** to be set from plan % measured on the first lessons built this way.
- Until then, these API-priced targets are for comparing runs only, and they are guesses: $3 a lesson, $1 a chapter
  test (each of the two), $2 a chapter's series plan and evidence file.
- If a lesson goes well over them twice in a row, stop and tell the user.

**The procedures:**
1. **Few turns: pre-assemble, then write once.** A script, not an agent, gathers what a stage needs into one bundle
   file: the step text, the chapter evidence, the template lesson, and the relevant LESSONS.md sections, cut out by
   heading. The agent gets the bundle (inlined in its prompt where possible) and writes its file once. Target: at
   most 5 turns per agent (the playbook sets each stage's cap). Never "explore the repo".
2. **Narrow agents.** Use pinned agent types with only the tools they need (the playbook names them), so the baseline
   stays small. Never the general agent for lesson work.
3. **Images once.** A Haiku agent reads each scheme and paper image once per chapter and writes what it says (scales,
   marks, answers) into `drafts/lessons/<subject>/<chapter>-evidence.md`. Later stages read that text and never reopen
   an image. The one exception is the exam's scheme image for §17.2. The exam step only needs the image's file path.
4. **Models, by the user's split:**
   - Opus writes the series plan and the outline, and edits to them, and nothing else.
   - Sonnet writes the lesson file, the visuals and the chapter tests, and fixes them.
   - Haiku does the evidence, the reviews and the fact checks.
   - A script does everything countable.
   - Using Sonnet for anything that isn't writing (a review, say) is the user's call.
5. **Scripts before agents.** These are all node scripts:
   - arithmetic;
   - word and tap counts;
   - note lengths;
   - "no picture prints its answer";
   - the minutes count;
   - id checks;
   - prerequisite order;
   - wiring.

   `tests/lessons.test.cjs` runs before any reviewer is spawned.
6. **One review round.** One Haiku agent reviews with three lenses (teacher, learning scientist, novice) in one prompt,
   from a yes/no checklist. Then one fix (Opus for an outline, Sonnet for a lesson), then a diff-only check by script.
   No second round unless the user asks.
7. **Template, don't invent.** Start from the last built lesson of the same subject: its frame steps, checks, `half`,
   `before`, exam and `close`. A script writes the step skeleton; only the teaching text is new writing.
8. **Partition, don't rewrite.** Changing an agreed file means editing the steps named, never regenerating it.
9. **Outlines stay short:** under 40 KB, with review logs in a separate `<id>-log.md`. Older versions move to
   `-v<N>.md`.
10. **Batch a chapter.** The evidence, bundles and skeletons for a chapter are made together. Prompts share a fixed
    prefix (rules, then evidence, then the lesson), so cached reads are reused. Nothing that waits on a gate is batched
    past it.
11. **Stub once per subject.** The first lesson in a subject plays a 3-step stub before the full build. Voice and
    screenshots come last, once the text is final.
12. **The main chat orchestrates.** It reads script pass or fail and the agents' one-line summaries, not their files.
    It records plan % before and after each build.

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

## 22. Language subjects

Agreed with the user point by point, 2026-12-15. Everything above applies unless this section says otherwise. The
first French lesson outline (stage 2) is the example that tests it. The language systems themselves are in
`LANGUAGES.md`; the learning rules are LEARNING.md art. 16, 31, 32, 34 and Part VII (art. 37-41).

- **Sources of truth (replaces §4's notes).** The checked language data: vocab packets, verb tables, the oral topic
  bank, and SEC texts (aural transcripts, reading texts). A line in the language that isn't in them is added there and
  checked (LANGUAGES.md §4) before a lesson may use it.
- **Model answers.** Bear has checked model oral and written answers to draw from. The student attempts first, in the
  language; Bear then corrects and improves it (art. 31). He never writes their answer from their English.
- **Bear's live replies.** He corrects only the student's own sentence, with the smallest change that fixes it, and
  points to the rule card. He prompts the fix before giving it (art. 39). He never writes new teaching in the
  language on the spot (art. 32).
- **Slips cost marks** (art. 16): a written slip is fixed every time; a spoken one after the student finishes.
- **Marking typed answers in the language: open** (§18). Haiku never checks target-language text, so a lesson can't
  use `type` for it until this is decided. Outlines mark each step that needs it.
- **Voice.** Every line in another language is read by a model made for that language; Imogen reads only English.
  - French, Spanish and German: the same base model (Chatterbox Multilingual), each with its own native speaker's
    reference clip.
  - Irish: Glór Nua, with a native speaker listening to every lesson line (LANGUAGES.md §3d).
  - Lines in the language are marked in `say` so the voice script sends them to the right model (the marking is
    settled at the first build).
- **Two new step types.** `listen`: play a clip (an aural section or question, or a recorded line), then answer.
  `say`: the student records themself and compares with the recorded line. Both need their limits in §11 and checks
  in `tests/lessons.test.cjs` before a lesson uses them; their fields are settled at the first build.
- **Planning the series (changes §3).** A teaching point is either vocab or grammar, never both. A lesson still
  mixes modes in one sitting: for example a vocab block, a grammar block, a listening task and a speaking task in
  one 30-minute lesson.
- **Level (changes §12).** Higher and Ordinary Level get separate series. Material from a paper common to both
  levels can be shared between them.
- **The exam ending (changes §12).**
  - Aural and reading: real bank parts, played or shown by question.
  - Writing: short tasks only, within §11's 500-character box. No compositions or long letters in lessons (§12); a
    lesson may show a model one.
  - Oral: there is no past paper, but the topics are predictable. Build an oral bank of the standard examiner
    questions per topic from public guidance (the SEC oral marking scheme, Chief Examiner's Reports, published
    teacher guidance), used for which questions come up and what scores, never copied. The ending draws a question
    from it, marked against the oral bands.
- **Pictures (changes §13).** Every new idea gets a picture or its audio. Tense timelines are drawn. Sraith pictiúr
  use the SEC's own pictures.
- **Teaching share (§6) depends on context, as the fade does.** Guided speaking or writing (Bear models it first,
  hints are there, or it's half-done) counts as teaching. Unaided or marked speaking or writing counts as testing.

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
