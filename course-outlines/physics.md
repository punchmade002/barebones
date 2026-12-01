# Leaving Cert Physics (Higher Level) — course outline for the content build

## Read this first (instructions for the content model)

- **Status: proposal.** Physics has no chapters in the app yet. The chapter IDs (`phy1`–`phy26`)
  and subsection IDs (`phy<n>-s<m>`) below are proposed and need the user's approval before any
  chapter shells are created. Once approved they are permanent: past exam questions, test
  questions and flashcards will be tagged to them.
- **How to write the notes:** follow `course-outlines/NOTES_STANDARD.md` (rules, output format,
  and a worked example). This outline says what to cover; that file says how to write it.
- **The specification:** the NCCA *Curriculum Specification for Leaving Certificate Physics*,
  "for introduction to schools in September 2025". Students who started fifth year in September
  2025 sit it for the first time in **June 2027**, so this is the document the app's students
  are examined on. The official PDF is `pipeline/resources/physics/spec-syllabus.pdf` (also
  `relevant-resources/syllabi/physics.pdf`). References in brackets, e.g. **[1.2.4]**, mean
  strand 1, unit 1.2, learning outcome 4. **[U2.3]** means the Unifying Strand, U2, outcome 3.
  **[1.2 LA]** means the "Students learn about" column of unit 1.2 (the left-hand column). The
  specification labels two Unifying Strand units "U4" (U4 Modelling in Physics, and U4 Unit
  analysis); this outline calls the second one **U4b**, so **[U4b.1]** is its only outcome.
- **Do not use the previous syllabus** (the 1999-era *Leaving Certificate Physics Syllabus*,
  first examined 2002 and last examined June 2026, labelled "for examination to June 2026" on
  curriculumonline.ie; PDF `relevant-resources/syllabi/physics-2026-old-syllabus.pdf`). It is a
  different course. Every Physics past paper up to 2026 was set on it. Never teach content
  because a past paper asked it. Appendix C has the full comparison, including topics that are
  only partly on this specification. **Not on this specification:**
  - Mechanics: moments, levers and couples, and the conditions for equilibrium (including the
    co-planar forces experiment); simple harmonic motion (a = −ω²s, T = 2π/ω; the pendulum stays
    only as a model for g); Boyle's law and its experiment.
  - Sound: sound intensity and sound intensity level (decibels, the dB(A) scale, threshold of
    hearing, frequency response of the ear); stationary waves and harmonics in pipes, the
    resonance tube and the measurement of the speed of sound in air; quality of a note and
    overtones.
  - Light: curved (spherical) mirrors, the mirror formula and the concave-mirror focal-length
    experiment; the power of a lens (P = 1/f) and lenses in contact; primary, secondary and
    complementary colours and the addition of colours; the spectrometer.
  - Electricity: the gold-leaf electroscope; capacitors and capacitance (C = Q/V, C = Aε₀/d,
    W = ½CV², capacitors passing a.c.); conduction in ionic solutions, gases and a vacuum, the
    chemical effect of a current and the I–V experiment for copper sulfate solution; the
    Wheatstone bridge and metre bridge; the potentiometer (the potential divider is taught briefly in `phy20`); ring and
    radial circuits, bonding and wiring a plug; forces between currents and the definition of
    the ampere; self-induction and inductors.
  - The whole of the old Option 2, Applied Electricity, except what the core of this
    specification names (the DC motor, a.c. generators, transformer efficiency, the LED and the
    transistor as a switch): the electromagnetic relay, moving-coil loudspeaker, moving-coil
    galvanometer and its conversion to an ammeter, voltmeter or ohmmeter, the induction coil,
    the induction motor, rectification (half-wave and bridge rectifiers, smoothing), the
    photodiode, the transistor as a voltage amplifier and as an inverter, and logic gates.
  - **New on this specification** (no past paper covers them): the whole Unifying Strand
    (models and verifying them, dimensional analysis, order-of-magnitude estimates) and the
    Physics in Practice Investigation; investigating density; elastic potential energy ½ks²
    [HL]; escape velocity [HL]; Kepler's third law from data [HL]; four models for g, including
    g = P/(hρ); the heat pump, U-values and insulation as investigation topics; resonance,
    optics, solar irradiance, ultrasound and the Doppler effect as research topics; the diode
    I–V characteristic and the transistor as a switch in the core course; permanent and
    temporary magnets; d.c. generators; transmission losses in the National Grid; mass defect
    and binding energy; the Cockcroft–Walton experiment, the standard model (fermions and
    bosons, how forces are communicated) and positron–electron annihilation as core content
    (the last two were only in the old Particle Physics option); activity written as
    A = −dN/dt.
- **Chapters** are proposed in teaching order, which is the specification's own strand order:
  `phy1` the Unifying Strand, `phy2`–`phy9` Strand 1, `phy10`–`phy16` Strand 2, `phy17`–`phy23`
  Strand 3, `phy24`–`phy26` Strand 4. Each heading lists the outcomes the chapter covers. Each
  chapter will be split in `data.js` into a chapter review (`<chapter>-1`) and subsections
  (`<chapter>-s1`, `-s2`…). A subsection groups one or more of the numbered items below so that
  each has a substantial set of notes (at least 8 blocks); the grouping is in "Subsections in
  the app" at the end. "§" references are to the numbered items.
- **What each item contains:**
  - **"Syllabus"** (the text after the item's title) is what the specification says students
    learn about and should be able to do, close to its own wording. This is the required scope;
    every item must be covered.
  - **"Settings"** are the examples the specification itself names (e.g. "vaporisation of steam
    or fusion of ice"). Use them; they are the examples an examiner expects. Where the
    specification names none, this outline says so and may suggest examples, marked
    "suggested".
  - **"SimpleStudy"** names the matching topic or experiment card on SimpleStudy's Leaving Cert
    Physics page (public subject page, read 2026-11-26; saved topic list in the session
    scratchpad, no `guide-simplestudy.md` exists for physics yet). Use it for structure only;
    write all prose in your own words.
- **Higher vs Ordinary level:** Ordinary level studies "only the learning outcomes that are
  presented in normal type"; Higher level studies "all learning outcomes including those in bold
  type". Items in bold in the specification are marked **[HL]** here. Nothing else is Higher
  Level only. Bold was read from the PDF's fonts (Lato-Black text and bold maths characters)
  and checked against page images. Many outcomes and formula lists are partly bold; only the
  marked part is [HL]. In several units the **formulae** are bold while the concept beside them
  is not (e.g. Coulomb's law, F = BIL, Φ = BA, E = Φ + ½mv²max): Ordinary level then studies the
  concept qualitatively and Higher level adds the formula and calculations. Write [HL] content
  in full, as the app's students take Higher Level. Appendix B lists the places where the bold
  marking is odd or contradicts itself.
- **Formulae:** the SEC *Formulae and Tables* booklet, given out in the exam, decides which
  formulae and constants students are given; this outline does not say what is in it. The
  specification prints formulae in the "Students learn about" column, and each item below
  quotes them as printed. Formulae the specification asks students to **derive**: the
  kinematic equations [1.1.3, HL] and the formulae for resistors in series and parallel [3.3.8,
  "derive" is HL]. Notes should teach every printed formula: what each symbol means, its units,
  and when it applies.
- **Practical work.** The specification doesn't label outcomes as EI/RI as Chemistry does. It
  sets out "situations where students are required to gather primary data to verify
  observations and mathematical relationships", and says this is a minimum. Three kinds of
  outcome need writing differently:
  - **Primary-data investigations** ("investigate/verify/determine … using primary data",
    "demonstrate"): write as a full investigation: the question or model being tested,
    variables and controls, apparatus, safety, method, measurements, the graph to plot and what
    its shape or gradient shows, sources of error (random and systematic), conclusion. They are:
    constant and varying linear motion [1.1.2] — `phy2`; addition of vectors [1.1.4, HL] —
    `phy3`; Newton's second law [1.2.2] — `phy4`; density [1.2.5] — `phy5`; conservation of
    momentum [1.2.6] — `phy6`; force to stretch or compress an object [1.3.1] and Hooke's law
    [1.3.2] — `phy7`; conservation of energy [1.4.4] — `phy7`; g by at least one model [1.5.1] —
    `phy8`; materials for thermometers [2.1.1] — `phy10`; specific heat capacity of a solid or
    liquid [2.1.2] — `phy10`; latent heat of steam or ice [2.1.3] — `phy10`; refraction [2.3.2]
    — `phy13`; the lens formula for converging lenses [2.3.3] — `phy13`; dispersion [2.4.2] —
    `phy14`; pitch and loudness by observation [2.5.2] — `phy15`; the stretched-string model
    [2.6.2] — `phy16`; the wave nature of light, and **[HL]** its wavelength [2.6.4] — `phy16`;
    forces between charged objects [3.1.1] and classifying conductors and insulators [3.1.2] —
    `phy17`; Ohm's law [3.3.4], resistance and temperature [3.3.6] and resistors in series and
    parallel [3.3.7] — `phy19`; the diode in forward and reverse bias [3.3.3] and non-ohmic
    conductors [3.3.5] — `phy20`; force on a current-carrying conductor [3.5.1] — `phy22`;
    induced emf [3.6.1] — `phy23`.
  - **Secondary-data verifications** (data collected by someone else): collisions obey
    Newton's laws [1.2.7] — `phy6`; all four models for g [1.5.1] — `phy8`; Kepler's third law
    [1.6.3, HL] — `phy9`; the heat models [2.1.4] — `phy10`; the lens formula for diverging
    lenses [2.3.3] — `phy13`; string length and frequency [2.6.3] — `phy16`; thermionic emission
    [4.1.2] — `phy24`; the photoelectric effect [4.2.1] — `phy24`. Give a realistic data set and
    show how to analyse it.
  - **Research using secondary sources** ("investigate … using secondary sources",
    "research", "evaluate evidence"): write as a research brief: the question, the kinds of
    source and how to judge them, the key physics, the evidence on each side, and a justified
    conclusion. They are: insulation [2.1.6] — `phy11`; resonance [2.2.2] — `phy12`; optics in
    technology and medicine [2.3.4] — `phy13`; solar irradiance [2.4.3] — `phy14`; ultrasound
    [2.5.3] and the Doppler effect [2.7.2] — `phy15`; semiconductors [3.3.2] — `phy20`; permanent
    and temporary magnets [3.4.2] — `phy22`; induced potential difference [3.6.3], transmission
    losses [3.6.5] and generation and distribution [3.6.6] — `phy23`; photoelectric applications
    [4.2.4] — `phy24`; fundamental particles [4.5.2] and how forces are communicated [4.5.3] —
    `phy26`; fission and fusion in electrical generation [4.6.2] — `phy26`; scientists'
    contributions [U3.2] — `phy1`.
- **Where the specification sets a choice or an open example, cover every reasonable option,**
  so students can pick: "at least one model to determine g using primary data" [1.5.1] (a full
  method for each of the four models); specific heat capacity of a "solid or liquid" [2.1.2]
  (both); latent heat by "vaporisation of steam or fusion of ice" [2.1.3] (both); "charging
  objects by friction / induction" [3.1 LA] (both); "Fleming's left-hand rule/right-hand rule"
  [3.5 LA] (both conventions); "a.c. and d.c. generators" [3.6.2] (both). Every "using secondary
  sources" outcome names no examples; cover several, listed under each item as "suggested".
- **The cross-cutting themes** are Technology, Health and Sustainability. The written exam
  includes questions on the "application of physics to issues relating to the cross-cutting
  themes", so each chapter's notes should name the technology, health and sustainability links
  the specification makes.
- **Command words.** Appendix 1 of the specification is a glossary of action verbs. The verb in
  each outcome sets the depth the exam expects. Three matter most in Physics: **model** ("make
  justified predictions, describe phenomena and solve problems using
  words/diagrams/numbers/graphs/equations as appropriate"), **verify** ("give evidence to support
  the truth of a statement") and **investigate** ("observe, study, or make a detailed and
  systematic examination, in order to establish facts and reach new conclusions"). **Derive** is
  "arrive at a statement or formula through a process of logical deduction". Teach to the verb.
- **Assessment:**
  - Written examination: **60%**, at Higher and Ordinary level, set by the SEC. It uses "a range
    of question types" and assesses the four contextual strands and the unifying strand, plus
    the application of physics to the cross-cutting themes. Differentiation between levels
    comes through the stimulus material and the amount of structured support. The specification
    doesn't give the paper's layout; `physics-exam-info.js` records it from the SEC's April 2025
    sample papers: 2 h 30 min, 300 marks, seven 50-mark questions, Question 1 compulsory (six
    short parts across the strands) plus any five of Questions 2–7.
  - Additional assessment component, the **Physics in Practice Investigation: 40%**, on a common
    brief, set and examined by the SEC. It is covered in `phy1` §13, and the app already has a
    guide for it in `aac-guides.js` (the 2026–27 brief is domestic energy: sources, use and
    losses in the home).
  - Grades are H1–H8 and O1–O8, in 10% bands from 30% to 100%.

---

## Unifying Strand — The Nature of Science [U1–U4b]

All students. No bold outcomes. The written exam assesses this strand directly, and it is the
main content of the Physics in Practice Investigation. Its practices run through every
contextual strand, and the strand-specific idea is **modelling**: "Modelling is at the heart of
what physicists do", so students "verify established models" and use "words, diagrams,
numbers, graphs and equations" to explain phenomena and make predictions.

### phy1 — The Nature of Science [U1.1–U4b.1; additional assessment component]
1. **How scientists work and how ideas change** [U1.1; U1 LA]: appreciate how scientists work
   and how scientific ideas are modified over time; the nature of scientific knowledge;
   recognising bias. The strand says the process of science "is often complex and iterative,
   following many different paths".
   - Settings: the strand overviews give the examples to use: Newtonian mechanics is valid "in
     many circumstances" but breaks down "for objects moving close to the speed of light, or
     objects at the subatomic scale", where quantum mechanics is the better model; atomic
     models from Thomson and Rutherford to Bohr, then de Broglie, Schrödinger and Heisenberg,
     "modified or abandoned in the light of further experimental investigations"; discoveries
     "from Oersted to Faraday"; the standard model "forever being updated".
   - SimpleStudy: The Nature of Scientific Knowledge.
2. **Science as a global enterprise** [U1 LA]: one that relies on openness, clear
   communication, international conventions, peer review and reproducibility.
3. **Researching a scientific issue** [U1.2; U3 LA]: conduct research relevant to a scientific
   issue; evaluate different sources of information, including secondary data, understanding
   that a source may lack detail or show bias; evaluating evidence for relevance, accuracy and
   bias.
4. **Questions and hypotheses** [U2.1–U2.2; U2 LA]: recognise and pose questions that are
   appropriate for scientific investigation; pose testable hypotheses developed using
   scientific theories and explanations; evaluate and compare strategies for investigating
   hypotheses; questioning and predicting; objectivity.
5. **Designing and conducting investigations** [U2.3]: design, plan and conduct investigations;
   explain how reliability, accuracy, precision, error, fairness, safety, integrity, and the
   selection of suitable equipment have been considered. Primary data are "collected by
   themselves", secondary data are "collected by somebody else"; students learn to obtain and
   evaluate both.
6. **Error and the quality of data** [U2 LA]: identifying potential sources of random and
   systematic error; evaluating data in terms of accuracy, precision, repeatability and
   reproducibility.
   SimpleStudy: Error in Measurements.
7. **Producing and analysing data** [U2.4]: produce and select data (qualitatively and
   quantitatively); critically analyse data to identify patterns and relationships; identify
   anomalous observations; draw and justify conclusions. The specification names no graphing
   techniques. Suggested, because nearly every "verify" outcome depends on them: plotting,
   line of best fit, gradient and intercept and their units, a straight line through the origin
   as evidence of proportionality, and rearranging a model to give a straight line (e.g. T²
   against l for the pendulum).
8. **Units, prefixes and significant figures** [U2 LA]: distinguishing between fundamental and
   derived units; using SI units, prefixes and powers of ten for order of magnitude; converting
   units; using an appropriate number of significant figures in calculations.
   SimpleStudy: Measurement and Units; Basic Units, Derived Units, and Scientific Notation.
9. **Dimensional analysis and order of magnitude** [U4b.1; U4b LA]: evaluate and articulate
   whether an answer is reasonable by analysing the dimensions/units and the order of
   magnitude; dimensional/unit analysis; making order-of-magnitude estimates.
10. **Reflecting and communicating** [U2.5–U2.6; U2 LA]: review and reflect on the skills and
    thinking used in carrying out investigations; apply learning and skills to solving problems
    in unfamiliar contexts; organise and communicate research and investigative findings in a
    variety of ways fit for purpose and audience, using relevant scientific terminology and
    representations; communicating results to a range of audiences.
11. **Science in society and the media** [U3.1–U3.2; U3 LA]: evaluate media-based arguments
    concerning science and technology; research and present information on the contribution
    that scientists make to scientific discovery and invention, and evaluate its impact on
    society; relating science to society by considering economic, social, sustainability and
    ethical factors. The strand overview adds that science "has limitations" and that applying
    it to problem solving "can be influenced by considerations such as economic, social,
    sustainability and ethical factors". Link to the cross-cutting themes (Technology, Health,
    Sustainability).
12. **Models in physics** [U4.1–U4.2; U4 LA]: appreciate that models are simplified
    representations of complex systems or phenomena with underlying assumptions, can be
    modified as more data becomes available from the system/phenomenon, and can predict the
    behaviour of a system/phenomenon; make connections between mathematical representations of
    a system and data about the system obtained from that system with integrity through
    reliable, accurate and precise observation and safe and fair experiment; generating and
    using models; the evolving nature of models; verifying models. A footnote defines a model as
    a representation that "can be words, diagrams, numbers, graphs and equations". Use the
    course's own models as examples (Newton's laws, the particle model of heat, the wave model,
    field-line models, the photon model, the standard model).
13. **The Physics in Practice Investigation (40%)** [Assessment]:
    - The SEC publishes an Investigation Brief each year in term two of Year 1. It sets out the
      requirements, includes stimulus material to set a context, lets students develop their
      ideas on areas they would like to pursue, helps planning, and lets them keep an
      investigative log.
    - Students carry out scientific research on an issue related to the brief (gather, process
      and evaluate information from secondary sources) and an experiment related to an issue
      within the brief (hypothesis, plan, design, carry out, gather primary data, analyse,
      conclude).
    - They develop an evidence-based argument in response to the brief and submit a report in
      Year 2, in a format prescribed by the SEC. The specification envisages up to 20 hours of
      work. A separate document, *Guidance to Support the Completion of the Physics in Practice
      Investigation*, covers organisation.
    - The investigation requires students to consider issues related to real-world applications
      of physics, demonstrate investigative skills, relate their work to the work of scientists
      in society, and communicate their findings. Descriptors of quality, at high, moderate and
      low achievement, cover knowledge and understanding; investigating; communicating; and
      relating to society. Describe what high achievement looks like for each: e.g. "a large
      number of varied, balanced and referenced sources", a testable hypothesis "underpinned by
      physics theory", high-quality primary data, valid conclusions justified by evidence, new
      directions taken at the student's own initiative, and a considered reflection locating the
      outcomes within broader real-world issues.
    - Students should give an authentic account of how their work unfolded and how they might
      revise the process; the specification stresses "engaging with and learning from the
      process, rather than focusing on the final product".
    - Don't repeat the year-specific brief here; `aac-guides.js` covers it.
    - SimpleStudy: Physics in Practice Investigation; Written Exam.

---

## Strand 1 — Forces and Motion: Kinematics and Dynamics [1.1–1.6]

The strand treats Newtonian mechanics as "a successful physical theory" and Newton's laws as
"valid mathematical models with underlying assumptions". Work and energy are presented as an
alternative, often simpler, scalar approach to solving dynamics problems.

### phy2 — Motion in a Straight Line [1.1.1–1.1.3]
1. **Describing motion** [1.1.1; 1.1 LA]: model the motion of a particle in a straight line;
   the basic concepts for describing the motion of a particle: displacement, velocity,
   acceleration and time; the relationships between them, v = Δs/Δt and a = Δv/Δt.
   SimpleStudy: Speed, Displacement, and Velocity; Acceleration and Constant Acceleration.
2. **Motion graphs** [1.1.1; 1.1 LA]: graphical representation and interpretation:
   displacement–time graphs and velocity–time graphs (what the gradient and the area under the
   graph mean).
   SimpleStudy: Velocity-Time Graphs.
3. **The equations of motion** [1.1.3; 1.1 LA]: the kinematics equations under constant
   acceleration: v = u + at, s = ut + ½at², v² = u² + 2as. **[HL]** Derive the kinematic
   equations [1.1.3].
   SimpleStudy: Acceleration and Constant Acceleration.
4. **Investigating linear motion** [1.1.2]: investigate constant and varying linear motion using
   primary and secondary data. The specification names no apparatus.
   - Suggested: a trolley or air-track rider timed with light gates, a motion sensor or data
     logger, or video analysis; secondary data from a published data set (the specification's
     digital-technology section mentions "databases of speed, distance and time information").
   - SimpleStudy: experiments 5.1 Investigating Constant Velocity Using a Trolley or Rider; 6.1
     Investigating Accelerated Motion Using a Trolley or Rider; Measuring Constant Acceleration.

### phy3 — Vectors and Scalars [1.1 LA; 1.1.4]
1. **Scalar and vector quantities** [1.1 LA]: identifying and representing scalar and vector
   quantities (magnitude only vs magnitude and direction; drawing vectors as arrows).
   SimpleStudy: Vectors and Scalars.
2. **Components and resultants** [1.1 LA] **[HL]**: resolving vectors into perpendicular
   components; calculating the resultant of two vectors.
3. **Verifying vector addition** [1.1.4] **[HL]**: verify the law of addition of vectors using
   primary and secondary data in one and two dimensions.
   - Suggested: three newton balances (or a force table, or pulleys and weights) holding a ring
     in equilibrium.
   - SimpleStudy: experiment 7.1 Verifying the Law of Vector Addition.

### phy4 — Forces and Newton's Laws of Motion [1.2.1–1.2.3]
1. **Newton's three laws** [1.2.1; 1.2 LA]: model real-world situations using Newton's laws of
   motion; Newton's 3 laws of motion; the concepts of mass, centre of mass and a force as a
   vector quantity. The strand overview says the laws model systems "as diverse as the planets
   of the solar system and helium atoms in a container", and that their validity breaks down
   near the speed of light and at the subatomic scale.
   SimpleStudy: Force, Mass, and Momentum.
2. **Types of force and the resultant** [1.2.1; 1.2 LA]: types of forces: Normal, Frictional,
   Resistant, Tension, Buoyancy, Gravitational; resultant force as the sum of all forces.
   Settings: the strand overview names weight, tension, friction, buoyancy and air resistance,
   and says to model "a situation in which more than one force is acting on an object" and find
   the resultant (free-body diagrams).
3. **Verifying Newton's second law** [1.2.2]: verify Newton's 2nd law of motion, F_net = ma,
   using primary and secondary data.
   SimpleStudy: experiment 8.1 Investigating Force, Mass and Acceleration Relationships.
4. **Motion under a constant resultant force** [1.2.3]: model problems involving the motion of a
   particle under a constant resultant force, combining F_net = ma with the equations of motion
   (`phy2`). The specification lists no problem types. Suggested: one worked example each for
   a braking vehicle, a lift, a falling object with air resistance (qualitative), and a body
   pulled along a rough surface.

### phy5 — Density and Pressure [1.2.4–1.2.5]
1. **Density** [1.2.5; 1.2 LA]: the concept of density, ρ = m/v (the specification uses v for
   volume); investigate density.
   - Suggested: regular solids by measurement, irregular solids by displacement, and liquids.
   - SimpleStudy: Density, Pressure, and Gravity.
2. **Pressure on solids** [1.2.4; 1.2 LA]: P = F/A; solve problems relating to solids resting on
   a surface.
3. **Pressure in fluids** [1.2.4; 1.2 LA]: in fluids, P = hρg; solve problems relating to
   pressure within fluids. Link to buoyancy (`phy4` §2) and to the model g = P/(hρ) (`phy8`
   §4).

### phy6 — Momentum and Collisions [1.2.6–1.2.8]
1. **Momentum** [1.2 LA]: the concept of momentum, p = mv, as a vector quantity.
   SimpleStudy: Force, Mass, and Momentum.
2. **Conservation of momentum** [1.2.6]: investigate the principle of conservation of momentum
   using primary and secondary data.
   SimpleStudy: experiment 8.2 Investigating Conservation of Momentum.
3. **Collisions and Newton's laws** [1.2.7; 1.2 LA]: collisions as governed by Newton's laws of
   motion and by conservation of momentum; verify using secondary data that collisions are
   governed by Newton's laws of motion (e.g. equal and opposite forces for equal times, from
   force–time data).
4. **Modelling collisions** [1.2.8]: model direct collisions in one dimension. **[HL]** And in
   two dimensions using perpendicular and parallel components.

### phy7 — Hooke's Law, Work and Energy [1.3.1–1.3.3, 1.4.1–1.4.5]
1. **Stretching and compressing objects** [1.3.1; 1.3 LA]: stretching and compressing objects;
   investigate the force needed to compress or stretch an object using primary and secondary
   data.
   SimpleStudy: Elasticity and Hooke's Law; experiment 12.1 Investigating Work and Energy in
   Stretching or Compression.
2. **Hooke's law** [1.3.2; 1.3 LA]: Hooke's law, F = −ks; verify Hooke's law for elastic
   objects using primary and secondary data.
   SimpleStudy: experiment 12.2 Verifying Hooke's Law.
3. **Problems on stretched and compressed materials** [1.3.3]: solve problems involving
   compressed and stretched materials (force and extension). The same words appear in bold as
   1.4.3 (§6), where the problems involve energy; see Appendix B.
4. **Work** [1.4.1; 1.4 LA]: define work done by a constant force; W = Fs.
   SimpleStudy: Work, Energy, and Power.
5. **Energy and power** [1.4.2; 1.4 LA]: model real-life situations describing gravitational
   potential energy (E_P = mgh), kinetic energy (E_k = ½mv²), work done, and the rate of doing
   work (P = W/t). **[HL]** Elastic potential energy.
6. **Energy stored in stretching or compressing** [1.4.3; 1.4 LA] **[HL]**: work done in
   stretching or compressing, E_P = ½ks²; solve problems involving compressed and stretched
   materials.
7. **Conservation of energy** [1.4.4; 1.4 LA]: the principle of conservation of energy;
   investigate it using primary and secondary data.
   SimpleStudy: experiment 10.1 Investigating Conservation of Energy on a Ramp.
8. **Applying conservation of energy** [1.4.5]: apply the principle of conservation of energy to
   real-life situations. The strand overview says the work–energy approach "often provides a
   much simpler analysis" than Newton's laws "since it deals with scalar rather than vector
   quantities". Efficiency is taught in `phy11` §3.

### phy8 — Gravity [1.5.1–1.5.3]
1. **Newton's law of universal gravitation** [1.5 LA]: Newton's law of Universal Gravitation as
   an inverse square law, F = Gm₁m₂/r².
   SimpleStudy: Density, Pressure, and Gravity.
2. **Gravitational field strength** [1.5.2]: model the gravitational field strength at any
   point in a gravitational field, including at the surface of a planet (g = Gm/r²; weight;
   how g varies with distance; g on other bodies). The strand overview links gravity to the
   four fundamental forces.
   SimpleStudy: Acceleration due to Gravity.
3. **Escape velocity** [1.5.3; 1.5 LA] **[HL]**: calculate escape velocity from celestial
   bodies; v_e = √(2GM/r).
   SimpleStudy: Orbits.
4. **Four models for g** [1.5.1; 1.5 LA]: mathematical models for g, the acceleration due to
   gravity; verify at least one model to determine g using primary data and all four using
   secondary data.
   - Settings: the four models as printed: **[HL]** g = 4π²l/T² (the simple pendulum);
     g = 2s/t² (free fall from rest); g = Gm/r²; g = P/(hρ) (pressure in a fluid). Write a full
     primary-data method for each, so students can choose, and a secondary-data analysis for
     each. Only the pendulum model is bold; see Appendix B.
   - SimpleStudy: experiments 6.2 and 9.1 Determining Acceleration Due to Gravity; 6.3
     Determining g Using a Simple Pendulum.

### phy9 — Circular Motion and Orbits [1.6.1–1.6.4]
1. **Centripetal force** [1.6.1; 1.6 LA] **[HL]**: explain centripetal force; the centripetal
   force required to maintain uniform motion in a circle, F = mv²/r.
   SimpleStudy: Particles Moving in a Circle and Centripetal Force.
2. **Circular dynamics** [1.6.2] **[HL]**: model the dynamics of an object moving in a circle
   with constant angular velocity. The specification prints no angular-velocity formula; see
   Appendix B. Minimum suggested: ω = θ/t, v = rω, and centripetal acceleration v²/r = rω².
3. **Gravity and planetary motion** [1.6.3; 1.6 LA] **[HL]**: evidence that the force of gravity
   meets the centripetal force requirements for planetary motion; T² = 4π²R³/GM; verify
   Kepler's 3rd law using secondary data (e.g. planetary or moon orbital data).
   SimpleStudy: Orbits.
4. **Satellites** [1.6.4; 1.6 LA]: relate the orbits of satellites to their uses; model
   situations involving the orbits of planets and satellites in near-Earth and geostationary
   orbits. Normal type, so Ordinary level meets it qualitatively (period, height, uses), though
   the formulae it needs are [HL].

---

## Strand 2 — Wave Motion and Energy Transfer [2.1–2.7]

The strand covers heat (the particle model of conduction and convection) and waves. It
stresses planning to "fairly collect primary data and analyse secondary data, to verify
observations and mathematical relationships".

### phy10 — Temperature, Heat Capacity and Latent Heat [2.1.1–2.1.5]
1. **Temperature and its scales** [2.1 LA]: a definition of temperature; the Kelvin and Celsius
   temperature scales.
   SimpleStudy: Temperature and Thermometers.
2. **Thermometers** [2.1.1; 2.1 LA]: thermometric properties of materials; the thermometer as a
   device; analyse the suitability of materials for use as thermometers using primary and
   secondary data.
   - The specification names no materials. Suggested: liquid-in-glass (alcohol and mercury),
     thermistor, thermocouple, and gas thermometers, compared for range, sensitivity,
     linearity and response time.
   - SimpleStudy: experiment 13.1 Investigating Alcohol as a Thermometer Liquid.
3. **Heat and specific heat capacity** [2.1 LA]: relationships between heat energy and
   temperature change; heat capacity, C = Q/Δθ; specific heat capacity, c = Q/(mΔθ).
   SimpleStudy: Heat Transfer and Temperature Change.
4. **Determining specific heat capacity** [2.1.2]: determine specific heat capacity using
   primary data (solid *or* liquid) and secondary data (solid *and* liquid). Write the method
   for both a solid and a liquid.
   SimpleStudy: experiment 14.1 Specific Heat Capacity of a Liquid.
5. **Latent heat** [2.1 LA]: latent heat, L = Q. **[HL]** Specific latent heat, l = Q/m.
6. **Determining latent heat** [2.1.3]: determine the latent heat using primary data
   (vaporisation of steam *or* fusion of ice) and secondary data (vaporisation of steam *and*
   fusion of ice). **[HL]** The *specific* latent heat. Write the method for both.
   SimpleStudy: experiment 14.2 Latent Heat of Fusion and Vaporisation.
7. **Verifying the heat models and solving problems** [2.1.4; 2.1.5]: verify mathematical
   models of heat energy, latent heat and temperature change using secondary data; solve
   real-life problems involving heat transfer and change of state. The "improving efficiency"
   part of 2.1.5 is in `phy11` §3.

### phy11 — Heat Transfer, Efficiency and Insulation [2.1 LA; 2.1.5–2.1.6]
1. **The particle model of heating** [2.1 LA]: particle models of heating: conduction,
   convection, changes of state. The strand overview says students apply their understanding of
   motion from Strand 1 to the particle model of heat transfer "between and within systems by
   conduction and convection", and that infra-red radiation "offers a segue" to it. Teach
   radiation as the third method of heat transfer, linked to `phy12` §1 and `phy14` §1.
   SimpleStudy: Heat Transfer and Temperature Change.
2. **The heat pump** [2.1 LA]: the concept of a heat pump.
3. **Efficiency** [2.1 LA; 2.1.5]: the concept of efficiency, printed as P₀ × 100 / Pᵢ (output
   power × 100 over input power); solve real-life problems involving improving efficiency.
4. **U-values** [2.1 LA]: U-value as the rate of transfer of heat through a material. The
   specification prints no U-value formula or unit.
5. **Insulation and sustainability** [2.1.6]: investigate the impact of insulation on energy
   consumption and sustainability using secondary sources. Suggested: attic, wall and window
   insulation (single, double and triple glazing), BER ratings and grants, embodied energy. The
   2026–27 Investigation Brief is on home energy losses, so this item overlaps it.

### phy12 — Waves, Wave Motion and Resonance [2.2.1–2.2.2, 2.3.1]
1. **Travelling waves** [2.2.1; 2.2 LA]: model wave motion; travelling waves as models of
   disturbances transferring energy without transferring matter; mechanical and electromagnetic
   waves; longitudinal and transverse waves; radiation.
   SimpleStudy: Waves and Wave Motion.
2. **Wave characteristics** [2.2.1; 2.2 LA]: rest position, displacement, trough, crest,
   amplitude, wavelength, velocity, time period, frequency; T = 1/f, v = fλ, c = fλ.
3. **Amplitude and energy** [2.2 LA]: the relationship between amplitude and the energy carried
   by a wave.
4. **Resonance** [2.2.2; 2.2 LA]: resonance as the observed phenomenon when the driving
   frequency equals the natural frequency of vibration; investigate resonance in real-life
   situations using secondary sources. Suggested: bridges (Tacoma Narrows, London Millennium
   Bridge), breaking a glass with sound, musical instruments, microwave ovens, MRI, buildings in
   earthquakes, tuning circuits.
   SimpleStudy: Vibrations and Sound.
5. **Wave behaviour** [2.3.1; 2.3 LA]: model wave behaviour: reflection, refraction,
   diffraction, interference, polarisation; ray diagrams; reflection, i = r. Teach each
   behaviour as evidence of the wave model (polarisation shows a wave is transverse).
   Refraction is developed in `phy13` and interference in `phy16`.
   SimpleStudy: Reflection of Light; The Wave Nature of Light.

### phy13 — Refraction, Lenses and Optics [2.3.2–2.3.4]
1. **Refraction and refractive index** [2.3 LA]: refraction; refractive index, n = sin i / sin r.
   **[HL]** n = c₁/c₂.
   SimpleStudy: Refraction of Light; experiment 3.1 Calculations of Refraction of Light.
2. **Critical angle and total internal reflection** [2.3 LA]: the critical angle and total
   internal reflection. **[HL]** n = 1/sin C.
   SimpleStudy: experiment 3.2 Measuring the Critical Angle and Refractive Index.
3. **Verifying refraction** [2.3.2]: verify models for refraction using primary and secondary
   data (e.g. Snell's law with a glass block and ray box, or apparent depth).
4. **Lenses** [2.3 LA; 2.3.3]: converging and diverging lenses (ray diagrams, real and virtual
   images); verify the model 1/f = 1/u + 1/v using primary and secondary data for converging
   lenses and secondary data for diverging lenses. The specification states no sign convention
   and doesn't name magnification; see Appendix B.
   SimpleStudy: Lenses; experiment 4.1 Verifying the Lens Equation.
5. **Optics in technology and medicine** [2.3.4]: investigate the use of optics in
   technological and medical contexts using secondary sources. Suggested: optical fibres in
   telecommunications and endoscopes (total internal reflection), the eye and corrective
   lenses, cameras, microscopes and telescopes, laser eye surgery.

### phy14 — The Electromagnetic Spectrum [2.4.1–2.4.3]
1. **The electromagnetic spectrum** [2.4.1; 2.4 LA]: the electromagnetic spectrum and sources of
   electromagnetic energy; ionising radiation; categorise electromagnetic waves by their
   wavelength, frequency, ionising ability and everyday use. The strand overview describes the
   spectrum as "a special family of radiation travelling at the speed of light as a stream of
   photons with wave-like properties".
   SimpleStudy: The Wave Nature of Light.
2. **Dispersion** [2.4.2; 2.4 LA]: demonstrate dispersion and explain the phenomenon (white light
   split by a prism because the refractive index depends on wavelength; the rainbow).
3. **Solar irradiance** [2.4.3; 2.4 LA]: irradiance as the solar power falling on a surface per
   unit area, I = P/A; investigate solar irradiance and its impact on life on Earth using
   secondary sources. Suggested: variation with latitude, season and angle; absorption by the
   atmosphere; photosynthesis; UV and skin health; solar panels.

### phy15 — Sound, Ultrasound and the Doppler Effect [2.5.1–2.5.3, 2.7.1–2.7.2]
1. **Sound as a mechanical wave** [2.5.1; 2.5 LA]: sound energy needs a medium to travel
   through; examine evidence to support the mechanical wave nature of sound (e.g. the bell-jar
   demonstration; reflection, diffraction and interference of sound).
   SimpleStudy: Vibrations and Sound.
2. **Pitch and loudness** [2.5.2]: relate the pitch and loudness of sounds to their wave
   characteristics (frequency and amplitude) using observation and secondary data (e.g. a
   signal generator, a microphone with an oscilloscope or app).
3. **Ultrasound** [2.5.3; 2.5 LA]: ultrasound; investigate the use of ultrasound in
   technological and medical contexts using secondary sources. Suggested: medical imaging and
   pre-natal scans, physiotherapy, breaking kidney stones, sonar and echo-sounding, cleaning,
   flaw detection, bats and dolphins.
4. **The Doppler effect** [2.7 LA; 2.7.1]: the Doppler effect, printed as f′ = fc/(c ± μ), where
   μ is the speed of the source (see Appendix B). **[HL]** Model real-life situations involving
   the Doppler effect.
5. **Doppler applications** [2.7.2]: investigate the Doppler effect in real-life applications
   using secondary sources. Suggested: speed guns and speed cameras, red shift of galaxies,
   Doppler ultrasound of blood flow, weather radar.

### phy16 — Superposition: Stationary Waves and the Wave Nature of Light [2.6.1–2.6.4]
1. **Stationary waves on strings** [2.6.1; 2.6 LA]: model standing waves on a stretched string;
   stationary waves in strings as resulting from the interference of two waves along the same
   string moving in opposite directions; the terms nodes, antinodes, harmonics and the
   fundamental frequency.
   SimpleStudy: Vibrations and Sound.
2. **Verifying the string model** [2.6.2]: verify the model for a particular string,
   f = (1/2l)√(T/μ), using primary data. **[HL]** And secondary data.
   SimpleStudy: experiment 16.1 Stretching of a Spring (Tension Model) is probably this
   experiment; check before using it.
3. **Length and frequency** [2.6.3]: verify the relationship between the length of a string and
   the frequency of a standing wave using secondary data.
4. **Coherence and interference** [2.6 LA]: coherence; interference patterns (constructive and
   destructive interference, path difference).
5. **The wave nature of light and its wavelength** [2.6.4; 2.6 LA]: investigate the wave nature
   of light using primary and secondary data. **[HL]** Young's slits; the diffraction grating,
   nλ = d sin θ; and determine its wavelength.
   SimpleStudy: The Wave Nature of Light; experiment 17.1 Measuring the Wavelength of Light.

---

## Strand 3 — Electric and Magnetic Fields and their Interactions [3.1–3.6]

Electric and magnetic fields are taught as vector fields of force, compared with gravity, and
explained with a work–energy model "from charged particles at the atomic level to the current
that flows in homes and businesses". The strand ends with generation and distribution, where
engineers work to make devices "more efficient and sustainable".

### phy17 — Static Electricity [3.1.1–3.1.4]
1. **Charge and atomic structure** [3.1 LA]: electrically neutral objects and how they become
   charged; the atomic structure of matter; free electrons and bound electrons; the
   conservation of charge in interactions.
   SimpleStudy: Static Electricity and Electric Charge.
2. **Charging by friction and induction** [3.1 LA]: charging objects by friction / induction
   (single sphere); grounding.
3. **Demonstrating forces** [3.1.1]: demonstrate forces between charged objects, and between
   charged and neutral objects.
4. **Conductors and insulators** [3.1.2–3.1.3; 3.1 LA]: classify materials as conductors or
   insulators; describe the behaviour of insulators and conductors; the distribution of charge
   on conductors and insulators.
5. **Static problems** [3.1.4]: solve problems involving static electrical phenomena. The
   specification names none. Suggested: lightning and lightning conductors, sparks when
   refuelling, dust on screens, photocopiers and electrostatic spraying, ESD damage to
   electronics.

### phy18 — Electric Fields [3.2.1–3.2.4]
1. **Coulomb's law** [3.2.1; 3.2 LA]: model the electrostatic force between point charges; the
   electrostatic force as an example of an inverse square law quantified as Coulomb's law.
   **[HL]** F = (1/4πε₀)(q₁q₂/d²).
   SimpleStudy: Size of Force Between Two Static Electric Charges.
2. **The electric field** [3.2.2; 3.2 LA]: discuss the electric field as a model for the
   non-contact interaction between charged objects; the vector nature of electric fields.
   **[HL]** F = qE. Compare with the gravitational field (`phy8`), as the strand overview asks.
   SimpleStudy: Electric Fields.
3. **Electric field strength** [3.2.3; 3.2 LA]: define electric field strength at a point;
   electric field strength of a point charge. **[HL]** E = F/q.
4. **Field lines** [3.2.4]: use field lines to represent the relative strength and direction of
   electric fields around charged objects.
5. **Electric potential** [3.2 LA]: electric potential as work done per unit charge. **[HL]**
   V = W/q (the same formula is in normal type in 3.3; see Appendix B).

### phy19 — Electric Current, Potential Difference and Resistance [3.3.1, 3.3.4, 3.3.6–3.3.8]
1. **Current, potential difference and emf** [3.3.1; 3.3 LA]: model the relationship between
   current and charge, and between work, charge and potential difference; electric potential
   and current, work, power, potential difference, voltage and emf; I = q/t, V = W/q;
   conventional current.
   SimpleStudy: Current and Charge; Potential Difference; Potential Difference and Electromotive
   Force.
2. **Circuit components** [3.3 LA]: voltage source, switch, light bulb, resistor, variable
   resistor, ammeter, voltmeter, ohmmeter, diode, LDR, LED, thermistor, transistor (symbols,
   what each does, how meters are connected). The semiconductor components are developed in
   `phy20`.
3. **Ohm's law** [3.3.4; 3.3 LA]: Ohm's law, V = IR; verify the relationship between the current
   flowing through and the voltage across an ohmic conductor using primary and secondary data.
   SimpleStudy: Resistance and Ohm's Law; experiment 22.1 Current and Voltage Relationships.
4. **Resistance and resistivity** [3.3 LA]: resistance and resistivity, R = ρl/A.
   SimpleStudy: Resistivity and the Potential Divider Circuit (the resistivity part only).
5. **Resistance and temperature** [3.3.6]: investigate the effect of varying temperature on the
   resistance of a conductor using primary and secondary data.
   SimpleStudy: Resistance and Temperature; experiment 22.3 Effect of Temperature on Resistance.
6. **Series and parallel circuits** [3.3.1; 3.3.7; 3.3.8; 3.3 LA]: model series and parallel
   circuits; conservation of charge and energy in a circuit; R = R₁ + R₂ + R₃ …;
   1/R = 1/R₁ + 1/R₂ + 1/R₃ …; model resistances in series and parallel in electrical circuits
   using primary and secondary data; use the formulae for resistors in series and parallel.
   **[HL]** Derive them.
   SimpleStudy: Resistors in Series and Parallel; experiment 22.2 Resistance in Series and
   Parallel.

### phy20 — Semiconductors and Non-Ohmic Conductors [3.3.2, 3.3.3, 3.3.5]
1. **Doping and the p-n junction** [3.3 LA]: doping; n-type, p-type and the p-n junction;
   the depletion layer.
   SimpleStudy: Conduction in Semiconductors; The P-N Junction.
2. **The diode** [3.3.3]: model the relationship between the current flowing through and the
   voltage across a diode in forward and reverse bias using primary and secondary data.
   SimpleStudy: experiment 24.1 Current and Voltage in a Semiconductor Diode.
3. **Non-ohmic conductors** [3.3.5; 3.3 LA]: non-ohmic conductors: filament bulb, diode;
   investigate the relationship between current and voltage for non-ohmic conductors using
   primary and secondary data.
   SimpleStudy: experiment 23.1 Current and Voltage in a Filament Lamp.
4. **Transistors and sensors** [3.3 LA]: transistors as switches; the LDR, LED and thermistor as
   circuit components (how their resistance or output changes and what they are used for).
   SimpleStudy: The Light-Emitting Diode (LED); The Transistor.
5. **Semiconductors in the real world** [3.3.2]: investigate the use of semiconductors in
   real-world applications using secondary sources. The strand overview says their use "has
   revolutionised our lives". Suggested: computers and integrated circuits, LED lighting,
   solar cells, sensors (light and temperature), phone chargers.
   SimpleStudy: Real-World Applications of Semiconductors.

### phy21 — Electrical Energy, Power and Safety [3.3.1]
1. **Electrical energy and power** [3.3.1; 3.3 LA]: model the relationship between electric
   current, conventional current, power and resistance, and the rate of conversion of
   electrical energy in components of electric circuits; W = I²Rt, P = I²R, P = VI.
   SimpleStudy: Heating Effect of an Electric Current.
2. **The heating effect** [3.3 LA]: the heating effect of an electric current and its
   implications for electrical supply (e.g. cable ratings, and why power is transmitted at high
   voltage, which links to `phy23` §6).
3. **Fuses and circuit breakers** [3.3.1]: model fuses and circuit breakers (how they work;
   choosing a fuse rating from P = VI).
4. **Safety in mains electricity** [3.3 LA]: earthing, MCBs and RCDs.

### phy22 — Magnetism and the Motor Effect [3.4.1–3.4.2, 3.5.1–3.5.3]
1. **Magnetic fields** [3.4.1; 3.4 LA]: model the relative strength and direction of magnetic
   fields around a single permanent magnet and permanent magnets in close proximity, a
   current-carrying wire, and a current-carrying solenoid with and without a ferrous core; the
   interaction of magnetic fields; the magnetic effect of an electric current; the effect of a
   ferrous core on the magnetic field around a solenoid.
   SimpleStudy: Magnets and Magnetic Fields.
2. **Permanent and temporary magnets** [3.4.2]: investigate the use of permanent and temporary
   magnets in real-life situations using secondary sources. Suggested: electromagnets in
   scrapyard cranes and door locks, MRI scanners, loudspeakers, maglev trains, fridge seals,
   motors and generators.
3. **Force on a moving charge** [3.4 LA]: the force exerted by a magnetic field on a moving
   charge. **[HL]** F = Bqv. Links to the deflection of electron beams (`phy24` §3).
   SimpleStudy: Deflection.
4. **The motor effect** [3.5.1; 3.5.2; 3.5 LA]: investigate the relationship between the
   magnetic field and the electromagnetic force on a current-carrying conductor; model the
   motor effect; Fleming's left-hand rule/right-hand rule to determine the direction of a motor
   effect force. **[HL]** F = BIL.
   SimpleStudy: Current in a Magnetic Field.
5. **The DC motor** [3.5.3; 3.5 LA]: model a DC motor; the simple DC motor and the role of the
   split-ring commutator.

### phy23 — Electromagnetic Induction, Generators and Transformers [3.6.1–3.6.6]
1. **Flux and the laws of induction** [3.6 LA] **[HL]**: magnetic flux, Φ = BA; Faraday's law;
   Lenz's law; E = −dΦ/dt.
   SimpleStudy: The Generator Effect and Magnetic Flux; Faraday's Law of Electromagnetic
   Induction; Lenz's Law of Electromagnetic Induction.
2. **Investigating induced emf** [3.6.1]: investigate the relationship between a change in
   magnetic flux on any induced emf and subsequent current flow in a conducting coil (e.g. a
   magnet moved in and out of a coil connected to a galvanometer). Normal type, so Ordinary
   level does it qualitatively; see Appendix B.
3. **Generators and alternating current** [3.6.2; 3.6 LA]: model the generator effect, and a.c.
   and d.c. generators; electrical generation; a.c. and d.c. generators and their components
   (coil, magnets, slip rings or split-ring commutator, brushes). **[HL]** V_rms = V₀/√2,
   I_rms = I₀/√2.
   SimpleStudy: Generators, Alternating Current, and Mutual Inductance.
4. **Transformers** [3.6.2; 3.6.4; 3.6 LA]: model transformers; mutual inductance in
   transformers; Vs/Vp = Ns/Np; IpVp = IsVs; solve problems involving the efficiency of
   transformers.
   SimpleStudy: Transformers.
5. **Uses of induction** [3.6.3]: investigate the use of induced potential difference in a
   variety of applications using secondary sources. Suggested: induction hobs, wireless phone
   charging, bicycle dynamos, metal detectors, electric guitar pickups, regenerative braking.
6. **Generation and the National Grid** [3.6.5; 3.6.6]: investigate transmission losses in the
   National Grid using secondary sources; investigate issues related to electrical generation
   and distribution using secondary sources. Suggested: why transmission is at high voltage
   (P = I²R losses), the mix of generation sources in Ireland, renewables and intermittency,
   interconnectors, storage.
   SimpleStudy: Generating Electricity.

---

## Strand 4 — Modern Physics: Atomic and Nuclear [4.1–4.6]

The strand is the history of physics from the late 19th century: observations that challenged
accepted models, the work of Thomson, Rutherford, Marie Curie and Bohr, then de Broglie,
Schrödinger and Heisenberg. It ends with the standard model, "forever being updated", and the
understanding that "our understanding of the nature of matter remains incomplete".

### phy24 — The Electron, the Photoelectric Effect and X-Rays [4.1.1–4.1.3, 4.2.1–4.2.5]
1. **Evidence for the electron** [4.1.1; 4.1 LA]: analyse evidence supporting the existence and
   properties of the electron; the electron as the indivisible quantity of charge,
   e = 1.602 × 10⁻¹⁹ C; electrons absorbed by metals.
   SimpleStudy: Properties of the Electron.
2. **Thermionic emission and cathode rays** [4.1.2; 4.1 LA]: hot cathodes (which are negative)
   producing cathode rays, which were identified as beams of electrons; verify the basic
   principles of thermionic emission using secondary evidence.
   SimpleStudy: Thermionic Emission and the Cathode Ray Tube.
3. **Deflecting electron beams** [4.1.3; 4.1 LA]: beams of electrons being deflected in uniform
   electric and magnetic fields; predict the deflection of a beam of electrons in an electric
   and a magnetic field. Uses F = qE (`phy18`) and F = Bqv (`phy22`), both [HL].
4. **The photoelectric effect** [4.2.1; 4.2 LA]: electrons being ejected or released from the
   surface of materials (generally a metal) when light of a suitable frequency falls on them;
   use secondary data to verify the photoelectric effect and the effect of varying the
   intensity and the frequency of the incident radiation.
   SimpleStudy: The Photoelectric Effect.
5. **Photons and the particle model** [4.2.2; 4.2 LA]: the wave theory of light and how it
   cannot account for the observed dependence of the photoelectric effect on frequency; E = hf;
   explain how photoelectric emission supports the particle model of light. **[HL]**
   Φ = hf₀; threshold frequency f₀; work function Φ; the principle of conservation of energy
   underpins the effect, E = Φ + ½mv²max.
6. **Photocells and sensors** [4.2.3; 4.2.4; 4.2 LA]: relate the photoelectric effect to the
   operation of a photocell; the photoelectric effect and its applications in sensor
   technology; investigate real-life applications of the photoelectric effect using secondary
   sources. Suggested: automatic doors, burglar alarms, light meters, solar-powered sensors,
   night-vision devices.
   SimpleStudy: Real-World Applications of the Photoelectric Effect.
7. **X-rays** [4.2.5; 4.2 LA]: beams of electrons incident on metal targets used to produce
   X-rays in X-ray tubes; compare X-ray production and the photoelectric effect (one is the
   reverse of the other).

### phy25 — Atomic Models and Radioactivity [4.3.1–4.3.2, 4.4.1–4.4.4]
1. **Early models of the atom** [4.3.1; 4.3 LA]: models proposed by Thomson–Rutherford–Bohr
   (the specification spells it "Thompson"); model the atom. The strand overview: Thomson and
   Rutherford "established the nuclear model of the atom – a positive nucleus surrounded by
   electrons"; Bohr showed "the quantum mechanical nature of matter".
   SimpleStudy: The Atom, the Nucleus, and Radioactivity.
2. **Energy levels and emission spectra** [4.3.1; 4.3.2; 4.3 LA]: energy levels and quantum
   leaps; model the emission spectra of atoms; appreciate how the analysis of emission spectra
   data has contributed to our understanding of the universe (e.g. the composition of stars,
   helium discovered in the Sun, red shift). **[HL]** E₂ − E₁ = hf.
3. **Detecting radiation and background radiation** [4.4.1; 4.4 LA]: detection of ionising
   radiation (e.g. the Geiger–Müller tube); analyse evidence to support the existence of natural
   background radiation (e.g. radon, cosmic rays, rocks, food).
4. **Alpha, beta and gamma** [4.4.2; 4.4 LA]: ionising radiation: alpha particles, beta
   particles and gamma rays; α, β and gamma decay (nuclear equations); classify radioactive
   emissions in terms of their relative ionising effects, relative penetrating powers, charge
   and mass, and deflection in electric and magnetic fields; the safety implications of
   radioactive emissions.
5. **Isotopes, stability and the nuclear forces** [4.4 LA]: isotopes and nuclear stability.
   **[HL]** The strong and weak nuclear forces as two of the four fundamental forces of nature.
   Mass defect and binding energy (also 4.4 LA) are in `phy26` §1.
6. **Radioactive decay and half-life** [4.4.3; 4.4.4; 4.4 LA]: model spontaneous radioactive
   decay. **[HL]** Examine the model of half-life in radioactive decay and use it to solve
   problems involving the activity or the amount of a radioactive sample; A = −dN/dt; A = λN;
   T½ = ln2/λ.

### phy26 — Nuclear Energy and Particle Physics [4.5.1–4.5.3, 4.6.1–4.6.2]
1. **Mass–energy equivalence and binding energy** [4.5 LA; 4.4 LA]: E = mc²; splitting the
   nucleus; mass defect and binding energy (with nuclear stability, `phy25` §5).
   SimpleStudy: Splitting the Nucleus; Conservation of Energy and Momentum in Nuclear Reactions.
2. **Cockcroft and Walton** [4.5.1; 4.5 LA]: analyse Cockcroft and Walton's experiment and
   appreciate its significance as the first nuclear transformation by artificially accelerated
   particles; accelerating particles. The strand overview says particle accelerators revealed
   "that protons themselves are not fundamental".
   SimpleStudy: Particle Accelerators.
3. **The standard model** [4.5.2; 4.5.3; 4.5 LA]: the evolving standard model of matter;
   fermions (quarks and leptons) and bosons; matter and anti-matter; describe matter in terms of
   fundamental particles and their anti-particles using secondary sources; describe how forces
   are communicated between fundamental particles using secondary sources (exchange bosons).
   SimpleStudy: Antiparticles; The Fundamental Forces of Nature; Classification of Particles;
   The Standard Model of Particle Physics.
4. **Fission, fusion and annihilation** [4.6.1; 4.6 LA] **[HL]**: describe nuclear fission,
   nuclear fusion and particle–antiparticle interactions; controlled/uncontrolled chain
   reactions; positron–electron annihilation. E = mc² (printed in normal type here too).
   SimpleStudy: Fission, Fusion, and Nuclear Energy.
5. **Nuclear power** [4.6.2]: evaluate evidence about issues related to nuclear fission and
   fusion in electrical generation using secondary sources. Suggested: safety and accidents,
   waste, cost, carbon emissions, energy security, Ireland's ban on nuclear generation, ITER and
   fusion research. Normal type, but it depends on §4, which is [HL]; see Appendix B.

---

## Appendix A — Where the specification differs from SimpleStudy

SimpleStudy's public Physics page (read 2026-11-26) has 72 topic cards and 24 experiment cards.
"The Nature of Scientific Knowledge", "Physics in Practice Investigation" and "The Standard
Model of Particle Physics" show it follows this specification, not the previous syllabus. The
scrape lost the unit grouping, so differences can only be checked at topic level.

- **In the specification but not named in SimpleStudy's topics or experiments:**
  - Unifying Strand: models and verifying them [U4.1–U4.2]; dimensional analysis and
    order-of-magnitude estimates [U4b.1]; evaluating media arguments [U3.1].
  - Strand 1: investigating density [1.2.5]; pressure in fluids, P = hρg [1.2.4]; escape velocity
    [1.5.3, HL] (probably inside "Orbits"); Kepler's third law [1.6.3, HL]; the model
    g = P/(hρ) [1.5.1].
  - Strand 2: the heat pump, efficiency, U-values and insulation [2.1 LA, 2.1.6]; resonance
    [2.2.2]; the electromagnetic spectrum, dispersion and solar irradiance [2.4]; ultrasound
    [2.5.3]; the Doppler effect [2.7]; optics in technology and medicine [2.3.4]; stationary
    waves on strings [2.6.1–2.6.3] (no topic card; one experiment card may cover it).
  - Strand 3: field lines [3.2.4]; electric potential [3.2 LA]; mains safety (earthing, MCBs,
    RCDs) and fuses [3.3]; permanent and temporary magnets [3.4.2]; the National Grid and
    transmission losses [3.6.5] (probably inside "Generating Electricity").
  - Strand 4: X-rays and their comparison with the photoelectric effect [4.2.5]; emission
    spectra and the universe [4.3.2]; background radiation [4.4.1]; half-life [4.4.4, HL]; mass
    defect and binding energy [4.4 LA]; nuclear power in electricity generation [4.6.2].
  - Practical work with no experiment card: density [1.2.5]; the force to stretch an object
    [1.3.1] (12.1 covers its energy); Kepler's law from data [1.6.3]; dispersion [2.4.2]; pitch
    and loudness [2.5.2]; forces between charges and classifying conductors [3.1.1–3.1.2]; force
    on a current-carrying conductor [3.5.1]; induced emf [3.6.1]; photoelectric and thermionic
    secondary data [4.1.2, 4.2.1].
- **In SimpleStudy but not named in the specification:**
  - "The Potential Divider Circuit" (inside "Resistivity and the Potential Divider Circuit"):
    the potential divider is not named in the specification, but the 2025 sample papers use LDR
    and thermistor dividers and the booklet prints its symbol (p. 74). `phy20` teaches it
    briefly as two resistors in series; use the resistivity part here.
  - "Thermionic Emission and the Cathode Ray Tube": the specification has hot cathodes and
    cathode rays [4.1 LA] but doesn't name the cathode ray tube as a device. Teach it only as
    the apparatus that shows thermionic emission and deflection.
  - "The Light-Emitting Diode (LED)" as a topic: the specification lists the LED only as a
    circuit component [3.3 LA]. Keep it short.
  - "Classification of Particles": the specification names fermions (quarks and leptons) and
    bosons [4.5 LA], not hadrons, baryons and mesons. Teach the specification's classification
    first; see Appendix C.
  - Experiment 5.1 "Investigating Constant Velocity" and 6.1 "Accelerated Motion" are two
    experiments for the specification's one outcome [1.1.2]; experiments 6.2 and 9.1 are both
    "Determining Acceleration Due to Gravity"; 16.1 "Stretching of a Spring (Tension Model)" is
    unclear (probably the stretched-string model [2.6.2]).
- **The repo:** `pipeline/config.py` records the previous syllabus as examined 2002 to June
  2026 (confirmed 2026-11-26); the bundle's firstExamYear 2027 takes over after June 2027. No
  physics chapters, scaffold or `guide-simplestudy.md` exist yet.

## Appendix B — Placement decisions and oddities in the specification

Every outcome has a home; no extra chapter is needed. These placements and readings need the
user's decision or a cross-reference:

- **U4 is used twice** in the specification (Modelling in Physics, and Unit analysis). This
  outline calls the second U4b. If `data.js` outcome codes need to be unique, use `U4b.1` (or
  renumber it U5.1 and say so).
- **1.3.3 and 1.4.3 have the same words** ("solve problems involving compressed and stretched
  materials"), but 1.3.3 is in normal type and 1.4.3 is bold. Read 1.3.3 as force–extension
  problems with F = −ks (all students, `phy7` §3) and 1.4.3 as energy-stored problems with
  E_P = ½ks² (Higher, `phy7` §6).
- **1.5.1 says "all four" models for g using secondary data** in normal type, but the pendulum
  model g = 4π²l/T² is bold. Read it as: Ordinary level uses the three normal-type models;
  Higher level uses all four. `phy8` §4.
- **1.6.2 names angular velocity** but the specification prints no ω formula, only F = mv²/r and
  T² = 4π²R³/GM. `phy9` §2 suggests ω = θ/t, v = rω and a = rω² as the minimum needed; the
  user should confirm that this is wanted.
- **1.6.4 (satellites) is normal type**, but the centripetal-force and orbit formulae it relies
  on are all [HL]. Ordinary level treats it descriptively.
- **2.1.3 bolds only the word "specific"**: Ordinary level determines "the latent heat" (L = Q,
  the energy for a given sample), Higher level the specific latent heat (l = Q/m).
- **2.6.2 bolds "secondary data"**: Ordinary level verifies the string model with primary data
  only.
- **The Doppler formula is printed f′ = fc/(c ± μ).** The specification uses μ, which is also its
  symbol for mass per unit length in the string formula. Notes should say μ here is the speed
  of the source, and should check the SEC *Formulae and Tables* booklet's symbol before
  publishing.
- **Efficiency** is a 2.1 "learn about" item (heat), but it is used in mechanics, transformers
  [3.6.4] and generation. It is taught in `phy11` §3; `phy7` and `phy23` refer to it.
- **"Radiation"** is a bare bullet under 2.2 (travelling waves). It is placed in `phy12` §1 as
  energy carried by electromagnetic waves, with heat transfer by radiation in `phy11` §1.
- **3.2 bolds the formulae but not the concepts** (Coulomb's law, F = qE, E = F/q, V = W/q).
  Ordinary level studies the electrostatic force and the field qualitatively. V = W/q is also
  printed in normal type in 3.3, so Ordinary level still uses it for circuits (`phy19` §1).
- **3.3.1 is split** between `phy19` (current, charge, potential difference, series and
  parallel) and `phy21` (power, the rate of energy conversion, fuses and circuit breakers).
- **3.4 and 3.5 bold F = Bqv and F = BIL**, but the motor effect and Fleming's rule are normal
  type. Ordinary level does the motor effect qualitatively.
- **3.6 bolds magnetic flux, Faraday's law and Lenz's law**, while 3.6.1 (investigate the
  relationship between change of flux and induced emf) is normal type. Ordinary level
  investigates induction qualitatively, without the laws by name; Higher level adds them.
- **Mass defect and binding energy** are a 4.4 (radioactivity) "learn about" item. They are
  placed in `phy26` §1 with E = mc², and isotopes and nuclear stability stay in `phy25` §5.
- **4.6.1 (describe fission, fusion and particle–antiparticle interactions) is bold in full**,
  but 4.6.2 (evaluate fission and fusion in electrical generation) and "splitting the nucleus"
  [4.5 LA] are normal type. Ordinary level needs at least a descriptive idea of fission and
  fusion to do 4.6.2; notes should give it in the normal-type part of `phy26` §5 and keep the
  full description in §4 as [HL].
- **The strong and weak nuclear forces are bold** [4.4 LA], but 4.5.3 (how forces are
  communicated between fundamental particles) is normal type. Ordinary level learns force
  carriers in general terms.
- **No sign convention** is given for the lens formula [2.3.3], and magnification is not named.
  Use one convention consistently (the SEC sample papers and Formulae and Tables booklet should
  decide which) and teach magnification only as needed to describe images.
- **No U-value formula or unit** is printed [2.1 LA]. Define it in words, as the specification
  does, and give the unit W m⁻² K⁻¹.
- **The primary-data list is a minimum**: the specification says it is "not expected that
  practical opportunities would be limited to these situations".

## Appendix C — The previous syllabus compared with this specification

For flagging off-spec parts of old past papers (2002–2026). "Off-spec" items are listed in the
header. This appendix adds the grey areas and the old mandatory experiments.

- **Partly on this specification (keep only as far as the specification goes):**
  - Archimedes' principle and the law of flotation: buoyancy is named as a force type [1.2 LA],
    but neither law is named. Questions on why things float are fine; old calculations on
    flotation are not required.
  - Atmospheric pressure and the barometer: pressure "within fluids" [1.2.4] covers air in
    principle, but neither is named.
  - The thermometer calibration curve experiment and the "standard thermometer": replaced by
    analysing the suitability of materials for thermometers [2.1.1].
  - The eye, short and long sight and their correction; real and apparent depth; optical
    fibres: not named, but usable as contexts for optics in technology and medicine [2.3.4] and
    for refraction [2.3.2].
  - Point discharge, the Van de Graaff generator and lightning conductors: the specification
    has the distribution of charge on conductors [3.1 LA] and static problems [3.1.4], but names
    none of them.
  - Measuring resistivity and verifying Joule's law: the formulae R = ρl/A and W = I²Rt are on
    the specification, but neither experiment is required.
  - The derivation of F = qvB from F = BIL: F = Bqv is [HL], with no derivation asked.
  - Magnetic field of a circular loop and the Earth's magnetic field: not named (the
    specification names magnets, a wire and a solenoid).
  - Intrinsic conduction: the specification names doping, n-type and p-type [3.3 LA], not
    intrinsic vs extrinsic conduction.
  - The kilowatt-hour and electricity bills: not named; "the rate of conversion of electrical
    energy" [3.3.1] allows energy calculations.
  - The cathode ray oscilloscope and television as applications: not named.
  - The nuclear reactor's parts (fuel, moderator, control rods, shielding, heat exchanger): not
    named; controlled chain reactions [4.6 LA, HL] and fission in electrical generation [4.6.2]
    make them a useful context.
  - Uses of radioisotopes (medical imaging and therapy, carbon dating, smoke detectors): not
    named; the specification has "the safety implications of radioactive emissions".
  - Units of energy eV, keV, MeV, GeV: not named.
  - The old Particle Physics option: Cockcroft and Walton, antimatter, annihilation and the
    fundamental forces are now core. Leptons, baryons and mesons, quark compositions and
    charges (p = uud, n = udd), pair production, and the neutrino from momentum conservation in
    beta decay are not named; the specification uses fermions (quarks and leptons) and bosons.
- **Old mandatory experiments (24) against this specification:**
  - Still required (same or close): velocity and acceleration [1.1.2]; a ∝ F [1.2.2];
    conservation of momentum [1.2.6]; measurement of g, and the pendulum (now one of four models
    for g) [1.5.1]; specific heat capacity [2.1.2]; specific latent heat of fusion and of
    vaporisation (now one or the other with primary data) [2.1.3]; Snell's law and refractive
    index [2.3.2]; focal length of a converging lens (now "verify the model") [2.3.3];
    wavelength of monochromatic light [2.6.4, HL]; frequency of a stretched string against
    length and against tension (now through the model f = (1/2l)√(T/μ)) [2.6.2–2.6.3];
    resistance of a metallic conductor (and arguably a thermistor) against temperature [3.3.6];
    I–V for a metallic conductor, filament bulb and semiconductor diode [3.3.3–3.3.5].
  - No longer required: Boyle's law; laws of equilibrium for co-planar forces; focal length of a
    concave mirror; speed of sound in air; the thermometer calibration curve; Joule's law;
    resistivity of a wire; I–V for copper sulfate solution with copper electrodes.

## Subsections in the app

Proposed grouping of each chapter's numbered items into `data.js` subsections, so that each has
at least 8 note blocks.

| Subsection | Title | Items |
|---|---|---|
| `phy1-s1` | How science works and science in society | §1, §2, §3, §11 |
| `phy1-s2` | Questions, hypotheses and designing investigations | §4, §5, §10 |
| `phy1-s3` | Error and analysing data | §6, §7 |
| `phy1-s4` | Units, dimensions and orders of magnitude | §8, §9 |
| `phy1-s5` | Models in physics | §12 |
| `phy1-s6` | The Physics in Practice Investigation | §13 |
| `phy2-s1` | Describing motion and motion graphs | §1, §2 |
| `phy2-s2` | The equations of motion | §3 |
| `phy2-s3` | Investigation: constant and varying motion | §4 |
| `phy3-s1` | Scalars, vectors and resultants | §1, §2, §3 |
| `phy4-s1` | Newton's laws and types of force | §1, §2 |
| `phy4-s2` | Newton's second law: verifying and applying | §3, §4 |
| `phy5-s1` | Density and pressure | §1, §2, §3 |
| `phy6-s1` | Momentum and its conservation | §1, §2 |
| `phy6-s2` | Modelling collisions | §3, §4 |
| `phy7-s1` | Stretching, compressing and Hooke's law | §1, §2, §3 |
| `phy7-s2` | Work, energy and power | §4, §5, §6 |
| `phy7-s3` | Conservation of energy | §7, §8 |
| `phy8-s1` | Universal gravitation and field strength | §1, §2, §3 |
| `phy8-s2` | Measuring g: four models | §4 |
| `phy9-s1` | Centripetal force and circular motion | §1, §2 |
| `phy9-s2` | Orbits, Kepler's third law and satellites | §3, §4 |
| `phy10-s1` | Temperature and thermometers | §1, §2 |
| `phy10-s2` | Specific heat capacity | §3, §4 |
| `phy10-s3` | Latent heat and heat problems | §5, §6, §7 |
| `phy11-s1` | The particle model of heat transfer | §1 |
| `phy11-s2` | Heat pumps, efficiency, U-values and insulation | §2, §3, §4, §5 |
| `phy12-s1` | Travelling waves and their characteristics | §1, §2, §3 |
| `phy12-s2` | Resonance | §4 |
| `phy12-s3` | Wave behaviour | §5 |
| `phy13-s1` | Refraction and total internal reflection | §1, §2, §3 |
| `phy13-s2` | Lenses | §4 |
| `phy13-s3` | Optics in technology and medicine | §5 |
| `phy14-s1` | The electromagnetic spectrum and dispersion | §1, §2 |
| `phy14-s2` | Solar irradiance | §3 |
| `phy15-s1` | Sound: wave nature, pitch and loudness | §1, §2 |
| `phy15-s2` | Ultrasound | §3 |
| `phy15-s3` | The Doppler effect | §4, §5 |
| `phy16-s1` | Stationary waves on strings | §1, §2, §3 |
| `phy16-s2` | Interference and the wavelength of light | §4, §5 |
| `phy17-s1` | Charge and charging | §1, §2, §3 |
| `phy17-s2` | Conductors, insulators and static phenomena | §4, §5 |
| `phy18-s1` | Coulomb's law | §1 |
| `phy18-s2` | Electric fields and potential | §2, §3, §4, §5 |
| `phy19-s1` | Current, potential difference and emf | §1, §2 |
| `phy19-s2` | Ohm's law, resistivity and temperature | §3, §4, §5 |
| `phy19-s3` | Series and parallel circuits | §6 |
| `phy20-s1` | Doping, the diode and non-ohmic conductors | §1, §2, §3 |
| `phy20-s2` | Transistors and semiconductors in the real world | §4, §5 |
| `phy21-s1` | Electrical energy, power and the heating effect | §1, §2 |
| `phy21-s2` | Fuses, circuit breakers and mains safety | §3, §4 |
| `phy22-s1` | Magnetic fields and magnets | §1, §2 |
| `phy22-s2` | The motor effect and the DC motor | §3, §4, §5 |
| `phy23-s1` | Flux and the laws of induction | §1, §2 |
| `phy23-s2` | Generators, alternating current and uses of induction | §3, §5 |
| `phy23-s3` | Transformers | §4 |
| `phy23-s4` | Generation and the National Grid | §6 |
| `phy24-s1` | The electron and thermionic emission | §1, §2, §3 |
| `phy24-s2` | The photoelectric effect | §4, §5 |
| `phy24-s3` | Photocells, sensors and X-rays | §6, §7 |
| `phy25-s1` | Atomic models and emission spectra | §1, §2 |
| `phy25-s2` | Radioactivity: detection and the three emissions | §3, §4, §5 |
| `phy25-s3` | Radioactive decay and half-life | §6 |
| `phy26-s1` | Mass–energy, binding energy and accelerators | §1, §2 |
| `phy26-s2` | The standard model of matter | §3 |
| `phy26-s3` | Fission, fusion and nuclear power | §4, §5 |

## Count

26 chapters; 136 numbered items, grouped into 66 subsections. All 110 learning outcomes in the
specification are placed (13 in the Unifying Strand; 27, 24, 27 and 19 in Strands 1–4),
together with every "Students learn about" item.
