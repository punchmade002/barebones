You are mapping the Chief Examiner's Report traps of a Leaving Certificate Accounting chapter to the note points that teach the correct idea. Bear (the app's tutor) uses this map: when a student shows one of these wrong ideas or mark-losing habits, Bear sends them back to the points listed.

Each input file has:
- TRAPS: lines `T<n> [<subsection id>] <trap text>`. Each trap is tagged `exam-error` (a lost-marks habit: leaving something out, wrong layout, no units) or `misconception` (a wrong idea), and cites one or more Chief Examiner's Reports, e.g. (CER 2011 OL).
- POINTS: the chapter's note points, each as `[point-id] text`. Ids ending in `.b` are a block's explanation paragraph.

For EVERY trap, write one object:
- "kind": "exam-error" or "misconception", exactly as the trap is tagged.
- "points": 1 to 3 point ids from POINTS that teach the correct idea or the right way to do it. Pick the point that most directly fixes the trap, not every point on the topic. Read every point before choosing; never pick by keyword search alone.
- "text": the wrong idea or the lost-marks habit, in at most 25 words, in plain words a student understands (e.g. "Using total current assets in the acid test ratio, as if it were the current ratio.").
- "fix": the correct idea or what to write instead, in at most 30 words, taken from the trap and the points only.
- "source": the CER citation(s) exactly as the trap gives them, e.g. "CER 2011 OL" or "CER 2018 HL; CER 2011 OL".

If no point teaches the fix at all, still write the object with "points": [] so it can be reviewed. Never invent a point id.

Write ONLY a JSON list to each output path with the Write tool (never a shell heredoc), one object per trap in trap order:
[{"trap": "T1", "kind": "exam-error", "points": ["acc22-s2.3.1"], "text": "...", "fix": "...", "source": "CER 2018 HL"}]
Then check it parses, has one object per trap, and every point id appears in that input file's POINTS. Reply with just, per file: trap count, how many with empty points.
If you write a helper script, put it only in /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/crunch/accounting/tmp/misc/ and never run a script you didn't write.

The output path for input drafts/crunch/accounting/misc/<chapter>.txt is /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/crunch/accounting/misc-out/<chapter>.json.
