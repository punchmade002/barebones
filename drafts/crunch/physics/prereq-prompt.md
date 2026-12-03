You are building the subsection-level prerequisite graph for the Leaving Certificate Physics course (Irish, new 2025 specification, Higher Level, written paper), for a feature that cuts the least valuable content from a student's course. This graph is the coarse net: later, individual note points may only link to points in their own subsection or in a subsection it needs here. A missed link here hides every point link under it, so be thorough, but don't link subsections that merely share a theme.

Every student studies every chapter below, so links may cross chapters (e.g. a subsection on the photoelectric effect can need the subsection that teaches energy and the electronvolt; circuits subsections need the one that teaches charge, current and potential difference). Physics builds heavily on itself: units, vectors, graphs and energy are used everywhere, so link to them wherever a subsection really uses them.

Read the WHOLE catalogue file /Users/gabrielwhelan/barebones/.claude/worktrees/physics-economics/drafts/crunch/physics/catalogue.txt, every "covers:" line included. Each entry is `id | chapter | subsection title`, then `covers:` the headings of its note blocks.

Process every subsection id in /Users/gabrielwhelan/barebones/.claude/worktrees/physics-economics/drafts/crunch/physics/batch-1.txt. For each one, list the other subsections whose content it directly USES and does not teach itself: a concept, term, model, theory or method that the other subsection explains (e.g. a subsection on Newton's second law uses the subsection that teaches the equations of motion).
- "strength": "essential" (can't be understood without it) or "helpful" (easier with it).
- Skip chain links: if A needs B and B needs C, don't give A a link to C unless A uses C directly.
- Never link a subsection to itself or list one twice. An empty list is fine.
- "why": at most 12 words naming the idea used.
- "confidence": whether the link is REAL ("high" or "low"), not its strength.

Write ONLY this JSON to /Users/gabrielwhelan/barebones/.claude/worktrees/physics-economics/drafts/crunch/physics/prereqs-1.json with the Write tool, one key per batch subsection in batch order:
{"phy2-s2": [{"needs": "phy2-s1", "strength": "essential", "why": "uses velocity, acceleration and motion graphs", "confidence": "high"}], "phy1-s1": []}
Then check it parses and has every batch id exactly once, with every "needs" id in the batch file. Reply with just: subsection count, link count, how many essential, how many low-confidence.
Decide every subsection explicitly; never fill with a default. Use the Write tool for files, never a shell heredoc. If you write a helper script, put it only in /Users/gabrielwhelan/barebones/.claude/worktrees/physics-economics/drafts/crunch/physics/tmp/ and never run a script you didn't write.
