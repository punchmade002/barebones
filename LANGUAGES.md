# Languages: the systems a language subject needs

Drafted 2026-12-14. **Proposed, not agreed**: the user picks which systems are in (the
`/add-language-subject` skill asks in phase 0). Covers Irish, French, Spanish, German, Italian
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

## 3. Proposed systems

Built once (the first language is the pilot), then each later language only fills data.
Ranked by marks reached ÷ build cost.

1. **Vocab and phrase trainer** (Clozemaster-style). Topic lists (the LC themes: family, school,
   environment, technology...) plus a frequency list mined by script from past reading and aural
   texts. Each item: target word/phrase, English, one example sentence, audio. Drills: cloze in a
   sentence, typed recall both ways, listen-and-type. Accents strict (a near-miss shows
   "check your accent", not a pass). Spaced repetition: the app has no scheduler today
   (grep of app.js/progress.js, 2026-12-14), so the pilot builds a small one (e.g. Leitner boxes).
2. **Verb and grammar drills** (code, not a model). Conjugation tables from an open library
   (to check: `mlconjug3` / `verbecc` are said to cover Fr/Es/It/Pt; German and Irish need their
   own source, for Irish perhaps the National Morphology Database / Gramadach; licences to check). Endless drills by tense ×
   person × verb, marked by code at zero cost. A short rule card per mistake type ("explain my
   answer"), written once and verified.
3. **Oral coach.** Three parts:
   - *Topic bank*: the standard conversation questions per topic with HL and OL model answers.
   - *My answers*: the student types facts about themselves; a model drafts answers in the target
     language at their level; they edit; the result is drilled as **flexible chunks**, not a
     script (Chief Examiners name memorised material as a top reason marks are lost).
   - *Picture series / role-plays*: Irish sraith pictiúr (20 a year), Spanish role-play cards,
     each with key verbs, a model telling and the follow-up questions examiners ask.
   - *Mock oral with Bear* (later, needs Bear live + speech in): Bear plays the examiner, asks
     follow-ups, ends with a report against the SEC oral criteria (Duolingo Roleplay's report,
     on LC terms). Speech-in for Irish is the hard part (Whisper is weak; ABAIR's ÉIST is the
     Irish recogniser, access to check).
4. **Aural trainer.** Real SEC aural audio (the archive has it; our scraper skips it on
   purpose, `scripts/fetch_exam_papers.py:121`). Cut into the segments the questions use, replay
   one segment, answer, check against the marking scheme, transcript shown after the attempt
   (check first whether the SEC publishes transcripts; a Whisper transcript is model-made
   target-language text and falls under §4).
   Tracks which kinds of detail the student misses (numbers, times, places). Beats the free
   apps on per-segment replay and marking, not on content.
5. **Writing practice + marker.** Past-paper writing tasks by type (opinion piece, letter,
   diary, dialogue; Irish aiste/scéal/díospóireacht/óráid). **Typed** answers (handwriting
   for languages is out for now, apimarker decision 2026-11-22). Marked by the existing marker
   pipeline against the SEC bands (communication + language), errors tagged by type and fed
   back into system 2. A phrase bank for structure (linking words, opinion phrases; also on
   the timeline).
6. **Reading comprehension bank.** The content-subject exam bank (crops, scan, fill, check)
   with a language brief: answers from the scheme only; grammar questions ("find a verb in the
   preterite") checked by code where possible.
7. **Irish literature.** Prós, filíocht, litríocht bhreise: reuse English's poem, quote and
   key-moment systems (`english-poems.js`, `english-quotes.js`, `english-moments.js`), with the
   same copyright rules.
8. **Language Crunch** (open). Crunch cuts facts by exam value; languages have no point graph.
   The equivalent is a marks-per-hour plan by component (oral first, since it's sat in
   March/April). User's call whether this is worth building.

Bear uses all of it: imports vocab, verbs, oral topics and writing bands into the knowledge
map; voice in for oral practice (BEAR.md, LEARNING.md art. 34). TTS voice per language is the
user's pick from listening samples (they rejected six Kokoro English voices on quality; Kokoro's
Fr/Es/It voices are untested; Imogen is English only). Irish needs ABAIR or similar (dialect:
Connacht, Munster, Ulster; licence to check).

## 3b. How this follows LEARNING.md

Art. 2 (not every mark costs the same): systems ranked by the mark split. Art. 5–6 (recall,
spacing): vocab and verbs are recall drills on a schedule. Art. 9 and 13 (worked examples,
guided before solo): model answers and picture-series tellings before the student's own, and
writing models before marked attempts. Art. 12 (mostly right): drills start with frequent
regular verbs. Art. 16–17 (different mistakes, correct before it sets): marked writing tags each
error and sends the student to its drill straight away. Art. 18 (traps in advance): CER traps
become rule cards and oral tips. Art. 34 (short things spoken): voice for oral practice only.
Art. 35 (practise the way you're tested): orals are spoken, but writing is typed for now, not
handwritten (apimarker decision), a known gap.
Teaching first (LESSONS.md): language lessons are not part of this build; Bear-led lessons per
topic come later, in their own sessions, as for content subjects.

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

- Which systems are in, and the pilot language (Irish has the most students and the biggest
  oral; French the biggest MFL cohort).
- Teacher check: who, how many items per language, before or after launch.
- Aural audio: host it ourselves (size, SEC reuse terms) or link to the SEC files.
- Irish dialect for audio; ABAIR access and licence.
- Whether Language Crunch is wanted.
- Whether the NCCA's redeveloped MFL specs (approved May 2025, first-exam year not found)
  change anything for 2027–28.

## 6. Built (shared language systems)

Nothing yet. Each BUILD step of `/add-language-subject` adds a line here: file, what it does,
which language built it, date.
