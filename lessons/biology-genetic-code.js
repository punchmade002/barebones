// Lesson 2b of Biology bio10: genes and the genetic code (drafts/lessons/biology/biology-dna-rna-outline.md, version 1,
// Part 2, split off by the user's decision of 2026-12-14). It follows lesson 2a, biology-dna-rna. Played in Bear's chat
// by bear-chat.js. Bear's teaching is fixed text written here; the model only answers what the student types (a "type"
// step) or marks their boxes ("questions" on Sonnet), told the step's aim, model answer and traps in the step's note.
//
// Step ids: A = the outline's B0-B6 (genes, proteins and traits), B = its C0-C9 (the genetic code). Steps marked
// optional are skipped once the student taps "I'm short on time" on the intro: the brief's least necessary steps,
// which no later step needs (A7 the simplification, B0 the prediction before why three, B7 counting bases).
(function () {
  "use strict";

  const IMG_EXAM = { src: "./lessons/img/code-2026-q5.webp", alt: "2026 exam picture: a large grey blob labelled Structure A sits on a horizontal strand labelled mRNA, whose bases read AUG GAG CUG CUA GUA ACA. Small looped molecules stand on the strand with three-base ends; two (CUC and GAC) are paired with GAG and CUG, one at the left (UAC) and one at the right (GAU, labelled B) are not. Each carries a bead, and joined beads are labelled Growing amino acid sequence. Questions (c) to (g) are printed beside and below the picture.", caption: "2026 Higher Level, Question 5" };

  const steps = [
    // ── Opening check: lesson 2a's basics, not scored ──
    { id: "intro", title: "Genes and the genetic code", part: 1, say: "This lesson follows the DNA and RNA lesson. Today: how a gene decides what a living thing is like, and how a cell reads the genetic code to build a protein. Both come up on the Higher Level paper, and a real exam question is waiting at the end.\n\nIf you're short on time, tap the \"I'm short on time\" button and I'll skip six extra steps that the exam question at the end doesn't need.\n\nFirst, three quick questions on the last lesson so I know where to start. Nothing's marked, and a guess is fine.", task: { type: "next", label: "Go", short: "I'm short on time" } },
    { id: "check-1", title: "Quick check 1 of 3", unscored: true, part: 1, say: "What is one nucleotide made of?", task: { type: "choice", options: [
      { text: "A phosphate, a sugar and a base", right: true, reply: "Yes: a phosphate, a five-carbon sugar and a nitrogenous base. The order of the bases is what carries the code." },
      { text: "Just a base, like A or T", reply: "The base is only one part. A nucleotide is a phosphate, a five-carbon sugar and a base, joined together. The order of the bases is what carries the code." },
      { text: "A chain of amino acids", reply: "That's a protein. A nucleotide is a phosphate, a five-carbon sugar and a base. The order of the bases is what carries the code." },
    ] } },
    { id: "check-2", title: "Quick check 2 of 3", unscored: true, part: 1, say: "In DNA, which base pairs with adenine (A)?", task: { type: "choice", options: [
      { text: "Guanine (G)", reply: "A pairs with T, and C pairs with G. A and G are both big double-ringed bases, so a pair of them would be too wide to fit between the two strands. Pairing comes back in every part of the code." },
      { text: "Thymine (T)", right: true, reply: "Yes. A pairs with T, and C pairs with G: complementary base pairs. Pairing comes back in every part of the code." },
      { text: "Cytosine (C)", reply: "C pairs with G. A always pairs with T: complementary base pairs. Pairing comes back in every part of the code." },
    ] } },
    { id: "check-3", title: "Quick check 3 of 3", unscored: true, part: 1, say: "What does messenger RNA (mRNA) do?", task: { type: "choice", options: [
      { text: "Brings amino acids to the ribosome", reply: "That's transfer RNA (tRNA). mRNA carries a copy of a gene from the nucleus to a ribosome, where the protein is made. RNA also has U in place of T, and U pairs with A." },
      { text: "Forms part of the ribosome", reply: "That's ribosomal RNA (rRNA). mRNA carries a copy of a gene from the nucleus to a ribosome, where the protein is made. RNA also has U in place of T, and U pairs with A." },
      { text: "Carries a copy of a gene from the nucleus to a ribosome", right: true, reply: "Yes, and the ribosome is where the protein is made. RNA also has U in place of T, and U pairs with A." },
    ] } },

    // ── Teach A: genes, proteins and traits (bio10-s2) ──
    { id: "A0", title: "A human gene in a bacterium", unscored: true, part: 1, say: "Insulin is a protein made in the human pancreas.\n\nScientists put the human insulin gene into bacteria, and the bacteria make human insulin: the same protein a human pancreas makes. That insulin is used to treat diabetes.\n\nA bacterium is a single cell with no nucleus, very different from a human cell, but like your cells it has DNA and ribosomes. This lesson is about what a gene is and how a cell reads one to make a protein. By the end, you'll know why a bacterium can use a human gene.", visual: { id: "code-V1" },
      task: { type: "type", prompt: "A bacterium has DNA and ribosomes, like a human cell. What else must be the same in a bacterium and a human cell for the bacterium to make human insulin from the human insulin gene? One line, a guess is fine.",
        note: "Hook, not marked. Bacteria given the human insulin gene make human insulin. Read what they actually wrote. If it's already right (bacteria and humans use the same genetic code, so the bacterium reads the gene the same way), say so plainly in a line and that this lesson shows why. Only if they gave a wrong reason, quote it back in their own words and say the lesson will test it; never mention a mistake they didn't make. Don't teach the code yet. 2 lines." } },
    { id: "A1", title: "Gene, protein, trait", part: 1, say: "Three words link what's written in DNA to what a living thing is like: gene, protein and trait. Mix them up and answers lose marks.\n\nA gene is a section of DNA that codes for a particular protein (strictly, a polypeptide: a chain of amino acids). It's the recipe, not the protein. Each chromosome carries many genes.\n\nA protein is a chain of amino acids, about 20 kinds, folded into a shape. A trait is an inherited characteristic, like eye colour or seed shape in peas: the result of what the protein does.", visual: { id: "code-V2", frame: 1 },
      task: { type: "choice", prompt: "Which of these is a gene?", options: [
        { text: "A section of RNA that codes for a protein", reply: "RNA carries a copy of the gene, but the gene itself is DNA. A gene is a section of DNA that codes for a protein." },
        { text: "A section of DNA that codes for a protein", right: true, reply: "Yes. That's the definition the scheme pays: a section of DNA that codes for a protein." },
        { text: "A whole chromosome", reply: "A chromosome carries many genes, so one gene is only a section of it. A gene is a section of DNA that codes for a protein." },
      ] } },
    { id: "A2", title: "From gene to protein", part: 1, say: "Here's the chain from gene to trait, one link at a time.\n\nThe order of bases in the gene sets the order of amino acids in the protein. The order of amino acids sets how the chain folds: its shape. The shape sets what it does, because other molecules fit only the right shape, like a substrate in an enzyme's active site.\n\nThe gene stays in the nucleus. Its code is copied into mRNA, which goes to a ribosome, where the amino acids are joined in order. So: DNA (gene), mRNA, protein, trait.", visual: { id: "code-V2", frame: 2 },
      task: { type: "choice", prompt: "Which order runs from gene to trait?", options: [
        { text: "Base sequence, folded shape, amino-acid sequence, function", reply: "The shape comes from the amino-acid order, so the amino acids come before the fold. Base sequence, amino-acid sequence, folded shape, function." },
        { text: "Amino-acid sequence, base sequence, function, shape", reply: "The bases come first: they're the code the amino acids are read from. And shape sets function, not the reverse. Base sequence, amino-acid sequence, folded shape, function." },
        { text: "Base sequence, amino-acid sequence, folded shape, function", right: true, reply: "Yes. Each link sets the next one, and that's the order exams want when they ask why a protein's shape matters." },
      ] } },
    { id: "A3", optional: true, title: "What proteins do", part: 1, say: "Proteins decide traits because they do most of the work in cells and build much of their structure.\n\nFour kinds of job:\n- Enzymes control the reactions that make substances, such as pigments.\n- Structural proteins build the body: keratin in hair and nails, collagen in skin and tendons.\n- Channel and transport proteins move substances, for example across membranes.\n- Hormones such as insulin, and receptors, carry signals between cells.", visual: { id: "code-V3" },
      task: { type: "choice", prompt: "Melanin, the dark pigment in skin, isn't a protein. So how does a gene affect whether melanin is made?", options: [
        { text: "The gene codes for an enzyme that makes melanin", right: true, reply: "Yes. The gene codes for an enzyme, and the enzyme makes the pigment. The next step works through exactly this case." },
        { text: "Melanin is made of the gene's bases", reply: "Melanin isn't made of DNA bases. The gene codes for an enzyme, and the enzyme makes melanin." },
        { text: "The ribosome turns the gene straight into melanin", reply: "A ribosome only joins amino acids into proteins, and melanin isn't a protein. The gene codes for an enzyme, and the enzyme makes melanin." },
      ] } },
    { id: "A4", title: "Worked example: albinism", part: 1, say: "Here's how I'd trace one example: gene, protein, trait.\n\nGene: the gene for the enzyme tyrosinase. Protein: tyrosinase, which is needed to make the dark pigment melanin. Trait: people with two non-working copies make little or no melanin, so they have very pale skin, very fair hair and light-sensitive eyes.\n\nThe sentence that keeps the mark: the gene codes for the enzyme, not the pigment. Melanin is missing only because the enzyme that makes it doesn't work.", visual: { id: "code-V2", frame: 3 },
      task: { type: "choice", prompt: "Which sentence about albinism would lose the mark?", options: [
        { text: "The gene codes for the enzyme tyrosinase", reply: "That one's right, so it keeps the mark. The one that loses it says the gene codes for melanin: melanin isn't a protein, so no gene codes for it directly." },
        { text: "The gene codes for melanin", right: true, reply: "Yes. Melanin isn't a protein, so no gene codes for it. The gene codes for tyrosinase, and tyrosinase makes melanin." },
        { text: "Without working tyrosinase, little melanin is made", reply: "That one's right. The mark is lost by saying the gene codes for melanin: melanin isn't a protein, and the gene codes for the enzyme that makes it." },
      ] } },
    { id: "A5", title: "Different versions of a gene", part: 1, say: "Genes come in versions, called alleles, with slightly different base sequences. A different base sequence can give a different amino-acid sequence, a different shape, or no working protein at all. That gives a different version of the trait.\n\nFor example, a changed haemoglobin gene gives sickle-cell haemoglobin, which makes red blood cells sickle-shaped when oxygen is low.\n\nNow cystic fibrosis, in the picture. The CFTR gene codes for the CFTR protein.", visual: { id: "code-V4" },
      task: { type: "type", prompt: "Use the picture to finish these two sentences, in two or three lines: \"The CFTR gene codes for the CFTR protein, which…\" and \"When the CFTR gene is faulty…\"",
        note: "Half-done, from the notes (bio10-s2 questions[1]). Model: the CFTR protein is a channel in cell membranes that lets chloride ions out of cells; a faulty gene gives a channel that doesn't work, so thick, sticky mucus builds up in the lungs and pancreas, causing lung infections and poor digestion. If they say the gene itself is the channel, confront it: the gene codes for the protein, and the protein is the channel. Help ladder only: nudge, hint, one step; never give the whole answer. 2-3 lines." } },
    { id: "A6", optional: true, title: "Same genes, different cells", part: 1, say: "Every body cell has the same genes. But each cell type uses, or expresses, only some of them.\n\nThe insulin gene is in every cell, but only cells of the pancreas use it to make insulin. Haemoglobin is made only in developing red blood cells. That's gene expression: a cell using a gene to make its protein.", visual: { id: "code-V5" },
      task: { type: "choice", prompt: "Every body cell has the insulin gene. Why is insulin made only in the pancreas?", options: [
        { text: "The other cells lost the gene", reply: "They still have it: every body cell has the same genes. Each cell type uses, or expresses, only some of them, and only pancreas cells express the insulin gene." },
        { text: "Only pancreas cells have a nucleus", reply: "Skin and muscle cells have a nucleus too, with the same genes in it. Each cell type uses, or expresses, only some of its genes." },
        { text: "Each cell type uses only some of its genes", right: true, reply: "Yes. The gene is in every cell, but only pancreas cells express it." },
      ] } },
    { id: "A7", title: "The chain is a simplification", optional: true, part: 1, say: "One gene, one protein, one trait is a useful model, but real traits are often messier.\n\nMany traits, like height and skin colour, come from several genes acting together. The environment matters too: height depends on diet as well as genes. The phenotype, what the organism is actually like, comes from genes and environment together.\n\nSo don't write that one gene controls one trait as a rule.", visual: { id: "code-V6" },
      task: { type: "type", prompt: "Identical twins have the same genes but can differ in height. Explain why, and say whether height is controlled by one gene or by several, in two lines.",
        note: "Explain-back, from the notes (bio10-s2 questions[2]). Model: height is controlled by several genes acting together, and the environment (diet) also affects it, so twins with the same genes but different diets can differ in height; the phenotype comes from genes and environment together. If they say one gene controls height, confront it. If they say the twins' genes must differ, confront it: identical twins share the same genes. 2 lines." } },

    // ── Round 1 (marked) ──
    { id: "round-1", title: "Marked round 1", part: 1, say: "Your first marked round. Notes closed. The first one is a case you haven't met: use the chain.",
      task: { type: "questions", title: "Round 1", questions: [
        "Pea plants with two non-working copies of the gene for starch-branching enzyme have wrinkled seeds. The enzyme helps turn sugar into starch in the seed. Explain how the gene controls the seed shape: gene, enzyme, starch, seed. Two or three sentences.",
        "Explain what sets the shape of a protein and why the shape matters, using an enzyme as the example, in two sentences.",
      ],
        note: "Model answers. 1 (far transfer, bio10-s2 block 3): the gene codes for starch-branching enzyme, which helps convert sugar into starch in the developing seed, so seeds with a working copy are round; with two non-working copies less starch is made and more sugar is kept, and the seed wrinkles. The chain gene, enzyme, starch, seed shape earns right. The water-and-drying detail (more water taken up, then it wrinkles as it dries) is a bonus, never required. If they say the gene codes for starch, fix it: starch isn't a protein, the gene codes for the enzyme. 2: the amino-acid sequence sets how the chain folds, and the shape sets the function, because other molecules fit only the right shape: an enzyme's active site must fit its substrate. If they put shape before the amino-acid sequence, fix the order. Mark each right, partly or wrong, and fix what's wrong." } },
    { id: "half", title: "Halfway", part: 1, milestone: "half", say: "That's the first half: how a gene decides a trait. The second half zooms in on the first link, from gene to protein. That's the genetic code, and a real exam question comes at the end.\n\nThe genetic code is Higher Level only. Take a break here if you want; the lesson will be waiting.", task: { type: "next", label: "Start the second half" } },

    // ── Teach B: the genetic code (bio10-s3, Higher Level only) ──
    { id: "B0", title: "Make a prediction", unscored: true, optional: true, part: 2, say: "A prediction first. Each amino acid needs its own pattern of bases. There are only 4 bases, and about 20 kinds of amino acid.", visual: { id: "code-V7", frame: 1 },
      task: { type: "choice", prompt: "How many bases in a row, at least, give enough patterns for about 20 amino acids?", options: [
        { text: "One", reply: "One base at a time would cover only 4 amino acids, and there are about 20. The next step counts how many you need." },
        { text: "Two", reply: "Not enough: two bases don't give 20 different patterns. The next step counts them." },
        { text: "Three", reply: "Yes, three. The next step counts why." },
      ] } },
    { id: "B1", title: "Why three", part: 2, say: "The genetic code is the set of rules that turns the order of bases in a gene into the order of amino acids in a protein. The bases are copied into mRNA first. There are 4 bases and about 20 amino acids.\n\nRead one base at a time and you get only 4 combinations. Two at a time gives 16 (4 × 4): still not enough. Three at a time gives 64 (4 × 4 × 4), more than enough.\n\nSo the code is read in threes. Of the 64 combinations, 61 code for amino acids and 3 are stop codons.", visual: { id: "code-V7", frame: 2 },
      task: { type: "choice", prompt: "Why isn't a two-base code enough?", options: [
        { text: "Two bases give only 16 combinations, fewer than about 20 amino acids", right: true, reply: "Yes. 16 combinations can't cover about 20 amino acids. Three bases give 64, which is enough." },
        { text: "Two bases would give too many combinations", reply: "It's the other way round: 16 combinations are too few for about 20 amino acids. Three bases give 64, which is enough." },
        { text: "Two bases can't pair with each other", reply: "Pairing isn't the problem here. Two bases give only 16 combinations, too few for about 20 amino acids. Three give 64." },
      ] } },
    { id: "B2", title: "Codons", part: 2, say: "Each group of three bases on mRNA is a codon. A codon codes for one amino acid, or for a stop signal. If a base is a letter, a codon is a three-letter word.\n\nThe matching three bases on DNA are called a triplet. The mRNA is read at a ribosome, one codon at a time. Transfer RNA (tRNA) brings the matching amino acids, and they're joined in order.\n\nTwo traps. A codon is on mRNA, not DNA or tRNA. And a codon codes for one amino acid, not a whole protein.", visual: { id: "code-V8", frame: 1 },
      task: { type: "choice", prompt: "Where is a codon found?", options: [
        { text: "On DNA", reply: "Three bases on DNA are a triplet. A codon is three bases on mRNA." },
        { text: "On tRNA", reply: "tRNA carries the anticodon, coming up soon. A codon is three bases on mRNA." },
        { text: "On mRNA", right: true, reply: "Yes. Codon on mRNA, triplet on DNA." },
      ] } },
    { id: "B3", title: "Start, stop, no gaps", part: 2, say: "AUG is the usual start signal. It sets where the groups of three begin, and it codes for methionine, so most new proteins begin with methionine.\n\nUAA, UAG and UGA are stop codons. They code for no amino acid: the amino-acid chain ends and is released from the ribosome.\n\nFrom the start codon, the code is read three bases at a time, each base in only one codon, with no gaps between codons. So adding or removing one base shifts every codon after it: a frameshift. There's more on that in a later chapter.", visual: { id: "code-V8", frame: 2 },
      task: { type: "choice", prompt: "What does a stop codon code for?", options: [
        { text: "The last amino acid of the protein", reply: "A stop codon adds nothing: it codes for no amino acid, and the chain is released." },
        { text: "No amino acid: the chain ends there", right: true, reply: "Yes. No amino acid, and the finished chain is released." },
        { text: "Methionine", reply: "Methionine is the start codon's amino acid (AUG). A stop codon codes for no amino acid: the chain ends there." },
      ] } },
    { id: "B4", title: "Anticodons", part: 2, say: "A codon on its own does nothing. A transfer RNA (tRNA) pairs with it and brings the matching amino acid.\n\nAn anticodon is three bases on a tRNA, complementary to an mRNA codon: A pairs with U, C with G. Each tRNA carries the amino acid that matches its anticodon. AUG pairs with the anticodon UAC, and that tRNA carries methionine.\n\nNo tRNA has an anticodon for a stop codon. Codons are on mRNA, anticodons on tRNA, never on DNA.", visual: { id: "code-V9" },
      task: { type: "type", prompt: "The codon is CCU. Write its anticodon, in one line.",
        note: "Model: GGA (C pairs with G, U with A). If they write a T (GGT, say), confront it: RNA has no T, so the partner of A is U. If they copy the codon or reverse it, show the pairing letter by letter. If right, say so in a line. 1 line." } },
    { id: "B5", title: "Worked example: decoding", part: 2, say: "Here's how to go from DNA to amino acids and anticodons, in five steps. The DNA strand being read is TAC GGA TTT ACT.\n\n1. Pair each base for the mRNA (A to U, T to A, C to G, G to C): AUG CCU AAA UGA.\n2. Split it into codons, from the start codon AUG.\n3. Look up each codon in the table the question gives: methionine, proline, lysine.\n\n4. Stop at UGA: no amino acid.\n5. The anticodons pair with the codons: UAC, GGA, UUU, and none for UGA.\n\nOnly AUG and the three stop codons need learning: the table is always given. And notice the anticodons match the DNA strand being read, with U for T.", visual: { id: "code-V10", frame: 1 },
      task: { type: "type", prompt: "Three answers about the DNA strand TAC GGA TTT ACT each lose a mark. Name the mistake in each, in one line each.\nA: the mRNA is ATG CCT AAA TGA.\nB: the anticodons are UAC, GGA, UUU, ACU.\nC: the codons on the DNA are TAC, GGA, TTT, ACT.",
        note: "Trap-spotting on the worked decoding (DNA strand TAC GGA TTT ACT, mRNA AUG CCU AAA UGA). A: T in the mRNA; mRNA has U, never T. B: ACU is an anticodon for the stop codon UGA; no tRNA has one. C: three bases on DNA are triplets; codons are on mRNA. Say which of the three they got. 3 lines." } },
    { id: "B6", optional: true, title: "Your turn: a real one", part: 2, say: "Your turn on a real one, from 2022. A gene's bases are ACGTGCTGA, and the question asks for the complementary bases in the mRNA.\n\nI'll start you off. A pairs with U, C with G, G with C. So it begins U G C…", visual: { id: "code-V10", frame: 2 },
      task: { type: "type", prompt: "Write the nine mRNA bases that pair with the gene bases ACGTGCTGA. The first three are UGC. One line.",
        note: "Half-done 2022 HL Q13(b)(iii), 3 marks. Model: UGCACGACU. The scheme pays the 3 marks only if every base is right. If there's a T in it, confront it: mRNA has U, never T. If they copied the DNA letters instead of pairing them, show the pairing letter by letter. Help ladder only: nudge, hint, one step; never the whole answer. 1 line." } },
    { id: "B7", title: "Counting bases", optional: true, part: 2, say: "One more you can work out. Each amino acid needs one codon of three bases.\n\nSo a protein of 100 amino acids needs at least 300 bases of coding mRNA, plus three for the stop codon: 303. Going the other way, 90 coding bases code for 30 amino acids.", visual: { id: "code-V10", frame: 3 },
      task: { type: "choice", prompt: "A protein is 50 amino acids long. At least how many mRNA bases code for it, counting the stop codon?", options: [
        { text: "150", reply: "That's the coding bases, 50 × 3. The stop codon adds three more: 153." },
        { text: "53", reply: "Each amino acid needs three bases, not one: 50 × 3 = 150, plus three for the stop codon: 153." },
        { text: "153", right: true, reply: "Yes. 50 × 3 = 150 coding bases, plus three for the stop codon." },
      ] } },
    { id: "B8", title: "Degenerate, but specific", part: 2, say: "There are 61 codons for only about 20 amino acids, so most amino acids have more than one codon. The code is degenerate. Glycine, for example, is GGU, GGC, GGA and GGG.\n\nOften only the third base differs. So some base changes still give the same amino acid, and the protein doesn't change.\n\nBut each codon codes for only one amino acid: the code is specific. Degenerate never means one codon gives several amino acids.", visual: { id: "code-V11" },
      task: { type: "choice", prompt: "A base change turns the codon GGU into GGC. What happens to the protein?", options: [
        { text: "Nothing: GGC is also glycine, because the code is degenerate", right: true, reply: "Yes. Both codons code for glycine, so the amino-acid sequence, and the protein, stay the same." },
        { text: "It gets a different amino acid, because each codon is specific", reply: "Specific means each codon has only one meaning, and GGC's meaning is glycine, the same as GGU. So nothing changes: the code is degenerate." },
        { text: "The chain stops there", reply: "GGC isn't a stop codon: the stops are UAA, UAG and UGA. GGC is glycine, like GGU, so nothing changes." },
      ] } },
    { id: "B9", title: "The same code everywhere", part: 2, say: "Almost all living things, including bacteria, plants and humans, use the same code: it's universal. AUG means methionine in all of them.\n\nThere are a few exceptions. In human mitochondria, for example, UGA codes for tryptophan instead of stop.\n\nA shared code is evidence that all life shares a common ancestor. It's also why bacteria given the human insulin gene make the same protein: human insulin.", visual: { id: "code-V12" },
      task: { type: "type", prompt: "Explain why a bacterium given the human insulin gene makes human insulin, in one or two lines.",
        note: "Closing the hook. Model: the genetic code is universal, so the bacterium reads the human gene's codons as the same amino acids, in the same order, and makes the same protein, human insulin. If they say bacteria already have human genes, or that the bacterium changes the gene to suit itself, confront it. If right, say so plainly in a line. 2 lines." } },

    // ── Round 2 (marked) ──
    { id: "round-2", title: "Marked round 2", part: 2, say: "Second marked round. Notes closed. Use the five steps on the first one.",
      task: { type: "questions", title: "Round 2", questions: [
        "The DNA strand being read is TAC CCA TTT ATT. Codon table: AUG methionine, GGU glycine, AAA lysine; UAA, UAG and UGA stop. Give the mRNA, the amino acids in order, and the anticodons, one line each.",
        "Explain why the genetic code must be read in groups of three bases, in two sentences.",
      ],
        note: "Model answers. 1: mRNA AUG GGU AAA UAA; methionine, glycine, lysine, then stop; anticodons UAC, CCA, UUU, and none for UAA. If there's a T in the mRNA or the anticodons, fix it (RNA has U). If they give an amino acid or an anticodon for UAA, fix it (a stop codon has neither). If they copied the DNA letters instead of pairing them, show one base pairing. 2: there are 4 bases and about 20 amino acids; two at a time give only 16 combinations, too few; three give 64, more than enough. Mark each right, partly or wrong, and fix what's wrong." } },

    // ── Before the paper ──
    { id: "before", title: "Four exam habits", part: 2, redo: true, say: "Last thing before a real exam question. Four habits.\n\n- \"Other than X\" in a question means X earns nothing. Give a different one.\n- Codon on mRNA, anticodon on tRNA, triplet on DNA. No T in RNA, no U in DNA.\n\n- Pair, don't copy: give each base its partner, letter by letter, then check the whole sequence. The 2022 scheme paid nothing unless every base was right.\n- Read every label on a picture before answering, and name exactly what is labelled.", task: { type: "next", label: "I'm ready" } },

    // ── Exam: 2026 HL Q5(c)-(g), 14 marks ──
    { id: "exam", title: "A real exam question", part: 2, say: "From the 2026 Higher Level paper, on protein synthesis: the stage where mRNA is read. Answer as you would in the exam: no notes, no hints from me until it's marked.", img: IMG_EXAM,
      task: { type: "questions", title: "2026 Higher Level, Q5: 14 marks", questions: [
        "(c) Name structure A, where this stage occurs in the cell. (3 marks)",
        "(d) The part labelled B is another type of RNA. Name this type of RNA. (3 marks)",
        "(e) Part B attaches to the mRNA at matching three-base sequences (such as GAG or CUG). What name is given to these three-base sequences of mRNA? (3 marks)",
        "(f) Part of the mRNA sequence above is CUA GUA ACA. Write the corresponding sequence of the gene (DNA) for this mRNA sequence. (3 marks)",
        "(g) What happens to the fully translated amino acid sequence to allow for the formation of a functional protein? (2 marks)",
      ],
        note: "Exam marking: 2026 HL Q5(c)-(g), out of 14. The scheme: (c) 3: 'Ribosome'. (d) 3: 'Transfer or t' (tRNA); mRNA or rRNA earn nothing. (e) 3: 'Codon or triplet': award triplet, because the scheme does; anticodon earns nothing. (f) 3: 'GAT CAT TGT'; spacing doesn't matter, but the scheme shows no part marks, so any wrong base is 0. CTA GTA ACA (the mRNA with T for U, copied instead of paired) is 0, and a U anywhere is 0. (g) 2: 'It folds (into the correct shape) or described'; words in brackets are optional, so 'it folds' gets the 2. Mark like an examiner, give the total out of 14, say what lost each mark." } },

    // ── Close ──
    { id: "close", title: "Wrap-up", unscored: true, part: 2, say: "At the start, you guessed why a bacterium can use a human gene. Now you know: almost every living thing reads genes with the same genetic code. You can also trace a gene to a trait, and decode a gene the way the marking scheme pays.", task: { type: "type", prompt: "One last one, not marked: one base in a gene changes. Give one way this can change the trait and one way it can change nothing, in one or two lines.",
      note: "Close. Model: the base sequence sets the amino-acid sequence, which sets the shape, the function and so the trait, so a change can give a different or non-working protein; but the code is degenerate, so a change that still codes for the same amino acid changes nothing. Reply in one or two lines, then say the lesson is done and that a quick re-check in a few days will make it stick." } },
  ];

  window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {
    "biology-genetic-code": { subject: "biology", title: "Genes and the genetic code", parts: { 1: "Genes, proteins and traits", 2: "The genetic code" }, steps },
  });
})();
