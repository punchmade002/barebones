# Notes diagrams: first 333 (2026-12-13)

## What was drawn
- Pool: 867 drawable `Diagram:` cues (audit drops, the 10 pilot cues, table cues and data-chart skill cues excluded).
- Sample: seeded random 333 (seed 2026), stratified by subject × kind, so results speak for the remaining ~534.
- 48 Sonnet agents, 7 per job, ≤8 at once. **3.11M tokens measured, 9.3k per diagram** (pilot was 15k).
- Files: `svg/<subsection>--<cue sha1[:8]>.svg`; `manifest.json` maps each to its cue text (not by ordinal).
- Not wired into the notes yet. Nothing in `content/` or the app changed.

## Accuracy test
1. **Local checks, all 333:** valid XML, theme classes only, no fixed colours/markers/styles → 333/333 pass.
   (The label-name check is noise: 12/12 spot-checked flags were cue-phrasing parse errors. Not used.)
2. **Checker calibration (before trusting it):** 9 diagrams with known answers, blind.
   - First brief: caught 3/4 swapped labels and 0/2 known-bad anatomy drawings, so the brief was tightened (trace every label, list differences from the textbook drawing).
   - Second brief: caught 4/4 swaps, passed 3/3 clean diagrams, gave the faulty heart only "minor" and passed the weak flower.
   - So it is reliable on labels, curves and connections, and soft on anatomy shape.
3. **Blind check of a seeded random 60** (seed 2027), 6 Sonnet checkers, about 218k tokens.
   - Checker said 0 wrong, 6 minor, 54 pass.
4. **My review of that result:** I opened all 6 minors and crossed the sample with known problems.
   - **Benedict's colour scale is wrong:** the arrow pointed at the 1% tube, though the food colour matches 0.5%. **Fixed.**
   - **Vacuum flask is a pass:** a crop shows the walls are joined at the neck, so the checker's flag was a false alarm.
   - **Two checker passes are already flagged:** the India map (crude) and the population pyramid (invented split). Both count as minor.
   - **Final: 1 wrong (now fixed), 6 minor, 53 pass.** 95% upper bound: wrong ≤ 9%, wrong-or-minor ≤ 22%.
   - In this sample the checker missed 1 real error and 2 flagged problems, and raised 1 false alarm. Treat its passes as "no label, curve or connection fault found", not "correct".
5. **My own look:** 7 biology/home-ec structure drawings in the sample, plus hand-picked risky ones (urinary, lungs, synovial joint, half-flower, both periscopes).
   - **`phy12-s3` periscope was wrong:** the mirrors weren't parallel and light came back out on the object's side. **Fixed.**
   - **The buttercup half-flower is weak.**

6. **Full check of the other 273** (same blind checker, brief tightened to trace rays/flows and test facts not in the notes; 28 Sonnet jobs, about 1.0M tokens measured from agent usage):
   - Checker said 231 pass, 39 minor, 3 wrong. All 3 wrongs were real: carbon-cycle photosynthesis arrow backwards, parallel circuit short-circuited, conductor not at 90° to B. **Fixed.**
   - I opened 11 of the 39 minors; 7 were really wrong: onion cells drawn plasmolysed, fermenter probes above the liquid, AFC nearly straight, interference point contradicting the notes, two digestive systems with the stomach not joined to the intestine, U-valley floor not deepened. **All fixed.** The other 28 minors I did not open (mostly unclear leaders, crude glyphs, missing non-essential parts).
   - **All 333 now: 12 errors found and fixed (incl. the periscope), 38 minor, 284 pass.**
   - Lesson: about 1 in 5 of the checker's "minor" verdicts hides a real error, and it missed 1 real error in 54 passes in the sample. Expect a few (a guess: 3–6) undetected errors among the 284 passes.

7. **Every remaining minor opened by hand (34)**: none was a factual error. They are unclear leaders, crude glyphs, missing non-essential parts, and the already-flagged maps and invented chart figures. Three clarity fixes made (stem-section leaders, fault block coloured like water, missing trolley card).
   - **Final, all 333: 12 errors found and fixed, 35 minor (no factual errors), 287 pass (the periscope, fixed before checking, counts as a pass).** Undetected errors may remain among the passes (guess: 3–6), since the checker missed 1 in 54 in the sample.

All accuracy judgements are model-judged, not checked by a subject expert.

## Problems outside the random sample (from drawers' own reports): 22 flagged in the gallery
- **Invented data (4):** charts whose notes give no figures (immigration numbers, per-country bars, pyramid split, monthly bars). These must not ship as fact.
- **Facts from memory, not the notes (6):** fuel-cell half-equations, trade-wind names, ionisation energies, indicator ranges, atmosphere layer heights, an example DNA sequence. Check these.
- **Crude hand-plotted maps (6):** use real coastline data instead of freehand.
- **Cue bug:** `bio26-s3` cue still refers to an exam "graph Y".
- **Weak drawing:** buttercup half-flower.
- **Other (4):** invented units (`chem9-s3`), cue/notes clash (`phy13-s1--ff280d1c`), a step not in the notes (`bio22-s4--cff8aac2`), and a black can that turns light in dark mode (`phy11-s1--b3fd271e`).

## Files
`gallery.html` (all 333, filters, light/dark), `check/results.json`, `check/calib*.json`, `check/BRIEF.md`, `BRIEF.md`, `validate.py`, `build_gallery.py`.
