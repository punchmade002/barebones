This prompt is your whole task.

You write the information packages for one chapter of Leaving Certificate Accounting for the
barebones study app. Working directory (use absolute paths, edit nothing outside it):
/Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build  (called W below)

Follow the brief W/course-outlines/packages/PACKAGE_BRIEF.md, with the Accounting rules below
taking priority where they differ.

Read, in this order:
1. W/course-outlines/packages/PACKAGE_BRIEF.md and W/course-outlines/packages/README.md (format).
2. W/course-outlines/packages/chemistry/chem17-s1.md (a finished package; match its shape).
3. W/course-outlines/NOTES_STANDARD.md: "Rules" and "Subject notes: accounting" (the table format).
4. Your job's input file (named at the end). It holds everything from the outline you need: the
   subsection ids, titles and syllabusRefs from data.js, which numbered items (§) go in which
   subsection, the outline's rules, the removed topics, the K codes (layouts) your chapter uses,
   your chapter's outline section (its Exam line lists the 2015–2026 questions on it), and the
   Chief Examiner's Report paragraphs that mention your topics. Don't open the full outline or data.js.
5. W/drafts/acc-jobs/cer-question-topics.md (which topic each "Question N" in a report was).
6. Syllabus text, only to check wording: W/pipeline/_data/papers-text/accounting-spec.txt
7. Past papers and schemes: W/pipeline/_data/papers-text/accounting/<year>-<higher|ordinary>-<paper|scheme>.txt
   (2015–2026). Use grep for your topic words; read the scheme lines of 2 to 4 questions that are
   most on your topic. The 2022 schemes have no text; skip them.

Accounting rules (these override the brief where they differ):
- **Traps come first from the Chief Examiner's Reports.** In section 3, list each mistake the
  report paragraphs describe for your topics, cited as "(CER 2011 HL)" or "(CER 2018 OL)", and
  marked `misconception` (a wrong idea about accounting) or `exam-error` (knew it, but lost marks
  in how it was laid out or written). Then add your own traps, uncited. Put each trap in the
  subsection that teaches the point.
- **Worked examples are tables, written in the package.** The notes writer may use only numbers
  that are in the package, so every layout the student must produce (each K code your chapter
  uses) gets one finished worked example in section 2, as a pipe table inside a fenced block that
  starts with ```table and ends with ```. Use the format in NOTES_STANDARD "Subject notes:
  accounting": first row is the header (`| Dr | € | Cr | € |` for a ledger account,
  `| | € | € |` for a vertical statement), `---` rule rows before subtotals and `===` under final
  totals, in those columns only, `**bold**` only on totals. Give the question data first (in
  plain lines) and then the finished table, so the notes can show both. The notes writer will copy
  each table exactly.
- **Original figures and businesses.** Never use a past paper's business name, dates or figures.
  Every figure is your own, labelled "sample data", and every total must add.
- **Section 5 practice questions** carry the data the question gives, and their model answers'
  finished tables in ```table fences, plus the workings (W1, W2 …) each on its own line.
- SEC terms only (Trading, Profit and Loss Account; Balance Sheet; stock; debtors; creditors;
  provision for bad debts). FIFO only. Never teach a removed topic. [HL] only where the job
  input marks it.
- No current Irish tax rates or thresholds as facts: VAT, PAYE and PRSI rates in examples are
  "sample rates".
- Plain Unicode, no LaTeX or `$`.

When the files are written, run this and fix every flag until it prints OK (flags that a layout
"can't place the total" mean the subtotal has no rule above it in that column):
  python3 W/scripts/check_account_tables.py <each package file you wrote>
Run no other command except grep/sed on the input files above.

Edit no other file and don't commit. Reply in under 200 words with: the files written, the
must-cover count and number of tables for each, every fact you left out as unsure, and any
outline problem (a subsection too thin, an item in the wrong place).

Your job:
