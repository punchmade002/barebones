# Package: phy23-s4 — Generation and the National Grid

- **loId:** `phy23-s4` · **chapterId:** `phy23` · **syllabusRef:** 3.6.5, 3.6.6
- **Syllabus:** 3.6.5 "investigate transmission losses in the National Grid using secondary sources"; 3.6.6 "investigate issues related to electrical generation and distribution using secondary sources". Both normal type (Ordinary and Higher Level). The specification names no examples; the outline suggests why transmission is at high voltage (P = I²R losses), the mix of generation sources in Ireland, renewables and intermittency, interconnectors and storage. Both are research briefs.
- **Prepared by:** Sonnet, 2026-11-28. This subsection owns the path of electricity from the generator to the home, transmission losses (P = I²R), why high voltage is used, and the issues around generation and distribution. The generator itself, a.c. and r.m.s. are in "Generators, alternating current and uses of induction"; the transformer equations and efficiency are in "Transformers" (use them here as assumed knowledge). The heating effect P = I²R and P = VI are in the electricity chapters (restate in one line). Fission and fusion in electrical generation (the nuclear option) is in the nuclear chapter and only mentioned as "another source". Wind, solar and other energy sources as topics in their own right are not otherwise on the specification, so describe only what the question needs. Any figure that changes (shares, capacities, costs) is excluded; see Checked facts.

## 1. Must cover

Electricity from generator to home (one block)
- [ ] N1 (assumed) A generator produces electrical energy from kinetic energy (see "Generators, alternating current and uses of induction"). In a power station, a turbine turns the generator; the turbine is driven by steam (made by burning a fuel such as gas or coal, or from nuclear fission), by flowing water (hydroelectric), or by wind.
- [ ] N2 The National Grid is the network of power stations, overhead lines and underground cables, transformers and sub-stations that carries electrical energy from where it is generated to where it is used, across the whole country.
- [ ] N3 The path (Diagram, a labelled block diagram from left to right): power station generator → step-up transformer → high-voltage transmission lines (pylons) → step-down transformers at sub-stations → lower-voltage distribution lines and cables → local transformer (e.g. on a pole or in a ground-mounted unit) → homes at 230 V.
- [ ] N4 Transformers (see "Transformers") change the voltage at each stage. This is why the grid uses a.c.: the voltage of a.c. can be easily changed by a transformer, and the 2025 HL passage says this. A d.c. voltage can't be changed with a transformer.
- [ ] N5 The grid is run so that the supply (generation) always equals the demand; the frequency of the a.c. (50 Hz in Ireland and the rest of Europe) is kept at a steady value, and if the supply falls below demand the frequency falls.
- [ ] N6 The operator of the Irish transmission system is EirGrid; the distribution system (the lower-voltage network to homes) is run by ESB Networks. (Name only; no further detail.)

Transmission losses (one block for the cause, one for the calculation, one for the reasoning)
- [ ] L1 (assumed) When a current I flows in a wire of resistance R, the power lost as heat is P_loss = I²R. The energy is lost to the surroundings and is not delivered to the customers.
- [ ] L2 The cables of the grid are long and have resistance (even though copper and aluminium are good conductors); the longer the line, the greater the resistance R.
- [ ] L3 The power delivered is P = VI. So for a given power P, a larger transmission voltage V means a smaller current I = P/V.
- [ ] L4 Combining the two: P_loss = (P/V)² R. For the same power and the same line, doubling the voltage cuts the current by half and cuts the loss to a quarter; raising the voltage ten times cuts the loss to one hundredth. The loss falls as the **square** of the voltage.
- [ ] L5 This is why electrical energy is transmitted at high voltage (of the order of hundreds of kilovolts) and reduced to 230 V near the customer by transformers. The 2024 HL marking scheme answer: high voltage means low current and therefore less energy (heat) loss. The 2015 HL marking scheme: low voltage means a large current and more heat lost.
- [ ] L6 Why not just use thicker cables to reduce R? Thicker cables are heavier and more expensive, need stronger pylons and more material; the better option is to raise the voltage with transformers, and the cost of a transformer is small compared to the savings.
- [ ] L7 Why not use a very high voltage always? Higher voltages need larger insulators, taller pylons and greater clearance from the ground, are more dangerous, and cost more; so the grid uses a range of voltages. The balance is between the cost of the losses and the cost of the equipment.
- [ ] L8 Calculation method (one step per line): (1) find the current from I = P/V; (2) find the power loss from P_loss = I²R; (3) find the percentage lost = P_loss ÷ P × 100; (4) compare for the second voltage and say how much is saved.
- [ ] L9 Other losses besides the heating of the cables: energy lost as heat in the transformers (see "Transformers"), and the energy lost in the generation itself (a power station that burns fuel wastes a large part of the fuel's energy as heat, see the heat chapter's efficiency). No figures are given for any of these.
- [ ] L10 Edison v Tesla (the 2019 HL passage): the "current war" was about whether a.c. or d.c. should be used. Edison claimed d.c. was safer because it was transmitted at a lower voltage; a.c. won because its voltage can be changed with transformers, so it could be transmitted at high voltage with lower losses and then reduced for use at home. Mention only if the notes have space.

Research on transmission losses (secondary sources; one Research block)
- [ ] R1 The question: why are there losses in the National Grid, and how are they reduced?
- [ ] R2 Kinds of source: EirGrid and ESB Networks publications and websites (the operators), the Commission for Regulation of Utilities (CRU), SEAI (Sustainable Energy Authority of Ireland) energy statistics, a university or an engineering body's educational material. Judging them: an operator's page tells how the system works but may promote itself; a regulator or SEAI gives data; compare two sources; check the date, because figures change.
- [ ] R3 Key physics: P_loss = I²R; I = P/V; so higher voltage, lower current, lower loss (L1 to L5).
- [ ] R4 Evidence on each side: for high voltage: much lower losses for the same power; against: the cost of larger insulators and pylons, the need for step-up and step-down transformers, land use and visual impact of large pylons, and public concern about overhead lines (so some lines are placed underground, which costs more).
- [ ] R5 Ways of reducing losses: raise the voltage; use cables of a lower resistance (thicker, or a material of lower resistivity); shorten the distance by generating closer to the point of use (e.g. local solar or wind); use transformers with a high efficiency.
- [ ] R6 A justified conclusion: the main reason for a high-voltage grid is that it greatly reduces I²R losses; the remaining losses can only be reduced by cost-effective measures and are accepted as part of the cost of delivering electricity.

Issues in generation and distribution (secondary sources; one Research block, then blocks for the issues)
- [ ] G1 The question: what are the advantages and disadvantages of the different ways of generating electricity, and what issues arise in distributing it? The conclusion must be justified with evidence.
- [ ] G2 Source types and how to judge them (as R2); name EirGrid, SEAI, the CSO and the CRU as the Irish bodies; for the mix of sources use an official, dated report.
- [ ] G3 Fossil-fuel power stations (gas, coal, oil, peat): the fuel is burned to make steam to turn a turbine; the output is controllable (can be turned up when needed), but burning fuel releases carbon dioxide, a greenhouse gas that contributes to climate change; the fuel is a finite resource and imported fuel means a dependence on other countries.
- [ ] G4 Renewable sources: wind, solar, hydroelectric (and tidal and wave): no carbon dioxide is released while generating and the energy source is not used up; but the output depends on the weather or the time of day (intermittency), the energy density is lower so large areas of land or sea are used, and building them has a cost and environmental impact.
- [ ] G5 Wind (a major renewable source of electricity in Ireland): output varies with the wind speed, from nothing to a maximum; it can be too high when demand is low or fall to near zero when demand is high; wind farms on land and at sea are used.
- [ ] G6 Hydroelectric: water falling through a turbine; reliable and fast to start, but needs a suitable river and reservoir, and has a local environmental effect.
- [ ] G7 Solar photovoltaic: converts light directly to electricity (the photoelectric effect is in the atomic physics chapter); output is zero at night and low in winter, so in Ireland solar is less productive than in sunnier countries.
- [ ] G8 Intermittency: renewable output can't be controlled to match demand; to keep supply equal to demand the grid needs backup generation, storage, flexible demand (e.g. using electricity when plentiful) and connections to other grids.
- [ ] G9 Storage: pumped storage (water pumped uphill to a reservoir when electricity is surplus and released through turbines when it is needed; an Irish example: Turlough Hill in County Wicklow) and batteries; storage turns surplus into stored energy and returns it later, but not all of it is returned (efficiency below 100%).
- [ ] G10 Interconnectors: cables that link the Irish grid to other grids so that electricity can be imported when supply is short and exported when there is a surplus. Irish examples: the East West Interconnector (Ireland and Wales) and the Moyle Interconnector (Northern Ireland and Scotland).
- [ ] G11 Distribution issues: the grid must be able to carry power from where it is generated (often windy coasts) to where it is used (cities and industry), which needs new lines; overhead lines or underground cables (cost, visual impact, public acceptance); grid capacity for new demand (electric vehicles, heat pumps, data centres); and security of supply (the system must keep supplying when a power station or line fails).
- [ ] G12 Nuclear fission is another way to boil water for a turbine with no carbon dioxide emitted in generating; its issues (radioactive waste, safety, cost) are discussed in the nuclear chapter; Ireland has no nuclear power station.
- [ ] G13 A justified conclusion format: state a view (e.g. a mix of sources with storage and interconnection is needed), give two pieces of evidence for it, one counter-point, and say what further data would settle it.

## 2. Checked facts and examples

| Item | Fact |
|---|---|
| L1, L3, L4 | P_loss = I²R; P = VI; P_loss = (P/V)²R. |
| L4, L8 | Worked (sample data, not a real line): 100 MW (1.00 × 10⁸ W) is sent along a line of total resistance 10 Ω. At 100 kV (1.00 × 10⁵ V): I = 1.00 × 10⁸ ÷ 1.00 × 10⁵ = 1000 A; P_loss = 1000² × 10 = 1.0 × 10⁷ W = 10 MW, which is 10% of the power. At 400 kV: I = 1.00 × 10⁸ ÷ 4.00 × 10⁵ = 250 A; P_loss = 250² × 10 = 6.25 × 10⁵ W = 0.63 MW, which is 0.63% of the power. The voltage is four times larger, so the loss is 16 times smaller. |
| L5 | The 2024 HL paper gives about 300 kV for transmission and 230 V for homes; the home supply is 230 V. |
| N6 | EirGrid operates the Irish transmission system; ESB Networks operates the distribution system. |
| N5 | The grid frequency in Ireland is 50 Hz. |
| N3 | Transmission voltage levels in the Irish grid are 400 kV, 220 kV and 110 kV (EirGrid). |
| G9 | Turlough Hill, Co. Wicklow, is a pumped-storage station. No checked output, capacity or year. Do not give one. |
| G10 | East West Interconnector (Ireland–Wales); Moyle Interconnector (Northern Ireland–Scotland). No checked capacity, length or year. Do not give any. |
| G5 | Wind is a major renewable source of electricity in Ireland; do not say it is the largest or give a rank. No checked percentage or capacity. Do not give one. |
| G6 | Ardnacrusha, on the River Shannon, is an Irish hydroelectric station. No checked output or year. Do not give one. |
| G3 to G13 | No checked figure for the current mix of generation in Ireland (the shares of gas, wind, coal, peat, hydro, solar, imports), the amount of CO₂ emitted per unit of electricity, the cost of any source, or the percentage lost in the Irish grid. Do not give any; if the notes mention these, they say "check the latest report from EirGrid or SEAI" and give no number. |
| All | No checked example of the proportion of energy lost in transmission in Ireland. Do not give one. |

## 3. Traps

- The loss is **I²R**, so the current matters, not the voltage on its own. The reasoning is: high V gives low I (for a given power), low I gives low I²R. Writing P = V²/R for the loss is wrong here (V in that formula would be the voltage across the cable, not the transmission voltage).
- High voltage does **not** reduce the resistance of the cables, and it doesn't reduce the power that the customer receives; it reduces the current.
- "Higher voltage means more power" and "high voltage is used because it is safer" are wrong; the grid is high voltage to reduce losses and is dangerous (clearances and insulators).
- A transformer changes a.c. voltage only: the high-voltage grid relies on a.c. (see "Transformers"). Don't say a transformer "boosts power".
- Don't say renewables "make no impact": they have environmental and cost effects, and intermittency is a real issue. Don't say fossil fuels are "unreliable": the issue is carbon dioxide and imported fuel. Keep both sides in an evaluation.
- Don't state shares, capacities, costs or carbon figures without a checked source and period.
- Intermittency is about **output varying with the weather or time of day**, not about the machinery failing.
- Efficiency of a storage system is below 100%: stored energy is not all returned.
- Fission and fusion (the nuclear chapter) and the photoelectric effect (the atomic physics chapter) are taught in their own chapters; here only name them as sources.
- The old syllabus teaching of the National Grid, wiring and ring circuits is not on the specification (ring circuits, bonding and plugs are in the off-spec list). Household wiring is in the electricity chapters.

## 4. What exams ask (previous-syllabus papers; topics still on the 2025 specification)

- Why high voltages are used to transmit electricity: 2015 HL (why low voltage is inefficient: large current, more heat lost, 4 + 3 marks), 2019 HL (explain why the transmission of electricity using low voltage is not economical, 7 marks), 2024 HL Q9(c)(i) (explain why high voltages are used, 6 marks: high voltage means low current, therefore less energy or heat loss). Answers needed: the link from voltage to current to heat loss; the marks were not awarded for "safer".
- Name the device that reduces the voltage from the grid voltage to 230 V (2019 HL part (b); 2024 HL Q9(c)(ii): a transformer, 4 marks).
- The 2019 HL passage on the "current war" between Tesla and Edison, used to set the transmission questions; the 2025 HL passage on Faraday says a.c. could be transmitted more efficiently because its voltage can easily be changed.
- Generation questions before 2027 were on the generator itself (a.c. generator diagram and energy change, 2025 HL Q12(b)) and the Ordinary Level mentioned a generator in 2025. The remaining items (renewables, interconnectors, storage, the mix in Ireland) were not asked in the previous syllabus, and the 2025 specification makes them new "investigate using secondary sources" topics.
- 2025 SEC sample papers (physics-exam-info.js): the guide records no sample question on the grid; expect a data-handling question that gives a table or graph from a secondary source and asks for a conclusion or for the loss calculation with P = VI and P = I²R, and evaluation-style questions ("evaluate", "discuss") on the advantages and disadvantages of a generation method.

## 5. Practice questions to write

1. 7 marks: "Explain why electrical energy is transmitted at high voltage in the National Grid and reduced to 230 V before it enters a house. Name the device used." Model answer: L1 to L5, N4 (transformer).
2. 8 marks: "A power station delivers 50 MW through cables of total resistance 8.0 Ω. Calculate the power lost as heat if the power is transmitted at (a) 50 kV, (b) 200 kV. Comment on the difference." Model answer: L8: (a) I = 5.0 × 10⁷ ÷ 5.0 × 10⁴ = 1000 A; loss = 1000² × 8.0 = 8.0 × 10⁶ W = 8.0 MW (16%); (b) I = 5.0 × 10⁷ ÷ 2.0 × 10⁵ = 250 A; loss = 250² × 8.0 = 5.0 × 10⁵ W = 0.50 MW (1.0%); the voltage is four times larger so the loss is 16 times smaller (L4).
3. 8 marks: "Wind farms are a major renewable source of electricity in Ireland. Evaluate the issues that wind power raises for the electricity grid, and describe two ways of dealing with them." Model answer: G4, G5, G8 (intermittency), then two of G9 (storage), G10 (interconnectors), G3 (gas backup) or flexible demand; a conclusion with a stated view (G13). Do not give percentages.
4. 6 marks: "Describe the path of electrical energy from a power station to a house, naming the type of transformer used at each stage." Model answer: N3 and N4: step-up at the power station, step-down at sub-stations and local transformers.
