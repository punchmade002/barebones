## acc3-s1
- OK

## acc3-s2
- K1 (line 10, "K1 Capital expenditure is spending on buying, improving or setting up a fixed asset"): K1 is this chapter's code for extracting a trial balance (job input line 90, "| K1 | Extract a trial balance |"), and acc3-s1 uses it that way (acc3-s1 line 49, "T3 Method (K1)"). The same id is used for a different skill here → give the capital/revenue items an id that does not use the K-code K1 (keep K1 = trial balance).
- K6x (line 15, "K6x Recording rule: a capital item is debited to the asset account"): the id sits on the K6 code, which this chapter uses for the VAT, PAYE and PRSI ledger accounts (job input line 91, "| K6 | VAT, PAYE and PRSI ledger accounts |"; this package uses K6 for those at lines 30, 41 and 42). E4 (line 21) also refers to "K6x examples in section 2", but the section 2 examples are labelled E1, E2 and E4 → give the recording rule a non-K id and point E4 at the examples actually in section 2.
- Line 138, "Incorrect figures for VAT and for VAT on a new warehouse (CER 2003 HL, 2006 HL)": the 2006 HL report says only "incorrect figure for VAT" (job input line 187); the new-warehouse VAT is cited only for 2003 HL ("incorrect treatment of VAT on new warehouse", job input line 189) → cite 2003 HL for the warehouse and 2006 HL for VAT alone.

## Checks on the writer's unsure point (VAT balances and VAT on fixed assets)
- Owed to Revenue goes in the Balance Sheet as a current liability (creditors within one year). Confirmed by 2024 HL scheme, "VAT 10,100" under "Less Current Liabilities" (2024-higher-scheme.txt line 258), and "VAT (+920) 8,620" under "Creditors: amounts falling due within 1 year" (line 972). acc3-s2 V7 and W7 agree.
- Refundable from Revenue goes in as a current asset. Confirmed by 2015 HL scheme, "17. VAT 5,000 – 13,000 → 8,000 Current Asset" (2015-higher-scheme.txt line 186), and 2024 HL scheme, "VAT N18 11,600" under "Current Assets" (line 110). acc3-s2 V7 agrees.
- VAT on a fixed asset is input VAT: the asset is kept at cost ex VAT and the VAT is debited to the VAT account. Confirmed by 2018 HL scheme correction "Purchases a/c 3,000; VAT a/c 405; … Equipment a/c 3,405" (2018-higher-scheme.txt lines 745–749), and by the 2020 HL scheme VAT line "3,100 – 3,700 – 12,150" where 12,150 is 13.5% of the 90,000 warehouse (2020-higher-scheme.txt line 146). acc3-s2 V8 agrees.
- No K-code clash with must-cover ids apart from the K1 and K6x items above.

## Summary of what was checked
- acc3-s1: 47 must-cover items, 16 trap lines, section 4 exam claims (2012, 2022, 2026 HL trial balance; 2010, 2014, 2016, 2018, 2019, 2021, 2023 and 2025 papers and reports), 26 worked figures recomputed with python3 (all agree).
- acc3-s2: 28 must-cover items, 15 trap lines, section 4 exam claims, 26 worked figures recomputed with python3 (all agree), VAT placement and fixed-asset VAT checked against the schemes above.
- [HL] marks: none in either package, which matches the job input ("no [HL] item").
- Real business names: none found; all business names are sample names.
