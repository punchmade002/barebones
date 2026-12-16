# maths-statistics-1: Statistics 1: Types of data and averages

Plain text of the built lesson, in step order. (RIGHT) marks a choice step's right option.

## intro: Types of data and averages (part 1, next)
- say: Today: the kinds of data, then the three averages of a list, the mean, the median and the mode, and the range of a list. Then how to work backwards: from a given mean to a total, and from the averages and range to the numbers themselves. Averages are on the Ordinary Level Paper 2 every year from 2015 to 2026, and on the Higher Level papers in 7 of those 12 years. Every later statistics lesson uses the mean and the median. If you're short on time, tap the "I'm short on time" button and I'll skip one extra step that nothing later in the lesson needs. Have your copybook, a pen and a calculator ready. First, three quick questions so I know where to start. Nothing's marked, and a guess is fine.
- task.label: Go
- task.short: I'm short on time

## check-1: Quick check 1 of 3 (part 1, choice, unscored)
- say: First check: the order of operations.
- task.prompt: Calculate 2 × 5 + 3 × 4. Pick one.
- task.options[1].text: 52
- task.options[1].reply: 52 works left to right ((10 + 3) × 4). Multiply before you add: 10 + 12 = 22. Getting this order right matters in every working line today.
- task.options[2].text (RIGHT): 22
- task.options[2].reply: Yes. Multiply before you add: 10 + 12 = 22. Getting this order right matters in every working line today.
- task.options[3].text: 64
- task.options[3].reply: 64 adds 5 + 3 first. There are no brackets, so multiply first: 10 + 12 = 22. Getting this order right matters in every working line today.

## check-2: Quick check 2 of 3 (part 1, choice, unscored)
- say: Second check: rounding.
- task.prompt: Round 4.0837 to 2 decimal places. Pick one.
- task.options[1].text (RIGHT): 4.08
- task.options[1].reply: Yes. The third decimal place is 3, less than 5, so keep 4.08. Exam questions often say how many decimal places, and the wrong number costs a mark.
- task.options[2].text: 4.09
- task.options[2].reply: 4.09 rounds up, but the third decimal place is 3, less than 5, so keep 4.08. Exam questions often say how many decimal places, and the wrong number costs a mark.
- task.options[3].text: 4.1
- task.options[3].reply: 4.1 has 1 decimal place, not 2. Keep two digits after the point: 4.08. Exam questions often say how many decimal places, and the wrong number costs a mark.

## check-3: Quick check 3 of 3 (part 1, choice, unscored)
- say: Third check: a one-step equation.
- task.prompt: Solve 34 + t = 50. Pick one.
- task.options[1].text (RIGHT): 16
- task.options[1].reply: Yes. To undo "+ 34", take 34 away: t = 50 − 34 = 16. You'll solve one like this near the end.
- task.options[2].text: 84
- task.options[2].reply: 84 adds 34. To undo "+ 34", take 34 away: t = 50 − 34 = 16. You'll solve one like this near the end.
- task.options[3].text: 1.47
- task.options[3].reply: 1.47 divides 50 by 34. t is added to 34, so subtract: 16. You'll solve one like this near the end.

## A0: The mean number of children (part 1, type, unscored)
- picture: {"id":"stat1-V1","frame":1}
- say: Five families have 0, 1, 2, 2 and 3 children. Every family has a whole number of children. The mean, the median and the mode are three ways to give the typical value of data like this. This lesson teaches all three, and how to tell what kind of data it is.
- task.prompt: Five families have 0, 1, 2, 2 and 3 children. Is the mean (the average) number of children per family a whole number or a decimal? Write one of the two, in one line. A guess is fine.
- task.note: Hook, not marked. Model: a decimal, 1.6 (8 children ÷ 5 families), taught later. Read what they wrote, don't teach yet: say they'll find out in the averages part of the lesson. Quote a reason back only if they gave one. Accept x, * or / for the signs. 1-2 lines.

## A1: Numbers or labels (part 1, choice)
- picture: {"id":"stat1-V2"}
- say: Data is **numerical** when each answer is an amount you could add up or average: goals, height, age. It is **categorical** when each answer is a label: eye colour, county. A number used as a name, like a jersey number, is a label: the average of jersey numbers means nothing.
- task.prompt: Which of these is numerical data? Pick one.
- task.options[1].text: A student's favourite band
- task.options[1].reply: A favourite band is a label, so it's categorical. The number of brothers and sisters is an amount you can add up and average, so that one is numerical.
- task.options[2].text (RIGHT): The number of brothers and sisters a student has
- task.options[2].reply: Yes. You can add up brothers and sisters and find an average, so it's numerical.
- task.options[3].text: A student's phone number
- task.options[3].reply: A phone number is a number used as a name: adding or averaging phone numbers means nothing, so it's categorical. The number of brothers and sisters is numerical: you can add it up.

## A2: Labels with an order (part 1, choice)
- picture: {"id":"stat1-V3"}
- say: Categorical data comes in two kinds. **Ordinal**: the labels have a natural order (small, medium, large). **Nominal**: they have none (red, blue, green; Cork, Mayo).
- task.prompt: Which of these is categorical ordinal data? Pick one.
- task.options[1].text: A student's type of pet
- task.options[1].reply: Types of pet have no natural order, so that's nominal. Poor, fair and good do have an order, so the film rating is ordinal.
- task.options[2].text: The way a student gets to school: walk, bus or car
- task.options[2].reply: Walk, bus and car have no natural order: nominal. The film rating is ordinal: poor comes before fair, and fair before good.
- task.options[3].text (RIGHT): A film rating: poor, fair or good
- task.options[3].reply: Yes. Poor, fair and good go in an order, so it's ordinal.

## A3: Separate values or any value (part 1, choice)
- picture: {"id":"stat1-V4","frame":1}
- say: Numerical data comes in two kinds too. **Discrete**: only separate values you could list, usually because it is counted (goals, pets). The number of children in a family, from the start, is counted: numerical discrete. **Continuous**: any value in a range is possible, usually because it is measured (time, mass, length). Separate values or any value in a range is the test; counted or measured is the usual sign. A trap: discrete doesn't mean "whole numbers only". Shoe sizes 5, 5.5, 6 are separate values you could list, with nothing allowed between them, so shoe size is discrete.
- task.prompt: Which of these is numerical continuous data? Pick one.
- task.options[1].text (RIGHT): The length of a leaf, in cm
- task.options[1].reply: Yes. Length is measured, and any value in a range is possible.
- task.options[2].text: The number of cars in a car park
- task.options[2].reply: Cars are counted, so only separate values (40 or 41, never 40.6): discrete. A leaf's length is measured, and any value like 6.37 cm is possible, so that one is continuous.
- task.options[3].text: A test score marked in half marks: 7, 7.5, 8 and so on
- task.options[3].reply: Half marks are separate values you could list, with nothing allowed between 7 and 7.5, so the score is discrete, even with halves. A leaf's length is measured, so it's continuous.

## A4: Tick, then explain (part 1, type)
- picture: {"id":"stat1-V4","frame":2}
- say: On the paper this comes as "Tick one box … Explain your choice." The tick alone earned 3 of 5 marks on 2015 Ordinary Level Q9(a): a full reason earns the last 2. Here's how I'd answer it for height: "Numerical continuous. Height is a number and can take an infinity of values between any two consecutive whole numbers (it is measured)." Your turn. I'll give the type; you write the reason.
- task.prompt: The number of text messages each student sent yesterday is numerical discrete data. Explain why it is numerical discrete: say what kind of values the number of messages can take. One line.
- task.note: Half-done. Model: messages are counted, so they take separate values you could list (12, 13, 14), not any value in a range. 'It is counted', 'it can only be a whole number' or 'you can't send part of a message' is right; after 'whole number', add that the test is separate values you could list, since half shoe sizes are discrete too. If they only say 'it's a number', it's partly: that makes it numerical, not discrete; ask whether it takes separate values or any value in a range. Accept x, * or / for the signs. 1 line.

## A5: One value or two (part 1, choice, optional)
- picture: {"id":"stat1-V5"}
- say: **Univariate** data records one value for each person or thing (the heights of a class). **Bivariate** data records two values for each, kept in pairs (the height and arm span of each student). Bivariate data is what scatter plots show (Statistics 7).
- task.prompt: Which of these is bivariate data? Pick one.
- task.options[1].text: The weights of 30 dogs
- task.options[1].reply: The weights are one value for each dog, so univariate. The cars have two values each, age and price, kept in pairs: that one is bivariate.
- task.options[2].text (RIGHT): The age and the price of each of 30 used cars
- task.options[2].reply: Yes. Two values for each car, kept in pairs.
- task.options[3].text: The favourite colours of 30 students
- task.options[3].reply: Colours are one value for each student (and categorical): univariate. The cars, with an age and a price each, are bivariate.

## B1: The mean (part 1, type)
- picture: {"id":"stat1-V1","frame":2}
- say: The mean is the total shared out equally: add all the values, then divide by how many there are. The five families from the start: 0 + 1 + 2 + 2 + 3 = 8 children, 8 ÷ 5 = 1.6. No family has 1.6 children. The mean doesn't have to be one of the values, or a whole number, even for counted data, so don't round it unless the question asks. Every value counts, repeats included. Work it in your copybook, then type.
- task.prompt: Find the mean of 3, 5, 6, 6, 9 and 10. Give the total, then the mean.
- task.note: Model: 3 + 5 + 6 + 6 + 9 + 10 = 39; 39 ÷ 6 = 6.5. If 7.8, they divided by 5: count the values, there are 6. If 6.6, they left out the second 6: every value counts. If 7 or 6, they rounded: the mean can be a decimal. If they give only the answer, it still counts; then tell them to write the working line every time in maths, because it earns marks when an answer slips. Accept x, * or / for the signs. 1 line.

## B2: The median: an odd number of values (part 1, type)
- picture: {"id":"stat1-V6","frame":1}
- say: Put the values in order, smallest to largest, first. The middle of an unordered list is not the median. A repeated value stays in every time it appears. With an odd number of values, the median is the one in the middle: for n values it is at position (n + 1) ÷ 2. Worked example: 9, 3, 7, 4, 7, 6, 5 in order is 3, 4, 5, 6, 7, 7, 9; (7 + 1) ÷ 2 = 4, the 4th value, 6, with 3 values before it and 3 after it in the ordered row. A trap: (n + 1) ÷ 2 gives the position, not the median. Work it in your copybook, then type.
- task.prompt: Find the median of 14, 9, 21, 6 and 17. Give the ordered list, then the median.
- task.note: Model: 6, 9, 14, 17, 21; (5 + 1) ÷ 2 = 3, the 3rd value, 14. If 21, they took the middle of the unordered list: confront it, order first. If 3, they gave the position, not the value. If they give only the answer, it still counts; then tell them to write the working line every time in maths, because it earns marks when an answer slips. Accept x, * or / for the signs. 1 line.

## B3: The median: an even number of values (part 1, type)
- picture: {"id":"stat1-V6","frame":2}
- say: With an even number there is no single middle value. (n + 1) ÷ 2 then gives a half, like 3.5: the median is halfway between the two values either side of that position. Add them and halve. Worked example: 4, 10, 7, 2, 9, 6 in order is 2, 4, 6, 7, 9, 10; (6 + 1) ÷ 2 = 3.5, so halfway between the 3rd and 4th values, (6 + 7) ÷ 2 = 6.5. Your turn. I'll give you the count and the position; you put the values in order and find the middle two. Work it in your copybook, then type.
- task.prompt: These 8 values are not in order: 26, 15, 30, 12, 15, 21, 22, 18. (8 + 1) ÷ 2 = 4.5, so the median is halfway between the 4th and 5th values. Put the values in order, then give the median as a number.
- task.note: Half-done, invented. Model: 12, 15, 15, 18, 21, 22, 26, 30; (18 + 21) ÷ 2 = 19.5. If 21, check their list: both 15s stay in. If 18, confront it: halfway between the middle two. If 4.5, that's the position, not the value. If 13.5, they took the middle two of the unordered list (12 and 15): order first. If they give only the answer, it still counts; then tell them to write the working line every time in maths, because it earns marks when an answer slips. Accept x, * or / for the signs. 1 line.

## B4: The mode (part 1, type)
- picture: {"id":"stat1-V7","frame":1}
- say: The mode is the value that appears most often. The mode is the value, not how many times it appears: in the picture, 2 appears 3 times, so the mode is 2, not 3. In the five families from the start, the mode is 2 children (two families had 2). If two values tie for most often, both are modes. So when a question says the mode is 4, 4 appears more often than any other value. The three names, once more: the mean shares out, the median is the middle, the mode is the most common. Work it in your copybook, then type.
- task.prompt: Find the mode of 4, 9, 2, 9, 5, 1, 9. Give a number.
- task.note: Model: 9, which appears 3 times. If 3, that's how often, not the value: the mode is 9. If 5, that's the median, the middle. If 5.57 or 5.6, that's the mean. The mode is the most common value. Accept x, * or / for the signs. 1 line.

## B4b: The range (part 1, choice)
- picture: {"id":"stat1-V14"}
- say: The range is not an average: it says how spread out the values are. The range is the largest value minus the smallest. For 4, 8, 15, 5 and 13, the range is 15 − 4 = 11. It is one number, never an interval like "from 4 to 15". (Statistics 5 measures spread in other ways.)
- task.prompt: Find the range of 12, 30, 7, 25 and 18. Pick one.
- task.options[1].text (RIGHT): 23
- task.options[1].reply: Yes. The largest minus the smallest, 30 − 7 = 23: one number.
- task.options[2].text: 7 to 30
- task.options[2].reply: 7 to 30 gives the smallest and the largest, but the range is one number: 30 − 7 = 23.
- task.options[3].text: 18
- task.options[3].reply: 18 is the median, the middle of 7, 12, 18, 25, 30. The range is the largest minus the smallest: 30 − 7 = 23.

## B5: Which average fits labels (part 1, choice)
- picture: {"id":"stat1-V7","frame":2}
- say: For categorical nominal data the mode is the only average: you can find the most common favourite subject, but you can't add subjects for a mean or put them in order for a median.
- task.prompt: A coach writes down the jersey number of the player who scored each goal this season. Which average can be used for this data? Pick one.
- task.options[1].text: The mean
- task.options[1].reply: A jersey number is a number used as a name, so it's a label: adding jersey numbers for a mean means nothing. The mode can be used: the most common jersey number among the goals.
- task.options[2].text: The median
- task.options[2].reply: A jersey number is a label, so putting jersey numbers in order means nothing: number 9 isn't more of anything than number 4. The mode can be used: the most common jersey number among the goals.
- task.options[3].text (RIGHT): The mode
- task.options[3].reply: Yes. A jersey number is a label, so only the mode, the most common jersey number among the goals, means something.

## B6: What the median tells you (part 1, type)
- picture: {"id":"stat1-V8"}
- say: The median is the middle of the ordered list: as many values come before it as after it. When a question asks what the median means, name both halves, with the number and the people in the question. Saying "it's the average height" doesn't explain it: say how many are on each side. A worked example: "The median mark of 30 students is 62. This means half the students, 15, scored 62 or more, and half, 15, scored 62 or less." Now a real Ordinary Level part, about a sample of girls (a sample is the group that was measured). Try it alone.
- task.prompt: A sample of 500 girls had their heights measured. 2015 Ordinary Level Q9(b)(iii): The median height of the girls in the sample is 164.5 cm. Explain what this means in the context of the heights of the 500 girls. One or two lines.
- task.note: Done alone, 2015 OL Q9(b)(iii), 5 marks, scale 5B (0, 3, 5). Model: 250 girls are 164.5 cm tall or taller and 250 are 164.5 cm tall or shorter. Full credit: indicates the middle of the sample. Partial credit (3): an incomplete explanation, e.g. 'Half are tall'. If 'the average height', confront it: say what is on each side of 164.5 cm. If 'the middle height' or 'half are taller, half shorter', that indicates the middle (enough for the marks here); then ask them to add 164.5 cm and the 250 girls on each side, as the lesson asks. Help one step at a time, never the whole answer. Accept x, * or / for the signs. 2 lines.

## round-1: Marked round 1 (part 1, questions)
- say: Your first marked round. Notes closed. Work each one in your copybook first, then type your answers.
- task.questions[1]: Classify the mass of a newborn baby as categorical nominal, categorical ordinal, numerical discrete or numerical continuous, and give a reason in one line.
- task.questions[2]: Find the mean of 2, 4, 4, 5 and 10. Show your working, then give the number.
- task.questions[3]: Find the median of 11, 3, 8, 6, 14 and 9. Show your working, then give the number.
- task.questions[4]: Find the mode of 5, 8, 2, 8, 5, 8 and 1. Show your working, then give the number.
- task.questions[5]: Find the range of 41, 18, 33, 52, 26 and 47. Show your working, then give the number.
- task.note: Model answers. 1: numerical continuous: mass is measured and can take any value in a range, like 3.45 kg. 2: 25 ÷ 5 = 5. 3: in order 3, 6, 8, 9, 11, 14; (8 + 9) ÷ 2 = 8.5. 4: 8 (three times). 5: 52 − 18 = 34. If question 1 has the type with no reason, it's partly. If question 3 is 7, they took the middle two of the unordered list (8 and 6): confront it, order first. If question 3 is 8 or 9, halfway between the middle two. If question 3 is 3.5, that's the position. If question 4 is 3, they gave how often, not the value. If question 5 is '18 to 52', the range is one number: 34. If 52, that's the largest value: take away the smallest. If an answer to 2 to 5 has no working, it still counts; then tell them to show the working line every time in maths. Accept x, * or / for the signs. Mark each right, partly or wrong, and fix what's wrong. Give the total last as N/5, even when it is 0/5.

## half: Halfway (part 1, next)
- milestone: half
- say: That's the kinds of data, the three averages of a list and the range. The second half works backwards from a given mean, finds a list of numbers from its averages and range, and ends on a real Ordinary Level question.
- task.label: Start the second half

## E1: From a mean back to a total (part 2, type)
- picture: {"id":"stat1-V11"}
- say: If the mean is total ÷ how many, then total = mean × how many. Worked example: four numbers have a mean of 15, so they add to 4 × 15 = 60; three of them are 10, 12 and 20, which add to 42; the fourth is 60 − 42 = 18. A trap: the given mean is not the missing number, and averaging the known numbers gives nothing. Use mean × how many. Now a real Ordinary Level part, half done. I'll write the first line, the mean as total ÷ how many: (15 + 16 + 19 + t + 26) ÷ 5 = 19.6. That first line alone, the formula with every number in, is worth 5 of the 10 marks on this part's marking scheme. Work it in your copybook, then type.
- task.prompt: Five students' scores were 15, 16, 19, t and 26, where t ∈ N (t is a natural number: 1, 2, 3 and so on). 2024 Ordinary Level Q1(b): The mean of the five scores is 19.6. Work out the value of t. The first line is (15 + 16 + 19 + t + 26) ÷ 5 = 19.6. Type the total of the five scores, then t.
- task.note: Half-done, 2024 OL Q1(b), 10 marks, scale 10C (0, 4, 5, 10). Model: total 19.6 × 5 = 98; the four known scores add to 76; t = 98 − 76 = 22. Bear's line is High Partial (5); 98 and t = 22 complete it to 10. If wrong, ask for their total of the five scores. If 19, they averaged the four known scores: confront it, the mean gives the total, 19.6 × 5. If 3.92 or 4, they divided by 5 instead of multiplying. If 19.6, they took the mean as t: the mean gives the total, 19.6 × 5 = 98. If 174, they added 98 and 76: ask what the 98 stands for (all five scores). Help one step at a time. If they give only the answer, it still counts; then tell them to write the working line every time in maths, because it earns marks when an answer slips. Accept x, * or / for the signs. 1 line.

## E1b: Find the numbers from their averages and range (part 2, type)
- picture: {"id":"stat1-V15"}
- say: Some questions give the averages and the range, and ask for the values. Write the values in order as blanks, then use one fact at a time. The median of five values is the 3rd. The mode turns up most, so at least twice: it fills at least two places on its side of the median, the 1st and 2nd if it is below the median, the 4th and 5th if it is above. The range is the largest minus the smallest, so it works backwards too: the largest is the smallest + the range. If the smallest is 5 and the range is 8, the largest is 5 + 8 = 13. The mean gives the total, mean × how many. Worked example: five whole numbers, smallest to largest, have a median of 8, a mode of 10 and a mean of 7, and the smallest is 3. The 3rd is 8. 10 must appear at least twice, and it is above 8, so the 4th and 5th are 10. The total is 5 × 7 = 35, so the 2nd is 35 − 3 − 8 − 10 − 10 = 4. The numbers: 3, 4, 8, 10, 10. Check: 3, 4, 8, 10, 10 has median 8, only 10 repeats, and 35 ÷ 5 = 7, so every fact holds. Your turn, with the mode below the median and no mean. Work it in your copybook, then type.
- task.prompt: Five whole numbers, written from smallest to largest, have a median of 7, a mode of 4 and a range of 10. The 4th number can't be found from these facts: several whole numbers fit. Give the 1st, 2nd, 3rd and 5th numbers.
- task.note: Half-done, invented. Model: 4, 4, 7, then the 5th is 4 + 10 = 14; the 4th is any whole number from 8 to 13. The mode 4 is below the median 7, so the two 4s are the 1st and 2nd. If the 4s are 4th and 5th, the list is out of order: 4 is below 7. If the 5th is 10, they gave the range: the largest is the smallest + the range, 4 + 10 = 14. If the 3rd is 4, the median is the 3rd: 7. If asked why the 4th can't be found: it is above 7 and below 14, so 8 to 13 all fit. If the 4th is 7 or 14, that value appears twice too, and 4 is no longer the only mode. Help one step at a time. If they give only the answer, it still counts; then tell them to write the working line every time in maths, because it earns marks when an answer slips. Accept x, * or / for the signs. 1 line.

## before: Habits for the paper (part 2, next)
- say: Last thing before a real exam question. A few habits. Order the values before you find a median, repeats included. Ordering is one of the three things marked when a median is asked for (2024 Ordinary Level Q1(a)). To explain a median, use the question's people and numbers. The median is the middle of the ordered list: as many values come before it as after it. The mode is a value, never a frequency. The range is one number, the largest value minus the smallest, never an interval like 'from 4 to 15'. Write total ÷ how many with every number in before you work it out. That line earns high partial credit if the arithmetic slips (2023 and 2024 Ordinary Level). A right answer with no working doesn't always earn full marks: on 2025 Higher Level Q4(c) it earned 3 of 10. So always write the line. Round exactly as asked: wrong rounding costs a mark. A given mean gives you a total, mean × how many. Work in your copybook; in the box, type the key lines. When a question gives averages and asks for the values, write the values in order as blanks first, then fill them one fact at a time. Check your finished list against every fact: each fact it meets earns marks.
- task.label: I'm ready

## exam: A real exam question (part 2, questions)
- say: This is 2025 Ordinary Level, Paper 2, Question 6(b). Answer as you would in the exam: no notes, no hints. Do your working in your copybook, then type the key lines of your working and the five numbers.
- img.alt: 2025 exam picture, part (b): Eoin writes down 5 positive whole numbers, smallest to largest, with the facts median 9, mode 6, range 11, mean 10, and five empty answer boxes.
- img.caption: 2025 Ordinary Level, Question 6(b)
- task.questions[1]: (b) Eoin writes down 5 positive whole numbers, from smallest to largest. For these 5 numbers: the median is 9; the mode is 6; the range is 11; the mean is 10. Find the 5 numbers that Eoin writes down. (10 marks)
- task.note: Exam marking: 2025 OL Q6(b), out of 10. Scale 10D (0, 3, 5, 7, 10): award only 0, 3, 5, 7 or 10. Model: 6, 6, 9, 12, 17 (3rd: the median, 9; the mode 6 is below 9, so 1st and 2nd; largest 6 + 11 = 17; total 5 × 10 = 50, 4th 50 − 38 = 12). Scheme items: 1. Median of 9; 2. Mode of 6, 6; 3. Range of 11; 4. Mean of 10. Count an item correct when their five numbers have it (6, 6, 9, 10, 17 has the median, mode and range, but a mean of 9.6: three items). Fewer than five numbers: count the items their working shows. The mode item needs 6 more often than any other number. Low Partial (3): work of merit, for example, displays some knowledge of mean or median or range or mode; or one item correct. Mid Partial (5): two items correct. High Partial (7): three items correct. 10: all four, with or without working; if none, still 10: urge them to always show working. Accept x, * or / for the signs. Say which items their numbers meet and give the score out of 10.

## close: Back to the families (part 2, type, unscored)
- say: At the start, whether the mean of 0, 1, 2, 2 and 3 children was a whole number was a guess. Now you know it is 1.6. One last case, not marked.
- task.prompt: Six families have 0, 1, 1, 2, 3 and 4 children. Find the mean number of children per family, correct to 2 decimal places, and the median. Give two numbers.
- task.note: Close, not marked. Model: mean 11 ÷ 6 = 1.83; median halfway between the 3rd and 4th, (1 + 2) ÷ 2 = 1.5. No family has either number of children. If the mean is rounded to 2, say the mean can be a decimal. If 1.8 or 1.833, round exactly as asked: 2 decimal places, 1.83. If the median is 1 or 2, halfway between the middle two. If they give only the answer, it still counts; then tell them to write the working line every time in maths, because it earns marks when an answer slips. Accept x, * or / for the signs. 2 lines, then say the lesson is done and that a quick re-check in a few days will make it stick.

# Pictures: what each frame prints and how it is described

## stat1-V1 frame 1
- printed labels: Children in five families | 0 | child | 1 | child | child | 2 | child | child | 2 | child | child | child | 3 | mean | ? | children in each family
- description: Children in five families, drawn as five columns of blocks, one block per child, each block labelled child. The columns hold 0, 1, 2, 2 and 3 blocks, with the number printed under each column. Beside them the mean is shown only as a big question mark.

## stat1-V1 frame 2
- printed labels: 0 + 1 + 2 + 2 + 3 = 8 children | 8 children ÷ 5 families | 0 | child | 1 | child | child | 2 | child | child | 2 | child | child | child | 3 | mean = 1.6 | no family has 1.6 children
- description: The same five families, 0, 1, 2, 2 and 3 children, one block per child: 0 + 1 + 2 + 2 + 3 = 8 children in total, 8 children ÷ 5 families. A teal dashed level line runs across all five columns at a height of 1.6 blocks, labelled mean = 1.6. No block is cut into parts. Under it: no family has 1.6 children.

## stat1-V2 frame 1
- printed labels: numerical | you can add it up | or average it | categorical | a label | number of goals | height | eye colour | county | No. 9 | a number used as a name
- description: Variable cards sorted into two piles. Left pile, numerical: you can add it up or average it, holding the cards number of goals and height. Right pile, categorical: a label, holding the cards eye colour and county, and a card with a shirt numbered 9, No. 9, with the note: a number used as a name.

## stat1-V3 frame 1
- printed labels: Two kinds of label | S | M | L | ordinal | the labels have an order | red | blue | green | nominal | no order
- description: Two kinds of label. Left: the sizes S, M and L, drawn growing, in order along an arrow, labelled ordinal: the labels have an order. Right: the colours red, blue and green in a loose heap, labelled nominal: no order.

## stat1-V4 frame 1
- printed labels: discrete | continuous | goals scored | height in cm | 0 | 1 | 2 | 3 | 164.3 | 164.37 | 164 | 165 | separate values | you could list | (usually counted) | any value in a range | (usually measured) | shoe sizes | 5 | 5.5 | 6 | discrete, even with half sizes
- description: Separate values or any value in a range. Left, discrete: goals scored drawn as four separate dots 0, 1, 2 and 3 with gaps between, labelled separate values you could list (usually counted). Right, continuous: a ruler zoomed in from 164 cm to 165 cm, with 164.3 and 164.37 marked on it, labelled any value in a range (usually measured). Below, shoe sizes 5, 5.5 and 6 drawn as separate dots with nothing between them, labelled discrete, even with half sizes.

## stat1-V4 frame 2
- printed labels: height: tick one box | Categorical nominal | Categorical ordinal | Numerical discrete | Numerical continuous | Explain your choice: | an infinity of values between any two | consecutive whole numbers (it is measured)
- description: The exam's tick-box layout for the variable height: four rows, categorical nominal, categorical ordinal, numerical discrete and numerical continuous, each with a box. The box for numerical continuous is ticked. Under it, Explain your choice, with the explanation: an infinity of values between any two consecutive whole numbers (it is measured).

## stat1-V5 frame 1
- printed labels: the same 4 students, A to D | height | A | 152 | B | 160 | C | 171 | D | 148 | height | arm span | A | 152 | 150 | B | 160 | 163 | C | 171 | 170 | D | 148 | 146 | univariate | one value each | bivariate | two values each, | kept in pairs
- description: One value or two, for the same 4 students A to D. Left: a one-column table, height (152, 160, 171, 148 cm), labelled univariate: one value each. Right: a two-column table, height and arm span, each row bracketed as a pair, labelled bivariate: two values each, kept in pairs.

## stat1-V6 frame 1
- printed labels: as given | 9 | 3 | 7 | 4 | 7 | 6 | 5 | 3 | 4 | 5 | 6 | 7 | 7 | 9 | 9 | 3 | 7 | 4 | 7 | 6 | 5 | in order | a repeat counts every time | 3 before it | median = 6 | 3 after it | position (7 + 1) ÷ 2 = 4th
- description: The ordered row. Seven value blocks as given, 9, 3, 7, 4, 7, 6, 5, slide into order below: 3, 4, 5, 6, 7, 7, 9. Both 7s are kept, labelled a repeat counts every time. The 4th block, 6, is marked in orange, labelled median = 6, with 3 before it and 3 after it. Under it: position (7 + 1) ÷ 2 = 4th.

## stat1-V6 frame 2
- printed labels: as given | 4 | 10 | 7 | 2 | 9 | 6 | 2 | 4 | 6 | 7 | 9 | 10 | 4 | 10 | 7 | 2 | 9 | 6 | in order | median | (6 + 7) ÷ 2 = 6.5 | position (6 + 1) ÷ 2 = 3.5: | halfway between the 3rd and 4th
- description: The ordered row with an even count. Six value blocks as given, 4, 10, 7, 2, 9, 6, slide into order below: 2, 4, 6, 7, 9, 10. Position (6 + 1) ÷ 2 = 3.5: halfway between the 3rd and 4th. The 3rd and 4th blocks, 6 and 7, are bracketed, and an orange line between them is labelled median, with (6 + 7) ÷ 2 = 6.5.

## stat1-V7 frame 1
- printed labels: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | mode = 2 (the value) | 2 appears 3 times: | 3 is how often, | not the mode | mean: share out · median: middle · mode: most common
- description: The mode. The values 2, 6, 2, 9, 2, 6 stacked as dots over a number line from 0 to 10: three dots at 2, two at 6, one at 9. The column at 2 is ringed in orange, labelled mode = 2 (the value). Beside it: 2 appears 3 times, and 3 is how often, not the mode. A key across the bottom: mean: share out, median: middle, mode: most common.

## stat1-V7 frame 2
- printed labels: Favourite subject | Maths | English | Art | mode = English (not 6) | mean of subjects? | median of subjects? | you can't add or | order these labels
- description: Which average fits labels. A tally of favourite subjects: Maths 4 strokes, English 6 (a gate of five and one more), Art 3. The English row, the longest tally, is ringed in orange, labelled mode = English (not 6): the mode is the subject, not its count. Beside it, mean of subjects? and median of subjects? are struck through in red: you can't add or order these labels.

## stat1-V14 frame 1
- printed labels: values: 4, 8, 15, 5, 13 | range = 15 − 4 = 11 | 4 | 5 | 8 | 13 | 15 | smallest | largest | 4 to 15 | one number, not an interval
- description: The range. The values 4, 8, 15, 5 and 13 as dots on a number line. The smallest, 4, and the largest, 15, are ringed in orange, and a bracket between them is labelled range = 15 − 4 = 11. Below, 4 to 15 is struck through in red: one number, not an interval.

## stat1-V8 frame 1
- printed labels: median | 5 before it (shorter) | 5 after it (taller) | The median is the middle of the ordered list: | as many values come before it as after it.
- description: What a median means. 11 figures stand in a line from shortest to tallest. The 6th is marked in orange by a line labelled median. The 5 to its left are bracketed: 5 before it (shorter). The 5 to its right: 5 after it (taller). Under it, the rule: The median is the middle of the ordered list: as many values come before it as after it.

## stat1-V11 frame 1
- printed labels: 15 | 15 | 15 | 15 | mean = 15 | shared out: | each 15 | 15 | 15 | 15 | 15 | 4 × 15 = 60 | in total | 10 | 12 | 20 | ? | 60 | 60 | 10 + 12 + 20 = 42 | ? = 60 − 42 = 18
- description: Working back from a mean. Left: the four numbers shared out equally, four bars of 15 each, under a teal dashed line labelled mean = 15, with the words shared out: each 15. An arrow leads to a tower of the four 15s stacked: 4 × 15 = 60 in total. Right: a second tower as tall, made of the three known numbers 10, 12 and 20 stacked, 10 + 12 + 20 = 42, topped by a dashed block with a question mark: ? = 60 − 42 = 18.

## stat1-V15 frame 1
- printed labels: Five whole numbers, smallest to largest | median 8 · mode 10 · mean 7 · smallest 3 | 3 | 4 | 8 | 10 | 10 | 3 | 4 | 8 | 10 | 10 | 1st | 2nd | 3rd | 4th | 5th | given | from total | median | mode | 1. median 8: the 3rd of 5 | 2. mode 10: at least twice, and above 8 | 3. smallest 3: given | 4. total = 5 × 7 = 35, | so 35 − 3 − 8 − 10 − 10 = 4
- description: Finding a list from its averages. Five boxes in a row, 1st to 5th, smallest to largest. The facts: median 8, mode 10, mean 7, smallest 3. They fill in this order: 8 drops into the 3rd box (median: the 3rd of 5); two 10s drop into the 4th and 5th (mode 10: at least twice, and above 8); 3 sits in the 1st (given); the 2nd fills last from the total: total = 5 × 7 = 35, so 35 − 3 − 8 − 10 − 10 = 4. The list: 3, 4, 8, 10, 10.

