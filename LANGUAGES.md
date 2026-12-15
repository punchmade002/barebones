# Languages: the systems a language subject needs

Drafted 2026-12-14. **Systems agreed 2026-12-14** (user's replies, §3): all eight are in, with
the changes noted on each. Still open: §5. Covers Irish, French, Spanish, German, Italian
and the other LC languages. English has its own plan (`ENGLISH_PLAN.md`).

## 1. Why languages need new systems

Content subjects are a body of facts: notes → cards → questions → exam bank. A language exam
marks **skills**, and most of the marks are for things you produce or hear, not things you recall:

| Component | Irish (common oral, HL written) | French HL | Spanish HL |
|---|---|---|---|
| Oral | **240 / 600 (40%)**: fáiltiú, poem reading, sraith pictiúr 80, comhrá 120 | 100 / 400 (25%) | 100 / 400 (25%), role-play option |
| Aural | 60 | 80 (20%) | 80 (20%) |
| Reading | 100 + literature 100 (prós, filíocht, litríocht bhreise) | 120 | 70, plus Section B 100 (reading and an opinion piece) |
| Writing | 100 (ceapadóireacht) | 100 | Section C 50 (dialogue/letter, diary/note) |

Sources: `pipeline/exam-info/<lang>.json`, `content/aac/research/<lang>.json`.
So the systems follow the mark split: one per examined component, on a shared vocab/verb base.

## 2. What competitors do (checked 2026-12-14)

"Seen" = read on the product's own page; "reported" = from a review or search summary only.

| Who | What they do for languages | Source |
|---|---|---|
| Duolingo Max | Video Call (open AI conversation with a character), Roleplay (scripted scenario + end-of-session report on accuracy and complexity); Explain My Answer free since Jan 2026. Fr/Es/De/It/Pt only | reported (Duolingo blog + reviews) |
| Babbel / Speak | Speech-recognition pronunciation feedback; Speak is speaking-first AI conversation | reported (vendor comparisons) |
| Busuu | Native speakers correct your written and spoken answers | reported |
| Clozemaster | Real sentences with the rarest word blanked (top-10k frequency list); typed, multiple-choice and listening modes | reported (FAQ + reviews) |
| LingQ | Imported reading/audio with known-word tracking, tap to gloss | reported |
| Educate.ie aural apps (Ir/Fr/Es/De) | Past LC aural audio + transcripts, free, used alongside their printed booklets; no AI | seen (App Store) |
| Studyclix | Past-paper and mock questions sorted by task type (aural by type, opinion pieces by theme, letter/diary/note...), full aural audio tracks with each paper, quizzes, Chief Examiner's Reports, community posts. No oral coach, vocab or verb drills shown | seen (LC French page) |
| SimpleStudy | Generic notes, papers, quizzes, flashcards; nothing language-specific shown | seen (homepage only) |
| LC GPT | Generic AI Qs and solutions; nothing language-specific | seen (App Store) |
| Examinaite | Building an Irish-speaking voice bot for the oral (Dec 2025, "in development") and a scheme-based auto-corrector | reported (Irish Times) |
| Gaelchultúr | Paid human Irish courses; LC oral page didn't load | seen (course list only) |

**The gap:** nobody we found offers LC-specific oral practice marked against the SEC oral
criteria, in any language, and Examinaite is working on it for Irish. Aural audio + transcripts
is a commodity (free from Educate.ie, included in Studyclix). Generic apps (Duolingo etc.) teach tourist language, not
the LC topics, role-plays, sraith pictiúr or opinion piece.

## 3. Systems (agreed 2026-12-14)

Built once (the first language is the pilot), then each later language only fills data.
Ranked by marks reached ÷ build cost.

1. **Vocab and phrase trainer** (Clozemaster-style). **Agreed: one vocab packet per oral/exam
   topic** (the set topics a student can be asked about: sport, plans after school, family,
   school, environment, technology...), each with its own learner that tests the student on that
   packet, plus a frequency list mined by script from past reading and aural
   texts. Each item: target word/phrase, English, one example sentence, audio. Drills: cloze in a
   sentence, typed recall both ways, listen-and-type. Accents strict (a near-miss shows
   "check your accent", not a pass). Spaced repetition: the app has no scheduler today
   (grep of app.js/progress.js, 2026-12-14), so the pilot builds a small one (e.g. Leitner boxes).
2. **Verb and grammar drills** (code, not a model). Conjugation tables from an open library
   (to check: `mlconjug3` / `verbecc` are said to cover Fr/Es/It/Pt; German and Irish need their
   own source, for Irish perhaps the National Morphology Database / Gramadach; licences to check). Endless drills by tense ×
   person × verb, marked by code at zero cost. **Agreed: verb cards** (one per common verb: the
   tables, the irregular forms, an example per tense) alongside a short rule card per mistake
   type ("explain my answer"), written once and verified.
3. **Oral coach.** Three parts:
   - *Topic bank*: the standard conversation questions per topic with HL and OL model answers.
   - *My answers*: the student types facts about themselves; a model drafts answers in the target
     language at their level; they edit; the result is drilled as **flexible chunks**, not a
     script (Chief Examiners name memorised material as a top reason marks are lost).
   - *Picture series / role-plays*: Irish sraith pictiúr (20 a year), Spanish role-play cards,
     each with key verbs, a model telling and the follow-up questions examiners ask.
   - *Mock oral with Bear* (later, needs Bear live + speech in): Bear plays the examiner, asks
     follow-ups, ends with a report against the SEC oral criteria (Duolingo Roleplay's report,
     on LC terms). Viability and pronunciation: §3c.
4. **Aural trainer.** Real SEC aural audio (the archive has it; our scraper skips it on
   purpose, `scripts/fetch_exam_papers.py:121`). **Agreed: change the scraper to download and
   store the aurals** (skill phase 3), and make them **playable by section and by question**:
   each paper's audio is cut into sections and question segments with a timestamp map, so a
   student can play "Section C" or "Q3, second playing" on its own. Replay one segment, answer, check against the marking scheme, transcript shown after the attempt
   (check first whether the SEC publishes transcripts; a Whisper transcript is model-made
   target-language text and falls under §4).
   Tracks which kinds of detail the student misses (numbers, times, places). Beats the free
   apps on per-segment replay and marking, not on content.
5. **Writing practice + marker.** Past-paper writing tasks by type (opinion piece, letter,
   diary, dialogue; Irish aiste/scéal/díospóireacht/óráid). Marked by the existing marker
   pipeline against the SEC bands (communication + language), errors tagged by type and fed
   back into system 2. A phrase bank for structure (linking words, opinion phrases; also on
   the timeline). **Agreed 2026-12-14 (replaces the typed-only rule of 2026-11-22):**
   - *Handwriting checker*: the student photographs a handwritten answer; a vision model reads
     it into text; **the student confirms or corrects the reading before it is marked** (accents
     and fadas are the easiest thing to misread, and a misread accent must not cost them marks).
     Disclaimer on screen: the reader can make mistakes, check the text before marking.
     Known risk from the apimarker tests (2026-11-20/22): the readers tried **add accents the
     student left out**, which would hand out marks not earned, and students were judged
     unlikely to catch it (the reason handwriting was dropped then). So the reader is told to
     copy accents exactly, and it is tested on pages with accents deliberately missing before
     it goes live.
   - *Vocab improver*: after marking, basic words and phrases are flagged with stronger
     alternatives an examiner would reward ("bon" → "enrichissant", "maith" → "thar barr").
     Suggestions come **from the verified topic packets and phrase bank only** (§4), never
     invented on the spot, and each one shows the sentence rewritten so the grammar still fits.
6. **Reading comprehension bank.** The content-subject exam bank (crops, scan, fill, check)
   with a language brief: answers from the scheme only; grammar questions ("find a verb in the
   preterite") checked by code where possible.
7. **Irish literature.** Prós, filíocht, litríocht bhreise: reuse English's poem, quote and
   key-moment systems (`english-poems.js`, `english-quotes.js`, `english-moments.js`), with the
   same copyright rules. **Agreed: quote learners**, with two additions for typing in Irish
   (and later any language with accents):
   - an **"Ignore fadas/accents"** toggle (off by default; when on, á = a for marking, and the
     result still shows the correct spelling);
   - a **"How do I type á?"** button that shows the steps for the student's own device
     (iPhone/iPad and Android: hold the letter; Mac: Option+E then the letter; Windows: the
     Irish or US-International keyboard; Chromebook: the same), detected from the browser,
     with the others one tap away. The same button sits on every typed language drill, with
     the characters taken from that language's data (French è ê ç, Spanish ñ ¿ ¡, German ä ß...).
8. **Language Crunch** (**agreed, works differently**). Crunch cuts facts by exam value;
   languages have no point graph. Instead it plans by **marks per hour**: which components and
   which topics give the most marks for the time left (oral first, since it's sat in
   March/April; the topics most asked in past orals and papers; the writing task types most
   likely to come up). Designed in the pilot's phase 0, not copied from content Crunch.

Bear uses all of it: imports vocab, verbs, oral topics and writing bands into the knowledge
map; voice in for oral practice (BEAR.md, LEARNING.md art. 34). Target-language audio: §3c.

## 3c. Audio and pronunciation (the user's main worry)

Pronunciation counts in the oral, and a student who copies a wrong model voice learns it wrong.
So target-language audio is held to the same bar as target-language text (§4).

**Everything a student is told to copy is pre-rendered, never live.** Vocab, verb cards, model
oral answers, sraith pictiúr tellings, role-plays and the examiner's standard questions are a
fixed list of lines, so each is made once, checked, and stored as a file. That changes the
economics: the cost is per line, once, not per student per play, so the best voices are
affordable, and a person can listen to the files before they ship. Bear's English voice stays
Imogen (local, live); target-language lines use a separate voice per language.

Sources, best first:
1. **Real SEC aural audio** (native speakers): the listening practice itself.
2. **Native-speaker recordings** for the lines that matter most: the oral topic-bank model
   answers and key phrases (a few hundred lines per language, a few hours of a speaker's time;
   guess, not measured). Irish especially, and per dialect if we offer more than one.
3. **Free local TTS, pre-rendered** (user, 2026-12-14: **no paid services**, render time
   doesn't matter). Only weights licensed for commercial use: **Chatterbox Multilingual**
   (MIT, 23 languages incl. Fr/Es/De/It, inaudible watermark) and **Qwen3-TTS 1.7B**
   (Apache-2.0, Fr/Es/De/It; reported to anglicise sometimes) as front-runners, Kokoro
   (Apache-2.0, one French voice) as the baseline. Both front-runners clone a voice from a short
   clip, and the accent follows the clip, so the reference is a native speaker who agreed to it.
   Since time is free: render 3–5 takes per line and keep the one that passes the round trip.
   Ruled out by licence (non-commercial weights): Voxtral TTS, XTTS-v2, Fish Audio, F5-TTS,
   Higgs. Paid cloud voices (ElevenLabs, Azure, Google) are out for now.
4. **Irish** (superseded by §3d: Glór Nua chosen 2026-12-15). ABAIR (TCD) is the best Irish synthesis, free for
   non-commercial use; a paid app needs the team's written permission, so ask them (an email
   costs nothing). Otherwise native-speaker recordings (teachers, Gaeltacht speakers) and the
   SEC aural audio. Checked 2026-12-15 (Hugging Face search + model cards):
   - Chatterbox (the pick for French) has no Irish, and copying an Irish speaker's voice
     doesn't teach it Irish spelling-to-sound rules.
   - OmniVoice (k2-fsa) lists Irish, but its weights are CC-BY-NC: listen-test only, can't ship.
   - "glor-nua-irish-tts-0.6b" (Laneguage, Oct 2026): a Qwen3-TTS fine-tune for Irish, tagged
     Apache-2.0 but gated (needs the user's Hugging Face login to request access), 18
     downloads. Access granted 2026-12-15: trained on Common Voice Irish (CC0, mostly learner
     speech, Munster-leaning), so the licence allows shipping, but the author calls it a
     research release, not a production voice. Listening test: `drafts/lang/irish/voice-test/`.
   - ylacombe VITS "irish" and baby-mynah "irish" are Irish-*accented English*, not Irish.
   - Open native Irish speech to train our own is thin: Living Audio Irish is one *non-native*
     speaker (62 min); Tatoeba-Speech-Irish and Wikimedia-Speech-Irish are Azure-synthetic;
     FLEURS Irish (CC-BY-4.0, ~10 h, many speakers, mixed dialects) is the only real option and
     would blend dialects. Not worth it before ABAIR answers.
   - Dialect matters for Irish: students learn Connacht, Munster or Ulster, so a voice should
     be one dialect, labelled, ideally all three. ABAIR has all three.

**Checks on every rendered file** (pipeline, before shipping):
- *Round trip*: transcribe the file back with Whisper and compare with the text; a mismatch
  (dropped word, wrong word) flags the line for re-render or a human. Cheap, catches gross
  errors, cannot judge accent or liaison. Sentences only: single words mis-transcribe too often
  (homophones) and go to the listening pass. Where Whisper can't do the language (Irish is
  unverified), the human listens to every line, not a sample.
- *Human listening pass*: the teacher check (§5) includes listening to a sample of the audio,
  and every flagged line.
- *Signal check*, first and on every file: loudness and spectral flatness compared with a
  known-good sample of the same voice. Catches audio that is the right length but garbled
  (the Mac GPU turned every Glór Nua take into noise, 2026-12-15; a length check missed it).
- *Report button* on every audio clip in the app ("this sounds wrong"), feeding a re-check list.
- The voice per language is the user's pick from side-by-side samples of the same lines.

**Pronunciation feedback for the student** (three steps, cheapest first):
1. *Record and compare* (no model): the student records a line and plays it back next to the
   model audio. Works offline, every language, costs nothing.
2. *Scored pronunciation*: score the student's recording per word and per sound against the
   expected text. Paid services do this (Azure Pronunciation Assessment) but are out for now;
   the free route is a local phoneme recogniser compared with the expected phonemes
   (espeak-ng), to be tried later. No Irish either way.
   A transcript alone can't do this: speech-to-text guesses the word the student meant and hides
   the mispronunciation. Short lines only, so cost per student stays low.
3. *Mock oral with Bear* (later). Is it viable? Each turn is speech-to-text → Claude → speech.
   - *Pace*: streamed, roughly 1–3 s per reply (guess, to measure), close to a real examiner's pause.
   - *Voice quality*: the examiner's standard questions are a fixed bank, so they are
     **pre-rendered** in the checked voice; only Bear's unscripted follow-ups need live speech,
     and those can be short. The end-of-session report is in English, in Imogen's voice.
   - *Pronunciation*: comes from step 2 on the student's turns, not from the conversation model.
   - *Cost*: a 10-minute mock is a handful of short model calls plus a few minutes of speech
     recognition (guess: tens of cent each, to measure before pricing it; Master tier).
   - *Irish*: the weak link (speech recognition and scoring); likely French/Spanish first.

## 3d. Amendment 2026-12-15: voices chosen

The user listened to side-by-side tests (pages in `drafts/lang/<l>/voice-test/`, scripts and
environments in `~/.cache/lang-voice-test/`) and picked:

| Language | Voice | Licence | Decided |
|---|---|---|---|
| French | **Chatterbox Multilingual**, copying a native speaker's teaching-style clip (~15 s) | MIT (inaudible watermark) | 2026-12-14, over Qwen3-TTS (deleted) and Chatterbox's built-in voice |
| Spanish, German, Italian | Chatterbox Multilingual, same way | MIT | Assumed; each gets its own listening test before it ships |
| Irish | **Glór Nua** v0.1.0-pre (Laneguage), one built-in voice, no copying | Apache-2.0 (trained on Common Voice Irish, CC0) | 2026-12-15: "that'll definitely do" |

**French (and the other Chatterbox languages):**
- The voice copied must be a **native speaker who agreed to it**, recorded speaking slowly and
  clearly, like a teacher. The test copied a LibriVox reader (Ezwa, *La Grammaire de
  Mademoiselle Lili*, public domain); that was for the test only, not to ship.
- 3 takes per line. Chatterbox sometimes runs on (babble or repeats): 2 of 18 takes with the
  native clip, 8 of 36 otherwise. The length check and the Whisper check pick the good take.
- Runs on the Mac GPU (MPS). Needs `setuptools<80` for its watermark library.

**Irish:**
- **Munster-leaning** (89% of the author's test clips), so label it Munster in the app. Connacht
  and Ulster students hear a dialect that isn't theirs; native recordings or ABAIR per dialect
  can fill that later.
- The author calls it a research release: trained mostly on **learner** speech, with no
  native-listener check yet, and asks to be contacted before anyone builds on it. So:
  - a native speaker listens to **every** Irish line before it ships, not a sample;
  - write to the author (via the model page) before launch. Courtesy only: the licence allows it.
- **CPU only.** The Mac GPU garbles its audio into noise; on the CPU it matches the author's
  samples. About 25 s per take. Pinned to `qwen-tts 0.1.1` and `transformers 4.57.3`. Load from
  the local snapshot path, because its offline mode breaks the loader.
- Write numbers in words in the source text; how it reads digits is unchecked.
- Access needed the user's Hugging Face account (gated); the model is 4.7 GB in the cache.

## 3b. How this follows LEARNING.md

Art. 2 (not every mark costs the same): systems ranked by the mark split. Art. 5–6 (recall,
spacing): vocab and verbs are recall drills on a schedule. Art. 9 and 13 (worked examples,
guided before solo): model answers and picture-series tellings before the student's own, and
writing models before marked attempts. Art. 12 (mostly right): drills start with frequent
regular verbs. Art. 16–17 (different mistakes, correct before it sets): marked writing tags each
error and sends the student to its drill straight away. Art. 18 (traps in advance): CER traps
become rule cards and oral tips. Art. 34 (amended 2026-12-15): every line in the language has a recording; Bear's English voice stays optional.
Art. 35 (practise the way you're tested): orals are spoken, and writing can be handwritten and
photographed (handwriting checker, system 5), as in the exam.
Teaching first (LESSONS.md): language lessons are not part of this build; Bear-led lessons per
topic come later, in their own sessions, as for content subjects. Their rules were agreed
2026-12-15: LESSONS.md §22, and LEARNING.md art. 16, 31, 32, 34 and Part VII (art. 37-41).

## 4. Hard problem: is the target-language text right?

Model-written French, Spanish and especially Irish can be wrong in ways a Haiku check against a
package won't catch (the Spanish lesson draft marks every model line [UNVERIFIED]).
Allowed sources for target-language text, best first:
1. SEC papers, schemes and aural audio, verbatim.
2. Code from a verified data source (conjugation tables, morphology database).
3. Sonnet-written, then an independent Sonnet verify pass, then a teacher check on a sample
   before it ships. Marked `verified: "model"` until the teacher check, `"teacher"` after.
Haiku never writes or checks target-language text.

## 5. Open decisions (user)

- The pilot language (Irish has the most students and the biggest
  oral; French the biggest MFL cohort).
- Teacher check: who, how many items per language, before or after launch.
- Aural audio is stored (agreed); still open: whether the SEC's reuse terms let us serve it to
  students from our own host.
- Irish: other dialects later (ABAIR permission or native recordings); Glór Nua is Munster (§3d).
- Voices are chosen (§3d). Still open: the native French speaker whose voice we copy, and who
  does the native listening pass for Irish.
- Pronunciation scoring service (step 2 of §3c): which, and which tier gets it.
- Whether the NCCA's redeveloped MFL specs (approved May 2025, first-exam year not found)
  change anything for 2027–28.

## 6. Built (shared language systems)

Nothing yet. Each BUILD step of `/add-language-subject` adds a line here: file, what it does,
which language built it, date.
