## econ18-s1
- BP4: "Secondary income: current transfers ... for example taxes paid to and subsidies received from the EU" → current taxes on income belong to primary income. Secondary income is current transfers: EU budget contributions paid, EU payments received, and foreign aid. Correction: "for example EU budget contributions paid, EU payments received, and foreign aid."

## econ18-s2
- K15 worked example, Country Y: "on its own, 2 software would mean 4 beef, so Y gains 1 beef" → the arithmetic is wrong as written. At Y's own rate, 2 software = 2 beef. Correction: "on its own, the 4 software it sells would have made 4 beef, so with 2 software kept Y would have 2 software and 4 beef; with trade it has 5 beef, a gain of 1 beef." The numbers (5 beef, gain 1) are correct.

## econ18-s3
- OK

## econ18-s4
- "What exams ask", Higher 2023: "should the government be concerned if the euro appreciates against the dollar, 8" → the 2023 HL scheme gives 6 marks for this part (`2023-higher-marking-scheme.txt` line 1397). Correction: 6.
- "What exams ask", Higher 2026: "how a falling dollar affected US visitor numbers in June" → the paper says "in the months leading up to June 2025" (`2026-higher-exam-paper.txt` around lines 3551–3552). Correction: use that wording (low).

## econ18-s5
- EU5: "slow agreement among 27 members" → a member count not in the checked facts, which breaks the package's own rule. Correction: remove "27" and say "among all member states" (or verify the count against a source and state the date).

## Checks run
- Rates: 15% US tariff on most EU goods (EU–US agreement in force August 2025) is in `pipeline/_data/papers-text/economics/2026-higher-exam-paper.txt` line 738 and `2026-higher-marking-scheme.txt` lines 1762–1763. Confirmed. The 12.5% standard rate and the 15% rate for groups with revenue of €750m or more are in `2022-higher-exam-paper.txt` lines 765–766 and `2022-higher-marking-scheme.txt` lines 957–959. Confirmed.
- Python, sample data, all match the package: K16 credits 315, debits 305, balance +10 (by account: goods +60, services −10, primary −30, secondary −10). Share 40 ÷ 120 = 33.33%. Exports 20 → 24 = +20%. Imports 14 → 13 = −7.14%. Goods balance 24 − 13 = +11. Exports 30 → 36 = +20%, balance 36 − 21 = 15.
- K15 (Country X and Y), wheat/cloth practice (P: 1 wheat = 2 cloth; Q: 1 wheat = 4 cloth; P has the comparative advantage in wheat, Q in cloth), and the 1.25 terms of exchange all recomputed. Only the Y wording above is wrong.
- K17 (€50 × 1.10 = $55; $100 ÷ 1.10 = €90.91; €50 × 1.25 = $62.50; $100 ÷ 1.25 = €80; +13.6%; −9.1%), exchange-rate practice (€1 = $1.20 machine $6,000 → $5,000, parts $3,000 → €2,500 → €3,000), and tariff example (€100 × 1.20 = €120; €20 × 1,000 = €20,000; €80 × 1.25 = €100) recomputed. All match.
- Formula forms: K16 credits minus debits matches `2024-higher-marking-scheme.txt` lines 163–175 (€167bn − €121bn = €46bn surplus). Balance of trade exports minus imports matches `2021-higher-marking-scheme.txt` line 104 onward and `2024-ordinary-marking-scheme.txt` line 1404. Percentage change and share forms match the schemes (see econ17 report). No SEC scheme found showing the opportunity-cost arithmetic, the exchange-rate conversion or the tariff-revenue formula; the package's textbook forms are correct, but say so in the notes.
- Citations confirmed: Whitaker quote, "stop sheltering 'behind a protectionist blockade'" (2017 HL paper line 320–321); "since the 1980s" surplus (2026 HL scheme lines 227–229); 1973 and 50th anniversary (2024 HL scheme line 1672); 2016 HL balance-of-payments accounts (lines 1237–1244); WTO Airbus tariffs October 2019 (2020 HL paper lines 469–470); OECD 15%/€750m (2022 HL paper); 2022 deferred BoP with the US (surplus) and Great Britain (deficit) (scheme lines 700–706); dollar depreciation and one dollar buying less euro (2026 HL paper lines 3551–3552); EV tariffs 2024 (2025 HL scheme lines 379–380) and EU warning on Chinese EV dumping (2026 HL scheme line 1750); fair trade products (2021 OL scheme line 511); euro–sterling 0.90 to 0.86 (2023 HL scheme line 1393).
- Not checked: most other year and mark citations in "What exams ask", and the 2017 HL and 2025 HL claims about the sources of comparative advantage and protection reasons beyond those listed above.
