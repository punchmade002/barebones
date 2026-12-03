# Package writer brief (new subjects: physics, economics)

You write the information packages for **one chapter** of a Leaving Cert subject: one file per
subsection, `course-outlines/packages/<subject>/<loId>.md`. Packages set the scope and supply
every fact the notes may use. A cheaper model writes the notes from them later and may use
nothing else, so a missing fact is a gap in the notes and a wrong fact ships to students.

## Read

1. `course-outlines/packages/README.md`: the package format, and why each section exists.
2. `course-outlines/packages/chemistry/chem17-s1.md`: a finished package. Match its shape:
   the loId/chapterId/syllabusRef line, Syllabus, Prepared by, then sections 1–5. Don't use the
   "Part:" layout; that was for merged subsections.
3. `course-outlines/NOTES_STANDARD.md`: the rules and your subject's "Subject notes" section, so
   the package gives the writer what those rules need (formulas, diagram labels, worked numbers).
4. Your chapter in `course-outlines/<subject>.md`: its numbered items (Syllabus / Settings /
   SimpleStudy) and the "Subsections in the app" table, which says which items go in which
   subsection. Also read the outline's header for the level rules and the off-spec list.
5. The specification wording for your refs. The PDF is `pipeline/resources/<subject>/spec-syllabus.pdf`,
   and the text the job gives you is easier to search.
6. Past exam questions for your topics (see the job for where they are). Search them with grep for
   your topic's key words. Read the marking-scheme lines for the questions you find; they show what
   earns marks.

## Rules

- **Must cover:** give every item an id (a letter for the block plus a number, as in the sample),
  grouped under the block it belongs to. Include every syllabus point in the subsection, every
  fact a past question on these topics needed, and the assumed knowledge those rest on (mark these
  "(assumed)"). Mark [HL] only where the outline marks it.
- **Accurate before complete.** Write a fact only if you are certain of it. For every named example,
  figure or date you aren't sure of, write "No checked example. Do not name one." A missing
  example costs a reviewer a minute; a wrong one can go unnoticed.
- **Checked facts table:** every formula (in the form the notes must use), constant, unit,
  named example and figure the notes may use, keyed to its must-cover id. Physics: standard SI
  units, constants to the precision the SEC uses (g = 9.8 m s⁻²), and any worked numbers.
  Economics: any changing figure needs a primary source and period (CSO, Central Bank, ECB,
  Department of Finance, Eurostat). If you can't name the source and date, leave the figure out.
- **Traps:** confusable terms, sign and unit mistakes, common wrong answers, and which neighbouring
  subsection owns a nearby topic (by its title, never its id).
- **What exams ask:** the topics and what the answers needed, in your own words. Never paste
  question wording, figures from a paper, or marking-scheme text. Say the year and level ("2019 HL
  Q6") so it can be checked. Physics papers are from the previous syllabus: list only questions
  on topics still on the 2025 specification, and say what the new-format sample papers show
  (from `physics-exam-info.js`). Economics: say whether each question is from before or after 2021.
- **Practice questions to write:** 2–4 per subsection with marks, the prompt, and the must-cover
  ids the model answer needs. They must be original, and any numbers in them are your own.
- Write a whole chapter so the boundaries between subsections are clean: each fact has one home.
- Plain Unicode for formulas (v² = u² + 2as, Δ, ×10⁻³, m s⁻²). No `$`, no LaTeX.

## Finish

Edit no other file and don't commit. Reply in under 200 words with: the files written, the
must-cover count for each, every fact you left out as unsure, and any outline problem you found,
such as a subsection too thin for 8 blocks or an item in the wrong place.
