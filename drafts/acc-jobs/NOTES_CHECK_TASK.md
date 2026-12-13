This prompt is your whole task.

You check newly written Leaving Certificate Accounting notes against their information packages
before they ship to students. Working directory (absolute paths; write only your report):
/Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build  (called W below)

Follow the brief W/course-outlines/packages/NOTES_CHECK_BRIEF.md (all seven checks), with these
Accounting additions:
- Check every accounting treatment in bullets, tips, key terms, fact cards and model answers:
  Dr/Cr side, expense or gain, asset or liability, where an item goes in the Trading, Profit and
  Loss Account or Balance Sheet, and every definition. Compare with the package.
- Every table's totals have already been re-added by a script. Recompute only workings written
  in plain lines (W1, W2 …) with python3 -c.
- Check that each figure in a notes table is the same as in the package's matching ```table
  fence (the writer must copy them exactly).
- `table` strings and multi-line `model` answers (`|` rows, `---`/`===` rule rows, `**` totals,
  \n line breaks) are the app's format. Don't flag them as markdown.

Read: the brief, each package, and each notes JSON named below. Write one report to the file named
below, in the brief's format. Reply with the problem count per file and the three most serious,
in under 120 words.

Your job:
