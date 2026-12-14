// The bio10 chapter test (LESSONS.md §19): nothing taught, every subsection tested, after the chapter's two lessons,
// biology-dna-rna ("DNA and RNA", bio10-s1) and biology-genetic-code ("Genes and the genetic code", bio10-s2 and s3).
// Played in Bear's chat by bear-chat.js. Questions only, in mixed order, each on a case the lessons don't use. Choice
// replies are fixed; typed answers are marked on Haiku from the note; the exam (2015 HL Q10(b)(i)-(ii), 18 marks,
// used in neither lesson) is the only Sonnet marking. Minutes by §6's rates: 11 choices 5.5, 5 typed 5, intro and
// half 1, exam 9: about 20.5, all testing (0 teaching, by design). Guesses until timed.
(function () {
  "use strict";

  const DNA = "This is in DNA and RNA.";
  const CODE = "This is in Genes and the genetic code.";
  const MARK = (lesson) => `Mark it: start with the verdict tag, then give the correct answer in one line and say '${lesson}' Don't re-teach or ask anything else.`;

  const steps = [
    { id: "intro", title: "DNA, RNA and the genetic code: chapter test", part: 1, say: "This test covers two lessons, DNA and RNA, and Genes and the genetic code: 16 questions, then a real exam question. It takes about 20 minutes.\n\nEvery answer is marked, and nothing new is taught. After each one you'll see the correct answer and the lesson that teaches it.", task: { type: "next", label: "Start" } },

    { id: "q1", title: "An RNA nucleotide", part: 1, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "A strand of RNA is broken down into its separate units, its nucleotides.",
      task: { type: "choice", prompt: "What is one RNA nucleotide made of?", options: [
        { text: "A phosphate, ribose and a base", right: true, reply: "Yes. A phosphate, a sugar and a base, and RNA's sugar is ribose." },
        { text: "A phosphate, deoxyribose and a base", reply: "Deoxyribose is DNA's sugar. An RNA nucleotide is a phosphate, ribose and a base. " + DNA },
        { text: "Ribose and a base only", reply: "That leaves out the phosphate. An RNA nucleotide is a phosphate, ribose and a base. " + DNA },
      ] } },

    { id: "q2", title: "An anticodon", part: 1, lessons: ["biology-genetic-code"], outcomes: ["bio10-s3"], say: "A transfer RNA (tRNA) pairs with the mRNA codon UCG.",
      task: { type: "type", prompt: "Write the anticodon that pairs with the codon UCG, in one line.",
        note: "Model: AGC (U pairs with A, C with G, G with C). If they write a T anywhere, the answer is wrong: tRNA is RNA and has no T. If they copy the codon (UCG) or reverse it, it's wrong. " + MARK(CODE) + " 1 line." } },

    { id: "q3", title: "Separating the strands", part: 1, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "Before a cell divides, the two strands of its DNA are separated, so each strand can be copied.",
      task: { type: "choice", prompt: "Which bonds break when the two DNA strands separate?", options: [
        { text: "The covalent bonds in the sugar-phosphate backbone", reply: "The backbone stays whole. The hydrogen bonds between the paired bases break, since each one is weak. " + DNA },
        { text: "The hydrogen bonds between the paired bases", right: true, reply: "Yes. Each hydrogen bond is weak, so the strands can be unzipped, while the backbones stay whole." },
        { text: "The bonds joining each base to its sugar", reply: "The bases stay on their sugars. The hydrogen bonds between the paired bases break. " + DNA },
      ] } },

    { id: "q4", title: "White petals", part: 1, lessons: ["biology-genetic-code"], outcomes: ["bio10-s2"], say: "In one kind of flower, a gene codes for an enzyme that makes a purple pigment in the petals. Plants with two non-working copies of the gene have white petals.",
      task: { type: "choice", prompt: "Why are the petals of these plants white?", options: [
        { text: "The gene codes for the purple pigment, and the pigment is faulty", reply: "The gene codes for the enzyme, not the pigment. The enzyme doesn't work, so no purple pigment is made. " + CODE },
        { text: "The plants have no copy of the gene", reply: "They have two copies, but both are non-working. The enzyme doesn't work, so no purple pigment is made. " + CODE },
        { text: "The enzyme doesn't work, so no purple pigment is made", right: true, reply: "Yes. The gene codes for the enzyme, and the enzyme makes the pigment." },
      ] } },

    { id: "q5", title: "A sample with ribose", part: 1, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "A sample of nucleic acid is tested, and it contains the sugar ribose.",
      task: { type: "choice", prompt: "Which base does this sample contain that is never found in DNA?", options: [
        { text: "Thymine", reply: "Thymine is DNA's base and is never in RNA. Ribose means RNA, and RNA has uracil, which is never in DNA. " + DNA },
        { text: "Uracil", right: true, reply: "Yes. Ribose means RNA, and RNA has uracil in place of thymine." },
        { text: "Adenine", reply: "Adenine is in both DNA and RNA. Ribose means RNA, and RNA has uracil, which is never in DNA. " + DNA },
      ] } },

    { id: "q6", title: "A smaller code", part: 1, lessons: ["biology-genetic-code"], outcomes: ["bio10-s3"], say: "There are 4 bases, and the code needs at least one combination of bases for each kind of amino acid.",
      task: { type: "choice", prompt: "If living things used only 16 kinds of amino acid, what is the smallest number of bases per codon that would give enough combinations?", options: [
        { text: "One", reply: "One base gives only 4 combinations. Two give 16 (4 × 4), exactly enough for 16 amino acids. " + CODE },
        { text: "Two", right: true, reply: "Yes. Two bases give 4 × 4 = 16 combinations, one for each of 16 amino acids." },
        { text: "Three", reply: "Three would work, giving 64, but it isn't the smallest. Two give 16 (4 × 4), exactly enough. " + CODE },
      ] } },

    { id: "q7", title: "RNA but no DNA", part: 1, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "A human liver cell has a nucleus, mitochondria, ribosomes and cytoplasm.",
      task: { type: "type", prompt: "Name one part of a human liver cell that contains RNA but no DNA, in one or two words.",
        note: "Model: the ribosomes (or the cytoplasm, or the cytosol). If they say the nucleus or the mitochondria, it's wrong: both contain DNA. If they say chloroplasts, it's wrong: a liver cell has none, and chloroplasts contain DNA. " + MARK(DNA) + " 1 line." } },

    { id: "q8", title: "Counting amino acids", part: 1, lessons: ["biology-genetic-code"], outcomes: ["bio10-s3"], say: "A short mRNA is read at a ribosome from its start codon. The stop codons are UAA, UAG and UGA.",
      task: { type: "choice", prompt: "How many amino acids does the mRNA AUG UUC GGA UAG CCA code for?", options: [
        { text: "3", right: true, reply: "Yes. AUG, UUC and GGA code for three amino acids. UAG is a stop codon, so the chain ends and CCA isn't read." },
        { text: "4", reply: "UAG is a stop codon and codes for no amino acid. AUG, UUC and GGA give 3, and the chain ends at UAG. " + CODE },
        { text: "5", reply: "Reading stops at the stop codon UAG, which codes for no amino acid. AUG, UUC and GGA give 3. " + CODE },
      ] } },

    { id: "half", title: "Halfway", part: 1, milestone: "half", say: "That's the first half: eight questions done. The second half has eight more and then the real exam question.", task: { type: "next", label: "Start the second half" } },

    { id: "q9", title: "Defining a gene", part: 2, lessons: ["biology-genetic-code"], outcomes: ["bio10-s2"], say: "An exam asks you to define a gene.",
      task: { type: "choice", prompt: "Which definition of a gene earns the mark?", options: [
        { text: "A protein that controls a trait", reply: "A gene isn't a protein: it codes for one. A gene is a section of DNA that codes for a protein. " + CODE },
        { text: "A trait passed from parent to offspring", reply: "The trait is the result, not the gene. A gene is a section of DNA that codes for a protein. " + CODE },
        { text: "A section of DNA that codes for a protein", right: true, reply: "Yes. A section of DNA that codes for a protein: the gene is the code, not the protein or the trait." },
      ] } },

    { id: "q10", title: "Cytosine's partner", part: 2, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "Cytosine is a pyrimidine, a small single-ringed base. One strand of a DNA molecule has a cytosine at one place.",
      task: { type: "choice", prompt: "Which base pairs with cytosine in DNA, and what type of base is it?", options: [
        { text: "Guanine, a purine", right: true, reply: "Yes. C pairs with G, and every pair is one purine with one pyrimidine." },
        { text: "Thymine, a pyrimidine", reply: "Thymine pairs with adenine, and two pyrimidines would make the rung too narrow. Cytosine pairs with guanine, a purine. " + DNA },
        { text: "Adenine, a purine", reply: "Adenine pairs with thymine. Cytosine pairs with guanine, a purine. " + DNA },
      ] } },

    { id: "q11", title: "Decoding a gene", part: 2, lessons: ["biology-genetic-code"], outcomes: ["bio10-s3"], say: "A gene is read at a ribosome. You have the DNA strand being read and part of a codon table.",
      task: { type: "type", prompt: "Name, in order, the amino acids that the DNA strand TAC AAG CTT ATC codes for, in one line. Codon table: AUG methionine, UUC phenylalanine, GAA glutamic acid; UAA, UAG and UGA stop.",
        note: "Model: methionine, phenylalanine, glutamic acid, then stop (mRNA AUG UUC GAA UAG). If they name an amino acid for UAG, it's wrong: a stop codon codes for none. If they read the DNA triplets as codons, or put T in the mRNA, it's wrong: pair each base for the mRNA first, with U for A. Wrong order is wrong. " + MARK(CODE) + " 1 line." } },

    { id: "q12", title: "Six codons", part: 2, lessons: ["biology-genetic-code"], outcomes: ["bio10-s3"], say: "The amino acid leucine has six different codons, including CUU, CUC and CUG.",
      task: { type: "choice", prompt: "Which feature of the genetic code do leucine's six codons show?", options: [
        { text: "It is universal", reply: "Universal means almost all living things use the same code. Several codons for one amino acid means the code is degenerate. " + CODE },
        { text: "It is specific", reply: "Specific means each codon codes for only one amino acid. Several codons for one amino acid means the code is degenerate. " + CODE },
        { text: "It is degenerate", right: true, reply: "Yes. Degenerate: most amino acids have more than one codon." },
      ] } },

    { id: "q13", title: "RNA pairs with DNA", part: 2, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "A strand of RNA is made by pairing with a strand of DNA, base by base.",
      task: { type: "type", prompt: "Write the RNA strand that pairs with the DNA strand GTACCA, in one line.",
        note: "Model: CAUGGU (G pairs with C, T with A, A with U, C with G). If there's a T in it, it's wrong: RNA has U in place of T, so A pairs with U. If they copy the DNA letters, it's wrong. One wrong letter makes it wrong; name that letter. " + MARK(DNA) + " 1 line." } },

    { id: "q14", title: "A changed enzyme", part: 2, lessons: ["biology-genetic-code"], outcomes: ["bio10-s2"], say: "One base in the gene for an enzyme changes. The enzyme now has a different amino acid at one place in its chain.",
      task: { type: "type", prompt: "Explain why the enzyme may stop working, in two lines.",
        note: "Model: the amino-acid sequence sets how the chain folds, so a changed amino acid can change the enzyme's shape; its active site may then no longer fit its substrate, so it stops working. Right needs the shape and the fit (active site or substrate). If they say only 'the gene is faulty' or 'it's a mutation', that's partly: the link through shape is missing. " + MARK(CODE) + " 2 lines." } },

    { id: "q15", title: "A jellyfish gene in a mouse", part: 2, lessons: ["biology-genetic-code"], outcomes: ["bio10-s3"], say: "Scientists put a jellyfish gene for a glowing green protein into mice. The mice make the same glowing protein as the jellyfish.",
      task: { type: "choice", prompt: "Which feature of the genetic code lets the mice make the jellyfish protein?", options: [
        { text: "It is universal: mice read the jellyfish codons as the same amino acids", right: true, reply: "Yes. Almost all living things use the same code, so the same gene gives the same protein." },
        { text: "It is degenerate: most amino acids have more than one codon", reply: "Degenerate is true of the code, but it doesn't explain this. The code is universal, so mice read the codons as the same amino acids. " + CODE },
        { text: "It has stop codons that end the chain", reply: "Stop codons end every chain, but they don't explain this. The code is universal, so mice read the codons as the same amino acids. " + CODE },
      ] } },

    { id: "q16", title: "Outside the double helix", part: 2, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "A model of DNA shows two strands of nucleotides twisted round each other into a double helix.",
      task: { type: "choice", prompt: "In a DNA double helix, which part is on the outside?", options: [
        { text: "The paired bases", reply: "The bases point inwards and pair in the middle. The sugar-phosphate backbones are on the outside. " + DNA },
        { text: "The sugar-phosphate backbones", right: true, reply: "Yes. The backbones are on the outside, and the bases point inwards to pair." },
        { text: "The hydrogen bonds", reply: "The hydrogen bonds hold the paired bases together, in the middle. The sugar-phosphate backbones are on the outside. " + DNA },
      ] } },

    // ── Exam: 2015 HL Q10(b)(i)-(ii), 18 marks; (iii) is transcription, bio17, left out ──
    { id: "exam", title: "A real exam question", part: 2, lessons: ["biology-dna-rna", "biology-genetic-code"], outcomes: ["bio10-s1", "bio10-s3"], say: "From the 2015 Higher Level paper, Question 10(b): \"Write notes on each of the following topics in relation to nucleic acids. In each case your notes should contain three points. Do not give diagrams in your answers.\"\n\nAnswer as you would in the exam: no notes, no hints from me until it's marked.",
      task: { type: "questions", title: "2015 Higher Level, Q10(b): 18 marks", questions: [
        "(i) Complementary base pairs. Write notes with three points, in relation to nucleic acids. (9 marks)",
        "(ii) Codons. Write notes with three points, in relation to nucleic acids. (9 marks)",
      ],
        note: "Exam marking: 2015 HL Q10(b)(i) and (ii), three points at 3 marks each per part, out of 18. The scheme, a slash between points, brackets for optional words: (i) '(Two bases joined by) hydrogen bonds / purine with pyrimidine / Cytosine with Guanine / Adenine with Thymine in DNA / Adenine with Uracil in RNA or Thymine replaced by Uracil in RNA'. (ii) 'Sequence(s) of three bases / on DNA / on mRNA or on tRNA / (each codon) codes for one amino acid / that codes for a start (or stop)'. Award 'on DNA' and 'on tRNA' in (ii), because the scheme does. At most three points (9 marks) per part. Nothing for: A with G or C with T; covalent bonds holding the pairs; a codon coding for a whole protein; a diagram. Mark like an examiner, give the total out of 18, say what lost each mark." } },
  ];

  window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {
    "biology-bio10-test": { subject: "biology", title: "DNA, RNA and the genetic code: chapter test", parts: { 1: "First half", 2: "Second half, and a real exam question" }, steps },
  });
})();
