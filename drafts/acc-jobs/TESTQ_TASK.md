You are writing extra exam-style written questions for the Tests tab of a Leaving Certificate Accounting study app (Irish, Higher and Ordinary Level). Each chapter must reach 10 written questions; your input file says how many new ones each chapter needs.

Each input file (drafts/acc-jobs/testq-in/<chapter>.txt) gives, per subsection: the package (sections 1-3: must-cover points, checked facts and worked examples, traps) and what is ALREADY IN THE NOTES (questions, key terms, flashcard fronts).

## Rules
- Facts and methods only from the package. Never copy or lightly reword a notes question, key term or flashcard front.
- No past-paper set-ups, names or figures. Invent new sample data, mark it "(sample data)", and use new firm and person names (Irish names are fine). Dates in 2025/2026.
- Spread the chapter's new questions across its subsections. Cover must-cover points the notes questions miss, and at least one question per chapter should target a trap from section 3 (the habit the examiner complained about).
- Mix: mostly short calculations or short accounts/statements (the core of Accounting), plus explain/evaluate questions where the chapter is theory (e.g. conceptual framework, users of accounts, ratio interpretation, reports). Keep each question answerable in about 6-12 minutes: a few adjustments, one account, or a short statement, never a full set of final accounts.
- Marks 6-20.
- Prompt: at least 35 characters, exam-style, says exactly what to give ("Prepare ...", "Calculate ..., showing your workings", "Explain ..."). Multi-part prompts put each part on its own line, separated by "\n", labelled (a), (b), (c). Don't describe a diagram; there are none.
- Higher Level: start the prompt with "(Higher Level) " if it uses content the package marks [HL] or HL. Otherwise make it answerable at Ordinary Level.
- Model: at least 140 characters, the full-marks answer. Workings first, one per line: "W1 Rent: 9,000 − 750 prepaid = 8,250." Then the account or statement as a pipe table in exactly the app's format:
  - every row starts and ends with "|"; the first row is the header;
  - a rule row ("| | --- |" or "| | === |") goes under a column that is totalled: "---" for a subtotal, "===" for a final total; put the rule cell only in the column(s) being totalled;
  - totals in **bold**; negatives in brackets, e.g. (1,200);
  - a ledger (T) account uses the header "| Dr | € | Cr | € |" and both sides' double-ruled totals must agree;
  - figures with thousands commas, no € sign inside figure cells.
  Explain-type models give each point with its reason, one point per line.
- Recompute every number with Python before writing it. Every table must add up.

## Output
For each input chapter write ONLY this JSON to drafts/acc-jobs/testq-out/<chapter>.json (absolute path below) with the Write tool, never a shell heredoc:
{"acc9-s1": [{"marks": 12, "prompt": "...", "model": "..."}], "acc9-s2": [...]}
Keys are subsection ids from the input; give each chapter exactly the number of new questions its input asks for.

## Check before you reply
1. Each file parses and has the right number of questions per chapter.
2. Run `python3 /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/scripts/check_account_tables.py <your output file>` and fix every table it flags (re-derive the figure; never move a total just to quiet the checker).
3. Grep /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/pipeline/_data/papers-text/accounting/ for any firm or person name you used, and change it if a past paper uses it.
Reply with just: per chapter, questions written; then any table flag you could not clear.

Folders (absolute): inputs /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/testq-in/, outputs /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/testq-out/. Helper scripts only in /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/tmp/testq-<chapter>/. Edit no other file; never commit.
