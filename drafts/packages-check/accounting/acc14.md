## acc14-s1
- §4 (What exams ask), line 298 (low severity, rule breach rather than a wrong fact): "Higher Level: 75 marks for the first two together and 45 for the balance sheet in 2016, 2018 and 2024; Ordinary Level: 40 + 40 + 40 in 2020" → the brief's step 5 says no figures from a paper here (CHECK_BRIEF.md line 17); state the Q1 structure as topics only, without the mark figures. The figures themselves match the 2016 HL scheme (75 and 45) and the 2017 OL scheme (40, 40, 40), so only the rule is breached.

Checked, no other problems:
- Verified against the two schemes and the CER paragraphs:
  - Layout 2016 Higher Level Q1 (Ryan Ltd, pipeline/_data/rebuild/accounting/jobs/2016-higher-q1-scheme.txt): direct costs (factory wages, hire of special equipment, royalties) above prime cost; factory overheads including loss on sale of machine; factory cost; add opening WIP; less closing WIP; less scrap; cost of manufacture; trading account uses cost of manufacture. Matches M1 to M3, C3, C5 and the 2016 fact rows. The scheme's workings also show a sale or return adjustment (F4(a)) and an own-built extension (F4(c)), both treated as the package says.
  - Layout 2017 Ordinary Level Q1 (Kelly Ltd, year 2016, pipeline/_data/rebuild/accounting/jobs/2017-ordinary-q1-scheme.txt): prime cost, factory overheads including depreciation of equipment and building, factory cost, WIP adjustment, scrap deducted after WIP, cost of manufacture; the scheme arithmetic adds up. Matches M1, M6 and the 2017 OL fact row.
  - Neither scheme has a factory (manufacturing) profit or a market-value transfer. The package says none was asked in 2015 to 2026, so the T section is not contradicted by these files.
  - The CER trap attributions (2011 HL and 2018 HL paragraphs) match the quoted CER wording.
  - No [HL] tags in the package; the outline section (job input file) has none for 8.6.1 either. Consistent.
- Recomputed with python3 (no error found):
  - Table 1 (Corrib Joinery Ltd): every total, the cost of production (391,000), trading account (gross profit 134,000, net profit 72,000) and stock total (87,000).
  - Table 2 (market value transfer): manufacturing profit 20,000, unrealised profit 3,000, stock at cost 15,000, profit before expenses 65,000, and the cost-basis check (85,000 / 65,000).
  - Table 3 (unit cost): per-unit figures, variable cost per unit 7.80, 25,000-unit cost 219,000 and unit cost 8.76, make-or-buy 6,500 and 17,500 (with the fixed-cost assumption stated).
  - Practice questions 1 to 5: all workings W1 to W4 and the model answers (cost of production 256,500; unit cost 9.00; manufacturing profit 24,000; unrealised profit 3,000; 10,000- and 12,500-unit unit costs 9.00 and 8.60; buy-or-make 87,500 avoidable against 100,000); the classifications in question 5 agree with C1 to C8.
- Checked on accounting principle only (no source in the files given): the Dr/Cr, expense-versus-gain and asset/liability points in the Must-cover items (T1 to T7, U1 to U6, D1 to D4, C1 to C10, M1 to M6, F1 to F5) and the Traps in section 3. No error found.
- Not verified (no source given): "Corrib Joinery Ltd" is stated as a made-up firm; I did not search for real firms with that name. Patents written off as factory overheads (C5), the 80/20 and 75/25 split years (C7 fact row), and the 2018, 2020 and 2024 scheme claims are not in the files given to me.
