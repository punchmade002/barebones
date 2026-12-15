// Lesson 1 of Maths maths22 Statistics: types of data and averages (drafts/lessons/maths/maths-statistics-1-outline.md,
// version 4 (split), stage 2, built with its open decisions' defaults). Played in Bear's chat by bear-chat.js. Bear's
// teaching is fixed text written here; the model only answers what the student types (a "type" step, on Haiku) or marks
// their boxes ("questions" on Sonnet), told the step's aim, model answer and traps in the step's note.
//
// Maths text is plain text: the player has no KaTeX. Step ids follow the outline: A = Teach A (stat-data-types),
// B = Teach B (stat-averages for a list, with the range in B4b), E = Teach E (working backwards, E1 and E1b). The
// outline's fix reserve is not a step: the player has no fix steps (LESSONS.md §14). A5 is optional: it is skipped once
// the student taps "I'm short on time" on the intro.
(function () {
  "use strict";

  const IMG = { src: "./lessons/img/stat1-2025-q6b.webp", alt: "2025 exam picture, part (b): Eoin writes down 5 positive whole numbers, smallest to largest, with the facts median 9, mode 6, range 11, mean 10, and five empty answer boxes.", caption: "2025 Ordinary Level, Question 6(b)" };

  const steps = [
    // ── Part 1: types of data, and the averages of a list ──
    { id: "intro", title: "Types of data and averages", part: 1, say: "Today: the kinds of data, then the three averages of a list, the mean, the median and the mode, and the range of a list. Then how to work backwards from a given mean.\n\nAverages are on the Ordinary Level Paper 2 every year from 2015 to 2026, and on the Higher Level papers in 7 of those 12 years. Every later statistics lesson uses the mean and the median.\n\nIf you're short on time, tap the \"I'm short on time\" button and I'll skip one extra step that nothing later in the lesson needs.\n\nHave your copybook, a pen and a calculator ready. First, three quick questions so I know where to start. Nothing's marked, and a guess is fine.", task: { type: "next", label: "Go", short: "I'm short on time" } },

    // ── Opening check: prerequisites only, not scored ──
    { id: "check-1", title: "Quick check 1 of 3", unscored: true, part: 1, say: "First check: the order of operations.", task: { type: "choice", prompt: "Calculate 2 × 5 + 3 × 4. Pick one.", options: [
      { text: "52", reply: "52 works left to right ((10 + 3) × 4). Multiply before you add: 10 + 12 = 22. Getting this order right matters in every working line today." },
      { text: "22", right: true, reply: "Yes. Multiply before you add: 10 + 12 = 22. Getting this order right matters in every working line today." },
      { text: "64", reply: "64 adds 5 + 3 first. There are no brackets, so multiply first: 10 + 12 = 22. Getting this order right matters in every working line today." },
    ] } },
    { id: "check-2", title: "Quick check 2 of 3", unscored: true, part: 1, say: "Second check: rounding.", task: { type: "choice", prompt: "Round 4.0837 to 2 decimal places. Pick one.", options: [
      { text: "4.08", right: true, reply: "Yes. The third decimal place is 3, less than 5, so keep 4.08. Exam questions often say how many decimal places, and the wrong number costs a mark." },
      { text: "4.09", reply: "4.09 rounds up, but the third decimal place is 3, less than 5, so keep 4.08. Exam questions often say how many decimal places, and the wrong number costs a mark." },
      { text: "4.1", reply: "4.1 has 1 decimal place, not 2. Keep two digits after the point: 4.08. Exam questions often say how many decimal places, and the wrong number costs a mark." },
    ] } },
    { id: "check-3", title: "Quick check 3 of 3", unscored: true, part: 1, say: "Third check: a one-step equation.", task: { type: "choice", prompt: "Solve 34 + t = 50. Pick one.", options: [
      { text: "16", right: true, reply: "Yes. To undo \"+ 34\", take 34 away: t = 50 − 34 = 16. You'll solve one like this near the end." },
      { text: "84", reply: "84 adds 34. To undo \"+ 34\", take 34 away: t = 50 − 34 = 16. You'll solve one like this near the end." },
      { text: "1.47", reply: "1.47 divides 50 by 34. t is added to 34, so subtract: 16. You'll solve one like this near the end." },
    ] } },

    // ── Hook ──
    { id: "A0", title: "The mean number of children", unscored: true, part: 1, say: "Five families have 0, 1, 2, 2 and 3 children. Every family has a whole number of children.\n\nThe mean, the median and the mode are three ways to give the typical value of data like this. This lesson teaches all three, and how to tell what kind of data it is.", visual: { id: "stat1-V1", frame: 1 },
      task: { type: "type", prompt: "Five families have 0, 1, 2, 2 and 3 children. Is the mean (the average) number of children per family a whole number or a decimal? Write one of the two, in one line. A guess is fine.",
        note: "Hook, not marked. Model: a decimal, 1.6 (8 children ÷ 5 families), taught later. Read what they wrote, don't teach yet. Quote a reason back only if they gave one. Accept x, * or / for the signs. 1-2 lines." } },

    // ── Teach A: types of data (stat-data-types) ──
    { id: "A1", title: "Numbers or labels", part: 1, say: "Data is **numerical** when each answer is an amount you could add up or average: goals, height, age. It is **categorical** when each answer is a label: eye colour, county.\n\nA number used as a name, like a jersey number, is a label: the average of jersey numbers means nothing.", visual: { id: "stat1-V2" },
      task: { type: "choice", prompt: "Which of these is numerical data? Pick one.", options: [
        { text: "A student's favourite band", reply: "A favourite band is a label, so it's categorical. The number of brothers and sisters is an amount you can add up and average, so that one is numerical." },
        { text: "The number of brothers and sisters a student has", right: true, reply: "Yes. You can add up brothers and sisters and find an average, so it's numerical." },
        { text: "A student's phone number", reply: "A phone number is a number used as a name: adding or averaging phone numbers means nothing, so it's categorical. The number of brothers and sisters is numerical: you can add it up." },
      ] } },
    { id: "A2", title: "Labels with an order", part: 1, say: "Categorical data comes in two kinds. **Ordinal**: the labels have a natural order (small, medium, large). **Nominal**: they have none (red, blue, green; Cork, Mayo).", visual: { id: "stat1-V3" },
      task: { type: "choice", prompt: "Which of these is categorical ordinal data? Pick one.", options: [
        { text: "A student's type of pet", reply: "Types of pet have no natural order, so that's nominal. Poor, fair and good do have an order, so the film rating is ordinal." },
        { text: "The way a student gets to school: walk, bus or car", reply: "Walk, bus and car have no natural order: nominal. The film rating is ordinal: poor comes before fair, and fair before good." },
        { text: "A film rating: poor, fair or good", right: true, reply: "Yes. Poor, fair and good go in an order, so it's ordinal." },
      ] } },
    { id: "A3", title: "Separate values or any value", part: 1, say: "Numerical data comes in two kinds too. **Discrete**: only separate values you could list, usually because it is counted (goals, pets). The number of children in a family, from the start, is counted: numerical discrete.\n\n**Continuous**: any value in a range is possible, usually because it is measured (time, mass, length). Separate values or any value in a range is the test; counted or measured is the usual sign.\n\nA trap: discrete doesn't mean \"whole numbers only\". Shoe sizes 40, 40.5, 41 are separate values you could list, with nothing allowed between them, so shoe size is discrete.", visual: { id: "stat1-V4", frame: 1 },
      task: { type: "choice", prompt: "Which of these is numerical continuous data? Pick one.", options: [
        { text: "The length of a leaf, in cm", right: true, reply: "Yes. Length is measured, and any value in a range is possible." },
        { text: "The number of cars in a car park", reply: "Cars are counted, so only separate values (40 or 41, never 40.6): discrete. A leaf's length is measured, and any value like 6.37 cm is possible, so that one is continuous." },
        { text: "The number of pages in a book", reply: "Pages are counted: separate values you could list, so discrete. A leaf's length is measured, so it's continuous." },
      ] } },
    { id: "A4", title: "Tick, then explain", part: 1, say: "On the paper this comes as \"Tick one box … Explain your choice.\" The tick alone earns only low partial credit: the reason earns the rest.\n\nHere's how I'd answer it for height: \"Numerical continuous. Height is a number and can take an infinity of values between any two consecutive whole numbers (it is measured).\"\n\nYour turn. I'll give the type; you write the reason.", visual: { id: "stat1-V4", frame: 2 },
      task: { type: "type", prompt: "The number of text messages each student sent yesterday is numerical discrete data. Explain why it is numerical discrete: say what kind of values the number of messages can take. One line.",
        note: "Half-done. Model: messages are counted, so they take separate values you could list (12, 13, 14), not any value in a range. 'It is counted' or 'you can't send part of a message' is right. If they only say 'it's a number', it's partly: that makes it numerical, not discrete; ask whether it takes separate values or any value in a range. If 'because it's a whole number', it's partly: say separate values you could list. Accept x, * or / for the signs. 1 line." } },
    { id: "A5", title: "One value or two", optional: true, part: 1, say: "**Univariate** data records one value for each person or thing (the heights of a class). **Bivariate** data records two values for each, kept in pairs (the height and arm span of each student).\n\nBivariate data is what scatter plots show (Statistics 7).", visual: { id: "stat1-V5" },
      task: { type: "choice", prompt: "Which of these is bivariate data? Pick one.", options: [
        { text: "The weights of 30 dogs", reply: "The weights are one value for each dog, so univariate. The cars have two values each, age and price, kept in pairs: that one is bivariate." },
        { text: "The age and the price of each of 30 used cars", right: true, reply: "Yes. Two values for each car, kept in pairs." },
        { text: "The favourite colours of 30 students", reply: "Colours are one value for each student (and categorical): univariate. The cars, with an age and a price each, are bivariate." },
      ] } },

    // ── Teach B: mean, median, mode and range of a list (stat-averages) ──
    { id: "B1", title: "The mean", part: 1, say: "The mean is the total shared out equally: add all the values, then divide by how many there are.\n\nThe five families from the start: 0 + 1 + 2 + 2 + 3 = 8 children, 8 ÷ 5 = 1.6. No family has 1.6 children.\n\nThe mean doesn't have to be one of the values, or a whole number, even for counted data, so don't round it unless the question asks. Every value counts, repeats included. Work it in your copybook, then type.", visual: { id: "stat1-V1", frame: 2 },
      task: { type: "type", prompt: "Find the mean of 3, 5, 6, 6, 9 and 10. Give the total, then the mean.",
        note: "Model: 3 + 5 + 6 + 6 + 9 + 10 = 39; 39 ÷ 6 = 6.5. If 7.8, they divided by 5: count the values, there are 6. If 6.6, they left out the second 6: every value counts. If 7 or 6, they rounded: the mean can be a decimal. Accept x, * or / for the signs. 1 line." } },
    { id: "B2", title: "The median: an odd number of values", part: 1, say: "Put the values in order, smallest to largest, first. A repeated value stays in every time it appears. With an odd number of values, the median is the one in the middle: for n values it is at position (n + 1) ÷ 2.\n\nWorked example: 9, 3, 7, 4, 7, 6, 5 in order is 3, 4, 5, 6, 7, 7, 9; (7 + 1) ÷ 2 = 4, the 4th value, 6, with 3 values before it and 3 after it in the ordered row.\n\nA trap: (n + 1) ÷ 2 gives the position, not the median. Work it in your copybook, then type.", visual: { id: "stat1-V6", frame: 1 },
      task: { type: "type", prompt: "Find the median of 14, 9, 21, 6 and 17. Give the ordered list, then the median.",
        note: "Model: 6, 9, 14, 17, 21; (5 + 1) ÷ 2 = 3, the 3rd value, 14. If 21, they took the middle of the unordered list: confront it, order first. If 3, they gave the position, not the value. Accept x, * or / for the signs. 1 line." } },
    { id: "B3", title: "The median: an even number of values", part: 1, say: "With an even number there is no single middle value. (n + 1) ÷ 2 then gives a half, like 3.5: the median is halfway between the two values either side of that position. Add them and halve.\n\nWorked example: 4, 10, 7, 2, 9, 6 in order is 2, 4, 6, 7, 9, 10; (6 + 1) ÷ 2 = 3.5, so halfway between the 3rd and 4th values, (6 + 7) ÷ 2 = 6.5.\n\nYour turn. I'll give you the count and the position; you put the values in order and find the middle two. Work it in your copybook, then type.", visual: { id: "stat1-V6", frame: 2 },
      task: { type: "type", prompt: "These 8 values are not in order: 26, 15, 30, 12, 15, 21, 22, 18. (8 + 1) ÷ 2 = 4.5, so the median is halfway between the 4th and 5th values. Put the values in order, then give the median as a number.",
        note: "Half-done, invented. Model: 12, 15, 15, 18, 21, 22, 26, 30; (18 + 21) ÷ 2 = 19.5. If 21, check their list: both 15s stay in. If 18, confront it: halfway between the middle two. If 4.5, that's the position, not the value. If 13.5, they took the middle two of the unordered list (12 and 15): order first. Accept x, * or / for the signs. 1 line." } },
    { id: "B4", title: "The mode", part: 1, say: "The mode is the value that appears most often. The mode is the value, not how many times it appears.\n\nIn the five families from the start, the mode is 2 children (two families had 2). The three names, once more: the mean shares out, the median is the middle, the mode is the most common. Work it in your copybook, then type.", visual: { id: "stat1-V7", frame: 1 },
      task: { type: "type", prompt: "Find the mode of 4, 9, 2, 9, 5, 1, 9. Give a number.",
        note: "Model: 9, which appears 3 times. If 3, that's how often, not the value: the mode is 9. If 5, that's the median, the middle. If 5.57 or 5.6, that's the mean. The mode is the most common value. Accept x, * or / for the signs. 1 line." } },
    { id: "B4b", title: "The range", part: 1, say: "The range is not an average: it says how spread out the values are. The range is the largest value minus the smallest.\n\nIt is one number, never an interval like \"from 4 to 15\". (Statistics 5 measures spread in other ways.)", visual: { id: "stat1-V14" },
      task: { type: "choice", prompt: "Find the range of 12, 30, 7, 25 and 18. Pick one.", options: [
        { text: "23", right: true, reply: "Yes. The largest minus the smallest, 30 − 7 = 23: one number." },
        { text: "7 to 30", reply: "7 to 30 gives the smallest and the largest, but the range is one number: 30 − 7 = 23." },
        { text: "18", reply: "18 is the median, the middle of 7, 12, 18, 25, 30. The range is the largest minus the smallest: 30 − 7 = 23." },
      ] } },
    { id: "B5", title: "Which average fits labels", part: 1, say: "For categorical nominal data the mode is the only average: you can find the most common favourite subject, but you can't add subjects for a mean or put them in order for a median.", visual: { id: "stat1-V7", frame: 2 },
      task: { type: "choice", prompt: "A class records the county each student was born in. Which average can be found for this data? Pick one.", options: [
        { text: "The mean", reply: "The mean needs you to add the values, and you can't add counties. The mode can be found: the most common county." },
        { text: "The median", reply: "The median needs the values in order, and counties have no order. The mode can be found: the most common county." },
        { text: "The mode", right: true, reply: "Yes. The most common county is the mode." },
      ] } },
    { id: "B6", title: "What the median tells you", part: 1, say: "The median is the middle of the ordered list: as many values come before it as after it. Count places in the list: a repeated value takes a place each time it appears.\n\nWhen a question asks what the median means, name both halves, with the number and the people in the question.\n\nA worked example: \"The median mark of 30 students is 62. This means half the students, 15, scored 62 or more, and half, 15, scored 62 or less.\"\n\nNow a real Ordinary Level part. Try it alone.", visual: { id: "stat1-V8" },
      task: { type: "type", prompt: "A sample of 500 girls had their heights measured. 2015 Ordinary Level Q9(b)(iii): The median height of the girls in the sample is 164.5 cm. Explain what this means in the context of the heights of the 500 girls. One or two lines.",
        note: "Done alone, 2015 OL Q9(b)(iii), 5 marks, scale 5B (0, 3, 5). Model: 250 girls are 164.5 cm tall or taller and 250 are 164.5 cm tall or shorter. Full credit: indicates the middle of the sample. Partial credit (3): an incomplete explanation, e.g. 'Half are tall'. If 'the average height', confront it: say what is on each side of 164.5 cm. Help one step at a time, never the whole answer. Accept x, * or / for the signs. 2 lines." } },

    // ── Round 1 (marked, invented questions) ──
    { id: "round-1", title: "Marked round 1", part: 1, say: "Your first marked round. Notes closed. Work each one in your copybook first, then type your answers.",
      task: { type: "questions", title: "Round 1", questions: [
        "Classify the mass of a newborn baby as categorical nominal, categorical ordinal, numerical discrete or numerical continuous, and give a reason in one line.",
        "Find the mean of 2, 4, 4, 5 and 10. Give a number.",
        "Find the median of 11, 3, 8, 6, 14 and 9. Give a number.",
        "Find the mode of 5, 8, 2, 8, 5, 8 and 1. Give a number.",
        "Find the range of 41, 18, 33, 52, 26 and 47. Give a number.",
      ],
        note: "Model answers. 1: numerical continuous: mass is measured and can take any value in a range, like 3.45 kg. 2: 25 ÷ 5 = 5. 3: in order 3, 6, 8, 9, 11, 14; (8 + 9) ÷ 2 = 8.5. 4: 8 (three times). 5: 52 − 18 = 34. If question 1 has the type with no reason, it's partly. If question 3 is 7, they took the middle two of the unordered list (8 and 6): confront it, order first. If question 3 is 8 or 9, halfway between the middle two. If question 3 is 3.5, that's the position. If question 4 is 3, they gave how often, not the value. If question 5 is '18 to 52', the range is one number: 34. If 52, that's the largest value: take away the smallest. Accept x, * or / for the signs. Mark each right, partly or wrong, and fix what's wrong." } },
    { id: "half", title: "Halfway", part: 1, milestone: "half", say: "That's the kinds of data, the three averages of a list and the range. The second half works backwards from a given mean, finds a list of numbers from its averages and range, and ends on a real Ordinary Level question.", task: { type: "next", label: "Start the second half" } },

    // ── Part 2: working backwards from a given mean ──
    // ── Teach E: working backwards from a given average (stat-averages) ──
    { id: "E1", title: "From a mean back to a total", part: 2, say: "If the mean is total ÷ how many, then total = mean × how many.\n\nWorked example: four numbers have a mean of 15, so they add to 4 × 15 = 60; three of them are 10, 12 and 20, which add to 42; the fourth is 60 − 42 = 18.\n\nA trap: the mean is not one of the values, and averaging the known numbers gives nothing. Use mean × how many.\n\nNow a real Ordinary Level part, half done. I'll write the first line, the mean as total ÷ how many: (15 + 16 + 19 + t + 26) ÷ 5 = 19.6.\n\nThat first line alone, the formula with every number in, is worth 5 of the 10 marks on this part's marking scheme. Work it in your copybook, then type.", visual: { id: "stat1-V11" },
      task: { type: "type", prompt: "Five students' scores were 15, 16, 19, t and 26, where t ∈ N (t is a natural number: 1, 2, 3 and so on). 2024 Ordinary Level Q1(b): The mean of the five scores is 19.6. Work out the value of t. The first line is (15 + 16 + 19 + t + 26) ÷ 5 = 19.6. Type the total of the five scores, then t.",
        note: "Half-done, 2024 OL Q1(b), 10 marks, scale 10C (0, 4, 5, 10). Model: total 19.6 × 5 = 98; the four known scores add to 76; t = 98 − 76 = 22. Bear's line is High Partial (5); 98 and t = 22 complete it to 10. If wrong, ask for their total of the five scores. If 19, they averaged the four known scores: confront it, the mean gives the total, 19.6 × 5. If 3.92 or 4, they divided by 5 instead of multiplying. Help one step at a time. Accept x, * or / for the signs. 1 line." } },
    { id: "E1b", title: "Find the numbers from their averages and range", part: 2, say: "Some questions give the averages and the range, and ask for the values. Write the values in order as blanks, then use one fact at a time.\n\nThe median of five values is the 3rd. The mode turns up most, so at least twice: it fills at least two places on its side of the median, the 1st and 2nd if it is below the median, the 4th and 5th if it is above.\n\nThe range is the largest minus the smallest, so it works backwards too: the largest is the smallest + the range. The mean gives the total, mean × how many.\n\nWorked example: five whole numbers, smallest to largest, have a median of 8, a mode of 10 and a mean of 7, and the smallest is 3.\n\nThe 3rd is 8. 10 must appear at least twice, and it is above 8, so the 4th and 5th are 10. The total is 5 × 7 = 35, so the 2nd is 35 − 3 − 8 − 10 − 10 = 4. The numbers: 3, 4, 8, 10, 10.\n\nYour turn, with the mode below the median and no mean. Work it in your copybook, then type.", visual: { id: "stat1-V15" },
      task: { type: "type", prompt: "Five whole numbers, written from smallest to largest, have a median of 7, a mode of 4 and a range of 10. The 4th number can't be found from these facts. Give the 1st, 2nd, 3rd and 5th numbers.",
        note: "Half-done, invented. Model: 4, 4, 7, then the 5th is 4 + 10 = 14; the 4th is any whole number from 8 to 13. The mode 4 is below the median 7, so the two 4s are the 1st and 2nd. If the 4s are 4th and 5th, the list is out of order: 4 is below 7. If the 5th is 10, they gave the range: the largest is the smallest + the range, 4 + 10 = 14. If the 3rd is 4, the median is the 3rd: 7. Help one step at a time. Accept x, * or / for the signs. 1 line." } },

    // ── Before the paper ──
    { id: "before", title: "Habits for the paper", part: 2, redo: true, say: "Last thing before a real exam question. Five habits.\n\nOrder the values before you find a median, repeats included. Ordering is one of the three things marked when a median is asked for (2024 Ordinary Level Q1(a)). To explain a median, use the question's people and numbers. The median is the middle of the ordered list: as many values come before it as after it.\n\nThe mode is a value, never a frequency. The range is one number, the largest value minus the smallest, never an interval like 'from 4 to 15'.\n\nWrite total ÷ how many with every number in before you work it out. That line earns high partial credit if the arithmetic slips (2023 and 2024 Ordinary Level). A right answer with no working doesn't always earn full marks: on 2025 Higher Level Q4(c) it earned 3 of 10. So always write the line.\n\nRound exactly as asked: wrong rounding costs a mark. A given mean gives you a total, mean × how many. Work in your copybook; in the box, type the key lines.\n\nWhen a question gives the median, mode, range or mean and asks for the values, write the values in order as blanks and fill one fact at a time: the median is the middle place, the mode fills at least two places, the largest is the smallest plus the range, and the total is mean × how many.", task: { type: "next", label: "I'm ready" } },

    // ── Exam: 2025 OL Q6(b), 10 marks (copied from the stub, verified in a browser run) ──
    { id: "exam", title: "A real exam question", part: 2, say: "This is 2025 Ordinary Level, Paper 2, Question 6(b). Answer as you would in the exam: no notes, no hints. Do your working in your copybook, then type the key lines of your working and the five numbers.", img: IMG,
      task: { type: "questions", title: "2025 Ordinary Level, Q6(b): 10 marks", questions: ["(b) Eoin writes down 5 positive whole numbers, from smallest to largest. For these 5 numbers: the median is 9; the mode is 6; the range is 11; the mean is 10. Find the 5 numbers that Eoin writes down. (10 marks)"],
        note: "Exam marking: 2025 OL Q6(b), out of 10. Scale 10D (0, 3, 5, 7, 10): award only 0, 3, 5, 7 or 10. Model: 6, 6, 9, 12, 17 (3rd: the median, 9; the mode 6 is below 9, so 1st and 2nd; largest 6 + 11 = 17; total 5 × 10 = 50, 4th 50 − 38 = 12). Scheme items: 1. Median of 9; 2. Mode of 6, 6; 3. Range of 11; 4. Mean of 10. Count an item correct when their five numbers have it (6, 6, 9, 10, 17 has the median, mode and range, but a mean of 9.6: three items). Fewer than five numbers: count the items their working shows. The mode item needs 6 more often than any other number. Low Partial (3): work of merit, for example, displays some knowledge of mean or median or range or mode; or one item correct. Mid Partial (5): two items correct. High Partial (7): three items correct. 10: all four, with or without working. No * applies on this part. Accept x, * or / for the signs. Say which items their numbers meet and give the score out of 10." } },

    // ── Close ──
    { id: "close", title: "Back to the families", unscored: true, part: 2, say: "At the start, whether the mean of 0, 1, 2, 2 and 3 children was a whole number was a guess. Now you know it is 1.6. One last case, not marked.", task: { type: "type", prompt: "Six families have 0, 1, 1, 2, 3 and 4 children. Find the mean number of children per family, correct to 2 decimal places, and the median.",
      note: "Close, not marked. Model: mean 11 ÷ 6 = 1.83; median halfway between the 3rd and 4th, (1 + 2) ÷ 2 = 1.5. If the mean is rounded to 2, say the mean can be a decimal. If the median is 1 or 2, halfway between the middle two. Accept x, * or / for the signs. 2 lines, then say the lesson is done and that a quick re-check in a few days will make it stick." } },
  ];

  window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {
    "maths-statistics-1": { subject: "maths", title: "Statistics 1: Types of data and averages", parts: { 1: "Types of data, and the averages of a list", 2: "Working backwards from a given mean" }, steps },
  });
})();
