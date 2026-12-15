// STUB (2026-12-15): proves the maths page plays a Bear lesson before the full build. Replaced by the build.
(function () {
  "use strict";
  const IMG = { src: "./lessons/img/stat1-2025-q6b.webp", alt: "2025 exam picture, part (b): Eoin writes down 5 positive whole numbers, smallest to largest, with the facts median 9, mode 6, range 11, mean 10, and five empty answer boxes.", caption: "2025 Ordinary Level, Question 6(b)" };
  const steps = [
    { id: "intro", title: "Types of data and averages", part: 1, say: "Stub intro.", task: { type: "next", label: "Go" } },
    { id: "half", title: "Halfway", part: 1, milestone: "half", say: "Stub half.", task: { type: "next", label: "Carry on" } },
    { id: "B1", title: "The mean", part: 2, say: "Stub typed step.", task: { type: "type", prompt: "Find the mean of 3, 5, 6, 6, 9 and 10. Give a decimal.", note: "Model: 39 ÷ 6 = 6.5. Say if right; if wrong, show the total and the division. 2 lines." } },
    { id: "exam", title: "A real exam question", part: 2, say: "This is 2025 Ordinary Level, Paper 2, Question 6(b). Answer as you would in the exam: no notes, no hints. Do your working in your copybook, then type the key lines of your working and the five numbers.", img: IMG,
      task: { type: "questions", title: "2025 Ordinary Level, Q6(b): 10 marks", questions: ["(b) Eoin writes down 5 positive whole numbers, from smallest to largest. For these 5 numbers: the median is 9; the mode is 6; the range is 11; the mean is 10. Find the 5 numbers that Eoin writes down. (10 marks)"],
        note: "Exam marking: 2025 OL Q6(b), out of 10. Scale 10D (0, 3, 5, 7, 10): award only 0, 3, 5, 7 or 10. Model: 6, 6, 9, 12, 17 (3rd: the median, 9; the mode 6 is below 9, so 1st and 2nd; largest 6 + 11 = 17; total 5 \u00d7 10 = 50, 4th 50 \u2212 38 = 12). Scheme items: 1. Median of 9; 2. Mode of 6, 6; 3. Range of 11; 4. Mean of 10. Count an item correct when their five numbers have it (6, 6, 9, 10, 17 has the median, mode and range, but a mean of 9.6: three items). Fewer than five numbers: count the items their working shows. The mode item needs 6 more often than any other number. Low Partial (3): work of merit, for example, displays some knowledge of mean or median or range or mode; or one item correct. Mid Partial (5): two items correct. High Partial (7): three items correct. 10: all four, with or without working. No * applies on this part. Accept x, * or / for the signs. Say which items their numbers meet and give the score out of 10." } },
  ];
  (window.BEAR_LESSONS ||= {})["maths-statistics-1"] = { subject: "maths", title: "Statistics 1: Types of data and averages", parts: { 1: "Types of data and the averages of a list", 2: "Working back from a mean" }, steps };
})();
