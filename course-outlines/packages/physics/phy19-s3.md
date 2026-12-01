# Package: phy19-s3 — Series and parallel circuits

- **loId:** `phy19-s3` · **chapterId:** `phy19` · **syllabusRef:** 3.3.1 (part), 3.3.7, 3.3.8 and the 3.3 "Students learn about" column
- **Syllabus:** 3.3.1 "model … series and parallel circuits" (conservation of charge and energy in a circuit); 3.3.7 "model resistances in series and parallel in electrical circuits using primary and secondary data"; 3.3.8 "use the formulae for resistors in series and parallel". Learn about: "series and parallel circuits: R = R₁ + R₂ + R₃ …; 1/R = 1/R₁ + 1/R₂ + 1/R₃ …". The concepts, the formulae and their use are normal type (Ordinary and Higher Level). **[HL] only:** "derive" the formulae (3.3.8 bold). 3.3.7 is a primary-data investigation (with secondary data): write it as a full investigation.
- **Prepared by:** a higher model, 2026-11-28. Spec wording from the NCCA Physics specification (first examined June 2027). This subsection owns the rules for current and p.d. in series and parallel circuits, the equivalent-resistance formulae and their derivations, mixed networks, and the investigation. Current, p.d., emf, symbols and meters are in "Current, potential difference and emf"; V = IR, resistance and resistivity are in "Ohm's law, resistivity and temperature": assume both. Power in each resistor (P = I²R, P = VI), fuses and the household wiring are in "Electrical energy, power and the heating effect" and "Fuses, circuit breakers and mains safety": for bulb brightness say only "more current through the same bulb makes it brighter". Circuits with a diode, LDR, thermistor or transistor are in "Doping, the diode and non-ohmic conductors" and "Transistors and semiconductors in the real world". Off-spec, not to be taught: the potential divider (a pair of series resistors used to give a chosen output voltage) and potentiometer, the Wheatstone bridge, the metre bridge, internal resistance of a source, Kirchhoff's laws by name.

### 1. Must cover

Series circuits (one block)
- [ ] S1 In a series circuit the components are connected one after another in a single path, so there is only one route for the charge.
- [ ] S2 The current is the same at every point in a series circuit: I = I₁ = I₂ = I₃.
- [ ] S3 The p.d. across the source is shared among the components: V = V₁ + V₂ + V₃. A larger resistance gets a larger share of the p.d. (V = IR with the same I).
- [ ] S4 The total (effective) resistance is the sum: R = R₁ + R₂ + R₃ + … It is bigger than the biggest single resistance. For n equal resistors R each: nR.
- [ ] S5 If one component fails or the switch opens, the single path is broken and the current is zero everywhere.
- [ ] S6 Diagram: a cell with three resistors R₁, R₂, R₃ in a single loop, with an ammeter in the loop and a voltmeter across each resistor and the cell.

Parallel circuits (one block)
- [ ] P1 In a parallel circuit the components are connected on separate branches between the same two points, so charge has more than one route.
- [ ] P2 The p.d. across each branch is the same, and equal to the p.d. across the source: V = V₁ = V₂ = V₃.
- [ ] P3 The current from the source divides between the branches and the branch currents add up: I = I₁ + I₂ + I₃. The branch with the smaller resistance carries the larger current (I = V/R with the same V).
- [ ] P4 The total (effective) resistance is given by 1/R = 1/R₁ + 1/R₂ + 1/R₃ + … It is smaller than the smallest single resistance. Adding another resistor in parallel lowers the total resistance and raises the total current. For n equal resistors R each: R/n.
- [ ] P5 For two resistors only: R = R₁R₂/(R₁ + R₂) (product over sum). It does not work for three or more resistors.
- [ ] P6 If one branch is broken the other branches still work, because each has the full p.d. across it.
- [ ] P7 Diagram: a cell with three resistors on three branches between the same two junctions, with an ammeter in the main wire, an ammeter in each branch and one voltmeter across a branch.

Conservation of charge and energy (one block)
- [ ] C1 Conservation of charge: charge is not made or destroyed. At a junction the total current flowing in equals the total current flowing out (I = I₁ + I₂ in a parallel circuit).
- [ ] C2 Conservation of energy: each coulomb gains energy from the source (emf) and gives up energy in the components (p.d.s) as it goes round a complete loop. Around any loop of a series circuit the p.d.s across the components add up to the emf (V = V₁ + V₂ + V₃).
- [ ] C3 These two ideas give the rules above: C1 gives "currents add in parallel and are the same in series"; C2 gives "p.d.s add in series and are the same across parallel branches".
- [ ] C4 For the parallel branches, each coulomb passes through only one branch, so it gives up the same energy whichever branch it takes: the p.d. across every branch is the same.

Derivation of the series formula (one block, [HL])
- [ ] A1 [HL] Draw a diagram of two resistors R₁ and R₂ in series across a supply, and label the p.d.s V₁ and V₂ and the total V.
- [ ] A2 [HL] Same current I through both (charge is conserved); the total p.d. is the sum of the p.d.s across the resistors (energy is conserved): V = V₁ + V₂.
- [ ] A3 [HL] Use V = IR for each: V₁ = IR₁, V₂ = IR₂, and V = IR for the combination of effective resistance R.
- [ ] A4 [HL] Substitute: IR = IR₁ + IR₂; divide by I: R = R₁ + R₂. For three resistors R = R₁ + R₂ + R₃.

Derivation of the parallel formula (one block, [HL])
- [ ] B1 [HL] Draw a diagram of two resistors R₁ and R₂ in parallel across a supply, with the currents I₁ and I₂ in the branches and I in the main wire.
- [ ] B2 [HL] The p.d. V is the same across both branches (energy is conserved); the current divides: I = I₁ + I₂ (charge is conserved).
- [ ] B3 [HL] Use I = V/R for each: I₁ = V/R₁, I₂ = V/R₂, and I = V/R for the combination.
- [ ] B4 [HL] Substitute: V/R = V/R₁ + V/R₂; divide by V: 1/R = 1/R₁ + 1/R₂. For three resistors 1/R = 1/R₁ + 1/R₂ + 1/R₃.
- [ ] B5 [HL] Marks in past schemes: a labelled diagram, the current relationship, the substitution of V/R, and the final line (about 3 marks each).

Calculating equivalent resistance (one block)
- [ ] K1 Series: add the resistances. Parallel: add the reciprocals, then invert the answer (the common error is stopping at 1/R).
- [ ] K2 Check the answer: a series total is bigger than the largest resistor; a parallel total is smaller than the smallest.
- [ ] K3 Method for a network: work from the inside out, replacing each parallel group by its equivalent resistance, then add the series resistances.
- [ ] K4 Unit conversions: kΩ to Ω before adding. A very large resistance in parallel with a small one has almost no effect on the total (a voltmeter, 20 000 Ω, in parallel with a 2.5 Ω coil gives 2.5 Ω to 2 s.f.).
- [ ] K5 Worked examples in "Checked facts": two resistors in series and in parallel, three in parallel, and the check that R_T is below the smallest.

Mixed networks (one block)
- [ ] M1 Method: (1) replace parallel groups by single resistors; (2) add the series resistances to get the total R; (3) find the total current I = V/R; (4) find the p.d. across each series part with V = IR, and the p.d. across a parallel group with V = I × R(group); (5) find each branch current with I = V/R using that p.d.; (6) check the branch currents add to the total.
- [ ] M2 The p.d. across the parallel group equals the p.d. across each branch in it; the p.d.s across the parts in series add up to the supply p.d.
- [ ] M3 Worked example in "Checked facts" (supply, a series resistor and a parallel pair).
- [ ] M4 Diagram: a supply with a resistor in series with a pair of resistors in parallel; label the junctions X and Y, the total current I, the branch currents and the p.d. across the pair.

Changing a circuit (one block)
- [ ] G1 Opening a switch in a parallel branch removes that branch: the total resistance rises, the total current falls, and the p.d. across a series resistor falls, so the p.d. across the remaining parallel part rises. (Worked example in "Checked facts".)
- [ ] G2 Opening a switch in a series path stops the current in every component.
- [ ] G3 Bulb brightness: for identical bulbs, the bulb carrying more current is brighter. In a circuit of one bulb in series with two identical bulbs in parallel, the single bulb carries the full current and the other two half each, so the single bulb is brightest and the pair are equal and dimmer.
- [ ] G4 Removing one identical bulb from a series string puts them all out; removing one from a parallel arrangement leaves the others at the same brightness.
- [ ] G5 Why household appliances are wired in parallel: each gets the full supply p.d. and can be switched on and off independently. (The mains wiring itself is in "Fuses, circuit breakers and mains safety".)
- [ ] G6 Adding more appliances in parallel increases the total current from the supply (the total resistance falls).

Investigation: model resistors in series and parallel with primary data (one block, "Investigation" type, 3.3.7)
- [ ] I1 Question: does the equivalent resistance of resistors in series and in parallel agree with R = R₁ + R₂ and 1/R = 1/R₁ + 1/R₂?
- [ ] I2 Apparatus: at least two fixed resistors of different known values (for example 10 Ω and 22 Ω), an ohmmeter (or multimeter) and, for the second method, a d.c. supply, ammeter, voltmeter and leads.
- [ ] I3 Method A (ohmmeter): measure each resistor alone; connect them in series and measure the total; connect them in parallel and measure the total; repeat with a third resistor added; record all values.
- [ ] I4 Method B (V and I): connect the combination to a low-voltage supply with an ammeter in series and a voltmeter across the combination; read V and I; calculate R = V/I; repeat at two or three p.d.s. In the series circuit also read the p.d. across each resistor and in the parallel circuit the current in each branch, to test V = V₁ + V₂ and I = I₁ + I₂.
- [ ] I5 Variables: independent variable, the arrangement and the resistors used; dependent variable, the measured total resistance; controlled variables, the temperature (small currents) and the same meter.
- [ ] I6 Analysis: calculate the predicted R from the formula and compare with the measured value; agreement within the resistors' tolerance (a few per cent, shown by the coloured band) verifies the formulae. A graph can also be plotted of measured R against predicted R, a straight line of gradient 1 through the origin.
- [ ] I7 Safety: low voltage; don't exceed the resistors' current rating; resistors may become warm.
- [ ] I8 Sources of error: resistor tolerance (the labelled value is only approximate, so measure each one first); contact resistance at clips and joints; the ohmmeter's zero error and its range; heating of resistors (a small error from using a larger current); reading meters at an angle (parallax).
- [ ] I9 Diagram: two circuits side by side: (a) two resistors in series and (b) two resistors in parallel, each connected to an ohmmeter (or a supply with an ammeter in series and a voltmeter across the combination). Label every part.

Investigation: model resistors in series and parallel with secondary data (one block, 3.3.7)
- [ ] J1 Given a table of individual resistances and measured totals for series and parallel arrangements, calculate each predicted total and the difference between measured and predicted values (as a percentage).
- [ ] J2 Conclusion: if the differences lie within the quoted tolerance, the data support the formulae. A systematic difference (always bigger or always smaller) suggests contact resistance or meter error.
- [ ] J3 Evaluate: how many arrangements, how the resistors were measured, whether the tolerance is stated, and the precision of the meter.

### 2. Checked facts and examples

| Item | Fact |
|---|---|
| S4, K5 | Worked example (sample data), resistors of 5 Ω and 20 Ω. Series: R = 5 + 20 = 25 Ω. Parallel: 1/R = 1/5 + 1/20 = 5/20, so R = 4.0 Ω (or 5 × 20/25 = 4.0 Ω). With 10 V across the parallel pair: I₁ = 10/5 = 2.0 A; I₂ = 10/20 = 0.50 A; total 2.5 A; check R = 10/2.5 = 4.0 Ω. |
| P4, K5 | Three resistors 4 Ω, 6 Ω and 12 Ω in parallel: 1/R = 1/4 + 1/6 + 1/12 = 3/12 + 2/12 + 1/12 = 6/12, so R = 2.0 Ω, smaller than 4 Ω. |
| S2, S3 | Worked example (sample data): 10 Ω and 20 Ω in series across 6.0 V. R = 30 Ω; I = 6.0/30 = 0.20 A in both; V₁ = 0.20 × 10 = 2.0 V; V₂ = 0.20 × 20 = 4.0 V; total 6.0 V. |
| P2, P3 | Worked example (sample data): 6 Ω and 12 Ω in parallel across 12 V. I₁ = 12/6 = 2.0 A; I₂ = 12/12 = 1.0 A; I = 3.0 A; R = 12/3.0 = 4.0 Ω (and 6 × 12/18 = 4.0 Ω). |
| M1, M3 | Worked example (sample data): an 18 V supply, a 5 Ω resistor in series with a 20 Ω and a 5 Ω resistor in parallel. Parallel pair: 20 × 5/25 = 4.0 Ω. Total R = 5 + 4 = 9.0 Ω. I = 18/9.0 = 2.0 A. P.d. across the series 5 Ω: 2.0 × 5 = 10 V. P.d. across the pair: 2.0 × 4.0 = 8.0 V (check 10 + 8 = 18 V). Branch currents: 8.0/20 = 0.40 A and 8.0/5 = 1.6 A (check 0.40 + 1.6 = 2.0 A). |
| G1 | Same circuit with the 5 Ω branch of the pair removed (switch opened): R = 5 + 20 = 25 Ω; I = 18/25 = 0.72 A; p.d. across the series 5 Ω = 3.6 V, so the p.d. across the 20 Ω = 14.4 V (it was 8.0 V before): it rises. |
| K4 | A 2.5 Ω coil in parallel with a 20 000 Ω meter: 1/R = 1/2.5 + 1/20 000 = 0.4000 + 0.00005, so R = 2.5 Ω (2024 OL asked this; the answer rounds to 2.5 Ω). |
| I6, J1 | Worked example, primary or secondary data (sample data), resistors 10 Ω and 22 Ω, measured separately 9.9 Ω and 22.1 Ω. Predicted series: 32.0 Ω; measured 31.8 Ω (difference 0.6%). Predicted parallel: 10 × 22/32 = 6.9 Ω (6.875); measured 6.8 Ω (difference 1.1%). Both are inside a few per cent. Using the separately measured values (9.9 and 22.1) the predictions are 32.0 Ω and 6.84 Ω. |
| G3 | Identical bulbs assumed to have the same resistance; the filament resistance changes with temperature, but the ranking by current still holds. |
| B5 | Derivation marking pattern (2016 HL, 2022 HL, 2023 HL, 2025 HL): diagram, current or p.d. relationship (I = I₁ + I₂ or V = V₁ + V₂), the substitution with V = IR, and the final formula. |

No checked colour-code table for resistors. Do not give band colours or values. No checked tolerance for a named resistor type other than "a few per cent". No checked mains figures in this subsection.

### 3. Traps

- Series: same current, p.d.s add. Parallel: same p.d., currents add. Students reverse these.
- Parallel total: don't forget to invert 1/R at the end. A total of 1/R = 0.25 means R = 4.0 Ω, not 0.25 Ω.
- A parallel total is always smaller than the smallest branch; a series total is bigger than the biggest resistor. Use this to catch errors.
- "Product over sum" only works for two resistors.
- Adding a resistor in parallel lowers the total resistance; adding one in series raises it.
- Current is not used up passing through a resistor; the p.d. across it shows the energy converted. An ammeter before and after a resistor in series reads the same.
- Conservation of energy and charge are the reasons for the rules, not extra formulae. Don't name Kirchhoff's laws; the specification does not.
- Opening a switch in a parallel branch raises the p.d. across the other parallel components only when something in series takes part of the supply p.d.; with no series resistor and an ideal source it stays the same. State the circuit.
- [HL] derive: diagram first; two lines of reasoning (charge, then energy); then the V = IR substitution.
- Don't develop the potential divider: finding the p.d. across one series resistor as a share of the supply with V = IR is fine in a mixed network; the "divider" name and rule V_out = V_in R₂/(R₁ + R₂) are off-spec. (The 2025 HL paper and the SEC samples use a thermistor or LDR in a divider; that is not taught here.)
- Don't teach the Wheatstone bridge or metre bridge (2023 HL deferred asked it).
- Don't teach power calculations in series or parallel circuits (P = I²R): that belongs to "Electrical energy, power and the heating effect".

### 4. What exams ask (topics only)

Past papers are from the previous syllabus (examined to June 2026). Topics still on the 2025 specification:
- Total resistance of two or three resistors in series or parallel and the current or p.d. in the network (2016 OL; 2018 OL (b), series; 2019 OL Q9(b), parallel; 2021 OL (vi)–(viii), three in parallel plus a series resistor; 2022 OL (f), series; 2024 OL (ix); 2025 OL (e), 7 marks; 2026 OL (g); 2015 OL (e); 2016 HL; 2022 HL Q (c)(ii), 12 V with three resistors, current in two of them; 2023 HL (c)(iii); 2025 HL Q11(iii)–(v); 2026 HL (h)). Marks were for the correct formula, the substitution and the answer; a correct equation alone earned partial marks in Ordinary Level.
- Derive the formula for two resistors in parallel (2016 HL, 11 marks; 2022 HL (c)(i), 9 marks; 2022 HL deferred Q11(iii); 2025 HL Q11(ii)) and in series (2023 HL (c)(ii), 16 marks with the parallel part): diagram, I or V relationship, V = IR substitution, final formula (3 marks each).
- Effect of opening a switch on the p.d. across part of a circuit (2025 HL Q11(v): the p.d. across the pair rises).
- Combine with a series coil: current in a coil joined in series with a parallel pair (2016 HL).
- Ordinary Level: identify the arrangement ("the resistors are wired in parallel"), calculate R and the current from V = IR (2019 OL).

New-format sample papers (SEC, April 2025, in `physics-exam-info.js`): Higher Sample 1 Q1(b) has series and parallel networks, an effective-resistance calculation for a mixed network, and "circle the dimmest bulb"; Higher Sample 2 Q6 has two equivalent circuits, six switches and the current through a bulb, and Q6(ii) asks students to derive the equivalent resistance of two resistors in parallel. No marks are published; do not state any. Expect tick-box and ranking parts as well as calculations.

### 5. Practice questions to write

1. 8 marks: "Two resistors of 5 Ω and 20 Ω are connected (a) in series, (b) in parallel, across a 10 V supply. Calculate the total resistance and the total current in each case." Model answer: S4, P4, K1, K2; (a) 25 Ω, 0.40 A; (b) 4.0 Ω, 2.5 A (branch currents 2.0 A and 0.50 A).
2. 9 marks [HL]: "Derive an expression for the effective resistance of two resistors R₁ and R₂ connected in parallel." Model answer: B1–B4; diagram, I = I₁ + I₂, V/R = V/R₁ + V/R₂, 1/R = 1/R₁ + 1/R₂.
3. 9 marks [HL]: "Using a diagram, derive the formula for the effective resistance of two resistors in series." Model answer: A1–A4.
4. 12 marks: "A 24 V supply is connected to a 4 Ω resistor in series with a 6 Ω and a 12 Ω resistor in parallel. Find (a) the total resistance, (b) the total current, (c) the p.d. across the parallel pair, (d) the current in each of the 6 Ω and 12 Ω resistors." Model answer: K3, M1, M2; 6 Ω ∥ 12 Ω = 4 Ω; R = 8 Ω; I = 3.0 A; V = 12 V; 2.0 A and 1.0 A.
5. 6 marks: "Three identical lamps are connected as follows: lamp A is in series with lamps B and C, which are in parallel. Which lamp is brightest? Explain. What happens to lamp B if lamp C is removed?" Model answer: G3, G4, P3; A is brightest because it carries the full current and B and C carry half each. With C removed, A and B are in series and carry the same current: B gets brighter (its current rises) and A gets dimmer (the total resistance rises, so A's current falls by a quarter, from 2/3 to 1/2 of V/R).
7. 6 marks (secondary data): "A student measured two resistors separately as 33 Ω and 47 Ω. In series the total measured was 79.6 Ω, and in parallel 19.3 Ω. Do these data support the formulae?" Model answer: J1–J2; series prediction 80 Ω (0.5% difference); parallel prediction 33 × 47/80 = 19.4 Ω (0.5% difference); yes, within the tolerance.
