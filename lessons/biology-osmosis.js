// The osmosis lesson (drafts/lessons/biology/02-outline.md, version 3, plus step A4b), played in Bear's chat by bear-chat.js.
// Bear's teaching is fixed text written here; the model only answers what the student types (a "type" step) or marks
// their boxes ("questions" on Sonnet), told the step's aim, model answer and traps in the step's note.
//
// A step: say (Bear's words), optional visual ({ id, frame } from lessons/biology-osmosis-visuals.js) or img, then one
// task:
//   next       a Carry on button
//   choice     tap one option; each has its own hand-written reply (no model call). right marks the expected one.
//   type       the student types; Bear (Haiku) replies using note
//   questions  answer boxes, marked on Sonnet using note
(function () {
  "use strict";

  const IMG_2026 = { src: "./lessons/img/osmosis-2026-q16c.webp", alt: "2026 exam picture: the same plant cell in solution A (shrunken, the membrane pulled away from the wall in strands) and in solution B (full, pressed against the wall).", caption: "2026 Higher Level, Question 16(c)" };
  const IMG_2021 = { src: "./lessons/img/osmosis-2021-q17d.webp", alt: "2021 exam picture: red onion epidermal cells under a light microscope. In solution A the dark grey cell contents (mostly the coloured vacuole) fill each cell. In solution B they are shrunken with pale gaps around them.", caption: "2021 Higher Level, Question 17(d). The dark grey areas are the cell contents, mostly the coloured vacuole." };

  const steps = [
    // ── Opening check: prerequisites only, not scored ──
    { id: "intro", title: "Osmosis", part: 1, say: "Today's skill is osmosis: why water moves in and out of cells, and how to write about it so you get every mark. It comes up on the paper a lot, and it's also how salt and sugar keep food from going off.\n\nFirst, three quick questions so I know where to start. Nothing's marked, and a guess is fine.", task: { type: "next", label: "Go" } },
    { id: "check-1", title: "Quick check 1 of 3", unscored: true, part: 1, say: "You dissolve more and more sugar in a glass of water. What happens to the concentration of water in the glass?", task: { type: "choice", options: [
      { text: "It goes up", reply: "It goes down, actually, and this one trips up almost everyone. More sugar means less room for water in the same space, so the water is less concentrated. We'll look at it properly in a minute." },
      { text: "It goes down", right: true, reply: "Right. More sugar, less water in the same space. Hold on to that: it's the root of most osmosis mistakes." },
      { text: "It stays the same", reply: "Reasonable guess, since you didn't add or remove water. But concentration is about how much water is in a given space, and the sugar takes up some of it, so the water concentration goes down. We'll look at it properly in a minute." },
    ] } },
    { id: "check-2", title: "Quick check 2 of 3", unscored: true, part: 1, say: "Which of these has a cell wall?", task: { type: "choice", options: [
      { text: "A plant cell", right: true, reply: "Yes. Animal cells have only a membrane. That difference matters a lot later." },
      { text: "An animal cell", reply: "It's the other way round: plant cells have a cell wall outside the membrane, animal cells have only the membrane. That difference matters a lot later." },
      { text: "Both", reply: "Only plant cells (and bacteria and fungi). Animal cells have just a membrane. That difference matters a lot later." },
    ] } },
    { id: "check-3", title: "Quick check 3 of 3", unscored: true, part: 1, say: "Someone sprays perfume in one corner of a room and soon you can smell it across the room. Why did the smell spread across the room?", task: { type: "choice", options: [
      { text: "The particles spread from where there were lots of them to where there were few, moving at random", right: true, reply: "That's diffusion: from a high concentration to a low one, because particles move about at random. Osmosis is a special case of it." },
      { text: "The particles were drawn towards the empty part of the room", reply: "Nothing draws them. Particles move at random in all directions, and because there are more of them in the corner, more move out of it than into it. That's diffusion, from high concentration to low. Osmosis is a special case of it." },
      { text: "The air carried them, so it needed a draught", reply: "It happens in completely still air too. Particles move at random, and more leave the crowded corner than come back. That's diffusion, from high concentration to low. Osmosis is a special case of it." },
    ] } },

    // ── Teach A: why water moves ──
    { id: "A0", title: "Two kitchen facts", unscored: true, part: 1, say: "Two kitchen facts. Limp celery left in a glass of cold water goes crisp within an hour. Sprinkle salt on cucumber slices and they go limp and end up sitting in a little puddle of water.", visual: { id: "osmosis-V1" },
      task: { type: "type", prompt: "In each one, did water move into the vegetable or out of it? One line, a guess is fine.",
        note: "Hook, not marked. Water went into the celery and out of the cucumber. Read what they actually wrote. If it's already right (water moves from a higher to a lower water concentration, by osmosis), say so plainly in a line and that the next few minutes show why it happens. Only if they gave a wrong reason, quote it back in their own words and say the next few minutes will test it; never mention a mistake they didn't make. Don't teach osmosis yet. 2 lines." } },
    { id: "A1", title: "What concentrated means", part: 1, say: "Start with what concentrated means. A solution is something, here sugar, dissolved in water. These two boxes are the same size. The concentrated one has more sugar, so there's less room for water: it has fewer water molecules.\n\nSo concentrated always means concentrated in sugar (or salt), never \"lots of water\". A concentrated solution has a lower water concentration.", visual: { id: "osmosis-V2" },
      task: { type: "choice", prompt: "Which box has more water molecules?", options: [
        { text: "Dilute", right: true, reply: "Yes: 9 against 6. The dilute solution has the higher water concentration." },
        { text: "Concentrated", reply: "Count them: the dilute box has 9 water molecules, the concentrated one 6. Concentrated means lots of sugar, which leaves less room for water." },
        { text: "The same", reply: "Count the blue ones: 9 in the dilute box, 6 in the concentrated one. The sugar takes up room water would have had." },
      ] } },
    { id: "A2", title: "Water crosses both ways", part: 1, say: "Now put them side by side with a membrane between. Water molecules are always jiggling about at random, like people milling around a crowded room, and every moment some of them bump through the membrane, both ways. The membrane has gaps big enough for water but too small for the sugar.", visual: { id: "osmosis-V3", frame: 1 },
      task: { type: "choice", prompt: "From which side will more water molecules cross each second?", options: [
        { text: "From the dilute side", right: true, reply: "Yes. There are more water molecules on that side, so more of them happen to hit the membrane and get through." },
        { text: "From the concentrated side", reply: "Think of the crowded room: more people leave the side where there are more of them. The dilute side has more water molecules, so more of them cross from there." },
        { text: "The same from each side", reply: "They do cross both ways, but not equally. The dilute side has more water molecules, so more of them hit the membrane and get through from there." },
      ] } },
    { id: "A3", title: "Sugar holds on to water", part: 1, say: "One more thing makes the difference bigger. Each sugar molecule holds a few water molecules close to it, so they aren't free to wander.\n\nCount the free ones: 8 on the dilute side, 3 on the concentrated side. Every second, more free water molecules cross from the dilute side than come back. Water still moves both ways, but the net flow is into the concentrated side.\n\nTwo things people get wrong here. Water doesn't head for where there's more water: more of it leaves the side that's crowded with free water. And sugar or salt doesn't reach across and pull water over: it can't even get through the membrane. There are just fewer free water molecules on its side to come back.", visual: { id: "osmosis-V3", frame: 2 },
      task: { type: "type", prompt: "In your own words: why does more water end up on the concentrated side?",
        note: "Explain-back. Model: the dilute side has more free water molecules, so more cross from there than come back; net flow into the concentrated side. If they say the sugar or salt pulls, sucks or attracts water ACROSS as the reason, that's the misconception: confront it (the solute can't cross; there are fewer free water molecules on its side to come back). 'Water goes where there's more water' is the other one. Right: say so in a line." } },
    { id: "A4", title: "The U-tube", part: 1, say: "This is the classic lab version: a U-tube with a membrane across the bottom, dilute on the left, concentrated sugar on the right.\n\nWater crosses both ways, but more goes right, so the right side rises. It stops rising when the weight of that raised liquid pushes water molecules back across as fast as they arrive.\n\nThat's osmosis: the movement of water from a region of high water concentration (a dilute solution) to a region of low water concentration (a more concentrated solution), across a selectively permeable membrane. It's diffusion of water only, and it's passive: the cell spends no energy on it.", visual: { id: "osmosis-V4" },
      task: { type: "type", prompt: "Back to the cucumber. The salt dissolves in the thin film of water on the slice and makes a very strong salt solution there. Does water move into the cucumber cells or out of them? Explain why, in one or two sentences.",
        note: "Model: out of the cucumber cells into the salty film, by osmosis, because the salt solution has fewer free water molecules (a lower water concentration) than the cell contents. If they say the salt sucks or draws the water out as the reason, confront it. Don't bring in cell walls yet." } },
    // Osmosis's two relatives (bio25.1): diffusion and active transport, so all three can be told apart (2026-12-13).
    { id: "A4b", title: "Diffusion and active transport", part: 1, say: "Osmosis has two relatives, and exams ask you to tell all three apart.\n\nDiffusion is the movement of particles from a region of high concentration to a region of low concentration: down the concentration gradient. That's the perfume spreading across the room, or oxygen passing from your lungs into your blood.\n\nAny particle can diffuse, with or without a membrane, and it's passive: the cell spends no energy on it.\n\nOsmosis is the special case you've just learned: water only, from a high water concentration to a low water concentration, across a selectively permeable membrane.\n\nActive transport goes the other way: from low concentration to high, against the concentration gradient. That's uphill, so the cell pays for it with energy from ATP, made in respiration, and carrier proteins in the membrane do the pumping.\n\nRoot hair cells take in minerals like nitrate this way, even though there's less nitrate in the soil water than in the cell.", visual: { id: "osmosis-V9" },
      task: { type: "choice", prompt: "Cells lining the kidney tubules take glucose back out of the fluid flowing past them, even when there's already more glucose inside the cells than in the fluid. Which process is that?", options: [
        { text: "Diffusion", reply: "Diffusion only runs from high concentration to low. Here glucose is going into cells that already have more of it: low to high, against the gradient. That takes energy, so it's active transport." },
        { text: "Active transport", right: true, reply: "Yes. Glucose is moving into cells that already have more of it: low to high, against the concentration gradient. That needs energy from ATP, so it's active transport." },
        { text: "Osmosis", reply: "Osmosis moves only water, and this is glucose. It's also going from low concentration to high, against the gradient, which takes energy: active transport." },
      ] } },
    { id: "A5", title: "Writing it for the marks", part: 1, say: "Here's how I'd answer \"Explain why limp celery goes crisp in cold water\", thinking it through out loud.\n\nWhere is there more solute? Inside the celery cells: their contents have sugars and salts dissolved in them, and tap water has almost none. So the cell contents have fewer free water molecules, a lower water concentration. So the net flow is into the cells.\n\nNow the answer, in the three parts the marking scheme pays for (3 marks each in 2021):\n1. Water enters the cells by osmosis.\n2. It moves from a high water concentration (the tap water) to a low water concentration (the cell contents).\n3. It crosses the selectively permeable cell membrane.",
      task: { type: "type", prompt: "Each answer below loses one mark. For each, name the mistake and write the correct words, in one line each.\nA: Water moves from a high concentration to a low concentration by osmosis across the selectively permeable membrane.\nB: Sugar moves into the cells by osmosis, from a high to a low sugar concentration, across the selectively permeable membrane.\nC: Water enters by active transport from high to low water concentration across the selectively permeable membrane.",
        note: "Trap-spotting on the 3-part sentence (name it osmosis; high to low WATER concentration; across the selectively permeable membrane). A loses the direction mark: 'concentration' without 'water' reads as solute concentration. B: it's the sugar moving, and in osmosis only water moves, so the direction mark (high to low WATER concentration) is lost; the student also needs the word water. C: active transport is the wrong process (osmosis is passive). Say which of the three they got." } },

    // ── Round 2 (marked) ──
    { id: "round-2", title: "Marked round 1", part: 1, say: "Your first marked round. Notes closed: answer from what you've just learned.",
      task: { type: "questions", title: "Round 2", questions: [
        "Solution X has 30 g of sugar in 100 ml of water. Solution Y has 5 g of sugar in 100 ml of water. How does solution X differ from solution Y? One sentence.",
        "Salted aubergine slices go limp and wet too. Finish this answer: \"Water moved out of the aubergine cells by osmosis, from…\"",
      ],
        note: "Model answers. 1: X has more solute / is more concentrated than Y (both solutions must be compared, and 'than' is the safe way to do it; 'X has a lower water concentration than Y' is fine too, but show the scheme's wording). 2: '...from a high water concentration in the cells to a low water concentration in the salty solution outside, across the selectively permeable (cell) membrane.' Mark each right, partly or wrong, and fix what's wrong." } },
    { id: "half", title: "Halfway", part: 1, milestone: "half", say: "That's the first half: why water moves. The second half is what it does to cells, food preservation, and a real exam question at the end. Take a break here if you want; the lesson will be waiting.", task: { type: "next", label: "Start the second half" } },

    // ── Teach B: what happens to cells ──
    { id: "B0", title: "A cell is a bag of solution", part: 2, say: "Now cells. A cell is a bag of solution. The bag is the cell membrane. Same idea as the membrane before: water gets through, the sugar doesn't. A living membrane like this is called selectively permeable.\n\nInside it, the cytoplasm and the sap in the vacuole are water with sugars and salts dissolved in them: a solution. So you compare inside and outside exactly like the two boxes, and you always use \"than\": the solution outside is more concentrated than the cell contents.\n\nA plant cell also has a cell wall outside the membrane. The wall lets everything through, water and solutes alike, so it isn't the bag. Its job comes next.\n\nTextbooks call a solution more dilute than the cell hypotonic, more concentrated hypertonic, and the same isotonic. The marking scheme wants the comparison, and a \"than\" sentence is the safest way to give it.", visual: { id: "osmosis-V5" },
      task: { type: "choice", prompt: "A cell's contents are about 2% sugar. It's put into a 10% sugar solution. Which way does water go overall?", options: [
        { text: "Into the cell", reply: "The outside (10%) is more concentrated than the cell contents (2%), so it has fewer free water molecules. More water leaves the cell than comes in: the net flow is out." },
        { text: "Nowhere", reply: "Water stops moving overall when the two sides match, or when something pushes back (you'll see that next). Nothing pushes back here: the outside is more concentrated than the cell, so more water leaves than comes in: the net flow is out." },
        { text: "Out of the cell", right: true, reply: "Yes. The outside has more sugar than the cell contents, so fewer free water molecules: the net flow is out." },
      ] } },
    { id: "B1", title: "Make a prediction", part: 2, say: "A prediction first.", task: { type: "choice", prompt: "A plant cell is put into pure water. What happens?", options: [
      { text: "It swells and bursts", reply: "That's what most people guess, and it's what an animal cell can do. A plant cell doesn't burst. Here's why." },
      { text: "It swells and goes firm", right: true, reply: "Yes. Here's why it stops at firm." },
      { text: "It shrinks", reply: "Pure water has more free water molecules than the cell contents, so water goes in, not out. And a plant cell doesn't burst. Here's why." },
    ] } },
    { id: "B1b", title: "Turgid cells", part: 2, say: "Water flows in by osmosis and fills the vacuole. The swelling vacuole pushes the cytoplasm and membrane out against the wall: that push is turgor pressure.\n\nThe wall is strong and pushes back, like the raised liquid in the U-tube, so water is pressed out as fast as it comes in. The cell ends up firm: turgid.\n\nTwo traps: plant cells don't burst, and a turgid cell has gained water, not lost it.", visual: { id: "osmosis-V6" },
      task: { type: "type", prompt: "Explain why a plant cell doesn't burst in pure water, in one or two sentences.",
        note: "Model: the cell wall is strong (rigid, cellulose); it resists the turgor pressure of the swelling contents and pushes back, so water is pressed out as fast as it enters and the cell stops at turgid. Wrong idea to watch: 'the vacuole stops it' or 'it doesn't take in water'." } },
    { id: "B2", title: "How plants stand up", part: 2, say: "That's how plants stand up. Soil water is normally more dilute than the root cells, so roots take in water by osmosis.\n\nA healthy cell stays turgid by taking in as much water as it loses. When the leaves lose water faster than the roots can replace it, the cells go flaccid (soft, no longer pressing on the wall) and the plant wilts.\n\nNow a real exam picture. In 2026 the paper showed the same plant cell in two solutions. Cell B is turgid.", img: IMG_2026,
      task: { type: "type", prompt: "The exam asked: \"Outline how a named structure in the cell in solution B helps to maintain the shape of the cell.\" Finish this answer: \"Named structure: cell wall. It keeps the shape by…\"",
        note: "Half-done 2026 HL Q16(c)(iv), 6 marks. Model: the cell wall is rigid (made of cellulose); water entering by osmosis makes the contents press on it (turgor pressure) and the wall resists that pressure, stopping the cell bursting, so it keeps a fixed shape. Help ladder if stuck: nudge, hint, one step; never just give the whole answer." } },
    { id: "B3", title: "Plasmolysis", part: 2, say: "Now the other way. Put the cell in a strong sugar or salt solution, more concentrated than its contents. Water leaves the vacuole by osmosis.\n\nFirst the cell goes flaccid. Then the vacuole and cytoplasm shrink so much that the membrane pulls away from the wall. That's plasmolysis: the cell is plasmolysed.\n\nThe gap between the membrane and the wall fills with the outside solution, because the wall lets everything through. Put it back in water and it recovers.\n\nOne trap: when a question asks for the process that moved the water, the answer is osmosis. Plasmolysed describes what happened to the cell.", visual: { id: "osmosis-V6" }, img: IMG_2026,
      task: { type: "type", prompt: "Look at cell A in the 2026 picture. What is the thick outer frame, what is the thin line pulled in from it in strands, and what fills the space between them?",
        note: "Model: the thick frame is the cell wall; the thin line is the cell membrane (around the shrunken cytoplasm); the space between is filled with the outside solution (solution A), which got through the fully permeable wall. The cell is plasmolysed." } },
    { id: "B4", title: "Answering the exam way", part: 2, say: "Here's how I'd answer 2026 (c)(i), \"What has happened to the cell in solution A?\":\n\n\"The cell has lost water by osmosis. The vacuole shrank and the cell membrane pulled away from the cell wall: the cell is plasmolysed.\"", img: IMG_2026,
      task: { type: "type", prompt: "Your turn on (c)(v): \"Explain how solution B differs from solution A.\" Start it: \"Solution B has…\"",
        note: "Half-done 2026 HL Q16(c)(v), 3 marks. Model: 'Solution B has less solute / is more dilute than solution A' (or 'a higher water concentration than A'). It must describe both solutions (B less solute AND A more), and a 'than' comparison does that in one go. A common slip: saying B is more concentrated (the wrong way round: B is the one the cell gained water in)." } },
    { id: "B5", title: "Cells with no wall", part: 2, say: "What about cells with no wall?", visual: { id: "osmosis-V7", frame: 1 }, task: { type: "choice", prompt: "An animal cell, a red blood cell say, is put into pure water. What happens?", options: [
      { text: "It shrinks", reply: "Pure water has more free water molecules than the cell contents, so water goes in. With no wall to push back, it swells and may burst." },
      { text: "It swells and may burst", right: true, reply: "Yes. Nothing pushes back." },
      { text: "It goes turgid, like the plant cell", reply: "Turgid needs a wall to push back, and an animal cell has none. Water keeps coming in, so it swells and may burst." },
    ] } },
    { id: "B5b", title: "Plant and animal cells", part: 2, say: "Here's the full grid. In a more dilute solution water comes in: the plant cell's wall pushes back, so it goes turgid; the animal cell has nothing to push back, so it swells and may burst. In a more concentrated solution both lose water: the plant cell is plasmolysed, the animal cell shrinks.\n\nTwo traps the examiners like. An animal cell does not burst in concentrated sugar: bursting needs water coming in. And it bursts because it has no cell wall, not because it has no vacuole.", visual: { id: "osmosis-V7", frame: 2 },
      task: { type: "choice", prompt: "Which sentence explains why the animal cell bursts in pure water?", options: [
        { text: "It has no vacuole to hold the water", reply: "Plant cells have a vacuole, but that isn't what saves them: the wall is. The animal cell bursts because it has no cell wall to resist the water coming in." },
        { text: "The water outside pulls it apart", reply: "Nothing pulls. Water comes in by osmosis, and with no cell wall to resist it, the cell swells until it bursts." },
        { text: "It has no cell wall to resist the water coming in", right: true, reply: "That's the one the scheme pays." },
      ] } },

    // ── Teach C: food preservation ──
    { id: "C1", title: "Salt and microbes", part: 2, say: "The same rule on a microbe. Salt or sugar on food dissolves in the food's own water and makes a very strong solution. That solution has more salt, so fewer free water molecules, than the bacterium's cytoplasm.\n\nWater leaves the bacterium by osmosis. It shrinks, and because bacteria have a wall, its membrane pulls away from it: plasmolysed. Without water its enzymes can't work and it can't grow or reproduce, so the food keeps for longer.\n\n(Your Biology in Practice investigation is on this topic. I can't help you plan or write that, under the SEC's rules, but everything here is fair game for the exam.)", visual: { id: "osmosis-V8" },
      task: { type: "type", prompt: "Jam is fruit boiled with lots of sugar. Finish: \"Bacteria that land on jam can't grow because the jam has…\"",
        note: "Half-done, from the notes (bio25-s2). Model: '...a higher sugar concentration (lower water concentration) than the bacteria's cytoplasm, so water leaves the bacteria by osmosis; they are plasmolysed, their enzymes can't work and they can't grow or reproduce.' Watch for 'the sugar poisons/kills them' or 'the sugar sucks the water out' given as the reason. Coursework guard: never help plan, design or analyse their own Investigation." } },
    { id: "C2", title: "Keeping food", part: 2, say: "Three ways people keep food: salting, drying, and pickling in vinegar.", task: { type: "choice", prompt: "Which one works by osmosis?", options: [
      { text: "Drying", reply: "Drying is related, since microbes need water, but it just removes the water: no membrane, no osmosis. Salting is the osmosis one. Vinegar works mainly because microbes can't grow in acid." },
      { text: "Salting", right: true, reply: "Yes. Drying just removes the water (no membrane, no osmosis), and vinegar works mainly because microbes can't grow in acid. And salt doesn't poison microbes: it takes their water by osmosis." },
      { text: "Pickling in vinegar", reply: "Vinegar works mainly because microbes can't grow in acid, not by osmosis. Salting is the osmosis one. Drying just removes the water." },
    ] } },

    // ── Round 3 (marked) ──
    { id: "round-3", title: "Marked round 2", part: 2, say: "Second marked round. The first one is new: use the rule.",
      task: { type: "questions", title: "Round 3", questions: [
        "Too much fertiliser, or salt from gritted roads, can kill hedges and lawns even when the soil is wet. Explain why, in two or three sentences.",
        "Name what you would put plasmolysed plant cells into to make them normal again, and explain why it works, in two sentences.",
      ],
        note: "Model answers. 1 (far transfer, bio25-s2): the soil solution becomes more concentrated than the root cells (lower water concentration), so water leaves the roots by osmosis (or can't enter), and the plant can't take up the water it needs, so it wilts and dies. 'The salt poisons the plant' or 'sucks the water out' as the reason: fix it. 2: put them in pure water (or a dilute solution); it has a higher water concentration than the cell contents, so water re-enters by osmosis and the cells become turgid again. Mark each right, partly or wrong, and fix what's wrong." } },

    // ── Before the paper ──
    { id: "before", title: "Three exam habits", part: 2, redo: true, say: "Last thing before a real exam question. Three habits:\n\nIn red onion cells, the coloured sap makes the vacuole the dark area (in most other cells the vacuole looks pale). A shrunken dark area with a pale gap between it and the wall means plasmolysed. Always check which picture is which letter: don't assume it matches one you've seen before.\n\nAsked for the process that moved the water: osmosis, not plasmolysis.\n\nUse \"than\" in every comparison, and the three-part osmosis sentence.", task: { type: "next", label: "I'm ready" } },

    // ── Exam: 2021 HL Q17(d)(iii)-(iv), 12 marks ──
    { id: "exam", title: "A real exam question", part: 2, say: "From the 2021 Higher Level paper. A scientist used a light microscope to view the same red onion cells in two solutions of different concentrations. Answer as you would in the exam: no notes, no hints from me until it's marked.", img: IMG_2021,
      task: { type: "questions", title: "2021 Higher Level, Q17(d): 12 marks", questions: [
        "(iii) Suggest how solution B differs from solution A. (3 marks)",
        "(iv) Name and describe in detail the process which has occurred to the cells in B. (9 marks)",
      ],
        note: "Exam marking: 2021 HL Q17(d)(iii)-(iv), out of 12. The scheme: (iii) 3: 'Solution B has more solute (than A) or more concentrated (than A)'. (iv) 3+3+3: 'Osmosis' (3); 'from high to low water concentration' (3); 'across the selectively permeable membrane' or 'from inside the cell to outside' (3). 'Plasmolysis' does not earn the name mark: the process is osmosis. 'From dilute to concentrated solution' is not in the scheme, so don't award the direction mark for it; show the scheme's wording. Brackets in the scheme mark optional words: 'Solution B is more concentrated' gets the full 3 for (iii). Mark like an examiner, give the total out of 12, say what lost each mark." } },

    // ── Close ──
    { id: "close", title: "Wrap-up", unscored: true, part: 2, say: "At the start, \"concentrated\" and \"which way does water go\" were guesses. Now you can explain it and write it the way the scheme pays.", task: { type: "type", prompt: "One last one, not marked: a wilted lettuce goes crisp in a bowl of cold water. Why, in one line?",
      note: "Close. Model: the water has a higher water concentration than the lettuce cells, so water enters by osmosis and they become turgid again. Reply in one or two lines, then say the lesson is done and that a quick re-check in a few days will make it stick." } },
  ];

  window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {
    "biology-osmosis": { subject: "biology", title: "Osmosis", parts: { 1: "Why water moves", 2: "Osmosis in cells" }, steps },
  });
})();
