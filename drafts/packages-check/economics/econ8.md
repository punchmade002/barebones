# Package check: econ8 (Market structures)

Sample numbers recomputed in Python (2026-11-29): firm table, price decisions, monopoly table, perfect-competition comparison, HHI and CR examples, merger effect and game payoffs all correct, apart from the points under econ8-s2. HHI workings in the 2021, 2023 and 2025 Higher Level schemes (4262, 3172, 3594) match the formula.

## econ8-s1
- OK

## econ8-s2
- S7, table rows for €9 and €7, and the caption rule "Output (produce while next MC ≤ price)": the rule is wrong. At €9 the first unit has MC €10, which is above €9, so the rule as written gives zero output, yet the table gives 4. At €7 the table gives output 3 with a loss of €23 and a shutdown decision, which is inconsistent: a firm that shuts down makes a loss of €20 (its fixed costs). Correct method: choose the output with the highest TR − TC (equivalently MC = price on the rising part of MC). Results: €13 gives Q5, profit €3 (correct); €9 gives Q4, loss €16 (correct figure); €7 gives Q0, shut down, loss €20. Delete the €7 row showing output 3, and change the S7 clause to "at €7 the price is below AVC at every output (lowest AVC €8), so the firm shuts down and its loss is its fixed costs, €20".
- S4 quote: "Firms can survive in the short run even if making a loss" → SEC 2022 HL Q6(b) reads "Firms can survive in the short run even if they are making a loss." Use the exact wording or drop the quotation marks.
- L6 quote: "only the most efficient firms survive" → SEC 2022 HL Q6(c) reads "In the long run only the most efficient firms will survive." Use the exact wording or drop the quotation marks.

## econ8-s3
- OK

## econ8-s4
- L3: "(SEC 2024 HL, 12 labels)" but the list beneath has 11 items (price axis, quantity axis, P, C, Q, MC, AC, AR, MR, E, T). The 2024 HL scheme's label row has 12 entries, including "A", which the package does not list. Copy the scheme's list of 12 before the notes use it.

## econ8-s5
- E2: "Ryanair's proposed takeover of Aer Lingus was prohibited by the Commission (2007 and again 2013)" → 2013 is in the SEC 2022 HL deferred-sitting scheme ("In 2013 the EU blocked the takeover…"). 2007 does not appear in the papers checked. Keep 2013 with that source, and source 2007 or drop it. Low severity.
