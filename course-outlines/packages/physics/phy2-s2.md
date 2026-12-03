# Package: phy2-s2 — The equations of motion

- **loId:** `phy2-s2` · **chapterId:** `phy2` · **syllabusRef:** 1.1.3 (and the 1.1 "Students learn about" column)
- **Syllabus:** 1.1.3 "derive the kinematic equations" (bold in the specification: **[HL]**).
  Learn about: "the kinematics equations under constant acceleration: v = u + at, s = ut + ½at²,
  v² = u² + 2as". The equations themselves are normal type (Ordinary and Higher Level); the
  derivation is Higher Level only.
- **Prepared by:** a higher model, 2026-11-28. Definitions of displacement, velocity,
  acceleration, and the graph skills (gradient, area) are in "Describing motion and motion
  graphs"; refer to them, don't redo them. The measuring experiment is in "Investigation:
  constant and varying motion". The equation a = g near Earth is just a value of acceleration
  here; where g comes from and how to measure it belong to the notes on Gravity. Forces
  causing the acceleration (F = ma) belong to the notes on Forces and Newton's laws, which
  combine F = ma with these equations.

### 1. Must cover

When the equations apply (one block)
- [ ] E1 The three kinematic equations are a model of straight-line motion under constant (uniform) acceleration: the acceleration does not change in size or direction during the motion.
- [ ] E2 Symbols (as printed in the specification): u = initial velocity, v = final velocity, a = acceleration, s = displacement, t = time. All are measured in the same chosen positive direction; u, v, a and s can each be negative.
- [ ] E3 Units: u and v in m s⁻¹; a in m s⁻²; s in m; t in s. Convert km h⁻¹, cm and minutes to SI units first.
- [ ] E4 The equations do not apply when the acceleration varies (e.g. a car with changing engine force, or a falling object when air resistance becomes large). In that case use a graph (gradient and area).
- [ ] E5 Constant velocity is the special case a = 0: v = u and s = ut (the same as s = vt).

The three equations (one block)
- [ ] Q1 v = u + at (final velocity from initial velocity, acceleration and time; no s).
- [ ] Q2 s = ut + ½at² (displacement from initial velocity, acceleration and time; no v).
- [ ] Q3 v² = u² + 2as (final velocity from initial velocity, acceleration and displacement; no t).
- [ ] Q4 Each equation leaves out one of the five quantities, so each is chosen according to which quantity is neither given nor wanted: the equation with no s is v = u + at; with no v it is s = ut + ½at²; with no t it is v² = u² + 2as.
- [ ] Q5 (assumed) A fourth useful form for constant acceleration: s = ½(u + v)t, which says displacement = average velocity × time, where the average velocity is (u + v)/2 only when the acceleration is constant. It is used in the derivations; whether it is printed in the Formulae and Tables booklet is not checked, so the notes should not say it is.
- [ ] Q6 (assumed) Special cases: starting from rest, u = 0, so v = at, s = ½at², v² = 2as; coming to rest, v = 0.
- [ ] Q7 (assumed) Units check (unit analysis): each term in an equation has the same unit: in v = u + at, m s⁻¹ = m s⁻¹ + (m s⁻²)(s); in s = ut + ½at², m = (m s⁻¹)(s) + (m s⁻²)(s²); in v² = u² + 2as, m² s⁻² = m² s⁻² + (m s⁻²)(m). The number ½ and the 2 have no units. A formula with terms of different units is wrong.

Solving problems (one block)
- [ ] P1 The method (one step per bullet in the notes): (1) draw a sketch and choose the positive direction; (2) list u, v, a, s, t, marking the one wanted and writing "0" for "from rest" or "to rest"; (3) choose the equation that has the three known quantities and the wanted one; (4) rearrange, substitute with units and calculate; (5) state the answer with unit, sign and direction; (6) check it is sensible.
- [ ] P2 Find the acceleration from a change in velocity and a time (use v = u + at).
- [ ] P3 Find the displacement while accelerating (use s = ut + ½at² when t is known; v² = u² + 2as when t is not).
- [ ] P4 Find the stopping distance or braking acceleration (v = 0; use v² = u² + 2as; the acceleration is negative).
- [ ] P5 Two-stage problems: the final velocity of stage 1 is the initial velocity of stage 2; add the displacements and the times. Draw a v–t graph to check.
- [ ] P6 When a quadratic in t arises (s = ut + ½at² with s, u, a known), the solution is the positive root that makes physical sense (the other is a time before the motion began or when the object has returned).
- [ ] P7 Free-fall problems use the same equations with a = g = 9.8 m s⁻². Take down as positive for a falling object (then a = +9.8 m s⁻²), or up as positive (then a = −9.8 m s⁻²); the answer must be consistent with that choice. For an object thrown up, v = 0 at the highest point.
- [ ] P8 In free fall (air resistance ignored), all objects have the same acceleration; the equations then do not depend on the mass. Air resistance makes this model less accurate for light objects or high speeds, which is where the "model" breaks down.
- [ ] P9 Using the equations with a graph: the equations can be read off a v–t graph, where the area is s and the gradient is a (see Derivations).
- [ ] P10 Question phrasing: "from rest", "comes to rest", "uniformly", "constant" each give a known value (u = 0, v = 0, a constant).

Derivations (Higher Level only; one block)
- [ ] V1 [HL] Derivation of v = u + at from the definition of acceleration: a = Δv/Δt = (v − u)/t, so at = v − u, so v = u + at. (Start from the definition: acceleration is the rate of change of velocity.)
- [ ] V2 [HL] Derivation of s = ut + ½at² from a velocity–time graph: for uniform acceleration the graph is a straight line from u at t = 0 to v at time t. The displacement is the area under the line, a rectangle (height u, width t) plus a triangle (base t, height v − u): s = ut + ½t(v − u). Substituting v − u = at gives s = ut + ½at².
- [ ] V3 [HL] The same result from the average velocity: for uniform acceleration the average velocity is (u + v)/2, so s = ½(u + v)t. Substituting v = u + at gives s = ½(2u + at)t = ut + ½at².
- [ ] V4 [HL] Derivation of v² = u² + 2as, route 1 (the marking-scheme route used in 2017): start with v = u + at; square both sides: v² = u² + 2uat + a²t²; take 2a out of the last two terms: v² = u² + 2a(ut + ½at²); the bracket is s, so v² = u² + 2as.
- [ ] V5 [HL] Derivation of v² = u² + 2as, route 2: from V1 write t = (v − u)/a; substitute in s = ½(u + v)t to get s = (v + u)(v − u)/2a = (v² − u²)/2a, so v² = u² + 2as.
- [ ] V6 [HL] An answer to "derive" should state the starting definitions (a = (v − u)/t, or the graph), show each algebraic step, and end with the required formula. Marks are given for the starting equation, the correct intermediate steps and the final expression (and one mark is lost if the final expression is not stated).
- [ ] V7 [HL] In a derivation the assumptions must be stated: motion in a straight line with constant acceleration.

### 2. Checked facts and examples

| Item | Fact |
|---|---|
| Q1–Q3 | v = u + at; s = ut + ½at²; v² = u² + 2as (the three equations in the specification). |
| P7 | g = 9.8 m s⁻² (the value the SEC papers use in the exam; one sample paper also uses 9.81, so use the value the question gives). |
| P2 | Worked example (sample data, in the style of an exam item): a plane accelerates uniformly from rest on a runway and reaches 250 km h⁻¹ in 30 s. v = 250/3.6 = 69.4 m s⁻¹; a = (69.4 − 0)/30 = 2.31 m s⁻², which is 0.236 g (a/g = 2.31/9.8). |
| P3 | Worked example (sample data): a trolley with u = 0.50 m s⁻¹ accelerates at 0.80 m s⁻² for 3.0 s. s = 0.50 × 3.0 + ½ × 0.80 × 3.0² = 1.5 + 3.6 = 5.1 m. v = 0.50 + 0.80 × 3.0 = 2.9 m s⁻¹. Check with s = ½(u + v)t = ½ × 3.4 × 3.0 = 5.1 m. |
| P4 | Worked example (sample data): a car moving at 25 m s⁻¹ stops in 50 m with constant braking. v² = u² + 2as: 0 = 625 + 2a(50), so a = −6.25 m s⁻² (6.25 m s⁻² opposite to the motion). Time: t = (0 − 25)/(−6.25) = 4.0 s. |
| P5 | Worked example (sample data): a car goes from rest at 2.0 m s⁻² for 5.0 s, then at constant velocity for 8.0 s. Stage 1: v = 2.0 × 5.0 = 10 m s⁻¹; s₁ = ½ × 2.0 × 25 = 25 m. Stage 2: s₂ = 10 × 8.0 = 80 m. Total 105 m in 13 s; average speed 105/13 = 8.1 m s⁻¹. |
| P6 | Worked example (sample data): from rest at 4.0 m s⁻², how long to cover 50 m? 50 = ½ × 4.0 × t², t² = 25, t = 5.0 s (take the positive root). |
| P7 | Worked example (sample data), a ball thrown vertically up at 14 m s⁻¹, take up as positive: a = −9.8 m s⁻². At the top v = 0: 0 = 14² + 2(−9.8)s, s = 196/19.6 = 10 m. Time up: 0 = 14 − 9.8t, t = 1.43 s; time to return to the thrower's hand = 2 × 1.43 = 2.86 s; it returns with speed 14 m s⁻¹ downward. |
| P7 | Worked example (sample data), an object dropped from rest from a height of 20 m, down as positive: v² = 0 + 2(9.8)(20) = 392, v = 19.8 m s⁻¹ (3 s.f.); t = 19.8/9.8 = 2.02 s. |
| V2 | Marking-scheme style: the derivation of v² = u² + 2as was asked in 2017 HL and the derivation of v = u + at (after defining acceleration) in 2021 HL. |

### 3. Traps

- The equations work only for constant acceleration. Don't use them for a skydiver whose acceleration is falling, a car with a changing force, or anything where the v–t graph is curved.
- s is displacement (change in position), not the total distance; for a ball that goes up and comes back, s = 0 when it returns to the start.
- Mixing signs: choose one positive direction and keep it. A body thrown up has u > 0 and a = −9.8; a body thrown down has u < 0 if up is positive. Final speed of a ball thrown up and caught at the same level equals the initial speed, with the opposite sign.
- v² = u² + 2as: you can't take the square root of each term separately. v = √(u² + 2as); the sign of v must be decided from the physical situation (the square root gives ±).
- v² = (u + at)² is not v² = u² + a²t²; the middle term 2uat is not zero.
- ½at² is not (½at)²; t² multiplies first. Write the substitution with brackets.
- Using km h⁻¹ or cm directly: convert first. The factor between km h⁻¹ and m s⁻¹ is 3.6, not 60 or 1000.
- At the highest point the velocity is zero but the acceleration is still −9.8 m s⁻² (g, downwards); it isn't zero.
- Don't use v = Δs/Δt with the equations of motion when velocity is changing: Δs/Δt gives only the average velocity.
- The experiment that measures g (free fall, pendulum, pressure and gravitational models) belongs to the notes on Gravity: here g is just a known acceleration. Projectile motion (launch at an angle) and circular motion aren't part of this chapter: don't teach them. Don't derive F = ma or use forces here.
- For [HL]: mark only the derivations as Higher Level; the equations and the problems are for everyone.

### 4. What exams ask (topics only)

Past papers are from the previous syllabus (examined to June 2026):
- Derive v = u + at after defining acceleration (2021 HL Q6(a)); marks for "rate of change of velocity", the equation with notation, and rearrangement.
- Derive v² = u² + 2as (2017 HL Q6, with a bungee jump); marks for v = u + at, squaring, collecting 2a(ut + ½at²), and stating the result. The same question then asked a calculation of speed after a fall from rest (using g).
- Use v = u + at to find an acceleration from a velocity in km h⁻¹ and a time, then give it as a multiple of g (2023 HL Q6(a), the plane on the runway).
- Calculate the time to reach top speed and the distance travelled at that speed (2017 OL, 2018 OL: acceleration from rest, then constant speed); distance travelled from rest at a given acceleration (2021 OL, s = ½at²); speed and time after falling from a height (2023 OL, the carriage; the 2024 HL slide used energy conservation, which belongs to the notes on Work, energy and power); acceleration of a jet from its top speed and time (2019 OL).
- Questions with a force-based acceleration (the car rolling downhill with friction; the lift) use these equations after F = ma: that part belongs to the notes on Forces and Newton's laws.
- Projectile questions (2020 HL, 2021 HL ball kicked at an angle) used the old syllabus; the 2025 specification covers motion in a straight line only. Leave them out.

New-format sample papers (SEC, April 2025; `physics-exam-info.js`): the summary lists no stand-alone question on the equations of motion. It does show Sample 1 Q1(c)(iii), a lift accelerating upwards, where the acceleration is used with F = ma; Sample 2 Q6(ii), "derive an equivalent resistance" (the same kind of "derive" command, with working shown); and "check by unit analysis" and "predict the change" parts, which fit the units check (Q7) and "what happens if u or a doubles" reasoning. Whether the kinematic equations are printed in the Formulae and Tables booklet is not checked, so students should learn them. Expect to be tested on choosing, rearranging, converting units and explaining.

### 5. Practice questions to write

1. 8 marks: "A van travelling at 12 m s⁻¹ accelerates uniformly at 1.5 m s⁻² for 6.0 s. Calculate (i) its final velocity, (ii) the distance it travels in the 6.0 s." Model answer: Q1, Q2, P1; (i) v = 12 + 1.5 × 6.0 = 21 m s⁻¹; (ii) s = 12 × 6.0 + ½ × 1.5 × 36 = 72 + 27 = 99 m.
2. 6 marks: "A cyclist moving at 11 m s⁻¹ brakes uniformly and stops in 22 m. Calculate her acceleration and the time to stop." Model answer: Q3, P4; a = −121/44 = −2.75 m s⁻²; t = 11/2.75 = 4.0 s.
3. 8 marks (Higher Level): "A particle moves in a straight line with constant acceleration a, changing its velocity from u to v in time t. Derive the equation s = ut + ½at² for its displacement s, using a velocity–time graph." Model answer: V2 (and V1 for v − u = at), V6, V7 (the graph, the area as a rectangle plus a triangle, substitution).
4. 6 marks: "A ball is thrown straight up at 18 m s⁻¹. Calculate the maximum height it reaches and the time it takes to return to its starting point. (g = 9.8 m s⁻².)" Model answer: P7, Q3, Q1; h = 324/19.6 = 16.5 m; t = 2 × 18/9.8 = 3.67 s. Must state the sign convention.
