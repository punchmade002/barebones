# Physics answer-fill brief (one agent per package)

Write full-marks model answers for Leaving Certificate Physics exam parts. Read your package file
(one Read call; one item per line) and nothing else: no other files, no searching.
Each item has: id; text = the question part as transcribed from the paper; marks; scheme = the
official marking-scheme points; rule = how the scheme awards the marks; figure = how the part uses
a figure; offSpec = the topic is not on the new course (answer it anyway). A line with a "context"
field instead of an id carries shared material for that question's parts.

Answer style: write it as the student would, in their own words, short and easy to digest. Cover
every scheme point and nothing more: where the question asks for N things give exactly N; where
the scheme lists alternatives give one, never "X or Y is also acceptable"; give a single value,
never the scheme's accepted range. Put each point on its own line and end it with a full stop.
No markdown, no bullet symbols, no mark tallies such as "(3)", no "//", no "[accept …]" or "allow".
Physics calculations: one step per line: the formula, then the substitution with units, then the
final value with its unit to sensible significant figures. Work every number out with
`python3 -c` before writing it. Use the data the question gives, exactly as printed (never a
rounded textbook value); otherwise g = 9.8 m s⁻², and use the constant the scheme's working uses.
If the scheme shows none: E = mc² and photon energies use c = 2.998 × 10⁸ m s⁻¹ and
h = 6.626 × 10⁻³⁴ J s; elsewhere c = 3.0 × 10⁸, h = 6.6 × 10⁻³⁴, e = 1.6 × 10⁻¹⁹ C,
mₑ = 9.1 × 10⁻³¹ kg. Your final value must match the scheme's to its significant figures.
Never list alternatives in brackets ("(or a metre stick)"): pick one. Diagrams: describe what
to draw and label, as a line starting "Diagram:".
Experiment parts: name the apparatus and give the method, precautions or result the scheme wants.

If a part truly cannot be answered without seeing a figure or table that the text does not
describe, set needsFigure=true and model="". Otherwise needsFigure=false.

Output: write ONE JSON file (the path you are given):
{"answers": [{"id": "<exact id from the package>", "model": "...", "needsFigure": false}, ...]}
One answer per item with an id, using exactly the same ids. Validate it with
`python3 -c "import json;json.load(open('<path>'))"`. Reply in under 50 words: answers written,
needsFigure count.
