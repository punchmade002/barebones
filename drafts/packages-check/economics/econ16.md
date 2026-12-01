# Package check: econ16 (Economic growth and development)

Calculations recomputed with Python: GNI per head (€300bn ÷ 5m = €60,000; €330bn ÷ 5.5m = €60,000; GNI +10%, population +10%); Gini approximations by the trapezoid method (Country P area 0.35, Gini 0.30; Country Q area 0.288, Gini 0.42); quintile share ratios (P 5, Q 12.5); loss due to inequality (H 5.3%, L 26.9%, the 0.700/0.560 example 20%); HDI change (+0.050, +10%); HDI and IHDI gaps (0.420 and 0.510); life expectancy index (H 0.954, L 0.646); income gap (€57,500, 24 times); ODA share of GNI (0.5%; 0.7% of €60bn = €420m, shortfall €120m; 0.7% of €50bn = €350m, rise €100m); debt repayment rise (+60%). All correct.

Formula check against marking schemes: the Gini scale (0 to 1) matches the 2024 OL chart. No 2015–2026 scheme shows the Gini area formula, the HDI geometric mean, the life expectancy index, the IHDI or the loss-due-to-inequality formula; the packages do not say so (see below).

## econ16-s1
- D2: the Gini formula Gini = A ÷ (A + B) is not shown in any checked scheme → add the note "No SEC scheme shows this form; it is the standard textbook form." (Formula is correct; the missing statement is the problem.)

## econ16-s2
- A5: the UNDP minimum and maximum values (life expectancy 20 to 85; expected schooling 0 to 18; mean schooling 0 to 15; GNI per head $100 to $75,000) are not in any checked source; the archive holds no UNDP technical note → verify against the UNDP technical notes for the report year, or remove the row.
- A5 / C5 / F2: the HDI geometric mean, the life expectancy index and the loss-due-to-inequality formula are not shown in any checked scheme → add "No SEC scheme shows this form; standard UNDP form." These formulas themselves are correct.

## econ16-s3
- B3: "committed to reaching the 0.7% target by 2030 (A Better World)" → the 2030 date is not in any checked paper or source in the archive → verify against the text of A Better World (2019), or write "committed to the 0.7% target" without the date.
- B4: "Ireland's ODA rose between 2020 and 2023" is stated as fact with no source → verify the direction against the Irish Aid or OECD source, or mark it as unchecked.
