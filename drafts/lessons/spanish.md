# Spanish: writing a full-marks turn (every part of the message, every verb right)

Higher Level. One "turn" is one English prompt in Section C that you answer in Spanish:
a dialogue turn or letter point (6 marks), or a diary or note point (5 marks). The same
6-mark turn comes back in the oral role-play.

**A note on grounding.** The SEC schemes give the marking bands for Section C but no
sample answers. So every Spanish model line below was written for this lesson and is
**[UNVERIFIED]** until a Spanish teacher checks it. Grammar explanations (preterite or
imperfect, *cuando* + subjunctive, *ser* or *estar*) are general grammar knowledge: the repo
holds no Spanish grammar content. They are marked [UNVERIFIED] too. Prompts, mark
allocations and band wording are quoted from the repo.

## Why this skill

- **It is the scale behind 80 of the 400 Higher Level marks.** Section C Q1 (dialogue *or*
  letter) is 5 turns x 6 marks = 30. Q2 (diary *or* note) is 4 points x 5 marks = 20, marked
  on the same idea (2025 HL scheme, `exam-papers/spanish/text.json`). The oral role-play is
  five turns of 6 = 30 marks (`content/aac/research/spanish.json`, from a teacher handout of
  the SEC cards). 30 + 20 + 30 = 80. (Written 220 + aural 80 + oral 100 = 400:
  `pipeline/exam-info/spanish.json` timingNote.)
- **It comes up every year, with no choice that avoids it.** "The format every year"
  (`pipeline/exam-info/spanish.json`, dialogue construction). Both options of Q1 and both
  options of Q2 use per-turn marking, so every HL candidate is marked this way on 50 written
  marks.
- **The marking scheme states what it is, in two lines.** 2025 and 2024 HL schemes:
  "6 marks: Communicative intention fulfilled. Verbs must be correct for full marks." The
  4 to 5 band is "more or less fulfilled. Verbs generally correct". The 2 to 3 band
  includes "Incorrect verb usage/ tenses wrong". So a turn earns 6 when it gets **the whole
  message** across with **correct verbs**. Those are the two things this lesson trains.
- **It unlocks the rest of the writing.** The opinion piece (50 marks, the largest single
  task) has a 25-mark Language band whose top band includes "Correct usage of tenses"
  (2025 scheme, Section B Q5). A student who can tag and build a correct verb for each part
  of a prompt has the core of that band too. The opinion piece adds argument and
  structure on top, so it is a later lesson that builds on this one.
- **Why it shows how Spanish is learned.** Spanish is learned by *producing* meaning from
  what you know, under a verb gate. It is not learned by memorising text. Teacher guides
  quoting the Chief Examiner name memorised material as one of the three main reasons
  marks are lost in the oral (`content/aac/research/spanish.json`). The exam-info says
  of Section C: "It is a message, not a translation: if you do not know a word, say it
  another way". This lesson teaches exactly that: break the prompt, choose the tense, then
  say it in Spanish you are sure of.
- **Why not something else.** The opinion piece is several skills at once. The aural needs
  audio the app doesn't have. The comprehension "exact transcription" questions are a
  narrow copying technique. The turn is the smallest piece that carries real marks on its
  own.

## By the end the student can

Take any Section C prompt, count every piece of the message, and write it in Spanish with
each verb in the right tense and person. Where they don't know a word, they say it another
way, so the turn reaches 6/6 (or 5/5 on a diary or note).

## Builds on

1. **Preterite of the commonest verbs**, regular (*hablé*) and the irregulars that appear
   in nearly every past-tense prompt (*fui, tuve, hice*).
2. **Talking about the future and about wishes**: *ir a* + infinitive (*voy a quedarme*)
   and *me/te gustaría* + infinitive.
3. **Talking to the other speaker**: *tú* forms in questions (*¿vas…?, ¿te gustaría…?*).
4. (Probe, not a prerequisite.) Whether they can already do the skill itself.

## The full lesson (about 35 minutes)

Everything the student answers goes in `ask_questions` boxes, marked on Sonnet with the
band words below in the `marking` field. Bear never writes the answer to a practice turn
before the student has tried it (art. 31). Help comes as a nudge ("which tense?"), then a
hint (the infinitive), then one worked piece.

### Step 1 — The deal (1 min)

**Bear:** "Section C is marked turn by turn. A turn gets 6 when the whole message is there
and every verb is right. Miss a piece or a tense and you're on 4 or 5. Today you'll learn
to get the 6 every time."

Student: reads it. No question yet: the check follows straight away.

### Step 2 — Opening check (3 min)

**Bear:** "Three quick ones first, so I don't teach you what you already know."

`ask_questions`, title "Before we start":

| # | Question | Expected | Likely wrong answers |
|---|---|---|---|
| Q1 | "In Spanish: *I went*, *I had*, *I spoke*." | *fui, tuve, hablé* [UNVERIFIED] | *fue* (that's he/she); *tení* (made regular); *hable* without the accent (a different form, not the past) |
| Q2 | "In Spanish: *I'm going to stay at home.* Then ask a friend: *Would you like to come?*" | *Voy a quedarme en casa* / *Me voy a quedar en casa*. *¿Te gustaría venir?* [UNVERIFIED] | *Voy quedarme* (no *a*); *¿Gustarías venir?* (*gustar* used like *like*); *¿Le gustaría…?* to a friend (that's *usted*) |
| Q3 (probe) | Real 2023 HL prompt, coach dialogue: "Tell him that seems ok, but you will arrive a bit late as your classes in the university don't finish until six thirty every day." | Three pieces: seems OK (present), will arrive a bit late (future), classes don't finish until 6:30 (present). Model: *Me parece bien, pero voy a llegar un poco tarde porque mis clases en la universidad no terminan hasta las seis y media todos los días.* [UNVERIFIED] Marked on the 6-mark band. | Drops "every day" or the reason. *Llego tarde* (present for a future: message mostly there, 4 to 5). *Las seis y treinta* (accept: the message is intact) |

**Branches**

- **Q1 wrong → Fix A before Step 3 (1 min).** Bear: "*Fui, tuve, hice* are irregular. They
  don't follow *hablé*, so they have to be learned as they are. *Fui* = I went (and I was).
  *Fue* is he or she." [UNVERIFIED] One check, worded differently: "Write *she went* and
  *she had*." Expected *fue, tuvo*. Still wrong → Bear notes it for the profile (art. 23)
  and keeps a three-verb reminder pinned above the answer boxes for this lesson (see
  needs).
- **Q2 wrong → Fix B (1 min).** For *voy quedarme*: "*Ir a* always keeps its *a*: *voy a*
  + infinitive." For *gustarías*: "*Gustar* works backwards. The thing pleases you:
  *te gustaría* = would it please you. To a friend it's *te*; *le* is for *usted*."
  [UNVERIFIED] One check: "Ask a friend: *Would you like to eat?*" Expected *¿Te gustaría
  comer?*
- **Q1 and Q2 both wrong (two gaps in the verb forms = a pattern, art. 19).** Bear: "The
  method works, but the verbs underneath are shaky. I'd do the past-tense lesson first.
  It's 15 minutes. Switch, or carry on?" Carry on → Fix A and Fix B both, then Step 3.
- **Q3 scores 6/6 → skip Steps 3 and 4.** Bear: "You already do it: every piece, right
  tenses. Let's make it harder." Go to Step 5 (art. 12: near 100%, make it harder; art. 21:
  test it rather than take their word).
- **Q3 scores 4 to 5 → normal path.** Bear uses their own Q3 as the "before" in Step 3:
  "This is a 4. Here's why."

### Step 3 — The method: count, tag, say it simply (4 min)

Three moves, one at a time (art. 8). A question comes after the second move. Bear
doesn't stack all three.

**Bear (move 1, count):** "First, count the pieces. Every *say*, *tell*, *ask* and every
*and* or *because* that starts a new idea is a piece. The 6 needs all of them."

**Bear (move 2, tag):** "Then write the tense above each piece *before* any Spanish. The
English tells you: *three years ago* is past, *next year* is future, *would* is
conditional, *ask him* is a question to *tú*."

Trap warning before they try (art. 18, from `pipeline/exam-info/spanish.json` dialogue
traps: "Wrong tense for a verb: it costs the 6"; "Not reading the examiner's lines"):
"Two things lose the 6 most often: a wrong tense, and a piece you forgot. The forgotten
one is usually the *ask him* at the end."

`ask_questions`, title "Count and tag". One question, the real 2025 HL prompt (Jorge,
Erasmus, turn 2):

> "Say that your sister did Erasmus in Austria three years ago, she enjoyed the experience
> and made friends from different countries. Ask him where he's planning to study. — How
> many pieces? Write the tense for each. No Spanish yet."

Expected: **4 pieces.** (1) sister did Erasmus in Austria three years ago: past
(preterite). (2) she enjoyed it: past (preterite). (3) she made friends from different
countries: past (preterite). (4) ask where he's planning to study: present or *ir a*,
question to *tú*.

| Wrong answer | Bear's fix (2 to 3 lines) | One check, worded differently |
|---|---|---|
| "3 pieces" (missed the question) | "*Ask him* is a piece. It's worth as much as the rest, and it's the one people drop. Count every *say* and *ask*." | 2024 HL prompt: "Say that she is right, the worst thing is that you have no summer clothes and you need to go shopping. Ask if there is a shopping centre nearby." How many pieces? (Expected 4: she's right / no summer clothes / need to go shopping / ask if there's a centre.) |
| Tags "enjoyed" as imperfect | "One finished experience in the past is preterite. Imperfect is for background and *used to*." [UNVERIFIED] | "Tag it: *We used to go to Kerry every summer.*" (Expected imperfect.) |
| Tags piece 4 as past (copying the tense of the others) | "Each piece gets its own tense. *Where is he planning*: that's now, about the future." | "Tag it: *Say you went to Madrid last year and you're going back next summer.*" (Expected past, then future.) |

**Bear (move 3, say it simply):** "Last: write each piece in Spanish you're *sure* of.
It's a message, not a translation. If you don't know *enjoyed*, *le encantó* says the same
thing. The scheme ignores small slips that don't change the message. A wrong verb isn't
small."

Source for the last line: 2025 scheme, "Minor inaccuracies (i.e. which do not distort
'message') should be ignored. Verbs must be correct for full marks."

### Step 4 — Worked example, thinking out loud (5 min)

Bear writes the same 2025 turn himself. He shows each decision as he makes it (art. 9),
one piece per line:

> **Piece 1** (past, *she*): *Mi hermana hizo Erasmus en Austria hace tres años.*
> "*Hace* + time = ago. *Hizo*, not *hice*: it's her, not me."
>
> **Piece 2** (past, *she*): *Le encantó la experiencia*
> "I don't trust myself with *disfrutar de*, so I use *encantar*. Same message, a verb I
> know."
>
> **Piece 3** (past, *she*): *y allí hizo amigos de muchos países.*
>
> **Piece 4** (question, *tú*): *¿Dónde piensas estudiar?*
> "Jorge is a friend, so *tú*. Upside-down question mark at the start."

All model Spanish [UNVERIFIED].

Then one question (art. 10, ask why), `ask_questions`:
"Why *le encantó* and not *me encantó*?"
Expected: because it's the sister who enjoyed it, not me (*le* = to her).
Wrong: "it's more polite". Fix: "*Me* is *to me*. The prompt is about your sister, so
*le*. Getting the person wrong changes who did it, and that changes the message." Check:
"Write: *My brother loved the food.*" Expected *A mi hermano le encantó la comida.*
[UNVERIFIED]

### Step 5 — Partly finished (5 min)

Real 2024 HL prompt (Gabriela, Murcia, turn 2):

> "Tell her that you only have your rucksack, as your suitcase didn't arrive from Dublin.
> The airline is looking for it and they are going to call you when they find it."

Bear does the counting and tagging, and writes pieces 1 to 2. The student writes pieces
3 to 4 (art. 9: fading).

**Bear:** "Four pieces: only the rucksack (present), suitcase didn't arrive (past),
airline is looking (present), they'll call when they find it (future). I've done the
first two. You do the rest."

> *Solo tengo mi mochila, porque mi maleta no llegó de Dublín.* [UNVERIFIED]
> *______________________________*

Expected (any that carries both pieces with correct verbs):
*La aerolínea la está buscando y me van a llamar cuando la encuentren.* Or the
safe-Spanish version: *Están buscando la maleta. Si la encuentran, van a llamarme.*
[UNVERIFIED]

Trap warning *before* they write (art. 18): "Careful with *cuando* about the future: it
needs a special form (*encuentren*). Not sure? *Si la encuentran* gets the same message
across." [UNVERIFIED grammar. Whether an examiner treats *si* for *when* as "message
fulfilled" is also UNVERIFIED: our reading of "minor inaccuracies… ignored".]

| Wrong answer | Bear's fix | One check |
|---|---|---|
| *cuando la encuentran* | "After *cuando*, talking about the future, Spanish uses the subjunctive: *encuentren*. Or dodge it with *si*." | "Write: *I'll ring you when I arrive.*" Expected *Te llamo / Te voy a llamar cuando llegue* or *si llego…* [UNVERIFIED] |
| Leaves out "when they find it" | "That's half of piece 4 gone, so the message is 'more or less'. That's a 4 or 5, not a 6. *Si la encuentran* is four words." | "Count the pieces: *Say the bus is late and you'll text her when it comes.*" (Expected 2, then write piece 2.) |
| Gets stuck on *airline* | Nudge only: "You don't need *airline*. Who's looking? *They* are." | None needed if the second try is right. |
| *Van a llamar yo* | "*Me* goes before the verb or on the end: *me van a llamar* / *van a llamarme*." | "Write: *They are going to help me.*" Expected *Me van a ayudar.* |

### Step 6 — On your own (6 min)

Real 2023 HL prompt (basketball coach, turn 2). No help unless asked; help is staged
(nudge → hint → one piece, art. 31):

> "Say that you have never played basketball, you prefer Gaelic football. There was a good
> team in your school and they won the final last year."

**Bear:** "Your turn, start to finish. Count and tag first, in your head or on paper. Then
write it."

Expected: **4 pieces, 3 tenses.**
*Nunca he jugado al baloncesto. Prefiero el fútbol gaélico. Había un buen equipo en mi
colegio y ganó (ganaron) la final el año pasado.* [UNVERIFIED]

Marked on the 6-mark band. Bear's marking gives the band and names each piece as there or
missing, and each verb as right or wrong.

| Wrong answer | Root cause (art. 15, 16) | Bear's fix | One check |
|---|---|---|---|
| *Hubo un buen equipo* or *fue un buen equipo* | Preterite vs imperfect (misconception) | "*There was a good team* is background: how things were. That's imperfect, *había*. *Won the final* is one event: preterite." [UNVERIFIED] | "Write: *It was raining when we arrived.*" Expected *Llovía cuando llegamos.* |
| *Prefero* | Didn't know the stem change | "*Preferir* changes e to ie when the stress falls on it: *prefiero*." [UNVERIFIED] | "Write: *I want to play.*" Expected *Quiero jugar.* |
| *Nunca jugué* | Not an error for the message | Accept. "*Nunca he jugado* is more natural for *have never*, but yours gets the message across." [UNVERIFIED how examiners treat it] | None |
| *Ganamos* (we) | Person slip | "The prompt says *they* (the team). *Ganó* or *ganaron*." | None: a slip, so it's noted, not re-taught (art. 16) |
| Leaves out *last year* | Missing piece detail | "*Last year* is part of the message. *El año pasado*: two words." | None |

**Branch (art. 12, aim for mostly right):** below 4/6 here → Bear repeats Step 5 with a
different partly-finished turn (2023 coach turn 4) before Step 7. At 6/6 → Step 7 as
planned.

### Step 7 — Exam questions, marked with the scheme (8 min)

**Bear:** "Real exam now. Three parts from 2025, 16 marks. Write them as you would in
June."

`ask_questions`, title "2025 HL, Section C":

1. **Q1(a), last turn, 6 marks.** "Ask him if he would like to go out at the weekend to
   celebrate. Say there is a concert in the stadium on Saturday and many of your friends
   are going to be there."
   Pieces: would like to go out to celebrate (conditional, *tú* question); there's a
   concert on Saturday (present *hay*); friends are going to be there (*ir a* + *estar*).
   Model: *¿Te gustaría salir el fin de semana para celebrarlo? Hay un concierto en el
   estadio el sábado y muchos de mis amigos van a estar allí.* [UNVERIFIED]
2. **Q2(b) note to Clara, point 3, 5 marks.** "Say that you did not sleep well because of
   the heat." Model: *No dormí bien por el calor.* [UNVERIFIED]
3. **Q2(b), point 4, 5 marks.** "Ask her if you could move to a different room." Model:
   *¿Podría cambiarme a otra habitación?* [UNVERIFIED]

**Marking (scheme bands, 2025 HL, quoted):**
Turn (6): "6 marks: Communicative intention fulfilled. Verbs must be correct for full
marks. 4 ‐ 5: …more or less fulfilled. Verbs generally correct. 2 ‐ 3: Some
communicative intention fulfilled… Incorrect verb usage/ tenses wrong. 1: Very small
part… 0: No communication of message."
Note point (5): "5 Communicative intention fulfilled. Verbs correct. 4 …more or less
fulfilled. Verbs generally correct. 3 …a few grammatical errors & spelling mistakes. 2 Some
communicative intention… 1 Very small amount… 0 Message not communicated." Also: "the
same mistake will not be penalised twice."

The scheme marks a turn as a whole, not piece by piece. Bear's working rule is that a
missing piece means "more or less fulfilled", so 4 to 5 at best. That is our reading of
the band words [UNVERIFIED against examiner practice].

| Wrong answer | Likely band | Bear's fix |
|---|---|---|
| *¿Quieres salir…?* | Message across, verb correct: likely 6 [UNVERIFIED] | Accept. "*Te gustaría* matches *would like* exactly, but yours works." |
| *…van a ser allí* | 4 to 5 (verb error) | "Being somewhere is *estar*: *van a estar allí*." [UNVERIFIED] Check: "Write: *My parents are in Madrid.*" Expected *Mis padres están en Madrid.* |
| Leaves out the friends piece | 4 to 5 | "Three pieces, you wrote two. Count before you write." |
| *No duermo bien* | 2 to 3 ("tenses wrong") | "*Did not sleep* is one finished night: preterite, *no dormí*." Check: "Write: *I slept ten hours.*" Expected *Dormí diez horas.* [UNVERIFIED] |
| *…porque el calor* | 4 (message intact, small grammar slip) | "*Porque* needs a verb after it; *por* takes a noun. *Por el calor*, or *porque hacía calor*." [UNVERIFIED] |
| *¿Puedo mover a otra habitación?* | 4 (message more or less) | "*Mover* is moving an object. You're changing rooms: *cambiarme de habitación*." [UNVERIFIED] |
| *¿Podrías…?* to Clara | Usually still 5 [UNVERIFIED] | Mention once: "The exam-info flags notes that are too informal to someone you don't know. *Podría* (I could) dodges the problem: it's about you." |

Wrong answers in Step 7 get the same fix-then-one-check routine as earlier, but only for
the root cause that cost marks, and one at a time.

### Step 8 — Close (2 min)

**Bear:** gives the score out of 16 and names the *one* thing that cost the most, if
there was one. Example: "13/16. Both lost marks were the same thing: past tense for a
finished event. That's going in your review for Thursday." That error is saved to the
profile, and a review is scheduled (art. 6, art. 19: two errors with one cause = a
pattern).

If the past-tense pattern showed up, the next lesson is the preterite lesson. If not, the
next lesson is the letter point (same turn, but the scheme wants each point "developed and
expanded").

Optional transfer, once voice exists (art. 34): "Say your Step 7 turn out loud. That's
exactly what the role-play asks, and the role-play is marked on the same 6s."

No closing recap, and no "what do you remember?".

## The 15-minute version

| Kept | Cut |
|---|---|
| Step 1 (30 s) | Step 4's "why *le*" question |
| Opening check Q1 and Q3 only (2 min). Q2 is folded into the fix for Q1 if it's wrong | Step 6 (solo) |
| Step 3: count and tag, one question (3 min) | Step 7's full exam set |
| Step 4: worked example, no extra question (2 min) | Step 8 transfer |
| Step 5: partly finished (3 min) | |

**Ends with short written questions picked by the system (4 min).** Three single-point
prompts from real note and diary points, each needing one tense decision and one sure
verb. Each is marked out of 5 on the note band:

1. 2023 HL note: "Say you got up early to go for a swim in the sea." Expected *Me levanté
   temprano para nadar en el mar.* (reflexive preterite)
2. 2024 HL note: "Say that the chef just rang to say that he is sick." Expected *El
   cocinero acaba de llamar para decir que está enfermo.* (*acabar de* = just; *estar*
   for being sick)
3. 2025 HL diary: "Say how you met one of your new Spanish friends." Expected *Conocí a
   Lucía en la cola del festival.* or similar (*conocer* in the preterite = met)

All [UNVERIFIED]. The system picks these three by default. If the opening check showed a
weak tense, it swaps in points that test that tense. Wrong answers get one fix and one
check. Then the lesson ends with the score out of 15.

## The 5-minute version

**One real turn, done properly, marked like June.** Five minutes buys one complete 6-mark
rep: count, tag, write, get marked by the scheme's bands, fix the one thing that cost
marks. That is the whole skill in miniature, and it is worth doing on its own. Each rep is
a real Section C mark rehearsed, and the score is comparable with the next rep (art. 22).

Default prompt (system swaps it for one that targets the student's known weak tense):
2024 HL, Gabriela turn 1:

> "Say that it was a long journey because you had to get up very early to get a bus to
> Dublin airport. Then your flight was delayed because of the bad weather."

| Time | What happens |
|---|---|
| 0:00 | **Bear:** "One exam turn, 6 marks. Count the pieces and tag the tenses first." Box 1: "How many pieces? Tense for each?" |
| 0:45 | Marked at once. Expected: 4 pieces, all past (long journey; had to get up early; to get a bus; flight delayed by weather). Miss one → Bear names it in one line, no re-teach. |
| 1:15 | Box 2: "Now write it." Nudge if stuck on *delayed*: "Don't know *delayed*? Say it left late." |
| 3:30 | Marked on the 6-mark band, with the scheme's words. Model for comparison *after* marking: *Fue un viaje muy largo porque tuve que levantarme muy temprano para coger un autobús al aeropuerto de Dublín. Después mi vuelo salió tarde por el mal tiempo.* [UNVERIFIED] |
| 4:00 | Below 6 → the fix for the one root cause (2 to 3 lines) and ONE check worded differently. Example for *tenía que* vs *tuve que*: "Write: *Yesterday I had to work.*" Expected *Ayer tuve que trabajar.* [UNVERIFIED]. At 6/6 → "That's a 6. Same again tomorrow with a harder one." |

## How this subject is learned

1. **Marks go to the message, gated by the verb.** Spanish writing is marked as
   "communicative intention fulfilled" plus "verbs correct" (2024 and 2025 schemes), not
   for elegance. So every Spanish lesson trains two separate checks: did all of it get
   across (count the pieces), and is each verb right (tag, then build). Bear marks
   productive answers on the scheme's bands, piece by piece, and says which check failed.
2. **Say what you know, not what the English says.** Paraphrasing into Spanish you are sure
   of is an exam skill, not a cop-out. The scheme ignores slips that don't distort the
   message, and the exam-info says "a message, not a translation". Bear teaches swaps
   (*le encantó* for *disfrutó*, *si* for *cuando* + subjunctive, "left late" for
   "delayed") and nudges with "who's doing it?" rather than giving the word.
3. **The verb is the root cause behind most lost marks, so verb gaps outrank topic gaps.**
   The same handful of forms (preterite irregulars, imperfect for background, *ir a*,
   *gustaría*, *estar* for location) decide marks in the dialogue, letter, diary, note,
   opinion piece and role-play. A verb error found in one lesson is a pattern to track
   across all of them (art. 15, 19). It should send the student to a short verb lesson, not
   to "more practice on dialogues".
4. **Each piece gets its tense from the English, before any Spanish is written.** The
   time word (*ago, last year, next, would, used to*) decides the tense. Tagging first
   separates choosing the tense from forming the verb, and those are two different
   mistakes with two different fixes (art. 16).
5. **One skill, four exam formats, two modes.** The same turn is examined in writing
   (dialogue or letter 6s, diary or note 5s) and spoken (role-play 6s). Lessons end by
   moving the skill to another format. Bear must also tell students which mode a question
   is in. Reading questions demand *exact transcription* from the text ("no marks if words
   are added or left out"). Writing questions give "no marks for phrases taken directly
   from the text" (2025 scheme). Copying is required in one and punished in the other.
6. **Built from fresh prompts, never memorised blocks.** Memorised material is a named
   reason for lost oral marks (Chief Examiner via teacher guide,
   `content/aac/research/spanish.json`). Practice uses prompts the student hasn't seen.
   What they learn to keep is a few verb frames and the count-tag-say method, not scripts.

## What this needs that doesn't exist yet

- **Spanish content in the app.** Spanish has exam-info, an oral guide, past-paper PDFs and
  their text. It has no notes, flashcards, test questions, Crunch or exam-question bank.
  `get_section` has nothing to read. A `spanish-exam-questions.js` is needed with each
  Section C prompt split into its turns and pieces, with year, part and marks. Bear needs a
  tool to fetch a turn by id.
- **Teacher-verified model answers and grammar notes.** The SEC publishes no Section C
  sample answers, and the repo holds no Spanish grammar. Every model line and grammar
  explanation here is [UNVERIFIED]. To meet art. 4 and 32, Bear needs a checked bank:
  model turns per prompt, plus a short verb reference (preterite irregulars, imperfect
  uses, *ir a*, conditional, *ser*/*estar*, *cuando* + subjunctive).
- **Band marking for productive answers.** `ask_questions` marks per question but doesn't
  know the 6-mark and 5-mark bands, or how to report piece by piece and verb by verb. It
  needs a marking mode that takes the band descriptors and the prompt's pieces.
- **A lesson runner.** `start_guided_study` runs read, recall, cards and past paper per
  subsection. It can't run: an opening check that branches (skip steps, insert a fix);
  worked → partly finished → solo → exam; 35, 15 and 5-minute variants; a home-page lesson
  tile that starts it.
- **A partly-finished answer box.** A box prefilled with Bear's half that the student
  completes (Step 5).
- **A pinned reminder card.** A small reference that stays above the answer boxes for the
  lesson (e.g. *fui / tuve / hice*) after a fix. `show_checklist` isn't meant for this.
- **Spanish characters on every keyboard.** Quick buttons for á é í ó ú ñ ü ¿ ¡ under the
  answer boxes. A decision is also needed on whether typed missing accents count as
  errors. (*hable* vs *hablé* is a different verb form.)
- **Per-student verb-error tracking.** Errors tagged by root cause (tense choice, form,
  person, *ser*/*estar*) in the Bear profile, so patterns across lessons (art. 19, 23)
  choose the next lesson and the spaced review.
- **Voice for the role-play transfer.** The student says a turn aloud and gets it
  transcribed and marked on the same 6s, with pronunciation notes later (art. 34;
  `content/aac/research/spanish.json` role-play section).
- **Handwritten answers (art. 35).** Marking a photo of a handwritten Spanish turn, since
  June is handwritten.
- **A Spanish lesson catalogue.** This lesson points to "the preterite lesson" and "the
  letter point lesson". Neither exists.

## Sources

- `exam-papers/spanish/text.json`
  - `2025-higher-exam-paper.pdf`: Section C Q1(a) Jorge/Erasmus (turns 2 and 6), Q2(b)
    note to Clara (points 3 and 4), Q2(a) diary (point 3)
  - `2024-higher-exam-paper.pdf`: Q1(a) Gabriela/Murcia (turns 1, 2 and 3), Q2(b) note to
    Elena (point 1)
  - `2023-higher-exam-paper.pdf`: Q1(a) basketball coach (turns 2, 4 and 5), Q2(b) note to
    Iker (point 1)
  - `2025-higher-marking-scheme.pdf`: Guidelines for Section C, criteria for Q1 dialogue
    and letter (6-mark bands) and Q2 diary and note (5-mark bands), Section B Q5 Language
    band, "No marks… for phrases taken directly from the text", Section B Q1 exact
    transcription
  - `2024-higher-marking-scheme.pdf`: same Section C criteria
- `pipeline/exam-info/spanish.json` (built into `spanish-exam-info.js`): totals and weights
  (timingNote), section `spanish-c` question types (dialogue, letter, diary, note: marks,
  traps, "The format every year", situation frequency 2004–2025), section `spanish-c` tips
  ("a message, not a translation"), section `spanish-b` opinion piece, section
  `spanish-a` exact-transcription rules
- `content/aac/research/spanish.json`: role-play 5 x 6 = 30 (teacher handout of the SEC
  cards), Chief Examiner on memorised material (via teacher guide), oral 100 marks
- `LEARNING.md`: articles 4, 6, 8, 9, 10, 12, 15, 16, 18, 19, 21, 22, 23, 31, 32, 34, 35
- `BEAR.md`: Personality, Guided study
- `supabase/functions/bear-chat/bear.ts`: `ask_questions` (marking field, 1 to 5
  questions)
