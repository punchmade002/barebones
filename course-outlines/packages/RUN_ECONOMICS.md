# Economics full run: job details shared by every agent

Work only in `/Users/gabrielwhelan/barebones/.claude/worktrees/physics-economics`, using absolute
paths. Never touch `/Users/gabrielwhelan/barebones` itself. Edit only the files your stage names,
and never commit. Other agents are working on other chapters (and on Physics) at the same time:
if `build_notes.py --check` reports errors in another chapter's files, ignore them.

## Sources

- Outline: `course-outlines/economics.md`. Read your chapter's `### econN` section, its rows in
  "Subsections in the app", the header (it says there are no Higher Level-only outcomes), the
  diagram (D/I) and calculation (K) tables, and Appendices A–B for your topics. The header's
  chapter list shows which neighbouring chapter owns each nearby topic. The outline says the
  paper archive is not downloaded yet; it now is (below).
- Specification text: `pipeline/_data/papers-text/economics-spec.txt`. The PDF is
  `pipeline/resources/economics/spec-syllabus.pdf`.
- Past papers: `pipeline/_data/papers-text/economics/` holds the SEC papers and marking schemes:
  `YYYY-higher|ordinary-exam-paper.txt` and `-marking-scheme.txt`, Higher 2015–2026, Ordinary
  2015–2019 and 2021–2026, plus `2022-higher-deferred-sitting.txt` and its scheme. 2021 onward is
  the current specification. 2015–2020 is the previous syllabus ("old course"): use it only for
  topics still on the specification. Search with grep for your topic's key words, then read the
  marking-scheme lines for each hit. The 2021–2022 papers are out of 300 marks, and 2023 onward
  out of 400.
- Answer shape: `pipeline/resources/economics/worked-example-guidance.md`.
- Finished chapters to use as models: packages `course-outlines/packages/economics/econ5-*.md`
  and notes `content/economics/econ5-*.json`.

## Economics rules (all stages)

- **Formulas in the SEC's form.** Check every calculation formula against the marking schemes
  before using it, and write it as the schemes do. Elasticities use the midpoint form, as every
  2021–2026 scheme does: PED = (ΔQ ÷ ΔP) × ((P₁ + P₂) ÷ (Q₁ + Q₂)), and the same with income
  for YED. Do the same check for the multiplier, national income, index numbers, MPP/MRP and
  costs and revenue. If the schemes show no form, say so in the package.
- **No changing figures from memory.** Rates, budget amounts, GDP, GNI*, unemployment, inflation
  and debt need a primary source and period you are certain of (CSO, Central Bank, ECB,
  Department of Finance, Eurostat). Otherwise explain how the measure works and write "No
  checked figure. Do not give one." Figures checked from primary sources on 2026-11-29 are in
  `pipeline/resources/economics/checked-data.md`; use those with their source and period. The pilot gives no figures at all, and that is fine.
- **Named schemes, laws and bodies:** name one only if you are sure it exists and of what it
  does. Don't give its start date or rate unless you are certain.
- Mark nothing [HL] and write no "(Higher Level only)" block.
- Every diagram or calculation the outline assigns to a subsection (D, I and K ids) gets a
  must-cover item, labelled axes and curves, and a worked example in sample data.
- In "What exams ask", tag every citation "current spec" (2021+) or "old course" (2015–2020).

## Stages

1. **Packages (Sonnet):** follow `course-outlines/packages/PACKAGE_BRIEF.md`.
2. **Package check (Haiku):** follow `course-outlines/packages/CHECK_BRIEF.md`. The report goes
   to `drafts/packages-check/economics/<chapterId>.md`. Also check every formula against a
   marking scheme that uses it.
3. **Notes (Sonnet):** follow `course-outlines/packages/NOTES_BRIEF.md`, including its first
   step, "Apply the package check".
4. **Notes check (Haiku):** follow `course-outlines/packages/NOTES_CHECK_BRIEF.md`. The report goes
   to `drafts/notes-check/economics/<chapterId>.md`.
5. **Fix (Sonnet):** follow `course-outlines/packages/FIX_BRIEF.md`.

Chapter pairs (one agent per pair per stage): econ1+2, econ3+6, econ7+8, econ9+10, econ11+12,
econ13+14, econ15+16, econ17+18. econ4 and econ5 are the finished pilot.
