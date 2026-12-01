# Leaving Cert Economics (Higher Level) — course outline for the content build

## Read this first (instructions for the content model)

- **Status: PROPOSED.** Economics has no chapters in the app yet. The chapter IDs and subsection
  IDs below are a proposal for the user to approve. **Once approved they are permanent**: past
  exam questions, flashcards and test questions will be tagged to them. Do not create chapter
  shells, notes or packages until the user has approved this list.
- **How to write the notes:** follow `course-outlines/NOTES_STANDARD.md` (rules, output format,
  worked example). This outline says **what** to cover; that file says **how** to write it. An
  information package (`course-outlines/packages/economics/<loId>.md`, see `packages/README.md`)
  must be written for each subsection before its notes. None exist yet.
- **The specification:** the NCCA *Leaving Certificate Economics Curriculum Specification*,
  Ordinary and Higher Level (document © 2018 Government of Ireland; PDF produced January 2019;
  the repo manifest records it as effective from September 2019, **first examined in 2021**).
  curriculumonline.ie lists this single document for Economics, with no older or newer version
  beside it, so it is the course examined in **June 2027**. The official PDF is
  `pipeline/resources/economics/spec-syllabus.pdf` (same file as
  `relevant-resources/syllabi/economics.pdf`).
- **The Research Study guidelines:** NCCA, *Leaving Certificate Economics: Guidelines to support
  the Research Study*, `relevant-resources/syllabi/economics-research-study-guidelines.pdf`. The
  document itself is dated **September 2021**. It gives the process and report format; the SEC's
  annual brief gives the topics and the submission rules. See "The Research Study" below.
- **Do not use the previous Leaving Certificate Economics syllabus.** It is a different course.
  **Every SEC paper before 2021 was set on it.** Use an old paper only as legacy practice, and only
  where its topic is also in this specification. Papers from 2021 onward are on this
  specification. The paper archive is not downloaded yet, so this outline has no "Exam" lines;
  add them when the 2021–2026 papers and marking schemes are processed.
- **References.** The specification numbers its topics (1.1 to 5.3) but **not** its learning
  outcomes, which are unnumbered bullets under "Students should be able to". This outline numbers
  them in printed order: **[2.2.3]** = topic 2.2 ("The consumer (demand)"), third bullet. This is
  an app convention, not the SEC's; keep it stable once approved. The contents list on spec p. 16
  misprints 4.2 as "412"; it is 4.2 Fiscal policy and the budget framework.
- **Chapters** are `econ1`–`econ18`, **one per specification topic, in the specification's
  order**, which is also the teaching order (Strand 1 first, because it is the unifying strand):

  | Strand | Topics | Chapters |
  |---|---|---|
  | 1 What is economics about? (unifying) | 1.1–1.3 | econ1–econ3 |
  | 2 How are economic decisions made? | 2.1–2.4 | econ4–econ7 |
  | 3 What can markets do? | 3.1–3.3 | econ8–econ10 |
  | 4 What is the relationship between policy and economic performance? | 4.1–4.5 | econ11–econ15 |
  | 5 How is the economy influenced by international economics? | 5.1–5.3 | econ16–econ18 |

- **Subsection ids** are `econ<n>-s<m>`. Each groups one or more numbered items (§) of its chapter
  so that it carries at least 8 note blocks; the grouping is in "Subsections in the app" at the
  end. "§" references are to the numbered items.
- **What each numbered item contains:**
  - **Syllabus**: the learning outcome(s), close to the specification's wording. This is the
    required scope; every part must be covered. The action verb sets the depth (see "Command
    words").
  - **Cover**: what the notes should contain, including assumed knowledge (NOTES_STANDARD rule 9)
    the outcome rests on. Diagram codes (D1…, I1…) and calculation codes (K1…) refer to the lists
    below. Facts marked *(verify)* change over time: the package must check them against a current
    primary source before notes use them.
  - **Settings**: examples, contexts or named items the specification itself gives. Where it says
    "such as", the named items are the minimum. Omitted where the specification names none.
  - **SimpleStudy**: given once per chapter, under the heading. SimpleStudy's recorded taxonomy
    (2026-08-07, `pipeline/resources/economics/guide-simplestudy.md`) goes only to topic level, and
    its 18 content topics are exactly the specification's 18 topics, so one topic name covers every
    item in the chapter. Structure and naming only; never copy its prose.
- **Higher vs Ordinary level: the specification marks no learning outcome as Higher Level only.**
  Checked with PyMuPDF on 2026-11-26: all 87 outcome bullets are set in the same font (Aleo-Light,
  9 pt, black), with no bold, no italic, no colour difference and no level note; bold appears only
  in headings and topic labels. Both levels study every outcome. Differentiation is by depth
  (Table 1: Higher Level shows "depth of knowledge", theoretical concepts, "significant depth in
  some areas", evaluation of unfamiliar problems) and by assessment: at Higher Level each outcome
  is "assessed at the highest skill level as demonstrated in the action verb". **Mark nothing
  [HL].** Write everything at Higher Level depth.
- **Choices the specification sets** (write content for every option so students can choose):
  - "a less-developed nation" compared with Ireland using the IHDI [5.1.3]: give at least two
    worked comparisons;
  - "a priority area" of the Irish government's overseas development programme [5.1.4]: cover
    every priority area of the current policy *(verify)*;
  - real-world events "such as" the Great Depression, the Irish economic crises of the 1950s and the
    Great Recession [1.1.4]: all three are required; others are optional;
  - "a concentration index such as the Herfindahl-Hirschman index" [3.1.7]: HHI is required; the
    concentration ratio is a useful second;
  - the Research Study topic: one from the SEC's annual brief.
- **Strand 1 runs through everything.** The specification says Strand 1 outcomes "will not be fully
  achieved through initial study" but through the later strands (Figure 6). econ1–econ3 teach the
  concepts once; every later chapter should *apply* them where they fit: opportunity cost,
  incentives, positive vs normative statements, cost-benefit thinking, sustainability, and how
  perspectives differ.
- **Cross-cutting elements** (spec pp. 7, 11–15):
  - **Key skills**: information processing; being personally effective; communicating; critical and
    creative thinking; working with others. They are "embedded within the learning outcomes" and
    assessed through them; they are not separate content.
  - **Economic thinking**: models and assumptions (ceteris paribus), evidence, evaluation, and
    informed viewpoints. The SimpleStudy guidance's answer shape fits the spec: concept, mechanism,
    diagram or data, applied context, evaluation.
  - **The ethical, historical, social and environmental dimensions** of economics (objective 2):
    each chapter's notes should name the distributional, ethical and sustainability angle where one
    exists.
  - **Agricultural economics**: this specification replaced the separate Agricultural Economics
    subject. It says examples "can be drawn from the agricultural sector": economic principles
    applied to an individual farm in microeconomics, and agriculture's role in growth, trade, policy
    and sustainable development in macroeconomics. Use an agricultural example where one fits
    naturally (e.g. a farm's costs, CAP payments, beef and dairy exports, agricultural emissions).
  - **Data**: six outcomes require students to "investigate" or "interpret" Irish data patterns
    [1.1.5, 2.2.4, 4.1.6, 4.3.1, 5.2.3, 5.3.1]. The written exam rewards correct "manipulation of
    data". Those subsections need a small, dated, sourced data table or chart and a method for
    reading it.
  - **Diagrams and calculations**: listed below with their chapters, because diagrams will be drawn
    as SVG later and calculations need worked examples.
- **Command words.** The specification's Appendix is a glossary of action verbs (analyse, apply,
  appreciate, assess, calculate, compare, construct, debate, demonstrate, describe, determine,
  differentiate, discuss, distinguish, evaluate (data / ethical judgement), examine, explain,
  identify, interpret, investigate, justify, …). Teach to the verb in each outcome. Note two of its
  definitions: "Construct" means develop information "in a diagrammatic or logical form"; "Discuss"
  means "a considered, balanced review" with a supported conclusion. (The glossary gives
  "Determine" the same definition as "Differentiate".)
- **Current data rule.** Notes will need Irish and EU figures (growth, inflation, unemployment,
  debt, budget balance, interest rates, trade, FDI, ODA, IHDI). **Every figure must come from a
  checked primary source and carry its date and source in the note**: CSO, Central Bank of Ireland,
  ECB, Department of Finance (and the Department responsible for public expenditure), Eurostat;
  where these don't publish the figure, the issuing body itself (Revenue, NTMA, IDA Ireland, Irish
  Aid / Department of Foreign Affairs, UNDP, IMF, OECD, WTO). **Never write a figure from memory.**
  Mark it *(verify)* in the package until checked. Prefer a trend over a single year, and say
  which measure (GDP, GNI*, HICP vs CPI, ILO unemployment vs Live Register).
- **Assessment (spec pp. 27–30; Research Study guidelines pp. 2, 9–14):**
  - Two components, the same weightings at both levels:

    | Mode | | Ordinary Level | Higher Level |
    |---|---|---|---|
    | Written examination | | 80% | 80% |
    | | Section A: choice of short answer questions | 20% | 20% |
    | | Section B: choice of extended response questions | 60% | 60% |
    | Research study | Report | 20% | 20% |
    | Total | | 100% | 100% |

  - **Written examination: 80%**, Higher and Ordinary papers, **two and a half hours, two
    sections**. Section A (short answer) assesses knowledge and understanding across the five
    strands. Section B (extended response) assesses knowledge and understanding plus critical
    thinking, analysis, evaluation and application; it "allows the student to analyse and interpret
    information and data" and "makes connections between different strands". Levels differ by
    language register, stimulus material and the amount of structured support. The specification
    gives percentages only; it gives no marks, question counts or choice rules. Take those from the
    SEC papers 2021 onward once processed.
  - **Research study: 20%**, assessed on the **report**, not on the research itself. Common brief
    for both levels; a differentiated marking scheme, chosen by the level of the candidate's written
    paper. See "The Research Study" section.
  - Grades H1–H8 and O1–O8, in 10% bands from 30% to 100%; below 30% is H8/O8.

### Required diagrams

Diagrams the specification explicitly requires (its verb is "construct a graphical
representation", "graphically represent", "illustrate", or "demonstrate" a change on a graph). Each
will be drawn once as SVG and reused:

| Code | Diagram | Outcome(s) | Chapter |
|---|---|---|---|
| D1 | Demand and supply: market equilibrium, with surplus and shortage | 2.1.1 | econ4 |
| D2 | Shifts in demand and in supply (four cases) and their effect on price and quantity | 2.1.2, 3.1.3 | econ4 |
| D3 | Total revenue and total cost curves | 2.3.2 | econ6 |
| D4 | Average and marginal revenue: horizontal AR = MR (perfect competition) and downward-sloping AR with MR below it | 2.3.2 | econ6 |
| D5 | Average and marginal cost curves (U-shaped AC; MC cutting AC at its minimum) | 2.3.2 | econ6 |
| D6 | Profit maximisation where MC = MR, MC cutting MR from below | 2.3.4 | econ6 |
| D7 | Perfect competition: firm and industry, short run (supernormal profit and loss) and long run (normal profit), and adjustment after a change in demand | 3.1.3, 3.1.4, 3.1.5 | econ8 |
| D8 | Monopoly: short-run and long-run equilibrium, supernormal profit | 3.1.4, 3.1.5 | econ8 |
| D9 | Monopolistic competition: short run (supernormal profit) and long run (normal profit, tangency, excess capacity) | 3.1.4 | econ8 |
| D10 | Demand curve for labour (the MRP curve) | 3.2.4, 3.2.5 | econ9 |
| D11 | Supply curve of labour (market upward-sloping; individual backward-bending) | 3.2.7 | econ9 |
| D12 | Labour market equilibrium, and the effect of a minimum wage above equilibrium and of a tax on labour | 3.2.8 | econ9 |
| D13 | The circular flow of income, with leakages and injections | 4.1.1 | econ11 |

Diagrams the outcomes imply (the analysis is normally shown on a diagram, but the specification
doesn't ask for one). Draw them as supporting SVGs; don't teach them as required constructions:

| Code | Diagram | Outcome(s) | Chapter |
|---|---|---|---|
| I1 | Production possibility frontier (scarcity, choice, opportunity cost) | 1.2.1, 1.2.3 | econ2 |
| I2 | Elastic, inelastic and unit-elastic demand; PED and total revenue | 2.2.3 | econ5 |
| I3 | Short-run and long-run average cost (LRAC as envelope; economies and diseconomies of scale) | 2.3.3, 2.3.5 | econ6 |
| I4 | Indirect tax and subsidy on a market (incidence); maximum and minimum prices | 2.4.2 | econ7 |
| I5 | Negative and positive externalities (private vs social cost or benefit) | 3.3.1, 3.3.2 | econ10 |
| I6 | The business cycle and its phases | 4.1.6 | econ11 |
| I7 | Demand for and supply of loanable funds / money market and the interest rate | 4.5.1, 4.5.3 | econ15 |
| I8 | Demand for and supply of the euro: exchange rate determination | 5.3.6 | econ18 |
| I9 | Lorenz curve (income equality, Gini coefficient) | 1.3.2, 5.1.1, 4.2.6 | econ3 (reuse in econ16) |

Not required, and not to be taught as core: the kinked demand curve for oligopoly (3.1.4 lists
graphs for perfect competition, monopoly and monopolistic competition only); indifference curves;
consumer and producer surplus.

### Required calculations and formulae

| Code | Calculation | Outcome(s) | Chapter |
|---|---|---|---|
| K1 | Opportunity cost; net benefit in a cost-benefit appraisal | 1.2.3, 1.2.7 | econ2 |
| K2 | Data handling: percentage change, percentage-point change, index numbers, per capita, nominal vs real | 1.1.5 | econ1 (used throughout) |
| K3 | Price elasticity of demand "using a formula", interpretation, and PED with total revenue | 2.2.3 | econ5 |
| K4 | Income elasticity of demand, interpretation (normal / inferior, necessity / luxury) | 2.2.3 | econ5 |
| K5 | TR, AR, MR; TFC, TVC, TC, AC (AFC, AVC), MC; profit; output where MC = MR from a table | 2.3.2, 2.3.4 | econ6 |
| K6 | Herfindahl-Hirschman index (sum of squared market shares); concentration ratio | 3.1.7 | econ8 |
| K7 | MPP and MRP (MRP = MPP × MR; × price in perfect competition) | 3.2.5 | econ9 |
| K8 | National income measures: GDP → GNP (net factor income from abroad) → GNI (EU subsidies and taxes) → GNDI (net current transfers); GNI* | 4.1.2 | econ11 |
| K9 | The multiplier: closed economy 1/(1 − MPC) = 1/MPS; open economy 1/(MPS + MPM), and with government 1/(MPS + MPT + MPM); change in national income = multiplier × change in injection | 4.1.5 | econ11 |
| K10 | Budget balance (current, capital, overall); debt and deficit as % of GDP / GNI* | 4.2.1, 4.2.2, 4.1.6 | econ12 |
| K11 | Labour-force measures: unemployment rate, participation rate | 4.3.1 | econ13 |
| K12 | Consumer Price Index: weighted index with base year = 100; inflation rate; real vs nominal values | 4.4.1 | econ14 |
| K13 | Credit creation: credit multiplier = 1 / reserve ratio; maximum new lending | 4.5.2 | econ15 |
| K14 | Real interest rate = nominal rate − inflation | 4.5.3 | econ15 |
| K15 | Comparative advantage: opportunity cost ratios and gains from trade | 5.3.4 | econ18 |
| K16 | Balance of payments: current account balance from its components | 5.3.2 | econ18 |
| K17 | Exchange-rate conversion; effect of a change on import and export prices | 5.3.6 | econ18 |

Check against the 2021–2026 marking schemes before writing notes: which PED formula the SEC uses
(simple percentage-change or the arc/midpoint formula), and which multiplier forms appear.

---

## Strand 1 — What is economics about? (unifying strand)

### econ1 — Economics as a Way of Thinking [1.1.1–1.1.5]

SimpleStudy: Economic Concepts — Economics as a Way of Thinking.

1. **Models, concepts and data in economics** [1.1.1]
   - **Syllabus:** appreciate the role of models, concepts and data for exploring economic
     behaviour, interactions, policy and outcomes.
   - **Cover:** what economics is (the spec's own definition: the study of the processes and
     decisions that influence the production and consumption of goods and services by individuals,
     firms, governments and other institutions); economics as a social science; what a model is
     (simplification, assumptions, ceteris paribus) and why economists use them; concepts as the
     building blocks; the role of data in testing models; limits of models (unrealistic assumptions,
     changing behaviour).
2. **Positive and normative statements** [1.1.2]
   - **Syllabus:** differentiate between positive and normative economic statements; identify
     instances of their use in local, national or international media/economic commentary.
   - **Cover:** definitions and tests (testable vs value judgement); signal words ("should",
     "fair"); mixed statements; current Irish media examples of each *(verify)*.
3. **Why solutions differ and perspectives change** [1.1.3]
   - **Syllabus:** discuss and evaluate why solutions to economic problems may differ and how
     economic perspectives on solving economic challenges can change over time.
   - **Cover:** sources of disagreement (values and priorities, different models and assumptions,
     incomplete data, time horizon, who gains and loses); broad perspectives as examples of change
     over time: free-market (classical) thinking, Keynesian demand management, monetarism and
     supply-side thinking, behavioural economics, growing weight on sustainability and wellbeing.
     Teach the ideas; the specification sets no list of economists.
4. **Real-world events that shaped economics and policy** [1.1.4]
   - **Syllabus:** discuss how real world events such as the Great Depression, the Irish economic
     crises of the 1950s and the Great Recession (from 2007) have shaped our understanding of
     economics and the response of policy makers.
   - **Settings:** the Great Depression; the Irish economic crises of the 1950s; the Great Recession
     (from 2007).
   - **Cover:** for each event: what happened, causes, the policy response, and what it changed in
     economic thinking. Great Depression: collapse in demand, protectionism, the case for government
     spending (Keynes). Ireland in the 1950s: stagnation, emigration, balance-of-payments problems,
     the shift from protectionism to free trade and FDI (*Economic Development*, 1958, and the First
     Programme for Economic Expansion *(verify)*). Great Recession: property and credit bubble,
     banking collapse, bank guarantee, EU/IMF programme, austerity, and later lessons
     (macroprudential rules, fiscal council) *(verify dates and figures)*.
5. **Collecting, presenting and interpreting data** [1.1.5]
   - **Syllabus:** collect, organise, present, analyse and interpret data, with and without the use
     of technology, to come to an informed view and evaluate current economic issues/policies.
   - **Cover:** primary vs secondary data; qualitative vs quantitative; time-series vs
     cross-section; the main Irish and EU sources (CSO, Central Bank, Department of Finance, ECB,
     Eurostat); tables, line, bar and pie charts and when to use each; K2 (percentage change,
     percentage points, index numbers, per capita, nominal vs real); spotting trends and outliers;
     reliability and bias; misleading charts; reaching and justifying a view. Links to the Research
     Study.

### econ2 — The Economic Concepts of Scarcity and Choice [1.2.1–1.2.7]

SimpleStudy: Economic Concepts — Scarcity and Choice.

1. **Scarcity and choice** [1.2.1]
   - **Syllabus:** explain how scarcity of economic resources relative to wants results in choices
     being made between competing uses of resources; predict possible consequences of these choices.
   - **Cover:** unlimited wants, limited resources; the basic economic questions (what, how, for
     whom to produce) as assumed knowledge; I1 (PPF: points inside, on, outside; shifts); predicting
     consequences of choices.
2. **How economic agents interact** [1.2.2]
   - **Syllabus:** explain how individuals, firms, businesses, non-governmental organisations
     (NGOs) and the government interact to produce, consume and distribute economic resources.
   - **Settings:** individuals, firms, businesses, NGOs, the government.
   - **Cover:** each agent's role as producer, consumer and distributor; flows between them (goods,
     factors, incomes, taxes, transfers); NGOs and the voluntary sector; introduces the circular flow
     (taught fully in econ11 §1). Economic systems are in econ7 §1.
3. **Opportunity cost** [1.2.3]
   - **Syllabus:** evaluate the opportunity costs involved in economic decisions made by
     individuals, firms and the government at local and national levels.
   - **Cover:** definition (the next best alternative forgone); K1; examples at each level
     (a student's time, a firm's investment, a council's land use, government capital spending
     choices *(verify)*); evaluating a decision by its opportunity cost.
4. **Incentives** [1.2.4]
   - **Syllabus:** discuss the role of incentives and the motivating influences for individuals,
     firms, the business sector and the government in economic decisions; describe conflicting
     incentives with reference to local, national or international examples.
   - **Cover:** positive and negative incentives (financial, social, moral); what motivates each
     agent (utility, profit, re-election and public welfare); conflicting incentives with examples
     (a firm's profit vs pollution; a farmer's output vs emissions; tax competition between
     countries) *(verify current examples)*; unintended consequences.
5. **Micro and macro; individual markets and aggregates** [1.2.5]
   - **Syllabus:** differentiate between individual markets and aggregate supply and demand;
     explain the difference in focus between micro and macro economics.
   - **Cover:** microeconomics (individual consumers, firms, markets; Strands 2–3) vs macroeconomics
     (the whole economy; Strands 4–5); an individual market vs aggregate demand and aggregate supply;
     the main macro aims (growth, employment, price stability, sustainable public finances,
     distribution) as a map of Strands 4–5.
6. **Specialisation** [1.2.6]
   - **Syllabus:** explain the principle of specialisation and outline how it may apply to
     individuals and firms seeking to increase efficiency.
   - **Cover:** specialisation and the division of labour; why it raises efficiency (skill,
     time saved, use of machinery); advantages and disadvantages for workers and firms; need for
     exchange; regional and national specialisation as a bridge to comparative advantage (econ18
     §4).
7. **The cost-benefit approach** [1.2.7]
   - **Syllabus:** analyse how a cost-benefit approach supports effective decision-making; apply a
     cost-benefit approach to assess who enjoys the benefits and who bears the costs.
   - **Cover:** the steps (identify, value, compare, decide); private vs social costs and benefits;
     money and non-money items; distribution (who gains, who pays); limits (valuing intangibles,
     discounting the future, uncertainty); one worked Irish example (e.g. a road, greenway or data
     centre) with K1.

### econ3 — Economic, Social and Environmental Sustainability [1.3.1–1.3.3]

SimpleStudy: Sustainability — Economic, Social, and Environmental Sustainability.

1. **The three dimensions of sustainability** [1.3.1]
   - **Syllabus:** outline the concepts of economic, social and environmental sustainability and
     explain their interconnections.
   - **Settings:** the strand's own definition: sustainable development is about "people having
     satisfying lives and a healthy environment now and in the future"; growth should be achieved
     "without harming society or the environment".
   - **Cover:** each dimension; trade-offs and synergies between them; intergenerational fairness;
     the UN Sustainable Development Goals as context.
2. **Indicators and their relationships** [1.3.2]
   - **Syllabus:** identify indicators of economic growth, social cohesion, inequality, and
     environmental sustainability; examine relationships between the indicators.
   - **Cover:** growth (real GDP/GNI* growth, per capita); social cohesion (employment, poverty
     rates, life satisfaction); inequality (Gini coefficient with I9, income share ratios,
     at-risk-of-poverty rate); environmental (greenhouse gas emissions, renewable share, air and
     water quality); Ireland's wellbeing framework *(verify)*; how indicators move together or
     against each other (growth vs emissions; decoupling); current Irish values *(verify)*.
3. **Implications of sustainable development** [1.3.3]
   - **Syllabus:** consider potential implications of sustainable development for individual
     behaviour, choice, habits and values; business decisions; government policy.
   - **Cover:** individuals (consumption, transport, energy, values); business (costs, green
     investment, reporting, opportunities, the circular economy); government (carbon tax, climate
     targets, grants, regulation, just transition) *(verify current policy)*; agricultural
     examples (emissions, diversification).

---

## Strand 2 — How are economic decisions made?

### econ4 — The Market Economy [2.1.1–2.1.3]

SimpleStudy: The Market Economy — The Market Economy.

1. **Demand, supply and the price mechanism** [2.1.1]
   - **Syllabus:** construct a graphical representation of demand and supply in a market economy and
     critically analyse the role of the price mechanism in a market economy.
   - **Cover:** what a market is; demand and the law of demand; supply and the law of supply;
     equilibrium price and quantity; surplus and shortage and how price clears them (D1); functions
     of the price mechanism (signalling, rationing, incentive, allocation); critique (inequality,
     externalities, public and merit goods, information problems, instability), linking to econ7
     and econ10.
2. **Changes in demand and supply** [2.1.2]
   - **Syllabus:** demonstrate how a change in the main determinants of demand and supply can affect
     changes in the price and quantity of goods and services.
   - **Cover:** determinants of demand (price of the good, income, prices of substitutes and
     complements, tastes, expectations, population, credit); determinants of supply (costs, prices
     of other goods, technology, number of firms, weather, taxes and subsidies, expectations);
     movement along vs shift of a curve; the four shift cases and simultaneous shifts (D2); Irish
     examples (housing, energy, food) *(verify)*.
3. **Technology and the market economy** [2.1.3]
   - **Syllabus:** examine how advances in technology can impact the market economy.
   - **Cover:** technology shifting supply (lower costs, automation, AI); new markets and products;
     e-commerce and price transparency; platform markets and network effects; impact on jobs and
     skills; winners and losers; regulation of digital markets *(verify)*.

### econ5 — The Consumer (Demand) [2.2.1–2.2.4]

SimpleStudy: The Market Economy — The Consumer (Demand).

1. **The economic role of consumers and incentives** [2.2.1]
   - **Syllabus:** evaluate the economic role of consumers in an economy, explaining how positive
     and negative incentives influence consumer activity.
   - **Cover:** consumption as the largest part of demand; consumer sovereignty and its limits;
     positive incentives (subsidies, grants, discounts, e.g. home-energy grants) and negative ones
     (taxes, levies, e.g. the plastic bag levy, sugar tax, carbon tax) *(verify)*; evaluation.
2. **Are consumers rational?** [2.2.2]
   - **Syllabus:** critique the assumption that consumers taking part in economic activity behave
     rationally.
   - **Cover:** the rational-consumer assumption (maximising utility with full information;
     diminishing marginal utility as assumed knowledge); behavioural evidence against it (bounded
     rationality, heuristics, framing, anchoring, present bias, herd behaviour, habit, loss
     aversion); nudges and choice architecture (e.g. auto-enrolment pensions) *(verify)*; balanced
     verdict.
3. **Price and income elasticity of demand** [2.2.3]
   - **Syllabus:** using data, calculate Price Elasticity of Demand (PED) and Income Elasticity of
     Demand (YED) using a formula, and evaluate how PED and YED can be used by individuals, firms and
     the government to help predict the impact of pricing on revenue/sales.
   - **Cover:** PED: K3, interpretation (elastic, inelastic, unit elastic, perfectly elastic and
     inelastic), I2; determinants (substitutes, necessity, share of income, habit, time, definition
     of the market); PED and total revenue. YED: K4, normal vs inferior, necessity vs luxury;
     uses: firms' pricing and product planning, government tax choices and revenue forecasts,
     individuals' budgeting and bargaining; limits (data, ceteris paribus).
4. **Irish consumer spending patterns** [2.2.4]
   - **Syllabus:** investigate and interpret data patterns in Irish consumers' current expenditure.
   - **Cover:** CSO sources (Household Budget Survey, retail sales index, personal consumption in the
     national accounts) *(verify)*; a dated table of expenditure shares and recent trends (housing,
     energy, food, online spending) *(verify)*; method for reading the data; links to YED and the CPI
     basket (econ14 §1).

### econ6 — The Firm (Supply) [2.3.1–2.3.6]

SimpleStudy: The Market Economy — The Firm (Supply).

1. **The economic role of firms and incentives** [2.3.1]
   - **Syllabus:** evaluate the economic role of firms in an economy, explaining how positive and
     negative incentives influence economic activity.
   - **Cover:** firms combine factors to produce, employ, invest, innovate, pay tax, export; profit
     as reward and signal; positive incentives (grants, tax reliefs, the corporation tax regime) and
     negative ones (taxes, fines, regulation) *(verify current rates)*; evaluation.
2. **Costs and revenue** [2.3.2]
   - **Syllabus:** graphically represent, calculate and describe the relationship between total,
     marginal and average revenue and costs.
   - **Cover:** fixed and variable costs; TC, AC (AFC, AVC), MC; TR, AR, MR; K5 with a worked table;
     D3, D4, D5; why MC cuts AC at its lowest point; AR = price = demand; MR below AR when price must
     fall to sell more; normal profit as a cost and supernormal profit (assumed for econ8).
3. **The short run and the long run** [2.3.3]
   - **Syllabus:** apply the distinction between the short and long run in analysing the
     implications of a firm's costs and revenue situation.
   - **Cover:** definitions (at least one fixed factor vs all variable); the law of diminishing
     marginal returns as the reason SR costs rise (assumed knowledge); the short-run shutdown point
     (price below AVC) and long-run exit (price below AC); I3.
4. **Profit maximisation** [2.3.4]
   - **Syllabus:** explain and illustrate the conditions for profit maximisation in terms of marginal
     cost and marginal revenue.
   - **Cover:** the two conditions (MC = MR; MC cutting MR from below) and why each matters; D6;
     finding the output from a table (K5); applying it to any market structure (econ8).
5. **Economies and diseconomies of scale** [2.3.5]
   - **Syllabus:** analyse the role of economies and diseconomies of scale in determining the size
     of firms.
   - **Cover:** internal economies (technical, managerial, purchasing, financial, marketing,
     risk-bearing) and diseconomies (coordination, communication, motivation); external economies
     and diseconomies (clusters, e.g. pharma in Cork *(verify)*); LRAC (I3); minimum efficient scale;
     why small firms survive.
6. **Objectives other than profit maximisation** [2.3.6]
   - **Syllabus:** critique the reasons a firm may pursue objectives other than profit maximisation.
   - **Cover:** sales or revenue maximisation, growth, market share, survival, satisficing,
     ethical and environmental goals and CSR, social enterprises and co-operatives (e.g.
     agricultural co-ops, credit unions); the divorce of ownership and control (principal-agent);
     critique of each.

### econ7 — Government Intervention in the Market [2.4.1–2.4.3]

SimpleStudy: Government Intervention — Government Intervention in the Market.

1. **The government in a mixed economy** [2.4.1]
   - **Syllabus:** evaluate the economic role of the government in a mixed economy.
   - **Cover:** economic systems as assumed knowledge (market, command, mixed) and why Ireland is
     mixed; the government's roles (providing public and merit goods, redistributing income,
     regulating, stabilising the economy, correcting market failure, owning commercial semi-state
     bodies *(verify)*); evaluation (efficiency vs equity, cost, government failure). Market failure
     itself is in econ10.
2. **Interventions and incentives in particular markets** [2.4.2]
   - **Syllabus:** evaluate how and why the government may use various interventions and
     incentives, such as taxation and legislation, to influence the price and quantity outcomes in
     particular markets.
   - **Settings:** taxation; legislation (the minimum).
   - **Cover:** indirect taxes (specific and ad valorem) and their incidence with PED (I4); subsidies;
     maximum prices (e.g. rent controls) and minimum prices (e.g. minimum unit pricing of alcohol)
     with shortages and surpluses (I4) *(verify current Irish schemes)*; legislation (bans, standards,
     licensing, age limits); grants; evaluation of each.
3. **Regulation in the Irish economy** [2.4.3]
   - **Syllabus:** evaluate the role and effectiveness of regulation in the Irish economy.
   - **Cover:** why regulate (consumer protection, safety, natural monopoly, the environment,
     financial stability); the main Irish regulators and what each covers (competition and
     consumers, communications, utilities/energy, aviation, financial services, media) *(verify
     current names and remits)*; EU regulation; effectiveness (benefits, compliance costs,
     regulatory capture, enforcement gaps) with Irish examples *(verify)*.

---

## Strand 3 — What can markets do?

### econ8 — Market Structures [3.1.1–3.1.8]

SimpleStudy: Market Structures — Market Structures.

1. **Why economists use market structures** [3.1.1]
   - **Syllabus:** examine why economists use market structures and models to analyse and find
     solutions to economic problems.
   - **Cover:** the spectrum of competition from perfect competition to monopoly; the
     classifying features (number of firms, product type, barriers to entry, information, price
     control); models as benchmarks for judging real markets and for policy.
2. **Features of the market structures, and their critique** [3.1.2]
   - **Syllabus:** describe and critique the main features of perfectly competitive, monopolistic and
     oligopolistic product markets.
   - **Cover:** the assumptions of each structure, including **both** monopoly and monopolistic
     competition (the outcome says "monopolistic"; 3.1.4 names both, see Appendix B); barriers to
     entry; how realistic each set of assumptions is; Irish examples of each *(verify)*.
3. **Perfect competition** [3.1.3, 3.1.4, 3.1.5]
   - **Syllabus:** demonstrate and analyse how a change in demand or supply in a market structure
     impacts on equilibrium; graphically represent, describe and compare market equilibrium under
     perfect competition in the short and long run; graphically represent and evaluate the point of
     profit maximisation for a firm in a perfectly competitive market.
   - **Cover:** the firm as price-taker (horizontal AR = MR); SR supernormal profit and loss; entry
     and exit to LR normal profit; adjustment after a rise or fall in industry demand (D7);
     efficiency (productive and allocative, as assumed knowledge); evaluation.
4. **Monopoly** [3.1.3, 3.1.4, 3.1.5]
   - **Syllabus:** as §3, for a firm in a monopoly market, in the short and long run.
   - **Cover:** sources of monopoly power (barriers: legal, economies of scale, control of
     resources, network effects); SR and LR equilibrium with supernormal profit kept by barriers
     (D8); effect of a change in demand or costs; price discrimination as optional; natural
     monopoly; comparison with perfect competition (higher price, lower output); possible benefits
     (scale, R&D).
5. **Monopolistic competition and oligopoly** [3.1.3, 3.1.4, 3.1.6]
   - **Syllabus:** graphically represent, describe and compare market equilibrium under monopolistic
     competition in the short and long run; examine the implications of changing levels of
     competition and market power on price and output under perfect competition, monopoly and
     oligopoly.
   - **Cover:** monopolistic competition: product differentiation, SR supernormal profit, LR normal
     profit at the tangency, excess capacity (D9). Oligopoly: few firms, interdependence, price
     rigidity, non-price competition, collusion and cartels, price leadership, simple game theory as
     optional (no required diagram). Comparing price and output as competition rises or falls across
     perfect competition, monopoly and oligopoly; Irish examples (groceries, banking, energy)
     *(verify)*.
6. **Measuring market concentration** [3.1.7]
   - **Syllabus:** collect data and calculate the concentration of power in a market using a
     concentration index such as the Herfindahl-Hirschman index; evaluate the implications of its
     concentration.
   - **Settings:** the Herfindahl-Hirschman index.
   - **Cover:** K6 (HHI from market shares; the usual concentration bands *(verify the CCPC/EU
     thresholds)*; concentration ratio as a second measure); a worked Irish market from published
     shares *(verify)*; what high concentration implies; limits of the index (market definition,
     imports, potential entrants).
7. **Competition regulation** [3.1.8]
   - **Syllabus:** explain why particular market concentrations are deemed problematic for consumers
     and are therefore regulated by Irish and European competition authorities.
   - **Settings:** Irish and European competition authorities.
   - **Cover:** harms (higher prices, less choice and innovation, abuse of dominance, cartels); the
     Competition and Consumer Protection Commission and the European Commission's competition
     powers *(verify)*; merger control, cartel enforcement, abuse of dominance, state aid; one or two
     Irish or EU cases *(verify)*.

### econ9 — The Labour Market [3.2.1–3.2.9]

SimpleStudy: The Labour Market — The Labour Market.

1. **Factor markets and the factors of production** [3.2.1, 3.2.2]
   - **Syllabus:** distinguish between a goods and services market and a factor market; outline the
     factors of production.
   - **Cover:** product vs factor markets (who buys, who sells); land, labour, capital and enterprise,
     with their rewards (rent, wages, interest, profit) and characteristics; mobility of factors;
     human capital (reused in econ16 §2).
2. **The demand for labour** [3.2.3, 3.2.4]
   - **Syllabus:** examine the factors affecting the demand for labour; construct a graphical
     representation of the relationship between the wage rate and quantity demanded of labour;
     analyse the reason for the shape of the demand curve for labour.
   - **Cover:** derived demand; factors (wage rate, demand for the product, productivity, price of
     capital and substitution, other costs such as PRSI *(verify)*, technology, government policy);
     D10; why it slopes down (diminishing MPP, falling MR); movements vs shifts.
3. **Marginal productivity: MPP and MRP** [3.2.5]
   - **Syllabus:** explain marginal physical productivity and marginal revenue productivity of
     labour; critically analyse the usefulness to an employer and employee of a knowledge of MPP and
     MRP.
   - **Cover:** definitions; K7 with a worked table; the hiring rule (hire until MRP = wage); MRP as
     the demand curve for labour (D10); usefulness to employers (hiring, pay) and employees (pay
     bargaining, training); limits (measuring output in services and teams, imperfect markets).
4. **The supply of labour** [3.2.6, 3.2.7]
   - **Syllabus:** examine the factors affecting the supply of labour; construct a graphical
     representation of the relationship between the wage rate and quantity supplied of labour;
     analyse the reason for the shape of the supply curve for labour.
   - **Cover:** factors (wage rate, population and age structure, migration, participation, taxes
     and welfare, childcare, education and training, retirement age, non-monetary rewards); D11: the
     market curve slopes up; the individual curve can bend backwards (substitution vs income effect
     at high wages); shifts.
5. **Labour market equilibrium and government intervention** [3.2.8]
   - **Syllabus:** construct a graphical representation of labour market equilibrium and show the
     effect of government interventions such as minimum wage or taxation on equilibrium.
   - **Settings:** minimum wage; taxation.
   - **Cover:** D12; a minimum wage above equilibrium (surplus of labour; arguments for and against);
     a tax on labour or employment (effect on wage and employment); Ireland's national minimum wage
     and the planned living wage *(verify current rate and policy)*.
6. **Wage differentials** [3.2.9]
   - **Syllabus:** discuss the factors that determine wage differentials in the labour market.
   - **Cover:** differences in MRP and skill, education and training, demand for the product,
     risk and unpleasantness, location, trade union power, discrimination, immobility, non-monetary
     rewards; the gender pay gap and pay-gap reporting in Ireland *(verify)*.

### econ10 — Market Failure [3.3.1–3.3.2]

SimpleStudy: Market Failure — Market Failure.

1. **Causes of market failure** [3.3.1]
   - **Syllabus:** discuss the factors that lead to market failure such as externalities, monopoly
     power and imperfect information.
   - **Settings:** externalities; monopoly power; imperfect information (the minimum).
   - **Cover:** what market failure is; positive and negative externalities in production and
     consumption (I5); monopoly power (from econ8); imperfect and asymmetric information (adverse
     selection, moral hazard); public goods and the free-rider problem; merit and demerit goods;
     factor immobility; Irish examples (emissions, housing, health) *(verify)*.
2. **How governments can overcome market failure** [3.3.2]
   - **Syllabus:** determine and debate how governments can overcome market failure using factors
     such as taxation, regulation and direct government intervention.
   - **Settings:** taxation; regulation; direct government intervention (the minimum).
   - **Cover:** corrective taxes (carbon tax) and subsidies (I5); regulation and standards;
     direct provision (public goods, health, education, social housing); tradable permits (EU ETS);
     information campaigns and labelling; competition policy (econ8 §7); debate on each tool's
     effectiveness and cost; **government failure** (the Strand 3 introduction says students
     "explore the reasons for market and government failures"; no outcome names it) *(verify
     current carbon tax and ETS details)*.

---

## Strand 4 — What is the relationship between policy and economic performance?

### econ11 — National Income [4.1.1–4.1.6]

SimpleStudy: National Income — National Income.

1. **The circular flow of income** [4.1.1]
   - **Syllabus:** construct and interpret the circular flow of income model; examine the effects of
     leakages and injections on the circular flow of income in the macroeconomy.
   - **Cover:** D13, built up from two sectors (households and firms) to the open economy with
     government and the foreign sector; leakages (savings, taxes, imports) and injections
     (investment, government spending, exports); equilibrium where they are equal; what happens when
     leakages exceed injections and vice versa; Ireland's large trade flows.
2. **Measures of national income** [4.1.2]
   - **Syllabus:** differentiate between GDP, GNP, GNI and GNDI as measures of national income;
     analyse which measure is a more accurate indicator of Ireland's economic performance and
     economic welfare.
   - **Settings:** GDP, GNP, GNI, GNDI.
   - **Cover:** the three methods of measuring national income (output, income, expenditure) as
     assumed knowledge; K8 with a worked example; why GDP overstates Ireland's economy
     (multinational profits, intellectual property, aircraft leasing, redomiciled firms); modified
     GNI (GNI*) as the CSO's measure for Ireland *(verify)* (not named in the outcome but needed for
     "which measure is more accurate"); real vs nominal and per capita; a dated table of Irish GDP,
     GNP, GNI and GNI* *(verify)*.
3. **Limitations of the measures, and the hidden economy** [4.1.3, 4.1.4]
   - **Syllabus:** critique the limitations of these measures of economic performance; debate the
     economic and social impact of economic activities in the hidden economies.
   - **Cover:** limitations (non-market and voluntary work, distribution, quality of life and
     leisure, environmental damage, quality changes, inflation, population, multinational
     distortions); alternatives in brief (HDI, wellbeing indicators; econ3 §2). Hidden economies:
     the shadow/black economy and illegal activity (causes: tax, regulation, welfare rules) and
     informal household and voluntary production; economic and social impacts (lost tax, unfair
     competition, unprotected workers vs income and flexibility); measures against it.
4. **The multiplier** [4.1.5]
   - **Syllabus:** explain the multiplier effect; apply the multiplier formulae to calculate and
     evaluate changes to national income in an open and closed economy.
   - **Settings:** open and closed economy.
   - **Cover:** MPC, MPS, MPT, MPM; the multiplier process round by round; K9 (closed and open
     formulae) with worked examples; why Ireland's multiplier is small (high MPM, high marginal tax
     rates); limitations (time lags, capacity constraints, crowding out).
5. **Irish macro data and the business cycle** [4.1.6]
   - **Syllabus:** investigate data patterns in Ireland's national income, price level, unemployment
     rate, government expenditure and national debt over a period of time; identify the different
     phases of business cycles and critically examine the main factors that led to the fluctuations
     in output.
   - **Settings:** national income, price level, unemployment rate, government expenditure, national
     debt.
   - **Cover:** a dated multi-year table of the five series *(verify)*; I6 (boom/peak, recession,
     trough, recovery); the Irish cycle since the 1990s (the boom, the property bubble and crash,
     recovery, COVID-19, the 2022–23 inflation shock) *(verify)*; the factors behind each swing
     (credit, property, exports and the global economy, fiscal policy, shocks). Detailed topic data
     sit in econ12–econ14; this item is the integrated view.

### econ12 — Fiscal Policy and the Budget Framework [4.2.1–4.2.6]

SimpleStudy: Fiscal Policy and the Budget — Fiscal Policy and the Budget.

1. **Government revenue and expenditure; current and capital accounts** [4.2.1]
   - **Syllabus:** identify the main sources of government revenue and expenditure; distinguish
     between the current and capital parts of the government accounts.
   - **Cover:** tax revenue by head (income tax, VAT, corporation tax, excise, USC, stamp duties,
     capital taxes) and non-tax revenue; spending by area (social protection, health, education,
     debt interest, capital investment); current vs capital budget with examples; the annual Budget
     process and the departments involved *(verify current names, shares and figures)*.
2. **Deficit, surplus and balanced budget** [4.2.2]
   - **Syllabus:** discuss measures that a government can take to manage a budget deficit, surplus or
     balanced budget.
   - **Cover:** definitions and K10; managing a deficit (raise taxes, cut spending, borrow, sell
     assets); managing a surplus (repay debt, save in a fund, invest, cut taxes); a balanced budget
     and its effects; national debt and debt-to-income ratios; Ireland's recent surpluses, the
     reliance on corporation tax, and the national savings funds *(verify)*.
3. **Fiscal stance and stabilising the business cycle; limits** [4.2.3, 4.2.4]
   - **Syllabus:** differentiate between expansionary, neutral and contractionary fiscal policies and
     examine how the government could use these policies in an attempt to stabilise the business
     cycle; discuss the limitations of fiscal policy in stabilising business cycles.
   - **Cover:** the three stances and their instruments; using them against a recession or a boom;
     automatic stabilisers vs discretionary policy; pro-cyclical errors (the 2000s, the
     austerity years) *(verify)*; limitations (time lags, imperfect information, leakage through
     imports, crowding out, debt and borrowing costs, political pressures, EU rules, a small open
     economy's exposure to world demand).
4. **The EU, the eurozone and Irish fiscal policy** [4.2.5]
   - **Syllabus:** discuss how being a member of the EU and the Eurozone influences Ireland's ability
     to implement fiscal policy.
   - **Cover:** EU fiscal rules (deficit and debt reference values, the reformed economic governance
     framework and expenditure paths) *(verify current rules)*; the European Semester; state aid
     rules; no national monetary or exchange-rate policy, so fiscal policy carries more weight;
     the Irish Fiscal Advisory Council *(verify)*; EU funds and contributions; benefits and
     constraints.
5. **Taxation, its impact, and inequality** [4.2.6]
   - **Syllabus:** debate the purpose and impact of taxation on the economy as a whole, explaining how
     tax policy can be used to address inequality.
   - **Cover:** purposes (revenue, redistribution, correcting market failure, stabilisation);
     principles of a good tax (canons of taxation) as assumed knowledge; direct vs indirect;
     progressive, proportional, regressive; impacts on work, saving, investment, consumption,
     competitiveness and FDI; tax and transfers reducing inequality (Gini before and after, I9)
     *(verify)*; debate on Ireland's tax mix.

### econ13 — Employment and Unemployment [4.3.1–4.3.3]

SimpleStudy: Employment and Unemployment — Employment and Unemployment.

1. **Ireland's labour force: features and trends** [4.3.1]
   - **Syllabus:** investigate data patterns to describe the main features and trends in Ireland's
     labour force in relation to factors such as age, population, gender, geographic location,
     employment and unemployment.
   - **Settings:** age, population, gender, geographic location, employment, unemployment.
   - **Cover:** definitions (labour force, employed, unemployed (ILO), participation rate) and K11;
     CSO Labour Force Survey vs the Live Register *(verify)*; dated data by each named factor:
     age structure and youth unemployment, population growth and migration, female participation,
     regional differences, sectoral employment *(verify)*.
2. **Causes and impact of unemployment in Ireland** [4.3.2]
   - **Syllabus:** investigate the causes of unemployment in the Irish context and evaluate its impact
     on the individual and the economy.
   - **Cover:** types (cyclical/demand-deficient, structural, frictional, seasonal, technological,
     real-wage) with Irish examples (construction after 2008, COVID-19, automation) *(verify)*;
     impact on the individual (income, skills, health, emigration) and the economy (lost output,
     tax and welfare costs, inequality, social cost); policy responses in brief.
3. **Employment and poverty** [4.3.3]
   - **Syllabus:** examine the relationship between employment and poverty.
   - **Cover:** absolute vs relative poverty; CSO measures (at-risk-of-poverty, deprivation,
     consistent poverty) *(verify)*; employment as the main route out of poverty; in-work poverty
     and low pay; the poverty/unemployment trap and its causes; groups at risk; policies (minimum
     wage, in-work supports, activation, childcare) *(verify)*.

### econ14 — Monetary Policy and the Price Level [4.4.1–4.4.4]

SimpleStudy: Monetary Policy and Prices — Monetary Policy and Prices.

1. **Inflation, deflation and the Consumer Price Index** [4.4.1]
   - **Syllabus:** explain inflation and deflation and describe how they are measured using a price
     index such as the Consumer Price Index.
   - **Settings:** the Consumer Price Index.
   - **Cover:** definitions (inflation, deflation, disinflation); how the CSO builds the CPI (basket,
     weights from household spending, base year, monthly prices); K12 with a worked weighted index;
     the HICP and why the ECB uses it; core inflation; limitations of a price index (quality change,
     substitution, individual baskets); recent Irish rates *(verify)*.
2. **Causes and consequences of changes in the price level** [4.4.2]
   - **Syllabus:** evaluate the causes of inflation and consequences of changes in the price level for
     consumers, firms and the economy as a whole.
   - **Cover:** demand-pull, cost-push, imported inflation (oil and energy, exchange rate), expectations
     and the wage-price spiral, money and credit growth; consequences for consumers (real income,
     savers vs borrowers, fixed incomes), firms (costs, menu costs, uncertainty, competitiveness) and
     the economy (exports, real interest rates, redistribution, government finances); the dangers of
     deflation; the 2022–23 episode as a case *(verify)*.
3. **Central banks and monetary policy** [4.4.3]
   - **Syllabus:** examine the objective and role of central banks in implementing monetary policy.
   - **Cover:** the ECB's mandate and inflation target *(verify)*; the Eurosystem and the Central
     Bank of Ireland's roles; instruments (key interest rates, open market operations, minimum
     reserves, asset purchases / quantitative easing, forward guidance); the transmission mechanism
     in outline; other central-bank roles (lender of last resort, supervision, issuing currency).
4. **Ireland in the eurozone: monetary policy** [4.4.4]
   - **Syllabus:** evaluate how being a member of the Eurozone shapes and influences monetary policy in
     the Irish economy.
   - **Cover:** one interest rate for all members ("one size fits all") and the Irish credit boom as a
     case; no national exchange-rate or interest-rate tool; benefits (price stability, credibility,
     low transaction costs, price transparency, no exchange risk within the zone); costs and
     constraints; Ireland's role in ECB decisions; evaluation.

### econ15 — The Financial Sector [4.5.1–4.5.4]

SimpleStudy: The Financial Sector — The Financial Sector.

1. **The money market and interest rates** [4.5.1, 4.5.3]
   - **Syllabus:** examine the main factors affecting the demand for and supply of cash and credit
     funds in the money market; analyse the factors that influence the level of interest rates,
     evaluating the impact of changes in interest rates on economic activity.
   - **Cover:** money and its functions (assumed); demand for money and for credit (transactions,
     precautionary and speculative motives; borrowing by households, firms and government) and its
     determinants; supply of credit funds (savings, bank lending, ECB policy); I7; factors setting
     interest rates (ECB rates, inflation, risk, term, demand for credit, competition, government
     borrowing); K14; effects of a change on consumption, investment, saving, house prices,
     the exchange rate and government debt costs; current rates *(verify)*.
2. **Credit creation by commercial banks** [4.5.2]
   - **Syllabus:** explain how commercial banks create credit and outline the consequences for an
     economy.
   - **Cover:** fractional reserve banking; K13 with a worked example; limits on credit creation
     (reserve and liquidity rules, capital requirements, demand for loans, creditworthy borrowers,
     Central Bank mortgage measures *(verify)*); consequences (growth and spending vs inflation,
     asset bubbles and debt; the Irish property bubble).
3. **Financial institutions and regulators** [4.5.4]
   - **Syllabus:** examine the role and effectiveness of current financial institutions and
     regulators in the operation of financial markets.
   - **Cover:** institutions (retail banks, credit unions, non-bank lenders, insurers, investment
     firms, fintech, the NTMA) *(verify current market)*; regulators (Central Bank of Ireland,
     the ECB's banking supervision, EU authorities, the Financial Services and Pensions Ombudsman)
     *(verify)*; effectiveness: failure before 2008, reforms since, recent issues (e.g. the tracker
     mortgage scandal, bank exits from Ireland) *(verify)*.

---

## Strand 5 — How is the economy influenced by international economics?

### econ16 — Economic Growth and Development [5.1.1–5.1.4]

SimpleStudy: Economic Growth and Development — Economic Growth and Development.

1. **Profiling countries and regions by income, wealth and equality** [5.1.1]
   - **Syllabus:** explain how countries and regions can be profiled by income, wealth and equality.
   - **Cover:** income vs wealth; GNI per capita and purchasing power parity; World Bank income groups
     *(verify thresholds)*; equality measures (Gini, I9); regional profiles within Ireland and the EU
     *(verify)*.
2. **How the factors of production drive growth and development** [5.1.2]
   - **Syllabus:** explain how the factors of production, such as labour, capital, human capital and
     technology, lead to economic development and growth.
   - **Settings:** labour, capital, human capital, technology.
   - **Cover:** growth vs development; each named factor and how it raises output and productivity;
     the role of institutions, infrastructure, trade and FDI; Ireland's own growth path as a case;
     sustainable growth.
3. **Ireland compared with a less-developed nation: the IHDI** [5.1.3]
   - **Syllabus:** compare and analyse Ireland's economic development to that of a less-developed
     nation using the inequality-adjusted human development index.
   - **Settings:** the inequality-adjusted human development index.
   - **Cover:** the HDI's three dimensions (health, education, standard of living) and how the IHDI
     adjusts each for inequality; reading UNDP data; at least two worked comparisons of Ireland with a
     less-developed country (e.g. Irish Aid partner countries) *(verify latest UNDP report)*; what
     the loss from inequality shows; limitations of the index.
4. **Ireland's overseas development programme** [5.1.4]
   - **Syllabus:** assess and evaluate the effectiveness of a priority area of the Irish government's
     programme on overseas development.
   - **Settings:** the Irish government's programme on overseas development (Irish Aid).
   - **Cover:** what ODA is and the UN 0.7% of national income target; Ireland's ODA level and trend
     *(verify)*; the current policy and **each** of its priority areas *(verify the policy and its
     priorities)*; how to evaluate effectiveness (aims, evidence, results, limits); one evaluation per
     priority area.

### econ17 — Globalisation [5.2.1–5.2.3]

SimpleStudy: Globalisation — Globalisation.

1. **Globalisation and its implications** [5.2.1]
   - **Syllabus:** explain the concept of globalisation and discuss the positive and negative
     implications of globalisation.
   - **Cover:** definition; drivers (technology, transport, trade liberalisation, capital mobility,
     MNCs); positive implications (growth, trade, choice, technology transfer, jobs) and negative ones
     (inequality, job losses, tax competition, environmental cost, cultural and economic dependence,
     contagion); Ireland as one of the most globalised economies *(verify)*; deglobalisation
     pressures *(verify)*.
2. **Why multinationals invest abroad** [5.2.2]
   - **Syllabus:** discuss the reasons for multinational corporations (MNCs) investing in countries
     outside their home country.
   - **Cover:** market access (including the EU single market), lower costs, tax, skills and
     language, clusters, avoiding trade barriers, resources; why MNCs choose Ireland; IDA Ireland's
     role *(verify)*.
3. **Foreign direct investment in Ireland** [5.2.3]
   - **Syllabus:** investigate data patterns in inflows/outflows of foreign direct investment into
     Ireland over a period of time and evaluate the effect of multinational corporations/foreign
     owned industry on Ireland's economy.
   - **Cover:** what FDI is (vs portfolio investment); a dated multi-year table of FDI flows and
     IDA-client employment *(verify)*; distortions in Irish FDI data (redomiciling, IP); effects of
     MNCs (jobs, wages, exports, tax revenue and its concentration, skills, clusters) vs risks
     (footloose investment, dual economy, housing and infrastructure pressure, the global minimum
     corporate tax) *(verify)*.

### econ18 — International Trade and Competitiveness [5.3.1–5.3.7]

SimpleStudy: International Trade and Competitiveness — International Trade and Competitiveness.

1. **Patterns in Irish trade; benefits and costs of trade** [5.3.1]
   - **Syllabus:** investigate and analyse patterns in Irish trade in terms of quantity and types of
     goods and services over a period of time; assess the benefits and costs of trade on the Irish
     economy.
   - **Cover:** a dated multi-year table of Irish goods and services exports and imports, by type and
     by main partner *(verify)*; the dominance of pharmaceuticals, chemicals and ICT services; the
     agri-food sector; benefits (scale, choice, jobs, growth) and costs (dependence, exposure to
     shocks, tariffs, Brexit) *(verify)*.
2. **The balance of payments** [5.3.2]
   - **Syllabus:** describe the main components/the basic composition of Ireland's balance of payments
     account.
   - **Cover:** current account (goods, services, primary income, secondary income), capital account,
     financial account; K16; why Ireland's primary income outflows are large (MNC profits);
     surplus and deficit meanings; recent figures *(verify)*.
3. **Competitiveness** [5.3.3]
   - **Syllabus:** discuss the factors that determine a country's competitiveness.
   - **Cover:** price and cost factors (wages and unit labour costs, energy, rents, inflation,
     exchange rate) and non-price factors (productivity, skills, infrastructure, tax, regulation,
     innovation, quality); Ireland's competitiveness challenges *(verify, e.g. the National
     Competitiveness and Productivity Council's latest report)*.
4. **Comparative advantage** [5.3.4]
   - **Syllabus:** explain the principle of comparative advantage and its role in determining
     competitiveness.
   - **Cover:** absolute vs comparative advantage; K15 with a two-country, two-good worked example;
     gains from specialisation and trade (links to econ2 §6); assumptions and limits; how a country's
     comparative advantage changes over time (Ireland's shift from agriculture to pharma and tech).
5. **Free trade, protection and fair trade** [5.3.5]
   - **Syllabus:** discuss the arguments in favour of international trade, trade protection and the
     fair trade movement.
   - **Cover:** arguments for trade; methods of protection (tariffs, quotas, subsidies, embargoes,
     non-tariff barriers); arguments for protection (infant industries, jobs, dumping, strategic and
     security reasons, retaliation) and against; recent tariff disputes affecting Ireland and the EU
     *(verify)*; the fair trade movement (aims, the Fairtrade mark, minimum prices and premiums) and
     its critique.
6. **Exchange rates** [5.3.6]
   - **Syllabus:** discuss the determinants of exchange rates; analyse the effects of changes in
     exchange rates on the Irish economy.
   - **Cover:** what an exchange rate is; floating vs fixed; the euro floats against the dollar and
     sterling; I8; determinants (trade flows, interest rates, inflation, FDI and capital flows,
     speculation, confidence); K17; effects of appreciation and depreciation on Irish exports,
     imports, inflation, tourism and MNCs; sterling and Brexit *(verify)*.
7. **Trade agreements and global institutions** [5.3.7]
   - **Syllabus:** examine the role and effectiveness of trade agreements and global institutions in
     the operation and management of international trade.
   - **Cover:** the EU single market, customs union and common commercial policy; EU trade agreements
     *(verify current list and status)*; the WTO (rules, dispute settlement and its problems), IMF,
     World Bank, OECD; evaluating effectiveness with current examples *(verify)*.

---

## The Research Study (20%) — separate assessment, not a content chapter

No learning outcome is about the Research Study, so it gets no content chapter. It will get its own
guide later (like Business's AAC guide). The data skills it uses are taught in econ1 §5 [1.1.5].
**Decision for the user:** whether the guide needs an app ID (e.g. `econ-rs`, or a chapter number
after econ18) — not proposed here.

What the specification (pp. 27–30) and the NCCA guidelines (September 2021) require:

- **What is assessed:** the **Research Study Report**, worth **20%** of the total, not the research
  itself. A **common brief** for both levels, issued annually by the SEC, sets a theme and a number
  of topics; the student chooses **one**. The report is marked at the same time as the written
  paper, using the Higher or Ordinary scheme according to the level of the student's written paper.
- **What the student must show:** research and process information and data relevant and meaningful
  to understanding a particular economic issue, problem or question; apply concepts, models and
  theories in evaluating it to make an informed conclusion. It is an **individual line of inquiry**,
  approved by the teacher before substantive work starts; it must relate directly to the learning
  outcomes and can be personal, local, regional, national or international.
- **The six-step process:** (1) choose an individual line of inquiry, stated as an economic question,
  problem or issue; (2) select relevant and reliable sources, both qualitative and quantitative, desk
  (secondary) and/or field (primary, which must be original); (3) **reference and explain at least one
  relevant economic concept** as the basis of the research; (4) analyse and evaluate the sources to
  make an informed judgement; (5) make conclusions; (6) reflect on new knowledge, understanding and
  skills and how thinking has changed. A portfolio of the process is strongly recommended.
- **Report sections:** Introduction (state and explain the line of inquiry; aims; relevant and
  reliable sources); The research process (reference and explain the economic concept; analyse and
  evaluate the sources and data; relate the analysis to the line of inquiry); Conclusions;
  Reflection (knowledge, skills and insights gained; how thinking, attitudes, opinions or behaviour
  changed); Communication, presentation and overall coherence. Data may be shown in tables and graphs;
  labelled images, survey tools and summary charts may be inserted. Submitted in a **digital
  completion booklet** in the SEC's format.
- **Timing:** sixth year, **Term 1**; about **20 hours** over **6–8 weeks**; submission at the **end of
  Term 1 (December)**, exact date set by SEC circular. Completed under teacher supervision so it can be
  authenticated.
- **Assessment criteria (high level):** thorough engagement; purposeful, clear report that goes beyond
  re-telling facts to insights; judicious selection of sources for relevance and reliability; accurate
  application of concepts and theories to qualitative and quantitative data; correct data
  manipulation; conclusions clearly based on evidence; clear reflection on how the topic relates to
  the student's own life and how their attitudes, opinions or behaviour were influenced. Moderate and
  low levels are described in the same terms at lower standards.
- **Referencing and integrity (guidelines Appendix A):** acknowledge every source (author, title,
  publisher, year; URL and date accessed for online sources); describe primary research (method,
  dates, sample size) in the references rather than including full transcripts; no direct copying
  beyond essential definitions and short quotations; the report must be the student's own work;
  teachers may not edit drafts or supply model text. A protocol on internet-sourced material applies.
- **Not checked here:** the SEC brief for the 2027 examination (topics, word or page limits, mark
  allocation by section, submission date). It should already be on examinations.ie, and 2027
  candidates are completing the study **now** (Term 1, deadline December 2026). Fetch it before
  writing the guide; the guidelines give no word limit or section marks.

---

## Appendix A — Where the specification differs from SimpleStudy and from the repo

### A1. SimpleStudy vs the specification

- **SimpleStudy follows this specification at topic level.** Its 15 content units hold 18 topics,
  which are exactly the specification's 18 topics (1.1–5.3). Unit 1 "Economic Concepts" holds 1.1 and
  1.2; Unit 2 "Sustainability" is 1.3; Unit 3 "The Market Economy" holds 2.1, 2.2 and 2.3; Units 4–15
  are one topic each. Unit 16 "Assessment" holds Written Exam and Research Study.
- **Naming differences only:** "Monetary Policy and Prices" (spec: "Monetary policy and the price
  level"); "Fiscal Policy and the Budget" (spec: "Fiscal policy and the budget framework");
  "Government Intervention" as a unit name for 2.4.
- **Chapters follow the specification, not SimpleStudy's units:** 1.1 and 1.2 are separate chapters
  (econ1, econ2), and 2.1, 2.2 and 2.3 are separate chapters (econ4–econ6), because each is a coherent
  unit with enough content, and one chapter per topic keeps refs and chapters aligned.
- **Can't be checked below topic level.** The taxonomy was recorded only to topic level (one sample
  lesson). Whether SimpleStudy covers each outcome (e.g. HHI, IHDI, the overseas development priority
  area, GNDI, hidden economies, data-pattern outcomes) is unknown. The specification is the authority.

### A2. Corrections to the repo's earlier assumptions

- The Research Study guidelines PDF is dated **September 2021**, not 2019.
- The specification PDF carries "© 2018 Government of Ireland" (PDF produced January 2019); the
  repo manifest's "effectiveFrom: September 2019, firstExamYear: 2021" is consistent with it.
- `guide-simplestudy.md` and `manifest.json` record 16 units and 20 topics; that count includes the
  Assessment unit's two topics, so 18 content topics.

### A3. Legacy papers (before 2021)

Pre-2021 papers were set on the previous syllabus. Its document is not in the repo, so what it
contained that this specification lacks has **not** been checked. Before tagging any legacy question,
check its topic against the outcomes here. Topics to check especially (they are not outcomes in this
specification): named economists and the history of economic thought as a topic in itself; theories
of rent, interest and profit in detail; utility theory and indifference analysis; cross-price
elasticity and price elasticity of supply; population theory. Do not teach any of them as a topic
because an old paper asked it.

---

## Appendix B — Specification content with no clean single home, or ambiguous

All 87 outcomes have a home. These placements or readings need noting or a decision:

- **"Monopolistic" in [3.1.2]** ("perfectly competitive, monopolistic and oligopolistic product
  markets") could mean monopoly or monopolistic competition. [3.1.4] names both, so econ8 §2 covers
  the features of both.
- **Oligopoly has no required diagram.** [3.1.4] lists graphs only for perfect competition, monopoly
  and monopolistic competition. The kinked demand curve is optional, not core (econ8 §5).
- **Factors of production** appear in [3.2.2] (econ9 §1, taught there) and [5.1.2] (econ16 §2,
  applied to growth; human capital and technology named).
- **Government's role** is split: [2.4.1–2.4.3] interventions in particular markets and regulation
  (econ7); [3.3.2] correcting market failure (econ10). Cross-reference, don't repeat.
- **Government failure** is in the Strand 3 introduction but in no outcome; placed in econ10 §2.
- **Economic systems** (market, command, mixed) are not named; taught in econ7 §1 because [2.4.1]
  says "mixed economy".
- **GNI\*** is not named, but [4.1.2] asks which measure is most accurate for Ireland, which can't be
  answered without it; placed in econ11 §2.
- **[4.1.6]** asks for data on national income, the price level, unemployment, government
  expenditure and national debt together. econ11 §5 holds the integrated view and the business cycle;
  each series' detail sits in econ12–econ14.
- **The PED formula** is not specified ("using a formula"). Check which form the 2021–2026 marking
  schemes use before writing worked examples.
- **The labour supply curve's shape** [3.2.7]: the outcome asks for "the reason for the shape"
  without saying which; cover the upward-sloping market curve and the backward-bending individual
  curve.
- **The money market [4.5.1] and interest rates [4.5.3]** are merged in econ15 §1, because the
  demand for and supply of credit funds sets the rate.
- **Strand 1 outcomes** are taught in econ1–econ3 but, per Figure 6, are achieved across the course;
  later chapters apply them.
- **Agricultural economics** has no outcomes; it is a source of examples throughout (see header).
- **[1.1.5] data skills** are taught in econ1 §5 and used by the Research Study.
- **Not in the specification and not to be taught as topics:** cross-price elasticity, price
  elasticity of supply, terms of trade, the Phillips curve, AD/AS diagrams (aggregate supply and
  demand are named in [1.2.5] only as a concept), indifference curves. Mention only where an
  outcome needs them as background.

---

## Appendix C — Coverage check

Every outcome is placed. Checked with a script on 2026-11-26 (outcomes counted from the PDF, one
Webdings bullet per outcome; every ref `x.y.z` found in a numbered item of this outline).

| Spec topic | Outcomes | Chapter | Subsection(s) |
|---|---|---|---|
| 1.1 Economics as a way of thinking | 5 | econ1 | s1–s3 |
| 1.2 Scarcity and choice | 7 | econ2 | s1–s3 |
| 1.3 Economic, social and environmental sustainability | 3 | econ3 | s1–s2 |
| 2.1 The market economy | 3 | econ4 | s1–s2 |
| 2.2 The consumer (demand) | 4 | econ5 | s1–s3 |
| 2.3 The firm (supply) | 6 | econ6 | s1–s4 |
| 2.4 Government intervention in the market | 3 | econ7 | s1–s3 |
| 3.1 Market structures | 8 | econ8 | s1–s5 |
| 3.2 The labour market | 9 | econ9 | s1–s4 |
| 3.3 Market failure | 2 | econ10 | s1–s2 |
| 4.1 National income | 6 | econ11 | s1–s5 |
| 4.2 Fiscal policy and the budget framework | 6 | econ12 | s1–s4 |
| 4.3 Employment and unemployment | 3 | econ13 | s1–s3 |
| 4.4 Monetary policy and the price level | 4 | econ14 | s1–s3 |
| 4.5 Financial sector | 4 | econ15 | s1–s3 |
| 5.1 Economic growth and development | 4 | econ16 | s1–s3 |
| 5.2 Globalisation | 3 | econ17 | s1–s2 |
| 5.3 International trade and competitiveness | 7 | econ18 | s1–s5 |
| **Total** | **87** | **18 chapters** | **59 subsections** |

---

## Subsections in the app

Proposed grouping of the numbered items into subsections, each meant to carry at least 8 note
blocks.

| Subsection | Title | Items |
|---|---|---|
| `econ1-s1` | Thinking like an economist: models, data, positive and normative | §1, §2 |
| `econ1-s2` | Why economists disagree, and the events that changed economics | §3, §4 |
| `econ1-s3` | Working with economic data | §5 |
| `econ2-s1` | Scarcity, choice and opportunity cost | §1, §3 |
| `econ2-s2` | Economic agents, incentives, micro and macro | §2, §4, §5 |
| `econ2-s3` | Specialisation and cost-benefit analysis | §6, §7 |
| `econ3-s1` | Sustainability and its indicators | §1, §2 |
| `econ3-s2` | What sustainable development means for people, firms and government | §3 |
| `econ4-s1` | Demand, supply and the price mechanism | §1 |
| `econ4-s2` | Changes in demand and supply, and technology | §2, §3 |
| `econ5-s1` | Consumers: role, incentives, rationality and Irish spending | §1, §2, §4 |
| `econ5-s2` | Price elasticity of demand | §3 (PED, its determinants and total revenue) |
| `econ5-s3` | Income elasticity of demand and using elasticities | §3 (YED, and uses of PED and YED) |
| `econ6-s1` | Firms: role, incentives and objectives | §1, §6 |
| `econ6-s2` | Costs and revenue | §2 |
| `econ6-s3` | Short run, long run and profit maximisation | §3, §4 |
| `econ6-s4` | Economies and diseconomies of scale | §5 |
| `econ7-s1` | The government in a mixed economy | §1 |
| `econ7-s2` | Taxes, subsidies, price controls and legislation in markets | §2 |
| `econ7-s3` | Regulation in the Irish economy | §3 |
| `econ8-s1` | Market structures and their features | §1, §2 |
| `econ8-s2` | Perfect competition | §3 |
| `econ8-s3` | Monopoly | §4 |
| `econ8-s4` | Monopolistic competition and oligopoly | §5 |
| `econ8-s5` | Market concentration and competition regulation | §6, §7 |
| `econ9-s1` | Factor markets and the demand for labour | §1, §2 |
| `econ9-s2` | Marginal productivity: MPP and MRP | §3 |
| `econ9-s3` | The supply of labour | §4 |
| `econ9-s4` | Labour market equilibrium, intervention and wage differentials | §5, §6 |
| `econ10-s1` | Causes of market failure | §1 |
| `econ10-s2` | Correcting market failure, and government failure | §2 |
| `econ11-s1` | The circular flow of income | §1 |
| `econ11-s2` | Measuring national income: GDP, GNP, GNI, GNDI and GNI* | §2 |
| `econ11-s3` | Limits of national income measures and the hidden economy | §3 |
| `econ11-s4` | The multiplier | §4 |
| `econ11-s5` | Irish macro data and the business cycle | §5 |
| `econ12-s1` | Government revenue, expenditure and the budget balance | §1, §2 |
| `econ12-s2` | Fiscal policy and the business cycle | §3 |
| `econ12-s3` | Fiscal policy in the EU and the eurozone | §4 |
| `econ12-s4` | Taxation and inequality | §5 |
| `econ13-s1` | Ireland's labour force | §1 |
| `econ13-s2` | Unemployment: causes and impact | §2 |
| `econ13-s3` | Employment and poverty | §3 |
| `econ14-s1` | Inflation and the Consumer Price Index | §1 |
| `econ14-s2` | Causes and consequences of inflation and deflation | §2 |
| `econ14-s3` | Central banks, the ECB and Ireland in the eurozone | §3, §4 |
| `econ15-s1` | The money market and interest rates | §1 |
| `econ15-s2` | Credit creation | §2 |
| `econ15-s3` | Financial institutions and regulators | §3 |
| `econ16-s1` | Profiling countries and the sources of growth | §1, §2 |
| `econ16-s2` | Ireland and a less-developed country: the IHDI | §3 |
| `econ16-s3` | Ireland's overseas development programme | §4 |
| `econ17-s1` | Globalisation and its implications | §1 |
| `econ17-s2` | Multinationals and FDI in Ireland | §2, §3 |
| `econ18-s1` | Irish trade and the balance of payments | §1, §2 |
| `econ18-s2` | Competitiveness and comparative advantage | §3, §4 |
| `econ18-s3` | Free trade, protection and fair trade | §5 |
| `econ18-s4` | Exchange rates | §6 |
| `econ18-s5` | Trade agreements and global institutions | §7 |

## Count

18 chapters; 80 numbered items, grouped into 59 subsections. All 87 learning outcomes in the
specification are placed (15 in Strand 1; 16, 19, 23 and 14 in Strands 2–5). No outcome is Higher
Level only. 13 required diagrams (D1–D13), 9 implied ones (I1–I9), 17 calculation types (K1–K17).
The Research Study is a separate section with no chapter ID.
