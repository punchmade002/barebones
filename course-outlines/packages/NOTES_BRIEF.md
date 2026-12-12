# Notes writer brief (new subjects: physics, economics)

You write the revision notes for **one chapter** of a Leaving Cert subject: one JSON file per
subsection, `content/<subject>/<loId>.json`. There are no old notes; your only sources are the
packages.

## Apply the package check (if a report exists)

If `drafts/packages-check/<subject>/<chapterId>.md` exists, read it first. For each problem it
lists, decide whether it is really wrong, checking with Python where numbers are involved.
- If it is wrong, fix the package line in `course-outlines/packages/<subject>/<loId>.md`.
- If it is a false alarm, leave the package unchanged.

Checkers sometimes flag ordinary reasons or glosses as "unsupported". Those are allowed. Then
write the notes from the corrected packages. In your reply, list each problem as fixed or
rejected, with a few words on why.

## Read

1. `course-outlines/NOTES_STANDARD.md`: the goal, Rules, Output format, Block types, your subject's
   "Subject notes" section, the worked example, and the quality checks. Skip "Rewriting
   existing notes". Match the density and style of the worked example.
2. `content/biology/bio14-s1.json`: a finished file at the target standard.
3. Each subsection's package, `course-outlines/packages/<subject>/<loId>.md`: your scope and
   your only facts.

## Write each `content/<subject>/<loId>.json`

- `loId`, `chapterId`, `subsection` ("<n>. <title>", where n is the subsection number), and
  `syllabusRef`. Take these from `data.js`; search it for the loId.
- `notes`: cover every must-cover item, in a sensible teaching order, with at least one bullet
  each. Follow every rule in the standard: a lead on every block, a gloss for every term, reasons
  with facts, one idea per bullet, tips only from the package's "Traps" and "What exams ask"
  sections, [HL] items in their own "(Higher Level only)" block, and Diagram bullets.
- Name only the examples, figures and formulas in the package's "Checked facts". Copy formulas
  character for character. Label invented numbers "sample data". Obey the package's "Traps".
- `keyTerms`: the subsection's essential vocabulary, one sentence each. Typically 8–20.
- `factCards`: at least 8. Include formulas with what each symbol means and its units, method
  steps, the lists examiners ask for, and graph shapes and gradients.
- `questions`: exactly the package's section 5 practice questions, as
  `{ "marks", "prompt", "model" }`, with the full model answer in plain text. Start the prompt
  of every question the package marks [HL] with "(Higher Level) ". Do the same for a fact card
  or key term whose text uses an [HL] formula.
- Plain text only. No markdown, `$` or LaTeX.
  Accounting only: lay out accounts, statements and budgets in a block's `table` field, in the
  format in `course-outlines/NOTES_STANDARD.md` "Subject notes: accounting" (the one place `|`
  rows, line breaks and `**` totals are allowed).
- **Tips give advice, not claims about marking.** Write "Show the working", not "Marks are for
  the working". Write "Give a judgement", not "Examiners reward a judgement". Don't write
  "examiners expect", "scores badly" or "earns marks" unless the package's "What exams ask"
  section says it. (In the pilot, half of the problems the checker found were tips like these.)

## Check

Run `python3 scripts/build_notes.py <subject> --check`. Fix every error and re-run until it is
clean. A warning that the chapter is only partly written is fine while you're mid-chapter.
Then run `python3 scripts/check_package_names.py <subject> <loId>` for each file, and remove any
name or number that isn't in the package (ignore sentence openers).

Edit no other file and don't commit. Reply in under 200 words with:
- the check output;
- for each file, the number of blocks, key terms, fact cards and questions;
- any must-cover id you couldn't cover, and why;
- anything in the package that looked wrong.
