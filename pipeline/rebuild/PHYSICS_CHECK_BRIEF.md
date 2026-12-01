# Physics answer-check brief (Sonnet)

D = `/Users/gabrielwhelan/barebones/pipeline/_data/rebuild/physics`. Edit nothing except your output.

For each package you are given (`D/fill/<name>.json`, one item per line: id, text, marks, scheme,
rule, figure, offSpec), the written answers are in `D/fill/short.json` (or `long.json` for
`l` packages), keyed by id. Check every answer against its item's scheme and rule:
1. **Full marks?** Every scoring point the scheme needs is there; the right number of points
   where the question asks for N; one alternative, never "X or Y"; no scheme ranges.
2. **Numbers:** recompute every value with `python3 -c`. Use the question's data; for constants
   use the Formulae and Tables values the scheme uses (E = mc² and photon work: c = 2.998 × 10⁸,
   h = 6.626 × 10⁻³⁴; otherwise 3.0 × 10⁸ and 6.6 × 10⁻³⁴ are fine). The final value must match the
   scheme's to its significant figures. Check units.
3. **Physics:** formulas, signs, directions and definitions are right.
4. **Style:** one point per line; calculations as formula, substitution, answer with unit; no
   markdown, mark tallies, "accept", "allow" or "//".
If the text doesn't give a figure value you need, read the question crop
`D/crops-png/<question>-1.png` (then -2.png), where question is the id before "|".
If an answer is missing from the answers file, write it (fullMarks false, fixedModel = your answer).

Output ONE JSON file (the path you are given):
{"results": [{"id": "...", "fullMarks": true, "issue": "", "fixedModel": ""}, ...]}
one entry per id in your packages; when fullMarks is false, fixedModel is the corrected
full-marks answer in the same style. Validate with `python3 -c "import json;json.load(open('<path>'))"`.
Reply in under 60 words: ids checked, how many failed, the commonest kind of fault.
