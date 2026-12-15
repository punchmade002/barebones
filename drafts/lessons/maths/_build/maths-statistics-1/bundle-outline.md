# Bundle: outline stage for `maths-statistics-1`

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

Template lesson: `biology-dna-rna` (another subject's: this subject has no built lesson yet, so copy the shape, not the content).

Step table of `drafts/lessons/biology/biology-dna-rna-outline.md` (headers only; the full outline is not included):

- intro  (0.5 min, teaching, next "Go"). Today: what DNA and RNA are made of, how a gene decides what a living
- check-1  (bio8-s1 block 1; `bio8-s1.1.1`): "A protein is a polymer. What is it a chain of?" Glucose units;
- check-2  (bio7-s3 block 6): "Where in a cell are proteins made?" In the nucleus; in the mitochondria; at the
- check-3  (bio8-s2 block 7; `bio8-s2.7.1`): "How many different kinds of amino acid build the proteins of
- A0 Bacteria that make human insulin (2 min, teaching, unscored typed, V1). Hook. Bacteria can be given a
- A1 One nucleotide (2 min, teaching, choice, V2; bio10-s1 block 0, points 0-3). Nucleic acids, DNA
- A2 Four letters (2 min, teaching, choice, V3; bio10-s1 block 0, points 4 and 6). DNA has four bases:
- A3 The backbone (2 min, teaching, choice, V4; bio10-s1 block 1). The sugar of one nucleotide bonds to the
- A4 Two strands, paired (2 min, teaching, typed, V5 f1; bio10-s1 block 2, points 0-1, 5-6; block 5). DNA is
- A5 What holds the rungs (2 min, teaching, choice, V5 f2; bio10-s1 block 0, point 5; block 2, points 2-4).
- A6 Where DNA is (2 min, teaching, choice, V6; bio10-s1 block 4, points 1-3). In cells with a nucleus, most DNA
- A7 Working out the percentages (2 min, teaching, choice, V7; bio10-s1 block 3). In double-stranded DNA,
- A8 RNA (2 min, teaching, choice, V8 f1; bio10-s1 block 6, points 0-2). RNA is usually one strand, much
- A9 Three kinds of RNA (2 min, teaching, choice, V9; bio10-s1 block 6, points 3-6). RNA is the go-between: DNA
- A10 Reading an exam diagram (2 min, teaching, worked then choice, img `dna-2023-q4.webp`). Worked example on
- A11 DNA and RNA compared, for the marks (2 min, teaching, worked then half-done typed, V8 f2; bio10-s1 block 7).
- round-1 Marked round 1 (7.5 min, practice, marked on Sonnet, img `dna-2020-q4.webp`; box title "Round 1").
- half  (0.5 min, `milestone: "half"`, "Start the second half"). That's what DNA and RNA are. The second half is
- B0 Gene, protein, trait (2 min, teaching, choice, V10 f1; bio10-s2 block 0; bio10-s1 block 4, point 0). DNA
- B1 From gene to protein (2 min, teaching, choice, V10 f2; bio10-s2 block 1). The base sequence of the gene
- B2 What proteins do (2 min, teaching, choice, V11; bio10-s2 block 2, points 0-2). Proteins do most of the
- B3 Worked example: albinism (2 min, teaching, worked then choice, V10 f3; bio10-s2 block 3, points 0-1). Bear
- B4 Different versions of a gene (2 min, teaching, half-done typed, V12; bio10-s2 block 2, point 3; block 3, points 2-4). Alleles are versions of a gene with slightly different base sequences; they can give a different
- B5 Same genes, different cells (2 min, teaching, choice, V13; bio10-s2 block 2, point 4). Every body cell has
- B6 The chain is a simplification (2 min, teaching, explain-back typed, V14; bio10-s2 block 4). Many traits,
- C0 Four letters, twenty amino acids (2 min, teaching, unscored prediction, V15 f1; bio10-s3 block 0, point 0).
- C1 Why three (2 min, teaching, choice, V15 f2; bio10-s3 block 0, points 2-4). One base at a time gives 4
- C2 Codons (2 min, teaching, choice, V16 f1; bio10-s3 block 0, points 1 and 5). A codon is three bases on mRNA
- C3 Start, stop, no gaps (2 min, teaching, choice, V16 f2; bio10-s3 block 1, points 0-2). AUG is the usual start
- C4 Anticodons (2 min, teaching, typed, V17; bio10-s3 block 2). An anticodon is three bases on a tRNA,
- C5 Worked example: decoding (2 min, teaching, worked then trap-spotting typed, V18 f1; bio10-s3 block 3, points 0-6). Bear works the notes' example aloud, in the method's five steps: the DNA strand being read is TAC GGA
- C6 Your turn: a real one (2 min, teaching, half-done typed, V18 f2). Half-done 2022 HL Q13(b)(iii), quoted
- C7 Counting bases (2 min, teaching, choice, V18 f3; bio10-s3 block 3, last point). Each amino acid needs one
- C8 Degenerate, but never ambiguous (2 min, teaching, choice, V19; bio10-s3 block 1, points 3-5). Most amino
- C9 The same code everywhere (2 min, teaching, typed, V20; bio10-s3 block 1, points 6-7). Almost all living
- round-2 Marked round 2 (6 min, practice, marked on Sonnet; box title "Round 2"; invented, so no marks shown).
- before Four exam habits (1.5 min, teaching, `redo: true`, next "I'm ready").
- exam A real exam question (7 min, exam, Sonnet; marking and fixes 2.5 min, img `dna-2026-q5.webp`). See "The
- close Wrap-up (1 min, unscored typed). Back to the hook: at the start, how a bacterium could follow a human

Its time table:

| Part | Minutes | Kind |
|---|---|---|
| `intro` | 0.5 | teaching |
| Opening check (`check-1` to `check-3`) | 2 | check |
| **Teach A: DNA and RNA** (`A0` to `A11`, 12 exchanges) | 24 | teaching |
| `round-1`: 2020 HL Q4(b)-(f), 15 marks | 7.5 | practice (marked) |
| Fix reserve, Part 1 | 2 | teaching |
| `half` | 0.5 | |
| **Teach B: genes, proteins and traits** (`B0` to `B6`, 7 exchanges) | 14 | teaching |
| **Teach C: the genetic code** (`C0` to `C9`, 10 exchanges) | 20 | teaching |
| `round-2`: 3 boxes | 6 | practice (marked) |
| `before` | 1.5 | teaching |
| `exam`: 2026 HL Q5(c)-(g), 14 marks | 7 | exam |
| Marking and fixes | 2.5 | feedback |
| Fix reserve, Part 2 | 2 | teaching |
| `close` | 1 | |
| **Total** | **90.5** | **teaching 64, testing 25 (check 2, practice 13.5, exam and feedback 9.5), half and close 1.5** |

# PART 4: THIS LESSON, `maths-statistics-1`

### Where it sits
Subject maths, chapter maths22, Statistics lesson 1 of 7 (`drafts/lessons/maths/series.json`). Registry title: Statistics 1: Types of data and averages.

### Series entry
```json
{"n":1,"title":"Types of data and averages","skills":["stat-data-types","stat-averages"]}
```

## Notes and skill material for this lesson's topics

### Skill `stat-data-types` (skills.json)
```json
{"id":"stat-data-types","level":"OL","syllabus":"1.4","chapter":"maths22","title":"Classify data","input":"variable description","output":"categorical (nominal/ordinal) or numerical (discrete/continuous); univariate/bivariate","prereqs":[],"example":"shoe size → numerical discrete","strand":1,"paper":2,"usedBy":["stat-choose-display"],"grade":"Beginner","rank":1}
```
### Skill pack `maths-skills/stat-data-types.js`
```json
{"learn":{"id":"stat-data-types","title":"Classify data","level":"OL","grade":"Beginner","chapter":"Statistics - Descriptive Statistics","rank":1,"ofRank":21,"needs":[],"leadsTo":[{"id":"stat-choose-display","title":"Select an appropriate graphical/numerical summary","grade":"Beginner","lesson":true}],"exam":{"higher":{"byYear":[0,0,0,0,0,0,0,0,0,0,0],"main":0},"ordinary":{"byYear":[1,0,1,0,0,0,0,0,0,0,0],"main":2}},"lesson":true,"what":{"say":["You give it a description of a variable. It says whether the data is **categorical** (nominal or ordinal) or **numerical** (discrete or continuous).","The key idea: ask two questions. Is it a number you can do arithmetic with? If so, can it take any value in a range (continuous) or only separate values like whole numbers (discrete)?"],"in":"variable description","out":"type of data"},"how":{"ordinary":"Ordinary level tests it on Paper 2 as a short part of a statistics question: tick the type of data collected and give a reason, for example that height is numerical and continuous."},"graph":null,"diagram":null,"example":{"question":"A school collects data on its students. Classify each variable as categorical nominal, categorical ordinal, numerical discrete or numerical continuous. How many of the three are numerical?\n(i) Shoe size (whole and half sizes)\n(ii) Favourite subject\n(iii) Time taken to run 100 m","final":"\\text{(i) numerical discrete; (ii) categorical nominal; (iii) numerical continuous; } 2 \\text{ numerical}","steps":[{"title":"Ask: is it a number?","say":"First ask if the data is a number you could add or average. If it is, it is **numerical**. If it is a label, it is **categorical**.","rows":[{"aside":"Shoe size is a number. Time is a number. Favourite subject is a label."}]},{"title":"Sort the categorical one","say":"A label with no natural order is **nominal**. A label with an order, like small, medium, large, is **ordinal**.","rows":[{"aside":"Favourite subject has no order, so it is categorical nominal."}]},{"title":"Sort the numerical ones","say":"Numerical data is **discrete** if it takes separate values you could list. It is **continuous** if any value in a range is possible.","rows":[{"aside":"Shoe size: only $\\hl{1}{40}$, $\\hl{1}{40.5}$, $\\hl{1}{41}$, and so on. Separate values, so numerical discrete."},{"aside":"Time: any value like $\\hl{1}{12.4}$ or $\\hl{1}{12.43}$ seconds is possible, so numerical continuous."}]},{"title":"Count the numerical ones","say":"Shoe size and time are numerical. Favourite subject is not.","rows":[{"l":"\\text{numerical}","r":"= 1 + 1 = 2"}]}]},"tips":{"higher":[],"ordinary":[{"tip":"When the question asks you to tick, choose or say true or false, add the reason: a correct choice with no reason earns only part of the marks.","years":[2015]}]},"keywords":["classify data types statistics","categorical or numerical data","nominal ordinal discrete continuous data","nominal and ordinal data","discrete or continuous data","categorical nominal ordinal numerical discrete","types of data statistics leaving cert","univariate or bivariate data","classify variables statistics","is data discrete or continuous","numerical continuous data example","numerical discrete data example","categorical variable examples","qualitative or quantitative data","shoe size data type","favourite subject categorical data","time taken continuous numerical","classify variable leaving cert statistics","univariate and bivariate data","how to classify data types","levels of measurement statistics","ordinal data examples","leaving cert maths","leaving certificate mathematics","lc maths","classify data","statistics - descriptive statistics","leaving cert maths paper 2","leaving cert maths exam questions","leaving cert maths worked solutions","leaving cert higher level maths","leaving cert ordinary level maths"]},"lesson":{"id":"stat-data-types","title":"Classify data","level":"OL","chapter":"maths22","grade":"Beginner","rank":1,"necessary":[],"count":3},"problems":[{"source":"LC Ordinary 2015 · Paper 2 · Q9","part":"(a)","marks":5,"image":"exam-images/maths/2015/ordinary-p2-q9-a.webp","question":null,"note":null,"legend":{"1":"the answer"},"steps":[{"ask":"Is height counted in whole units, or measured? Can it take any value in a range?","title":"Decide the type of data","lines":[{"text":"Tick Numerical Continuous."},{"text":"Height is a number that is measured, and it can take any value in a range, such as 164.37 cm, so it is continuous."}]}],"final":"\\hl{1}{\\text{Numerical Continuous}}","svg":null,"graph":null}]}
```
### Skill pack `maths-skills/stat-data-types.more.js`
```json
(window.MATHS_MORE = window.MATHS_MORE || {})["stat-data-types"] = [{"source":"Practice problem","part":"","marks":5,"image":null,"question":"A class records five variables: the time to run 100 m, the number of goals scored in a match, the mass of a parcel, eye colour, and shoe size.\nHow many of these variables are numerical continuous?","note":"One variable has become five, and the question asks for a count of the continuous ones instead of one type. Classifying works the same way.","legend":{"1":"the answer"},"steps":[{"ask":"What kind of values can numerical continuous data take?","title":"Recall what continuous means","lines":[{"text":"Numerical continuous data is measured and can take any value in a range."}]},{"ask":"Which variables are measured, and which are counted or sorted into groups?","title":"Classify each variable","lines":[{"text":"Time to run 100 m: continuous. Mass of a parcel: continuous."},{"text":"Number of goals and shoe size: numerical discrete. Eye colour: categorical."}]},{"ask":"How many variables did you put in the continuous group?","title":"Count the continuous ones","lines":[{"tex":"\\text{Count} &= 1 + 1 &= \\hl{1}{2}"}]}],"final":"\\hl{1}{2}","svg":null,"graph":null},{"source":"Practice problem","part":"","marks":5,"image":null,"question":"A café records four variables for each customer.\nSize of coffee ordered (small, medium, large)\nNumber of sugars added\nTime taken to serve the customer\nType of milk (dairy, oat, soy)\nHow many of these variables are categorical?","note":"The question now counts categorical variables instead of continuous ones, and the classification also asks ordinal or nominal. The same classify-then-count method is used.","legend":{"1":"the answer"},"steps":[{"ask":"How does categorical data differ from data that is counted or measured?","title":"Recall what categorical means","lines":[{"text":"Categorical data is sorted into groups, not counted or measured. It is ordinal if the groups have a natural order and nominal if they do not."}]},{"ask":"For each variable, is it sorted into groups, and if so, do the groups have a natural order?","title":"Classify each variable","lines":[{"text":"Size of coffee: categorical ordinal (small, medium, large have an order)."},{"text":"Type of milk: categorical nominal (no order)."},{"text":"Number of sugars: numerical discrete. Time taken: numerical continuous."}]},{"ask":"How many variables did you classify as categorical?","title":"Count the categorical ones","lines":[{"tex":"\\text{Count} &= 1 + 1"},{"tex":"&= \\hl{1}{2}"}]}],"final":"\\hl{1}{2}","svg":null,"graph":null}];

```
### Learn whiteboard `B75.json` for `stat-data-types`
```json
{"skill":"stat-data-types","what":{"say":["You give it a description of a variable. It says whether the data is **categorical** (nominal or ordinal) or **numerical** (discrete or continuous).","The key idea: ask two questions. Is it a number you can do arithmetic with? If so, can it take any value in a range (continuous) or only separate values like whole numbers (discrete)?"],"in":"variable description","out":"type of data"},"how":{"ordinary":"Ordinary level tests it on Paper 2 as a short part of a statistics question: tick the type of data collected and give a reason, for example that height is numerical and continuous."},"example":{"question":"A school collects data on its students. Classify each variable as categorical nominal, categorical ordinal, numerical discrete or numerical continuous. How many of the three are numerical?\n(i) Shoe size (whole and half sizes)\n(ii) Favourite subject\n(iii) Time taken to run 100 m","level":"ordinary","marks":10,"workedSolution":{"steps":[{"title":"Ask: is it a number?","say":"First ask if the data is a number you could add or average. If it is, it is **numerical**. If it is a label, it is **categorical**.","lines":[{"text":"Shoe size is a number. Time is a number. Favourite subject is a label."}]},{"title":"Sort the categorical one","say":"A label with no natural order is **nominal**. A label with an order, like small, medium, large, is **ordinal**.","lines":[{"text":"Favourite subject has no order, so it is categorical nominal."}]},{"title":"Sort the numerical ones","say":"Numerical data is **discrete** if it takes separate values you could list. It is **continuous** if any value in a range is possible.","lines":[{"text":"Shoe size: only $\\hl{1}{40}$, $\\hl{1}{40.5}$, $\\hl{1}{41}$, and so on. Separate values, so numerical discrete."},{"text":"Time: any value like $\\hl{1}{12.4}$ or $\\hl{1}{12.43}$ seconds is possible, so numerical continuous."}]},{"title":"Count the numerical ones","say":"Shoe size and time are numerical. Favourite subject is not.","lines":[{"tex":"\\text{numerical} &= 1 + 1 = 2","sym":"Eq(n,1+1)","new":true}]}],"finalAnswer":"\\text{(i) numerical discrete; (ii) categorical nominal; (iii) numerical continuous; } 2 \\text{ numerical}"},"finalSym":"2","answerSym":"1+1"},"graph":null,"diagram":null,"tips":{"higher":[],"ordinary":[{"tip":"Give a reason as well as ticking a box. Say that height is a number that can take an infinity of values, so it is continuous.","sources":[{"part":"maths-pp-2015-ordinary-p2-q9#(a)","quote":"can take an infinity of values"}]}]}}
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
- Skill ids this lesson may name: `stat-data-types`, `stat-averages`.
- Exam parts the bank tags to these skills (36; `id#part (primary skill)`; choose one on-spec, different from the worked example):
  maths-pp-2015-ordinary-p2-q9#(a) (stat-data-types); maths-pp-2015-ordinary-p2-q9#(b)(iii) (stat-averages); maths-pp-2016-ordinary-p2-q5#(a) (stat-averages); maths-pp-2016-ordinary-p2-q5#(b) (stat-averages); maths-pp-2017-ordinary-p2-q9#(a)(i) (stat-data-types); maths-pp-2017-ordinary-p2-q9#(b)(ii) (stat-averages); maths-pp-2018-ordinary-p2-q7#(c) (stat-averages); maths-pp-2018-ordinary-p2-q7#(d)(i) (stat-averages); maths-pp-2018-ordinary-p2-q7#(d)(ii) (stat-averages); maths-pp-2018-ordinary-p2-q7#(e) (stat-sd); maths-pp-2019-higher-p1-q6#(a)(ii) (stat-averages); maths-pp-2019-ordinary-p2-q7#(b) (stat-averages); maths-pp-2019-ordinary-p2-q7#(c)(i) (stat-averages); maths-pp-2020-higher-p2-q8#(e) (stat-quartiles-iqr); maths-pp-2020-ordinary-p2-q8#(a)(ii) (stat-averages); maths-pp-2020-ordinary-p2-q8#(a)(iii) (stat-averages); maths-pp-2021-ordinary-p2-q7#(a)(iii) (stat-averages); maths-pp-2022-higher-p2-q8#(c) (stat-averages); maths-pp-2022-ordinary-p2-q3#(a)(i) (stat-averages); maths-pp-2022-ordinary-p2-q3#(a)(ii) (stat-averages); maths-pp-2022-ordinary-p2-q3#(a)(iii) (stat-averages); maths-pp-2023-higher-p2-q5#(a)(i), (ii), (iii) (stat-correlation-calc); maths-pp-2023-ordinary-p2-q4#(b) (stat-averages); maths-pp-2023-ordinary-p2-q9#(a)(ii) (stat-averages); maths-pp-2024-higher-p2-q1#(a)(i), (ii), (iii) (stat-averages); maths-pp-2024-ordinary-p2-q1#(a)(i), (ii) (stat-averages); maths-pp-2024-ordinary-p2-q1#(a)(iii) (stat-averages); maths-pp-2024-ordinary-p2-q1#(b) (stat-averages); maths-pp-2024-ordinary-p2-q7#(a)(ii) (stat-sd); maths-pp-2025-higher-p2-q4#(a)(i), (ii) (stat-quartiles-iqr); maths-pp-2025-ordinary-p2-q1#(a)(ii) (stat-sd); maths-pp-2025-ordinary-p2-q6#(b) (stat-averages); maths-pp-2026-higher-p2-q1#(a) (stat-quartiles-iqr); maths-pp-2026-ordinary-p2-q5#(a)(i) (stat-averages); maths-pp-2026-ordinary-p2-q5#(a)(ii), (iii) (stat-averages); maths-pp-2026-ordinary-p2-q9#(a)(i) (stat-sd)
- Visual ids: use a new prefix `<topic>-V<n>`; check `lessons/*-visuals.js` for clashes.

### Your output
Write `drafts/lessons/maths/maths-statistics-1-outline.md` once, to the outline format above, under 40 KB. Report teaching minutes against testing minutes, and say they are guesses.
