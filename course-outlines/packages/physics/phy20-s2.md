# Package: phy20-s2 — Transistors and semiconductors in the real world

- **loId:** `phy20-s2` · **chapterId:** `phy20` · **syllabusRef:** 3.3 LA (transistors as switches; LDR, LED, thermistor as circuit components); 3.3.2
- **Syllabus:** 3.3.2 "investigate the use of semiconductors in real-world applications using secondary sources". Learn about: "transistors as switches"; the circuit components "diode, LDR, LED, thermistor, transistor". Normal type (Ordinary and Higher Level); nothing in this subsection is marked [HL]. The specification's strand overview says students "learn to appreciate how their use has revolutionised our lives". Outline SimpleStudy cards: The Light-Emitting Diode (LED); The Transistor; Real-World Applications of Semiconductors.
- **Prepared by:** Sonnet, 2026-11-28. This subsection owns: the thermistor and why its resistance falls as it warms (deferred from "Temperature and thermometers"), the LDR, the LED, the bipolar transistor as a switch, sensor-switch circuits (a transistor driven by a sensor and a fixed resistor), and the research brief on semiconductors in the real world. Doping, the p-n junction, the depletion layer, the diode and non-ohmic conductors are in "Doping, the diode and non-ohmic conductors"; assume them. Series circuits, Ohm's law and resistors in series are in the notes "Series and parallel circuits" and "Ohm's law, resistivity and temperature"; assume them. The experimental method for resistance against temperature belongs to the notes "Ohm's law, resistivity and temperature"; do not repeat it here. The photoelectric effect and photocells belong to the strand 4 notes. Solar irradiance and PV panels as an energy source are in "Solar irradiance"; here the p-n junction in a solar cell is a few lines.
- **Level:** write the thermistor, LDR, LED and transistor items as ordinary explanation blocks with a "Diagram:" bullet for each circuit; write R1–R12 as a research brief (NOTES_STANDARD research block).

### 1. Must cover

The thermistor and why its resistance changes with temperature
- [ ] A1 A thermistor is a resistor made of semiconductor material whose resistance changes significantly with temperature. Circuit symbol: draw it as in the SEC Formulae and Tables booklet (the 2025 sample papers refer students to the booklet's symbol pages); no checked description of it here.
- [ ] A2 The usual type (called an NTC thermistor) has resistance that falls as temperature rises. The graph of resistance (vertical) against temperature (horizontal) falls steeply at low temperature and flattens at high temperature (a curve, not a straight line).
- [ ] A3 Mechanism: a rise in temperature gives more bound electrons enough energy to break free, so the number of electron–hole pairs (charge carriers) increases; more carriers means a larger current for the same voltage, so the resistance falls. Lattice vibrations also increase, but the rise in the number of carriers is the bigger effect in a semiconductor.
- [ ] A4 Contrast with a metal wire or filament: in a metal the number of free electrons hardly changes, the greater lattice vibration causes more collisions, and the resistance rises with temperature.
- [ ] A5 A thermistor whose resistance rises with temperature also exists (a PTC thermistor); a question may ask about one, and a valid reference to it earns credit. The notes should give one line only; the NTC type is the one the course examines.
- [ ] A6 Uses: a thermometer (the property is resistance; sensitivity is large where the graph is steep), thermostats and temperature alarms, and electronic circuits that switch a heater or fan on or off at a set temperature.
- [ ] A7 Read a resistance at a given temperature from the graph, and the reverse.
- [ ] A8 Ohmmeter: an instrument for measuring resistance (a thermistor's resistance can be measured directly with one).

The LDR (light-dependent resistor)
- [ ] B1 An LDR is a resistor made of semiconductor material whose resistance depends on the intensity of light falling on it. Symbol: a resistor rectangle with two arrows pointing at it.
- [ ] B2 Its resistance is high in the dark and falls as the light gets brighter.
- [ ] B3 Mechanism: light gives bound electrons energy to break free, which creates more electron–hole pairs; more carriers means a lower resistance (the same idea as the thermistor, with light rather than heat supplying the energy).
- [ ] B4 Uses: automatic lights (street lights and security lights switch on at dusk), light meters, and light-sensing circuits in alarms.

The LED (light-emitting diode)
- [ ] C1 An LED is a diode that emits light when current flows through it in forward bias. LED stands for light-emitting diode. Symbol: the diode symbol with two arrows pointing away from it.
- [ ] C2 Principle: the LED is a forward-biased p-n junction; electrons from the n side cross the junction and recombine with holes (from the p side), and each recombination releases energy as a photon of light. The colour of the light depends on the semiconductor material.
- [ ] C3 An LED conducts only when forward biased; it must be connected the right way round (anode to the positive side).
- [ ] C4 An LED is damaged by too large a current, so a resistor is always connected in series with it to limit the current. Size the resistor as R = (supply voltage − voltage across the LED) ÷ current wanted.
- [ ] C5 Uses: indicator lights, displays, torches and lamps, and LED lighting in homes. Difference from a photodiode: an LED emits light when forward biased; a photodiode absorbs light and is used in reverse bias (one line only; the photodiode is not otherwise on the specification).
- [ ] C6 LED compared with a filament bulb: an LED converts a larger share of its electrical energy into light and wastes much less as heat, so for the same light it needs much less power; LEDs also last longer. Worked comparison (use the Checked facts table).
- [ ] C7 Cross-cutting themes: Sustainability (lower energy use, less demand on generating stations), Technology (white LED lamps), Health (a much cooler surface than a filament bulb).

The transistor as a switch
- [ ] D1 A transistor is a semiconductor device with three terminals. The type on the course is the bipolar transistor, with three layers n–p–n (n-type, p-type, n-type), called the collector, base and emitter. The symbol has an arrow on the emitter.
- [ ] D2 Diagram of the structure: three layers in a row, n-type (collector), a thin p-type middle layer (base), n-type (emitter), each with a labelled connection.
- [ ] D3 A transistor can act as an electronic switch: a small voltage and current applied at the base controls whether a much larger current flows from the collector to the emitter.
- [ ] D4 When the voltage between the base and the emitter is below about 0.6 V (silicon) the transistor is off: practically no current flows from the collector to the emitter, like an open switch. When the base voltage rises to about 0.6 V or more the transistor is on: current flows from collector to emitter, like a closed switch.
- [ ] D5 So a transistor lets a small, changing input (from a sensor) switch on a separate output circuit (for example an LED or a lamp) that carries a larger current than the sensor circuit.
- [ ] D6 Advantages over a mechanical switch: no moving parts, switches very fast, small, and works automatically from a signal. (The transistor as an amplifier, as an inverter (NOT gate) and in logic gates is off the specification.)
- [ ] D7 Diagram of a basic switching circuit: supply positive → LED and protective resistor in series → collector; emitter → supply negative (0 V); the input voltage is connected to the base.
- [ ] D8 Invention: first demonstrated in 1947; a historical note only (Checked facts).

Sensor circuits: a transistor switched by a thermistor or LDR
- [ ] E1 The input to the base is taken from the junction between two resistors in series across the supply, one of which is the sensor and the other a fixed (or variable) resistor. This is a series circuit: the same current flows through both, so the supply voltage is shared in proportion to their resistances. The component with the larger resistance has the larger share of the voltage.
- [ ] E2 Formula: for two resistors R₁ and R₂ in series across a supply V, V₂ = V × R₂ ÷ (R₁ + R₂), and V₂ ÷ V₁ = R₂ ÷ R₁. (The 2025 sample-paper guide calls this the voltage-divider formula; derive it in two steps from V = IR and the series rule, do not just state it.)
- [ ] E3 The transistor switches on when the voltage across the lower resistor (between the base and the 0 V line) reaches about 0.6 V. The base current is very small, so it is ignored in the calculation.
- [ ] E4 Rule for placing the sensor: the base voltage rises when the lower resistor's resistance increases or the upper resistor's resistance decreases. So to switch on when it is dark, the LDR goes in the lower position (dark → high resistance → high base voltage); to switch on when it is light, in the upper position. To switch on when it is hot, an NTC thermistor goes in the upper position; to switch on when it is cold, in the lower position.
- [ ] E5 Diagram: a light-activated switch: supply positive; fixed resistor above, LDR below; the base connected to the junction between them; transistor collector connected to the supply positive through the LED and its series resistor; emitter to 0 V; voltmeter or "Vbase" marked at the junction.
- [ ] E6 Diagram: a temperature-activated switch: the same circuit with the thermistor in the upper position (switches on when hot, for example a fire or overheating alarm) or in the lower position (switches on when cold).
- [ ] E7 Adjusting the switching point: replace the fixed resistor with a variable resistor; changing its value changes the temperature or light level at which the transistor switches on. A larger upper resistor lowers the base voltage for the same sensor resistance, so the sensor must have a higher resistance to switch the transistor on; to make an NTC thermistor switch on at a higher temperature (lower resistance), reduce the upper resistor.
- [ ] E8 Worked calculations: (a) switch-on resistance of the thermistor for the circuit in Checked facts and which temperatures that corresponds to; (b) finding an LDR resistance from a voltage reading using V₂ ÷ V₁ = R₂ ÷ R₁; (c) the LED series resistor (C4).

Research brief: semiconductors in real-world applications (secondary sources)
- [ ] R1 The question: how have semiconductors changed everyday life, and what are the costs and benefits? Write as a research brief: the question; the sources and how to judge them; the key physics; evidence for and against; a justified conclusion.
- [ ] R2 Judging sources: who wrote it (a manufacturer, a university, a standards body, a news site, an encyclopedia); date and whether it is recent; evidence or numbers given and whether a primary source is named; whether the author sells something; whether two independent sources agree. Name kinds of source, not websites.
- [ ] R3 The key physics underlying every application: a semiconductor's conductivity can be controlled precisely by doping, by voltage (diode, transistor), by light (LDR, solar cell, LED) and by heat (thermistor).
- [ ] R4 Computers and integrated circuits: a transistor is a switch (D3), and switches are the building blocks of digital circuits; an integrated circuit (a chip) puts a very large number of transistors on one small piece of silicon, which made computers, phones and the internet small, cheap and fast. No checked count of transistors on any chip: do not give one.
- [ ] R5 LED lighting: an LED lamp uses much less power than a filament bulb for the same light (C6), lasts longer, and gives off far less heat, so it runs much cooler than a filament bulb; so it reduces electricity use; it also allows displays and screens.
- [ ] R6 Solar cells: a solar cell is a large p-n junction; light on the cell frees electron–hole pairs near the junction and the electric field across the depletion layer pushes the electrons to the n side and the holes to the p side, so a voltage appears across the cell and it can drive a current. It converts light directly to electrical energy, with no moving parts and no emissions in use.
- [ ] R7 Sensors: thermistors (temperature) and LDRs (light) are used in thermostats, fire and frost alarms, automatic lights, and digital cameras and medical equipment.
- [ ] R8 Phone chargers and power supplies: diodes inside them let current pass one way (one line only, no circuits).
- [ ] R9 Evidence on the other side (costs): making chips needs very large amounts of energy and very pure materials; electronic devices become waste (e-waste) that contains materials that need careful recycling; mining the materials has environmental costs; devices can be replaced too often. Say each as a point to check in a named kind of source; do not give figures.
- [ ] R10 Ireland connection: a large semiconductor (microchip) manufacturing plant operates in Leixlip, Co. Kildare (Checked facts).
- [ ] R11 Cross-cutting themes: Technology (computing, communications, medical devices), Health (medical sensors and monitors), Sustainability (energy saving by LEDs, solar generation, against the costs of manufacture and waste).
- [ ] R12 Conclusion pattern: state a judgement (for example, semiconductors bring large energy and convenience benefits but their manufacture and waste must be managed), supported by two pieces of evidence from named kinds of source, and say what you could not check.

### 2. Checked facts and examples

| Item | Fact |
|---|---|
| A2, A7 | Sample data (the same as in "Temperature and thermometers"), thermistor resistance R (Ω) at temperature θ (°C): 0→3200, 20→1500, 40→760, 60→410, 80→240. The resistance falls as the temperature rises, and falls more slowly at high temperature. |
| E2 | V₂ = V × R₂ ÷ (R₁ + R₂); V₂ ÷ V₁ = R₂ ÷ R₁. Derivation: the same current I flows through both; V₁ = IR₁, V₂ = IR₂, so V₂ ÷ V₁ = R₂ ÷ R₁; and V = I(R₁ + R₂), so V₂ = V R₂ ÷ (R₁ + R₂). |
| E8(a) | Sample data (own numbers): a 9.0 V supply; a fixed 10 kΩ resistor in the upper position and the thermistor in the lower position; the transistor switches on when the voltage across the thermistor reaches 0.6 V. Switch-on resistance: 0.6 = 9.0 × R ÷ (10 000 + R), so 6000 + 0.6R = 9.0R, R = 6000 ÷ 8.4 = 714 Ω. The thermistor has a resistance of at least 714 Ω when it is cooler than a little above 40 °C (760 Ω at 40 °C, 410 Ω at 60 °C), so the LED lights when the water falls to just above 40 °C. Checks: at 40 °C, V = 9.0 × 760 ÷ 10 760 = 0.64 V (on); at 60 °C, V = 9.0 × 410 ÷ 10 410 = 0.35 V (off). |
| E8(b) | Sample data: a 12 V supply; a 4.0 kΩ fixed resistor in series with an LDR; the voltage across the fixed resistor is 3.0 V, so across the LDR it is 9.0 V; R_LDR = 4.0 kΩ × 9.0 ÷ 3.0 = 12 kΩ. |
| C4, E8(c) | Sample data: 9.0 V supply; the LED has 2.0 V across it and the current wanted is 10 mA (the transistor's own voltage drop is ignored). R = (9.0 − 2.0) ÷ 0.010 = 700 Ω. Use the voltage the question gives for the LED; it depends on the colour. |
| C6 | Sample data: an LED lamp of power 8 W gives the same light as a filament lamp of power 50 W. In one hour the energy used is 8 × 3600 = 28 800 J for the LED and 50 × 3600 = 180 000 J for the filament lamp; the saving is 151 200 J (about 6 times less power). |
| D4 | The base–emitter switch-on voltage for a silicon transistor is about 0.6 V. If a question gives a different value (such as 0.7 V), use the value given. |
| D8 | The transistor was first demonstrated in 1947 at Bell Laboratories in the USA by Bardeen, Brattain and Shockley, who shared the 1956 Nobel Prize in Physics. |
| C7, R5 | The 2014 Nobel Prize in Physics was awarded to Akasaki, Amano and Nakamura for the blue LED, which made efficient white LED lighting possible. |
| R10 | A large semiconductor manufacturing plant (Intel) is at Leixlip, Co. Kildare. No checked output, investment or employment figures. |

No checked figure for: transistors per chip, solar cell efficiency, LED lifetime in hours, the energy used to make a chip, e-waste quantities, or the price of any component. No checked named product, brand, phone or scientific paper. Do not name one. For a research brief, name the kinds of source, not a website.

### 3. Traps

- A thermistor's resistance falls as it warms (NTC), the opposite of a metal. Do not say all resistors behave alike.
- The graph for a thermistor is a curve; the sensitivity changes along it. Do not draw a straight line.
- Dark: LDR resistance high; light: low. Students reverse this.
- Placing the sensor: the LED comes on when the voltage across the lower resistor reaches the switch-on value. A common wrong answer swaps the sensor and the fixed resistor. Work it through with the rule in E4 and check with a calculation.
- A transistor "switches on" with a small base voltage: it does not make energy; the energy comes from the supply in the collector circuit.
- A transistor needs three connections; show the base, collector and emitter, and the arrow on the emitter.
- Never connect an LED directly across a supply without a series resistor.
- An LED lights only in forward bias; connected the other way round it does nothing (and the series resistor does not change that).
- A thermistor and an LDR are not diodes; they are resistors whose resistance changes. A diode has a junction; the thermistor and LDR do not conduct in one direction only.
- Do not describe the transistor as an amplifier, or draw an inverter, NOT gate or logic gate: off the specification. Do not teach rectifier circuits, the electromagnetic relay, the photodiode circuit, or the moving-coil galvanometer.
- A potential divider as a named device (the variable-output potentiometer) is off the specification. The sensor circuit here is just two resistors in series and the series rule; the formula in E2 is derived from it.
- Don't give a transistor, chip, battery or LED figure that is not in the table above.
- Don't treat the photoelectric effect as the explanation for a solar cell or LDR in this subsection; the specification covers the photoelectric effect separately in strand 4.

### 4. What exams ask (topics only; previous-syllabus papers, topics still on the specification)

- What a thermistor is, its resistance–temperature graph and why the shape (more electron–hole pairs at higher temperature): 2024 HL Q9(a); 2024 Ordinary Level, long question part (b) (graph and meaning of semiconductor); 2025 HL, the long question on a thermostat circuit (meaning of thermistor, minimum thermistor resistance from the ratio of voltages, the change to the variable resistor that makes the switch-on temperature higher; valid reference to a PTC thermistor accepted).
- What the letters LED stand for; how an LED works (forward bias, electron and hole recombine, photon emitted); a use; protecting it with a series resistor; energy saved by an LED compared with a filament bulb of the same light (2023 HL, long question part (b); 2020 HL Q9; 2026 HL, the long question on solar energy and LEDs; 2018 Ordinary Level Q5(d), a use for a diode).
- The basic structure of a transistor n–p–n (2023 HL, long question part (b)(i)).
- Meaning of a semiconductor; charge carriers in semiconductors are electrons and holes (several years HL and OL).
- Not asked any more or off the specification: transistor as a voltage amplifier, voltage inverter and NOT gate with truth table (2017, 2019, 2021, 2023, 2024, 2026 HL), photodiode (2020, 2021 HL), bridge rectifier, relay.
- New-format sample papers (2025): Sample 1 Q6(b) uses a transistor as a switch with an LDR, so that an LED turns on when the LDR is in the dark (complete the circuit with a transistor, fixed resistors and the LDR), and a thermistor circuit where an LED lights when the cold thermistor has a given voltage across it (use the resistance–temperature graph to estimate the temperature). Ordinary Level Sample 1 Q6(b) has a thermistor alarm. These come under "Circuits and electronics" in the paper guide (its estimate is 15 to 30 marks). Notes must give the sensor circuit rule (E4) and the ratio formula (E2) with a worked example, because the sample papers show students drawing the sensor in the wrong position and omitting the formula.

### 5. Practice questions to write

1. 8 marks: "Explain why the resistance of a thermistor decreases when its temperature rises and why a metal wire behaves differently. Sketch the graph of resistance against temperature for the thermistor." Model answer: A2, A3, A4.
2. 10 marks: "A student wants an LED that comes on when it is dark. Draw a circuit using a transistor, an LDR, a fixed resistor, an LED with a series resistor and a 9 V supply, and explain how it works." Model answer: D3, D4, D7, E1, E3, E4, E5, B2, C4.
3. 9 marks: "A 9.0 V supply is connected across a 5.0 kΩ fixed resistor in series with a thermistor. The voltage across the fixed resistor is 3.0 V. Calculate the resistance of the thermistor. A transistor connected across the thermistor switches on when the voltage across the thermistor is 6.0 V or more. Is the transistor on? The thermistor is then warmed. Say, with a reason, whether the transistor stays on." Model answer: E2, E8(b) method (V₂ ÷ V₁ = R₂ ÷ R₁ gives R = 5.0 × 6.0 ÷ 3.0 = 10 kΩ); the voltage across the thermistor is exactly 6.0 V, so the transistor is just on; warming the thermistor lowers its resistance (A2, A3), so its share of the voltage falls below 6.0 V and the transistor switches off (E1, E4).
4. 8 marks: "Compare an LED lamp with a filament bulb for home lighting. Use the data: the LED lamp has a power of 8 W and gives the same light as a 50 W filament bulb. Calculate the energy saved in one hour and describe how an LED produces light." Model answer: C2, C6 (151 200 J), C7.
5. 12 marks (research): "Use two kinds of source to evaluate the claim that semiconductors have revolutionised daily life. Include one benefit and one cost, and state how you judged the sources." Model answer: R1–R3, R4 or R5, R9, R2, R12.
