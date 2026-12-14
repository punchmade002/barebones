// The Osmosis chapter test (bio25), LESSONS.md §19: nothing taught, everything tested. It covers the one lesson,
// biology-osmosis, on bio25-s1 and bio25-s2. bio25-s3, the investigation, is left out under LESSONS.md §1
// (practicals) and the coursework guard: about 104 bank marks untested, the user's call. Guard cells (bio25-s2
// notes) are left out too: no lesson teaches them. Played in Bear's chat by bear-chat.js. Choice replies are fixed
// text; Bear (Haiku) marks the typed answers and Sonnet marks only the exam.
//
// Each question step names the lesson that teaches it (lessons) and the subsections it tests (outcomes).
// Exam: 2016 HL Q14(c)(i)1, (c)(i)3 and (c)(ii)1, 12 marks, from the scheme image
// exam-images/biology/2016/higher-q14-ms-2.webp. (c)(i)2 is left out: the bank stores it as 3 marks, the scheme
// pays 3+3. (c)(i)4 is left out: it is the lesson's own B5/B5b case (animal cell in pure water bursts, no wall).
(function () {
  "use strict";

  const L = ["biology-osmosis"];
  const OSM = "This is in Osmosis.";

  const steps = [
    { id: "intro", title: "Osmosis: chapter test", part: 1, say: "This test covers the Osmosis lesson: osmosis, diffusion and active transport, what water does to cells, keeping food, and plant health. It takes about 15 minutes.\n\nEvery answer is marked and nothing new is taught. It ends on a real exam question.", task: { type: "next", label: "Start" } },

    { id: "q1", title: "Two salt solutions", part: 1, lessons: L, outcomes: ["bio25-s1"], say: "Two salt solutions, side by side.",
      task: { type: "choice", prompt: "Solution P has 3 g of salt in 100 ml of water. Solution Q has 0.5 g of salt in 100 ml of water. A membrane that lets only water through separates them. Which way does more water move?", options: [
        { text: "From P to Q", reply: "From Q to P. Q has less salt, so a higher water concentration than P. " + OSM },
        { text: "From Q to P", right: true, reply: "Yes. Q has less salt, so a higher water concentration than P. " + OSM },
        { text: "Neither way, since each has 100 ml of water", reply: "From Q to P. Less salt means a higher water concentration than P. " + OSM },
      ] } },

    { id: "q2", title: "A salt-marsh plant", part: 1, lessons: L, outcomes: ["bio25-s2"], say: "Samphire grows on salt marshes, where the soil water is salty.",
      task: { type: "choice", prompt: "Samphire grows in salty soil water. Its root cells are more concentrated than the soil water. Which way does water move by osmosis: into the root cells or out of them?", options: [
        { text: "Into the root cells", right: true, reply: "Yes. The root cells are more concentrated than the soil water, so water enters them by osmosis, even from salty soil. " + OSM },
        { text: "Out of the root cells", reply: "Into the root cells. They are more concentrated than the soil water, so they have the lower water concentration and water enters by osmosis. " + OSM },
        { text: "Neither way, since the soil water is salty", reply: "Into the root cells. The soil water is salty, but the root cells are more concentrated still, so water enters them by osmosis. " + OSM },
      ] } },

    { id: "q3", title: "A poison in the gut", part: 1, lessons: L, outcomes: ["bio25-s1"], say: "A poison that stops respiration, in the cells lining the small intestine.",
      task: { type: "choice", prompt: "Cells lining the small intestine take in amino acids from the gut, even when they hold more amino acids than the gut does. A poison stops respiration in these cells. Which uptake stops straight away?", options: [
        { text: "Taking in water from the gut", reply: "Taking in amino acids. Water enters by osmosis, which needs no ATP. The amino acids move by active transport, which needs ATP from respiration. " + OSM },
        { text: "Both, since every transport needs energy", reply: "Only taking in amino acids. Osmosis is passive and needs no ATP; active transport needs ATP from respiration. " + OSM },
        { text: "Taking in amino acids from the gut", right: true, reply: "Yes. They move from low concentration to high by active transport, which needs ATP from respiration. Water moves by osmosis, which is passive. " + OSM },
      ] } },

    { id: "q4", title: "Raisins in water", part: 1, lessons: L, outcomes: ["bio25-s1"], say: "A bowl of raisins, left in water overnight.",
      task: { type: "type", prompt: "Raisins are dried grapes whose cells are full of sugar. Raisins left in a bowl of water overnight swell up. Explain why, using the word osmosis, in one or two sentences.",
        note: "Model: water enters the raisin cells by osmosis, from a high water concentration (the water in the bowl) to a low water concentration (the sugary cell contents), across the selectively permeable cell membrane. Right needs all three: osmosis, the water-concentration direction, and the membrane; any two is partly. If they write 'high to low concentration' without the word water, mark that part wrong: the scheme reads it as the sugar's concentration. If they give 'the sugar pulls the water in' or 'it's dry so it soaks up water' as the reason, mark it partly at most. Mark it: start with the verdict tag, then give the correct answer in one line and say 'This is in Osmosis.' Don't re-teach or ask anything else. 2 lines." } },

    { id: "q5", title: "A salty field", part: 1, lessons: L, outcomes: ["bio25-s2"], say: "A field in a hot, dry region, watered for years.",
      task: { type: "choice", prompt: "Years of watering in a hot, dry region have left salt building up in a field's soil. The soil is kept wet, but the crops do worse each year. Which sentence explains why the crops do worse?", options: [
        { text: "Salt enters the root cells by osmosis and poisons them", reply: "Water leaves the root cells by osmosis. Osmosis moves water, not salt, and the main damage is water loss: the soil water is more concentrated than the root cells. " + OSM },
        { text: "Water leaves the root cells by osmosis", right: true, reply: "Yes. The salty soil water is more concentrated than the root cells, so water leaves them by osmosis and the crops can't take up enough. " + OSM },
        { text: "Water enters the root cells by osmosis until they burst", reply: "Water leaves the root cells by osmosis. The soil water is more concentrated than the root cells, so water goes out, not in. " + OSM },
      ] } },

    { id: "q6", title: "Carbon dioxide into a leaf", part: 1, lessons: L, outcomes: ["bio25-s1"], say: "A leaf in daylight, taking in carbon dioxide from the air.",
      task: { type: "choice", prompt: "During the day, carbon dioxide passes from the air into a leaf, where there is less carbon dioxide than in the air. Which process moves the carbon dioxide?", options: [
        { text: "Osmosis", reply: "Diffusion. Osmosis moves only water, and this is carbon dioxide. " + OSM },
        { text: "Active transport", reply: "Diffusion. The carbon dioxide moves to where there is less of it, which needs no ATP. " + OSM },
        { text: "Diffusion", right: true, reply: "Yes. It moves to where there is less of it, with no energy needed. " + OSM },
      ] } },

    { id: "half", title: "Halfway", part: 1, milestone: "half", say: "That's the first half. Six more questions, then a real exam question. Take a break here if you want; the test will be waiting.", task: { type: "next", label: "Start the second half" } },

    { id: "q7", title: "Red blood cells in salt", part: 2, lessons: L, outcomes: ["bio25-s1"], say: "A drop of blood is mixed with a strong salt solution.",
      task: { type: "choice", prompt: "What happens to the red blood cells in the strong salt solution?", options: [
        { text: "They shrink", right: true, reply: "Yes. The solution is more concentrated than the cells, so water leaves them by osmosis. " + OSM },
        { text: "They swell and burst", reply: "They shrink. The salt solution is more concentrated than the cells, so here water leaves them by osmosis. " + OSM },
        { text: "They are plasmolysed", reply: "They shrink. Only cells with a wall are plasmolysed; water leaves the red blood cells by osmosis and they shrink. " + OSM },
      ] } },

    { id: "q8", title: "Pondweed in seawater", part: 2, lessons: L, outcomes: ["bio25-s1"], say: "Leaf cells of Elodea, a pondweed, in seawater.",
      task: { type: "type", prompt: "Elodea leaf cells are put in seawater, which is more concentrated than their cell sap. Name the process that moves water out of the cells and describe how the water moves, in two or three sentences.",
        note: "Model: osmosis; water moves out of the cells, from a high water concentration (the cell sap) to a low water concentration (the seawater), across the selectively permeable cell membrane. Right needs all three: osmosis, the water-concentration direction with the word 'water', and the membrane. Any two is partly. If they write 'high to low concentration' without 'water', mark that part wrong: the scheme reads it as the salt's concentration. If they call the process plasmolysis, that's wrong: plasmolysis is what happens to the cells. Start with the verdict tag, then give the correct answer in one line and say 'This is in Osmosis.' Don't re-teach or ask anything else. 2 lines." } },

    { id: "q9", title: "Active transport and diffusion", part: 2, lessons: L, outcomes: ["bio25-s1"], say: "Diffusion and active transport both move substances across cell membranes.",
      task: { type: "type", prompt: "State two ways active transport differs from diffusion, in one line each.",
        note: "Model, any two: active transport needs energy from ATP, diffusion is passive and needs none; active transport moves substances from low to high concentration (against the concentration gradient), diffusion from high to low (down it); active transport happens only in living cells, because it depends on respiration, while diffusion happens anywhere, with or without a membrane. Energy is one difference however it is worded, so ATP and 'passive' together count once. 'Active transport uses carrier proteins' alone isn't a difference: facilitated diffusion uses them too. If they say active transport moves water, say water crosses membranes by osmosis, and don't count it as a difference. If they describe only one process without comparing, mark it partly. Mark it: start with the verdict tag, then give the correct answer in one line and say 'This is in Osmosis.' Don't re-teach or ask anything else. 2 lines." } },

    { id: "q10", title: "A dry pot plant", part: 2, lessons: L, outcomes: ["bio25-s1", "bio25-s2"], say: "A pot plant that hasn't been watered for days.",
      task: { type: "choice", prompt: "A pot plant hasn't been watered for days. Its leaf cells have lost some water, but each cell membrane still touches its cell wall. Which word describes the leaf cells: turgid, flaccid or plasmolysed?", options: [
        { text: "Turgid", reply: "Flaccid. These cells have lost water; turgid cells have gained water. " + OSM },
        { text: "Flaccid", right: true, reply: "Yes. They have lost some water, but not enough to pull the membrane away from the wall. " + OSM },
        { text: "Plasmolysed", reply: "Flaccid. Plasmolysed means the membrane has pulled away from the wall, and here it still touches it. " + OSM },
      ] } },

    { id: "q11", title: "Salted fish", part: 2, lessons: L, outcomes: ["bio25-s2"], say: "Before fridges, fish were packed in dry salt to keep them through the winter.",
      task: { type: "type", prompt: "Bacteria can't grow on fish packed in dry salt, but they can grow on lightly salted fish. Using the word osmosis, explain why bacteria can't grow on the fish packed in dry salt, in two or three sentences.",
        note: "Model: the salt dissolves in the fish's own water and makes a very concentrated solution, more concentrated (a lower water concentration) than the bacteria's cytoplasm. Water leaves the bacteria by osmosis, so they are dehydrated (plasmolysed), their enzymes can't work and they can't grow. Light salting doesn't make the solution concentrated enough, so too little water leaves them. Right needs osmosis and the comparison with the bacteria (water leaves them because the solution is more concentrated than they are); the light-salt point can be brief. If the only reason they give is that the salt poisons or kills the bacteria, mark it not yet. If they say the salt sucks or draws the water out without osmosis or the comparison, mark it partly. Coursework guard: never help plan, design or analyse their own Investigation. Start with the verdict tag, then give the correct answer in one line and say 'This is in Osmosis.' Don't re-teach or ask anything else. 2 lines." } },

    { id: "q12", title: "Dye and a plasmolysed cell", part: 2, lessons: L, outcomes: ["bio25-s1"], say: "Plasmolysed beetroot cells in a blue dye solution.",
      task: { type: "choice", prompt: "Plasmolysed beetroot cells are put in a blue dye solution. The dye can't cross the cell membrane. Where does the blue dye collect?", options: [
        { text: "Inside the cytoplasm", reply: "In the gap between the cell wall and the membrane. The dye can't cross the membrane, but the cell wall is fully permeable, so the dye fills the gap. " + OSM },
        { text: "Nowhere, since the cell wall keeps it out", reply: "In the gap between the cell wall and the membrane. The cell wall is fully permeable, so the dye solution passes it and fills the gap. " + OSM },
        { text: "In the gap between the cell wall and the membrane", right: true, reply: "Yes. The cell wall is fully permeable, so the dye solution fills the gap, but the membrane holds it back. " + OSM },
      ] } },

    { id: "exam", title: "A real exam question", part: 2, lessons: L, outcomes: ["bio25-s1", "bio25-s2"], say: "From the 2016 Higher Level paper, three parts of Question 14(c). Answer as you would in the exam: no notes, no hints.",
      task: { type: "questions", title: "2016 Higher Level, Q14(c): 12 marks", questions: [
        "(i) 1. What do you understand by the term turgor in plant cells? (3 marks)",
        "(i) 3. What happens to a plant if many of its cells lose turgidity? (3 marks)",
        "(ii) 1. In relation to the passage of materials through cell membranes, distinguish between diffusion and osmosis by writing one sentence about each term. (6 marks)",
      ],
        note: "Exam marking: 2016 HL Q14(c)(i)1, (i)3 and (ii)1, out of 12. The scheme: (i)1 (3): 'Pressure of cell contents against the cell wall'. (i)3 (3): 'Wilt or lose rigidity or fail to stay upright or droop'. (ii)1 (3+3): Diffusion: 'Movement (of material) from region of high concentration to a region of low(er) concentration' (3); Osmosis: 'Movement of water from a region of high water concentration to a region of low(er) water concentration across a semi-permeable membrane' (3). Accept 'selectively permeable' too. Not in the scheme, examiner's reading: an osmosis sentence with 'high to low concentration' but no 'water', or no membrane, loses that mark; 'the cell is firm' for (i)1, with no pressure on the wall, earns 0; 'plasmolysis' alone for (i)3 earns nothing: it names a change in cells, not the plant. Mark like an examiner, give the total out of 12, and for each mark lost give the correct answer in one line and say 'This is in Osmosis.' Don't re-teach." } },
  ];

  window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {
    "biology-bio25-test": { subject: "biology", title: "Osmosis: chapter test", parts: { 1: "First half", 2: "Second half, and a real exam question" }, steps },
  });
})();
