# Physics + Economics: full build plan

Goal: bring Physics and Economics up to everything the main subjects (Biology, Chemistry,
Geography, History, PE, Home Ec, Business) have. Drafted 2026-11-26. Nothing built yet.

## 1. What a "main subject" has today

Audit of the repo (master + working tree). `✓` = exists, `–` = missing.

| # | Piece | Files | Bio | Chem | Geo | Hist | PE | HomeEc | Bus | **Phys** | **Econ** |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Syllabus resources | `pipeline/resources/<s>/` (manifest, spec PDF, SimpleStudy guide), `relevant-resources/syllabi/<s>.pdf`, `SYLLABUS_CUTOFF` in `pipeline/config.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | half (spec PDF + guide, no syllabi copy) |
| 2 | Course outline | `course-outlines/<s>.md` (RESTRUCTURE_PLAYBOOK) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | – |
| 3 | Chapter list | chapter shells in `data.js`, `pipeline/scaffold/<s>.json` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (no scaffold) | – | – |
| 4 | Info packages | `course-outlines/packages/<s>/<loId>.md` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | branch only | – | – |
| 5 | Notes (teacher-style + tips) | `content/<s>/*.json` → `<s>-notes.js` (`scripts/build_notes.py`, NOTES_STANDARD) | 163 | 67 | 98 | 128 | 61 | 199 | 66 | – | – |
| 6 | Flashcards | `keyTerms` / factCards inside each content JSON | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | – |
| 7 | Test questions | `<s>-test-questions.js` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | – | – |
| 8 | Past-paper archive | `exam-papers/<s>/` PDFs + `papers.js` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (2002–2025) | – |
| 9 | Exam bank (crops + scheme-graded answers) | `<s>-exam-questions.js` via `pipeline/EXAM_BANK_REBUILD.md` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | – | – |
| 10 | Paper guide | `<s>-exam-info.js` from `pipeline/exam-info/<s>.json` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – |
| 11 | Coursework (AAC) guide | `aac-guides.js` | ✓ | ✓ | ✓ | ✓ | ✓×2 | ✓×2 | ✓ | ✓ | – |
| 12 | Crunch Mode | `<s>-crunch.js`, `CRUNCH_FILES` in `app.js` | ✓ | – | ✓ | ✓ | ✓ | – | – | – | – |
| 13 | App wiring | `SUBJECTS` in `app.js`, `subject-packs.js`, `exam-packs.js`, `subject-index.js`, `onboarding.js` TOUR_SUBJECTS, `app/<s>/index.html`, paper-guidance blurb in `app.js` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | papers-only | – |
| 14 | SEO pages | `leaving-cert-<s>/` (`scripts/build_seo_pages.ts`), `sitemap.xml`, link in `index.html` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | – |
| 15 | Tests | `tests/<s>-exam-bank-integrity.test.cjs`, notes-build counts, subject-pages | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | partial | – | – |
| 16 | Grade stats / points calc | `grade-stats.js`, `points-calculator.js` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

Where they stand:
- **Physics** is a "papers only" subject (`PAPERS_ONLY_SUBJECTS` in `dashboard.js`): paper archive,
  paper guide and the Physics in Practice Investigation guide. Everything to do with learning
  (outline, notes, flashcards, tests, exam bank, crunch, SEO) is missing.
- **Economics** isn't in the app at all. The only things that exist are its grade stats and the
  spec PDF and SimpleStudy guide in `pipeline/resources/economics/`.

## 2. Subject facts that shape the build

| | Physics | Economics |
|---|---|---|
| Syllabus for June 2027 | New NCCA spec (Sept 2025, first exam 2027), the same reform wave as Bio/Chem | 2019 NCCA spec (first exam 2021). The manifest says so; **re-check on curriculumonline.ie** (Playbook lesson 1) |
| Written paper | 300 marks, 60% (from `physics-exam-info.js`) | ≈80% (confirm from the SEC) |
| Coursework | Physics in Practice Investigation, 40% (guide done) | Research Study, ≈20% (**guide needed**) |
| On-spec past papers | **None.** 2027 is the first year; there are 4 SEC sample papers | 2021–2026 (new spec); pre-2021 is the old syllabus |
| Old-course papers | 2002–2025 in the archive. Use them like Chemistry, marked "Old course" | Pre-2021, use only where the topic still matches |
| Answer style | Calculations, units, mandatory experiments, circuit and ray diagrams | Diagrams (supply/demand, cost curves), data analysis, "explain + evaluate" |
| Closest template | **Chemistry** (sister new spec science) + maths-style KaTeX working | **Business** (notes) + **Geography/History** (long answers) |

## 3. The plan, by phase

Work happens on a fresh branch cut from `master` (e.g. `physics-economics`), not on
`onboarding-tour`. Do Physics and Economics in parallel phase by phase, so each phase's
lessons carry over to the other subject. The model choices follow the agent cost budget:
Haiku for scanning, Sonnet for writing and checking, Opus only for segmenting.

### Phase 0: Decisions (you)
See section 5. Nothing is written until you have agreed the chapter lists.

### Phase 1: Syllabus foundation (≈1 session, low cost)
1. Download both NCCA specs and confirm which one is examined in June 2027.
2. Physics: create `pipeline/resources/physics/` (manifest, `spec-syllabus.pdf`, `guide-simplestudy.md`).
   Economics: complete what's there.
3. Copy both specs to `relevant-resources/syllabi/`. Add their `relevant-resources.js` rows, their
   `SYLLABUS_CUTOFF` entries and their rows in the resources README.
4. Write `course-outlines/physics.md` and `course-outlines/economics.md` to the playbook shape: a
   "Read this first" header, one `### <id>` per chapter with numbered subsections
   (Syllabus / Settings / SimpleStudy), and Appendix A (the gaps).
5. **Propose the chapter IDs** (`phy1…`, `econ1…`) for your approval. These IDs are permanent
   (Playbook lesson 4): exam tags, cards and crunch points all key on them.

### Phase 2: App shell (≈1 session, no agents)
1. Add `PHYSICS_SUBJECT` and `ECONOMICS_SUBJECT` to `SUBJECTS` in `app.js`. Remove physics from
   `PAPERS_ONLY_SUBJECTS`. Add an economics icon and title in `dashboard.js`.
2. Add chapter shells to `data.js` and create `pipeline/scaffold/<s>.json`.
3. Add entries to `subject-packs.js` and `exam-packs.js`, rebuild `subject-index.js`
   (`build_subject_index.ts`) and `app/<s>/index.html` (`build_subject_pages.ts`), and add
   both subjects to the onboarding `TOUR_SUBJECTS`.
4. Write the paper-guidance blurbs (Physics: "Old course", same as Chemistry).
5. Run the tests: `deno test -A tests/`.

### Phase 3: Notes + flashcards (the largest phase)
For each chapter, follow NOTES_STANDARD and the packages README:
1. **Package** per subsection (Sonnet writes, Haiku fact-checks, Sonnet fixes only where flagged).
   Physics packages also carry the checked formulae, units and mandatory experiments.
   Economics packages carry the checked Irish/EU figures with their source and date.
2. **Notes**, using the `notes-rewriter` and `notes-verifier` agents (they have lean tool lists).
3. **Flashcards**: keyTerms and factCards in the same JSON. Run a second pass that checks them
   against the package, because Business showed that the rewrite never checks them.
4. **Diagrams**: hand-built SVG, as the maths bank does. Physics: circuits, ray diagrams,
   graphs. Economics: supply/demand, cost/revenue curves, AD/AS.
5. Run `build_notes.py`, add the chapter overviews in `generated-notes-content.js`, and bump
   the cache versions.

### Phase 4: Test questions
1. Write `<s>-test-questions.js` by hand from the notes (no templates). Follow the Chemistry
   shape and the science test-questions test. Physics gets calculation items with worked steps.

### Phase 5: Exam bank (follows `pipeline/EXAM_BANK_REBUILD.md`)
1. **Economics:** fetch the papers and marking schemes with `scripts/fetch_exam_papers.py`
   (Playwright, because examinations.ie blocks curl). Build `exam-papers/economics/`.
2. Scan the papers and schemes (Haiku), make the crops (`crops.py`), tag each part to a
   chapter, then write and check the answers (Sonnet). After 3 rounds without agreement, a
   part is flagged to you.
3. **Physics:** use 2015–2026 old-course papers, flagging parts that are off the new spec (as
   Chemistry does), and add the SEC sample papers as "new format" practice. Check numerical
   answers with SymPy, as agreed for maths.
4. Write `<s>-exam-questions.js` and `tests/<s>-exam-bank-integrity.test.cjs`.

### Phase 6: Economics coursework + paper guide
1. Write `pipeline/exam-info/economics.json` and generate `economics-exam-info.js` (`exam_info.py`).
2. Add a Research Study guide to `aac-guides.js` from the SEC brief and NCCA guidelines
   (`build_aac_guides.py`).

### Phase 7: SEO pages
1. Run `build_seo_pages.ts` for `leaving-cert-physics/` and `leaving-cert-economics/`.
2. Update the sitemap and add the links in `index.html`.

### Phase 8: Crunch Mode (last, because it needs the notes and the exam bank)
Biology, Geography, History and PE all have Crunch; Chemistry doesn't yet. Follow `CRUNCH_MODE.md`:
1. Build the point graph and prerequisites (`crunch_points.py`, `crunch_prereqs.py`).
2. Tag exam parts to points (`crunch_exam_tags.py`).
3. Run the backtest (`crunch_map.py`) and export with `crunch_export.js`.
4. Add the subject to `CRUNCH_FILES`.
Physics has no on-spec papers, so its exam value has to come from old papers re-mapped onto
the new spec. **Decided 2026-12-01:** use the old papers' on-spec parts (off-spec parts flagged in
the bank are skipped), weight the two 2027 sample papers heavily over them, and show a disclaimer
on the Physics Crunch page saying it is built on old-course data.

## 4. Rough size and cost (estimates)

The figures are scaled from past runs recorded in memory. Business notes took ≈21M subagent
tokens for 66 subsections. The History exam check took ≈14M.

| Phase | Physics | Economics |
|---|---|---|
| 1–2 Foundation + shell | small (no fan-out) | small |
| 3 Notes + cards | ≈60 subsections → ~20M tokens | ≈50 subsections → ~16M tokens |
| 4 Tests | ~2M | ~2M |
| 5 Exam bank | 12 yrs × HL+OL, calc-heavy → ~10–15M | 6 yrs on-spec (+ older) → ~6–10M |
| 8 Crunch | ~5M | ~5M |

Each phase gets a Sonnet pilot on 5 packages first, and I bring you a forecast before any
full run.

## 5. Decisions needed before Phase 1

1. **Chapter lists:** you approve the `phy*` and `econ*` chapters after I've drafted them from
   the specs.
2. **Physics exam bank years:** 2015–2026 old course plus the sample papers (my recommendation),
   or the full 2002–2026 archive?
3. **Economics pre-2021 papers:** include on-topic parts flagged "old course", or use 2021+ only?
4. **Crunch:** in scope now (Phase 8), or after Chemistry gets its Crunch?
5. **Order:** run both subjects side by side phase by phase (my recommendation), or finish
   Physics fully first?
