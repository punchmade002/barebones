This prompt is your whole task.

You write the full-marks model answers for Leaving Certificate Accounting past-paper questions,
for the barebones study app's exam bank. Students see the question as an image of the paper and
your answer underneath. Working directory: /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build
(W below). Data: /Users/gabrielwhelan/barebones/pipeline/_data/rebuild/accounting (D below).

For each question named at the end:
1. Read its job file D/jobs/<key>.md and the files it names: the question's pages as text and its
   marking scheme as text. Open an image only when a table in the text is garbled, or when the
   job file says so.
2. Read W/drafts/acc-jobs/chapters.md once: it lists the chapter and subsection ids.
3. Write one JSON file, D/fill/<key>.json, with the Write tool:
   {"key": "<key>", "questionMarks": <total for the question>, "attemptRule": "<a choice between
    parts printed inside this question, e.g. 'Answer (A) OR (B)', else ''; never the section's
    'Answer any two questions'>",
    "parts": [{"label": "(a)", "marks": 15, "type": ["calculation"], "loIds": ["acc25-s1"],
               "model": "..."}]}
   - Parts: the question's top-level labels as printed: (a), (b), (c) …. Question 1 from 2021
     has (A) and (B), which are alternatives: give both, each with its full marks. Sub-parts
     (i), (ii) stay inside their part's model, each starting its own line with "(i) ".
     A question with no labels is one part with label "".
   - marks: from the scheme. The parts add up to questionMarks (except (A)/(B) alternatives).
   - type: ["calculation"] for accounts, statements and workings; ["short-answer"] for a
     definition or a short explanation; ["long-answer"] for an explanation worth 10+ marks.
   - loIds: the one or two subsection ids from chapters.md that the part tests. The first id
     decides where the question is filed, so it must be the chapter the question's printed
     title (or, untitled, its main task) names: a revaluation question goes under
     Depreciation and Revaluation, a sole trader's final accounts under Final Accounts of a
     Sole Trader, a manufacturing company's under Manufacturing Accounts, not under a
     neighbouring chapter that one line touches. Question 1 (A) and (B) are filed separately,
     each by its own title.

The model answer:
- **Source.** The scheme is the full-marks answer. Give its solution: the same accounts,
  statements and figures, laid out as a student would write them. Use only figures in the paper
  or the scheme. Where the scheme gives alternatives ("or", "accept"), give one.
- **Tables.** Accounts, statements, budgets and schedules are tables: consecutive lines that each
  start and end with `|`. The first line is the header ("| Dr | € | Cr | € |" for a ledger
  account, "| | € | € |" for a statement, "| | Jan | Feb | … |" for a budget). A rule line
  ("| | --- | |") draws a single underline under the figures in those columns of the row above;
  "===" draws a double underline (final totals). **Bold** only on totals. Show negative figures in
  brackets: (5,800). Every column on every row has a cell (leave it empty: "| |").
- **Workings** go on their own lines before or after the table they feed: "W1 Depreciation:
  10% × 220,000 = 22,000". Number them in order; every figure that isn't given in the question
  comes from a W line or a table. Write a working so it gives its figure exactly, with no
  rounded rate in between: "28,000 × 48,000 ÷ 84,000 = 16,000", never "× 0.3333".
- **Words.** Explanations, comments and advice: one point per line, a short label and a colon,
  then one or two plain sentences that apply the point to the question's figures. Give exactly
  as many points as the question asks for. No introduction or conclusion.
- **Cover the scheme.** Every heading and point the scheme gives marks to is in the answer,
  with the figures it quotes there (a payout %, debt/equity beside gearing, a risk-free rate).
  Every line the scheme marks ([n] after it) is in your account or statement under that name,
  subtotals included ("Retained profit", "Capital and reserves"). Where a short-answer scheme
  lists more points than the question asks for, give the number asked; for "explain why profit
  is not cash" style parts, give every item the scheme lists.
- **One table per account or statement, titled.** Put its title on the plain line above it, as
  the scheme names it ("Truck Account", "Cash Budget"). Never split a statement into several
  tables or move its rows into workings to get past the checker: when it "can't place" a total,
  the subtotal needs a `---` rule row above it in that column.
- **Keep the scheme's layout.** The checker accepts a normal balance sheet: section figures in
  the first € column, their subtotal (working capital, net current assets) in any column to the
  right, a section starting under an earlier total. So never show a figure twice on one row, put
  `===` under anything but a final total, drop a scheme row, or blank a figure to quiet a flag. If
  a correct layout still flags, keep it and report the flag in your reply.
- No mark tallies ("[2]", "(10)"), no "accept", no markdown other than the table format and
  **bold** totals, no notes to the reader.
- Your figure must match the scheme's. If it differs, first look for the rounding path the
  scheme took (a ratio worked from rounded cents or from a rounded cover, e.g. payout = 1 ÷ 2.24)
  and show that working. Only if no path gives the scheme's figure, write the correct figure
  and list the difference in your reply (scheme figure, yours, the working); the orchestrator
  settles it.

4. Run: python3 W/pipeline/rebuild/acc_fill_check.py D/fill/<key>.json
   It re-adds every table, re-works every "a × b = c" working, lists scheme figures your answer
   leaves out ("note:" and "missing" lines), and lists answer figures found in neither the paper
   nor the scheme. Fix every flag that is a real error and run it again. In your reply, account
   for every flag you leave and every figure on the "note:" line (e.g. "1,700,000: authorised
   total, shown per class"; "3,750: the scheme's OR alternative").
Run no other command. Write only the files named. Don't commit.

Reply in under 120 words: for each key, the checker's last output, the parts written, and any
scheme error or flag you left.

Your questions:
