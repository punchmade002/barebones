# Physics full run: job details shared by every agent

Work only in `/Users/gabrielwhelan/barebones/.claude/worktrees/physics-economics`, using absolute
paths. Never touch `/Users/gabrielwhelan/barebones` itself. Edit only the files your stage names,
and never commit. Other agents are working on other chapters at the same time: if
`build_notes.py --check` reports errors in another chapter's files, ignore them.

## Sources

- Outline: `course-outlines/physics.md`. Read your chapter's `### phyN` section, its rows in
  "Subsections in the app", and the header (level rules, the list of off-spec topics from the
  previous syllabus, practical work). The header's chapter list shows which neighbouring chapter
  owns each nearby topic.
- Specification text: `pipeline/_data/papers-text/physics-spec.txt`. The PDF is
  `pipeline/resources/physics/spec-syllabus.pdf`.
- Past papers: `pipeline/_data/papers-text/physics/` holds the 2015–2026 Higher and Ordinary
  papers and marking schemes, from the previous syllabus. Search them with grep for your
  topic's key words, then read the marking-scheme lines for each hit.
- Formulae and Tables booklet: `pipeline/resources/physics/formulae-and-tables-physics.md`
  (transcribed constants, formulae, circuit symbols and nuclide masses). It overrides any package
  line that hedges about what "the booklet" prints.
- New-format style: `physics-exam-info.js`, the paper guide built from the 2025 SEC sample papers.
- Finished chapters to use as models: packages `course-outlines/packages/physics/phy2-*.md` and
  notes `content/physics/phy2-*.json`.

## Stages

1. **Packages (Sonnet):** follow `course-outlines/packages/PACKAGE_BRIEF.md`.
2. **Package check (Haiku):** follow `course-outlines/packages/CHECK_BRIEF.md`. The report goes
   to `drafts/packages-check/physics/<chapterId>.md`.
3. **Notes (Sonnet):** follow `course-outlines/packages/NOTES_BRIEF.md`, including its first
   step, "Apply the package check".
4. **Notes check (Haiku):** follow `course-outlines/packages/NOTES_CHECK_BRIEF.md`. The report goes
   to `drafts/notes-check/physics/<chapterId>.md`.
5. **Fix (Sonnet):** follow `course-outlines/packages/FIX_BRIEF.md`.
