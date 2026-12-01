# Physics research guide

## Source

- Provider: SimpleStudy, public Leaving Cert Physics subject catalogue
  (https://simplestudy.com/ie/leaving-cert/physics). Not the authenticated course.
- Accessed: 2026-11-26.
- Coverage observed: 85 topic cards and 24 numbered experiment cards. The page doesn't show
  which unit each card belongs to, so the grouping below is by topic area. It isn't
  SimpleStudy's own unit order.
- Syllabus: the NCCA Leaving Certificate Physics specification introduced in September 2025 and
  first examined in June 2027. The catalogue includes "The Nature of Scientific Knowledge",
  "Physics in Practice Investigation" and "The Standard Model", so it appears to follow this
  specification rather than the old syllabus examined to June 2026. Check every topic
  against the specification anyway.
- Use this taxonomy as a research map only. The NCCA controls scope and assessment. SEC papers
  and marking schemes control exam content. Every existing SEC paper is from the previous
  syllabus, so use them only for topics that are also in the specification.
- The full chapter-by-chapter outline used for content generation is `course-outlines/physics.md`.

## Unit and topic structure

1. **Nature of science and assessment**: The Nature of Scientific Knowledge; Measurement and Units; Error in Measurements; Basic Units, Derived Units, and Scientific Notation; Written Exam; Physics in Practice Investigation.
2. **Mechanics**: Vectors and Scalars; Speed, Displacement, and Velocity; Acceleration and Constant Acceleration; Velocity-Time Graphs; Measuring Constant Acceleration; Acceleration due to Gravity; Force, Mass, and Momentum; Density, Pressure, and Gravity; Work, Energy, and Power; Particles Moving in a Circle and Centripetal Force; Orbits; Elasticity and Hooke's Law.
3. **Thermal physics**: Temperature and Thermometers; Heat Transfer and Temperature Change.
4. **Waves, sound and light**: Waves and Wave Motion; Vibrations and Sound; The Wave Nature of Light; Reflection of Light; Refraction of Light; Lenses.
5. **Electricity**: Static Electricity and Electric Charge; Size of Force Between Two Static Electric Charges; Electric Fields; Current and Charge; Potential Difference; Potential Difference and Electromotive Force; Resistance and Ohm's Law; Resistors in Series and Parallel; Resistance and Temperature; Resistivity and the Potential Divider Circuit; Heating Effect of an Electric Current.
6. **Magnetism and electromagnetic induction**: Magnets and Magnetic Fields; Current in a Magnetic Field; Deflection; The Generator Effect and Magnetic Flux; Faraday's Law of Electromagnetic Induction; Lenz's Law of Electromagnetic Induction; Generators, Alternating Current, and Mutual Inductance; Transformers; Generating Electricity.
7. **Semiconductors**: Conduction in Semiconductors; The P-N Junction; The Light-Emitting Diode (LED); The Transistor; Real-World Applications of Semiconductors.
8. **The electron and the photoelectric effect**: Properties of the Electron; Thermionic Emission and the Cathode Ray Tube; The Photoelectric Effect; Real-World Applications of the Photoelectric Effect.
9. **Nuclear and particle physics**: The Atom, the Nucleus, and Radioactivity; Fission, Fusion, and Nuclear Energy; Splitting the Nucleus; Conservation of Energy and Momentum in Nuclear Reactions; Particle Accelerators; Antiparticles; The Fundamental Forces of Nature; Classification of Particles; The Standard Model of Particle Physics.
10. **Experiments (SimpleStudy numbering)**: 3.1 Calculations of Refraction of Light; 3.2 Measuring the Critical Angle and Refractive Index; 4.1 Verifying the Lens Equation; 5.1 Investigating Constant Velocity Using a Trolley or Rider; 6.1 Investigating Accelerated Motion Using a Trolley or Rider; 6.2 Determining Acceleration Due to Gravity; 6.3 Determining g Using a Simple Pendulum; 7.1 Verifying the Law of Vector Addition; 8.1 Investigating Force, Mass and Acceleration Relationships; 8.2 Investigating Conservation of Momentum; 9.1 Determining Acceleration Due to Gravity; 10.1 Investigating Conservation of Energy on a Ramp; 12.1 Investigating Work and Energy in Stretching or Compression; 12.2 Verifying Hooke's Law; 13.1 Investigating Alcohol as a Thermometer Liquid; 14.1 Specific Heat Capacity of a Liquid; 14.2 Latent Heat of Fusion and Vaporisation; 16.1 Stretching of a Spring (Tension Model); 17.1 Measuring the Wavelength of Light; 22.1 Current and Voltage Relationships; 22.2 Resistance in Series and Parallel; 22.3 Effect of Temperature on Resistance; 23.1 Current and Voltage in a Filament Lamp; 24.1 Current and Voltage in a Semiconductor Diode.

## Pipeline guidance

- Every quantitative answer gives the formula, then the substitution with units, then the
  result with its unit and sensible significant figures. Check numbers with SymPy before
  publishing.
- State which formulae the SEC formulae and tables booklet gives. Derivations the
  specification asks for must be written out in full.
- Write each practical as a full investigation: aim, apparatus, method, measurements,
  calculation or graph, sources of error, and precautions.
- Draw diagrams (circuits, ray diagrams, field lines, graphs) as original SVG. Never copy
  SimpleStudy or SEC figures.
- Old-syllabus topics missing from the specification must not be taught. The off-spec list is
  in `course-outlines/physics.md`.
- Generate original examples and data. Do not reproduce SimpleStudy prose or answers.
