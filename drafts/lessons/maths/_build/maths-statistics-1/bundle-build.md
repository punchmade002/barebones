# Bundle: build stage for `maths-statistics-1`

Everything this stage needs is below, in a fixed order: 1 rules, 2 chapter evidence, 3 template lesson, 4 this lesson. Read nothing else.

# PART 1: RULES (LESSONS.md, cut by heading)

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
| `optional` | skipped once the student says they're short on time (user, 2026-12-14). Mark the least necessary teaching steps: never asked on a past paper, and nothing later needs them. Never on `intro`, `check-N`, `half`, `before`, `exam` or `close`. The outline reports the minutes with and without them. |

| Task | Fields | What happens |
|---|---|---|
| `next` | `label` (default "Continue"), `short` (optional: a second button, e.g. "I'm short on time", that turns on skipping; required on `intro` when any step is optional) | a button |
| `choice` | `prompt`, `options: [{ text, reply, right }]` | tap one; its hand-written reply shows. No model call. |
| `type` | `prompt`, `note` | the student types; Bear replies on Haiku using the note, tagged [right]/[partly]/[not yet] |
| `questions` | `title`, `questions` (an array of plain strings), `note` | answer boxes marked on Sonnet using the note |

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
answers. Essay subjects, where a 30-mark answer needs about 1,000 characters, can't run their long answers until
the box limit is changed. That is an open decision (§18).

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

# PART 2: CHAPTER EVIDENCE (`drafts/lessons/maths/maths22-evidence.md`)

(not repeated: the agreed outline names the exam part, its marks and its scheme wording)

# PART 3: TEMPLATE

Template lesson: `biology-genetic-code` (another subject's: this subject has no built lesson yet, so copy the shape, not the content).

Frame steps (intro, checks, half, before, exam, close), as built; copy their shape, not their words:

```js
    { id: "intro", title: "Genes and the genetic code", part: 1, say: "This lesson follows the DNA and RNA lesson. Today: how a gene decides what a living thing is like, and how a cell reads the genetic code to build a protein. Both come up on the Higher Level paper, and a real exam question is waiting at the end.\n\nIf you're short on time, tap the \"I'm short on time\" button and I'll skip six extra steps that the exam question at the end doesn't need.\n\nFirst, three quick questions on the last lesson so I know where to start. Nothing's marked, and a guess is fine.", task: { type: "next", label: "Go", short: "I'm short on time" } },
    { id: "check-1", title: "Quick check 1 of 3", unscored: true, part: 1, say: "What is one nucleotide made of?", task: { type: "choice", options: [
      { text: "A phosphate, a sugar and a base", right: true, reply: "Yes: a phosphate, a five-carbon sugar and a nitrogenous base. The order of the bases is what carries the code." },
      { text: "Just a base, like A or T", reply: "The base is only one part. A nucleotide is a phosphate, a five-carbon sugar and a base, joined together. The order of the bases is what carries the code." },
      { text: "A chain of amino acids", reply: "That's a protein. A nucleotide is a phosphate, a five-carbon sugar and a base. The order of the bases is what carries the code." },
    ] } },
    { id: "check-2", title: "Quick check 2 of 3", unscored: true, part: 1, say: "In DNA, which base pairs with adenine (A)?", task: { type: "choice", options: [
      { text: "Guanine (G)", reply: "A pairs with T, and C pairs with G. A and G are both big double-ringed bases, so a pair of them would be too wide to fit between the two strands. Pairing comes back in every part of the code." },
      { text: "Thymine (T)", right: true, reply: "Yes. A pairs with T, and C pairs with G: complementary base pairs. Pairing comes back in every part of the code." },
      { text: "Cytosine (C)", reply: "C pairs with G. A always pairs with T: complementary base pairs. Pairing comes back in every part of the code." },
    ] } },
    { id: "check-3", title: "Quick check 3 of 3", unscored: true, part: 1, say: "What does messenger RNA (mRNA) do?", task: { type: "choice", options: [
      { text: "Brings amino acids to the ribosome", reply: "That's transfer RNA (tRNA). mRNA carries a copy of a gene from the nucleus to a ribosome, where the protein is made. RNA also has U in place of T, and U pairs with A." },
      { text: "Forms part of the ribosome", reply: "That's ribosomal RNA (rRNA). mRNA carries a copy of a gene from the nucleus to a ribosome, where the protein is made. RNA also has U in place of T, and U pairs with A." },
      { text: "Carries a copy of a gene from the nucleus to a ribosome", right: true, reply: "Yes, and the ribosome is where the protein is made. RNA also has U in place of T, and U pairs with A." },
    ] } },

    // ── Teach A: genes, proteins and traits (bio10-s2) ──
    { id: "half", title: "Halfway", part: 1, milestone: "half", say: "That's the first half: how a gene decides a trait. The second half zooms in on the first link, from gene to protein. That's the genetic code, and a real exam question comes at the end.\n\nThe genetic code is Higher Level only. Take a break here if you want; the lesson will be waiting.", task: { type: "next", label: "Start the second half" } },

    // ── Teach B: the genetic code (bio10-s3, Higher Level only) ──
    { id: "before", title: "Four exam habits", part: 2, redo: true, say: "Last thing before a real exam question. Four habits.\n\n- \"Other than X\" in a question means X earns nothing. Give a different one.\n- Codon on mRNA, anticodon on tRNA, triplet on DNA. No T in RNA, no U in DNA.\n\n- Pair, don't copy: give each base its partner, letter by letter, then check the whole sequence. The 2022 scheme paid nothing unless every base was right.\n- Read every label on a picture before answering, and name exactly what is labelled.", task: { type: "next", label: "I'm ready" } },

    // ── Exam: 2026 HL Q5(c)-(g), 14 marks ──
    { id: "exam", title: "A real exam question", part: 2, say: "From the 2026 Higher Level paper, on protein synthesis: the stage where mRNA is read. Answer as you would in the exam: no notes, no hints from me until it's marked.", img: IMG_EXAM,
      task: { type: "questions", title: "2026 Higher Level, Q5: 14 marks", questions: [
        "(c) Name structure A, where this stage occurs in the cell. (3 marks)",
        "(d) The part labelled B is another type of RNA. Name this type of RNA. (3 marks)",
        "(e) Part B attaches to the mRNA at matching three-base sequences (such as GAG or CUG). What name is given to these three-base sequences of mRNA? (3 marks)",
        "(f) Part of the mRNA sequence above is CUA GUA ACA. Write the corresponding sequence of the gene (DNA) for this mRNA sequence. (3 marks)",
        "(g) What happens to the fully translated amino acid sequence to allow for the formation of a functional protein? (2 marks)",
      ],
        note: "Exam marking: 2026 HL Q5(c)-(g), out of 14. The scheme: (c) 3: 'Ribosome'. (d) 3: 'Transfer or t' (tRNA); mRNA or rRNA earn nothing. (e) 3: 'Codon or triplet': award triplet, because the scheme does; anticodon earns nothing. (f) 3: 'GAT CAT TGT'; spacing doesn't matter, but the scheme shows no part marks, so any wrong base is 0. CTA GTA ACA (the mRNA with T for U, copied instead of paired) is 0, and a U anywhere is 0. (g) 2: 'It folds (into the correct shape) or described'; words in brackets are optional, so 'it folds' gets the 2. Mark like an examiner, give the total out of 14, say what lost each mark." } },

    // ── Close ──
    { id: "close", title: "Wrap-up", unscored: true, part: 2, say: "At the start, you guessed why a bacterium can use a human gene. Now you know: almost every living thing reads genes with the same genetic code. You can also trace a gene to a trait, and decode a gene the way the marking scheme pays.", task: { type: "type", prompt: "One last one, not marked: one base in a gene changes. Give one way this can change the trait and one way it can change nothing, in one or two lines.",
      note: "Close. Model: the base sequence sets the amino-acid sequence, which sets the shape, the function and so the trait, so a change can give a different or non-working protein; but the code is degenerate, so a change that still codes for the same amino acid changes nothing. Reply in one or two lines, then say the lesson is done and that a quick re-check in a few days will make it stick." } },
```

Visuals API example (the start of `lessons/biology-genetic-code-visuals.js`: helpers, then the first picture):

```js
// Drawn diagrams for the genes and genetic code lesson (lessons/biology-genetic-code.js), shown in Bear's chat by id
// (bear-chat.js visualHtml). Pre-drawn and checked, never made by the model. The DNA symbol set is bear-chat.css's dna-
// classes: a base is a rectangle hanging off a backbone, its letter printed inside (purines A and G longer than
// pyrimidines T, C and U); an amino acid is a round bead; the reading window is an accent frame. Each entry has the
// picture and a line telling Bear what it shows.
(function () {
  "use strict";

  const T = (x, y, text, cls = "t", anchor = "middle") => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
  // A line with its head drawn as a triangle (no markers: their ids would clash between pictures).
  function A(x1, y1, x2, y2, cls = "arr-ink", head = 7) {
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - head * Math.cos(a), by = y2 - head * Math.sin(a);
    const px = (head * 0.6) * Math.sin(a), py = (head * 0.6) * Math.cos(a);
    return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"/>` +
      `<polygon class="${cls}-h" points="${x2},${y2} ${(bx + px).toFixed(1)},${(by - py).toFixed(1)} ${(bx - px).toFixed(1)},${(by + py).toFixed(1)}"/>`;
  }
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  // A piece on the move (bear-chat.css .trav), drawn as an extra copy: the still drawing carries the meaning without it.
  const move = (dx, dy, delay = 0, dur = 2.6, extra = "") => `style="--dx:${dx}px;--dy:${dy}px;animation-delay:${delay}s;animation-duration:${dur}s${extra}"`;

  // One base off a backbone at y: hanging down (dir 1) or standing up (dir -1). "?" is an unknown base.
  function B(x, y, L, dir = 1, w = 14, long = 22, short = 15) {
    const h = L === "?" ? (long + short) / 2 : /[AG]/.test(L) ? long : short, top = dir > 0 ? y : y - h;
    return `<rect class="dna-b ${L === "?" ? "n" : L.toLowerCase()}" x="${x}" y="${top}" width="${w}" height="${h}" rx="2"/>` +
      T(x + w / 2, dir > 0 ? y + 12 : y - 4, L);
  }
  // A strand: its backbone at y and a base every pitch px from x; a space in seq adds gap px between codons.
  function strand(x, y, seq, { dir = 1, pitch = 15, gap = 0, w = 14, long, short } = {}) {
    let s = "", cx = x;
    const xs = [];
    for (const ch of seq) {
      if (ch === " ") { cx += gap; continue; }
      s += B(cx, y, ch, dir, w, long, short);
      xs.push(cx);
      cx += pitch;
    }
    const end = xs[xs.length - 1] + w;
    return { svg: `<line class="dna-cov" x1="${x - 3}" y1="${y}" x2="${end + 3}" y2="${y}"/>` + s, xs, end };
  }
  const AA = (x, y, r = 6) => `<circle class="dna-aa" cx="${x}" cy="${y}" r="${r}"/>`;
  const beads = (x, y, n, step = 12, r = 5.5) => Array.from({ length: n }, (_, i) => AA(x + i * step, y, r)).join("");
  const node = (cx, y, text, w = 96) => `<rect class="box" x="${cx - w / 2}" y="${y}" width="${w}" height="28" rx="8"/>${T(cx, y + 18, text)}`;
  const bacterium = (x, y, w = 80, h = 36) => `<rect class="box" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}"/>` +
    `<ellipse class="dna-cov" cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2 - 14}" ry="${h / 2 - 9}"/>`;

  // V1: the hook. A human gene goes into a bacterium, and human insulin comes out.
  const V1 = svg(320, 180, "The hook. Left, a human cell with its nucleus; in the nucleus a DNA strand with one gene marked, labelled human insulin gene. An arrow carries a copy of that gene to a bacterium on the right, with a big question mark over the bacterium; the marked gene now sits in the bacterium's DNA loop. A chain of 5 amino-acid beads leaves the bacterium, labelled human insulin.", `
    <circle class="box" cx="62" cy="108" r="50"/><circle class="box" cx="62" cy="108" r="24"/>
    ${T(62, 16, "human insulin gene", "t m")}${A(62, 22, 62, 99)}
    <line class="dna-cov" x1="42" y1="108" x2="82" y2="108"/><rect class="dna-hi" x="54" y="102" width="16" height="12" rx="2"/>
    ${T(62, 174, "human cell", "t m")}
    ${A(118, 108, 156, 108)}
    <rect class="dna-hi trav" x="54" y="102" width="16" height="12" rx="2" ${move(140, -6)}/>
    ${bacterium(162, 90)}<rect class="dna-hi" x="194" y="93" width="16" height="10" rx="2"/>
    ${T(202, 144, "bacterium", "t m")}${T(202, 80, "?", "t q")}
    ${beads(254, 108, 5)}${T(278, 90, "human insulin", "t m")}`);

  // V2: gene to protein to trait. Frame 1 the gene on its chromosome; 2 the chain; 3 albinism written under it.
  function V2(frame) {
    const chrom = `${T(160, 14, "a chromosome carries many genes", "t m")}
      <rect class="box" x="20" y="22" width="280" height="24" rx="12"/>
      ${[60, 100, 150, 190, 230, 265].map((x) => `<line class="arr-ink" x1="${x}" y1="24" x2="${x}" y2="44"/>`).join("")}
      <rect class="dna-hi" x="100" y="22" width="50" height="24"/>
      ${T(125, 62, "one gene: a section of DNA,", "t m")}${T(125, 76, "the code for one protein", "t m")}`;
    if (frame === 1) return svg(320, 86, "A chromosome drawn as a long bar divided into 7 bands, each band a gene; one band is marked and labelled one gene: a section of DNA, the code for one protein. Above it: a chromosome carries many genes.", chrom);
    const chain = `
      ${node(56, 96, "gene (DNA)")}${A(104, 110, 112, 110)}${node(160, 96, "mRNA")}${A(208, 110, 216, 110)}${node(264, 96, "amino acids")}
      ${T(160, 138, "to a ribosome", "t m")}
      ${A(264, 124, 264, 158)}${T(272, 145, "folds", "t m", "start")}
      ${node(264, 160, "folded shape")}${A(216, 174, 208, 174)}${node(160, 160, "function")}${A(112, 174, 104, 174)}${node(56, 160, "trait")}`;
    if (frame === 2) return svg(320, 196, "The chromosome with one gene marked, and under it the chain in 6 boxes with arrows: gene (DNA), then mRNA (to a ribosome), then amino acids, which fold into a folded shape, which gives the function, which gives the trait.", chrom + chain);
    return svg(320, 266, "The chain gene (DNA), mRNA, amino acids, folded shape, function, trait, with albinism written under it: the tyrosinase gene; the folded shape is tyrosinase, an enzyme; its function is to make melanin, a pigment, not a protein; the trait is skin colour. At the bottom: two non-working copies give no working enzyme, little melanin and very pale skin.", chrom + chain + `
```

# PART 4: THIS LESSON, `maths-statistics-1`

### Where it sits
Subject maths, chapter maths22, Statistics lesson 1 of 7 (`drafts/lessons/maths/series.json`). Registry title: Statistics 1: Types of data and averages.

### Series entry
```json
{"n":1,"title":"Types of data and averages","skills":["stat-data-types","stat-averages"]}
```

## The agreed outline: its step section

## The steps
Ids follow §5. `E1b` is new, inserted after `E1`; the `b` keeps the unsplit ids (and so the four logs) valid, and it can
be renumbered at build, since nothing has shipped (§5). Choice steps have exactly 3 options; **(right)** marks the right
one. Scored choices: A1, A2, A3, A5, B4b, B5 (6). Right answers sit in position 1 twice (A3, B4b), position 2 twice (A1,
A5) and position 3 twice (A2, B5): none holds more than half (§9). Each step gives its model answer first, then the
question. Every typed note also carries "Accept x, * or / for the signs" (decision 14); it is left out below to save
space.

**Which numbers each step uses**, so no question repeats another or its picture: hook and B1 worked, families 0, 1, 2,
2, 3; B1 question 3, 5, 6, 6, 9, 10; B2 worked 9, 3, 7, 4, 7, 6, 5, question 14, 9, 21, 6, 17; B3 worked 4, 10, 7, 2, 9,
6, half-done 26, 15, 30, 12, 15, 21, 22, 18; B4 picture 2, 6, 2, 9, 2, 6, question 4, 9, 2, 9, 5, 1, 9; B4b question 12,
30, 7, 25, 18, picture 4, 8, 15, 5, 13; V8 11 heights; B6 worked 30 students' marks, question 500 girls; `round-1` 2, 4,
4, 5, 10 and 11, 3, 8, 6, 14, 9 and 5, 8, 2, 8, 5, 8, 1 and 41, 18, 33, 52, 26, 47; E1 worked four numbers with mean 15,
half-done 2024 OL Q1(b); E1b worked 3, 4, 8, 10, 10, half-done 4, 4, 7, d, 14; exam 2025 OL Q6(b), Eoin's five numbers;
`close` families 0, 1, 1, 2, 3, 4.

### Part 1: types of data, and the averages of a list

**`intro`** (0.5 min, teaching, next "Go", `short` "I'm short on time"). What the lesson is: the kinds of data, then the
three averages, mean, median and mode, of a list; the range of a list;
and how to work backwards from a given mean. Why: `stat-averages` is on the Ordinary Level Paper 2 every year 2015-2026, and
on the Higher papers in 7 of those 12 years (3 as the main skill) (`skill-tags.json`, counted 2026-12-14); every later
statistics lesson uses the mean and the median. "Have your copybook, a pen and a calculator ready." "Nothing's marked,
and a guess is fine."

**Opening check** (1.5 min, 3 unscored choices). Prerequisites only, never the lesson's own ideas. A wrong reply teaches
the basic in one or two lines and says why that option fails. Each check's three replies end on the same sentence, word
for word.
- **`check-1`** (`num-order-operations`, the one prerequisite `skills.json` lists). Model: 22. Question: "Calculate 2 × 5
  + 3 × 4. Pick one." 52; 22 **(right)**; 64.
  - 52 works left to right ((10 + 3) × 4). Multiply before you add: 10 + 12 = 22.
  - 64 adds 5 + 3 first. There are no brackets, so multiply first: 10 + 12 = 22.
  - Closing sentence: "Getting this order right matters in every working line today."
- **`check-2`** (`fin-estimate`, rounding; 2023 OL Q4(b) asks for 2 decimal places and its scheme takes a mark for wrong
  rounding, read). Model: 4.08. Question: "Round 4.0837 to 2 decimal places. Pick one." 4.08 **(right)**; 4.09; 4.1.
  - 4.09 rounds up, but the third decimal place is 3, less than 5, so keep 4.08.
  - 4.1 has 1 decimal place, not 2. Keep two digits after the point: 4.08.
  - Closing: "Exam questions often say how many decimal places, and the wrong number costs a mark."
- **`check-3`** (`eq-linear`, a one-step equation; needed in E1, E1b and the exam, not a listed prerequisite, as
  Probability 1's remainders check). Model: 16. Question: "Solve 34 + t = 50. Pick one." 16 **(right)**; 84; 1.47.
  - 84 adds 34. To undo "+ 34", take 34 away: t = 50 − 34 = 16.
  - 1.47 divides 50 by 34. t is added to 34, so subtract: 16.
  - Closing: "You'll solve one like this near the end."
- Branches (**not built**; the player runs straight through): check-1 wrong, E1 adds a line on the brackets in its
  first line; check-3 wrong, E1 adds a line.

**`A0` The mean number of children** (1 min, teaching, unscored typed, `stat1-V1` f1). The hook. Five families have 0,
1, 2, 2 and 3 children. Every family has a whole number of children. The mean, the median and the mode are three ways to
give the typical value of data like this. This lesson teaches all three, and how to tell what kind of data it is.
- Model (taught in B1): a decimal: 0 + 1 + 2 + 2 + 3 = 8, and 8 ÷ 5 = 1.6.
- Prompt: "Five families have 0, 1, 2, 2 and 3 children. Is the mean (the average) number of children per family a
  whole number or a decimal? Write one of the two. A guess is fine."
- Note: "Hook, not marked. Model: a decimal, 1.6 (8 children ÷ 5 families), taught later. Read what they wrote, don't
  teach yet. Quote a reason back only if they gave one. 1-2 lines."
- Answered in A3 (what kind of data: counted, so numerical discrete), in B1 (the mean, 1.6) and again in `close`.

#### Teach A: types of data (`stat-data-types`)

**`A1` Numbers or labels** (0.5 min, teaching, choice, `stat1-V2`; pack `stat-data-types` "what": "Is it a number you
can do arithmetic with?"; syllabus 1.4, Foundation level table: "categorical: nominal or ordinal; numerical: discrete
or continuous"; on types of data, the OL/HL 1.4 table lists only "work with different types of bivariate data", and
assumes the Junior Certificate content; the OL/HL evidence is 2015 OL Q9(a), which asks the four types). Data is
**numerical** when each answer is an amount you could add up or average: goals, height, age. It is **categorical** when
each answer is a label: eye colour, county. A number used as a name, like a jersey number, is a label: the average of
jersey numbers means nothing.
- Model: the number of brothers and sisters. (No option is named in `say` or drawn in `stat1-V2`.)
- Question: "Which of these is numerical data? Pick one." A student's favourite band; the number of brothers and
  sisters a student has **(right)**; a student's phone number.
- Replies: "A favourite band is a label, so it's categorical. The number of brothers and sisters is an amount you can
  add up and average, so that one is numerical." "A phone number is a number used as a name: adding or averaging phone
  numbers means nothing, so it's categorical. The number of brothers and sisters is numerical: you can add it up."
  Right: "Yes. You can add up brothers and sisters and find an average, so it's numerical."

**`A2` Labels with an order** (0.5 min, teaching, choice, `stat1-V3`; pack "A label with no natural order is nominal. A
label with an order, like small, medium, large, is ordinal"). Categorical data comes in two kinds. **Ordinal**: the
labels have a natural order (small, medium, large). **Nominal**: they have none (red, blue, green; Cork, Mayo).
- Model: the film rating. (No option is named in `say` or drawn in `stat1-V3`.)
- Question: "Which of these is categorical ordinal data? Pick one." A student's type of pet; the way a student gets to
  school: walk, bus or car; a film rating: poor, fair or good **(right)**.
- Replies: "Types of pet have no natural order, so that's nominal. Poor, fair and good do have an order, so the film
  rating is ordinal." "Walk, bus and car have no natural order: nominal. The film rating is ordinal: poor comes before
  fair, and fair before good." Right: "Yes. Poor, fair and good go in an order, so it's ordinal."

**`A3` Separate values or any value** (0.5 min, teaching, choice, `stat1-V4` f1; pack "discrete if it takes separate values you
could list … continuous if any value in a range is possible"; pack more "Numerical continuous data is measured"; 2015 OL
Q9(a) scheme: height "can take an infinity of values between any two consecutive whole numbers", read). Numerical data
comes in two kinds too. **Discrete**: only separate values you could list, usually because it is counted (goals, pets).
The number of children in a family, from the start, is counted: numerical discrete. **Continuous**: any value in a range
is possible, usually because it is measured (time, mass, length). Separate values or any value in a range is the test;
counted or measured is the usual sign. Trap, by name: discrete doesn't mean "whole numbers only". Shoe sizes 40, 40.5,
41 are separate values you could list, with nothing allowed between them, so shoe size is discrete (pack example).
- Model: the length of a leaf. (No option is named in `say` or drawn in `stat1-V4` f1.)
- Question: "Which of these is numerical continuous data? Pick one." The length of a leaf, in cm **(right)**; the number
  of cars in a car park; the number of pages in a book.
- Replies: "Cars are counted, so only separate values (40 or 41, never 40.6): discrete. A leaf's length is measured,
  and any value like 6.37 cm is possible, so that one is continuous." "Pages are counted: separate values you could
  list, so discrete. A leaf's length is measured, so it's continuous." Right: "Yes. Length is measured, and any value in
  a range is possible."

**`A4` Tick, then explain** (1 min, teaching, worked then half-done typed, `stat1-V4` f2; 2015 OL Q9(a), scale 5C (0, 3,
4, 5): Low Partial "Tick in Numerical Continuous with no explanation", High Partial "A tick and an incomplete
explanation", read; pack tip "a correct choice with no reason earns only part of the marks"). On the paper this comes as
"Tick one box … Explain your choice." The tick alone earns only low partial credit: the reason earns the rest. Worked,
thinking aloud, on height: "Numerical continuous. Height is a number and can take an infinity of values between any two
consecutive whole numbers (it is measured)." (That is the 2015 OL Q9(a) scheme's own sentence, read, with "(it is
measured)" added. The part is already walked in the pack; it is used here as the worked case, never as a question.) Half-done: Bear gives the type; the student writes the reason.
- Model: the number of messages is counted, so it takes separate values you could list (12, 13, 14), not any value in a
  range.
- Prompt: "The number of text messages each student sent yesterday is numerical discrete data. Explain why it is
  numerical discrete: say what kind of values the number of messages can take. One line."
- Note: "Half-done. Model: messages are counted, so they take separate values you could list (12, 13, 14), not any value
  in a range. 'It is counted' or 'you can't send part of a message' is right. If they only say 'it's a number', it's partly: that makes it numerical, not discrete; ask whether it
  takes separate values or any value in a range. If 'because it's a whole number', it's partly: say separate values you
  could list. 1 line."

**`A5` One value or two** (0.5 min, teaching, choice, `stat1-V5`, **optional**; `skills.json` `stat-data-types` output
"univariate/bivariate"; syllabus 1.6 "describe the sample (both univariate and bivariate data)"). **Univariate** data
records one value for each person or thing (the heights of a class). **Bivariate** data records two values for each,
kept in pairs (the height and arm span of each student). Bivariate data is what scatter plots show (Statistics 7). No
tagged past part asks this, and nothing later in this lesson needs it.
- Model: the age and the price of each car. (No option is named in `say` or drawn in `stat1-V5`.)
- Question: "Which of these is bivariate data? Pick one." The weights of 30 dogs; the age and the price of each of 30
  used cars **(right)**; the favourite colours of 30 students.
- Replies: "The weights are one value for each dog, so univariate. The cars have two values each, age and price, kept in
  pairs: that one is bivariate." "Colours are one value for each student (and categorical): univariate. The cars, with
  an age and a price each, are bivariate." Right: "Yes. Two values for each car, kept in pairs."

#### Teach B: mean, median, mode and range of a list (`stat-averages`)

**`B1` The mean** (1 min, teaching, worked then typed alone, `stat1-V1` f2; pack "what": "the mean shares the total out
equally"). The mean is the total shared out equally: add all the values, then divide by how many there are. The hook:
0 + 1 + 2 + 2 + 3 = 8 children, 8 ÷ 5 = 1.6. No family has 1.6 children. The mean doesn't have to be one of the values,
or a whole number, even for counted data, so don't round it unless the question asks. Every value counts, repeats
included.
- Model: total 39; mean 39 ÷ 6 = 6.5.
- Prompt: "Find the mean of 3, 5, 6, 6, 9 and 10. Give the total, then the mean."
- Note: "Model: 3 + 5 + 6 + 6 + 9 + 10 = 39; 39 ÷ 6 = 6.5. If 7.8, they divided by 5: count the values, there are 6. If
  6.6, they left out the second 6: every value counts. If 7 or 6, they rounded: the mean can be a decimal. 1 line."

**`B2` The median: an odd number of values** (1 min, teaching, worked then typed alone, `stat1-V6` f1; pack "what": "the
median is the middle value once the data is in order"; 2024 OL Q1(a)(i)-(ii) scheme lists "Order of scores" as the
first of three items, read). Put the values in order, smallest to largest, first. A repeated value stays in every time
it appears. With an odd number of values, the median is the one in the middle: for n values it is at position
(n + 1) ÷ 2. Worked: 9, 3, 7, 4, 7, 6, 5 in order is 3, 4, 5, 6, 7, 7, 9; (7 + 1) ÷ 2 = 4, the 4th value, 6, with 3
values before it and 3 after it in the ordered row. Trap, by name: (n + 1) ÷ 2 gives the position, not the median.
- Model: in order 6, 9, 14, 17, 21; the 3rd value, 14.
- Prompt: "Find the median of 14, 9, 21, 6 and 17. Give the ordered list, then the median."
- Note: "Model: 6, 9, 14, 17, 21; (5 + 1) ÷ 2 = 3, the 3rd value, 14. If 21, they took the middle of the unordered list:
  confront it, order first. If 3, they gave the position, not the value. 1 line."

**`B3` The median: an even number of values** (1 min, teaching, worked then half-done typed, `stat1-V6` f2; same pack
line). With an even number there is no single middle value. (n + 1) ÷ 2 then gives a half, like 3.5: the median is
halfway between the two values either side of that position. Add them and halve. Worked: 4, 10, 7, 2, 9, 6 in order is
2, 4, 6, 7, 9, 10; (6 + 1) ÷ 2 = 3.5, so halfway between the 3rd and 4th values, (6 + 7) ÷ 2 = 6.5. Half-done: Bear
gives the count and the position; the student orders and finds the middle two.
- Model: 12, 15, 15, 18, 21, 22, 26, 30; the 4th and 5th are 18 and 21; (18 + 21) ÷ 2 = 19.5.
- Prompt: "These 8 values are not in order: 26, 15, 30, 12, 15, 21, 22, 18. (8 + 1) ÷ 2 = 4.5, so the median is halfway
  between the 4th and 5th values. Put the values in order, then give the median."
- Note: "Half-done, invented. Model: 12, 15, 15, 18, 21, 22, 26, 30; (18 + 21) ÷ 2 = 19.5. If 21, check their list: both
  15s stay in. If 18, confront it: halfway between the middle two. If 4.5, that's the position, not the value. If 13.5,
  they took the middle two of the unordered list (12 and 15): order first. 1 line."

**`B4` The mode** (1 min, teaching, worked then typed alone, `stat1-V7` f1; pack "what": "the mode is the value that
turns up most"). The mode is the value that appears most often. The mode is the value, not how many times it appears.
In the hook, 2 children (two families had 2). The three names, once more: the mean shares out, the median is the middle,
the mode is the most common.
- Model: 9 (it appears three times).
- Prompt: "Find the mode of 4, 9, 2, 9, 5, 1, 9. Give a number."
- Note: "Model: 9, which appears 3 times. If 3, that's how often, not the value: the mode is 9. If 5, that's the
  median, the middle. If 5.57 or 5.6, that's the mean. The mode is the most common value. 1 line."

**`B4b` The range** (0.5 min, teaching, choice, `stat1-V14`; `maths-content.js` maths22 "Range = max − min"; the range
is on 10 OL/HL parts, 7 OL papers and 3 HL (listed in "What this version settles"); syllabus 1.6's "variability –
range" is in the Foundation level table only, so it is not cited as OL/HL evidence; 2024 OL Q1(a)(iii) scheme "X = 36, Range = 61, 36 + 61 = 97", 5C (0, 2, 3, 5), read; trap from `maths-exam-info.js`
line 330, "Writing the range as an interval 54 to 85 instead of 31", and the 2026 HL Q1(a) scheme's "Apply a * once
if the range and/or the IQR are given as an interval instead of a value", read). The range is not an average: it says how spread
out the values are. The range is the largest value minus the smallest. It is one number, never an interval like "from
4 to 15". (Statistics 5 measures spread in other ways.)
- Model: 23. (`stat1-V14` uses different numbers.)
- Question: "Find the range of 12, 30, 7, 25 and 18. Pick one." 23 **(right)**; 7 to 30; 18.
- Replies: "7 to 30 gives the smallest and the largest, but the range is one number: 30 − 7 = 23." "18 is the median,
  the middle of 7, 12, 18, 25, 30. The range is the largest minus the smallest: 30 − 7 = 23." Right: "Yes. The largest
  minus the smallest, 30 − 7 = 23: one number."
- Checked: range 23, median 18.

**`B5` Which average fits labels** (0.5 min, teaching, choice, `stat1-V7` f2). For categorical nominal data the mode is
the only average: you can find the most common favourite subject, but you can't add subjects for a mean or put them in
order for a median.
- Model: the mode. (`say` and `stat1-V7` f2 use favourite subjects; the question uses a different nominal case.)
- Question: "A class records the county each student was born in. Which average can be found for this data? Pick one."
  The mean; the median; the mode **(right)**.
- Replies: "The mean needs you to add the values, and you can't add counties. The mode can be found: the most common
  county." "The median needs the values in order, and counties have no order. The mode can be found: the most common
  county." Right: "Yes. The most common county is the mode."

**`B6` What the median tells you** (2.5 min at 0.5 a mark, teaching, worked sentence then a real part alone, `stat1-V8`;
2015 OL Q9(b)(iii) model answer "250 girls are 164·5 cm tall or taller and 250 girls are 164·5 cm tall or shorter",
read; 2024 OL Q1(a)(ii) scheme "Explanation: Half the students scored more than 74 and half scored less", read; learn tip
B76 "The explanation is a mark of its own"). The median is the middle of the ordered list: as many values come before
it as after it. Count places in the list: a repeated value takes a place each time it appears. When a question asks what the median means, name both halves, with the number and the people in the
question. Worked, on a different case: "The median mark of 30 students is 62. This means half the students, 15, scored
62 or more, and half, 15, scored 62 or less." Then 2015 OL Q9(b)(iii), quoted in full without its crop
(`exam-images/maths/2015/ordinary-p2-q9-b.webp` also prints the table and (i), (ii)). Bear says this is a real Ordinary
Level part, to try alone.
- Model (scheme): 250 girls are 164.5 cm tall or taller and 250 girls are 164.5 cm tall or shorter.
- Prompt (the paper's facts, then its question): "A sample of 500 girls had their heights measured. 2015 Ordinary Level
  Q9(b)(iii): The median height of the girls in the sample is 164.5 cm. Explain what this means in the context of the
  heights of the 500 girls. One or two lines."
- Note: "Done alone, 2015 OL Q9(b)(iii), 5 marks, scale 5B (0, 3, 5). Model: 250 girls are 164.5 cm tall or taller and
  250 are 164.5 cm tall or shorter. Full credit: indicates the middle of the sample. Partial credit (3): an incomplete
  explanation, e.g. 'Half are tall'. If 'the average height', confront it: say what is on each side of 164.5 cm. Help
  one step at a time, never the whole answer. 2 lines."
- Scale read from `exam-images/maths/2015/ordinary-p2-q9-ms-4.webp`: "(b)(iii) Scale 5B (0, 3, 5). Partial credit:
  Presents an incomplete explanation e.g. 'Half are tall'. Full Credit: Indicates 'middle' of the sample." Model answer
  from `ordinary-p2-q9-ms-1.webp` (both read).

**`round-1` Marked round 1** (2 min, practice, Sonnet; box title "Round 1"; invented, so no marks shown; 5 questions,
the §11 limit). Copybook first; type the answers.
1. "Classify the mass of a newborn baby as categorical nominal, categorical ordinal, numerical discrete or numerical
   continuous, and give a reason in one line." Model: numerical continuous: mass is measured and can take any value in a
   range, like 3.45 kg.
2. "Find the mean of 2, 4, 4, 5 and 10. Give a number." Model: 25 ÷ 5 = 5.
3. "Find the median of 11, 3, 8, 6, 14 and 9. Give a number." Model: in order 3, 6, 8, 9, 11, 14; (8 + 9) ÷ 2 = 8.5.
4. "Find the mode of 5, 8, 2, 8, 5, 8 and 1. Give a number." Model: 8 (three times).
5. "Find the range of 41, 18, 33, 52, 26 and 47. Give a number." Model: 52 − 18 = 34.
- Note traps as conditions: "If question 1 has the type with no reason, it's partly. If question 3 is 7, they took the
  middle two of the unordered list (8 and 6): confront it, order first. If question 3 is 8 or 9, halfway between the
  middle two. If question 3 is 3.5, that's the position. If question 4 is 3, they gave how often, not the value. If
  question 5 is '18 to 52', the range is one number: 34. If 52, that's the largest value: take away the smallest." Ends
  "Mark each right, partly or wrong, and fix what's wrong."

**Fix reserve, Part 1** (2 min, teaching): one fix by the rule below.

**`half`** (0.5 min, `milestone: "half"`, "Start the second half"). That's the kinds of data, the three averages of a list and
the range. The second half works backwards from a given mean, finds a list of numbers from its
averages and range, and ends on a real Ordinary Level question.

### Part 2: working backwards from a given mean

#### Teach E: working backwards from a given average (`stat-averages`)

**`E1` From a mean back to a total** (5 min at 0.5 a mark, teaching, worked then half-done typed, `stat1-V11`; pack
`how.ordinary` "a missing value from a given mean"; 2024 OL Q1(b), scale 10C (0, 4, 5, 10), read). If the mean is
total ÷ how many, then total = mean × how many. Worked: four numbers have a mean of 15, so they add to 4 × 15 = 60; three
of them are 10, 12 and 20, which add to 42; the fourth is 60 − 42 = 18. Trap, by name: the mean is not one of the
values, and averaging the known numbers gives nothing. Use mean × how many. Half-done, on a real Ordinary Level part:
Bear writes the mean as total ÷ how many, "(15 + 16 + 19 + t + 26) ÷ 5 = 19.6". One tap says that this first line alone,
the formula with every number in, is worth 5 of the 10 marks on this part's scheme.
- Model: 19.6 × 5 = 98; 15 + 16 + 19 + 26 = 76; 76 + t = 98; t = 22.
- Prompt (the paper's facts, then its question): "Five students' scores were 15, 16, 19, t and 26, where t ∈ N (t is a
  natural number: 1, 2, 3 and so on). 2024 Ordinary Level Q1(b): The mean of the five scores is 19.6. Work out the value
  of t. The first line is (15 + 16 + 19 + t + 26) ÷ 5 = 19.6. Type the total of the five scores, then t."
- Note: "Half-done, 2024 OL Q1(b), 10 marks, scale 10C (0, 4, 5, 10). Model: total 19.6 × 5 = 98; the four known scores
  add to 76; t = 98 − 76 = 22. Bear's line is High Partial (5); 98 and t = 22 complete it to 10. If wrong, ask for their total of the five scores. If 19, they averaged the four
  known scores: confront it, the mean gives the total, 19.6 × 5. If 3.92 or 4, they divided by 5 instead of multiplying.
  Help one step at a time. 1 line."
- Scale read from `exam-images/maths/2024/ordinary-p2-q1-ms-1.webp`; question from `ordinary-p2-q1-2.webp`.

**`E1b` Find the numbers from their averages and range** (1 min, teaching, worked then half-done typed, `stat1-V15`; new in the
split, unreviewed; pack `stat-averages` "what": "the mode is the value that turns up most"; `maths-content.js` maths22
"Range = max − min"; E1's total = mean × how many; B2's median of an odd count). Some questions give the averages and the
range, and ask for the values. Write the values in order as blanks, then use one fact at a time. The median of five
values is the 3rd. The mode turns up most, so at least twice: it fills at least two places on its side of the median,
the 1st and 2nd if it is below the median, the 4th and 5th if it is above. The range is the largest minus the smallest,
so it works backwards too: the largest is the smallest + the range. The mean gives the total, mean × how many. Worked: five whole numbers, smallest to largest, have a median of 8, a mode of 10 and a mean of 7, and the
smallest is 3. The 3rd is 8. 10 must appear at least twice, and it is above 8, so the 4th and 5th are 10. The total is
5 × 7 = 35, so the 2nd is 35 − 3 − 8 − 10 − 10 = 4. The numbers: 3, 4, 8, 10, 10. Half-done, with the mode below the
median and no mean: Bear gives three facts and says the 4th number isn't fixed; the student places the median, the
mode and the largest. (The mean was practised in the worked case and in E1.)
- Model: 1st and 2nd 4, 3rd 7, 5th 4 + 10 = 14 (the 4th is any whole number from 8 to 13).
- Prompt: "Five whole numbers, written from smallest to largest, have a median of 7, a mode of 4 and a range of 10.
  The 4th number can't be found from these facts. Give the 1st, 2nd, 3rd and 5th numbers."
- Note: "Half-done, invented. Model: 4, 4, 7, then the 5th is 4 + 10 = 14; the 4th is any whole number from 8 to 13.
  The mode 4 is below the median 7, so the two 4s are the 1st and 2nd. If the 4s are 4th and 5th, the list is out of
  order: 4 is below 7. If the 5th is 10, they gave the range: the largest is the smallest + the range, 4 + 10 = 14. If
  the 3rd is 4, the median is the 3rd: 7. Help one step at a time. 1 line."
- Checked by script: 3, 4, 8, 10, 10 has median 8, mode 10 and mean 7; the half-done's facts fit exactly 4, 4, 7, d,
  14 with d from 8 to 13 (whole numbers 0-40 searched), so its four asked numbers are fixed.

**`before` Habits for the paper** (0.5 min, teaching, `redo: true`, next "I'm ready"). Missed taps come back first. Five
taps: the unsplit lesson's taps 1-4 word for word, and tap 5, new in the split review (word counts by script, each
under §7's 60):
- Tap 1, the median (56 words): "Order the values before you find a median, repeats included. Ordering is one of the
  three things marked when a median is asked for (2024 Ordinary Level Q1(a)). To explain a median, use the question's
  people and numbers. The median is the middle of the ordered list: as many values come before it as after it."
- Tap 2, mode and range (27 words): "The mode is a value, never a frequency. The range is one number, the largest value
  minus the smallest, never an interval like 'from 4 to 15'."
- Tap 3, the working line (55 words): "Write total ÷ how many with every number in before you work it out. That line earns
  high partial credit if the arithmetic slips (2023 and 2024 Ordinary Level). A right answer with no working doesn't
  always earn full marks: on 2025 Higher Level Q4(c) it earned 3 of 10. So always write the line."
- Tap 4, the rest (31 words): "Round exactly as asked: wrong rounding costs a mark. A given mean gives you a total, mean ×
  how many. Work in your copybook; in the box, type the key lines."
- Tap 5, a list from its facts (new in the split review, 58 words): "When a question gives the median, mode, range or
  mean and asks for the values, write the values in order as blanks and fill one fact at a time: the median is the
  middle place, the mode fills at least two places, the largest is the smallest plus the range, and the total is
  mean × how many."
- (The unsplit tap 5, the booklet habit, is not here: the booklet's mean lines are printed only on `stat1-V9` f1, which is
  now in Statistics 2, so this lesson would point to a line it never showed. Open decision 13.)

**`exam` A real exam question** (5 min, exam, Sonnet, img `stat1-2025-q6b.webp`). See "The exam".

**`close` Back to the families** (1 min, unscored typed). At the start, whether the mean of 0, 1, 2, 2 and 3 children
was a whole number was a guess; now it is 1.6. A fresh case:
- Model: mean 11 ÷ 6 = 1.83 (to 2 decimal places); median (1 + 2) ÷ 2 = 1.5. No family has either number of children.
- Prompt: "Six families have 0, 1, 1, 2, 3 and 4 children. Find the mean number of children per family, correct to 2
  decimal places, and the median."
- Note: "Close, not marked. Model: mean 11 ÷ 6 = 1.83; median halfway between the 3rd and 4th, (1 + 2) ÷ 2 = 1.5. If
  the mean is rounded to 2, say the mean can be a decimal. If the median is 1 or 2, halfway between the middle two.
  2 lines." Then "A quick re-check in a few days will make it stick." (art. 6)

## The agreed outline: its visuals list

## Visuals (drawn for this lesson; none exist yet)
Pre-drawn SVG, never generated (art. 4). Prefix `stat1-` for visual ids (0 hits in `lessons/` and `bear-chat.css`,
checked); Statistics 2 keeps the `stat1-` ids of the pictures it took over (its open decision 17). New symbols get `stat-`
classes in `bear-chat.css`, with dark-theme colours and the version bumps of §13: `.stat-val` (a value block in an
ordered row), `.stat-mid` (the median block or line), `.stat-mean` (the level line of a mean). **Every coloured thing
also carries printed text** (the number in a block, "median", "mean = 1.6"), so colour never carries meaning alone.
Motion uses `trav` for sharing out and for values sliding into order; a still label carries the meaning when motion is
off. **No picture prints the answer to its own step's question.**

| Id | Frames | Step | What it teaches |
|---|---|---|---|
| `stat1-V1` | 2 | `A0` (f1), `B1` (f2) | The mean as a share-out. f1: five columns (families) holding 0, 1, 2, 2 and 3 blocks, each block labelled "child", the number under each column, a `.t.q` "?" for "mean". f2: the 8 blocks shown as a total, "8 children ÷ 5 families", and a `.stat-mean` level line across the five columns at height 1.6, labelled "mean = 1.6", with "no family has 1.6 children". No block is cut into parts. |
| `stat1-V2` | 1 | `A1` | Numbers or labels: variable cards sorted into two piles, "numerical: you can add or average it" (number of goals, height) and "categorical: a label" (eye colour, county). A jersey card "No. 9" sits in the categorical pile with "a number used as a name". Doesn't show the step's own question cards. |
| `stat1-V3` | 1 | `A2` | Two kinds of label: S, M, L on an arrow "has an order: ordinal"; red, blue, green in a loose heap "no order: nominal". |
| `stat1-V4` | 2 | `A3` (f1), `A4` (f2) | Separate values or any value in a range. f1: left, a row of goal dots 0, 1, 2, 3 with gaps between, "separate values you could list (usually counted): discrete"; right, a ruler zoomed from 164 to 165 cm with 164.3 and 164.37 marked, "any value in a range (usually measured): continuous". Shoe sizes 40, 40.5, 41 drawn as separate dots with nothing between them, "discrete, even with half sizes". f2: the exam's tick-box layout, four rows (categorical nominal, categorical ordinal, numerical discrete, numerical continuous), a tick on numerical continuous for "height", and an explanation line "any value between two whole numbers (measured)". |
| `stat1-V5` | 1 | `A5` (optional) | One value or two: a one-column table "height" for 4 students, "univariate"; a two-column table "height, arm span" for the same 4, each row bracketed as a pair, "bivariate". |
| `stat1-V6` | 2 | `B2` (f1), `B3` (f2) | The ordered row. f1: 7 value blocks out of order (9, 3, 7, 4, 7, 6, 5) slide into order (motion), 3, 4, 5, 6, 7, 7, 9, both 7s kept and labelled "a repeat counts every time"; the 4th ringed "median = 6", "3 before it, 3 after it", "position (7 + 1) ÷ 2 = 4th". f2: 6 blocks 4, 10, 7, 2, 9, 6 slide into order 2, 4, 6, 7, 9, 10; "(6 + 1) ÷ 2 = 3.5: halfway between the 3rd and 4th"; the 3rd and 4th bracketed, "(6 + 7) ÷ 2 = 6.5". |
| `stat1-V7` | 2 | `B4` (f1), `B5` (f2) | The mode. f1: the values 2, 6, 2, 9, 2, 6 stacked as dots over a number line, the 2 column ringed "mode = 2, the value"; beside it "2 appears 3 times: 3 is how often, not the mode". A key across the bottom: "mean: share out · median: middle · mode: most common". f2: a tally list of favourite subjects (Maths \|\|\|\|, English \|\|\|\| \|\|, Art \|\|\|), the longest tally ringed "mode: the most common" (a tally, not a bar chart, which is Statistics 4). Beside it, "mean of subjects?" and "median of subjects?" struck through: "you can't add or order these labels". |
| `stat1-V14` | 1 | `B4b` | The range: the values 4, 8, 15, 5 and 13 as dots on a number line, the smallest (4) and the largest (15) ringed, a bracket between them "range = 15 − 4 = 11"; beside it "4 to 15" struck through, "one number, not an interval". Different numbers from the step's question. |
| `stat1-V8` | 1 | `B6` | What a median means: 11 figures in a line from shortest to tallest, the 6th marked by a line "median"; the 5 to its left bracketed "5 before it (shorter)", the 5 to its right "5 after it (taller)"; under it, the rule sentence word for word: "The median is the middle of the ordered list: as many values come before it as after it." Different numbers from the step's own question. |
| `stat1-V11` | 1 | `E1` | Working back from a mean: four bars levelled at 15 (the mean line), "4 × 15 = 60 in total"; three known bars 10, 12, 20 stacked "= 42"; a dashed bar "? = 60 − 42 = 18". |
| `stat1-V15` | 1 | `E1b` | Finding a list from its averages: five empty boxes in a row, "smallest to largest". 8 drops into the 3rd box, "median: the 3rd of 5"; two 10s drop into the 4th and 5th, "mode 10: at least twice, and above 8"; 3 sits in the 1st, "given"; the 2nd box fills last, "total = 5 × 7 = 35, so 35 − 3 − 8 − 10 − 10 = 4". Motion: each number drops in, in that order; with motion off the labels carry it. Different numbers from the step's half-done and from the exam. |
| Exam picture | | `exam` | `lessons/img/stat1-2025-q6b.webp`, a copy of `exam-images/maths/2025/ordinary-p2-q6-2.webp` (908 × 368, read 2026-12-14): part (b) alone, its text and five empty answer boxes, nothing of (a) and no answers printed. |

A picture is on every teaching step that brings in a new idea: A0-A5, B1-B4, B4b, B5, B6, E1, E1b. 11 drawn visuals
(`stat1-V1` to `V8`, `V11`, `V14`, `V15`) and 1 exam picture. `round-1`, `before` and `close` have none.

**Where KaTeX or a picture would be needed:**
- A stacked fraction would read better than "(15 + 16 + 19 + t + 26) ÷ 5 = 19.6" in E1. Plain text works if the
  brackets are kept.
- The exam's five answer boxes are on its picture; the box question quotes the four facts as a list.

## The agreed outline: Optional steps (short on time)

| Step | Minutes | Why it can go |
|---|---|---|
| `A5` One value or two | 0.5 | No tagged past part asks univariate or bivariate, and nothing later in this lesson needs it (§8's rule). But it is in the skill's `skills.json` output and syllabus 1.6, and Statistics 7 (scatter plots) relies on it, so a student who skips it misses a course idea (open decision 5). |

- **With it:** 30.5 minutes, teaching 20.5 (67%; 59% strict), testing 8.5. **Without it:** 30 minutes, teaching 20 (67%;
  58% strict), testing 8.5.
- Every other teaching step is asked on a past paper or needed by a later step, so it isn't marked (§8's rule). Candidate
  that nearly fails the rule, for you: `A2` (nominal against ordinal is never asked alone 2015-2026, but B5's "which
  average fits" leans on it and the 2015 tick-box lists both; the unsplit's `round-2` question 5, which asked it, was
  dropped in the split). Making it optional would save 0.5 more.
- No whole skill is optional: A keeps A1-A4; B keeps B1-B6 and B4b; E1 and E1b are core, since the exam needs both. B4b
  (range) is on 10 past parts, on 7 OL papers and 3 HL (see "What this version settles"), so it isn't optional by §8's
  rule.

## The agreed outline: The exam

**2025 OL Q6(b), 10 marks, on `stat1-2025-q6b.webp`.** Bank id `maths-pp-2025-ordinary-p2-q6`, part "(b)", 10 marks
(bank), the same in the scheme (`exam-images/maths/2025/ordinary-p2-q6-ms-1.webp`, read 2026-12-14). `skill-tags.json`
tags it `stat-averages` (main) and `eq-linear`. (The bank files the whole question under maths24, since (a) is the
empirical rule; part (b)'s topic is maths22.)
- **Why Ordinary Level.** §12 says Higher Level parts until §18's level question is settled. No unwalked Higher Level
  part tests this lesson's topics (`skill-tags.json`, the unsplit outline's count of 8 HL parts, each re-read for it):
  2022 HL Q8(c) needs a median's forcing and two unknowns, which are Statistics 2's E2 and E3, and is Statistics 2's
  exam; 2024 HL Q1(a)(i)-(iii) is one 15D scale, over §11's 12, and needs a stem-and-leaf plot (Statistics 4); 2025 HL
  Q4(c) is a grouped mean (Statistics 2), walked in `stat-grouped-mean.more.js` and `L20.json`; 2019 HL P1 Q6(a)(ii)
  needs surds; 2020 HL Q8(e), 2023 HL Q5(a), 2025 HL Q4(a) and 2026 HL Q1(a) have another skill as the main one. **So
  the Ordinary Level ending is forced by what the bank has for these topics. It is not a ruling on LESSONS.md §18's
  level question**, which stays open (open decision 2).
- Question, as printed: "Eoin writes down 5 positive whole numbers, from smallest to largest. For these 5 numbers: the
  median is 9; the mode is 6; the range is 11; the mean is 10. Find the 5 numbers that Eoin writes down." (The paper
  prints the four facts as bullets.) Answer: five empty boxes.
- `say`: "This is 2025 Ordinary Level, Paper 2, Question 6(b). Answer as you would in the exam: no notes, no hints. Do
  your working in your copybook, then type the key lines of your working and the five numbers."
- Box title "2025 Ordinary Level, Q6(b): 10 marks". One question, starting "(b)" (§12): "(b) Eoin writes down 5
  positive whole numbers, from smallest to largest. For these 5 numbers: the median is 9; the mode is 6; the range is
  11; the mean is 10. Find the 5 numbers that Eoin writes down. (10 marks)"
- **Model** (worked for this split, and the same as the scheme's model, 6, 6, 9, 12, 17, and the bank's worked
  solution): the median of 5 numbers in order is the 3rd, so the 3rd is 9. The mode, 6, must appear at least twice; it
  is below 9, so only the 1st and 2nd can be 6. The range is 11, so the largest is 6 + 11 = 17. The mean is 10, so the
  five add to 5 × 10 = 50; 6 + 6 + 9 + 17 = 38, so the 4th is 50 − 38 = 12. Checked by script: 6, 6, 9, 12, 17 is the
  only list of five positive whole numbers (up to 59) with median 9, mode 6, range 11 and mean 10.
- **Scale read from the same image:** "Scale 10D (0, 3, 5, 7, 10). Four items involved in solution: 1. Median of 9 2.
  Mode of 6, 6 3. Range of 11 4. Mean of 10. Low Partial Credit: Work of merit, for example, displays some knowledge of
  mean or median or range or mode; One item correct. Mid Partial Credit: Two items correct. High Partial Credit: Three
  items correct." For (b) the scheme prints no line on answers without work and no * penalty ("Accept correct answers
  without work" is printed for (a)(i) only).
- **Note draft** (934 characters by script after the split review; §11's limit is 1,200 with the wrapper and the "mark
  each one" line, about 1173 with them, by the same 239-character allowance as before, so under, but tight: count it at
  build), written to open decision 10's proposed rule (the scale, the partial-credit lines word for
  word, award only those scores, how a * applies): "Exam marking: 2025 OL Q6(b), out of 10. Scale 10D (0, 3, 5, 7, 10): award only 0, 3, 5, 7 or 10. Model: 6, 6, 9, 12, 17 (3rd: the median, 9; the mode 6 is below 9, so 1st and 2nd; largest 6 + 11 = 17; total 5 × 10 = 50, 4th 50 − 38 = 12). Scheme items: 1. Median of 9; 2. Mode of 6, 6; 3. Range of 11; 4. Mean of 10. Count an item correct when their five numbers have it (6, 6, 9, 10, 17 has the median, mode and range, but a mean of 9.6: three items). Fewer than five numbers: count the items their working shows. The mode item needs 6 more often than any other number. Low Partial (3): work of merit, for example, displays some knowledge of mean or median or range or mode; or one item correct. Mid Partial (5): two items correct. High Partial (7): three items correct. 10: all four, with or without working. No * applies on this part. Accept x, * or / for the signs. Say which items their numbers meet and give the score out of 10."
- **Four lines of that note are this outline's reading, not the scheme's** (open decision 11): "count an item correct
  when their five numbers have it" (the scheme lists the items, not how to count them on a wrong list); "fewer than
  five numbers: count the items their working shows" and "the mode item needs 6 more often than any other number"
  (added in the split review, for a list left unfinished or with a tied mode); and "10 with or without working" (the
  scheme's (b) prints no line on bare answers, and its model is the five numbers alone).
- **Why this part.**
  - It is entirely on `stat-averages`: the median of an odd count (B2), the mode (B4), the range (B4b), the mean to a
    total (E1), and filling an ordered list from its averages and range (E1b). The `eq-linear` tag is the one-step equation
    38 + d = 50 (check-3's skill).
  - One answer box, 10 marks (§12, under 12), scheme image present. The maths bank has no `offSpec` field; the 2027
    rule rests on `maths-exam-info.js` ("Maths keeps its current specification").
  - **Not walked anywhere.** Learn B83 cites only 2025 OL Q6(a)(i) (grep, 2026-12-14); no pack, older lesson or other
    learn file cites (b). **Before `exam`, no tap, note, prompt or picture cites 2025 OL Q6(b)** (§12's test). Its
    mentions in this file ("What this version settles"' range list, "Content errors", the open decisions) are for you
    only and must never go into an earlier step's note. B4b's source line, which cited 2026 OL Q5(a)(i), now cites 2024
    OL Q1(a)(iii), the swap the unsplit outline listed for this choice.
- **A different case from every worked example** (§5, §17.2): E1b's worked list (3, 4, 8, 10, 10) has its mode above
  the median, gives the smallest value outright and uses no range; its half-done (4, 4, 7, d, 14) has its mode below
  the median and a range, but no mean, and leaves the 4th open. E1 has one unknown and a mean only. Every list shown or
  asked before `exam` was scripted against the exam's four items (split review): none meets more than one. B1's list (3, 5, 6, 6,
  9, 10) has a mode of 6, but six numbers. Three share only the range of 11: `stat1-V14` (4, 8, 15, 5, 13, B4b's picture; it was 4, 9, 15, 6, 11, which had the median 9 as
  well, so it is changed), `round-1` question 3, and E1's 2024 list (15, 16, 19, 22, 26), each one item, Low Partial at
  most. No worked example's model answer would score more than that on (b).
  **Honestly:** E1b now teaches every move the exam needs: the mode's places on both sides of the median, the range
  read backwards and the mean to a total. What is left for the exam is doing all four in one list, alone.
- **Guided practice first** (art. 13): the median of a list (B2, B3, `round-1`), the mode (B4, `round-1`), the range
  (B4b, `round-1`), mean to total (E1), filling a list from its averages and range (E1b).
- **Its weakness:** it tests none of Teach A (data types, whose one real part is walked) and no explanation of a median
  (B6); and it is an Ordinary Level ending for a lesson Higher Level students take too (open decision 2).

## The agreed outline: Branches that apply anywhere

- Distress: stop the lesson (art. 28). Pushback on a correct fact: Bear holds it (art. 33).
- "I used my calculator" or "my calculator's stats mode gave …": fine; Bear asks for the total and how many values, since he
  can't see it.
- Signs: every typed note accepts "x", "*" and "/" (decision 14).
- Level (not built): both skills are Junior Cycle or Ordinary Level; OL and HL take the same lesson, and its ending is
  Ordinary Level (open decision 2). A Higher Level student who wants a harder ending can take Statistics 2's, 2022 HL
  Q8(c).

## The agreed outline: Fix rule, by kind of mistake (art. 16)

- **Didn't know it:** teach it: two or three lines aimed at the gap, with the step's picture, then one check worded
  differently (new numbers, never the same question).
- **Misconception** (any row in the table below): confront it by name, show why it fails with the picture (the share-out
  level line, the ordered row, the boxes filled one fact at a time), give the right idea, then one check worded
  differently.
- **Couldn't recall** (got it right earlier in the lesson): no re-teaching; a nudge, and it comes back in the next round
  or the re-check.
- **Exam technique** (knew it, wrote what the scheme doesn't pay): name the marks lost and the scheme line:
  - a type with no reason: low partial credit only (2015 OL Q9(a), read);
  - a median "explained" as "half are tall": partial credit only (2015 OL Q9(b)(iii), read);
  - wrong rounding: full credit −1 (2023 OL Q4(b), read);
  - a bare wrong answer with no formula: nothing, where the substituted formula would have earned high partial credit
    (2023 OL Q4(b), 2024 OL Q1(b), read);
  - a bare right answer: full marks on some parts, not on others (2025 HL Q4(c) put it at Low Partial, 3 of 10, read), so
    Bear asks for the line;
  - the range written as an interval: full credit −1 (2026 HL Q1(a) scheme: "Apply a * once if the range and/or the IQR
    are given as an interval instead of a value", read).
- **Slip** (a wrong total, a misread value): point it out once; ignore unless it repeats. Maths schemes take a slip off
  within the scale, so say what it would cost.
- One mistake is a hint, two a pattern (art. 19). A student who gets B1, `round-1` question 2 and E1 wrong by dividing
  by the wrong count has the count wrong, not the mean: fix the root (art. 15) with `stat1-V1` f2 (the share-out).
- Copybook and calculator: Bear can't see either. If a typed answer is wrong, he asks for the line before it (the total,
  the count, the ordered list) rather than guessing where it went wrong.

## The agreed outline: Misconceptions targeted, with their refutations

There are no maths point MCQs and no Chief Examiner's Report in the repo (`01-candidates.md`), so every source is a
scheme line (read on its image), a pack's text, the novice critic (2026-12-14) or a guess. Rows the novice critic held
while walking through version 1 say so; the step in brackets after "novice critic" is a **version 1** id (see the id map
in the unsplit file's critique log). The "Where" column uses this lesson's ids.

| Misconception | Source | Refutation (what Bear shows) | Where |
|---|---|---|---|
| The mean of whole-number data must be a whole number, or should be rounded to one | novice critic, 2026-12-14 (A0); 2023 OL Q4(b) scheme pays 7.05 points per game and takes a mark for wrong rounding (read) | `stat1-V1` f2: 8 shared by 5 is a level line at 1.6 | A0, B1, `close` |
| The mean must be one of the values in the list | novice critic, 2026-12-14 (B1) | `stat1-V1` f2: no family has 1.6 children | B1, E1b |
| Mixing up which word is mean, median and mode; "average" always means the middle | novice critic, 2026-12-14 (A0, B4) | A0 names all three; B4's recall line and `stat1-V7` f1's key: share out, middle, most common | A0, B4, `round-1` |
| A number used as a name (jersey number, phone number) is numerical data | novice critic, 2026-12-14 (A1); guess from the pack's "a number you can do arithmetic with" | `stat1-V2`: the jersey card in the label pile | A1 |
| Ordinal and nominal swapped, or any category is ordinal | novice critic, 2026-12-14 (A2); pack defines both | `stat1-V3`: S, M, L on an arrow against colours in a heap | A2 |
| Discrete means whole numbers only; any number with a decimal is continuous | novice critic, 2026-12-14 (A3); pack example (shoe size with half sizes is discrete) | `stat1-V4` f1: 40, 40.5, 41 as separate dots, nothing between them | A3, A4 |
| Discrete means counted, so anything not counted (shoe size) is continuous | teacher critic, 2026-12-14 (stage 2b); pack test "separate values you could list" | A3: separate values or any value in a range is the test, counted or measured only the usual sign | A3 |
| Continuous "because it's a number" | guess | separate values against any value in a range, `stat1-V4` f1 | A3, A4, `round-1` 1 |
| A tick with no reason answers "classify" | 2015 OL Q9(a) scheme: Low Partial "Tick … with no explanation" (read); pack tip | `stat1-V4` f2: the explanation line under the tick | A4, `round-1` 1, fix rule |
| Only "continuous" can be right for height | 2015 OL Q9(a) scheme gives full credit for "A tick and a correct explanation for Numerical Discrete" (read) | not taught either way; no step asks the type of height; a note meeting it accepts discrete with a sound reason (open decision 6). (Version 2 also cited 2025 HL Q4(c)'s "integer-valued" line here; that line is about grouped intervals, so it moved to D2.) | notes |
| Dividing by the wrong count, or leaving out a repeated value | guess | B1: count every value, repeats included | B1, `round-1` 2 |
| A repeated value is dropped when ordering | novice critic, 2026-12-14 (B2) | `stat1-V6` f1: both 7s kept, "a repeat counts every time"; B3's half-done has two 15s | B2, B3 |
| Taking the middle of an unordered list as the median | novice critic, 2026-12-14 (`round-1`); 2024 OL Q1(a) scheme makes ordering one of three items (read) | `stat1-V6` f1: the blocks slide into order first | B2, B3, `round-1` 3, `before` |
| (n + 1) ÷ 2 is the median, not its position | guess | B2's worked line: position 4, value 6 | B2, B3 |
| With an even count, the median is one of the middle two | novice critic, 2026-12-14 (B2) | `stat1-V6` f2: halfway between the bracketed pair | B3, `round-1` 3, `close` |
| The mode is the frequency, not the value | guess | `stat1-V7` f1 ("3 is how often, not the mode") | B4, `round-1` 4 |
| The range is an interval ("from 4 to 15"), or the largest value | `maths-exam-info.js` line 330 trap "Writing the range as an interval 54 to 85 instead of 31"; 2026 HL Q1(a) scheme applies a * for it (read) | `stat1-V14`: "4 to 15" struck through, one number | B4b, `round-1` 5, `before` |
| You can find a mean or median of categorical nominal data | guess | `stat1-V7` f2: mean and median of subjects struck through | B5 |
| The median "means the average", or "half are tall" | novice critic, 2026-12-14 (B4); 2015 OL Q9(b)(iii) scheme: partial credit for "Half are tall" (read) | B6's worked sentence; `stat1-V8`: 5 before it, 5 after it | B6, `before` |
| There are always as many values below the median as above it | teacher critic, 2026-12-14 (stage 2b): version 2's own wording; Statistics 2's C4 table has 9 below and 6 above | the rule by place in the list: "as many values come before it as after it"; equal counts only for different values (Statistics 2's E2) | B6, `before` |
| A bare right answer always earns full marks | 2025 HL Q4(c) scheme, "Correct answer with no supporting work" under Low Partial (read) | `before` tap 3 | `before`, fix rule |
| A given mean is the missing value, or the known values are averaged | novice critic, 2026-12-14 (E1); 2024 OL Q1(b) scheme Low Partial "Correct relevant formula" (read) | E1's trap line; E1b's worked case (total 5 × 7 = 35); `stat1-V11`: mean × how many = total | E1, E1b |
| A given mode can appear once, or sit anywhere in the ordered list | guess (split, 2026-12-14; split review) | `stat1-V15`: the two 10s fill two places side by side, above the median, "at least twice"; E1b's half-done: the two 4s go 1st and 2nd, below the median | E1b, `before` |
| The largest value is the range itself, or the range minus the smallest | guess (split, 2026-12-14; unreviewed) | E1b's note: the largest is the smallest plus the range; `stat1-V14`: the range is the largest minus the smallest | E1b |

### The limits `tests/lessons.test.cjs` enforces
```js
const LIMITS = {
  beatWords: 60, // words in one tap (osmosis's longest is 56); LESSONS.md §7
  beatsPerStep: 6,
  replyWords: 60, // a hand-written choice reply
  options: 3,
  questionsPerBox: 5, // more and okExtra drops the box from Bear's history and the chat view (the stage still shows it)
  answerChars: 500, // bear-chat.js questionsHtml maxlength: each question's answer box
  marksPerQuestion: 12, // proposed: what fits in 500 characters at the Biology rate of about 3 marks a sentence; LESSONS.md §11
  noteChars: 1200, // bear-chat.js send() cuts the note it sends here
  viewBoxWidth: 320,
};
const NOTE_SENT = (title, x) => `[Lesson: ${title}, step ${x.id}. ${x.task.note} The app moves the lesson on, not you: don't start guided study or set other work.]` +
  (x.task.type === "questions" ? ` [Their answers to your question boxes "${x.task.title}": mark each one.]` : "");
```

### Your output
Fill `drafts/lessons/maths/_build/maths-statistics-1/skeleton.js` (made by `node scripts/lesson_skeleton.cjs maths-statistics-1`) into `lessons/maths-statistics-1.js`: every string, no step added, removed or renamed. The visuals go in `lessons/maths-statistics-1-visuals.js`. The workflow runs the tests; you have no shell.
