# How a Bear lesson is made

Status: DRAFT for the user to review (2026-12-13). Written from one finished lesson, Biology osmosis
(`lessons/biology-osmosis.js`), the user's decisions about it, and a blind trial in which two agents built lessons
from what was written before this file existed. They drifted on everything listed here. This file will change as
more subjects are agreed: where it and a newer user decision disagree, the decision wins, and this file gets fixed.

`tests/lessons.test.cjs` checks every rule below that a script can check. A failure names the section here.
Run it with `deno test -A tests/lessons.test.cjs`.

Read with: `LEARNING.md` (why; articles are cited as "art. N"), `BEAR.md` (Bear's voice), `DESIGN.md` (the look).
The worked example of every stage is in `drafts/lessons/biology/` (`01-candidates.md`, `02-outline.md`,
`visuals-preview.html`) and `lessons/biology-osmosis*.js`.

## 1. What a lesson is

- **Lessons are the product.** In the user's words: "a lesson should be something sacred, this is the product. It
  needs to have a lot of time and thought behind it." Design before code.
- Bear leads it. Bear's teaching is fixed text written here and checked. The model only answers what the
  student types, and marks their boxes.
- It teaches one skill, plus that chapter's related outcomes, so a student can tell them apart. Osmosis gained
  step A4b on diffusion and active transport, the rest of bio25.1, which exams ask students to distinguish.
- It leaves practical and investigation outcomes alone (bio25.3, rate of osmosis, has no lesson). Where a topic
  touches coursework, Bear says once that he can't help with the student's own Investigation, and the note carries
  the coursework guard.
- It is mostly teaching. Checks serve the teaching: they come after each idea, they don't replace it. The user
  rejected osmosis v1 (about 7 of 35 minutes teaching): "just asking questions won't teach anyone anything".
- It is as visual as is helpful. Each teaching block gets the drawn visual that teaches it best (§13).
- **Out of scope:** Maths keeps its own skill-lesson flow (memory note maths-skill-teaching).
  `drafts/lessons/english.md` and `spanish.md` are unreviewed leftovers: don't build on them. Osmosis outlines v1
  and v2 are history, not models.

## 2. The process, and where the user decides

**One subject at a time, with the user reviewing each stage.** Never several subjects in parallel. When all 16
were launched at once, the user stopped it: "you're jumping the gun". Taking days is fine.

| Stage | Output | Who decides |
|---|---|---|
| 1. Candidate skills | `drafts/lessons/<subject>/01-candidates.md`: the top 3, each with evidence, its ending, its opening check, for and against | The user picks one |
| 2. Outline | `02-outline.md`: the step-by-step plan (shape below), old versions kept as `-v1`, `-v2` | The user agrees it, usually after a round or two |
| 3. Build | `lessons/<id>.js`, `lessons/<id>-visuals.js`, `drafts/lessons/<subject>/visuals-preview.html` | |
| 4. Fact-check and critique | A log at the end of the outline: what each critic found and what changed | |
| 5. Play-through | §17's checks, then the user plays it | The user's changes, then sign-off |

An agent may, without asking: draft any stage, run critics and checks, and fix what they find within the agreed
outline. An agent asks before: picking the skill, changing the agreed outline's steps or ending, deleting or
merging steps, or anything in §18.

**Outline shape** (from `02-outline.md`):
- the decisions carried over and what changed from the last version, with the reason for each change;
- an honest time table, with teaching and testing minutes;
- the visuals list;
- numbered steps, each with its minutes, purpose and check;
- the fix rule by mistake kind (art. 16);
- the misconceptions, each with its source and refutation;
- the ids used, checked in the repo;
- content errors found on the way;
- open decisions.

**Critique** (stage 4), run on the outline and again on the build:
- **A learning scientist:** is it teaching, one idea per exchange, does the fade end in transfer, are the
  LEARNING.md articles kept?
- **A Leaving Cert teacher of the subject:** is it on the 2027 spec, does it use the scheme's wording, would a
  student gain marks?
- **A novice student** who walks through it, saying what they believe at each step. Their beliefs become the
  misconceptions to confront.

Fix what they find, then have the novice walk through again. Every critic recounts the teaching share.

**Fact-check** (stage 4), two checks:
1. Every say, reply, model answer and diagram label against `content/<subject>/` notes.
2. Every mark allocation and quoted scheme wording against the scheme images, `exam-images/<subject>/<year>/*-ms-*`.

Content errors found in the app (a wrong mark in the bank, a wrong tip) are logged and fixed at source after
sign-off.

## 3. Choosing the skill

- Propose candidates from three angles: where the marks are, what the 2027 spec says, and what is hard to learn
  from the notes alone.
- **Count exam frequency from the bank, not from memory.** Use real past-paper parts, with years, levels and marks.
  Keep 2027 sample-paper evidence separate, and flag formats that are gone from 2027.
- A skeptic re-checks every claim against the repo. For osmosis, 8 of 34 claims were wrong.
- For each candidate, list the chapter's outcomes: which the lesson covers, which it leaves out, and why. Leave out
  practicals (§1).
- Put the top 3 to the user. The user picks.

## 4. Sources of truth

Every fact, mark and misconception comes from the repo, and the outline says where:

| What | From |
|---|---|
| Facts, definitions, examples | `content/<subject>/<chapter>-s*.json` (the notes), cited by block, e.g. "bio25-s2 block 2" |
| Marks and scheme wording | the scheme images in `exam-images/<subject>/<year>/`, and the exam bank |
| Misconceptions | point-MCQ distractors (by id), Chief Examiner's Report statements, scheme tips, the novice critic |
| Exam questions | the exam bank, a part that is on-spec (`offSpec` false) with its scheme image present |

Facts, marks and dates are never bent (art. 4). General knowledge that isn't in the notes doesn't go in a lesson
until it has been checked and the notes have it too.

## 5. The shape of a lesson

Osmosis's order, which every lesson follows unless the user agrees otherwise:

| Step ids | What | Rules |
|---|---|---|
| `intro` | What the skill is and why it matters (in the exam, and in life). "Nothing's marked, and a guess is fine." | task next, label "Go" |
| `check-1` to `check-3` | Quick check | unscored. Prerequisites only, never the lesson's own idea (a beginner can't know it yet). Each reply ends on the same bridge line. |
| `A0` | The hook: a concrete everyday puzzle (limp celery goes crisp in water; salted cucumber goes limp) | unscored typed step. Bear reads what they wrote and doesn't teach yet. |
| `A1`… | Teach A: one model, one new idea per step (art. 8), a check after each | The model is the notes' own and is kept all the way through. Never two models of one idea. |
| `A5`-ish | Worked example, then a half-done one, then a different case (art. 9) | **The worked example is a different case from the exam.** Osmosis works water *entering* celery; the exam is water *leaving*. A worked example that is the exam answer was rejected in v2. |
| `round-2` | First marked round | questions on Sonnet |
| `half` | Halfway | `milestone: "half"`, label "Start the second half", ends part 1 |
| `B0`…, `C1`… | Teach B, Teach C: the same pattern; misconceptions confronted by name (art. 16, 18) | |
| `round-3` | Second marked round | questions on Sonnet |
| `before` | Habits for the paper | `redo: true`: missed taps come back just before this |
| `exam` | A real past exam question (§12) | questions on Sonnet. No notes or hints. |
| `close` | Back to the hook with a fresh case. "A quick re-check in a few days will make it stick." (art. 6) | unscored typed step |

Ids: `intro`, `check-N`, a letter per teaching block (`A0`, `A1`… `B0`…), `round-N`, `half`, `before`, `exam`,
`close`. A step inserted after the lesson ships gets a `b` suffix (`A4b`) instead of renumbering, because step
times and missed taps are kept by id. New lessons number their marked rounds `round-1`, `round-2`, with titles to
match. Osmosis's `round-2`/`round-3` are a leftover from its outline, kept so its ids stay stable.

## 6. Length and teaching share

- Report teaching minutes against testing minutes up front, in every outline and every report to the user, and
  say they are guesses until timed (memory note feedback-teaching-first).
- Teaching is the largest part: at least half. Osmosis is 31 of 49 minutes (63%).
- Count about 2 minutes an exchange, about 0.5 minutes per exam mark, and fixes at the 4-in-5 right rate (art. 12).
  Recount after every change.
- Two parts of roughly even length, split by the `half` step. The end message reports "first half" and "second
  half".
- A lesson of 30 minutes or more ends on a real exam question. A shorter one ends on short written questions (§12).
- Osmosis runs about 50 minutes in the registry (a guess). Target length per subject is open (§18).

## 7. Writing for the stage

The stage shows one step at a time, under its title. `say` is split on blank lines into **taps**: one paragraph
appears per Continue. The step's picture appears after the first tap, so tap 1 sets the picture up ("These two
boxes…"). The user found long text overwhelming; that is why the stage exists.

- **At most 60 words a tap; aim for 40 or fewer.** Osmosis averages 28 and its longest is 56. At most 6 taps a step.
- A blank line starts a new tap. A single line break is only for list lines ("1. " or "- "), which stay in the
  same tap. Anything else becomes a wall of text.
- **Bold** is allowed, sparingly.
- Bear's voice (BEAR.md): plain words, the point first, sentences of varied length.
  - No em dashes: use a colon, comma or full stop.
  - Nothing from BEAR.md's banned words, openers and constructions.
  - Call a thing by one name every time.
  - Every comparison says "than".
- **Scheme wording over textbook jargon.** Students learn and write what the scheme pays ("more concentrated
  than"). Jargon the scheme doesn't need (hypotonic, hypertonic, isotonic) is named once as a translation and
  never tested.
- Teach the sentence shape the scheme pays (osmosis: three parts, three marks each), then make the student apply
  it to a new case.

## 8. Step reference

A lesson file sets `window.BEAR_LESSONS["<id>"] = { subject, title, parts: { 1: "…", 2: "…" }, steps: [...] }`
inside an IIFE with `"use strict"`, with a header comment citing the outline version. The file is
`lessons/<id>.js`, and it must load under node with no page (the voice script loads it).

| Field | Meaning |
|---|---|
| `id` | unique; letters, digits and hyphens, up to 40 (§5) |
| `title` | the stage heading |
| `part` | 1 or 2 (part 1's steps all come first) |
| `say` | Bear's words, split into taps (§7) |
| `visual` | `{ id, frame }`, a drawn diagram (§13); frame defaults to 1 |
| `img` | `{ src: "./lessons/img/…", alt, caption }`, a picture from the paper (§13) |
| `task` | what the student does: one of the four below |
| `unscored` | no badge, no XP, can't break the streak: the opening check, the hook, the close |
| `milestone` | `"half"`: the halfway card |
| `redo` | on `before`: missed taps replay before this step |

| Task | Fields | What happens |
|---|---|---|
| `next` | `label` (default "Continue") | a button |
| `choice` | `prompt`, `options: [{ text, reply, right }]` | tap one; its hand-written reply shows. No model call. 10 XP if right. |
| `type` | `prompt`, `note` | the student types; Bear replies on Haiku using the note, tagged [right]/[partly]/[not yet] |
| `questions` | `title`, `questions: [...]`, `note` | answer boxes marked on Sonnet using the note. The step id `exam` earns double XP. |

## 9. Choice steps

- Exactly 3 options. One is `right`, or none for a genuine prediction, which gets no verdict and no XP.
- **Vary where the right answer sits.** In a lesson with 4 or more scored choices, no position holds more than half
  of them. Osmosis had it first in 6 of 8 until this was checked.
- A scored choice puts its question in `task.prompt`. On a redo, `say` is replaced by "One you missed earlier.
  Second go:", so a question left at the end of `say` would vanish. Only unscored checks may leave the question
  at the end of `say`, where the stage pulls it into the "Your turn" card.
- Replies: at most 60 words, written per option.
  - A right reply opens "Yes." with the reason.
  - A wrong reply says why that option fails, then gives the right answer and its reason. Never just "wrong".
- A prediction made before anything is taught is unscored or has no right option, so a fair guess can't break the
  streak.

## 10. Notes: what Bear is told

Bear sees the step's note with the student's answer, and nothing else about the lesson. The server keeps only the
last 20 messages, so a note late in the lesson can't rely on earlier steps. Each note carries everything for its
step.

- Open with its kind: "Hook, not marked.", "Explain-back.", "Half-done 2026 HL Q16(c)(iv), 6 marks.",
  "Exam marking: …, out of 12."
- Then "Model:" and the answer, in scheme wording.
- **Then the traps, written as conditions:** "If they say X, confront it." Never assume the mistake: Bear quotes
  only what the student actually wrote and never mentions a mistake they didn't make. An early A0 note listed
  example misconceptions, and Bear put them in the student's mouth.
- End with a length cue ("2 lines").
- Marked boxes: list the scheme's mark points word for word and what earns nothing. Ask for each point credited and
  the total "out of N", so the app can read the score: 90% or more counts as right, 40% or more as partly.
- Bear replies to what they wrote, doesn't teach ahead and doesn't move the lesson on: the app does.

## 11. Hard limits

The player drops anything outside these without an error, so a lesson can look fine and be broken.
`tests/lessons.test.cjs` checks them.

| Limit | Value | What happens past it |
|---|---|---|
| Questions per box | 5 | the whole box is dropped |
| Characters per answer box | 500 | the student can't type more |
| Marks per answer box | 12 (the test's rule) | a bigger answer doesn't fit in 500 characters; split it by part |
| Note length, with its wrapper | 1,200 characters | Bear gets only the first 1,200, so the end of the note is lost |
| Visual id | letters, digits, hyphens, up to 40; whole-number frame | the diagram is dropped |
| Picture path | starts `./lessons/img/`, with `alt` | the picture is dropped |
| Diagram label | an `aria-label` on the svg | the visuals file fails to load |

The 500-character box suits Biology (about 3 marks a sentence). Essay subjects, where a 30-mark answer needs about
1,000 characters, can't run their long answers until the box limit is changed: an open decision (§18).

## 12. The exam ending

Choose a part that:
- is entirely on the skill;
- is on the 2027 spec (`offSpec` false), with its scheme image present and its marks checked against the bank;
- is **a different case from the worked example**;
- fits the answer boxes (§11) and the time (about 0.5 minutes a mark).

Avoid:
- parts the bank stores wrongly;
- formats gone from 2027;
- parts touching coursework that is still being written.

Guided practice on the same question type comes earlier in the lesson (art. 13). Osmosis does it on 2026 HL Q16(c),
before the exam, 2021 HL Q17(d).

Format:
- id `exam`, title "A real exam question";
- `say` names the paper and adds "Answer as you would in the exam: no notes, no hints";
- `img` is the paper's picture;
- each question carries its part label and "(N marks)";
- the box title gives the total, e.g. "2021 Higher Level, Q17(d): 12 marks";
- the note's "out of N" equals the marks added up. The test checks this.

## 13. Diagrams and pictures

Visuals are hand-written SVG, drawn in advance and checked, never made by the model (art. 4, 35). They live in
`lessons/<id>-visuals.js`, which sets `window.BEAR_VISUALS["<topic>-V1"] = { 1: pic(svg), 2: … }`. Ids carry a
topic prefix, because all lessons share one namespace. Frames reveal across steps (V3 frame 1, then frame 2).

- **One per teaching block**, the one that teaches it best. Osmosis has 9 visuals and 2 exam pictures over 27
  steps.
- `viewBox` width 320; the height suits the drawing. Arrows are drawn as a line plus a triangle, never `<marker>`,
  because marker ids clash between pictures.
- **The `aria-label` is all Bear knows** about the picture. Write a full account of what is drawn, counts included.
  No double quotes inside it.
- **Colours come from shared classes, never inline.** Each subject's symbols are defined once, in `bear-chat.css`'s
  `.bl-vis` block, using `--bl-*` variables with dark-theme versions. Each colour has one meaning. Osmosis's
  symbols are water = blue dot `.w`, sugar = orange hexagon `.s`, membrane = dashed `.mem`, cell wall = thick green
  `.wall`, ion = small square `.salt`. Don't reuse them for other things: sugar is not "substrate".
- New subject symbols go in `bear-chat.css` under a comment naming the subject. Then bump `bear-chat.css?v=` (in
  `bear-chat.js`) and `bear-chat.js?v=` (in `app.html`), and rebuild the subject pages (§16).
- **Motion where it teaches:** molecules moving across a membrane (`.trav`), swelling and shrinking cells, a
  reveal. The user asked for "as much motion as possible". `prefers-reduced-motion` stops it all and hides moving
  pieces, so a still arrow must carry the meaning too.
- Check every frame in `drafts/lessons/<subject>/visuals-preview.html`, in light and dark, at phone width. Look
  for labels that overlap or are cut off.
- **Exam pictures:** a webp in `lessons/img/`, named `<topic>-<year>-q<part>.webp`. The `alt` describes what is
  visible (Bear is told only that). The caption is like "2026 Higher Level, Question 16(c)".

## 14. Gates, branches and short versions

The player runs a lesson straight through: no gates, no branches, no easier fallback exam, no 15- or 5-minute
versions. An outline may plan them, marked "not built". What is signed off is what plays. Whether to build gates
and short versions is open (§18).

## 15. Rewards and cost

- XP: 10 per right tap (5 on a redo), 15 for a typed reply, 20 for a marked box, or 2 per mark when a total is
  given (doubled on `exam`).
- There's a streak for right answers in a row, and halfway and end cards.
- No hearts and no penalties: nothing is taken away (art. 22).
- Missed scored taps come back once in the redo round. Typed and marked misses don't.
- Model calls per play: choice replies cost nothing, typed replies are Haiku, marked boxes are Sonnet.
- Osmosis has 3 Sonnet markings (2 rounds and the exam). About $0.12 per play is a guess, not measured, and about
  95% of it is the Sonnet markings.
- Label any cost figure as a guess until measured.

## 16. Wiring

1. **Registry.** Add `lessons/index.js` `LESSONS["<subject>-<skill>"] = { subject, title, chapter, minutes, files,
   audio }`:
   - `chapter` is the chapter id, e.g. `bio25`, with notes in `content/<subject>/`;
   - `minutes` is a guess;
   - `files` lists the visuals file before the lesson, each with `?v=N`.
2. **Versions.** Bump a file's `?v=` whenever it changes. Bump `lessons/index.js?v=` in `app.html` when the
   registry changes. After any `app.html` change, run `deno run -A scripts/build_subject_pages.ts`.
3. **Who sees it.** Lessons show only to admins, or locally with `?bear=sim`.
4. **One tile per subject.** The subject page's Lesson tile opens that subject's first lesson. A second lesson
   is reachable only from a study-plan session on its chapter, until the tile can choose.
5. **Voice (trial).** `uv run --with ptts python scripts/lesson_audio.py <id> Imogen` records the fixed text
   (Imogen is the user's pick, 2026-12-13; Phonon 31m only, the 40m models are non-commercial). Clips are keyed by
   the exact text, so after editing a line, re-run the script, or that line goes silent. `lessons/audio/` is
   gitignored during the trial.

## 17. Checks before the user reviews

1. `deno test -A tests/lessons.test.cjs` passes, then the whole suite with `deno test -A tests/`.
2. **Play it through** at `http://localhost:<port>/app/<subject>/?bear=sim`, with the simulator running
   (`deno run -A scripts/bear-sim/server.ts`):
   - every step, every tap, every diagram frame;
   - a right and a wrong pick on a choice step;
   - a typed answer that's right and one that's wrong;
   - both marked rounds;
   - a missed tap coming back in the redo round;
   - the exam;
   - the end card.
3. Check it on a phone-width screen, in light and dark.
4. Click with real taps: a script's `.click()` doesn't count as a tap, so the voice won't start.
5. Report teaching and testing minutes (guesses until timed), the number of Sonnet markings, and anything not
   checked.

## 18. Open decisions (the user's call)

- **Marked rounds.** Osmosis was decided as "fewer, bigger rounds" and built with 3 Sonnet markings. An older note
  says 5. Which number is the standard?
- **Length.** Is about 50 minutes in two parts the standard, or does it differ by subject? Do 15- and 5-minute
  versions get built (§14)?
- **Gates and an easier exam** for students who struggle in the marked rounds: build them, or keep lessons linear?
- **Essay subjects.** Raise the 500-character answer box for lesson exam questions, or keep long answers out of
  lessons (§11)?
- **Several lessons per subject.** How the subject tile chooses between them (§16).
- **Bear's voice.** On or muted by default? (With it on, screen-reader users hear two voices.)
- **Does the shape differ by subject?** The next subject's example lesson should answer this.
- **When Bear is unavailable:** what happens mid-lesson.
