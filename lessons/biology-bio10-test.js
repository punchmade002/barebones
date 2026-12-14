// The bio10 chapter test (LESSONS.md §19): nothing taught, every subsection tested, after the chapter's two lessons,
// biology-dna-rna ("DNA and RNA", bio10-s1) and biology-genetic-code ("Genes and the genetic code", bio10-s2 and s3).
// Played in Bear's chat by bear-chat.js. Questions only, in mixed order, each on a case the lessons don't use. Choice
// replies are fixed; typed answers are marked on Haiku from the note; the exam (2015 HL Q10(b)(i)-(ii), 18 marks,
// used in neither lesson) is the only Sonnet marking. Minutes by §6's rates: 11 choices 5.5, 6 typed 6, intro and
// half 1, exam 9: about 21.5, all testing (0 teaching, by design). Guesses until timed.
(function () {
  "use strict";

  const DNA = "This is in DNA and RNA.";
  const CODE = "This is in Genes and the genetic code.";
  const MARK = (lesson) => `Mark it: start with the verdict tag, then give the correct answer in one line and say '${lesson}' Don't re-teach or ask anything else.`;

  const steps = [
    { id: "intro", title: "DNA, RNA and the genetic code: chapter test", part: 1, say: "This test covers two lessons, DNA and RNA, and Genes and the genetic code: 17 questions, then a real exam question in two parts, 18 marks. It takes about 20 minutes.\n\nEvery answer is marked, and nothing new is taught. After each one you'll see the correct answer and the lesson that teaches it.", task: { type: "next", label: "Start" } },

    { id: "q1", title: "An RNA nucleotide", part: 1, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "A student draws one RNA nucleotide and labels its three parts.",
      task: { type: "choice", prompt: "A student labels one RNA nucleotide as a phosphate, deoxyribose and a base. Which label is wrong?", options: [
        { text: "Deoxyribose: it should be ribose", right: true, reply: "Yes. Deoxyribose is DNA's sugar, and RNA's sugar is ribose. " + DNA },
        { text: "The phosphate: RNA nucleotides have none", reply: "Every nucleotide has a phosphate. The wrong label is deoxyribose: RNA's sugar is ribose. " + DNA },
        { text: "None: RNA and DNA nucleotides are the same", reply: "They have the same three kinds of part, but the sugars differ. The wrong label is deoxyribose: RNA's sugar is ribose. " + DNA },
      ] } },

    { id: "q2", title: "An anticodon", part: 1, lessons: ["biology-genetic-code"], outcomes: ["bio10-s3"], say: "A transfer RNA (tRNA) pairs with the mRNA codon UCG.",
      task: { type: "type", prompt: "Write the anticodon that pairs with the codon UCG, in one line.",
        note: "Model: AGC (U pairs with A, C with G, G with C). If they write a T anywhere, the answer is wrong: tRNA is RNA and has no T. If they copy the codon (UCG) or reverse it, it's wrong. " + MARK(CODE) + " 1 line." } },

    { id: "q3", title: "Separating the strands", part: 1, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "Before a cell divides, the two strands of its DNA are separated, so each strand can be copied.",
      task: { type: "choice", prompt: "Which bonds break when the two DNA strands separate?", options: [
        { text: "The covalent bonds in the sugar-phosphate backbone", reply: "The backbone stays whole. The hydrogen bonds between the paired bases break. " + DNA },
        { text: "The hydrogen bonds between the paired bases", right: true, reply: "Yes. The hydrogen bonds between the paired bases break. " + DNA },
        { text: "The bonds joining each base to its sugar", reply: "The bases stay on their sugars. The hydrogen bonds between the paired bases break. " + DNA },
      ] } },

    { id: "q4", title: "White petals", part: 1, lessons: ["biology-genetic-code"], outcomes: ["bio10-s2"], say: "In one kind of flower, a purple pigment colours the petals. The pigment is not a protein.",
      task: { type: "choice", prompt: "The purple petal pigment is not a protein. Plants with two non-working copies of the petal-colour gene have white petals. Which of these explains why their petals are white?", options: [
        { text: "The gene codes for the purple pigment, and the pigment is faulty", reply: "The pigment isn't a protein, so no gene codes for it. The gene codes for an enzyme that makes the pigment, and that enzyme doesn't work. " + CODE },
        { text: "The pigment is made from the gene's bases, and the bases are wrong", reply: "Pigments aren't made from DNA bases. The gene codes for an enzyme that makes the pigment, and that enzyme doesn't work. " + CODE },
        { text: "The gene codes for an enzyme that makes the pigment, and that enzyme doesn't work", right: true, reply: "Yes. The gene codes for the enzyme, and the enzyme makes the pigment. " + CODE },
      ] } },

    { id: "q5", title: "Cytosine's partner", part: 1, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "One strand of a DNA molecule has a cytosine at one place.",
      task: { type: "choice", prompt: "Which base pairs with cytosine in DNA, and is that base a purine or a pyrimidine?", options: [
        { text: "Guanine, a purine", right: true, reply: "Yes. C pairs with G, a purine. " + DNA },
        { text: "Guanine, a pyrimidine", reply: "Guanine is the partner, but it's a purine. C pairs with G, a purine. " + DNA },
        { text: "Thymine, a pyrimidine", reply: "Thymine pairs with adenine. C pairs with G, a purine. " + DNA },
      ] } },

    { id: "q6", title: "A sample with ribose", part: 1, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "A sample of nucleic acid is tested for its sugar and its bases.",
      task: { type: "choice", prompt: "A nucleic acid sample contains the sugar ribose. Which of these bases does the sample contain?", options: [
        { text: "Thymine", reply: "Thymine is only in DNA. Ribose means RNA, and RNA has uracil in place of thymine. " + DNA },
        { text: "Uracil", right: true, reply: "Yes. Ribose means RNA, and RNA has uracil in place of thymine. " + DNA },
        { text: "Both thymine and uracil", reply: "No nucleic acid has both. Ribose means RNA, and RNA has uracil in place of thymine. " + DNA },
      ] } },

    { id: "q7", title: "A smaller code", part: 1, lessons: ["biology-genetic-code"], outcomes: ["bio10-s3"], say: "Suppose living things used fewer kinds of amino acid than they do.",
      task: { type: "choice", prompt: "There are 4 bases. If living things used only 12 kinds of amino acid, plus one stop signal, what is the smallest number of bases per codon that gives enough combinations?", options: [
        { text: "One", reply: "One base gives only 4 combinations, too few for 13. Two give 16 (4 × 4), enough for 12 amino acids and a stop. " + CODE },
        { text: "Two", right: true, reply: "Yes. Two bases give 4 × 4 = 16 combinations, enough for 12 amino acids and a stop. " + CODE },
        { text: "Three", reply: "Three would give 64, but it isn't the smallest. Two give 16 (4 × 4), enough for 12 amino acids and a stop. " + CODE },
      ] } },

    { id: "q8", title: "Counting amino acids", part: 1, lessons: ["biology-genetic-code"], outcomes: ["bio10-s3"], say: "A short mRNA is read at a ribosome from its start codon.",
      task: { type: "choice", prompt: "How many amino acids does the mRNA AUG UUC GGA UAG CCA code for?", options: [
        { text: "3", right: true, reply: "Yes. AUG, UUC and GGA code for three. UAG is a stop codon, so the chain ends. " + CODE },
        { text: "4", reply: "UAG is a stop codon and codes for no amino acid. AUG, UUC and GGA give 3. " + CODE },
        { text: "5", reply: "Reading ends at the stop codon UAG, which codes for no amino acid. AUG, UUC and GGA give 3. " + CODE },
      ] } },

    { id: "q9", title: "RNA but no DNA", part: 1, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "DNA and RNA are found in different parts of a cell.",
      task: { type: "type", prompt: "Name one part of a human liver cell that contains RNA but no DNA, in one or two words.",
        note: "Model: the ribosomes (or the cytoplasm, or the cytosol). Rough ER is right: ribosomes sit on it. If they say the nucleus, the nucleolus or the mitochondria, it's wrong: all contain DNA. If they say chloroplasts, it's wrong: a liver cell has none, and chloroplasts contain DNA. If they name a molecule (mRNA, tRNA), it's wrong: that isn't a part of the cell. " + MARK(DNA) + " 1 line." } },

    { id: "half", title: "Halfway", part: 1, milestone: "half", say: "That's the first half: nine questions done. The second half has eight more and then the real exam question.", task: { type: "next", label: "Start the second half" } },

    { id: "q10", title: "The lactase gene", part: 2, lessons: ["biology-genetic-code"], outcomes: ["bio10-s2"], say: "Lactase is an enzyme that digests lactose, the sugar in milk.",
      task: { type: "choice", prompt: "Which of these is the lactase gene?", options: [
        { text: "The lactase enzyme made in the small intestine", reply: "That's the protein. The gene is the section of DNA that codes for lactase. " + CODE },
        { text: "Being able to digest milk", reply: "That's the trait. The gene is the section of DNA that codes for lactase. " + CODE },
        { text: "A section of DNA that codes for lactase", right: true, reply: "Yes. The gene is the DNA; lactase is the protein, and digesting milk is the trait. " + CODE },
      ] } },

    { id: "q11", title: "Base percentages", part: 2, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "A sample of double-stranded DNA is analysed.",
      task: { type: "choice", prompt: "A double-stranded DNA sample is 18% thymine. What percentage of its bases are guanine?", options: [
        { text: "18%", reply: "18% is adenine, T's partner. 100 − 36 = 64, and half of that is 32% guanine. " + DNA },
        { text: "32%", right: true, reply: "Yes. A = T = 18%, so 36% in all; the other 64% splits equally, so 32% guanine. " + DNA },
        { text: "64%", reply: "64% is cytosine and guanine together. Half of it is 32% guanine. " + DNA },
      ] } },

    { id: "q12", title: "Same genes, different leaves", part: 2, lessons: ["biology-genetic-code"], outcomes: ["bio10-s2"], say: "Plants grown from cuttings of one parent plant have the same genes as each other.",
      task: { type: "type", prompt: "Two plants grown from cuttings of the same parent have the same genes, but the one in richer soil grows leaves twice as large. Explain why their leaf sizes differ, in one line.",
        note: "Model: a trait such as leaf size comes from genes and the environment together; the genes are the same, so the difference comes from the environment (the soil). If they say the plants' genes differ, or that one has a mutation, it's wrong: cuttings have the same genes. " + MARK(CODE) + " 1 line." } },

    { id: "q13", title: "Decoding a gene", part: 2, lessons: ["biology-genetic-code"], outcomes: ["bio10-s3"], say: "A cell makes mRNA by pairing with one strand of a gene's DNA. The mRNA is then read at a ribosome.",
      task: { type: "type", prompt: "An mRNA is made by pairing with the DNA strand TAC AAG CTT ATC. Name, in order, the amino acids the mRNA codes for, in one line. Codon table: AUG methionine, UAC tyrosine, AAG lysine, UUC phenylalanine, CUU leucine, GAA glutamic acid; UAA, UAG and UGA stop.",
        note: "Model: methionine, phenylalanine, glutamic acid (mRNA AUG UUC GAA UAG). These three in this order are right; writing 'stop' at the end is fine but not needed. If they name an amino acid for UAG, it's wrong: a stop codon codes for none. If they give tyrosine, lysine or leucine, it's wrong: they read the DNA triplets as codons or copied the strand; pair each base first, with U for A. Wrong order is wrong. " + MARK(CODE) + " 1 line." } },

    { id: "q14", title: "RNA pairs with DNA", part: 2, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "A strand of RNA is made by pairing with a strand of DNA, base by base.",
      task: { type: "type", prompt: "Write the RNA strand that pairs with the DNA strand GTACCA, in one line.",
        note: "Model: CAUGGU (G pairs with C, T with A, A with U, C with G). If there's a T in it, it's wrong: RNA has U in place of T, so A pairs with U. If they copy the DNA letters, it's wrong. One wrong letter makes it wrong; name that letter. " + MARK(DNA) + " 1 line." } },

    { id: "q15", title: "A changed enzyme", part: 2, lessons: ["biology-genetic-code"], outcomes: ["bio10-s2"], say: "A change in one base of a gene can change the protein the gene codes for.",
      task: { type: "type", prompt: "A change in one base gives an enzyme a different amino acid at one place in its chain. Explain how the different amino acid can stop the enzyme working, in two lines.",
        note: "Model: the amino-acid sequence sets how the chain folds, so a changed amino acid can change the enzyme's shape; its active site may then no longer fit its substrate, so it stops working. Right needs the shape and the fit (active site or substrate). 'The active site changes shape' counts as the shape point. If they say only 'the gene is faulty' or 'it's a mutation', that's not yet: no link through shape is given. " + MARK(CODE) + " 2 lines." } },

    { id: "q16", title: "Bringing amino acids", part: 2, lessons: ["biology-dna-rna"], outcomes: ["bio10-s1"], say: "A cell makes three types of RNA: mRNA, tRNA and rRNA.",
      task: { type: "choice", prompt: "Which type of RNA brings amino acids to a ribosome?", options: [
        { text: "mRNA", reply: "mRNA carries a copy of a gene to the ribosome. tRNA brings the amino acids. " + DNA },
        { text: "tRNA", right: true, reply: "Yes. Transfer RNA (tRNA) brings amino acids to the ribosome. " + DNA },
        { text: "rRNA", reply: "rRNA is part of the ribosome itself. tRNA brings the amino acids. " + DNA },
      ] } },

    { id: "q17", title: "A jellyfish gene in a mouse", part: 2, lessons: ["biology-genetic-code"], outcomes: ["bio10-s3"], say: "Scientists put a jellyfish gene for a glowing green protein into mice.",
      task: { type: "choice", prompt: "Mice given a jellyfish gene make the same glowing protein as the jellyfish. Which feature of the genetic code explains why?", options: [
        { text: "It is universal", right: true, reply: "Yes. Universal: almost all living things use the same code, so mice read the codons as the same amino acids. " + CODE },
        { text: "It is degenerate", reply: "Degenerate means most amino acids have more than one codon. The code is universal, so mice read the codons as the same amino acids. " + CODE },
        { text: "It is specific", reply: "Specific means each codon codes for only one amino acid. The code is universal, so mice read the codons as the same amino acids. " + CODE },
      ] } },

    // ── Exam: 2015 HL Q10(b)(i)-(ii), 18 marks; (iii) is transcription, bio17, left out ──
    { id: "exam", title: "A real exam question", part: 2, lessons: ["biology-dna-rna", "biology-genetic-code"], outcomes: ["bio10-s1", "bio10-s3"], say: "From the 2015 Higher Level paper, Question 10(b): \"Write notes on each of the following topics in relation to nucleic acids. In each case your notes should contain three points. Do not give diagrams in your answers.\"\n\nAnswer as you would in the exam: no notes, no hints from me until it's marked.",
      task: { type: "questions", title: "2015 Higher Level, Q10(b)(i)-(ii): 18 marks", questions: [
        "(i) Complementary base pairs. Write notes with three points, in relation to nucleic acids. (9 marks)",
        "(ii) Codons. Write notes with three points, in relation to nucleic acids. (9 marks)",
      ],
        note: "Exam marking: 2015 HL Q10(b)(i) and (ii), three points at 3 marks each per part, out of 18. The scheme, a slash between points, brackets for optional words: (i) '(Two bases joined by) hydrogen bonds / purine with pyrimidine / Cytosine with Guanine / Adenine with Thymine in DNA / Adenine with Uracil in RNA or Thymine replaced by Uracil in RNA'. (ii) 'Sequence(s) of three bases / on DNA / on mRNA or on tRNA / (each codon) codes for one amino acid / that codes for a start (or stop)'. Award 'on DNA' and 'on tRNA' in (ii), because the 2015 scheme does, then add: the safe answer is 'on mRNA' (on DNA it's a triplet). Words joined by 'or' are one point, credited once; 'on DNA' and 'on mRNA' are separate points. At most three points (9 marks) per part. Nothing for: A with G or C with T; covalent bonds holding the pairs; a codon coding for a whole protein; a diagram. Give the total out of 18 and what lost each mark." } },
  ];

  window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {
    "biology-bio10-test": { subject: "biology", title: "DNA, RNA and the genetic code: chapter test", parts: { 1: "First half", 2: "Second half, and a real exam question" }, steps },
  });
})();
