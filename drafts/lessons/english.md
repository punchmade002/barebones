# English: writing about a writer's style (Paper 1, Question A (iii))

Higher Level. Draft lesson, 2026-12-10. Example used to derive how Bear builds every English lesson.

## Why this skill

**The skill:** take one feature of a writer's style, quote a few words of it, say what it does to
the reader, and tie that to the words in the question. Four of those, plus a clear stance, is a
Question A (iii) answer.

- **Marks.** Question A (iii) is 20 marks, 5% of the 400 (`pipeline/exam-info/english.json`,
  section `english-p1-comprehending`). Every HL candidate answers exactly one Question A (paper
  instructions, `exam-papers/english/2025-higher-paper-one.pdf`), so every candidate writes a (iii).
  Nothing has to be predicted or chosen in advance.
- **How often.** Since 2019, 23 of the 24 Question A (iii)s (3 texts a year) asked about features of
  the writer's style or language, and every one of those asked for four of them (the exception: 2020
  Text 3, comparing a written and a visual text). Every (iii) since 2024 (9 of 9) names two effects
  the style must achieve ("informative and thought-provoking", "engaging and inspiring", "thought-
  provoking and colourful"...), and the 2025 and 2026 schemes say candidates "must engage with both"
  (`pipeline/exam-info/english-history.json` → `years.*.paper1[].qa`; schemes `exam-papers/english/
  2024|2025|2026-higher-marking-scheme.pdf`).
- **What it leads to.** The same move (feature, quote, effect, link) is the core of the unseen poem
  Q2 "use of language" (20 marks), the prescribed-poetry essay (language/style is the most common
  question angle: 57 of 110 poetry questions 2001–2026, `ENGLISH_PLAN.md` §3; "almost always a
  statement about the poet's style and themes" since 2017), and single-text questions on "literary
  techniques" (2025 template, `ENGLISH_PLAN.md` §3). Learn it once on Paper 1 and it carries into
  the unseen poem (20) and prescribed poetry (50) on Paper 2, and some single-text answers.
- **Why it's a good example of how English is learned.** It has no content to memorise. The text is
  unseen, the marks are for a move done well under time, and the marking is a holistic judgement on
  PCLM, not a list of right answers. So the lesson has to teach a move on one text and prove it
  transfers to another, which is what every English lesson has to do.

## By the end the student can

Write a Question A (iii) answer on an unseen text in about 20 minutes: a one-line stance, then four
paragraphs that each name a style feature, quote it briefly, say what it does to the reader, and tie
it to both effects named in the question.

## Builds on

The opening check tests three things:

1. **Style vocabulary.** Can name common features on sight: rhetorical question, inclusive language,
   metaphor/imagery, statistic or fact, quotation from an expert, anecdote, allusion, short or
   "pithy" sentence, list, tone. (The list is the scheme's own indicative material for the 2024–2026
   (iii)s, not a textbook list.)
2. **Effect, not label.** Knows that saying what a feature *is* earns little; saying what it *does*
   earns the marks (exam-info trap: "Listing techniques with no effect").
3. **Reading the question.** Knows the two named effects are the target and both must be dealt with.

Not tested, because the lesson teaches it: the four-part paragraph and the timing.

## The full lesson (about 35 minutes)

Passages used:
- **Teaching passage (original, written for barebones, not from an exam).** Used for explaining and
  modelling, so Bear never models on the text the student will answer. Repo rule
  (`pipeline/resources/english/worked-example-guidance.md`): "prompts, passages and model prose must
  be original or appropriately licensed". Needs the user's read-through before use.

  > The Savoy closed on a Tuesday. Nobody came to watch. For forty years it had sold us popcorn, first
  > dates and the right to cry in the dark, and we repaid it by staying home with our phones. Who among
  > us can honestly say we bought a ticket last year? I can't. Now the screen is boarded up, the sign
  > over the door spells out nothing, and the town's teenagers have one less place to be bored
  > together. We did this. Quietly, politely, one streamed film at a time.

  Its statement for the lesson: "This piece is both moving and thought-provoking."

- **Exam text.** 2025 HL Paper 1, TEXT 1, "The Underdog Effect – Changing Perspectives" (David
  Robson, edited BBC article), Question A (iii), 20 marks:
  > "In TEXT 1, David Robson uses elements of language that are effective in making this article both
  > informative and thought-provoking." To what extent do you agree with this statement? Support your
  > answer with reference to four elements of Robson's style from the text.

  Scheme (2025 HL marking scheme, Text 1 QA (iii)): "Candidates must engage with both 'informative'
  and 'thought-provoking', although not necessarily equally. Pay particular attention to the quality
  of the answer and reward evidence of the understanding of the relationship between forms of
  expression and meaning." Marked ex 20 by the criteria for assessment. Grade grid: H1 20–18,
  H2 16, H3 14, H4 12, H5 10, H6 8, H7 6, H8 5–0. Indicative material:
  - factual information/statistics/real life examples to inform
  - experimental research/studies/reports/quotations are informative and thought-provoking
  - provocative cultural illustrations/allusions drawn from the media inform and engage
  - instructive/knowledgeable/personal tone provides an informative and interesting perspective
  - inclusive language/questions/summative sentences/emotive language prompt us to consider/reflect
  - (dissent allowed) too many examples, quotations, studies etc. confuse/blur the argument

  Features in the text Bear can check student plans against (all quoted from the paper):
  | Feature | Words in TEXT 1 |
  |---|---|
  | Statistics / facts | "Sweden (469), Bulgaria (195), Belgium (140), Mexico (40), Slovenia (6)"; "Overall, 75% preferred the team with the fewer medals." |
  | Research studies | Vandello's study "at the University of South Florida"; Quesque's "2021 research paper" |
  | Expert quotation | "Disadvantage arouses a sense of injustice in most people that they wish to see rectified"; Lunt: "There is an inherent romance in having someone or a team beat the odds" |
  | Allusion / familiar examples | "Cinderella and fictional boxer Rocky, to real-world activist Erin Brockovich"; the Jamaican bobsled team and *Cool Runnings*; Trump in 2016 |
  | Inclusive language | "we simply cannot resist stories in which the weak and vulnerable triumph over the strong and powerful" |
  | Rhetorical question | "Why would we willingly put ourselves through disappointment by supporting the 'back runner'...?" |
  | Contrast | "the weak and vulnerable triumph over the strong and powerful" |
  | Hook / summative sentence | "Why we do so may reveal more about ourselves than them." |
  | Conversational, knowing tone | "this peculiar quirk of the human mind"; "the plucky chancer" |

### Step 1. Opening check (3 min)

**Bear:** "Three quick ones so I know where to start. No notes."

`ask_questions`, three boxes:

1. "Name the technique in each. (a) 'Are we really that easy to fool?' (b) 'Her laugh was a door slamming.'"
   - Expected: (a) rhetorical question (also accept inclusive language / direct address: the "we");
     (b) metaphor (accept imagery).
2. "A student wrote: 'The writer uses a metaphor.' Why would that sentence earn almost nothing?"
   - Expected: it names the feature but doesn't say what it does to the reader (also accept: no quote,
     not tied to the question).
3. "A question says a text is 'informative and thought-provoking'. What must your answer show about those two words?"
   - Expected: how the style makes it informative AND how it makes it thought-provoking; both, not
     necessarily equally (scheme wording).

Likely wrong answers and fixes (in the `marking` field, then one check worded differently):
- Q1(b) "simile". **Bear:** "Close. A simile says 'like' or 'as'. This one says the laugh *was* a
  door slamming, so it's a metaphor. The exam gives you a mark for what it does, not the name, but the
  right name makes you sound like you know." Check: "Simile or metaphor: 'The town was a held breath.'"
  (metaphor)
- Q1 blank or "don't know" on both: a missing basic. Go to Step 2.
- Q2 "because metaphors are boring" / "it's too short". **Bear:** "Length isn't it. It says what the
  feature *is*. The examiner already knows what a metaphor is. The marks are for what it does to you."
  Check: "Which earns more: 'The writer uses a list' or 'The list makes the cinema sound like an old
  friend'? Why?"
- Q3 "just one of them" / "whichever fits". **Bear:** "The 2025 scheme says you 'must engage with
  both', though not equally. Skip one and you've answered half the question." Check: "2024 Text 2
  asked about 'an entertaining and intriguing opening'. What two things must your answer prove?"

Branches:
- Q1 right → skip Step 2.
- Q2 right → Step 3 is the short version (template only, skip the before/after).
- All three right → Bear: "You've got the parts. Today is about putting them together fast." Steps 2
  skipped, 3 short; everything else runs (art. 21: a right opening check is not a reason to skip the
  practice).

### Step 2. Fix a missing basic: the style toolkit (0–3 min, only if Q1 failed)

**Bear:** "Before style answers, you need names for what you're seeing. Here are the ones the
examiners list most. Each one has a job."

Shown as a short list (from the scheme indicative material, 2024–2026):
- statistic or fact: proves the point, makes it informative
- quotation from an expert or study: borrowed authority
- anecdote or real example: makes a general point concrete
- allusion (a story or film everyone knows): instant recognition
- inclusive language ("we", "us"): pulls the reader in
- rhetorical question: makes the reader answer in their head
- imagery, metaphor, simile: makes you see or feel it
- short, pithy sentence: lands a point hard
- tone (wry, knowledgeable, personal): how the writer sounds to you

Check (`ask_questions`, one box): "'Remember the last time you waited for a bus that never came?' Name two techniques in it."
Expected: rhetorical question; direct address / inclusive "you"; (accept anecdote-like appeal to
shared experience). Wrong → Bear names them with one line each and moves on (one fix-and-check per
point; if still wrong, `guide_review` adds the toolkit as a notes step later, never a loop now).

### Step 3. The move (3 min)

**Bear:** "Question A (iii) is 20 marks. Every Higher Level paper has one on each text, and every
year it wants four features of the writer's style. Naming a feature is almost worthless. The marks
are for what it does to you as a reader."

"Each point has four parts. Name the feature. Quote a few words of it. Say what it does to the
reader. Tie it to the words in the question."

Traps, said before the student meets them (art. 18; from `english.json` traps for this question):
**Bear:** "Four ways people lose marks here. Naming a technique and stopping. Only dealing with one of
the two words in the question. Writing about three features when it says four. And thinking style
just means imagery: facts, quotes, tone and sentence length all count."

Long version only (Q2 failed): Bear shows a before/after on the Savoy passage.
- Before: "The writer uses a list: 'popcorn, first dates and the right to cry in the dark'. This is effective."
- After: "The list 'popcorn, first dates and the right to cry in the dark' starts with something you
  buy and ends with something you feel, so by the end the Savoy sounds like an old friend. That's
  what makes its closing moving."

Check (`ask_questions`, one box): "'The writer uses a short sentence: \"Nobody came to watch.\" This is effective.' Which of the four parts is missing?"
- Expected: what it does to the reader (effect) and the tie to the question's words.
- Wrong: "the quote". **Bear:** "The quote's there: 'Nobody came to watch.' What's missing is what
  it does to you. 'This is effective' says nothing." Check: "Finish it: 'The short sentence makes the reader...'"
  (any real effect: e.g. feel how lonely and unnoticed the closing was; lands the sadness).

### Step 4. Worked example: Bear thinks out loud (3 min)

**Bear:** "Watch me do one on the Savoy piece. Statement: it's 'moving and thought-provoking'."

"I pick the line that does most to me: 'We did this.' Two features in three words: a short
sentence, and 'we'."
"Quote: 'We did this.' That's enough. Long quotes eat your time and prove nothing extra."
"Effect: it stops me. It blames me as well as her."
"Tie: blaming me is what makes me think, so thought-provoking. It reads like a confession, so moving."
"Now as a paragraph:"

> The writer's blunt, inclusive sentence "We did this." makes the piece thought-provoking. By saying
> "we" instead of "they", she doesn't let the reader mourn the cinema from a safe distance: I'm in the
> dock beside her, wondering whether I streamed a film instead of buying a ticket. Its shortness gives
> it the weight of a confession, and that is what makes it moving. After a long sentence about
> everything the Savoy gave us, three words is all the guilt needs.

Check (art. 10, explain it back; one box): "Which sentence in my paragraph is the effect? Copy its first five words."
- Expected: "By saying 'we' instead of..." (or "Its shortness gives it the...", also an effect).
- Wrong: the first sentence. **Bear:** "That one names the feature and the word from the question.
  The effect is the next one: what 'we' does to me. Effect sentences usually have the reader in them."
  Check: "In this sentence, what's the effect? 'The list ends with \"the right to cry in the dark\", which makes the cinema feel like a person we've lost.'"
  (makes the cinema feel like a person we've lost)

### Step 5. Partly finished: the student completes it (4 min)

**Bear:** "Your turn to finish one. I've done the name and the quote. You do the effect, and tie it to
both words."

`ask_questions`, one box: "Finish this in 2–3 sentences: 'The writer's rhetorical question, \"Who among us can honestly say we bought a ticket last year?\", ...'"

Expected (any of): it makes the reader answer it silently, and most of us have to admit we didn't, so
we look at our own habits (thought-provoking); "among us" includes the reader in the blame; her own
answer, "I can't.", is an honest admission that makes us sympathise with her (moving).

Likely wrong answers and fixes:
- "...makes the reader think." **Bear:** "Everything 'makes the reader think'. Think about what? What
  answer comes into your head when you read it?" Check: "Finish this so it says what we realise: 'The question makes the reader realise that...'"
- "...is a question that doesn't need an answer." **Bear:** "That's what a rhetorical question *is*.
  The examiner knows. Say what it does: what happens in your head when you read it?" Check: same as above.
- Gets thought-provoking, ignores moving. **Bear:** "Half there. The statement also says moving. Look
  at the next two words, 'I can't.' What does that do to how you feel about her?" Check: "One sentence: how does 'I can't.' make the piece moving?"

Pass rule: effect is specific to this line, and both words are touched. Art. 12: if the student has
now missed two of the three checks in Steps 3–5, Bear does one more partly-finished example on the
Savoy passage (the sign "spells out nothing": personification) before going on.

### Step 6. Read the exam text and plan (4 min)

**Bear:** "Now a real one. 2025 Paper 1, Text 1, Question A (iii). Read Robson's article first. Don't
write yet, just read it once and look for things he *does*, not things he says."

App shows TEXT 1 and the question (see "What this needs").

Then `ask_questions`, four boxes: "Feature 1: name it and copy up to 10 words of it." ... "Feature 4: ...".
This is the plan, and it's how the exam answer should start (art. 25).

Bear checks the plan against the feature table above:
- Every quote must be in the text, letter for letter (art. 4). Not found → **Bear:** "I can't find
  that in Text 1. Copy it from the text: a quote you made up costs you more than no quote."
- Mislabelled → e.g. "Cinderella and Rocky" called a metaphor. **Bear:** "Those are references to
  stories everyone knows: allusions, or examples. A metaphor says one thing *is* another." Check:
  "Name the feature: 'the plucky chancer trying to challenge a more privileged or established opponent'." (tone: conversational/colloquial word choice; accept "colloquial language")
- Four of the same kind (e.g. four statistics). **Bear:** "That's one feature four times. The
  examiner wants four *different* ones. Swap two." (Trap: style isn't one thing.)
- Plan has nothing that shows "informative" (e.g. all questions and tone). **Bear:** "Which of these
  makes it informative? If none, swap one for the research or the numbers."

### Step 7. On their own: one paragraph (4 min)

**Bear:** "Write the paragraph for your first feature. Name, quote, effect, tie it to informative,
thought-provoking or both. About 80 words. I won't help on this one."

`ask_questions`, one box (500 characters, which fits about 80 words).

Marking (Sonnet, `marking` field), against the four parts and the scheme's indicative material:
- Named? Quoted (and the quote is in the text)? Effect on the reader, specific to this line? Tied to
  the question's words?
- Example of a strong answer (for the marker, never shown before the student writes; art. 31):
  "Robson's statistics make the article informative but also thought-provoking. When he reports that
  'Overall, 75% preferred the team with the fewer medals', the underdog effect stops being a hunch and
  becomes something measured. Three in four is most of us, so I can't read it without asking whether
  I'd have picked Slovenia too."
- Wrong answers are fixed on the spot: Bear says which part is missing and why, re-teaches it in 2–3
  lines aimed at that part, then one check worded differently (e.g. "Rewrite only your effect
  sentence so it says what you, the reader, realise.").
- If the effect is still a label after the check → `guide_review` adds Step 3's before/after as a
  later review step. No loop.

The student keeps this paragraph. It becomes paragraph 1 of Step 8.

### Step 8. Exam question, timed and marked (13 min writing + 2 min marking)

**Bear:** "Now the whole of (iii). In June you'd have about 20 minutes, and you've done one paragraph
already, so you get 13. Say how far you agree, then your four features. Paragraph 1 is yours from
before: fix it if you like."

Timer: 13 minutes, shown.

`ask_questions`, five boxes:
1. "Your stance: agree, mostly agree or disagree, in one or two sentences."
2. "Feature 1 (your paragraph from before, improved if you like)."
3. "Feature 2." 4. "Feature 3." 5. "Feature 4."

Marked as one answer out of 20 against the 2025 scheme (quoted above) and PCLM (Appendix 1 and 2 of
the scheme: Purpose 30%, Coherence 30%, Language 30%, Mechanics 10%; combined grid for 20 marks).
What the marker looks for:
- **Purpose:** a stance on the statement; both "informative" and "thought-provoking" dealt with
  (not necessarily equally); four elements of style. Disagreeing in part is allowed and can earn
  full marks (scheme: "too many examples, quotations, studies... confuse/blur the argument").
- **Coherence:** each feature supported by reference to the text and developed, not listed.
- **Language:** controlled, specific language about effect ("the relationship between forms of
  expression and meaning").
- **Mechanics:** spelling and grammar.

**Bear's feedback (example of the shape, the mark comes from the marker):** "14, a H3. Four features,
all quoted, and you dealt with both words. Features 2 and 4 stop at 'this informs the reader': say
what you learn from it and why it sticks. Do that and it's a H2."

Then one fix-and-check (house rule): one box, "Rewrite the effect sentence of feature 2 so it says
what you learn from it." Marked, then the lesson ends.

**Bear (end):** "That's a full (iii) in 13 minutes. Next time, same move on a story, where the
features are different: dialogue, setting, pace." (2026 Text 2 scheme lists
"characterisation/setting/plot/dialogue" as style features for narrative.) The plan schedules this
skill's spaced review (art. 6).

What Bear never does in this lesson: write any part of the student's Robson paragraphs, or list
Robson's features before Step 6's plan is in (art. 31). Bear's models are always on the Savoy passage.

## The 15-minute version

Kept: Step 1 (all three checks, 2 min), Step 3 short (2 min), Step 4 worked example (2 min), Step 5
partly finished (3 min).
Cut: Step 2 unless Q1 failed (then it replaces the worked example's think-aloud and Bear shows the
paragraph only), reading the whole Robson text, the plan, the full timed answer.

Ends with three short written questions (6 min), picked by the system from the short-question bank
for this skill. Each shows one line of an exam text inside the question, so no full reading is needed.
For this lesson they'd be (2025 TEXT 1, statement "informative and thought-provoking"):

1. "Robson writes: 'Overall, 75% preferred the team with the fewer medals.' In 2–3 sentences, how does this make the article informative AND thought-provoking?"
   - Expected: measured evidence from a study, not opinion (informative); three in four people,
     probably including the reader, so we question our own bias (thought-provoking). Scheme:
     "factual information/statistics", "experimental research/studies... informative and thought-provoking".
2. "Robson asks: 'Why would we willingly put ourselves through disappointment by supporting the back runner?' Write one point: name, effect, link."
   - Expected: rhetorical question with inclusive "we"; makes the reader look for a reason and sets up
     the puzzle the article answers (thought-provoking); leads into the research that explains it
     (informative). Scheme: "inclusive language/questions... prompt us to consider/reflect".
3. "A student wrote: 'Robson mentions Cinderella and Rocky. This is effective.' Fix it in two sentences."
   - Expected: allusion to stories everyone knows; we recognise the pattern at once, which shows the
     effect is everywhere (informative) and makes us ask why we love these stories (thought-provoking).
     Scheme: "cultural illustrations/allusions drawn from the media inform and engage".

Same marking and fix-on-the-spot rules. Ends after the marking; Bear names the full lesson's
timed exam answer as the next step.

## The 5-minute version

**The single most valuable thing:** turn a label into a mark. "Listing techniques with no effect" is
the first trap in exam-info for this question, and the same fix applies to every style answer on both
papers (unseen poem, poetry, single text). It's worth doing once even if the student never opens the
longer lesson.

1. **0:00 Bear (1 min):** "The commonest way to lose marks on style: naming a feature and stopping.
   'The writer uses a list' earns almost nothing. The marks are for what it does to you. Watch." Shows
   the Savoy before/after from Step 3.
2. **1:00 Student (2 min):** one box, question 1 from the 15-minute version (Robson's 75%).
3. **3:00 Bear marks (1 min):** four-part check. Missing part → what was wrong and why, two lines of
   re-teach aimed at it, one check worded differently (question 3 from the 15-minute version, the
   Cinderella line). Right first time → the Cinderella line anyway, to show it transfers.
4. **4:30 Bear:** "Name it, quote it, say what it does to you, tie it to the question's words. That's
   every style answer you'll write." Ends.

## How this subject is learned

1. **The skill is a move, practised on a text you haven't seen.** Paper 1 has no content to learn,
   so a lesson never teaches "the answer to Text X". It teaches one move (here: feature, quote,
   effect, link), models it on one text and tests it on a different one. Transfer to a new text is
   the proof it was learned.
2. **The question's own words are the target.** Every answer is marked on PCLM, and Purpose comes
   first (C and L can't exceed P under discrete marking). In practice Purpose is "did you answer
   *this* question": the two named effects, "to what extent", "four". Bear trains reading the
   question as part of every skill, and his feedback leads with Purpose.
3. **Model, imitate, fade, on original prose.** The worked example in English is a paragraph of
   writing. Bear writes models only on original or licensed passages, never on the exam text the
   student will answer, and never writes any part of the student's answer (art. 31). The fade goes
   whole model → model with the effect missing → student alone → timed exam answer.
4. **Evidence is the text's exact words.** A quote must be in the text letter for letter; an invented
   or misremembered quote is worse than none. Bear checks every quote (his and the student's) against
   the passage, and keeps quotes short: a few words chosen well beat a copied sentence.
5. **Marking is a judgement within bands, not right or wrong.** There is no single correct answer:
   the scheme's indicative material ends with "Etc.", and disagreeing with the statement is allowed.
   Bear marks against the criteria and the grade grid, rewards valid points that aren't on the list,
   and gives a band plus the one change that moves it up a band, not a tally of missed points.
6. **Time is part of the skill.** Exam English is written against the clock (about 4–5 minutes per
   feature in (iii)). Lessons of 30+ minutes end with a timed answer, and the pace is taught, not
   left to the exam.

## What this needs that doesn't exist yet

- **Bear for English.** `KB_SUBJECTS` in `bear-chat.js` is Biology only, and the knowledge map
  (`kb_section`) has no English. Bear needs English exam-info, the past-question bank and the scheme
  material loaded.
- **Paper 1 texts in the app.** The app holds Paper 1 composing titles and the Question A wording
  (`english-history.json`), but not the passages. Step 6 needs TEXT 1 on screen beside the answer
  boxes. Copyright check first: SEC papers reprint third-party texts (Robson's article is BBC); the
  options are showing the SEC's own PDF page or linking to examinations.ie.
- **Scheme points per Paper 1 Question A part.** The indicative material quoted here was read from
  the PDFs by hand. `ENGLISH_PLAN.md` lists scheme points per question as still to do (for Paper 2);
  Paper 1 needs them too.
- **Whole-answer marking out of 20.** `ask_questions` marks per box. Step 8 needs its five boxes
  marked as one answer on the PCLM combined grade grid (the planned `mark_answer` / apimarker work).
- **Quote checking against a passage.** `english.js` already has `checkQuote` for the quote learner;
  marking needs the same check against the Paper 1 text, for both the student's and Bear's quotes.
- **A timer in lesson mode.** Lesson mode hides the timer today (`body.bear-lesson`). Step 8 needs a
  visible 13-minute countdown.
- **Carry an answer forward.** Step 7's paragraph pre-fills box 2 in Step 8.
- **A lesson runner with branches.** `start_guided_study` / `guideSteps` builds read, recall and cards
  steps from notes. A pre-planned lesson needs fixed steps, a passage, skip rules from the opening
  check, and the 35/15/5-minute cuts, launched from a tile on the home page.
- **A short-question bank for style.** The 15- and 5-minute versions need short questions keyed to
  exam lines and the scheme's indicative material, to pick from.
- **Original teaching passages.** The Savoy passage is a draft written here; it needs the user's
  review, and each future English skill needs its own.
- **Style toolkit notes.** Step 2's list has no home in the app; `ENGLISH_PLAN.md` item 6 ("Paper 1
  skill lessons", language-of-style vocabulary) isn't built.
- **Later:** marking a photo of a handwritten paragraph (art. 35: the exam is handwritten).

## Sources

- `pipeline/exam-info/english.json` (shipped as `english-exam-info.js`): section
  `english-p1-comprehending`, question type "Question A (iii): the writer's style" (marks, 21-minute
  timing, "4 to 5 minutes per element", traps).
- `pipeline/exam-info/english-history.json`: `years.2015–2026.paper1[].qa`, every Question A (iii)
  wording used for the frequency counts.
- `exam-papers/english/2025-higher-paper-one.pdf`: TEXT 1 (Robson), Question A (iii), and the choice
  rule. All Robson quotes are from this paper.
- `exam-papers/english/2025-higher-marking-scheme.pdf`: Text 1 QA (iii) and Text 2 QA (iii)
  expectations and indicative material; Appendix 1 (PCLM criteria), Appendix 2 (grade grids).
- `exam-papers/english/2024-higher-marking-scheme.pdf`: Text 1 QA (iii) indicative material.
- `exam-papers/english/2026-higher-marking-scheme.pdf`: Text 1 and Text 2 QA (iii) ("must engage with
  both"; narrative features: characterisation/setting/plot/dialogue).
- `ENGLISH_PLAN.md` §1–5: PCLM, poetry question angles (language/style 57 of 110), single-text
  technique questions, item 6 (Paper 1 skill lessons not built).
- `pipeline/resources/english/worked-example-guidance.md`: original passages only; claim, reference,
  technique, effect, link.
- `LEARNING.md` arts. 4, 6, 8, 9, 10, 12, 13, 18, 21, 25, 31, 35. `BEAR.md`: Personality; Guided
  study (recall as specific questions, fix-on-the-spot, `ask_questions`, lesson mode).
- `bear-chat.js` (`KB_SUBJECTS`, 500-character answer boxes), `supabase/functions/bear-chat/bear.ts`
  (tool list), `english.js` (`checkQuote`, Paper 1 shows composing titles only).
