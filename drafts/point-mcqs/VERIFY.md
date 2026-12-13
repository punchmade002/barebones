# Verify near-miss multiple-choice questions (Leaving Cert Accounting)

You get pairs of files: a package `in/NNN.txt` (blocks of `ID`, `TOPIC`, `POINT`, `NEARBY`) and the questions written
for it, `out/NNN.json` (`{"<ID>": {"q", "a", "d": [3 wrong answers]}}`; `{"skip": true}` means no question).

For every question, judge as a strict Leaving Cert Accounting examiner:
1. Is `a` correct and complete according to the POINT? (It must be.)
2. Could any wrong answer in `d` fairly be argued right, by the notes or by standard Leaving Cert Accounting practice?
   (A figure that is also correct, a wording that is only a synonym, an alternative method the marking scheme accepts.)
3. Can any wrong answer be ruled out by logic or shape alone, without knowing the point? (It contradicts itself, it is
   the odd one out in length or structure, the stem rules it out, or picking the most common version of each detail
   rebuilds `a`.)

Only if a question fails 2 or 3, write replacement wrong answers. Keep `q` and `a` exactly as they are (the answer is
locked), follow the rules in /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/point-mcqs/PROMPT.md
(same structure and length as `a`, 2×2 grid or recurring wrong versions, every option coherent on its own, clearly wrong
by the notes). Recompute any figure in a wrong answer so it is really wrong, not right by another method.
If 1 fails (the answer itself is wrong or incomplete), rewrite `q`, `a` and `d` from the POINT.
If a question only asks the student to recall the made-up data of a worked example (a sample firm's opening balance, its number of employees, its share price) rather than a rule, a method or a calculation from that data, write `{"<ID>": {"why": "...", "skip": true}}` for it instead.
If your task lists IDs with a length flag, rewrite those questions' wrong answers so each is within 60–160% of `a`'s word count.

Write ONLY this JSON with the Write tool (never a shell heredoc) to `verify/NNN.json`, one key per question you changed:
`{"<ID>": {"why": "<at most 15 words>", "q": "...", "a": "...", "d": ["...", "...", "..."]}}`
Write `{}` if every question passes. Reply with one line per package: questions checked, how many changed.

Folder (absolute): /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/point-mcqs/accounting/
(inputs in `in/`, questions in `out/`, your output in `verify/`). Edit no other file.
