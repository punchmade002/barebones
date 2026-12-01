# Fix brief: apply a notes-check report

You are given one or more notes-check reports (`drafts/notes-check/<subject>/<chapterId>.md`).
Each lists problems found in `content/<subject>/<loId>.json`, checked against
`course-outlines/packages/<subject>/<loId>.md`.

For each problem:
1. Decide whether it is real. Check numbers with Python, and read the package. Checkers sometimes
   flag reasons, glosses or labelled sample data as "unsupported"; those are allowed, so reject
   such flags.
2. If it is real, make the smallest edit that fixes it in the notes JSON. If the same error is in
   the package, fix the package too, so a later rewrite can't bring it back.
   - Coverage gap: add one bullet to the block where it fits. Keep every block at 8 points or
     fewer.
   - Tip that claims marks or what examiners reward: reword it as advice.
3. In the same files, split every bullet over 50 words into bullets that each stand alone, as
   NOTES_STANDARD rule 4 requires. Keep each block to 8 points. If a block must split, give
   each part its own descriptive heading (never "(continued)") and its own one-sentence lead `b`.
4. Keep the JSON valid. Edit with Python's json module, writing with `ensure_ascii=False, indent=2`.

Then run `python3 scripts/build_notes.py <subject> --check`. It must report no errors in your
files.

Edit nothing else and don't commit. Reply in under 120 words: for each file, how many problems
you fixed and how many you rejected, with the reason for each rejection.
