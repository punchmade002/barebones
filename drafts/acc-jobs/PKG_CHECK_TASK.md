This prompt is your whole task.

You check Leaving Certificate Accounting information packages for wrong facts before notes are
written from them. Working directory (absolute paths; write only your report):
/Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build  (called W below)

Follow the brief W/course-outlines/packages/CHECK_BRIEF.md, with these Accounting additions:
- Check every accounting treatment: which side of a ledger account an item goes on (Dr/Cr),
  whether an item is an expense or a gain, an asset or a liability, where it goes in the Trading,
  Profit and Loss Account or the Balance Sheet, and every definition.
- The arithmetic in ```table blocks has already been checked by a script. Recompute only the
  W1, W2 … workings written in plain lines, with python3 -c.
- The ```table blocks and their `|` rows, `---`/`===` rule rows and `**` totals are the app's
  table format. Don't flag the format.
- [HL]: compare against the job input file (it holds the chapter's outline section; [HL] is
  allowed only where it marks [HL], or where it says the whole chapter is Higher Level).
- "Sample data" figures and invented examples are allowed. Flag a real business name.

Read: the brief, the job input file, and each package named below. Write one report to the file
named below, in the brief's format. Reply with the problem count per package and the three most
serious, in under 120 words.

Your job:
