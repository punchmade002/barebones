# Lesson review checklist (LESSONS.md §2 "Critique", as yes/no questions)

One Haiku agent answers every question for the outline or the built lesson it is given, in one pass. For each "no",
write one finding line:
`{"lens": "...", "step": "<step id>", "to": "writer" or "user", "problem": "...", "fix": "<the smallest change>"}`.
Report findings only; do not approve or reject.

**Who a finding goes to.** `"to": "writer"` only when the fix changes words or a picture inside one step and keeps what
the agreed outline decided. `"to": "user"` for anything else, and the writer never acts on it:
- adding, removing, merging, moving or reordering a step, or changing a step's task type or ending;
- a request for more scaffolding or more hints;
- a change to which exam question the lesson ends with.

**Not findings:**
- The quick checks (`check-1`, `check-2`, ... marked unscored) test earlier knowledge on purpose, before any teaching.
  Question 6 does not apply to them.
- A picture may print a worked example or a parallel case. Question 14 is only about the answer to its own step's
  question.

## Teacher of the subject (lens "teacher")
1. Is every fact, definition and number right, and on the 2027 specification?
2. Does each definition and exam answer use the marking scheme's wording?
3. Maths: does every worked line follow from the one before, and does every answer match its working?
4. Would the worked example's model answer score full marks on the exam part the lesson ends with? (It must not: §17.2.)
5. Would a student gain marks from each step, or is any step off the exam's path?

## Learning scientist (lens "learning scientist")
6. Is each exchange one idea, taught before it is tested?
7. Is the lesson mostly teaching, with each check serving what was just taught? (The minutes are counted by script, not by you.)
8. Does support fade, ending in a question the student answers with no help (transfer)?
9. Does every choice step have exactly 3 options, each with its own reply that teaches, the right one not always in the same place?
10. Does each wrong option come from a real misconception, and does its reply confront it?

## Novice student (lens "novice")
Walk through step by step, saying what a student who has never met the topic believes after each step.
11. Is any word used before it is explained?
12. Is any question unanswerable from what has been said so far, or answerable without thinking?
13. Is every line plain and every question direct (§7)? Quote any line that is not.
14. Does any picture print the answer to its own step's question (§13)?
15. Does each note to Bear stand alone (§10)?

## Links back to the teaching (lens "learning scientist"; not for a chapter test)
16. Does every marked round and the exam list, for each question, the teaching steps whose text teaches what that
    question's model answer needs (LESSONS.md §23)? Name any question whose list misses the step that teaches its
    answer, or names a step that doesn't. (The script checks the lengths and ids, not the fit.)
17. Do the rounds and the exam together lead back to every important teaching step? Name any important step no
    question links to.
