// The DNA and RNA lesson: Part 1 (bio10-s1) of drafts/lessons/biology/biology-dna-rna-outline.md, version 1, split
// into its own lesson by the user's decision of 2026-12-14 (lesson 2b, biology-genetic-code, takes Part 2). Played in
// Bear's chat by bear-chat.js. Bear's teaching is fixed text written here; the model only answers what the student
// types (a "type" step) or marks their boxes ("questions" on Sonnet), told the step's aim, model answer and traps in
// the step's note.
//
// A step: say (Bear's words), optional visual ({ id, frame } from lessons/biology-dna-rna-visuals.js) or img, then one
// task:
//   next       a Carry on button (intro's `short` button turns on skipping the optional steps)
//   choice     tap one option; each has its own hand-written reply (no model call). right marks the expected one.
//   type       the student types; Bear (Haiku) replies using note
//   questions  answer boxes, marked on Sonnet using note
(function () {
  "use strict";

  const IMG_2023 = { src: "./lessons/img/dna-2023-q4.webp", alt: "2023 exam picture: part of a DNA molecule drawn as circles, pentagons and rectangles. The top strand is two circles and two pentagons, with a short empty line hanging down from each pentagon. The bottom strand is two pentagons and two circles, carrying a base printed T and a base printed G that point up. Dashed lines rise from the tops of T and G, and an arrow labelled X points at the dashes above T.", caption: "2023 Higher Level, Question 4" };
  const IMG_2020 = { src: "./lessons/img/dna-2020-q4.webp", alt: "2020 exam picture: part of a DNA molecule. Two backbones of circles printed P and pentagons printed S run along the top and the bottom. Between them, at four places, a base from the top meets a base from the bottom across dotted lines: A and T, T and A, G and C, C and G (top base first). Box J surrounds one circle P, one pentagon S and the base C joined to it. Box K surrounds the T and the A at the second place, with the dotted lines between them. Label L points at the dotted lines between the A and T at the first place. A label reading Identify G points at the base printed G at the fourth place.", caption: "2020 Higher Level, Question 4" };

  const steps = [
    // ── Opening check: prerequisites only (bio7, bio8), not scored ──
    { id: "intro", title: "DNA and RNA", part: 1, say: "Today's topic is DNA and RNA: what they're made of, how DNA's two strands pair up, and how RNA differs. DNA and RNA structure comes up on most Higher Level papers, and every later genetics chapter rests on it.\n\nFirst, three quick questions so I know where to start. Nothing's marked, and a guess is fine.", task: { type: "next", label: "Go", short: "I'm short on time" } },
    { id: "check-1", title: "Quick check 1 of 3", unscored: true, part: 1, say: "A protein is a polymer: a long chain of smaller units joined together. What is a protein a chain of?", task: { type: "choice", options: [
      { text: "Glucose units", reply: "Glucose units build starch and cellulose, which are carbohydrates. A protein is a chain of amino acids. DNA is built the same way, from its own small units." },
      { text: "Amino acids", right: true, reply: "Yes. A protein is a chain of amino acids. DNA is built the same way, from its own small units." },
      { text: "Fatty acids", reply: "Fatty acids are part of fats and oils (lipids), joined to glycerol. A protein is a chain of amino acids. DNA is built the same way, from its own small units." },
    ] } },
    { id: "check-2", title: "Quick check 2 of 3", unscored: true, part: 1, say: "Where in a cell are proteins made?", task: { type: "choice", options: [
      { text: "In the nucleus", reply: "The nucleus holds the DNA, but proteins are made at the ribosomes, out in the cytoplasm. So a copy of DNA's instructions has to travel out of the nucleus to them." },
      { text: "In the mitochondria", reply: "Mitochondria are where aerobic respiration releases energy. Proteins are made at the ribosomes. DNA stays in the nucleus, so a copy of its instructions has to travel out to them." },
      { text: "At the ribosomes", right: true, reply: "Yes, at the ribosomes. DNA stays in the nucleus, so a copy of its instructions has to travel out to them." },
    ] } },
    { id: "check-3", title: "Quick check 3 of 3", unscored: true, part: 1, say: "How many different kinds of amino acid build the proteins of living things?", task: { type: "choice", options: [
      { text: "About 20", right: true, reply: "Yes, about 20. That number matters in the next lesson, on the genetic code." },
      { text: "About 4", reply: "About 20. Four is the number of bases in DNA, which you'll meet today. That number matters in the next lesson, on the genetic code." },
      { text: "Thousands", reply: "There are thousands of different proteins, but they're all built from about 20 kinds of amino acid. That number matters in the next lesson, on the genetic code." },
    ] } },

    // ── Teach A, part 1: DNA ──
    { id: "A0", title: "Four letters", unscored: true, part: 1, say: "DNA stores the instructions for building and running your body. They're written with only four letters, A, T, C and G, each standing for a chemical called a base.", visual: { id: "dna-V1", frame: 1 },
      task: { type: "type", prompt: "Every instruction in DNA is written with the same four letters, A, T, C and G. Which changes from one instruction to the next: the letters used, or their order? One line, a guess is fine.",
        note: "Hook, not marked. Where the lesson goes: the four letters are DNA's four bases, and the order (sequence) of the bases along the strand carries the information, as the order of letters makes a word. Read what they actually wrote. If it's already right, say so plainly in a line and that the next few minutes show how it works. Only if they gave a wrong reason, quote it back in their own words and say the lesson will test it; never mention a mistake they didn't make. Don't teach yet. 2 lines." } },
    { id: "A1", title: "One nucleotide", part: 1, say: "DNA and RNA are nucleic acids: long chains of small units called nucleotides, like beads on a string. Here is one bead, one nucleotide.\n\nIt has three parts. The circle is a phosphate. The pentagon is a five-carbon sugar. The rectangle is a nitrogenous base, joined to the sugar.\n\nThe sugar is deoxyribose in DNA and ribose in RNA. Deoxy means an oxygen has been removed: deoxyribose has one fewer oxygen atom than ribose. That's where DNA (deoxyribonucleic acid) and RNA (ribonucleic acid) get their names.\n\nDNA and RNA both contain carbon, hydrogen, oxygen, nitrogen and phosphorus. Two traps: a nucleotide isn't the same as a base, since the base is only one of its three parts. And DNA and RNA are nucleic acids, not proteins.", visual: { id: "dna-V2" },
      task: { type: "choice", prompt: "Which of these is one whole nucleotide?", options: [
        { text: "The rectangle (the base) on its own", reply: "That's only the base, one of three parts. A nucleotide is a phosphate, a sugar and a base together: the circle, the pentagon and the rectangle." },
        { text: "The pentagon and the rectangle", reply: "Close, but that leaves out the phosphate. A nucleotide has all three parts: the phosphate, the sugar and the base." },
        { text: "The circle, pentagon and rectangle together", right: true, reply: "Yes. A phosphate, a sugar and a base: all three make one nucleotide." },
      ] } },
    { id: "A2", title: "Four letters, one message", part: 1, say: "Here are DNA's four letters. They're the four bases: adenine (A), thymine (T), cytosine (C) and guanine (G). The four kinds of nucleotide differ only in their base.\n\nEach base is one letter of the genetic information. Look at the two strands: the same eight letters, in a different order. A different order is a different message, just as the order of letters makes a word.\n\nSo that's the answer to the opening question: the order, or sequence, of bases along a strand carries the information.", visual: { id: "dna-V1", frame: 2 },
      task: { type: "choice", prompt: "What carries the information in DNA?", options: [
        { text: "The number of bases in the strand", reply: "The two strands in the picture have the same number of each base, and they carry different messages. It's the order of the bases that carries the information." },
        { text: "The order of the bases along it", right: true, reply: "Yes. The same letters in a different order make a different message." },
        { text: "The sugar in each nucleotide", reply: "The sugar is the same in every DNA nucleotide (deoxyribose), so it can't carry a message. The order of the bases does." },
      ] } },
    { id: "A3", title: "The backbone", part: 1, say: "To hold a message, the nucleotides must be linked into a strand. On the left, two nucleotides join: the sugar of one bonds to the phosphate of the next.\n\nEach bond is made by condensation: a molecule of water is removed for each bond, the same way amino acids join to make a protein.\n\nThe repeating sugar-phosphate chain is the sugar-phosphate backbone, held by strong covalent bonds. The bases stick out from it, one per sugar.\n\nThe backbone is the same in every DNA molecule. Only the order of the bases differs, so the bases carry the information and the backbone gives strength and support.", visual: { id: "dna-V3" },
      task: { type: "choice", prompt: "A new nucleotide joins a strand. Which two parts does the bond link?", options: [
        { text: "The sugar of one and the phosphate of the next", right: true, reply: "Yes. Sugar to phosphate, by condensation, with water removed. That chain is the backbone." },
        { text: "The base of one and the phosphate of the next", reply: "The base hangs off the sugar and isn't part of the chain. The bond is from the sugar of one nucleotide to the phosphate of the next." },
        { text: "The bases of the two nucleotides", reply: "The bases stick out from the chain and aren't joined to each other along a strand. The bond is from the sugar of one nucleotide to the phosphate of the next." },
      ] } },
    { id: "A4", title: "Two strands, paired", part: 1, say: "This is DNA: two strands side by side, the backbones on the outside and the bases pointing in, like the rails and rungs of a ladder.\n\nThe bases pair up in a fixed way. A always pairs with T, and C always pairs with G. These are complementary base pairs.\n\nSo the sequence of one strand decides the other: the strand ATGCCTAG pairs with TACGGATC. Complementary means each base's partner, not the same letters.\n\nThe two strands twist round each other into a double helix, a twisted ladder. Watson and Crick published the model in 1953, from X-ray images made by Rosalind Franklin, who worked with Maurice Wilkins.", visual: { id: "dna-V4", frame: 1 },
      task: { type: "type", prompt: "Write the strand that pairs with TTAGC, in one line.",
        note: "Model: AATCG (A pairs with T, C with G, letter by letter). If they copy the same letters (TTAGC), confront it: complementary means each base's partner, not the same base. If they write U, say U is RNA's base and never in DNA. If one letter is wrong, point to that letter once. Right: say so in a line. 1 line." } },
    { id: "A5", title: "What holds the rungs", part: 1, say: "Look at the rungs now. Adenine and guanine are bigger, double-ringed bases, called purines: the long rectangles. Cytosine and thymine are smaller, single-ringed bases, called pyrimidines: the short ones.\n\nEach pair is one purine with one pyrimidine, so every rung is the same width and the ladder stays even.\n\nThe bases in a pair are held together by hydrogen bonds, the dashes: two between A and T, three between C and G.\n\nEach hydrogen bond is weak, so the strands can be separated, or unzipped, when DNA is copied or read. There are millions of them, so the molecule as a whole is stable. The backbone is never held by hydrogen bonds: its bonds are strong covalent bonds.", visual: { id: "dna-V4", frame: 2 },
      task: { type: "choice", prompt: "Why can't A pair with G?", options: [
        { text: "They'd need four hydrogen bonds", reply: "Hydrogen bonds aren't the problem. A and G are both purines, big double-ringed bases, so together they'd make a rung too wide for the ladder." },
        { text: "The backbone holds them apart", reply: "The backbone runs along the outside and doesn't stop pairs forming. A and G are both purines, big double-ringed bases, so together the rung would be too wide." },
        { text: "Both are big double-ringed bases, so the rung would be too wide", right: true, reply: "Yes. Two purines make a rung too wide, so every pair is one purine with one pyrimidine." },
      ] } },
    { id: "A6", title: "Where DNA is", part: 1, say: "In a cell with a nucleus, most DNA is in the nucleus, in the chromosomes. Small amounts are in mitochondria and chloroplasts.\n\nIn bacteria, DNA forms a loop in the cytoplasm, and there are small rings of it too, called plasmids. Ribosomes contain RNA, but no DNA.\n\nDNA stores the genetic information that controls the cell. It's copied before a cell divides, so each new cell gets the full set.", visual: { id: "dna-V5" },
      task: { type: "choice", prompt: "Pick the option with the right answer and the right reason. True or false (2024 Higher Level paper): DNA is only found in the nucleus.", options: [
        { text: "True", reply: "It's false. Most DNA is in the nucleus, but mitochondria and chloroplasts have small amounts of their own." },
        { text: "False: there's also DNA in mitochondria and chloroplasts", right: true, reply: "Yes. Most DNA is in the nucleus, but not all of it: mitochondria and chloroplasts have a little too." },
        { text: "False: there's also DNA in the ribosomes", reply: "It is false, but not because of ribosomes: they contain RNA and no DNA. The DNA outside the nucleus is in mitochondria and chloroplasts." },
      ] } },
    // Optional (short on time): never asked 2015-2026, and nothing later uses it (outline: the first cut).
    { id: "A7", title: "Working out the percentages", part: 1, optional: true, say: "Pairing lets you work out the percentage of each base. In double-stranded DNA, the amount of A equals the amount of T, and the amount of C equals the amount of G, because every A is paired with a T and every C with a G.\n\nSo if 20% of the bases are adenine, 20% are thymine. That leaves 60%, shared equally: 30% cytosine and 30% guanine.\n\nThe same steps every time: take the partner base, subtract both from 100%, then halve what's left.", visual: { id: "dna-V6" },
      task: { type: "choice", prompt: "A DNA sample is 30% guanine. What percentage is adenine?", options: [
        { text: "20%", right: true, reply: "Yes. 30% G means 30% C, which is 60% in all. That leaves 40% for A and T: 20% each." },
        { text: "30%", reply: "30% is cytosine, guanine's partner. G and C together are 60%, leaving 40% for A and T: 20% each." },
        { text: "70%", reply: "That leaves out cytosine. G is 30%, so C is 30% too: 60% in all. The 40% left is shared by A and T: 20% each." },
      ] } },

    // ── Round 1 (marked, invented questions) ──
    { id: "round-1", title: "Marked round 1", part: 1, say: "Your first marked round. Notes closed: answer from what you've just learned.",
      task: { type: "questions", title: "Round 1", questions: [
        "Name the three parts of a DNA nucleotide, including the name of the sugar, in one line.",
        "Write the strand that pairs with GACCTA, and name the bonds that hold each pair of bases together, in one or two lines.",
        "Name every place DNA is found in a leaf cell, then every place it is found in a bacterium. One line each.",
      ],
        note: "Model answers. 1: a phosphate, a sugar (deoxyribose) and a nitrogenous base. 'Ribose' is RNA's sugar; a base alone is not a nucleotide. 2: CTGGAT; hydrogen bonds (two between A and T, three between C and G). If they copy the letters or write U, fix it; if they say covalent bonds hold the pairs, fix it (covalent bonds are the backbone). 3: leaf cell: mostly in the nucleus (in the chromosomes), with small amounts in mitochondria and chloroplasts; bacterium: a loop in the cytoplasm, plus plasmids. 'Only in the nucleus', or DNA in the ribosomes, is wrong: fix it. Mark each right, partly or wrong, and fix what's wrong." } },
    { id: "half", title: "Halfway", part: 1, milestone: "half", say: "That's the first half: DNA, what it's made of, and how its strands pair. The second half is RNA, how to answer DNA and RNA questions for the marks, and a real exam question at the end. Take a break here if you want; the lesson will be waiting.", task: { type: "next", label: "Start the second half" } },

    // ── Teach A, part 2: RNA, and answering for the marks ──
    { id: "A8", title: "RNA", part: 2, say: "Now RNA, drawn here beside DNA. RNA is usually one strand, much shorter than DNA, with its own sugar-phosphate backbone.\n\nIts nucleotides have ribose instead of deoxyribose, and uracil (U) instead of thymine. Uracil pairs with adenine, A with U, whenever RNA pairs with DNA or with another RNA.\n\nA single strand can fold back on itself where its bases pair, which gives some RNA molecules a fixed shape. The trap: uracil is never in DNA, and thymine is never in RNA.", visual: { id: "dna-V7", frame: 1 },
      task: { type: "choice", prompt: "Which base is never found in RNA?", options: [
        { text: "Uracil", reply: "Uracil is RNA's own base, in place of thymine. It's thymine that's never in RNA." },
        { text: "Adenine", reply: "Adenine is in both DNA and RNA; in RNA it pairs with uracil. Thymine is the one that's never in RNA." },
        { text: "Thymine", right: true, reply: "Yes. RNA has uracil in place of thymine." },
      ] } },
    { id: "A9", optional: true, title: "Three kinds of RNA", part: 2, say: "What RNA does. DNA stays in the nucleus, and RNA uses its information to make proteins: it's the go-between. RNA is made in the nucleus and works in the cytoplasm.\n\nThere are three kinds. Messenger RNA (mRNA) carries a copy of a gene from the nucleus to a ribosome. Transfer RNA (tRNA) brings amino acids to the ribosome. Ribosomal RNA (rRNA) is part of the ribosome.\n\nSo RNA is found in the nucleus, the cytoplasm and the ribosomes. The gene is in the nucleus, but proteins are made at the ribosome, outside it. mRNA carries a copy of the gene there.", visual: { id: "dna-V8" },
      task: { type: "choice", prompt: "Which RNA carries a copy of a gene from the nucleus to a ribosome?", options: [
        { text: "tRNA", reply: "tRNA brings amino acids to the ribosome. The copy of the gene travels as mRNA, messenger RNA." },
        { text: "mRNA", right: true, reply: "Yes. Messenger RNA carries the message out to the ribosome." },
        { text: "rRNA", reply: "rRNA is part of the ribosome itself. The copy of the gene travels as mRNA, messenger RNA." },
      ] } },
    { id: "A10", title: "Reading an exam diagram", part: 2, say: "Here's a real exam question, answered part by part. The 2023 paper showed this: two strands, with only the T and the G drawn in.\n\n(a) Complete the diagram and label it. Opposite T goes A, and opposite G goes C, each drawn on the top strand's sugars and labelled. Write the partner base, not the same letter.\n\n(b) Draw a rectangle round one DNA nucleotide. It must hold one phosphate, one deoxyribose and one base: a circle, a pentagon and the base joined to it.\n\n(d) X points at the dashes between the bases: hydrogen bonding. (e) T is a pyrimidine, so what type of base is G? A purine, because adenine and guanine are the double-ringed bases.", img: IMG_2023,
      task: { type: "choice", prompt: "Part (b) asks you to draw a rectangle round one DNA nucleotide in the picture. A student drew the rectangle round the T alone. How many marks does that earn?", options: [
        { text: "Nothing: a nucleotide is a phosphate, a sugar and a base, and T is only the base", right: true, reply: "Yes. The scheme wanted one phosphate, one deoxyribose and one base inside the rectangle. A base alone is not a nucleotide." },
        { text: "Full marks, since T is the nucleotide's letter", reply: "T is the base's letter, but the base is one part of three. The scheme wanted one phosphate, one deoxyribose and one base inside the rectangle, so T alone earns nothing." },
        { text: "Half the marks, for getting the base", reply: "There's no half credit here: the mark needs one phosphate, one deoxyribose and one base inside the rectangle, so the base alone earns nothing." },
      ] } },
    { id: "A11", optional: true, title: "DNA and RNA compared, for the marks", part: 2, say: "Here are the differences side by side. DNA is very long and stable, and kept for the life of the cell. RNA is shorter and is broken down after use.\n\nThey differ in where they are and what they do too. DNA is mainly in the nucleus and stores the information; RNA is in the nucleus, the cytoplasm and the ribosomes, and uses it to make proteins.\n\nAsked for structural differences (how they're built), give the three that are easy to mark: strands (double or single), sugar (deoxyribose or ribose) and base (thymine or uracil).\n\nThe 2019 Higher Level paper asked: name the sugar present in DNA. Answer: deoxyribose. Then: other than the sugar, give two structural differences between DNA and RNA. Here's the first:\n1. DNA is double-stranded and RNA is single-stranded.", visual: { id: "dna-V7", frame: 2 },
      task: { type: "type", prompt: "Other than the sugar and the number of strands, give one structural difference between DNA and RNA, in one line.",
        note: "Half-done 2019 HL Q11(a)(ii), 6 marks, 3 per difference. Bear gave difference 1: DNA is double-stranded, RNA single-stranded. Model for difference 2, as the scheme has it: DNA has thymine and RNA has uracil (one side alone is fine: 'RNA has uracil'). If they give the sugar (deoxyribose against ribose), that's the one the question excluded ('other than the sugar') and it earns nothing: say so. If they give where it's found or what it does, say the question asked for structure. Right: say so in a line. 1 line." } },

    // ── Before the paper ──
    { id: "before", title: "Three exam habits", part: 2, redo: true, say: "Last thing before a real exam question. Three habits:\n\n\"Other than X\" in a question means X earns nothing. Give a different one.\n\nA nucleotide is a phosphate, a sugar and a base. A base on its own is not a nucleotide.\n\nRead every label on a picture before you answer, and name exactly what is labelled: one base, a pair of bases, or the bond between them.", task: { type: "next", label: "I'm ready" } },

    // ── Exam: 2020 HL Q4(b)-(f), 15 marks ──
    { id: "exam", title: "A real exam question", part: 2, say: "From the 2020 Higher Level paper, Question 4: the diagram shows part of the structure of DNA. Answer as you would in the exam: no notes, no hints from me until it's marked.", img: IMG_2020,
      task: { type: "questions", title: "2020 Higher Level, Q4: 15 marks", questions: [
        "(b) Identify molecule G. (3 marks)",
        "(c) The structure labelled J is a sub-unit of DNA. Identify the structure labelled J. (3 marks)",
        "(d) Name the part labelled K. (3 marks)",
        "(e) What type of bonding occurs at L? (3 marks)",
        "(f) State one structural difference between DNA and RNA, other than the number of strands. (3 marks)",
      ],
        note: "Exam marking: 2020 HL Q4(b)-(f), 3 marks each, out of 15. The scheme: (b) Guanine. (c) Nucleotide. (d) Base pair or complementary bases. (e) Hydrogen (bonding). (f) any one: DNA has (the sugar) deoxyribose and RNA ribose; DNA has (the base) thymine and RNA uracil; or RNA has a shorter strand. Saying one has it and the other does not counts ('RNA has uracil and DNA does not'). Brackets mark optional words. Nothing for: 'G' alone for (b); 'base' or 'phosphate' for (c); one base for (d); 'covalent' for (e); the number of strands for (f), which the question excludes. Mark like an examiner, give the total out of 15, say what lost each mark." } },

    // ── Close ──
    { id: "close", title: "Wrap-up", unscored: true, part: 2, say: "At the start, you guessed how four letters could hold a body's instructions. Now you know how DNA's bases are joined, how they pair, and how RNA differs.", task: { type: "type", prompt: "One last one, not marked: your DNA and a banana's use the same four bases and the same kind of backbone. Explain what makes your DNA different from a banana's, in one or two lines.",
      note: "Close. Model: the order (sequence) of the bases differs, and the order carries the information (the instructions); the backbone is the same in all DNA. Reply in one or two lines, then say the lesson is done and that a quick re-check in a few days will make it stick." } },
  ];

  window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {
    "biology-dna-rna": { subject: "biology", title: "DNA and RNA", parts: { 1: "DNA", 2: "RNA, and a real exam question" }, steps },
  });
})();
