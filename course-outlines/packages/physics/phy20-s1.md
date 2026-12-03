# Package: phy20-s1 — Doping, the diode and non-ohmic conductors

- **loId:** `phy20-s1` · **chapterId:** `phy20` · **syllabusRef:** 3.3 LA (doping; n-type, p-type, the p-n junction, the depletion layer; non-ohmic conductors: filament bulb, diode); 3.3.3; 3.3.5
- **Syllabus:** 3.3.3 "model the relationship between the current flowing through and the voltage across a diode in forward and reverse bias using primary and secondary data". 3.3.5 "investigate the relationship between current flowing through and the voltage across non-ohmic conductors using primary and secondary data". Learn about: "doping; n-type, p-type and the p-n junction, depletion layer"; "non-ohmic conductors: filament bulb, diode". Normal type (Ordinary and Higher Level); nothing in this subsection is marked [HL]. Outline SimpleStudy cards: Conduction in Semiconductors; The P-N Junction; experiment 24.1 Current and Voltage in a Semiconductor Diode; experiment 23.1 Current and Voltage in a Filament Lamp.
- **Prepared by:** Sonnet, 2026-11-28. This subsection owns: what a semiconductor is and how it conducts (electrons and holes), doping and the two types, the p-n junction and the depletion layer, the diode in forward and reverse bias, the diode I–V investigation (primary and secondary data), the meaning of non-ohmic, the filament bulb and its I–V investigation (primary and secondary data). The thermistor, the LDR, the LED, the transistor, sensor circuits and the real-world uses of semiconductors are in "Transistors and semiconductors in the real world" (the next subsection); here a diode's use is one line. Ohm's law, ohmic conductors, resistance and resistivity are in the notes "Ohm's law, resistivity and temperature"; assume them and say only what is needed. Why a metal's resistance rises with temperature is explained fully here for the filament (it is the exam question) and in general in "Ohm's law, resistivity and temperature". Rectifier circuits, the transistor as an amplifier and logic gates are off the specification: do not teach them.
- **Level:** write as a full investigation (NOTES_STANDARD investigation block) for G1–G9 and E1–E9 (primary data) and as a data-analysis block for H1–H6 (secondary data).

### 1. Must cover

Conductors, insulators and semiconductors
- [ ] A1 A conductor allows current to flow easily (low resistivity, many free charge carriers). An insulator allows almost no current (very high resistivity). A semiconductor is a material whose resistivity lies between those of a good conductor and a good insulator. (assumed for the first two; see "Charge and charging" and "Conductors, insulators and static phenomena")
- [ ] A2 Examples of semiconductors: silicon and germanium. Silicon is the most widely used. Both have four electrons in their outer shell, which each atom shares with four neighbours in a regular crystal.
- [ ] A3 In a pure semiconductor at low temperature nearly all the outer electrons are held in bonds, so there are very few free carriers and it conducts poorly.
- [ ] A4 Heat (or light) can give a bound electron enough energy to break free from its bond. It leaves behind a gap called a hole. Each freed electron makes one electron–hole pair.
- [ ] A5 A hole behaves as a positive charge carrier: a neighbouring bound electron can move into the gap, so the gap moves the opposite way. Charge carriers in a semiconductor are therefore electrons (negative) and holes (positive); in a metal they are electrons only.
- [ ] A6 The resistivity of a semiconductor decreases as its temperature rises (more electron–hole pairs). This is the opposite of a metal, where resistance rises with temperature. (This is the reason a thermistor works; see the next subsection.)
- [ ] A7 One line only: a pure semiconductor is conducting only through the pairs made by heat or light; adding impurities (doping) raises its conductivity far more. The specification does not name "intrinsic" and "extrinsic" conduction, but old papers use the words (pure and doped); give the two meanings in one bullet so a student recognises them.

Doping and the two types
- [ ] B1 Doping is adding a very small amount of a different element (an impurity) to a pure semiconductor crystal to increase its conductivity (decrease its resistivity).
- [ ] B2 n-type: dope with an element with five outer electrons (e.g. phosphorus, arsenic). Four of its electrons bond with the neighbouring silicon atoms; the fifth is only loosely held and is free to move. The extra free electrons are the majority carriers; the few holes made by heat are the minority carriers.
- [ ] B3 p-type: dope with an element with three outer electrons (e.g. boron, aluminium, gallium). It makes only three bonds, leaving one bond with a missing electron, a hole. The extra holes are the majority carriers; the few electrons made by heat are the minority carriers.
- [ ] B4 Both types are electrically neutral overall: a doped atom has equal numbers of protons and electrons. "n" stands for the negative carriers (electrons) and "p" for the positive carriers (holes); it does not mean the material is charged.
- [ ] B5 Diagram: a silicon crystal drawn as a grid of atoms with bonds as pairs of dots; one version with a phosphorus atom and a spare free electron (n-type), one with a boron atom and an empty bond marked as a hole (p-type).

The p-n junction and the depletion layer
- [ ] C1 A p-n junction is where a piece of p-type and a piece of n-type semiconductor meet in one crystal. It is the basic structure of a diode.
- [ ] C2 Formation: electrons from the n side diffuse across the junction into the p side and combine with holes; holes from the p side diffuse across and combine with electrons. (Free carriers move from where there are many to where there are few.)
- [ ] C3 Leaving the n side loses its free electrons, which leaves fixed positive (donor) atoms there; on the p side the filled holes leave fixed negative atoms. So near the junction the n side is positively charged and the p side negatively charged; everything further away is neutral.
- [ ] C4 The depletion layer is the thin region either side of the junction that has been emptied of free charge carriers (electrons and holes have combined). It is a poor conductor (high resistance) and acts as an insulating region between the p and n sides.
- [ ] C5 The charged layers set up an electric field across the junction that opposes any further diffusion. The layer stops growing when the field balances the diffusion. This field means a minimum voltage (the junction voltage) is needed to push carriers across.
- [ ] C6 Diagram: a p-n junction with the p region on the left and the n region on the right, a shaded depletion layer in the middle, minus signs on the p side of the layer, plus signs on the n side of the layer, the rest of each side labelled neutral, and the direction of the field across the layer.
- [ ] C7 Diagram of the structure of the diode: p-type joined to n-type, with the connection to p called the anode and the connection to n called the cathode.

The diode in forward and reverse bias
- [ ] D1 A diode is a component that conducts well in one direction and hardly at all in the other. Circuit symbol: a triangle with a bar at its tip; the triangle points in the direction of conventional current in forward bias. Anode is the p side (triangle), cathode the n side (bar).
- [ ] D2 Forward bias: the anode (p side) is connected to the positive terminal of the supply and the cathode to the negative. The applied voltage opposes the field across the junction; the depletion layer becomes narrower. (Carriers are pushed towards the junction.)
- [ ] D3 Below the junction voltage the current is almost zero. Once the applied voltage reaches the junction voltage, the depletion layer is effectively removed, carriers cross the junction freely, and the current rises very steeply for a small further increase in voltage. For silicon the junction voltage is a little over half a volt (see Checked facts).
- [ ] D4 Reverse bias: the anode is connected to the negative terminal and the cathode to the positive. The applied voltage adds to the field across the junction; the depletion layer becomes wider; practically no current flows (a very small leakage current, of the order of microamperes or less, because of the few minority carriers).
- [ ] D5 A diode therefore allows current in one direction only (forward) and blocks it in the other. One use: it protects a circuit against a supply connected the wrong way round. Rectification is off the specification (see Traps).
- [ ] D6 I–V graph for a diode (graph block): current I (mA) on the vertical axis, voltage V (V) on the horizontal axis. Forward: flat near zero until the junction voltage, then a curve rising ever more steeply. Reverse: almost no current (a flat line along the voltage axis). Mark the junction voltage on the voltage axis.
- [ ] D7 Ohm's law is not obeyed by a diode, because the graph is not a straight line through the origin; its resistance (V/I) is very large below the junction voltage and falls sharply above it.
- [ ] D8 A protective resistor is put in series with a diode because above the junction voltage the diode's own resistance is tiny; a small rise in supply voltage would send a very large current that overheats and destroys it. The resistor limits the current; the resistance is chosen as R = (supply voltage − junction voltage) ÷ the largest safe current.
- [ ] D9 If the diode is connected the wrong way round in such a circuit (reverse bias) the current is almost zero: the diode blocks it.

Investigation 1 (primary data): current and voltage for a diode
- [ ] E1 The question: how does the current through a diode depend on the voltage across it in forward and in reverse bias, and is Ohm's law obeyed?
- [ ] E2 Apparatus: a d.c. supply (variable, or a fixed supply with a variable resistor to change the voltage across the diode), a silicon diode, a protective resistor in series with it, a milliammeter and a voltmeter, a switch, connecting leads, and a microammeter for reverse bias.
- [ ] E3 Diagram (required) for forward bias: supply, switch, protective resistor and diode in series with the diode's anode on the positive side of the supply, milliammeter in series, voltmeter connected across the diode only. Diagram for reverse bias: the same circuit with the diode reversed, a microammeter replacing the milliammeter, and the voltmeter across the diode and the microammeter together.
- [ ] E4 Method (forward): start at 0 V and raise the voltage in small steps (for example 0.1 V), recording V and I at each; take small steps as the current begins to rise; never let the current exceed the diode's maximum rating (stay within the rating given with the diode).
- [ ] E5 Method (reverse): reverse the diode, replace the milliammeter by a microammeter, move the voltmeter across the diode and microammeter, and remove the protective resistor (the current is tiny, so it is no longer needed). Raise the voltage in steps of a volt or so up to a safe value and record V and I.
- [ ] E6 Why the voltmeter goes across the diode and the microammeter in reverse bias: the reverse current is only microamperes, so the small current taken by the voltmeter would add to what the ammeter reads if the voltmeter were across the diode alone. Putting the voltmeter across both leaves the ammeter reading only the diode's current (the small drop across the microammeter is negligible).
- [ ] E7 Graph: I (vertical) against V (horizontal) for forward bias, a smooth curve; for reverse bias, near-zero current. Read the junction voltage from the point where the curve leaves the axis and begins to rise steeply (an estimate; say how it was found). Calculate V/I at two points to show the resistance is not constant.
- [ ] E8 Conclusion: the curve is not a straight line through the origin, so the diode does not obey Ohm's law; current is almost zero until the junction voltage and rises steeply after it; in reverse bias the current is almost zero.
- [ ] E9 Precautions and errors: do not exceed the maximum current; check the diode's direction before switching on; read meters straight on (parallax); take extra points where the graph is steep; meter zero errors (systematic); resolution of the meter at small currents (random); the diode warms and its readings drift at high current (let it settle or keep readings brief).

Non-ohmic conductors and the filament bulb
- [ ] F1 An ohmic conductor obeys Ohm's law: the current is directly proportional to the voltage (at constant temperature), so the I–V graph is a straight line through the origin and V/I is constant. (assumed from "Ohm's law, resistivity and temperature")
- [ ] F2 A non-ohmic conductor does not obey Ohm's law: its I–V graph is not a straight line through the origin, so V/I (its resistance) changes. The two named on the specification are the filament bulb and the diode.
- [ ] F3 Filament bulb: a thin coil of metal (tungsten) wire heated white-hot by the current. As the voltage rises, the current rises less and less steeply: the graph curves towards the voltage axis. Reversing the supply gives the same shape the other way: the graph is symmetrical about the origin (a bulb works equally in either direction).
- [ ] F4 Explanation (a mechanism, not just "the resistance changes"): increasing the voltage increases the current; the current heats the filament; at higher temperature the metal ions (the lattice) vibrate with larger amplitude; the free electrons collide with them more often and so move less freely (a smaller average drift for the same field); so the resistance rises and the current is smaller than proportionality would give. The number of free electrons does not change much.
- [ ] F5 Resistance at any point is V/I (use the point's own values). It is not the gradient of the I–V graph. For the bulb the resistance at higher voltage is bigger than at lower voltage. At low voltage the filament is nearly cold and the graph is nearly straight, so the bulb is nearly ohmic there.
- [ ] F6 Contrast with the diode: the bulb's graph is a curve through the origin that flattens (resistance rises with current); the diode's graph has almost no current at first and then rises steeply (resistance falls with voltage). A diode and a bulb are both non-ohmic for different reasons.
- [ ] F7 Other non-ohmic components (one line, no further treatment): thermistor and LDR (see the next subsection). Do not call any component ohmic or non-ohmic unless the package says so.

Investigation 2 (primary data): current and voltage for a filament bulb
- [ ] G1 The question: does a filament bulb obey Ohm's law? How does its resistance change with the voltage across it?
- [ ] G2 Apparatus: a d.c. power supply (variable, or fixed supply with a variable resistor), a filament bulb (rated voltage given), an ammeter, a voltmeter, a switch, leads.
- [ ] G3 Diagram (required): supply, switch, variable resistor (or variable supply) and bulb in series, ammeter in series, voltmeter across the bulb only; label each component.
- [ ] G4 Method: start at 0 V and raise the voltage in steps (for example 1 V) up to the bulb's rated voltage but not above it; at each step wait a few seconds for the filament to reach a steady temperature, then record V and I; repeat the readings, or reduce the voltage again, and compare to check consistency.
- [ ] G5 Extension (optional): reverse the connections to the bulb and repeat to show the I–V graph is symmetrical.
- [ ] G6 Analysis: plot I (vertical) against V (horizontal) and draw a smooth curve; it is not a straight line, so Ohm's law is not obeyed. Calculate R = V/I at each point (use a table); R increases as V increases.
- [ ] G7 Conclusion: the bulb is non-ohmic because the filament's temperature rises with the current, which raises its resistance (F4); quote the resistance at a low and a high voltage from the table.
- [ ] G8 Safety and precautions: do not exceed the rated voltage; the glass and filament get hot, so avoid touching the bulb after use; check the meter polarity and ranges; allow time at each reading.
- [ ] G9 Errors: random: reading the meters, small fluctuations in the supply; systematic: meter zero error, the voltmeter taking a little current; improvement: repeat each reading, use digital meters, allow longer to settle.

Secondary data: analysing data on diodes and bulbs
- [ ] H1 Secondary data are readings taken by someone else. Check the units (mA or A, V), the range and the number of points; do not describe how they were collected.
- [ ] H2 Plot I against V (or read the graph supplied). State whether the points lie on a straight line through the origin; if not, say it is non-ohmic.
- [ ] H3 Calculate V/I at several points in a table (convert mA to A first), and say whether it is constant, rises or falls.
- [ ] H4 For a diode: find the junction voltage (where current begins to rise steeply), state the current in reverse bias, and compare forward resistance below and above the junction voltage.
- [ ] H5 For a bulb: describe how R changes with V and explain it with F4.
- [ ] H6 Write a conclusion that names the component, the evidence (two values from the table or graph) and the reason.

Worked calculations
- [ ] W1 Resistance at a point from a diode data table (E7, D7).
- [ ] W2 Resistance at two points for a filament bulb (G6).
- [ ] W3 Protective resistor for a diode (D8).

### 2. Checked facts and examples

| Item | Fact |
|---|---|
| A2 | Silicon and germanium are semiconductors, each with four outer electrons. |
| B2 | n-type dopants: phosphorus, arsenic (five outer electrons). The 2022 HL marking scheme gives the symbol P ("e.g. adding P"). |
| B3 | p-type dopants: boron, aluminium, gallium (three outer electrons). The 2022 HL marking scheme gives the symbol B ("e.g. adding B"). |
| D3 | Junction voltage for silicon is typically about 0.6 to 0.7 V; for germanium about 0.3 V. In a question or data set use the junction voltage the data show, which may be a little different. |
| D4 | Reverse current for a silicon diode is tiny (microamperes or less); no checked figure. Do not quote a value except from the data set in a question. |
| D8, W3 | Sample data: supply 6.0 V; the diode's voltage stays at about 0.7 V when conducting; the largest safe current is 20 mA. R = (6.0 − 0.7) ÷ 0.020 = 5.3 ÷ 0.020 = 265 Ω. |
| E7, W1 | Sample data, forward-biased silicon diode, V (V) against I (mA): 0→0, 0.2→0, 0.4→0.1, 0.5→0.5, 0.6→3, 0.65→11, 0.70→38. V/I: at 0.5 V, 0.5 ÷ 0.0005 = 1000 Ω; at 0.6 V, 0.6 ÷ 0.003 = 200 Ω; at 0.70 V, 0.70 ÷ 0.038 = 18 Ω. So the resistance falls from 1000 Ω to 18 Ω: not ohmic. The current starts to rise steeply at about 0.5 to 0.6 V; that is the junction voltage estimate for these data. Reverse bias, sample data: 0 to −5 V gives a current below 1 µA. |
| G6, W2 | Sample data, filament bulb, V (V) against I (mA): 1→30, 2→55, 3→76, 4→94, 5→110, 6→124. R = V/I: 33 Ω, 36 Ω, 39 Ω, 43 Ω, 45 Ω, 48 Ω (1 V: 1 ÷ 0.030 = 33.3; 6 V: 6 ÷ 0.124 = 48.4). I ÷ V falls from 30 to 21 mA per volt, so the graph bends towards the voltage axis. |
| F3 | The filament of a filament bulb is tungsten wire. No checked temperature of the filament; say only "white-hot". |

No checked figure for: diode maximum currents, breakdown voltage in reverse bias, the doping fraction of a semiconductor, the temperature of a bulb filament, or the resistivity of any semiconductor. Do not give one.

### 3. Traps

- "Intrinsic" and "extrinsic" are not words the specification uses; the ideas (pure and doped) are covered. Do not build a topic around them.
- Doped semiconductors are neutral, not charged. n-type has extra free electrons, but also extra protons in the dopant nuclei.
- A hole is not a particle; it is the gap where an electron is missing, and behaves as a positive carrier.
- The depletion layer forms by diffusion and recombination, not by an applied voltage; it exists with no battery connected. The n side next to the junction is positive, the p side negative.
- Forward bias is p to positive, n to negative. Students swap them. Remember by the symbol: current flows the way the triangle points.
- In forward bias the diode does not conduct until the junction voltage; "diodes conduct as soon as there is a forward voltage" is wrong.
- Resistance of a non-ohmic component is V/I at a point, not the gradient of the I–V graph.
- Not "the bulb is non-ohmic because it is a bulb": say the temperature rises, the lattice vibrates more, there are more collisions, so the resistance rises.
- Metals and semiconductors move in opposite directions: metal resistance rises with temperature, a semiconductor's falls.
- Rectifiers (half-wave and bridge, with smoothing capacitors) and the diode as part of a power supply are off the specification. Do not teach them; one line on "diodes allow current one way only" is enough. The photodiode, the transistor as an amplifier and the inverter or NOT gate are off the specification.
- Voltmeter in parallel, ammeter in series. In the reverse-bias diode circuit the voltmeter covers the diode and the microammeter (E6).
- Don't name the thermistor, the LDR, the LED or the transistor mechanism in depth here; these are in the next subsection.
- Keep "junction voltage" as the term; the figure depends on the material.

### 4. What exams ask (topics only; previous-syllabus papers, topics still on the specification)

- What a semiconductor is; how doping differs between n-type and p-type; naming a dopant for each (2022 HL Q8; 2016 HL Q8; 2019 HL Q8(b); Ordinary Level 2019 Q5(i), 2021 Q6(j), 2025 Q6(i), 2026 Q6(k): a semiconductor has a resistivity between that of a conductor and an insulator; doping is adding impurities to improve conductivity).
- The depletion layer: what it is, how it forms (electrons and holes migrate and combine), which parts of the junction carry which charge, a labelled diagram (2022 HL Q8; 2016 HL Q8).
- Forward-bias circuit for a diode with the I–V graph and the junction voltage marked; why a resistor is placed in series with a diode; what happens when the battery is reversed (2022 HL Q8; 2016 HL Q8).
- The diode I–V experiment: circuit diagrams for forward and reverse bias, plotting the data, reading the junction voltage, "is Ohm's law obeyed?" (answer no, with the reason: the graph is not a straight line), what changes for reverse bias (microammeter, voltmeter across diode and microammeter, remove the protective resistor) (2019 HL Q4; 2023 HL Q5; 2021 HL Q6(j)).
- Basic structure of a diode (p-type joined to n-type) (2023 HL, long question part (b)(i)).
- Filament bulb: circuit for the I–V experiment, graph, "is Ohm's law obeyed", calculating resistance at two points, why resistance changes with the voltage: temperature rises so resistance rises (2015 HL the second experiment in the resistance question; 2017 HL Q4; 2025 HL Q5; Ordinary Level 2023, a question giving a filament bulb I–V graph, and 2021 Q5(vi)).
- Ordinary Level 2024, long question: semiconductor definition, and a diode and a filament bulb drawn in series.
- Charge carriers in a semiconductor: electrons and holes (2018 HL Q5(h)).
- Not asked any more or off the specification: intrinsic and extrinsic (2016, 2020, 2024 HL), rectifier use and bridge rectifier (2016, 2021, 2023 HL), the transistor amplifier, photodiode (2020, 2021 HL).
- New-format sample papers (2025): Sample 1 Q2(a)(iii) asks for an explanation, with reference to the free electrons in a filament, of why the current is not directly proportional to the voltage; diagrams or words earn marks. No diode question was on the samples. Notes should make the filament explanation a numbered sequence (voltage, current, temperature, lattice, collisions, resistance).

### 5. Practice questions to write

1. 8 marks: "Explain what is meant by doping a semiconductor and how n-type and p-type material differ. Give one dopant for each." Model answer: B1, B2, B3, A5 (carriers), one named dopant each (Checked facts B2, B3).
2. 9 marks: "A p-n junction is formed. Describe how the depletion layer forms and state which regions near the junction are positively charged, which negatively, and which neutral. Draw a labelled diagram." Model answer: C2, C3, C4, C5, C6.
3. 10 marks: "The sample data in Checked facts E7 are for a diode in forward bias. Plot the graph, estimate the junction voltage, calculate the diode's resistance at 0.6 V and at 0.70 V, and state, with a reason, whether Ohm's law is obeyed. Say why a resistor is connected in series with the diode." Model answer: E7, W1, D3, D7, D8.
4. 8 marks: "A student plots current against voltage for a filament bulb and obtains a curve. Draw the circuit used, explain the shape of the graph and calculate the resistance at 2 V and at 6 V from the sample data in Checked facts G6." Model answer: G3, F4, G6 (R = 36 Ω at 2 V, 48 Ω at 6 V).
