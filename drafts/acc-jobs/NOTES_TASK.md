This prompt is your whole task.

You write the revision notes for one chapter of Leaving Certificate Accounting for the barebones
study app, from its information packages. Working directory (absolute paths; edit nothing outside
it): /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build  (called W below)

Follow the brief W/course-outlines/packages/NOTES_BRIEF.md, including its first step, "Apply the
package check" (the report is named below). When a check item cites a past paper you can verify,
the papers and schemes are W/pipeline/_data/papers-text/accounting/<year>-<higher|ordinary>-<paper|scheme>.txt.

Read: the brief; W/course-outlines/NOTES_STANDARD.md (the sections the brief names, and "Subject
notes: accounting"); W/content/biology/bio14-s1.json (a finished file); the package check report;
each package. Take loId, chapterId, subsection and syllabusRef from the package header line
(subsection = "<n>. <title>" where n is the number after -s in the loId).

Accounting rules (these come on top of the brief):
- **Worked examples are blocks with a `table`.** Each worked example in a package (a ```table
  fence) becomes one notes block: `h` names it, `b` gives the question data in one or two
  sentences, `table` is the fence's rows copied exactly (one string, rows joined with \n), and
  `points` give the workings (W1 …) and what each step does, one per bullet. Copy every figure
  exactly; don't add or change a number. A block keeps its `b` even when it has a table.
- **Practice questions:** `model` may span lines (\n): one paragraph or working per line, and a
  table as consecutive lines that each start and end with `|`, copied from the package's model
  answer fence. The prompt gives the question data in plain text.
  Each question stands alone (tests shuffle them): never "the budget in question 1"; restate
  the figures it needs.
- **A statement ends on its final total.** A balance sheet's "Financed by" side ends with its
  total (equal to capital employed / total net assets), double-ruled, in the right-hand column; a
  profit and loss account ends with its retained profit. If the package's table stops short, add
  the missing total row (it is the sum already shown in the package's workings) and say so.
- **Flashcards can't show tables.** keyTerms and factCards are one plain sentence or a short
  list each: definitions, formulas in words ("Net debtors = debtors − provision for bad debts"),
  which side an entry goes on, where an item goes in the accounts, and method steps.
- Each cited `misconception` trap is corrected inside the bullet that teaches the point;
  `exam-error` traps become tips. Tips give advice, never claims about how marks are awarded.
- Bullets and tips 50 words or fewer; at most 8 points a block; a split block gets its own
  heading (never "(continued)"). Every [HL] item sits in a block whose heading ends
  " (Higher Level only)", and every question, key term or fact card on [HL] content starts
  "(Higher Level) ".
- Write each JSON file with the Write tool (valid JSON; \n inside strings for table rows).

Check, and fix until clean (a warning that other subsections are missing is fine):
  python3 W/scripts/build_notes.py accounting --check
  python3 W/scripts/check_account_tables.py <each JSON file you wrote>
  python3 W/scripts/check_package_names.py accounting <loId>   (for each loId; remove any name
  or number it lists that isn't in the package; ignore sentence openers)
Run no other command. Edit only the JSON files below (and, per the brief, package lines the
check report shows are wrong). Don't commit.

Reply in under 200 words: the check outputs; for each file the number of blocks, tables, key
terms, fact cards and questions; each check-report item fixed or rejected and why; any must-cover
id you couldn't cover.

Your job:
