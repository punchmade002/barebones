// The Osmosis chapter test (bio25), LESSONS.md §19: nothing taught, everything tested. It covers the one lesson,
// biology-osmosis, on bio25-s1 and bio25-s2 (bio25-s3 is the investigation, left out). Played in Bear's chat by
// bear-chat.js. Choice replies are fixed text; Bear (Haiku) marks the typed answers and Sonnet marks only the exam.
//
// Each question step names the lesson that teaches it (lessons) and the subsections it tests (outcomes).
// Exam: 2016 HL Q14(c)(i)1, 3 and 4, 12 marks, from the scheme image exam-images/biology/2016/higher-q14-ms-2.webp.
// (c)(i)2 is left out: the bank stores it as 3 marks, the scheme pays 3+3.
(function () {
  "use strict";

  const L = ["biology-osmosis"];

  const steps = [
    { id: "intro", title: "Osmosis: chapter test", part: 1, say: "This test covers the Osmosis lesson: how water moves, what it does to cells, keeping food, and plant health. It takes about 15 minutes.\n\nEvery answer is marked and nothing new is taught. It ends on a real exam question.", task: { type: "next", label: "Start" } },

    { id: "q1", title: "Two salt solutions", part: 1, lessons: L, outcomes: ["bio25-s1"], say: "Two salt solutions, each made with 100 ml of water.",
      task: { type: "choice", prompt: "Solution P has 3 g of salt in 100 ml of water. Solution Q has 0.5 g of salt in 100 ml of water. Which solution has the higher water concentration?", options: [
        { text: "Solution P", reply: "Solution Q. It has less salt, so more free water molecules: a higher water concentration than P. This is in Osmosis." },
        { text: "Solution Q", right: true, reply: "Yes. Q has less salt than P, so it has a higher water concentration." },
        { text: "Both the same, since each has 100 ml of water", reply: "Solution Q. The salt holds water molecules close to it, so P, with more salt, has a lower water concentration than Q. This is in Osmosis." },
      ] } },

    { id: "q2", title: "Honey", part: 1, lessons: L, outcomes: ["bio25-s2"], say: "Honey is mostly sugar. A jar of it can sit in a cupboard for years without going off.",
      task: { type: "choice", prompt: "Which sentence explains why bacteria can't grow in honey?", options: [
        { text: "Water leaves the bacteria by osmosis, because honey has a lower water concentration than their cytoplasm", right: true, reply: "Yes. The bacteria lose water to the honey by osmosis, so their enzymes can't work and they can't grow." },
        { text: "The sugar in honey poisons the bacteria", reply: "Sugar doesn't poison them. Honey is more concentrated than their cytoplasm, so water leaves the bacteria by osmosis and they can't grow. This is in Osmosis." },
        { text: "Honey keeps oxygen away from the bacteria", reply: "Oxygen isn't the reason. Honey is more concentrated than their cytoplasm, so water leaves the bacteria by osmosis and they can't grow. This is in Osmosis." },
      ] } },

    { id: "q3", title: "Amino acids in the gut", part: 1, lessons: L, outcomes: ["bio25-s1"], say: "After a meal, digested protein in the small intestine is broken down to amino acids.",
      task: { type: "choice", prompt: "Cells lining the small intestine take in amino acids from the gut, even when there are already more amino acids inside the cells than in the gut. Which process moves the amino acids into the cells?", options: [
        { text: "Diffusion", reply: "Active transport. Diffusion only runs from high concentration to low, and this is low to high, which needs energy from ATP. This is in Osmosis." },
        { text: "Osmosis", reply: "Active transport. Osmosis moves only water, and this is amino acids going from low concentration to high, using ATP. This is in Osmosis." },
        { text: "Active transport", right: true, reply: "Yes. Low concentration to high, against the concentration gradient, so it needs energy from ATP." },
      ] } },

    { id: "q4", title: "Raisins in water", part: 1, lessons: L, outcomes: ["bio25-s1"], say: "Raisins are dried grapes. Their cells are packed with sugar.",
      task: { type: "type", prompt: "Raisins left in a bowl of water overnight swell up. Explain why, using the word osmosis, in one or two sentences.",
        note: "Model: water enters the raisin cells by osmosis, from a high water concentration (the water in the bowl) to a low water concentration (the sugary cell contents), across the selectively permeable cell membrane. If they write 'high to low concentration' without the word water, mark it partly: the scheme reads that as the sugar's concentration. If they give 'the sugar pulls or draws the water in' as the reason, mark it partly. Mark it: start with the verdict tag, then give the correct answer in one line and say 'This is in Osmosis.' Don't re-teach or ask anything else. 2 lines." } },

    { id: "q5", title: "A flooded field", part: 1, lessons: L, outcomes: ["bio25-s2"], say: "A storm surge floods a coastal field with seawater.",
      task: { type: "choice", prompt: "A field flooded by seawater stays soaking wet, but its potato plants wilt. Which sentence explains why the potato plants wilt?", options: [
        { text: "The soil water is now more concentrated than the root cells, so water leaves the roots by osmosis", right: true, reply: "Yes. Water leaves the roots by osmosis, so the plants can't take up the water they need." },
        { text: "The salt poisons the root cells", reply: "The damage comes from water loss. The soil water is more concentrated than the root cells, so water leaves the roots by osmosis and the plants wilt. This is in Osmosis." },
        { text: "The root cells take in so much water that they burst", reply: "Plant cells don't burst, and here water goes out, not in: the soil water is more concentrated than the root cells, so water leaves by osmosis. This is in Osmosis." },
      ] } },

    { id: "q6", title: "Beetroot in salt", part: 1, lessons: L, outcomes: ["bio25-s1"], say: "Beetroot cells under the microscope, after an hour in salt solution.",
      task: { type: "choice", prompt: "Beetroot cells left in a strong salt solution lose water, and each cell membrane pulls away from its cell wall. Which process moved the water out of the beetroot cells?", options: [
        { text: "Plasmolysis", reply: "Osmosis. Plasmolysis is what happened to the cells; the process that moved the water is osmosis. This is in Osmosis." },
        { text: "Osmosis", right: true, reply: "Yes. Water left by osmosis, and the cells are plasmolysed as a result." },
        { text: "Active transport", reply: "Osmosis. Water always moves by osmosis, which is passive. Active transport moves solutes, not water. This is in Osmosis." },
      ] } },

    { id: "half", title: "Halfway", part: 1, milestone: "half", say: "That's the first half. Six more questions, then a real exam question. Take a break here if you want; the test will be waiting.", task: { type: "next", label: "Start the second half" } },

    { id: "q7", title: "Red blood cells in salt", part: 2, lessons: L, outcomes: ["bio25-s1"], say: "A drop of blood is mixed with a strong salt solution, much more concentrated than the cells' contents.",
      task: { type: "choice", prompt: "What happens to the red blood cells in the strong salt solution?", options: [
        { text: "They swell and burst", reply: "They shrink. Bursting needs water coming in, and here water leaves the cells by osmosis. This is in Osmosis." },
        { text: "They are plasmolysed", reply: "They shrink. Only plant cells (and microbes) are plasmolysed; water leaves the red blood cells by osmosis and they shrink. This is in Osmosis." },
        { text: "They shrink", right: true, reply: "Yes. The solution is more concentrated than the cells, so water leaves them by osmosis." },
      ] } },

    { id: "q8", title: "Three foods that keep", part: 2, lessons: L, outcomes: ["bio25-s2"], say: "Three foods that keep for months in a cupboard.",
      task: { type: "choice", prompt: "Which of these foods is kept from going off mainly by osmosis?", options: [
        { text: "Dried apricots", reply: "Candied orange peel. Drying just removes the water: no membrane, so no osmosis. This is in Osmosis." },
        { text: "Candied orange peel, soaked in strong sugar syrup", right: true, reply: "Yes. The sugar makes a solution more concentrated than the microbes' cytoplasm, so water leaves them by osmosis." },
        { text: "Beetroot pickled in vinegar", reply: "Candied orange peel. Vinegar works mainly because microbes can't grow in acid, not by osmosis. This is in Osmosis." },
      ] } },

    { id: "q9", title: "Active transport and diffusion", part: 2, lessons: L, outcomes: ["bio25-s1"], say: "Diffusion and active transport both move substances across cell membranes.",
      task: { type: "type", prompt: "State two ways active transport differs from diffusion, in one line each.",
        note: "Model, any two: active transport needs energy from ATP, diffusion is passive and needs none; active transport moves substances from low to high concentration (against the concentration gradient), diffusion from high to low; active transport needs carrier proteins in a living membrane. If they say active transport moves water, that's wrong: water moves by osmosis. If they describe only one process without comparing, mark it partly. Mark it: start with the verdict tag, then give the correct answer in one line and say 'This is in Osmosis.' Don't re-teach or ask anything else. 2 lines." } },

    { id: "q10", title: "Guard cells", part: 2, lessons: L, outcomes: ["bio25-s1", "bio25-s2"], say: "Each pore in a leaf sits between two guard cells. The pore opens when the guard cells become turgid.",
      task: { type: "choice", prompt: "Two guard cells have just become turgid. What has happened to the guard cells?", options: [
        { text: "They have gained water by osmosis", right: true, reply: "Yes. A turgid cell has gained water by osmosis." },
        { text: "They have lost water by osmosis", reply: "They have gained water by osmosis. A turgid cell has gained water, not lost it. This is in Osmosis." },
        { text: "They have taken in water by active transport", reply: "They have gained water by osmosis. Water always moves by osmosis, which is passive; active transport moves solutes. This is in Osmosis." },
      ] } },

    { id: "q11", title: "Salted fish", part: 2, lessons: L, outcomes: ["bio25-s2"], say: "Before fridges, fish were packed in dry salt to keep them through the winter.",
      task: { type: "type", prompt: "Fish packed in dry salt keep for months. Explain how the salt stops bacteria growing on the salted fish, in two or three sentences.",
        note: "Model: the salt dissolves in the fish's own water and makes a very concentrated solution, more concentrated (a lower water concentration) than the bacteria's cytoplasm. Water leaves the bacteria by osmosis, so they are dehydrated (plasmolysed), their enzymes can't work and they can't grow or reproduce. The word osmosis is needed for right. If they give 'the salt poisons or kills them' or 'the salt sucks the water out' as the reason, mark it partly. Mark it: start with the verdict tag, then give the correct answer in one line and say 'This is in Osmosis.' Don't re-teach or ask anything else. 2 lines." } },

    { id: "q12", title: "Wall and membrane", part: 2, lessons: L, outcomes: ["bio25-s1"], say: "A plant cell has a cell wall outside its cell membrane.",
      task: { type: "choice", prompt: "Which part of a plant cell lets water and all dissolved substances through?", options: [
        { text: "The cell membrane", reply: "The cell wall. The membrane is selectively permeable: it lets water through but holds back sugar. This is in Osmosis." },
        { text: "Both the cell wall and the cell membrane", reply: "Only the cell wall. The membrane is selectively permeable: it lets water through but holds back sugar. This is in Osmosis." },
        { text: "The cell wall", right: true, reply: "Yes. The wall is fully permeable, which is why the outside solution fills the gap in a plasmolysed cell." },
      ] } },

    { id: "exam", title: "A real exam question", part: 2, lessons: L, outcomes: ["bio25-s1", "bio25-s2"], say: "From the 2016 Higher Level paper, three parts of Question 14(c). Answer as you would in the exam: no notes, no hints.",
      task: { type: "questions", title: "2016 Higher Level, Q14(c): 12 marks", questions: [
        "(i) 1. What do you understand by the term turgor in plant cells? (3 marks)",
        "(i) 3. What happens to a plant if many of its cells lose turgidity? (3 marks)",
        "(i) 4. If an animal cell were subjected to the conditions that result in a plant cell becoming turgid, suggest what may happen to the animal cell. Explain your answer. (6 marks)",
      ],
        note: "Exam marking: 2016 HL Q14(c)(i)1, 3 and 4, out of 12. The scheme: 1 (3): 'Pressure of cell contents against the cell wall'. 3 (3): 'Wilt or lose rigidity or fail to stay upright or droop'. 4 (3+3): 'Bursts' (3); Why: 'No cell wall' (3). If they write 'shrinks' for 4, the first mark is lost. If they give 'no vacuole' as the reason, the second mark is lost. 'Plasmolysis' alone for 3 earns nothing. Mark like an examiner, give the total out of 12, and for each mark lost give the correct answer in one line and say 'This is in Osmosis.' Don't re-teach." } },
  ];

  window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {
    "biology-bio25-test": { subject: "biology", title: "Osmosis: chapter test", parts: { 1: "First half", 2: "Second half, and a real exam question" }, steps },
  });
})();
