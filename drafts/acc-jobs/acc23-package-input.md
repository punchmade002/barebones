# acc23 package input (pre-sliced)

## Subsections (from data.js; use these exactly in the package header line)

- `acc23-s1`: "Management accounting and cost classification", code ACC23.1, syllabusRef "8.10"

Which numbered items (§) go in which subsection:

| Subsection | Title | Items |
|---|---|---|
| `acc23-s1` | Management accounting and cost classification | §1–§7 |

## Outline rules (header of course-outlines/accounting.md)
(instructions for the content model)

- **Status: APPROVED by the user 2026-12-11** (IDs and the four Appendix B answers); **expanded
  2026-12-11** into full items. Accounting has no chapters in the app yet. The chapter and
  subsection IDs below are fixed. **Once approved they are permanent**: past exam questions,
  flashcards, test questions and Crunch points key on them. Notes writers work from the numbered
  items below (Syllabus / Cover / Settings), in the shape of `course-outlines/economics.md`. This
  file says **what** to cover; `course-outlines/NOTES_STANDARD.md` says **how** to write it.
- **The syllabus:** NCCA *Leaving Certificate Accounting Syllabus*, Ordinary and Higher Levels,
  introduced September 1995, first examined 1997. curriculumonline.ie (checked 2026-12-11) lists
  it "for examination to June 2029"; a new specification comes in no earlier than September 2027
  for fifth years. So this syllabus is the course for **June 2027** and every SEC paper from 2010
  to 2026 was set on it. PDF: `pipeline/resources/accounting/spec-syllabus.pdf`; text:
  `pipeline/_data/papers-text/accounting-spec.txt`. **Do not use the new specification**
  (`SC-Accounting-Spec-EN-INT.pdf`) or its "Applied Accounting" additional assessment component.
- **The teacher guidelines:** NCCA *Leaving Certificate Accounting: Draft Guidelines for
  Teachers*, `pipeline/resources/accounting/assessment-guidelines.pdf` (text:
  `pipeline/_data/papers-text/accounting-guidelines.txt`). They set the depth for each syllabus
  section. Rules from them that the notes must keep: **FIFO only** for stock-issue calculations;
  cash flow statements grouped under **FRS 1** headings; published accounts in the vertical
  **Format 1**; balance sheets for internal use in vertical format. Removed from the old syllabus
  and **not on this course**: partnerships, branch accounts, joint ventures, consignments, bills
  of exchange, sinking funds, self-balancing ledgers, share-issue accounts, purchase and sale of a
  business. None of these may appear as content.
- **Level rules.** The syllabus marks Higher Level-only items with "(HL)" (also printed "(H.L.)",
  "(HE)", "(HI..)" in the scanned PDF). **[HL]** is written only where the syllabus marks it. Whole
  HL sections: 8.2 Regulatory framework and 8.5.3 Annual reports of plcs (every item of acc2 and
  acc13 is [HL]). Otherwise the difference is depth: Higher Level has "a deeper treatment" and
  "greater proficiency in skills, applications and analysis" (spec 7.4). Write Ordinary Level
  content first, then the Higher Level depth, and tag [HL] items so the app can hide them.
- **Terminology.** SEC papers and schemes up to 2026 use "Trading, Profit and Loss Account",
  "Balance Sheet", "stock", "debtors", "creditors", "provision for bad debts". Notes use the SEC's
  terms.
- **Assessment.** One written paper per level, 400 marks, 3 hours, 100% of the grade; no
  coursework. Higher and Ordinary have the same layout:

  | Section | Questions | Choice | Marks |
  |---|---|---|---|
  | 1 Financial Accounting | Q1 (120; (A) or (B) from 2021) and Q2–4 (60 each) | Q1 alone, or any two of Q2–4 | 120 |
  | 2 Financial Accounting | Q5–7 (100 each) | two (one in 2021–22) | 200 |
  | 3 Management Accounting | Q8–9 (80 each) | one | 80 |

  Q5 has been Interpretation of Accounts every year 2015–2026 at both levels; Q6 at Ordinary
  Level has been a Cash Flow Statement every year.
- **References.** The syllabus does not number its bullets. This outline numbers them in printed
  order within each list: **[8.3.1 I4]** = section 8.3.1, "The student is introduced to", fourth
  bullet; **[8.3.1 C12]** = "On completion the student should", twelfth bullet. Sub-bullets
  (8.1, 8.2, 8.9, 8.10) belong to the bullet above them, except in 8.10, whose cost classes, CVP
  and budgeting lines are numbered I4–I17 in printed order (I1–I3 are the first three bullets).
  This is an app convention, not the SEC's; keep it stable. Each of the 218 bullets sits in
  exactly one numbered item; where another chapter uses the same material the item says "applies"
  without a bracketed reference.
- **Chapters** are `acc1`–`acc28`, in syllabus order (8.1 → 8.10, with 8.11 folded into acc3).
  Subsection IDs are `acc<n>-s<m>`; each groups numbered items (§) so that it carries at least 8
  note blocks (see "Subsections in the app" at the end).
- **What each numbered item contains:**
  - **Syllabus**: the bullets placed here, close to the syllabus wording. This is the required
    scope; every part must be covered.
  - **Cover**: what the notes must contain, including the assumed knowledge it rests on and, for
    every computational item, the layout a student must produce. K codes refer to the list below.
  - **Settings**: examples the syllabus itself names ("such as"); omitted where it names none.
  - **SimpleStudy** and **Exam** lines sit once under each chapter heading. SimpleStudy is
    structure and naming only (never copy its prose). Exam lines list questions 2015–2026 from a
    title scan of the papers (H = Higher, O = Ordinary; Q1 (A)/(B) shown as Q1A/Q1B).
- **Worked-example rule.** Every K code becomes a worked example with a table in the notes.
  Use original figures. Show classification, calculation, entry/location, balancing check and
  final presentation (SimpleStudy pack guidance).

**Not on the course (never teach):** partnerships, branch accounts, joint ventures, consignments, bills of exchange, sinking funds, self-balancing ledgers, share-issue accounts, purchase and sale of a business.

## K codes this chapter uses (calculation and layout the student must produce)

| Code | Calculation | Layout |
|---|---|---|

## Outline section

### acc23 — Management accounting and cost behaviour [8.10]

**SimpleStudy:** unit 13 "Costing" (costs introduced there); no separate unit for the nature of
management accounting.
**Exam:** theory parts of the Section 3 questions (definitions of cost types, "differences
between marginal and absorption costing", H 2020 Q8; cost behaviour terms in H 2017 Q8); no
standalone question.

**§1 The nature and scope of management accounting**
- **Syllabus:** [8.10 I1] The nature and scope of management accounting.
- **Cover:** management accounting as the term used for product costing and budgetary planning and
  control (guidelines 5.18); the managers' functions of planning and control; the section deals
  with manufacturing organisations, job/batch costing; contract, process and service costing and
  standard costs and variances are not part of the syllabus. Assumed knowledge: acc10, acc14.

**§2 Management accounting and its relationship to financial accounting**
- **Syllabus:** [8.10 I2] The relationship of management accounting to financial accounting.
  [8.10 C1] Be able to define management accounting and outline its relationship to financial
  accounting.
- **Cover:** definition; comparison table: users (internal against external), time (future and
  past), legal requirements, detail, format; actual results from financial accounts form the
  basis of future budgets (guidelines 5.18).

**§3 The role of management accounting in an organisation**
- **Syllabus:** [8.10 I3] The role of management accounting in an organisation.
- **Cover:** planning, control, decision-making, costing products, setting prices, performance
  measurement; links to acc24 to acc28.

**§4 Cost classifications**
- **Syllabus:** [8.10 I4] Manufacturing and non-manufacturing costs. [8.10 I5] Direct and indirect
  costs. [8.10 I6] Product costs and period costs.
- **Cover:** manufacturing costs (direct materials, direct labour, factory overhead) versus
  non-manufacturing costs (selling, administration, finance); direct (traceable to a product)
  versus indirect; product costs (included in the cost of the product and stock) versus period
  costs (charged in the period incurred). Layout: classification table "cost, manufacturing or
  not, direct or indirect, product or period".
- **Settings:** the three pairs named in the syllabus.

**§5 Cost behaviour: fixed and variable costs**
- **Syllabus:** [8.10 I7] Fixed and variable costs. [8.10 C2] Be able to discuss the different
  types of cost behaviour patterns that can arise in an organisation.
- **Cover:** fixed costs constant in total over a range of output, variable costs vary in total
  with output and stay constant per unit; total cost = fixed + variable; graphs of each against
  output; per-unit behaviour of fixed cost. Layout: cost behaviour table and sketch graphs.

**§6 Mixed, step-fixed and step-variable costs [HL]**
- **Syllabus:** [8.10 I8] [HL] Mixed, step-fixed and step-variable costs.
- **Cover:** definitions with examples and graphs; splitting a mixed cost into fixed and variable
  parts using two output levels (high-low calculation).

**§7 Controllable and uncontrollable costs [HL]**
- **Syllabus:** [8.10 I9] [HL] Controllable and uncontrollable costs.
- **Cover:** which level of management can influence a cost; examples; use in performance
  assessment and budgetary control (forward to acc28).

## Chief Examiner's Report paragraphs that mention this chapter's topics

Each paragraph is tagged [CER <year> <level>]. To tell which topic a "Question N" was, see /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/cer-question-topics.md. Matching is by keyword, so some paragraphs are about another chapter: use only those really about this one.

[CER 2018 HL and OL] 4 3.2 Show an understanding of terminology central to the syllabus In general, there was evidence of reasonably good levels of understanding of terminology central to the Accounting syllabus. At Higher level, this was evident in Question 2 (d) (i), where candidates demonstrated a clear understanding of the term depreciation, although some omitted ‘fixed assets’ from the definition. Question 2 (d) (ii) required candidates to distinguish between the straight line method of depreciation and the reducing balance method of depreciation. Good explanations were provided for each method, but the command word ‘distinguish’ required more than a simple definition of each, and significant numbers of candidates did not provide a comparison of the two methods. This was also evident in Question 9 (c) (i), as many candidates simply provided a definition of both contribution and profit when they were required to distinguish between them. In many cases, candidates had successfully calculated both contribution and profit in the previous parts of the question, but were then unable to distinguish between the two terms when asked to do so in this part. In Question 3 (b) (i), a majority of candidates failed to demonstrate a good understanding of the importance of keeping records of amounts taken out of the business as drawings. The importance of double-entry bookkeeping for a business was asked about in Question 3 (b) (ii). This is a fundamental concept of Accounting and yet most candidates were unable to provide good-quality answers. This was despite the fact that they had successfully applied the relevant procedures to the previous part of the question, which required the correct treatment of drawings as well as double-entry bookkeeping. This is a cause for concern regarding learning for understanding. Candidates’ answers to Question 6 (b) showed some evidence of a tendency to reproduce rote-learned information rather than applying their knowledge to the question asked, as a majority of candidates gave a list of the functions of the auditor rather than examining the role in relation to the protection of shareholders, as required in the question. Candidates struggled to provide high-quality responses when asked for the purpose of a suspense account in Question 5 (e). Answers were superficial in nature and lacked the detail required to earn full marks. At Ordinary level, in Question 5 (b), candidates displayed a limited level of understanding of the terms asked in the question, omitting essential elements of the explanations in responses. For debentures, a majority failed to mention that a fixed-rate interest applies to these loans. Tangible fixed assets were confused with intangible fixed assets and explanations were given for ordinary shares rather than ordinary dividend as required. However, a high level of understanding of terminology was evident in Question 8 (g), where candidates provided excellent explanations of fixed costs with relevant examples. A very small number failed to make the link between costs and the level of output.

[CER 2018 HL and OL] 3.3 Apply accounting conventions, principles and concepts to the solution of accounting problems Opportunities for applying accounting conventions, principles and concepts were provided in all of the Financial Accounting questions, as well as some of the Management Accounting

[CER 2018 OL] 6 At Ordinary level, there was evidence that candidates clearly understood how to prepare and present the Final Accounts of a Sole Trader in Question 1. The profit and loss account as well as the balance sheet were completed to a very high standard. However, in Question 7, Final Accounts of a Service Firm, candidates failed to demonstrate an ability to present an income and expenditure account and many omitted to present a balance sheet. The preparation and presentation of a balance sheet was required in Question 9 (b) as part of the Management Accounting question on Cash Budgeting. There was a wide range of standard in answering this part of the question. Candidates who did not perform well simply used the opening balances provided at the start of the question, rather than incorporating the purchase of equipment, completed in the cash budget, into the fixed assets. They also used the opening figure for stock rather than the closing figure which was given to them. This indicates a lack of understanding in how to deal with both fixed assets and current assets in preparing and presenting a balance sheet.

[CER 2011 OL] The examination paper comprises three sections: Section 1 Financial Accounting (120 marks), Section 2 Financial Accounting (200 marks) and Section 3 Management Accounting (80 marks).

[CER 2011 HL] The examination paper comprises three sections: Section 1 Financial Accounting (120 marks), Section 2 Financial Accounting (200 marks) and Section 3 Management Accounting (80 marks).

[CER 2011 HL] This question was the fifth most popular question and was third in the ranking of marks. Candidates used a wide variety of answering approaches but, nonetheless, produced the correct answers in most cases. Parts (d) and (e) caused more difficulty than the other parts. The answering of part (f) ranged from excellent to poor. Answering in relation to both limitations/assumptions and step fixed costs was incomplete and imprecise in many cases. Candidates, in general, performed well in sketching the graph of step fixed costs.

[CER 2011 HL] • incorrect calculation of contribution per unit and use of figure in break-even point • commission, 5% of sales, incorrectly included in fixed costs • failure to include the 5% commission for new sales figure when calculating the new contribution • incorrect variable cost used to calculate new profit at the new selling price of €11 in part (c) • failure to round up units • failure to show labels with answers e.g. omitting the word units • sloped straight line instead of steps sketched in the graph • failure to label both axes in the graph.

[CER 2006 OL] 3 2. ORDINARY LEVEL 2.1 Introduction The examination paper comprises 3 Sections: Financial Accounting (120 marks), Financial Accounting (200 marks) and Management Accounting (80 marks). In Section 1 there are 4 questions, one carrying 120 marks while the other three carry 60 marks each: candidates can attempt either the 120 mark question or two 60 mark ones. In Section 2 there are three 100 mark questions and candidates are required to take any two. In Section 3 there are two 80 mark questions and candidates must answer one of these.

[CER 2006 OL] Question Topic % Uptake Popularity % Earned Ranking Section 1 (120) Financial Accounting 1 (120 marks) Departmental Accounts 68% 3 74% 3 2 (60 marks) Depreciation/Revaluation 18% 9 68% 9 3 (60 marks) Service Firm Accounts 21% 7 73% 5 4 (60 marks) Bank Reconciliation 23% 6 70% 7 • Section 2 Financial Accounting (200) 5 (100 marks) Interpretation of Accounts 84% 1 74% 4 6 (100 marks) Incomplete Records 20% 8 69% 8 7 (100 marks) Cash Flow Statement 81% 2 77% 1 Section 3 (80) Management Accounting 8 (80 marks) Cost Vol. Profit (Marginal) 63% 4 76% 2 9 (80 marks) Cash Budgeting 39% 5 71% 6

[CER 2006 HL] The examination paper comprises 3 Sections: Financial Accounting (120 marks), Financial Accounting (200 marks) and Management Accounting (80 marks). In Section 1 there are 4 questions, one carrying 120 marks while the other three carry 60 marks each: candidates can attempt either the 120 mark question or two 60 mark ones. In Section 2 there are three 100 mark questions and candidates are required to take any two. In Section 3 there are two 80 mark questions and candidates must answer one of these.

[CER 2006 HL] Question Topic % Uptake Popularity % Earned Ranking Section 1 (120) Financial Accounting 1 (120 marks) Sole Trader Final Accounts 60% 3 80% 1 2 (60 marks) Farm Accounts 36% 8 75% 4 3 (60 marks) Cash Flow Statement 37% 7 72% 8 4 (60 marks) Published Accounts 8% 9 68% 9 Section 2 (200) Financial Accounting 5 (100 marks) Interpretation of Accounts 50% 5 73% 6 6 (100 marks) Tabular Statement 82% 1 78% 2 7 (100 marks) Correction of Errors 67% 2 75% 5 Section 3 (80) Management Accounting 8 (80 marks) Marginal and Absorption 48% 6 73% 7 9 (80 marks) Flexible Budgeting 58% 4 76% 3

[CER 2006 HL] 25 • commission 5% incorrectly included in fixed costs • failure to include the 5% commission for new sales figure in calculating new contribution • incorrect variable cost used to calculate new profit at new selling price of €11 • failure to round up units • failure to present two statements in part (b): marginal and absorption costing statements • incorrect closing stock and contribution figures in profit statements.

[CER 2006 HL] When marks were lost it was mostly as a result of: • inability to separate fixed and variable costs accurately • failure to establish the number of units at 95% activity • failure to show contribution in marginal costing statement • failure to calculate production overheads at 95% activity • failure to calculate other overheads at 95% activity.

[CER 2003 HL and OL] The examination paper has 3 sections: Financial Accounting (120 marks), Financial Accounting (200 marks) and Management Accounting (80 marks). In Section 1 there are 4 questions: one carrying 120 marks while the other three carry 60 marks each: candidates can attempt either the 120 mark question or two 60 mark ones. In Section 2 there are three 100 mark questions and candidates are required to take any two. In Section 3 there are two 80 mark questions and candidates must answer one of these.

[CER 2003 OL] Accounting - Chief Examiner’s Report 8 Section 3: Management Accounting (80 marks) More than twice as many students picked the Marginal Costing question compared with those who attempted the Budgeting option.

[CER 2003 OL] When marks were lost, they were lost for the following reasons: • not knowing break-even point formula in part (b). • not showing contribution in marginal costing statements. • wrongly using variable costs instead of contribution in part (d). • little knowledge of how to arrive at margin of safety either in units or in sales revenue. All sorts of irrelevant data were used instead of correct figures.

[CER 2003 HL] The order of popularity in answering and percentage marks and rankings per question were as follows in the sample 20 returns: Question Topic % Uptake Popularity % Earned Ranking Section 1 (120) Financial Accounting 1 (120 marks) Accounts of Sole Trader 54% 4 76% 1 2 (60 marks) Published Accounts 15% 9 63% 9 3 (60 marks) Debtors Control Account 41% 6 75% 3 4 (60 marks) Revaluation of Fixed 34% 7 70% 6 Assets Section 2 (100) Financial Accounting 5 (100 marks) Interpretation of Accounts 51% 5 64% 8 6 (100 marks) Service Company 63% 3 71% 5 Accounts 7 (100 marks) Incomplete Records 85% 1 76% 2 Section 3 (80) Management Accounting 8 (80 marks) FIFO and Product Costing 26% 8 66% 7 9 (80 marks) Flexible Budgeting 70% 2 74% 4

[CER 2003 HL] Section 3: Management Accounting (80 marks) The Flexible Budgeting question attracted almost three times more candidates that the alternative FIFO and Product Costing one.

[CER 2003 HL] • inability to separate fixed and variable costs • failure to establish the number of units at 96% activity • failure to show contribution in Marginal Costing Statement • failure to calculate production overheads at 96% activity • failure to calculate other overheads at 96% activity

[CER 2000 OL] The examination paper has 3 sections, Financial Accounting (120 marks) Financial Accounting again (200 marks) and Management Accounting (80 marks). In Section 1 there are 4 questions, one carrying 120 marks and the other 60 marks each: candidates are asked to attempt either the 120 mark question or two 60 mark ones. In Section 2 there are three 100 mark questions and candidates are required to take any two. In Section 3 there are two 80 mark questions and candidates need attempt either one.

[CER 2000 OL] When marks were lost, they were lost for the following reasons: • not knowing break-even formula in part (b) • not showing contribution in marginal costing statements. • wrongly using variable costs instead of contribution in part (d) • little knowledge of how to arrive at margin of safety either in units or in sales revenue. All sorts of irrelevant data were used
