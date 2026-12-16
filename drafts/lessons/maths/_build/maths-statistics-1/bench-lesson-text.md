# maths-statistics-1: Statistics 1: Types of data and averages

Plain text of the built lesson, in step order. (RIGHT) marks a choice step's right option.

## intro: Types of data and averages (part 1, next)
- say: This lesson covers the kinds of data, then the three averages of a list: the mean, the median and the mode. It also covers the range, and how to work backwards from a given mean. The mean and the median are used in every later statistics lesson. Averages are on the Ordinary Level Paper 2 every year, and on the Higher Level paper in most years. A real exam question waits at the end. Have your copybook, a pen and a calculator ready. If you're short on time, tap the "I'm short on time" button and I'll skip one extra step. First, three quick questions. Nothing's marked, and a guess is fine.
- task.label: Go
- task.short: I'm short on time

## check-1: Quick check 1 of 3 (part 1, choice, unscored)
- say: First, the order of operations. You need it in every working line today.
- task.prompt: Calculate 2 × 5 + 3 × 4. Pick one.
- task.options[1].text (RIGHT): 22
- task.options[1].reply: Yes. Multiply first: 2 × 5 = 10 and 3 × 4 = 12, then add: 10 + 12 = 22. Getting this order right matters in every working line today.
- task.options[2].text: 52
- task.options[2].reply: 52 works left to right: (10 + 3) × 4. Multiply before you add: 10 + 12 = 22. Getting this order right matters in every working line today.
- task.options[3].text: 64
- task.options[3].reply: 64 adds 5 + 3 first. There are no brackets, so multiply first: 10 + 12 = 22. Getting this order right matters in every working line today.

## check-2: Quick check 2 of 3 (part 1, choice, unscored)
- say: Next, rounding. Exam questions often say how many decimal places to give.
- task.prompt: Round 4.0837 to 2 decimal places. Pick one.
- task.options[1].text: 4.09
- task.options[1].reply: 4.09 rounds up, but the third decimal place is 3, which is less than 5, so keep 4.08. Exam questions often say how many decimal places, and the wrong number costs a mark.
- task.options[2].text (RIGHT): 4.08
- task.options[2].reply: Yes. The third decimal place is 3, which is less than 5, so the second stays at 8: 4.08. Exam questions often say how many decimal places, and the wrong number costs a mark.
- task.options[3].text: 4.1
- task.options[3].reply: 4.1 has 1 decimal place, not 2. Keep two digits after the point: 4.08. Exam questions often say how many decimal places, and the wrong number costs a mark.

## check-3: Quick check 3 of 3 (part 1, choice, unscored)
- say: Last, a one-step equation. You'll use this near the end.
- task.prompt: Solve 34 + t = 50. Pick one.
- task.options[1].text: 84
- task.options[1].reply: 84 adds 34. To undo "+ 34", take 34 away: t = 50 − 34 = 16. You'll solve one like this near the end.
- task.options[2].text: 1.47
- task.options[2].reply: 1.47 divides 50 by 34. Here t is added to 34, so subtract: t = 50 − 34 = 16. You'll solve one like this near the end.
- task.options[3].text (RIGHT): 16
- task.options[3].reply: Yes. Take 34 away from both sides: t = 50 − 34 = 16. You'll solve one like this near the end.

## A0: The mean number of children (part 1, type, unscored)
- picture: {"id":"stat1-V1","frame":1}
- say: Five families have 0, 1, 2, 2 and 3 children, as the picture shows. Every family has a whole number of children. The mean, the median and the mode are three ways to give the typical value of data like this. This lesson teaches all three, and how to tell what kind of data you have. One guess before we start. Nothing's marked.
- task.prompt: Five families have 0, 1, 2, 2 and 3 children. Is the mean (the average) number of children per family a whole number or a decimal? Write one of the two, in one line. A guess is fine.
- task.note: Hook, not marked. Model: a decimal, 1.6 (8 children ÷ 5 families), taught later. Read what they wrote, don't teach yet. Quote a reason back only if they gave one. 1-2 lines.

## A1: Numbers or labels (part 1, choice)
- picture: {"id":"stat1-V2"}
- say: Data is **numerical** when each answer is an amount you could add up or average: goals, height, age. Data is **categorical** when each answer is a label: eye colour, county. A number used as a name, like a jersey number, is a label. The average of jersey numbers means nothing, so jersey numbers are categorical.
- task.prompt: Which of these is numerical data? Pick one.
- task.options[1].text (RIGHT): The number of brothers and sisters a student has
- task.options[1].reply: Yes. You can add up brothers and sisters and find an average, so it's numerical.
- task.options[2].text: A student's favourite band
- task.options[2].reply: A favourite band is a label, so it's categorical. The number of brothers and sisters is an amount you can add up and average, so that one is numerical.
- task.options[3].text: A student's phone number
- task.options[3].reply: A phone number is a number used as a name: adding or averaging phone numbers means nothing, so it's categorical. The number of brothers and sisters is numerical: you can add it up.

## A2: Labels with an order (part 1, choice)
- picture: {"id":"stat1-V3"}
- say: Categorical data comes in two kinds. **Ordinal**: the labels have a natural order, like small, medium, large. **Nominal**: the labels have no order, like red, blue, green, or Cork and Mayo.
- task.prompt: Which of these is categorical ordinal data? Pick one.
- task.options[1].text: A student's type of pet
- task.options[1].reply: Types of pet have no natural order, so that's nominal. Poor, fair and good do have an order, so the film rating is ordinal.
- task.options[2].text (RIGHT): A film rating: poor, fair or good
- task.options[2].reply: Yes. Poor, fair and good go in an order, so it's ordinal.
- task.options[3].text: The way a student gets to school: walk, bus or car
- task.options[3].reply: Walk, bus and car have no natural order: nominal. The film rating is ordinal: poor comes before fair, and fair before good.

## A3: Separate values or any value (part 1, choice)
- picture: {"id":"stat1-V4","frame":1}
- say: Numerical data comes in two kinds too. **Discrete**: only separate values you could list, usually because it is counted: goals, pets. The number of children in a family is counted, so it is numerical discrete. **Continuous**: any value in a range is possible, usually because it is measured: time, mass, length. The test is separate values or any value in a range. Counted or measured is the usual sign. Discrete doesn't mean whole numbers only. Shoe sizes 40, 40.5 and 41 are separate values you could list, with nothing allowed between them. So shoe size is discrete.
- task.prompt: Which of these is numerical continuous data? Pick one.
- task.options[1].text: The number of cars in a car park
- task.options[1].reply: Cars are counted, so only separate values (40 or 41, never 40.6): discrete. A leaf's length is measured, and any value like 6.37 cm is possible, so that one is continuous.
- task.options[2].text: The number of pages in a book
- task.options[2].reply: Pages are counted: separate values you could list, so discrete. A leaf's length is measured, so it's continuous.
- task.options[3].text (RIGHT): The length of a leaf, in cm
- task.options[3].reply: Yes. Length is measured, and any value in a range is possible.

## A4: Tick, then explain (part 1, type)
- picture: {"id":"stat1-V4","frame":2}
- say: On the paper this comes as: tick one box, then explain your choice. The tick alone earns only part of the marks. The reason earns the rest. Worked, on height: "Numerical continuous. Height is a number and can take an infinity of values between any two consecutive whole numbers (it is measured)." That is the scheme's own sentence from 2015 Ordinary Level Q9(a). Now you write the reason for a different case.
- task.prompt: The number of text messages each student sent yesterday is numerical discrete data. Explain why it is numerical discrete: say what kind of values the number of messages can take. One line.
- task.note: Half-done. Model: messages are counted, so they take separate values you could list (12, 13, 14), not any value in a range. 'It is counted' or 'you can't send part of a message' is right. If they only say 'it's a number', it's partly: that makes it numerical, not discrete; ask whether it takes separate values or any value in a range. If 'because it's a whole number', it's partly: say separate values you could list. 1 line.

## A5: One value or two (part 1, choice, optional)
- picture: {"id":"stat1-V5"}
- say: **Univariate** data records one value for each person or thing, like the heights of a class. **Bivariate** data records two values for each, kept in pairs, like the height and arm span of each student. Bivariate data is what scatter plots show, in Statistics 7.
- task.prompt: Which of these is bivariate data? Pick one.
- task.options[1].text (RIGHT): The age and the price of each of 30 used cars
- task.options[1].reply: Yes. Two values for each car, kept in pairs.
- task.options[2].text: The weights of 30 dogs
- task.options[2].reply: The weights are one value for each dog, so univariate. The cars have two values each, age and price, kept in pairs: that one is bivariate.
- task.options[3].text: The favourite colours of 30 students
- task.options[3].reply: Colours are one value for each student (and categorical): univariate. The cars, with an age and a price each, are bivariate.

## B1: The mean (part 1, type)
- picture: {"id":"stat1-V1","frame":2}
- say: The mean is the total shared out equally. Add all the values, then divide by how many there are. In the picture: 0 + 1 + 2 + 2 + 3 = 8 children, and 8 ÷ 5 = 1.6. No family has 1.6 children. The mean doesn't have to be one of the values, or a whole number, even for counted data. Don't round it unless the question asks. Every value counts, repeats included.
- task.prompt: Find the mean of 3, 5, 6, 6, 9 and 10. Show your working: give the total, then the mean.
- task.note: Model: 3 + 5 + 6 + 6 + 9 + 10 = 39; 39 ÷ 6 = 6.5. A bare right answer still counts, then tell them to write the working line every time. If 7.8, they divided by 5: count the values, there are 6. If 6.6, they left out the second 6: every value counts. If 7 or 6, they rounded: the mean can be a decimal. Accept x, * or / for the signs. 1 line.

## B2: The median: an odd number of values (part 1, type)
- picture: {"id":"stat1-V6","frame":1}
- say: The median is the middle value once the data is in order. Put the values in order first, smallest to largest. A repeated value stays in every time it appears. With an odd number of values, the median is the one in the middle. For n values it is at position (n + 1) ÷ 2. Worked: 9, 3, 7, 4, 7, 6, 5 in order is 3, 4, 5, 6, 7, 7, 9. (7 + 1) ÷ 2 = 4, so the 4th value, 6, is the median: 3 values before it and 3 after it. (n + 1) ÷ 2 gives the position, not the median.
- task.prompt: Find the median of 14, 9, 21, 6 and 17. Give the ordered list, then the median.
- task.note: Model: 6, 9, 14, 17, 21; (5 + 1) ÷ 2 = 3, the 3rd value, 14. If 21, they took the middle of the unordered list: confront it, order first. If 3, they gave the position, not the value. A bare right answer still counts, then tell them to write the ordered list every time. 1 line.

## B3: The median: an even number of values (part 1, type)
- picture: {"id":"stat1-V6","frame":2}
- say: With an even number of values there is no single middle value. (n + 1) ÷ 2 then gives a half, like 3.5. The median is halfway between the two values either side of that position. Add them and halve. Worked: 4, 10, 7, 2, 9, 6 in order is 2, 4, 6, 7, 9, 10. (6 + 1) ÷ 2 = 3.5, so the median is halfway between the 3rd and 4th values: (6 + 7) ÷ 2 = 6.5. Now you order and find the middle two. I give you the count and the position.
- task.prompt: These 8 values are not in order: 26, 15, 30, 12, 15, 21, 22, 18. (8 + 1) ÷ 2 = 4.5, so the median is halfway between the 4th and 5th values. Put the values in order, then give the median, in one line.
- task.note: Half-done, invented. Model: 12, 15, 15, 18, 21, 22, 26, 30; (18 + 21) ÷ 2 = 19.5. If 21, check their list: both 15s stay in. If 18, confront it: halfway between the middle two. If 4.5, that's the position, not the value. If 13.5, they took the middle two of the unordered list (12 and 15): order first. A bare right answer still counts, then tell them to write the working every time. Accept x, * or / for the signs. 1 line.

## B4: The mode (part 1, type)
- picture: {"id":"stat1-V7","frame":1}
- say: The mode is the value that appears most often. The mode is the value, not how many times it appears. In the hook, the mode was 2 children, because two families had 2. The three names, once more: the mean shares out, the median is the middle, the mode is the most common.
- task.prompt: Find the mode of 4, 9, 2, 9, 5, 1, 9. Give a number.
- task.note: Model: 9, which appears 3 times. If 3, that's how often, not the value: the mode is 9. If 5, that's the median, the middle. If 5.57 or 5.6, that's the mean. The mode is the most common value. 1 line.

## B4b: The range (part 1, choice)
- picture: {"id":"stat1-V14"}
- say: The range is not an average. It says how spread out the values are. The range is the largest value minus the smallest. It is one number, never an interval like "from 4 to 15". Statistics 5 measures spread in other ways.
- task.prompt: Find the range of 12, 30, 7, 25 and 18. Pick one.
- task.options[1].text: 7 to 30
- task.options[1].reply: 7 to 30 gives the smallest and the largest, but the range is one number: 30 − 7 = 23.
- task.options[2].text (RIGHT): 23
- task.options[2].reply: Yes. The largest minus the smallest, 30 − 7 = 23: one number.
- task.options[3].text: 18
- task.options[3].reply: 18 is the median, the middle of 7, 12, 18, 25, 30. The range is the largest minus the smallest: 30 − 7 = 23.

## B5: Which average fits labels (part 1, choice)
- picture: {"id":"stat1-V7","frame":2}
- say: For categorical nominal data, the mode is the only average. In the picture, a class records favourite subjects. You can find the most common one, which is the mode. You can't add subjects for a mean, or put them in order for a median.
- task.prompt: A class records the county each student was born in. Which average can be found for this data? Pick one.
- task.options[1].text: The mean
- task.options[1].reply: The mean needs you to add the values, and you can't add counties. The mode can be found: the most common county.
- task.options[2].text: The median
- task.options[2].reply: The median needs the values in order, and counties have no order. The mode can be found: the most common county.
- task.options[3].text (RIGHT): The mode
- task.options[3].reply: Yes. The most common county is the mode.

## B6: What the median tells you (part 1, type)
- picture: {"id":"stat1-V8"}
- say: The median is the middle of the ordered list: as many values come before it as after it. Count places in the list: a repeated value takes a place each time it appears. When a question asks what the median means, name both halves, with the number and the people in the question. Worked, on a different case: "The median mark of 30 students is 62. This means half the students, 15, scored 62 or more, and half, 15, scored 62 or less." Now a real Ordinary Level part, to try alone.
- task.prompt: A sample of 500 girls had their heights measured. 2015 Ordinary Level Q9(b)(iii): The median height of the girls in the sample is 164.5 cm. Explain what this means in the context of the heights of the 500 girls. One or two lines.
- task.note: Done alone, 2015 OL Q9(b)(iii), 5 marks, scale 5B (0, 3, 5). Model: 250 girls are 164.5 cm tall or taller and 250 are 164.5 cm tall or shorter. Full credit: indicates the middle of the sample. Partial credit (3): an incomplete explanation, e.g. 'Half are tall'. If 'the average height', confront it: say what is on each side of 164.5 cm. Help one step at a time, never the whole answer. 2 lines.

## round-1: Marked round 1 (part 1, questions)
- say: Five quick ones on everything so far. Work in your copybook first, then type your answers.
- task.questions[1]: Classify the mass of a newborn baby as categorical nominal, categorical ordinal, numerical discrete or numerical continuous, and give a reason in one line.
- task.questions[2]: Find the mean of 2, 4, 4, 5 and 10. Show your working, then give the number.
- task.questions[3]: Find the median of 11, 3, 8, 6, 14 and 9. Show your working, then give the number.
- task.questions[4]: Find the mode of 5, 8, 2, 8, 5, 8 and 1. Give a number.
- task.questions[5]: Find the range of 41, 18, 33, 52, 26 and 47. Show your working, then give the number.
- task.note: Model answers. 1: numerical continuous: mass is measured and can take any value in a range, like 3.45 kg. 2: 25 ÷ 5 = 5. 3: in order 3, 6, 8, 9, 11, 14; (8 + 9) ÷ 2 = 8.5. 4: 8 (three times). 5: 52 − 18 = 34. A bare right answer still counts, then tell them to write the working every time. If 1 has the type with no reason, it's partly. If 3 is 7, they took the middle two of the unordered list (8 and 6): confront it, order first. If 3 is 8 or 9, halfway between the middle two. If 3 is 3.5, that's the position. If 4 is 3, they gave how often, not the value. If 5 is '18 to 52', the range is one number: 34. If 5 is 52, that's the largest value: take away the smallest. Mark each right, partly or wrong, and fix what's wrong.

## half: Halfway (part 1, next)
- milestone: half
- say: That's the first half: the kinds of data, the three averages of a list, and the range. The second half works backwards from a given mean, finds a list of numbers from its averages and range, and ends on a real Ordinary Level question. Take a break here if you want; the lesson will be waiting.
- task.label: Start the second half

## E1: From a mean back to a total (part 2, type)
- picture: {"id":"stat1-V11"}
- say: The mean is total ÷ how many. So the total is the mean × how many. That lets you work backwards from a mean. Worked: four numbers have a mean of 15, so they add to 4 × 15 = 60. Three of them are 10, 12 and 20, which add to 42. The fourth is 60 − 42 = 18. The mean is not one of the values, and averaging the known numbers gives nothing. Use mean × how many. Now a real Ordinary Level part. Write the mean as total ÷ how many, with every number in: (15 + 16 + 19 + t + 26) ÷ 5 = 19.6. That first line alone is worth 5 of the 10 marks on this part's scheme. You finish it.
- task.prompt: Five students' scores were 15, 16, 19, t and 26, where t ∈ N (t is a natural number: 1, 2, 3 and so on). 2024 Ordinary Level Q1(b): The mean of the five scores is 19.6. Work out the value of t. The first line is (15 + 16 + 19 + t + 26) ÷ 5 = 19.6. Type the total of the five scores, then t.
- task.note: Half-done, 2024 OL Q1(b), 10 marks, scale 10C (0, 4, 5, 10). Model: total 19.6 × 5 = 98; the four known scores add to 76; t = 98 − 76 = 22. Bear's line is High Partial (5); 98 and t = 22 complete it to 10. A bare right answer still counts, then tell them to write the working line every time. If wrong, ask for their total of the five scores. If 19, they averaged the four known scores: confront it, the mean gives the total, 19.6 × 5. If 3.92 or 4, they divided by 5 instead of multiplying. Accept x, * or / for the signs. Help one step at a time. 1 line.

## E1b: Find the numbers from their averages and range (part 2, type)
- picture: {"id":"stat1-V15"}
- say: Some questions give the averages and the range, and ask for the values. Write the values in order as blanks, then use one fact at a time. The median of five values is the 3rd. The mode turns up most, so at least twice: it fills the 1st and 2nd places if it is below the median, or the 4th and 5th if it is above. The largest is the smallest + the range. The total is mean × how many. Worked: five whole numbers, smallest to largest, have a median of 8, a mode of 10 and a mean of 7, and the smallest is 3. The 3rd is 8. The 10 is above 8, so the 4th and 5th are 10. The total is 5 × 7 = 35, so the 2nd is 35 − 3 − 8 − 10 − 10 = 4. The numbers: 3, 4, 8, 10, 10. Now you try one with the mode below the median. The 4th number isn't fixed.
- task.prompt: Five whole numbers, written from smallest to largest, have a median of 7, a mode of 4 and a range of 10. The 4th number can't be found from these facts. Give the 1st, 2nd, 3rd and 5th numbers.
- task.note: Half-done, invented. Model: 4, 4, 7, then the 5th is 4 + 10 = 14; the 4th is any whole number from 8 to 13. The mode 4 is below the median 7, so the two 4s are the 1st and 2nd. If the 4s are 4th and 5th, the list is out of order: 4 is below 7. If the 5th is 10, they gave the range: the largest is the smallest + the range, 4 + 10 = 14. If the 3rd is 4, the median is the 3rd: 7. A bare right answer still counts, then tell them to write the working every time. Help one step at a time. 1 line.

## before: Habits for the paper (part 2, next)
- say: Last thing before a real exam question. Five habits. Order the values before you find a median, repeats included. Ordering is one of the three things marked when a median is asked for (2024 Ordinary Level Q1(a)). To explain a median, use the question's people and numbers. The median is the middle of the ordered list: as many values come before it as after it. The mode is a value, never a frequency. The range is one number, the largest value minus the smallest, never an interval like "from 4 to 15". Write total ÷ how many with every number in before you work it out. That line earns high partial credit if the arithmetic slips (2023 and 2024 Ordinary Level). A right answer with no working doesn't always earn full marks: on 2025 Higher Level Q4(c) it earned 3 of 10. So always write the line. Round exactly as asked: wrong rounding costs a mark. A given mean gives you a total, mean × how many. Work in your copybook; in the box, type the key lines. When a question gives the median, mode, range or mean and asks for the values, write the values in order as blanks and fill one fact at a time: the median is the middle place, the mode fills at least two places, the largest is the smallest plus the range, and the total is mean × how many.
- task.label: I'm ready

## exam: A real exam question (part 2, questions)
- say: This is 2025 Ordinary Level, Paper 2, Question 6(b). Answer as you would in the exam: no notes, no hints. Do your working in your copybook, then type the key lines of your working and the five numbers.
- img.alt: Part (b) of a 2025 Ordinary Level Paper 2 question about a list of five numbers: the question text and five empty answer boxes in a row.
- img.caption: 2025 Ordinary Level, Question 6(b)
- task.questions[1]: (b) Eoin writes down 5 positive whole numbers, from smallest to largest. For these 5 numbers: the median is 9; the mode is 6; the range is 11; the mean is 10. Find the 5 numbers that Eoin writes down. (10 marks)
- task.note: Exam marking: 2025 OL Q6(b), out of 10. Scale 10D (0, 3, 5, 7, 10): award only 0, 3, 5, 7 or 10. Model: 6, 6, 9, 12, 17 (3rd: the median, 9; the mode 6 is below 9, so 1st and 2nd; largest 6 + 11 = 17; total 5 × 10 = 50, 4th 50 − 38 = 12). Scheme items: 1. Median of 9; 2. Mode of 6, 6; 3. Range of 11; 4. Mean of 10. Count an item correct when their five numbers have it (6, 6, 9, 10, 17 has the median, mode and range, but a mean of 9.6: three items). Fewer than five numbers: count the items their working shows. The mode item needs 6 more often than any other number. Low Partial (3): work of merit, for example, displays some knowledge of mean or median or range or mode; or one item correct. Mid Partial (5): two items correct. High Partial (7): three items correct. 10: all four, with or without working. No * applies on this part. Accept x, * or / for the signs. Say which items their numbers meet and give the score out of 10.

## close: Back to the families (part 2, type, unscored)
- say: At the start, you guessed whether the mean of 0, 1, 2, 2 and 3 children was a whole number or a decimal. Now you know it is 1.6, and no family has 1.6 children. You can now name the type of data, find the mean, median, mode and range of a list, and work back from a mean. One last case, not marked.
- task.prompt: Six families have 0, 1, 1, 2, 3 and 4 children. Find the mean number of children per family, correct to 2 decimal places, and the median.
- task.note: Close, not marked. Model: mean 11 ÷ 6 = 1.83; median halfway between the 3rd and 4th, (1 + 2) ÷ 2 = 1.5. No family has either number of children. A bare right answer still counts, then tell them to write the working line every time. If the mean is rounded to a whole number, say the mean can be a decimal. If the median is 1 or 2, halfway between the middle two. Accept x, * or / for the signs. 2 lines, then say the lesson is done and that a quick re-check in a few days will make it stick.

# Pictures: what each frame prints and how it is described

## stat1-V1 frame 1
- printed labels: the mean of the five families | ? | 0 | child | 1 | child | child | 2 | child | child | 2 | child | child | child | 3 | children in each of 5 families
- description: Five columns standing for five families, with blocks labelled child stacked in each. The columns hold 0, 1, 2, 2 and 3 blocks, and the number is printed under each column. Above the columns, a large question mark stands for the mean number of children, labelled the mean of the five families.

## stat1-V1 frame 2
- printed labels: total: 0 + 1 + 2 + 2 + 3 = 8 children | 8 children ÷ 5 families | 0 | 1 | 2 | 2 | 3 | children in each of 5 families | mean = 1.6 | no family has 1.6 children (each block is 1 child)
- description: The same five columns of blocks, 0, 1, 2, 2 and 3 children, with the total written above: 0 + 1 + 2 + 2 + 3 = 8 children, and 8 children divided by 5 families. A level line across all five columns sits at height 1.6, drawn between the first and second block, and is labelled mean = 1.6 in the key below. Under it: no family has 1.6 children. No block is cut into parts. Each block is one child.

## stat1-V2 frame 1
- printed labels: numerical: | you can add | or average it | categorical: | a label | number of goals | height | eye colour | county | jersey: No. 9 | a number used | as a name
- description: Variable cards sorted into two piles. Left pile, headed numerical: you can add or average it, holds two cards: number of goals and height. Right pile, headed categorical: a label, holds three cards: eye colour, county, and a jersey card reading No. 9 with a note beside it: a number used as a name, so it is categorical.

## stat1-V3 frame 1
- printed labels: S | M | L | has an order: ordinal | red | blue | green | no order: nominal
- description: Two kinds of label. Top: the cards S, M and L sit in a row along an arrow pointing right, labelled has an order: ordinal. Bottom: the cards red, blue and green lie scattered in a loose heap with no arrow, labelled no order: nominal.

## stat1-V4 frame 1
- printed labels: goals | 0 | 1 | 2 | 3 | separate values you | could list (usually | counted): | discrete | 164.3 | 164.37 | 164 | 165 | height in cm | any value in a range | (usually measured): | continuous | 40 | 40.5 | 41 | shoe sizes: separate | dots, nothing between | discrete, even with half sizes
- description: Left: goals as a row of separate dots at 0, 1, 2 and 3 with gaps between them, labelled separate values you could list (usually counted): discrete. Right: a ruler zoomed in from 164 to 165 cm with two points marked, 164.3 and 164.37, labelled any value in a range (usually measured): continuous. Bottom left: shoe sizes 40, 40.5 and 41 drawn as three separate dots with nothing between them, labelled discrete, even with half sizes.

## stat1-V4 frame 2
- printed labels: Tick one box. Explain your choice. | variable: height | categorical nominal | categorical ordinal | numerical discrete | numerical continuous | tick | Explain your choice: | any value between two whole numbers | (measured)
- description: The exam's tick-box layout for the variable height. Four rows each with an empty box: categorical nominal, categorical ordinal, numerical discrete, numerical continuous. A tick is in the box for numerical continuous. Below, an explanation line reads: any value between two whole numbers (measured).

## stat1-V5 frame 1
- printed labels: 4 students | height | 150 | 158 | 162 | 155 | the same 4 students | height | arm span | 150 | 148 | 158 | 160 | 162 | 161 | 155 | 157 | univariate: | one value for | each student | bivariate: two values for | each student, | kept in pairs
- description: Two small tables for the same 4 students. Left, one column headed height with 4 values: 150, 158, 162 and 155, labelled univariate: one value for each student. Right, two columns headed height and arm span with 4 rows: 150 and 148, 158 and 160, 162 and 161, 155 and 157, each row bracketed as a pair, labelled bivariate: two values for each student, kept in pairs.

## stat1-V6 frame 1
- printed labels: as given | 9 | 3 | 7 | 4 | 7 | 6 | 5 | in order, smallest to largest | 3 | 4 | 5 | 6 | 7 | 7 | 9 | 9 | 3 | 7 | 4 | 7 | 6 | 5 | 3 before it | 3 after it | median = 6 | position (7 + 1) ÷ 2 = 4th | both 7s stay in: a repeat counts every time
- description: Seven value blocks, 9, 3, 7, 4, 7, 6 and 5, as given in the top row, slide down into order in the lower row: 3, 4, 5, 6, 7, 7, 9. Both 7s are kept, labelled a repeat counts every time. The 4th block, 6, is marked: median = 6. Brackets show 3 values before it and 3 after it. The position is (7 + 1) ÷ 2 = 4th.

## stat1-V6 frame 2
- printed labels: as given | 4 | 10 | 7 | 2 | 9 | 6 | in order, smallest to largest | 2 | 4 | 6 | 7 | 9 | 10 | 6 | 7 | 4 | 10 | 7 | 2 | 9 | 6 | 3rd and 4th | (6 + 1) ÷ 2 = 3.5: halfway between the 3rd and 4th | (6 + 7) ÷ 2 = 6.5 | median: the middle of the ordered row
- description: Six value blocks, 4, 10, 7, 2, 9 and 6, as given in the top row, slide down into order in the lower row: 2, 4, 6, 7, 9, 10. The 3rd and 4th blocks, 6 and 7, are bracketed and marked median. The position is (6 + 1) ÷ 2 = 3.5, halfway between the 3rd and 4th. Halfway: (6 + 7) ÷ 2 = 6.5.

## stat1-V7 frame 1
- printed labels: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | mode = 2, the value | 2 appears 3 times: | 3 is how often, | not the mode | mean: share out · median: middle | mode: most common
- description: The values 2, 6, 2, 9, 2, 6 stacked as dots over a number line from 0 to 10: three dots over 2, two over 6, one over 9. The column over 2 is ringed and labelled mode = 2, the value. Beside it: 2 appears 3 times, and 3 is how often, not the mode. A key across the bottom: mean: share out, median: middle, mode: most common.

## stat1-V7 frame 2
- printed labels: Maths | English | Art | ? | which average fits these labels?
- description: A tally list of favourite subjects: Maths 4 strokes, English 6 strokes (a group of four then two), Art 3 strokes. Below the tally, a large question mark with the words: which average fits these labels?

## stat1-V14 frame 1
- printed labels: 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | smallest | largest | range = 15 − 4 = 11 | 4 to 15 | one number, not an interval
- description: The values 4, 8, 15, 5 and 13 as dots on a number line from 0 to 16. The smallest, 4, and the largest, 15, are ringed and labelled smallest and largest. A bracket between them is labelled range = 15 − 4 = 11. Below, 4 to 15 is struck through, with the note: one number, not an interval.

## stat1-V8 frame 1
- printed labels: median | 5 before it (shorter) | 5 after it (taller) | The median is the middle of the ordered list: | as many values come before it | as after it.
- description: Eleven figures in a line from shortest to tallest. The 6th figure is marked by a line labelled median. The 5 figures to its left are bracketed: 5 before it (shorter). The 5 figures to its right are bracketed: 5 after it (taller). Under the picture the rule sentence: The median is the middle of the ordered list: as many values come before it as after it.

## stat1-V11 frame 1
- printed labels: 15 | 15 | 15 | 15 | mean = 15 | 4 × 15 = 60 in total | 10 | 12 | 20 | ? | ? = 60 − 42 = 18 | = 42 | known: 10 + 12 + 20
- description: Left: four bars of equal height, each 15, levelled at a mean line labelled mean = 15, with the note 4 × 15 = 60 in total. Right: a stack. Three known bars 10, 12 and 20 are stacked and bracketed = 42. On top, a dashed bar labelled ? = 60 − 42 = 18 completes the stack to 60.

## stat1-V15 frame 1
- printed labels: smallest to largest | 3 | 4 | 8 | 10 | 10 | 1st | 2nd | 3rd | 4th | 5th | 8 | 10 | 10 | 4 | 1st: 3 is given | 3rd: median is the 3rd of 5, so 8 | 4th, 5th: mode 10 turns up at least twice, | and it is above 8, so both are 10 | 2nd, last: total = 5 × 7 = 35 | 35 − 3 − 8 − 10 − 10 = 4
- description: Five boxes in a row, smallest to largest, filled 3, 4, 8, 10, 10. Notes: the 1st is 3, given. The 3rd is 8, the median: the 3rd of 5. The 4th and 5th are 10 and 10: the mode 10 turns up at least twice, and it is above 8. The 2nd box fills last: the total is 5 × 7 = 35, so 35 − 3 − 8 − 10 − 10 = 4. Each number drops in, in that order.

