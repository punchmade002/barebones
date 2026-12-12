# Accounting full run: job details shared by every agent

Work only in `/Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build`, using absolute
paths. Never touch `/Users/gabrielwhelan/barebones` itself. Edit only the files your stage names,
and never commit. Other agents are working on other chapters at the same time: if
`build_notes.py --check` reports errors in another chapter's files, ignore them.

## Subject facts (Phase 0, checked 2026-12-11)

| | Accounting |
|---|---|
| Syllabus for June 2027 | The current LC Accounting syllabus (`pipeline/resources/accounting/spec-syllabus.pdf`, the same file curriculumonline.ie links), "for examination to June 2029". A new specification starts no earlier than Sept 2027, so it will not be examined until 2029 at the earliest. Master's `manifest.json` still says "to June 2028": fix in Phase 1. |
| Written paper | 400 marks, 3 hours, 100% of the grade. Higher and Ordinary have the same layout: Section 1 Financial Accounting (Q1 120 marks OR two of Q2–4 at 60), Section 2 Financial Accounting (two of Q5–7 at 100), Section 3 Management Accounting (one of Q8–9 at 80). |
| Coursework | None on the current syllabus. The "Applied Accounting" additional assessment component on curriculumonline.ie belongs to the new spec. |
| Layout changes | Same layout since at least 2010. 2021 and 2022 were 300 marks (one Section 2 question, COVID). From 2021 Q1 offers a choice of (A) or (B). |
| On-spec papers | All of 2010–2026, Higher and Ordinary (one syllabus throughout). |
| Papers on disk | `pipeline/_data/exam-papers/accounting/` (main checkout, gitignored; symlinked into this worktree). 2010–2026 papers H+O (34) and 2011–2026 schemes H+O (32), from the user's Downloads (SEC code LC032, A = Higher, G = Ordinary). **Missing: the 2010 schemes.** Filed as `<y>-<level>-papers.pdf` / `-scheme.pdf`; `scripts/build_exam_papers.py` picks them up as hand-added files. |
| Text quirks | The 2022 schemes (H and O) have no extractable text (broken font encoding); read them from crops. Scheme covers for 2012 and 2013 (both levels) and 2015 OL overlay two years in their text layer. Until they are OCR'd, the 2022 schemes are missing from any text grep of `papers-text/` (Phases 3–4 included). |
| Answer style | Mostly tables: ledger (T) accounts, income statements, balance sheets, cash-flow statements, published accounts with notes, budgets and costing. Shorter theory parts: explain, ratio interpretation, advice. Workings are marked. |
| Marking schemes | Print the complete worked solution: every figure with its marks (e.g. `[4]`) plus numbered workings (N1, N2…). The user chose (2026-12-11) **real tables + explained workings**: each model answer is the finished statement as a table, with every working explained step by step. |
| App gap | Neither notes blocks nor model answers can show a table today (answers render one paragraph per line). |
| Decisions (user, 2026-12-11) | Exam bank 2015–2026 H+O (24 papers); 2010–2014 archive-only. Table rendering added to notes and model answers (design via /impeccable, Phase 2). Crunch in this run (Phase 8). NCCA Assessment Guidelines downloaded to `pipeline/resources/accounting/assessment-guidelines.pdf`. |
| Closest template | Business (notes, same SEC subject family) + Physics (step-by-step numerical working). |

## Still owed from paper acquisition (skipped scraper only)

- ~~`build_exam_papers.py` entry and run~~ done in Phase 2 (34 papers 2010–2026, 32 schemes).
- ~~Text extraction~~ done in Phase 1 (the 2022 schemes have no text layer).
- 2010 schemes (not supplied; 2010 is archive-only) and any deferred sittings.

## Sources

- Outline: `course-outlines/accounting.md` (Phase 1, not yet written).
- Syllabus text: `pipeline/_data/papers-text/accounting-spec.txt` (Phase 1). PDF:
  `pipeline/resources/accounting/spec-syllabus.pdf`.
- Past papers: `pipeline/_data/papers-text/accounting/` (Phase 1/5 extraction).
- Chief Examiner's Reports (traps, LEARNING.md art. 18): `pipeline/resources/accounting/cer/<year>.pdf`
  and text in `pipeline/_data/papers-text/accounting/cer-<year>.txt` for 2000, 2003, 2006, 2011,
  2018 (each covers both levels; the SEC has published none since 2019). Same syllabus throughout,
  so every report applies.
- SimpleStudy teaching pattern: `pipeline/resources/accounting/guide-simplestudy.md` and
  `worked-example-guidance.md` (figures and businesses must be original).

## Tables (the contract for notes and model answers, Phase 2)

Accounts, statements and budgets are pipe tables rendered by `account-table.js` (format in its
header comment and `NOTES_STANDARD.md` "Subject notes: accounting"; tests in
`tests/account-table.test.cjs`).
- Notes: a block's `table` field (string). `build_notes.py` validates it; a block may lead with a
  table instead of `b`.
- Model answers (exam bank, test questions): a run of 2+ lines each starting and ending with `|`
  inside the answer text; every other line is a paragraph (workings W1, W2 … one per line).
  Tables are switched on for `subject === "accounting"` only (other subjects' answers contain
  ASCII diagrams drawn with `|`).
- Crunch (Phase 8): a table has no crunch key; it shows and hides with its block.
- Still to teach the table format to: `scripts/build_seo_pages.ts` (Phase 7: require
  `account-table.js` and render `b.table`), `scripts/crunch_export.js` (Phase 8: count a table's
  words in its block's time), Bear import (Phase 11).

## Stages

1. **Packages (Sonnet):** follow `course-outlines/packages/PACKAGE_BRIEF.md`.
2. **Package check (Haiku):** follow `course-outlines/packages/CHECK_BRIEF.md`. The report goes
   to `drafts/packages-check/accounting/<chapterId>.md`.
3. **Notes (Sonnet):** follow `course-outlines/packages/NOTES_BRIEF.md`, including its first
   step, "Apply the package check".
4. **Notes check (Haiku):** follow `course-outlines/packages/NOTES_CHECK_BRIEF.md`. The report goes
   to `drafts/notes-check/accounting/<chapterId>.md`.
5. **Fix (Sonnet):** follow `course-outlines/packages/FIX_BRIEF.md`.

## Progress log

- 2026-12-11 Phase 0 facts: worktree `.claude/worktrees/accounting-build` cut from origin/master 491764395. 66 papers/schemes filed from Downloads (paper acquisition skipped at the user's request); each year was checked against the paper's cover and the scheme's inner pages. Waiting on the user's decisions.
- 2026-12-11 Phase 0 done: the user chose bank 2015–2026, real tables + workings, Crunch in this run, guidelines download. Branch reset to origin/master 491764395 (master was 10 behind).
- 2026-12-11 Phase 1 part done: config.py SYLLABUS_CUTOFF (1997) + SEC code 032; manifest fixed (first exam 1997, to June 2029); relevant-resources row + syllabi/accounting.pdf; spec, guidelines and 66 papers extracted to pipeline/_data/papers-text/ (no OCR tool, so the 2022 schemes have no text). Skeleton outline course-outlines/accounting.md: acc1–acc28, 46 subsections, Appendix B (4 questions). Waiting on: user approval of IDs; Chief Examiner's Reports (examinations.ie Cloudflare tick, browser pane tab open). Then a Sonnet writer expands the skeleton to the full outline. Token cost so far: orchestrator only, no agents.
- 2026-12-11 Phase 1 gate passed: the user approved acc1–acc28 (46 subsections) and all four Appendix B calls. IDs are permanent from here.
- 2026-12-11 Phase 1 outline expanded by 1 Sonnet writer (141k tokens): 1,673 lines, 153 numbered items, 218 syllabus bullets placed, 40 [HL], 34 K codes; verified 46 IDs and titles unchanged and in order; fixed FRS 1 heading list (7 headings, per 2025/2026 schemes). Writer flagged thin: acc9-s1, acc17-s1, acc18-s1, acc27-s1, acc28-s1 (IDs kept). CERs found: 2000, 2003, 2006, 2011, 2018 (none since 2019); 2000 downloaded, rest blocked by Chrome's multiple-download guard.
- 2026-12-11 Phase 1 done: all 5 Chief Examiner's Reports (2000, 2003, 2006, 2011, 2018) downloaded via Claude in Chrome, filed in pipeline/resources/accounting/cer/ and extracted. Next: Phase 2 (app shell + table rendering via /impeccable).
- 2026-12-11 Phase 2 done (orchestrator only, no agents): data.js acc1–acc28 shells (46 subsections, generated from the outline table; `(HL)` in HL titles); ACCOUNTING_SUBJECT + "Reliable" paper-guidance blurb (2021–22 papers 300 marks, checked) in app.js; icon in dashboard.js; subject-pages.cjs entry; pipeline/scaffold/accounting.json; build_exam_papers.py entry, archive built (34 papers 2010–2026, 32 schemes, exam-papers/accounting/ 27 MB); app/accounting/ page + sitemap. Tables: account-table.js (shared parser) wired into notes (`table` field), formatModelAnswer/formatAuthoredModel (accounting only), CSS in styles.css after /impeccable (answer-book rules, wide tables scroll whole: pinned labels hid digits); build_notes.py validates `table`; tests/account-table.test.cjs. Caches: data.js 61, app.js 198, dashboard.js 30, exam-papers.js 4, styles.css 168, account-table.js 1 (subject-index.js unchanged until Accounting joins subject-packs.js in Phase 3). deno test 261/261; page checked in the browser at desktop and 375px. launch.json: barebones-accounting on 8960. Open: onboarding.js TOUR_SUBJECTS (also lacks physics/economics) once notes exist; empty notes reader shows a blank page until Phase 3; SEO/crunch/Bear table support logged under "Tables". Next: Phase 3 pilot (1–2 chapters), forecast, user OK.
- 2026-12-11 Phase 2 checks after review: a notes `table` round-trips through build_notes.py (scratch run, `--content/--out`) and keeps its newlines; `b` stays required on every block (flashcard fallback and crunch keys need it); build_notes.py rejects uneven rows. Accounting answers with a table are self-marked in tests (test-builder.js v6: rows are figures, not keyword points). FIGURE accepts +/− (tabular statements). Table checked inside a real exam answer panel at desktop (880px) and 375px (scrolls inside, page doesn't). data.js syllabusRef trimmed to syllabus sections (SEO pages print it). NOTES_STANDARD, NOTES_BRIEF and NOTES_CHECK_BRIEF (new check 7: re-add every table total) carry the format. Flashcards/Tests/Paper guide sections and the dashboard tile load without errors (guide blank until Phase 6). deno test 262/262.
