# Lesson building at the cost floor

Written 2026-12-15. LESSONS.md §20 is the binding summary; this file is the process and the list behind it.

**The user's decision (2026-12-15, verbatim):** "lets keep it to sonnet for the writing, opus for the planning. Apart
from those we should be working at the absolute cost floor".
- **Opus plans:** the series plan and the outline, and changes to them.
- **Sonnet writes:** the lesson file, the visuals, chapter-test wording, and fixes to those files.
- **Everything else is a script, or Haiku where something must be read:** evidence, reviews, fact checks, diff checks.
- **Using Sonnet anywhere that isn't writing is the user's call.** That includes a review. This file never assumes it.

**Rules that don't change for cost:**
- §2's gates: the user agrees the series plan and each outline, and signs off each lesson.
- One subject at a time.
- §17's checks: tests, the worked example against the scheme, the play-through, phone width in light and dark, and
  real taps.
- Teaching first (§6), and plain, direct language (§7).
- Where an item below would replace an agent's judgement with a script, the script finds problems; it doesn't approve
  the lesson.

**What we measured** (Statistics 1, 2026-12-15, from the agents' transcripts):
- **Context re-reads were about three quarters of the API-priced cost.** Agents ran 40–70 turns, and their context
  grew to 400–630k tokens.
- **Every agent started at about 72k tokens** before reading anything.
- **One image was opened four times.**
- **Four review rounds.**
- **A 3-turn agent cost $0.34.**

So the levers, in order: fewer turns, a smaller context on each turn, a smaller starting baseline, then cheaper models.
Plan % is the real cost; dollars only compare runs ("How to measure" below).

## 1. The process for each lesson

**Abbreviations:**
- **Bundle:** one file, built by a script, holding everything a stage needs. The agent reads nothing else.
- **Max turns:** the agent's turn cap, set in the workflow. A turn is one model call, so each tool call costs a turn.

**Scripts:**
- **Exist today:**
  - `scripts/check_lesson_series.cjs` (maths only: it needs `skill-tags.json`);
  - `scripts/chapter_questions.cjs` (prints the parts tagged to a chapter; for maths it printed marks only, with empty
    text, on maths22; probably the maths parts are images only, but that is unchecked);
  - `tests/lessons.test.cjs`;
  - `scripts/build_subject_pages.ts`;
  - `scripts/lesson_audio.py`;
  - `scripts/lesson_cost.py`;
  - `scripts/bear-sim/`.
- **Written 2026-12-15** (each has `--self-test`, run against maths Statistics 1/2; helpers `scripts/_lesson_lib.cjs`,
  `scripts/lib_lesson_outline.cjs`, `scripts/lesson_lib.cjs` are not commands):
  - `scripts/next_lesson.cjs`
  - `scripts/evidence_bundle.cjs`
  - `scripts/check_evidence.cjs`
  - `scripts/series_bundle.cjs`
  - `scripts/lesson_bundle.cjs`
  - `scripts/check_outline.cjs`
  - `scripts/lesson_skeleton.cjs`
  - `scripts/check_lesson_extra.cjs`
  - `scripts/diff_steps.cjs`
  - `scripts/make_preview.cjs`
  - `scripts/wire_lesson.cjs`
  - `scripts/play_lesson.ts` (prints the play-through plan; Playwright is not installed, so it does not drive a browser yet)
  - `scripts/lesson_cost.py --log`, which also creates `drafts/lessons/cost-log.csv`
- **Conventions:** chapter arguments are `<subject>/<chapter>` (one word with a slash, e.g. `maths/maths22`); bundles and
  working files go to `drafts/lessons/<subject>/_build/<id or chapter>/`; chapter evidence is
  `drafts/lessons/<subject>/<chapter>-evidence.md`.
- **Other files to write once:**
  - `drafts/lessons/REVIEW_CHECKLIST.md`, by the main chat;
  - the three agent briefs below, by the main chat;
  - the scripts above, by Sonnet.
- **Until a check's script exists,** that check goes on the Haiku reviewer's list, and the report marks it unscripted.

**Agent types:**
- **Exist today:** `lesson-planner`, `lesson-writer`, `lesson-checker` (in `.claude/agents/`), `add-content-subject:subject-writer` (Sonnet; Read, Write, Edit, Bash, Glob, Grep) and
  `subject-checker` (Haiku; Read, Write, Grep, Bash), in `~/.claude/skills/add-content-subject/agents/`.
- **To create:**
  - `lesson-planner` (Opus; Read, Write, Edit);
  - `lesson-writer` (Sonnet; Read, Write, Edit, no Bash, so the workflow runs the tests);
  - `lesson-checker` (Haiku; Read, Write).
- Until they exist, use `subject-writer` and `subject-checker`, with a pinned model for the planner.

### Once per chapter (shared by all its lessons and the chapter test)

| # | Stage | Who | Inputs | Output | Max turns | Gate |
|---|---|---|---|---|---|---|
| C1 | Evidence | Haiku (`lesson-checker`), one agent per batch of about 8 exam parts | `evidence_bundle.cjs <subject>/<chapter>` writes, for each on-spec part tagged to the chapter: paper, year, level, question, marks, the question-crop and scheme-crop image paths, and a fixed template to fill in. All of a batch's images are read in one turn (parallel reads). Haiku reading schemes accurately is a guess, and no later stage reopens them, so on the first chapter compare 5 transcribed parts against the images by hand (the main chat or the user). | `drafts/lessons/<subject>/<chapter>-evidence.md`: per part, the question text, scheme marks and scale, model answer, lost-mark notes. Then `check_evidence.cjs` checks that every part is there, each part's marks match the bank's, and each image is listed once. | 3 per batch | none |
| C2 | Series plan | Opus (`lesson-planner`) | `series_bundle.cjs <subject>/<chapter>`: the chapter's skills or subsections with prereqs and levels; tagged-part counts per skill (the logic from `check_lesson_series.cjs`); the evidence file's summary table; LESSONS.md §3; an agreed chapter of `series.json` as the format | the chapter's entry in `series.json` and `series.md`, with each lesson's exam part chosen (item 75), then `node scripts/check_lesson_series.cjs <subject>` (maths; other subjects need an equivalent checker for subsections) | 3 | **The user agrees the plan** |

### For each lesson

| # | Stage | Who | Inputs | Output | Max turns | Gate |
|---|---|---|---|---|---|---|
| 1 | Pick and record | script + main chat | `next_lesson.cjs <subject>[/<chapter>]` prints the next unbuilt lesson in series order, with its topics and chapter. The main chat calls `get_usage` and notes the weekly and 5-hour %. | the lesson id, and a "before" line in `drafts/lessons/cost-log.csv` | 0 agent turns | none |
| 2 | Outline bundle | script | `lesson_bundle.cjs <id> outline` builds it in a fixed order (see 31):<br>(a) the LESSONS.md sections an outline needs (§2 outline parts, §5, §6, §7, §9, §12), cut out by heading;<br>(b) the subject template: the last agreed outline's step table only;<br>(c) the chapter's evidence for this lesson's topics;<br>(d) the notes blocks for those topics, as compact JSON;<br>(e) the point-MCQ distractors for those subsections;<br>(f) the lesson's series entry and the ids it may use. | `drafts/lessons/<subject>/_build/<id>/bundle-outline.md`, failing if it is over the size cap | 0 | none |
| 3 | Outline | Opus (`lesson-planner`) | the bundle, inlined in the prompt | `<id>-outline.md`: §2's 11 parts, under 40 KB, review log in `<id>-log.md` | 2 (write, reply) | none |
| 4 | Outline checks | script | the outline | `check_outline.cjs`:<br>- size under 40 KB;<br>- all 11 parts present;<br>- minutes recounted at §6's rates, with teaching at least half;<br>- every series topic covered;<br>- every id exists in the repo;<br>- the exam part is on-spec with its scheme image present;<br>- the worked example isn't the exam part. | 0 | none |
| 5 | Outline review | Haiku (`lesson-checker`) | the outline, `drafts/lessons/REVIEW_CHECKLIST.md` (the three lenses of §2 as yes/no questions, written once), the script's minute count, the evidence excerpt | `<id>-review.json`: one line per finding, tagged teacher / learning scientist / novice. Requests for more scaffolding are tagged "for the user" (§5). | 2 | none |
| 6 | Outline fix | Opus (`lesson-planner`) | the outline and the findings only | the outline, with the named steps edited (Edit, never a rewrite); then `check_outline.cjs` again. The novice lens re-walks only the edited steps (Haiku, 1 turn; item 71). | 4 | **The user agrees the outline.** Each round of the user's changes is one Opus edit of the named steps. |
| 7 | Build bundle and skeleton | script | `lesson_bundle.cjs <id> build`:<br>- the agreed outline's step section and visuals list;<br>- LESSONS.md §7–§13, cut out by heading;<br>- the template lesson's frame steps;<br>- the test limits;<br>- one visuals-file excerpt as the API example.<br>`lesson_skeleton.cjs <id>` writes `lessons/<id>.js` with every step's id, title, part, task type, flags (`unscored`, `redo`, `milestone`) and empty strings. | the bundle and the skeleton file | 0 | none |
| 8a | Lesson file | Sonnet (`lesson-writer`) | the build bundle, inlined, and the skeleton | `lessons/<id>.js` with every string filled in | 4 | none |
| 8b | Visuals (in parallel with 8a) | Sonnet (`lesson-writer`) | the visuals list, the template visuals file's helpers, DESIGN.md's colour tokens | `lessons/<id>-visuals.js`; `make_preview.cjs <id>` copies osmosis's preview and changes its `<script src>` | 4 | none |
| 7b | Stub (first lesson of a subject only, §20.11) | Sonnet (`lesson-writer`) | the build bundle's first three steps | a 3-step lesson, wired and played in the browser before the full build | 3 | none |
| 9 | Script checks | script | the two files | `deno test -A tests/lessons.test.cjs`, plus `check_lesson_extra.cjs`:<br>- maths working lines add up;<br>- no picture prints its answer;<br>- the step ids match the agreed outline;<br>- teaching share recounted.<br>On a failure, a Sonnet fix agent gets only the failing messages and those steps' text (3 turns). Two failures in a row: stop and report. | 0 (3 per fix) | none |
| 10 | Build review and fact-check | Haiku (`lesson-checker`) | the lesson's text (extracted by script, without code), the matching notes blocks, the evidence text, the checklist; the exam's scheme image opened once, for §17.2 | `<id>-review.json`: one line per finding | 3 | none |
| 11 | Build fix | Sonnet (`lesson-writer`) | the lesson file and the findings | the named steps edited. Then `diff_steps.cjs` checks that only those steps changed, and the tests run again. No second review round (§20.6); only the novice lens re-walks the edited steps (Haiku, 1 turn; item 71). | 4 | none |
| 12 | Wiring | script | the lesson id and series order | `wire_lesson.cjs <id>`:<br>- the registry entry;<br>- the `?v=` bumps;<br>- the `lessons/index.js?v=` bump in `app.html`;<br>- `deno run -A scripts/build_subject_pages.ts`;<br>- `deno test -A tests/`. | 0 | none |
| 13 | Scripted play-through | script | the bear-sim and the player | `play_lesson.ts <id>` walks §17.3's list: every step and frame, right and wrong picks, right and wrong typed answers, the missed tap in the redo round, the exam, the end card. It uses Playwright mouse clicks, which are real input events (unlike `.click()`), at phone width in light and dark. It saves screenshots and a contact sheet to disk and prints pass or fail. **This replacing an agent's browser walk is a proposal for the user.** | 0 | none |
| 14 | The user plays it | the user | the local link and the contact sheet | the user's changes: each round is one Sonnet edit of the named steps, then stages 9 and 12 again | — | **The user signs it off** |
| 15 | Voice | script | the signed-off lesson | `uv run --with ptts python scripts/lesson_audio.py <id> Imogen` | 0 | none |
| 16 | Measure | script + main chat | `get_usage`, the run directories | `lesson_cost.py --log <id> <run dirs>`: an "after" line in `cost-log.csv` with plan % before and after, API-priced $, and turns and peak context per agent. A cost line goes at the end of `<id>-log.md`. | 0 | none |

The chapter tests (§2 stage 6; two per chapter, a basic test and a master test, LESSONS.md §19) use the same
pattern, each:
- Opus writes its outline from the chapter's evidence and a script-built list of every lesson's questions (so none is
  repeated).
- Sonnet builds it from a skeleton.
- Haiku reviews it.
- Scripts check, wire and play it.

**Agent turns per lesson at the floor:**
- Opus: 2 + 4.
- Sonnet: 4 + 4 + 4.
- Haiku: 2 + 1 + 3 + 1.
- About 25, against 40–70 for each of Statistics 1's agents.

## 2. 100 ways to save cost

Each item says what to do and why it saves. "(guess)" marks a saving not yet measured.

### Context size: what each agent reads

1. **Bundle, don't browse.** Each stage's agent reads only its script-built bundle and never explores the repo:
   exploring was what made 40–70-turn agents.
2. **Inline the bundle in the prompt.** Skips the Read turn, and the bundle becomes part of the cached prefix instead
   of a tool result.
3. **Cut LESSONS.md by section for each stage, by `## N.` heading, not line number.** It is about 750 lines, and an
   outline needs about a third of it, a build another third. Heading slices stay right after edits; a stale line
   range sends the wrong rules and causes rework.
4. **Pin each agent's model and effort in its agent file, not the prompt.** The prompt stays fixed text (so it
   caches), and no stage can run on a bigger default model by mistake.
5. **Send the template's frame steps only.** That's intro, checks, half, before, exam and close, not the whole 30 KB
   lesson file.
6. **Send only the notes blocks for the lesson's topics,** not the whole chapter's notes.
7. **Send only the evidence parts for the lesson's topics,** the top 6 by marks, plus the exam candidate (guess that 6
   is enough).
8. **Hold outlines under 40 KB** (§20.9). The maths outlines are 89–126 KB today, so every later stage reads three
   times what it should.
9. **Keep review logs in `<id>-log.md`, which no writer reads,** not in the outline.
10. **Give the build agent only the outline's steps and visuals list,** not its time table, sources or open
    decisions, which the build doesn't use.
11. **Compact the JSON in bundles** (no indentation). Notes and evidence shrink by about a fifth to a third (guess).
12. **Never put old versions in a bundle.** `-v1`, `-v2` and the 190 KB `-v3-unsplit` outline stay out.
13. **Give reviewers a checklist,** `drafts/lessons/REVIEW_CHECKLIST.md`, about 2 KB and written once, in place of
    the rules sections. It holds §2's three lenses as yes/no questions.
14. **Cap bundle size.** `lesson_bundle.cjs` fails over a set size (about 15k tokens, a guess to tune), so creep is
    caught by a script, not by the bill.
15. **Leave out of the checklist anything the tests already check:** tap words, taps per step, options, reply length,
    note length, marks, ids. A reviewer reading for those is paying twice.
16. **Extract the lesson's text for reviewers.** A script pulls the say, reply and note strings out of the JS, about
    half the file's size (guess), so the Haiku reviewer doesn't read code.

### Turns

17. **Set max turns per stage in the workflow** (the table above). A capped agent can't wander.
18. **Write each file in one Write call** on the first draft, not a string of Edits, each of which re-reads the
    context.
19. **Read in parallel.** When an agent must read several files, it reads them in one turn.
20. **No re-reading after writing.** The agent doesn't open the file it just wrote to check it; the script checks it.
21. **Agents don't run tests.** The workflow runs `deno test` after the agent returns. Each Bash call is a full
    context re-read.
22. **Fix agents get only the failing message and that step's text,** with one Edit per step.
23. **One-line replies.** Agents reply "done <path>"; a long summary becomes input to the main chat.
24. **Fill a skeleton.** The script writes the step frame (ids, parts, task types, flags), so Sonnet writes only the
    strings, in fewer output tokens and with no structure to fix afterwards.

### Agent setup: the 72k baseline

25. **Narrow agent types with only Read, Write and Edit.** In this session's own `get_usage`, MCP tool schemas were
    25.5k tokens, system tools 16k and skills 9.9k. Whether a narrow type drops them is a guess: measure the first
    build's turn-1 size.
26. **Create `lesson-planner` (Opus), `lesson-writer` (Sonnet) and `lesson-checker` (Haiku),** with briefs under 300
    words. Never the general agent, which carries every tool.
27. **Ask the user about a build profile with MCP connectors off** for lesson runs. That's 25.5k tokens a turn on every
    agent that inherits them (guess that agents inherit them). It's a settings change, so it's the user's call.
28. **Keep CLAUDE.md and the memory index out of agents if the harness allows it.** Memory was 4.2k tokens here.
    It's a settings change, so it's the user's call.
29. **No Bash for writers.** The writer can't drift into running and reading commands, and its tool list is
    shorter.
30. **Keep tool output short.** Scripts print a pass or fail and a count, not whole files or long logs. A tool result
    stays in an agent's context and is re-read on every later turn.
### Caching and prefix order

31. **Fixed prefix order: rules, then subject template, then chapter evidence, then the lesson.** A chapter's lessons
    then share a cached prefix. Cache reads cost 1/20 of fresh input (`lesson_cost.py` PRICES: 0.2 against 4 for
    Opus).
32. **Byte-identical static parts.** Bundles carry no dates, run ids or timestamps in the shared prefix, so the cache
    hits.
33. **Run the same stage for a chapter's lessons back to back,** inside the cache lifetime (about 5 minutes, a guess
    about the harness), where no gate stands between them (item 76).
34. **Keep tiny agents tiny.** Writing to the cache costs 1.25 times input (5 against 4). A 2-turn agent gains
    little from it, so its prompt must be small anyway.
35. **Volatile text last.** The lesson's own steps and findings go at the end of the prompt, so everything before
    them is reused.
36. **Don't edit LESSONS.md in the middle of a chapter.** Every cached prefix breaks. Collect rule changes and apply
    them between chapters, unless the user decides otherwise.

### Model routing within the user's split

37. **Opus only for the series plan, the outline and edits to them.** That's 6 Opus turns a lesson in all.
38. **Sonnet for the lesson file, the visuals and fixes to them.** Sonnet is half Opus's price on every token class
    (PRICES).
39. **Haiku for evidence, reviews, fact checks and diff checks.** Haiku is 1/20 to 1/40 of Sonnet and Opus (PRICES).
40. **A script for anything countable or checkable by rule.** A script costs no plan at all.
41. **Lower effort where judgement is light.** Low thinking effort on Haiku agents and fix agents; high only on the
    Opus outline. Thinking is billed as output, the dearest token class.
42. **Run the orchestrating main chat on Sonnet or Haiku.** It only launches scripts and relays gates. It's the
    user's call, since the main chat is often their own Opus session.
43. **Escalate one item, not a stage.** When the Haiku reviewer marks a finding "unsure", only that item goes further,
    to the main chat or to Sonnet, and Sonnet only if the user agrees (it isn't writing).
44. **Opus never reads an image or runs a tool** beyond Read and Write. Image tokens at Opus prices are the dearest
    reading there is.
45. **Measure Haiku against Sonnet on one lesson's review** before deciding reviews for good. Run both on the same
    build and compare what each caught. Running the Sonnet review is the user's call.

### Scripts replacing agents

46. **`next_lesson.cjs` picks the lesson** from `series.json` against `lessons/`, so no agent reads either.
47. **`check_outline.cjs` checks the outline's structure, size, ids and exam part**, so the reviewer doesn't.
48. **The script recounts the minutes.** §2 asks every critic to recount the teaching share; the script does it at §6's
    rates and hands critics the number.
49. **`check_lesson_extra.cjs` checks the arithmetic in maths working lines.** Wrong sums were a reason for extra
    review rounds.
50. **The same script checks that no picture prints its answer,** by comparing frame labels with right options and
    model answers.
51. **Tests first.** `tests/lessons.test.cjs` runs before any reviewer (§20.5), so the reviewer only sees files that
    pass.
52. **`wire_lesson.cjs` does the registry, the `?v=` bumps, the `app.html` bump and the page build.** These are
    mechanical, and an agent doing them pays for many turns.
53. **`make_preview.cjs` copies the preview page.** One string changes; no agent needed.
54. **`check_evidence.cjs` checks the evidence file's marks against the bank's,** so Haiku's transcription gets a free
    first check.
55. **State the test limits in the build bundle** (stage 7: tap words, taps per step, reply and note length). First
    drafts then pass `tests/lessons.test.cjs`, and fewer fix cycles are needed.
56. **`diff_steps.cjs` proves that a fix only touched the named steps,** replacing §20.6's diff check by Haiku.
57. **The script pulls misconception sources.** The point-MCQ distractors per subsection come from the data, not from
    an agent search.
58. **The script pulls model answers from the exam bank's existing answers** into the evidence, where the bank has
    them, so no one writes them twice.

### Images

59. **Each image read once per chapter, at C1** (§20.3). Later stages read the evidence text. This fixes the image
    opened four times.
60. **Per-part crops** (`exam-images/<subject>/<year>/*-q1-a.webp`), not page images. Fewer pixels means fewer tokens.
61. **Shrink images before reading.** A script downscales to the smallest width that stays legible. Image tokens
    scale with pixel area. Test the width on one scheme image first (guess).
62. **Use text first where a text layer exists.** If a paper or scheme PDF has one, extract it by script; text is far
    cheaper than its image (guess that some years have one).
63. **The exam step needs only the image path and the evidence file's alt text.** The writer never opens the image.
64. **No agent screenshots.** The play-through script saves screenshots to disk for the user.
65. **One contact sheet.** If a model must look at the frames, it gets one montage image of all of them, not one
    screenshot each.
66. **Keep pictures out of review prompts.** The reviewer gets each visual's frame labels and aria text, as text pulled
    by script, not a rendered image.
### Reviews

67. **One review round per stage** (§20.6): one agent, three lenses, one prompt. Statistics 1 ran four.
68. **Yes/no checklist, one line a finding.** Output tokens stay low, and the fix agent's input stays small.
69. **The build review checks wording against the agreed outline,** not the teaching design again. The outline review
    already did that.
70. **Fact-check against the evidence text,** opening only the exam's scheme image, once, for §17.2.
71. **The novice's second walk-through covers only the steps the fix changed** (§2), not the whole lesson again.
72. **Scaffolding requests go to the user's list, not into a fix** (§5, user 2026-12-15). That saves a fix cycle and
    keeps the rule.
73. **All findings in one fix agent,** not one agent per finding.
74. **Fixes edit the named steps, never regenerate the file** (§20.8). Regenerating is what made each round fix the
    last round's new errors.

### Batching across a chapter

75. **Pick every lesson's exam part at C2,** in the series plan, from the evidence. Then no outline searches for one,
    and no two lessons of a chapter compete for the same part (which would mean redoing an outline).
76. **Batch only what doesn't wait on a gate:** evidence, bundles and skeletons. Outlining lesson 2 before lesson 1 is
    signed off risks rework, so whether to do it is the user's call.
77. **The chapter test reuses the lessons.** Its bundle is the evidence plus a script-built list of every question in
    the chapter's lessons, so nothing is repeated and no agent searches for repeats.
78. **Write one visuals file of shared frames per chapter** when its lessons reuse a picture (the same dot plot,
    tree or diagram). Later lessons point to that frame instead of a new one being drawn.
### Reuse across subjects

79. **One template per subject,** from its first signed-off lesson. Later lessons copy its frame; only the teaching is
    new writing (§20.7).
80. **A shared visuals helper library** (number line, bar chart, labelled diagram, flow). Written once by Sonnet;
    later visuals agents write data, not drawing code.
81. **Reuse the drawn notes diagrams.** `drafts/diagrams` holds 333 checked SVGs, not wired in; a script matches them
    to a step's subsection before anyone draws a new one.
82. **Reuse the exam-tag maps across subjects.** Build each subject's `skill-tags.json` equivalent once, by script,
    from the bank's existing tags. Evidence bundles then select parts by script, not by an agent reading the bank.
83. **Reuse the agent briefs across subjects:** written once, with the subject a parameter.
84. **Make one series checker for any subject,** by extending `check_lesson_series.cjs` to `content/` subsections,
    so a series plan is checked by script instead of by a reviewer.

### Main-chat orchestration

85. **One workflow script runs a lesson's stages between gates.** The main chat makes one call and reads one summary
    line per stage.
86. **The main chat reads script pass or fail, never the agents' files** (§20.12).
87. **A gate ends the run.** The user's yes starts a new run from the next stage, so no chat context piles up while
    waiting.
88. **A fresh orchestrating session (or `/clear`) per lesson.** The main chat's history doesn't grow across lessons.
    The session that wrote this file stood at 186k tokens when `get_usage` was called, all of it re-read each turn.
89. **The main chat doesn't read LESSONS.md for each lesson.** The skill names the stages; the bundles carry the
    rules.

### Avoiding failures and retries

90. **Check after every stage, by script.** Files exist, `node --check` passes, the tests pass. A failure is found at
    the stage that caused it, not three stages later.
91. **Exact output paths in every prompt.** A file written to the wrong path means re-running the agent.
92. **Lock the agreed outline.** Its hash goes in the log, and the script checks the build's step ids against it, so
    the build can't drift and be sent back.
93. **Two strikes.** If a stage's checks fail twice, stop and report rather than looping fix agents.
94. **One stub per subject** (§20.11). Three steps, played first, catch player problems before a full build has to
    be redone.
95. **Voice last, after sign-off.** Clips are keyed by exact text, so recording earlier means recording again.

### Voice, browser and screenshots

96. **A scripted play-through** (`play_lesson.ts`, Playwright mouse clicks) covers §17.3's list with no model turns.
    The user still plays it (stage 14). This is a proposal for the user.
97. **No model marking in the scripted play-through.** It feeds fixed right and wrong answers and checks the flow
    (guess that bear-sim can serve canned verdicts; else add a stub mode). Real marking happens in the user's play.
98. **Play only the changed steps after a fix.** `play_lesson.ts --from <step>` replays from the first edited step,
    instead of the whole lesson each time.
### Measurement

99. **Log turns and peak context per agent** by extending `lesson_cost.py`, so the next leak is found from numbers,
    not guessed.
100. **Record plan % before and after every build** in `drafts/lessons/cost-log.csv`, and redo LESSONS.md §21's
     estimate from the first three lessons' figures.

## 3. How to measure

**Plan % (the real cost):**
- **Before a build,** call `get_usage` (`mcp__ccd_session_mgmt__get_usage`) and note "Weekly · all models" percent
  used, the 5-hour percent, and the reset times.
- **After the build,** call it again. The difference is the build's cost in plan %.
- **It reports whole percents,** so a lesson built at the floor may show 0 or 1. Then measure a chapter's lessons
  together and divide, and say so.
- **Other work in the same week shows up in the same numbers.** Measure with nothing else running where possible, and
  note what else ran.
- **Log a line per build** in `drafts/lessons/cost-log.csv`:
  date, lesson id, stage range, weekly % before, weekly % after, 5-hour % before, 5-hour % after, other work running
  (yes/no), API-priced $.

**API-priced dollars (only to compare runs):**
- Run `python3 scripts/lesson_cost.py <workflow run dir>`. It prices each agent's tokens at API rates, counting each
  message once.
- It prints turns and tokens by kind as well as dollars. Read output tokens first: the plan seems to weigh cache
  reads lightly, and the dollar figure is mostly cache reads on a long run.
- `--agent-type lesson- --since <UTC time>` over the whole projects folder counts only the lesson agents of this build.
- Price the orchestrating chat too (its own session `.jsonl`, with `--since`): see §4.
- Use the dollars to compare stages and runs: which agent cost most, and whether a change helped. Never convert them
  to plan %.

**After the first three lessons built this way:**
- Average their plan %.
- Multiply by 595 lessons, plus the chapter tests and series plans (LESSONS.md §21), and replace §21's "to be
  measured" with that figure, labelled measured.

## 4. Measured: the Statistics 1 build stage, replayed (2026-12-15)

The build stage of `maths-statistics-1` was run again through the process in §1, from the same agreed outline, into a
scratch copy (`drafts/lessons/maths/_build/maths-statistics-1/bench-*`; nothing under `lessons/` was touched). Both
columns are measured from the agents' transcripts.

| Build stage of Statistics 1 | Old run (workflow `wf_dc98f21b`) | Replay (§1 process) | Less by |
|---|---|---|---|
| Agents | 8 (7 Opus, 1 Sonnet): lesson, visuals, 4 reviews, fix, verify | 3 (2 Sonnet writers, 1 Haiku review) | |
| Context each agent starts with | 72k to 84k tokens | 11k to 12k tokens | 6 times |
| Agent turns | 222 | 21 | 11 times |
| Output tokens | 263k | 67k | 3.9 times |
| Cache writes | 1,775k | 186k | 9.5 times |
| Cache reads | 37.6M | 0.8M | 46 times |
| API-priced | $21.26 | $0.87 | 24 times |

- **The table is the agents only.** With the chat that drove each run counted in, as it actually ran:

  | | Old run | Replay | Less by |
  |---|---|---|---|
  | Agents | $21.26, 263k output | $0.87, 67k output | 24 times; 3.9 times |
  | The chat driving them | $1.49, 12k output (12 turns; it only waited) | $7.76, 69k output (50 turns on Fable, at about 220k tokens of context; it was also writing scripts and this section) | |
  | Together, as run | $22.75, 275k output | $8.63, 136k output | 2.6 times; 2 times |

  The replay's chat is not what a lesson build would cost: a build needs about 10 turns of it, not 50. What a fresh
  session running `lesson_phase.cjs` costs has **not been run**, so it is not claimed here. A new session still starts
  with about 70k tokens of its own tools and connectors.
- **How much of the plan the agents' saving is worth is between 4 and 24 times (a range, not a measurement).** 4 times
  if the plan counts only output; 24 times if it weighs tokens as the API does.
- **Plan %, as read:** weekly 34% before and 35% after; the 5-hour window 4% before and 11% after. That covers the
  replay, this long Fable chat and another session working at the same time, so it cannot be split between them.
- **The same scripted checks on both lessons:** 60 of 60 lesson tests; extra checks 0 errors (4 warnings shipped, 3
  replay); 24 steps with the same ids, task types and pictures; the same right option on all 10 choice steps; the exam
  step word for word the same; 15 picture frames each, none with a label outside its picture. The replay has 4,345
  words against 4,796.
- **What that does not show.**
  - Nobody has played the replay. The play-through stays the test of quality (LESSONS.md §17).
  - The shipped lesson was reviewed by four Opus agents and then changed after the user played it. The replay had one
    Haiku review: 5 findings, of which 2 were real and fixed (two pictures printed their own step's answer) and 3 were
    not for the writer (two about the unscored quick checks, one asking to delete an agreed step). **That sorting was
    done by hand.** The checklist and the prompts now do it: each finding is marked for the writer or for the user.
  - The pictures were looked at in the light theme only, on a page that also loaded the shipped lesson's styles. Every
    `stat-` class the replay uses is defined in its own CSS file. Two label overlaps the page reported were moving
    copies caught mid-animation, not a layout fault.
- **Same starting point:** the outline sections the bundle uses (steps, visuals, exam, optional steps, fix rule,
  misconceptions) did not change by a line between the old build and the replay.

**What the replay found wrong in the process (all fixed the same day):**
1. The build bundle left out the outline's "The exam" section, so the writer guessed the exam question and its marks.
   `lesson_bundle.cjs --build` now includes the exam, branches, fix rule and misconceptions.
2. `drafts/lessons/REVIEW_CHECKLIST.md` was named in the checker's brief but did not exist. It does now.
3. Nothing extracted a lesson's words for the review. `scripts/lesson_text.cjs` does, with each picture's labels.
4. The review now gets the exam's marking-scheme image automatically (the bank id in the outline's "The exam").

**Three leaks the 100 items missed:**
1. **Agent type sets the starting context.** A general-purpose or workflow agent starts with about 72k tokens (every
   tool, skill and connector listed), on any model. The three lesson agent types start with about 11k. Never use
   another type for lesson work.
2. **The orchestrating chat is now the largest cost** (see the table above). The fix is not measured yet: run
   `/add-lesson` in a fresh session, on the cheapest model that follows it, with
   `node scripts/lesson_phase.cjs <id> <phase>`: one command per stage, a few lines of output, and the agents' prompts
   printed ready to pass on. That chat reads no rulebook, bundle or lesson file. Fable costs twice Opus per output
   token, so it is the wrong model to orchestrate on.
3. **Fixes go back to the agent that wrote the file** (a follow-up message), not to a new agent that must read
   everything again. Each of the replay's three fixes took 2 to 4 turns.

**Still unmeasured:** the outline stage (Opus), the evidence stage (Haiku reading images), the orchestrating chat in a
fresh session, and `lesson_phase.cjs wire` with `--write` (every other phase has run on a real lesson). So a
whole-lesson figure is a guess: about $2 to $4 of agents, API-priced, against about $120 for Statistics 1.

