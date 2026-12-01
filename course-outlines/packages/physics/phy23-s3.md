# Package: phy23-s3 — Transformers

- **loId:** `phy23-s3` · **chapterId:** `phy23` · **syllabusRef:** 3.6.2 (model transformers), 3.6.4; 3.6 LA (mutual inductance in transformers; V_s/V_p = N_s/N_p; I_pV_p = I_sV_s)
- **Syllabus:** 3.6.2 "model … transformers"; 3.6.4 "solve problems involving the efficiency of transformers". Learn about: "mutual inductance in transformers", Vs/Vp = Ns/Np and IpVp = IsVs. All in normal type (Ordinary and Higher Level).
- **Prepared by:** Sonnet, 2026-11-28. This subsection owns the structure and action of a transformer, mutual inductance (as it applies to transformers), the turns-ratio equation, the power equation, step-up and step-down, and efficiency problems. Induction itself (flux, Faraday's and Lenz's laws) is in "Flux and the laws of induction", used here as assumed knowledge. a.c., peak and r.m.s. values are in "Generators, alternating current and uses of induction". Efficiency as a general idea (useful output ÷ input × 100) is taught in the heat chapter; restate the definition in one line only. Why electricity is transmitted at high voltage, the National Grid and the I²R loss calculation are in "Generation and the National Grid". Self-induction, the induction coil and the rectifier are NOT on the specification (see Traps).

## 1. Must cover

What a transformer is (one block)
- [ ] T1 A transformer is a device that changes the size of an alternating voltage (and current) using electromagnetic induction. It has no moving parts.
- [ ] T2 Construction (Diagram): two coils of insulated wire, the primary coil (connected to the a.c. input) and the secondary coil (connected to the load, the output), wound on a common core of laminated soft iron. Label primary coil, secondary coil, iron core, input voltage V_p and output voltage V_s, and the number of turns N_p and N_s.
- [ ] T3 The core links the two coils magnetically so that almost all the magnetic flux made by the primary passes through the secondary. Soft iron is used because it is easily magnetised and demagnetised; the core is made from thin laminated sheets (insulated from each other) to reduce energy loss (see L2).
- [ ] T4 The two coils are not connected electrically; energy passes between them only through the changing magnetic field.

How a transformer works: mutual inductance (one block)
- [ ] M1 An alternating current in the primary coil makes a magnetic field that is continually changing in size and direction. The soft iron core carries this changing magnetic flux through the secondary coil.
- [ ] M2 By Faraday's law, the changing flux induces an alternating emf in the secondary coil. This is called mutual inductance: a changing current in one coil induces an emf in a neighbouring coil.
- [ ] M3 The induced emf is greater when the secondary has more turns (each turn has the same flux change, and the emf is proportional to the number of turns).
- [ ] M4 A transformer does not work with direct current: a steady d.c. in the primary gives a constant magnetic field, so there is no changing flux through the secondary and no emf is induced (only a brief emf when the d.c. is switched on or off).
- [ ] M5 A transformer changes voltages without changing the frequency of the a.c.: the output has the same frequency as the input.

The turns-ratio equation (one block for the statement, one for the use, one for step-up and step-down)
- [ ] R1 Vs/Vp = Ns/Np, where V_p and V_s are the primary and secondary voltages and N_p and N_s are the numbers of turns on the primary and secondary coils. The voltage ratio is the same as the turns ratio.
- [ ] R2 Step-up transformer: N_s > N_p, so V_s > V_p (the voltage is increased). Step-down transformer: N_s < N_p, so V_s < V_p (the voltage is decreased).
- [ ] R3 Use: V_s = V_p × N_s/N_p, N_s = N_p × V_s/V_p, and so on; the voltages are both r.m.s. (or both peak) values. State the turns ratio as N_p : N_s (e.g. 20 : 1 for a transformer that cuts the voltage to one twentieth).
- [ ] R4 Uses: step-down in a phone charger (230 V to a low voltage) and a doorbell; step-down at an electricity sub-station that brings the voltage down to 230 V for homes; step-up at a power station to raise the voltage for transmission.

Power and current in a transformer (one block)
- [ ] P1 For an ideal transformer (no energy losses), the power in the secondary equals the power in the primary: I_pV_p = I_sV_s (power = voltage × current).
- [ ] P2 So a transformer that steps the voltage up steps the current down by the same factor, and one that steps the voltage down steps the current up: I_s/I_p = V_p/V_s = N_p/N_s.
- [ ] P3 A transformer does not create energy: a step-up transformer gives a larger voltage but a smaller current, not more power.
- [ ] P4 Why the thick/thin wires: the coil carrying the larger current is wound from thicker wire (a lower resistance, to limit heating).

Efficiency (one block for definition, one for losses, one for calculations)
- [ ] E1 (assumed) Efficiency = (useful power output ÷ power input) × 100%. For a transformer: efficiency = (I_sV_s)/(I_pV_p) × 100%. An ideal transformer has an efficiency of 100%; a real transformer has an efficiency below 100%.
- [ ] E2 Power lost in a transformer = power input − power output (the energy goes to heat).
- [ ] E3 Reasons for energy loss in a real transformer: the resistance of the copper coils produces heat (I²R loss; reduced by using thick wire); currents are induced in the iron core itself (eddy currents), which produce heat (reduced by using a laminated core); energy is used to magnetise and demagnetise the core every cycle, which is why soft iron is used; not all of the flux from the primary passes through the secondary (flux leakage; reduced by winding the coils on the same core).
- [ ] E4 Transformers are very efficient (most of the input power appears at the output); the large transformers in the grid are the most efficient. No figure is to be given (see Checked facts).
- [ ] E5 Calculation method (one step per line): (1) the input power P_in = I_pV_p; (2) the output power P_out = I_sV_s; (3) efficiency = P_out ÷ P_in × 100; (4) power lost = P_in − P_out. A problem may give a power and a voltage instead of a current (I = P/V).
- [ ] E6 A problem that gives the efficiency can be reversed to find the output current or the input current: I_s = (efficiency/100 × I_pV_p) ÷ V_s.
- [ ] E7 In problems with the ideal equation V_s/V_p = N_s/N_p the voltage ratio is assumed to hold even when the efficiency is below 100% (the voltage ratio depends on the turns; only the currents and powers are changed by losses). Say so in one line.

Applications of transformers (one block)
- [ ] A1 Mobile phone charger (and laptop charger): steps down the 230 V mains to a much lower a.c. voltage; the electronics then convert it to d.c. (2015 OL: the purpose of a transformer in a charger is to change the voltage).
- [ ] A2 Sub-stations and pole transformers: reduce the high voltage of the grid to 230 V for houses (details in "Generation and the National Grid").
- [ ] A3 Step-up transformers at power stations raise the voltage so that the current in the transmission lines is small and less energy is lost as heat in the cables (explained fully in "Generation and the National Grid").
- [ ] A4 A transformer only works on a.c.: devices that need d.c. (a phone) have the transformer followed by other electronics.

## 2. Checked facts and examples

| Item | Fact |
|---|---|
| R1, P1 | V_s/V_p = N_s/N_p; I_pV_p = I_sV_s (as printed in the specification). |
| R3 | Worked (sample data): primary 500 turns, secondary 100 turns, V_p = 230 V: V_s = 230 × 100 ÷ 500 = 46 V (a step-down transformer). |
| R3 | Worked (sample data): primary 100 turns, secondary 2000 turns, V_p = 12 V: V_s = 12 × 2000 ÷ 100 = 240 V (a step-up transformer). |
| R3 | Worked (sample data): to change 230 V to 11.5 V the turns ratio N_p : N_s = 230 ÷ 11.5 = 20 : 1. |
| P2 | Worked (sample data): an ideal step-down transformer with V_p = 230 V and I_p = 0.50 A has output voltage 23 V; I_s = 230 × 0.50 ÷ 23 = 5.0 A. |
| E5 | Worked (sample data): a charger takes 0.20 A at 230 V and delivers 8.0 A at 5.0 V. P_in = 230 × 0.20 = 46 W; P_out = 5.0 × 8.0 = 40 W; efficiency = 40 ÷ 46 × 100 = 87%; power lost = 46 − 40 = 6 W. |
| E6 | Worked (sample data): a transformer takes 10 A at 230 V and is 95% efficient; output power = 0.95 × 2300 = 2185 W (about 2.2 × 10³ W); with V_s = 23 V, I_s = 2185 ÷ 23 = 95 A. |
| M4 | The 2015 HL and 2025 HL marking schemes give the reason a transformer doesn't work with d.c.: no changing current, so no changing magnetic flux. |
| R2 | The 2025 HL step-down example (345 kV to 230 V) has a turns ratio N_p : N_s of 1500 : 1 (345 000 ÷ 230 = 1500). The marking scheme awarded the formula, then the ratio. |
| E4 | No checked figure for the efficiency of any real transformer (phone charger or grid). Do not give one. |
| All | Irish mains is 230 V, 50 Hz a.c. No checked figure for turns numbers of real transformers. Do not give any. |

## 3. Traps

- **N and V go together**, not N and I: V_s/V_p = N_s/N_p; the current ratio is the inverse, I_s/I_p = N_p/N_s. Writing V_s/V_p = N_p/N_s is the usual slip.
- A step-up transformer doesn't give more power. The voltage goes up and the current goes down. Efficiency can't be greater than 100%.
- The transformer needs a **changing** current: it doesn't work with d.c. (a battery). The reason is "no changing flux", not just "d.c. doesn't change direction".
- Don't say the two coils are connected by the iron core electrically; the core carries the magnetic flux only.
- The core is **laminated** to reduce eddy currents, and made of **soft** iron so that it can be magnetised and demagnetised easily. Don't swap them: hard steel would keep its magnetism and waste energy.
- The efficiency formula needs powers (VI), not just voltages: 95% efficient doesn't mean the output voltage is 95% of the ideal one.
- In efficiency problems use primary and secondary values consistently; don't mix the primary voltage with the secondary current.
- Frequency doesn't change in a transformer.
- Self-induction, the induction coil, the rectifier and a transformer's inductance calculations are not on the specification; "mutual inductance" is only the induction of a voltage in the secondary by the primary. Eddy currents are named only as a reason for loss in the core, as in E3; don't develop them as a topic.
- Efficiency as a general concept is in the heat chapter; the I²R heating of the grid cables is in "Generation and the National Grid".

## 4. What exams ask (previous-syllabus papers; topics still on the 2025 specification)

- The purpose of a transformer in a charger (2015 OL: it changes the voltage, 7 marks; partial answer referring to voltage earned 4).
- Turns-ratio calculations, almost every year at Ordinary Level: 2016 OL (150 primary turns, 3000 secondary turns, 12 V: step-up, correct equation earned partial marks), 2025 OL (200 and 50 turns, 230 V input, 6 marks, partial answer 3); and for Higher Level 2025 HL Q13(vi)(a) (a step-down from kilovolts to 230 V: state the ratio of turns, 5 marks). Answer: use V_s/V_p = N_s/N_p then give the ratio or output voltage with a unit.
- Why a transformer doesn't work with direct current (2015 HL, 4 + 3 marks; 2025 HL Q13(vi)(b), 2 marks): no changing current, no changing magnetic field or flux.
- Name the device used to reduce a.c. voltage (2019 HL: a transformer, 4 marks; 2024 HL Q9(c)(ii): a device to reduce 300 kV to 230 V, 4 marks).
- State one use of a transformer (2025 OL, 4 marks: a charger or a sub-station).
- Sketch of an a.c. graph with a transformer question (2025 OL), related to the a.c. subsection.
- Efficiency of a transformer: no old paper set a transformer efficiency calculation as such; "solve problems involving the efficiency of transformers" is explicit in 3.6.4, so expect it for the first time in 2027. Expect the shape: data on V and I at both coils, then output power, input power and efficiency.
- 2025 SEC sample papers (physics-exam-info.js): the guide records no transformer question; expect numerical problems using both equations and efficiency, and short-answer questions on step-up and step-down uses.

## 5. Practice questions to write

1. 6 marks: "A transformer has 400 turns on its primary coil and 40 turns on its secondary coil. The primary is connected to a 230 V a.c. supply. (a) Is this a step-up or step-down transformer? (b) Calculate the output voltage." Model answer: R2 (step-down); R1 (230 × 40 ÷ 400 = 23 V).
2. 8 marks: "Describe, with the aid of a labelled diagram, how a transformer works. Explain why it will not work with d.c." Model answer: T2 (diagram), M1, M2, M4.
3. 8 marks: "A transformer takes 5.0 A at 230 V. The output is 2300 V and 0.45 A. (a) Calculate the input power. (b) Calculate the output power. (c) Calculate the efficiency. (d) Give two reasons why the efficiency is less than 100%." Model answer: E5 (1150 W; 2300 × 0.45 = 1035 W; 1035 ÷ 1150 × 100 = 90%); E3 (two of: resistance of coils, eddy currents in the core, magnetising the core, flux leakage).
4. 6 marks: "A step-up transformer at a power station changes 20 kV to 400 kV. (a) State the ratio N_s : N_p. (b) Calculate the current in the secondary if the transformer is 100% efficient and the primary current is 5000 A. (c) Explain why a step-up transformer doesn't give more power." Model answer: R1 (400 000 ÷ 20 000 = 20 : 1); P1, P2 (I_s = 5000 × 20 000 ÷ 400 000 = 250 A); P3.
