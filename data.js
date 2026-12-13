// Course Data — structural skeleton.
// All chapter content (notes, keyTerms, questions) lives in the per-subject content files.
// Past-paper exam questions live in exam-questions-db.js.
const COURSE_DATA = {
  meta: {
    course: "Leaving Certificate Business — Higher Level",
    textbook: "Back In Business",
    subtitle: "Chapter notes and exam practice"
  },
  chapters: [
    {
      id: "ch0", number: 0, subject: "business", title: "Investigating Business and the Investigative Study", strand: 0,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch0-s1", code: "0.1", syllabusRef: "U1.1, U2.1–U2.6, U6.1", title: "Developing research questions, managing information and acknowledging sources", notes: [], keyTerms: [], questions: [] },
      { id: "ch0-s2", code: "0.2", syllabusRef: "U3.1–U3.3", title: "Project planning", notes: [], keyTerms: [], questions: [] },
      { id: "ch0-s3", code: "0.3", syllabusRef: "U4.1–U4.5, U5.1–U5.4", title: "Analysing, evaluating and presenting findings", notes: [], keyTerms: [], questions: [] },
      { id: "ch0-s4", code: "0.4", syllabusRef: "AAC", title: "The Business Alive Investigative Study", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch1", number: 1, subject: "business", title: "Key Stakeholders in Business", strand: 1,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch1-s1", code: "1.1", syllabusRef: "1.1.1", title: "Stakeholders, their importance and interdependence", notes: [], keyTerms: [], questions: [] },
      { id: "ch1-s2", code: "1.2", syllabusRef: "1.1.2, 1.1.3", title: "Stakeholder interaction, conflict and its resolution", notes: [], keyTerms: [], questions: [] },
      { id: "ch1-s3", code: "1.3", syllabusRef: "1.1.4", title: "Stakeholder mapping and prioritising stakeholder interests", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch2", number: 2, subject: "business", title: "Forms of Business, Business Regulation and Governance", strand: 1,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch2-s1", code: "2.1", syllabusRef: "1.2.1", title: "Public, private, semi-state and not-for-profit enterprises", notes: [], keyTerms: [], questions: [] },
      { id: "ch2-s2", code: "2.2", syllabusRef: "1.2.2", title: "Forms of ownership and how ownership changes", notes: [], keyTerms: [], questions: [] },
      { id: "ch2-s3", code: "2.3", syllabusRef: "1.2.3–1.2.5", title: "Regulation, governance and ESG", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch3", number: 3, subject: "business", title: "Business and the Economy", strand: 1,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch3-s1", code: "3.1", syllabusRef: "1.3.1", title: "Economic indicators and their impact on business", notes: [], keyTerms: [], questions: [] },
      { id: "ch3-s2", code: "3.2", syllabusRef: "1.3.2", title: "The value of the business economy in Ireland", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch4", number: 4, subject: "business", title: "The Influence of National and EU Policy", strand: 1,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch4-s1", code: "4.1", syllabusRef: "1.4.1–1.4.3", title: "Irish government policy, legislation and how business influences policy", notes: [], keyTerms: [], questions: [] },
      { id: "ch4-s2", code: "4.2", syllabusRef: "1.4.4, 1.4.5", title: "EU decision-makers and types of EU law", notes: [], keyTerms: [], questions: [] },
      { id: "ch4-s3", code: "4.3", syllabusRef: "1.4.6", title: "Evaluating one EU regulation and one EU directive", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch5", number: 5, subject: "business", title: "Irish Business Globally and Internationally", strand: 1,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch5-s1", code: "5.1", syllabusRef: "1.5.1–1.5.3", title: "Trading blocs and Ireland's membership of the EU", notes: [], keyTerms: [], questions: [] },
      { id: "ch5-s2", code: "5.2", syllabusRef: "1.5.4–1.5.6", title: "Trading internationally, and the balance of payments", notes: [], keyTerms: [], questions: [] },
      { id: "ch5-s3", code: "5.3", syllabusRef: "1.5.7–1.5.9", title: "Globalisation, interdependence and technology", notes: [], keyTerms: [], questions: [] },
      { id: "ch5-s4", code: "5.4", syllabusRef: "1.5.10, 1.5.11, 1.6.1", title: "Foreign direct investment", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch6", number: 6, subject: "business", title: "Enterprise in Action", strand: 2,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch6-s1", code: "6.1", syllabusRef: "2.1.1, 2.1.2, 2.8.1", title: "Enterprise, innovation, intrapreneurship, entrepreneurship and the competencies of innovators", notes: [], keyTerms: [], questions: [] },
      { id: "ch6-s2", code: "6.2", syllabusRef: "2.1.3", title: "The role of government in supporting enterprise", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch7", number: 7, subject: "business", title: "Idea Development", strand: 2,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch7-s1", code: "7.1", syllabusRef: "2.2.1", title: "How business ideas are developed", notes: [], keyTerms: [], questions: [] },
      { id: "ch7-s2", code: "7.2", syllabusRef: "2.2.2", title: "Design thinking", notes: [], keyTerms: [], questions: [] },
      { id: "ch7-s3", code: "7.3", syllabusRef: "2.2.2, 2.2.3", title: "The feasibility study", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch8", number: 8, subject: "business", title: "Business Planning", strand: 2,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch8-s1", code: "8.1", syllabusRef: "2.3.1, 2.3.2", title: "The business plan, and ethics and sustainability in planning", notes: [], keyTerms: [], questions: [] },
      { id: "ch8-s2", code: "8.2", syllabusRef: "2.3.3, 2.3.4", title: "Business models and the business model canvas", notes: [], keyTerms: [], questions: [] },
      { id: "ch8-s3", code: "8.3", syllabusRef: "2.3.5", title: "Common business models", notes: [], keyTerms: [], questions: [] },
      { id: "ch8-s4", code: "8.4", syllabusRef: "2.3.6, 2.3.7", title: "The digital economy and technology-driven business models", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch9", number: 9, subject: "business", title: "The Target Market", strand: 2,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch9-s1", code: "9.1", syllabusRef: "2.4.1", title: "Market research and identifying the target market", notes: [], keyTerms: [], questions: [] },
      { id: "ch9-s2", code: "9.2", syllabusRef: "2.4.2", title: "The marketing mix and the target market", notes: [], keyTerms: [], questions: [] },
      { id: "ch9-s3", code: "9.3", syllabusRef: "2.4.3, 2.4.4", title: "Developing, evaluating and improving a marketing mix; the USP", notes: [], keyTerms: [], questions: [] },
      { id: "ch9-s4", code: "9.4", syllabusRef: "2.4.5, 2.4.6", title: "Digital technology, ethics and sustainability in marketing", notes: [], keyTerms: [], questions: [] },
      { id: "ch9-s5", code: "9.5", syllabusRef: "2.4.7, 2.4.8", title: "Analytical tools: the power-interest grid for customers and STEEPLE", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch10", number: 10, subject: "business", title: "Operations and Finance", strand: 2,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch10-s1", code: "10.1", syllabusRef: "2.5.1", title: "The operational model: key partners, activities and resources", notes: [], keyTerms: [], questions: [] },
      { id: "ch10-s2", code: "10.2", syllabusRef: "2.5.2", title: "Costs and revenue streams", notes: [], keyTerms: [], questions: [] },
      { id: "ch10-s3", code: "10.3", syllabusRef: "2.5.2", title: "Sources of finance across the lifecycle", notes: [], keyTerms: [], questions: [] },
      { id: "ch10-s4", code: "10.4", syllabusRef: "2.5.3", title: "Cash-flow analysis", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch11", number: 11, subject: "business", title: "Growth, Development and Expansion", strand: 2,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch11-s1", code: "11.1", syllabusRef: "2.6.1, 2.6.2", title: "Competition, competitive advantage and Porter's five forces", notes: [], keyTerms: [], questions: [] },
      { id: "ch11-s2", code: "11.2", syllabusRef: "2.6.3, 2.6.4", title: "Strategies to adapt or expand, and the role of technology", notes: [], keyTerms: [], questions: [] },
      { id: "ch11-s3", code: "11.3", syllabusRef: "2.6.5", title: "Cost-benefit analysis of expansion", notes: [], keyTerms: [], questions: [] },
      { id: "ch11-s4", code: "11.4", syllabusRef: "2.6.6", title: "Adapting to external drivers through the marketing mix and business model", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch12", number: 12, subject: "business", title: "Managing Risk", strand: 2,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch12-s1", code: "12.1", syllabusRef: "2.7.1, 2.7.2", title: "The risks of enterprise and why risk management matters", notes: [], keyTerms: [], questions: [] },
      { id: "ch12-s2", code: "12.2", syllabusRef: "2.7.3", title: "Risk management strategies and insurance", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch13", number: 13, subject: "business", title: "Leading and Managing an Organisation", strand: 3,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch13-s1", code: "13.1", syllabusRef: "3.1.1–3.1.3, 3.5.1", title: "Leadership, management, organisational culture and leadership styles", notes: [], keyTerms: [], questions: [] },
      { id: "ch13-s2", code: "13.2", syllabusRef: "3.1.4–3.1.6", title: "Conflict in the workplace and its resolution", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch14", number: 14, subject: "business", title: "Leading and Managing People", strand: 3,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch14-s1", code: "14.1", syllabusRef: "3.2.1–3.2.3", title: "Workforce planning, recruitment and selection", notes: [], keyTerms: [], questions: [] },
      { id: "ch14-s2", code: "14.2", syllabusRef: "3.2.4–3.2.6", title: "Motivation and appraisal", notes: [], keyTerms: [], questions: [] },
      { id: "ch14-s3", code: "14.3", syllabusRef: "3.2.7, 3.2.8", title: "Human capital management, induction, training and development", notes: [], keyTerms: [], questions: [] },
      { id: "ch14-s4", code: "14.4", syllabusRef: "3.2.9, 3.2.10", title: "Teamwork and sustainable workplaces", notes: [], keyTerms: [], questions: [] },
      { id: "ch14-s5", code: "14.5", syllabusRef: "3.2.11–3.2.13", title: "Digital technology in the workplace: remote and blended working", notes: [], keyTerms: [], questions: [] },
      { id: "ch14-s6", code: "14.6", syllabusRef: "3.2.14, 3.2.15", title: "Corporate wellness and the leader's role", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch15", number: 15, subject: "business", title: "The Importance of Communication", strand: 3,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch15-s1", code: "15.1", syllabusRef: "3.3.1, 3.3.4", title: "Why communication matters and how to improve it", notes: [], keyTerms: [], questions: [] },
      { id: "ch15-s2", code: "15.2", syllabusRef: "3.3.2, 3.3.3", title: "Modes of communication and the impact of technology", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch16", number: 16, subject: "business", title: "The Rationale for Planning", strand: 3,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch16-s1", code: "16.1", syllabusRef: "3.4.1–3.4.4", title: "Change, resistance to change and fostering innovation", notes: [], keyTerms: [], questions: [] },
      { id: "ch16-s2", code: "16.2", syllabusRef: "3.4.5–3.4.7", title: "Strategic planning and force-field analysis", notes: [], keyTerms: [], questions: [] },
      { id: "ch16-s3", code: "16.3", syllabusRef: "3.4.8, 3.4.9", title: "Contingency planning and crisis management", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch17", number: 17, subject: "business", title: "Making Informed Decisions as a Consumer", strand: 4,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch17-s1", code: "17.1", syllabusRef: "4.1.1", title: "Consumer rights, responsibilities and legislation", notes: [], keyTerms: [], questions: [] },
      { id: "ch17-s2", code: "17.2", syllabusRef: "4.1.2, 4.1.3", title: "Ethical and sustainable consumption, the shadow economy and digital technology", notes: [], keyTerms: [], questions: [] },
      { id: "ch17-s3", code: "17.3", syllabusRef: "4.1.4, 4.1.5", title: "Protecting personal data; making informed consumer decisions", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch18", number: 18, subject: "business", title: "Making Informed Financial Decisions", strand: 4,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch18-s1", code: "18.1", syllabusRef: "4.2.1", title: "Saving, investing and borrowing", notes: [], keyTerms: [], questions: [] },
      { id: "ch18-s2", code: "18.2", syllabusRef: "4.2.2, 4.2.3, 4.2.5", title: "Risk tolerance, reliable information, switching providers and credit ratings", notes: [], keyTerms: [], questions: [] },
      { id: "ch18-s3", code: "18.3", syllabusRef: "4.2.4, 4.2.8", title: "Fintech, Central Bank Digital Currency and crypto-assets", notes: [], keyTerms: [], questions: [] },
      { id: "ch18-s4", code: "18.4", syllabusRef: "4.2.6, 4.2.7, 4.2.9", title: "Regulation of financial services and financial fraud", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "ch19", number: 19, subject: "business", title: "Being an Informed Employee", strand: 4,
      examQuestions: [],
      learningOutcomes: [
      { id: "ch19-s1", code: "19.1", syllabusRef: "4.3.1, 4.3.2", title: "Employee rights and responsibilities: legislative and non-legislative protection", notes: [], keyTerms: [], questions: [] },
      { id: "ch19-s2", code: "19.2", syllabusRef: "4.3.3, 4.3.4", title: "Trade unions and the gig economy", notes: [], keyTerms: [], questions: [] },
      { id: "ch19-s3", code: "19.3", syllabusRef: "4.3.5, 4.3.6", title: "The annual Budget and workers; informed decisions as an employee", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "pe1", number: 1, subject: "pe", title: "Physical Demands of Performance",
      examQuestions: [],
      learningOutcomes: [
      { id: "pe1-1", code: "1.1", title: "Health, fitness, components and fitness testing", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "pe2", number: 2, subject: "pe", title: "Training Methods and Fitness Plans",
      examQuestions: [],
      learningOutcomes: [
      { id: "pe2-1", code: "2.1", title: "Principles, methods, recovery and periodisation", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "pe3", number: 3, subject: "pe", title: "Psychological Demands of Performance",
      examQuestions: [],
      learningOutcomes: [
      { id: "pe3-1", code: "3.1", title: "Confidence, anxiety, arousal, motivation and mental strategies", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "pe4", number: 4, subject: "pe", title: "Diet and Nutrition",
      examQuestions: [],
      learningOutcomes: [
      { id: "pe4-1", code: "4.1", title: "Macronutrients, micronutrients, energy systems and supplements", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "pe5", number: 5, subject: "pe", title: "Skill, Ability and Skilled Performance",
      examQuestions: [],
      learningOutcomes: [
      { id: "pe5-1", code: "5.1", title: "Classification, learning, guidance, feedback and practice", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "pe6", number: 6, subject: "pe", title: "Biomechanics",
      examQuestions: [],
      learningOutcomes: [
      { id: "pe6-1", code: "6.1", title: "Planes, axes, levers, motion and economy of movement", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "pe7", number: 7, subject: "pe", title: "Structures and Strategies",
      examQuestions: [],
      learningOutcomes: [
      { id: "pe7-1", code: "7.1", title: "Compositional elements, team structures and strategies", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "pe8", number: 8, subject: "pe", title: "Safe Practice in Sport and PA",
      examQuestions: [],
      learningOutcomes: [
      { id: "pe8-1", code: "8.1", title: "Safety, injuries, first aid, overtraining and load management", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "pe9", number: 9, subject: "pe", title: "Rules, Rituals, Coach and Officials",
      examQuestions: [],
      learningOutcomes: [
      { id: "pe9-1", code: "9.1", title: "Roles of the coach and the official, communication and reflection", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "pe-casestudy", number: 13, subject: "pe", title: "Case Study", isCaseStudy: true,
      examQuestions: [],
      learningOutcomes: [
      { id: "pe-cs-1", code: "CS.1", title: "Case study practice", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "pe-acronyms", number: 10, subject: "pe", title: "Acronyms and Mnemonics",
      examQuestions: [],
      learningOutcomes: [
      { id: "pe-acronyms-1", code: "A.1", title: "Acronyms and mnemonics to learn", notes: [], keyTerms: [], questions: [] }
      ],
    },
    // PE syllabus chapters with their outline subsections (course-outlines/pe.md). These are shells:
    // pe-pipeline-content.js rebuilds each chapter and keeps these subsections after its review outcome.
    { id: "pe-learning-skill-technique", number: 1, subject: "pe", title: "Learning and Improving Skill and Technique", examQuestions: [], learningOutcomes: [
        { id: "pe-learning-skill-technique-s1", code: "PE1.1", syllabusRef: "1.1", title: "Defining a skilled performance", notes: [], keyTerms: [], questions: [] },
        { id: "pe-learning-skill-technique-s2", code: "PE1.2", syllabusRef: "1.2", title: "Analysing skill: the biomechanical perspective", notes: [], keyTerms: [], questions: [] },
        { id: "pe-learning-skill-technique-s3", code: "PE1.3", syllabusRef: "1.2", title: "Analysing skill: movement and quality perspectives", notes: [], keyTerms: [], questions: [] },
        { id: "pe-learning-skill-technique-s4", code: "PE1.4", syllabusRef: "1.3", title: "Skill acquisition", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-performance-demands", number: 2, subject: "pe", title: "Physical and Psychological Demands of Performance", examQuestions: [], learningOutcomes: [
        { id: "pe-performance-demands-s1", code: "PE2.1", syllabusRef: "2.1", title: "Physical fitness", notes: [], keyTerms: [], questions: [] },
        { id: "pe-performance-demands-s2", code: "PE2.2", syllabusRef: "2.2", title: "Health-related fitness", notes: [], keyTerms: [], questions: [] },
        { id: "pe-performance-demands-s3", code: "PE2.3", syllabusRef: "2.3", title: "Performance-related fitness", notes: [], keyTerms: [], questions: [] },
        { id: "pe-performance-demands-s4", code: "PE2.4", syllabusRef: "2.4", title: "Applying the fitness components", notes: [], keyTerms: [], questions: [] },
        { id: "pe-performance-demands-s5", code: "PE2.5", syllabusRef: "2.5", title: "Assessing fitness and the principles of training", notes: [], keyTerms: [], questions: [] },
        { id: "pe-performance-demands-s6", code: "PE2.6", syllabusRef: "2.6", title: "Designing a fitness plan", notes: [], keyTerms: [], questions: [] },
        { id: "pe-performance-demands-s7", code: "PE2.7", syllabusRef: "2.7", title: "Psychological preparation", notes: [], keyTerms: [], questions: [] },
        { id: "pe-performance-demands-s8", code: "PE2.8", syllabusRef: "2.8", title: "Diet, nutrition and hydration", notes: [], keyTerms: [], questions: [] },
        { id: "pe-performance-demands-s9", code: "PE2.9", syllabusRef: "2.8", title: "Energy systems", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-structures-strategies-roles-conventions", number: 3, subject: "pe", title: "Structures, Strategies, Roles and Conventions", examQuestions: [], learningOutcomes: [
        { id: "pe-structures-strategies-roles-conventions-s1", code: "PE3.1", syllabusRef: "3.1", title: "Structures, strategies and compositional elements", notes: [], keyTerms: [], questions: [] },
        { id: "pe-structures-strategies-roles-conventions-s2", code: "PE3.2", syllabusRef: "3.2", title: "Roles and relationships", notes: [], keyTerms: [], questions: [] },
        { id: "pe-structures-strategies-roles-conventions-s3", code: "PE3.3", syllabusRef: "3.3", title: "Safe practice", notes: [], keyTerms: [], questions: [] },
        { id: "pe-structures-strategies-roles-conventions-s4", code: "PE3.4", syllabusRef: "3.4", title: "Rules, rituals and conventions", notes: [], keyTerms: [], questions: [] },
        { id: "pe-structures-strategies-roles-conventions-s5", code: "PE3.5", syllabusRef: "3.5", title: "The role of coach/choreographer", notes: [], keyTerms: [], questions: [] },
        { id: "pe-structures-strategies-roles-conventions-s6", code: "PE3.6", syllabusRef: "3.6", title: "The role of official", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-planning-optimum-performance", number: 4, subject: "pe", title: "Planning for Optimum Performance", examQuestions: [], learningOutcomes: [
        { id: "pe-planning-optimum-performance-s1", code: "PE4.1", syllabusRef: "4.1", title: "Personal performance analysis", notes: [], keyTerms: [], questions: [] },
        { id: "pe-planning-optimum-performance-s2", code: "PE4.2", syllabusRef: "4.2", title: "Methods of analysis", notes: [], keyTerms: [], questions: [] },
        { id: "pe-planning-optimum-performance-s3", code: "PE4.3", syllabusRef: "4.3", title: "Aesthetic and artistic considerations", notes: [], keyTerms: [], questions: [] },
        { id: "pe-planning-optimum-performance-s4", code: "PE4.4", syllabusRef: "4.4", title: "Planning for optimum performance", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-promoting-physical-activity", number: 5, subject: "pe", title: "Promoting Physical Activity", examQuestions: [], learningOutcomes: [
        { id: "pe-promoting-physical-activity-s1", code: "PE5.1", syllabusRef: "5.1", title: "Benefits of physical activity participation", notes: [], keyTerms: [], questions: [] },
        { id: "pe-promoting-physical-activity-s2", code: "PE5.2", syllabusRef: "5.2", title: "Physical activity participation", notes: [], keyTerms: [], questions: [] },
        { id: "pe-promoting-physical-activity-s3", code: "PE5.3", syllabusRef: "5.3", title: "Physical activity promotion", notes: [], keyTerms: [], questions: [] },
        { id: "pe-promoting-physical-activity-s4", code: "PE5.4", syllabusRef: "5.4", title: "Pathways to excellence in physical activity", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-ethics-fair-play", number: 6, subject: "pe", title: "Ethics and Fair Play", examQuestions: [], learningOutcomes: [
        { id: "pe-ethics-fair-play-s1", code: "PE6.1", syllabusRef: "6.1", title: "Principles of ethical practice", notes: [], keyTerms: [], questions: [] },
        { id: "pe-ethics-fair-play-s2", code: "PE6.2", syllabusRef: "6.2", title: "Codes of ethics", notes: [], keyTerms: [], questions: [] },
        { id: "pe-ethics-fair-play-s3", code: "PE6.3", syllabusRef: "6.3", title: "Drugs and sport", notes: [], keyTerms: [], questions: [] },
        { id: "pe-ethics-fair-play-s4", code: "PE6.4", syllabusRef: "6.4", title: "Anti-doping rules", notes: [], keyTerms: [], questions: [] },
        { id: "pe-ethics-fair-play-s5", code: "PE6.5", syllabusRef: "6.5", title: "Best practice for the use of supplements", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-gender-physical-activity", number: 9, subject: "pe", title: "Gender and Physical Activity", examQuestions: [], learningOutcomes: [
        { id: "pe-gender-physical-activity-s1", code: "PE9.1", syllabusRef: "9.1", title: "Gender, sport and physical activity", notes: [], keyTerms: [], questions: [] },
        { id: "pe-gender-physical-activity-s2", code: "PE9.2", syllabusRef: "9.2", title: "Gender, media and body image", notes: [], keyTerms: [], questions: [] },
        { id: "pe-gender-physical-activity-s3", code: "PE9.3", syllabusRef: "9.3", title: "Gender socialisation and its impact on participation", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-business-enterprise-sport", number: 10, subject: "pe", title: "Business and Enterprise in Physical Activity and Sport", examQuestions: [], learningOutcomes: [
        { id: "pe-business-enterprise-sport-s1", code: "PE10.1", syllabusRef: "10.1", title: "Sponsorship and advertising", notes: [], keyTerms: [], questions: [] },
        { id: "pe-business-enterprise-sport-s2", code: "PE10.2", syllabusRef: "10.2", title: "The business dimension", notes: [], keyTerms: [], questions: [] },
        { id: "pe-business-enterprise-sport-s3", code: "PE10.3", syllabusRef: "10.3", title: "Mass participation in sport", notes: [], keyTerms: [], questions: [] },
        { id: "pe-business-enterprise-sport-s4", code: "PE10.4", syllabusRef: "10.4", title: "Tourism and sport", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-aquatics", number: 12, subject: "pe", title: "Aquatics", examQuestions: [], learningOutcomes: [
        { id: "pe-aquatics-s1", code: "PE12.1", syllabusRef: "S6", title: "The aquatics area", notes: [], keyTerms: [], questions: [] },
        { id: "pe-aquatics-s2", code: "PE12.2", syllabusRef: "S6", title: "Lifesaving", notes: [], keyTerms: [], questions: [] },
        { id: "pe-aquatics-s3", code: "PE12.3", syllabusRef: "S6", title: "Survival swimming", notes: [], keyTerms: [], questions: [] },
        { id: "pe-aquatics-s4", code: "PE12.4", syllabusRef: "S6", title: "Two swimming strokes", notes: [], keyTerms: [], questions: [] },
        { id: "pe-aquatics-s5", code: "PE12.5", syllabusRef: "S6", title: "Water polo", notes: [], keyTerms: [], questions: [] },
        { id: "pe-aquatics-s6", code: "PE12.6", syllabusRef: "S6", title: "Synchronised swimming", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-artistic-aesthetic-movement", number: 13, subject: "pe", title: "Artistic and Aesthetic Movement", examQuestions: [], learningOutcomes: [
        { id: "pe-artistic-aesthetic-movement-s1", code: "PE13.1", syllabusRef: "S6", title: "The artistic and aesthetic area", notes: [], keyTerms: [], questions: [] },
        { id: "pe-artistic-aesthetic-movement-s2", code: "PE13.2", syllabusRef: "S6", title: "Artistic gymnastics", notes: [], keyTerms: [], questions: [] },
        { id: "pe-artistic-aesthetic-movement-s3", code: "PE13.3", syllabusRef: "S6", title: "Rhythmic gymnastics", notes: [], keyTerms: [], questions: [] },
        { id: "pe-artistic-aesthetic-movement-s4", code: "PE13.4", syllabusRef: "S6", title: "Dance", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-athletics", number: 14, subject: "pe", title: "Athletics", examQuestions: [], learningOutcomes: [
        { id: "pe-athletics-s1", code: "PE14.1", syllabusRef: "S6", title: "The athletics area", notes: [], keyTerms: [], questions: [] },
        { id: "pe-athletics-s2", code: "PE14.2", syllabusRef: "S6", title: "Running events", notes: [], keyTerms: [], questions: [] },
        { id: "pe-athletics-s3", code: "PE14.3", syllabusRef: "S6", title: "Throwing events", notes: [], keyTerms: [], questions: [] },
        { id: "pe-athletics-s4", code: "PE14.4", syllabusRef: "S6", title: "Jumping events", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-games", number: 15, subject: "pe", title: "Games", examQuestions: [], learningOutcomes: [
        { id: "pe-games-s1", code: "PE15.1", syllabusRef: "S6", title: "The games area", notes: [], keyTerms: [], questions: [] },
        { id: "pe-games-s2", code: "PE15.2", syllabusRef: "S6", title: "Invasion games", notes: [], keyTerms: [], questions: [] },
        { id: "pe-games-s3", code: "PE15.3", syllabusRef: "S6", title: "Net/wall games", notes: [], keyTerms: [], questions: [] },
        { id: "pe-games-s4", code: "PE15.4", syllabusRef: "S6", title: "Striking/fielding games", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "pe-personal-exercise-fitness", number: 16, subject: "pe", title: "Personal Exercise and Fitness Activities", examQuestions: [], learningOutcomes: [
        { id: "pe-personal-exercise-fitness-s1", code: "PE16.1", syllabusRef: "S6", title: "The personal exercise and fitness area", notes: [], keyTerms: [], questions: [] },
        { id: "pe-personal-exercise-fitness-s2", code: "PE16.2", syllabusRef: "S6", title: "Aerobic training methods", notes: [], keyTerms: [], questions: [] },
        { id: "pe-personal-exercise-fitness-s3", code: "PE16.3", syllabusRef: "S6", title: "Conditioning and resistance", notes: [], keyTerms: [], questions: [] },
        { id: "pe-personal-exercise-fitness-s4", code: "PE16.4", syllabusRef: "S6", title: "Applying training principles to each method", notes: [], keyTerms: [], questions: [] }
    ] },
    {
      id: "bio1", number: 1, subject: "biology", title: "Scientific Knowledge",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio1-1", code: "BIO1", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio1-s1", code: "BIO1.1", syllabusRef: "U1.1", title: "The nature of scientific knowledge", notes: [], keyTerms: [], questions: [] },
      { id: "bio1-s2", code: "BIO1.2", syllabusRef: "U1.1", title: "Science as a global enterprise", notes: [], keyTerms: [], questions: [] },
      { id: "bio1-s3", code: "BIO1.3", syllabusRef: "U1.2", title: "Recognising bias and evaluating sources", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio2", number: 2, subject: "biology", title: "Investigating in Science",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio2-1", code: "BIO2", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio2-s1", code: "BIO2.1", syllabusRef: "U2.1", title: "Questioning and predicting", notes: [], keyTerms: [], questions: [] },
      { id: "bio2-s2", code: "BIO2.2", syllabusRef: "U2.3", title: "Designing and conducting investigations", notes: [], keyTerms: [], questions: [] },
      { id: "bio2-s3", code: "BIO2.3", syllabusRef: "U2.3", title: "Objectivity and data quality", notes: [], keyTerms: [], questions: [] },
      { id: "bio2-s4", code: "BIO2.4", syllabusRef: "U2.4", title: "Producing and analysing data", notes: [], keyTerms: [], questions: [] },
      { id: "bio2-s5", code: "BIO2.5", syllabusRef: "U2.5", title: "Reflecting on investigations", notes: [], keyTerms: [], questions: [] },
      { id: "bio2-s6", code: "BIO2.6", syllabusRef: "U2.6", title: "Communicating results", notes: [], keyTerms: [], questions: [] },
      { id: "bio2-s7", code: "BIO2.7", syllabusRef: "Assessment", title: "The Biology in Practice Investigation", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio3", number: 3, subject: "biology", title: "Science in Society",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio3-1", code: "BIO3", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio3-s1", code: "BIO3.1", syllabusRef: "U3.1", title: "Evaluating evidence", notes: [], keyTerms: [], questions: [] },
      { id: "bio3-s2", code: "BIO3.2", syllabusRef: "U3.2", title: "Science, scientists and society", notes: [], keyTerms: [], questions: [] },
      { id: "bio3-s3", code: "BIO3.3", syllabusRef: "Strands overview", title: "The cross-cutting themes", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio4", number: 4, subject: "biology", title: "Biological Reasoning",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio4-1", code: "BIO4", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio4-s1", code: "BIO4.1", syllabusRef: "U4.1", title: "Models", notes: [], keyTerms: [], questions: [] },
      { id: "bio4-s2", code: "BIO4.2", syllabusRef: "U4.2", title: "Explaining biological phenomena", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio5", number: 5, subject: "biology", title: "Characteristics of Life",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio5-1", code: "BIO5", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio5-s1", code: "BIO5.1", syllabusRef: "1.1.1", title: "Characteristics of living things", notes: [], keyTerms: [], questions: [] },
      { id: "bio5-s2", code: "BIO5.2", syllabusRef: "1.3.1", title: "Levels of organisation", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio6", number: 6, subject: "biology", title: "Viruses, Classification and Domains of Life",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio6-1", code: "BIO6", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio6-s1", code: "BIO6.1", syllabusRef: "1.1.2", title: "Viruses", notes: [], keyTerms: [], questions: [] },
      { id: "bio6-s2", code: "BIO6.2", syllabusRef: "1.1.3", title: "Domains of life", notes: [], keyTerms: [], questions: [] },
      { id: "bio6-s3", code: "BIO6.3", syllabusRef: "1.1.4", title: "Classification", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio7", number: 7, subject: "biology", title: "The Unit of Life — The Cell",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio7-1", code: "BIO7", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio7-s1", code: "BIO7.1", syllabusRef: "1.3.2", title: "Prokaryotic and eukaryotic cells", notes: [], keyTerms: [], questions: [] },
      { id: "bio7-s2", code: "BIO7.2", syllabusRef: "1.3.3", title: "Microscopy", notes: [], keyTerms: [], questions: [] },
      { id: "bio7-s3", code: "BIO7.3", syllabusRef: "1.3.3", title: "Structures and organelles of animal and plant cells", notes: [], keyTerms: [], questions: [] },
      { id: "bio7-s4", code: "BIO7.4", syllabusRef: "1.3.3", title: "Investigation: plant and animal cells", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio8", number: 8, subject: "biology", title: "Biomolecules — The Chemicals of Life",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio8-1", code: "BIO8", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio8-s1", code: "BIO8.1", syllabusRef: "1.2.1", title: "Biomolecules and metabolism", notes: [], keyTerms: [], questions: [] },
      { id: "bio8-s2", code: "BIO8.2", syllabusRef: "1.2.1", title: "Structures of biomolecules", notes: [], keyTerms: [], questions: [] },
      { id: "bio8-s3", code: "BIO8.3", syllabusRef: "1.2.1", title: "Metabolic roles and nutritional sources", notes: [], keyTerms: [], questions: [] },
      { id: "bio8-s4", code: "BIO8.4", syllabusRef: "1.2.2", title: "Minerals", notes: [], keyTerms: [], questions: [] },
      { id: "bio8-s5", code: "BIO8.5", syllabusRef: "1.2.3", title: "Vitamins", notes: [], keyTerms: [], questions: [] },
      { id: "bio8-s6", code: "BIO8.6", syllabusRef: "1.2.4", title: "Water", notes: [], keyTerms: [], questions: [] },
      { id: "bio8-s7", code: "BIO8.7", syllabusRef: "1.2.5", title: "Investigation: food tests", notes: [], keyTerms: [], questions: [] },
      { id: "bio8-s8", code: "BIO8.8", syllabusRef: "1.2.6", title: "Investigation: reducing sugars, quantitatively", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio9", number: 9, subject: "biology", title: "Transfer Molecules",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio9-1", code: "BIO9", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio9-s1", code: "BIO9.1", syllabusRef: "1.2.8", title: "ATP", notes: [], keyTerms: [], questions: [] },
      { id: "bio9-s2", code: "BIO9.2", syllabusRef: "1.2.8", title: "NAD+ and NADP+", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio10", number: 10, subject: "biology", title: "DNA, RNA and the Genetic Code",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio10-1", code: "BIO10", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio10-s1", code: "BIO10.1", syllabusRef: "1.2.7", title: "Nucleotides, DNA and RNA", notes: [], keyTerms: [], questions: [] },
      { id: "bio10-s2", code: "BIO10.2", syllabusRef: "1.2.9", title: "Genes, proteins and traits", notes: [], keyTerms: [], questions: [] },
      { id: "bio10-s3", code: "BIO10.3", syllabusRef: "1.2.9", title: "The genetic code", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio11", number: 11, subject: "biology", title: "Genetic Inheritance",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio11-1", code: "BIO11", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s1", code: "BIO11.1", syllabusRef: "1.4.1", title: "Chromosome structure and genes", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s2", code: "BIO11.2", syllabusRef: "1.4.1", title: "Key concepts of information transfer", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s3", code: "BIO11.3", syllabusRef: "1.4.2", title: "Nuclear and non-nuclear inheritance", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s4", code: "BIO11.4", syllabusRef: "1.4.3", title: "Genetic and epigenetic mechanisms", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s5", code: "BIO11.5", syllabusRef: "1.4.4", title: "Monohybrid crosses", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s6", code: "BIO11.6", syllabusRef: "1.4.5", title: "Incomplete dominance", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s7", code: "BIO11.7", syllabusRef: "1.4.6", title: "Mendel's Laws", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s8", code: "BIO11.8", syllabusRef: "1.4.7", title: "Dihybrid crosses", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s9", code: "BIO11.9", syllabusRef: "1.4.8", title: "Linkage", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s10", code: "BIO11.10", syllabusRef: "1.4.9", title: "Sex determination", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s11", code: "BIO11.11", syllabusRef: "1.4.10", title: "Sex-linked traits", notes: [], keyTerms: [], questions: [] },
      { id: "bio11-s12", code: "BIO11.12", syllabusRef: "1.4.11", title: "Benefits and limitations of Mendelian genetics", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio12", number: 12, subject: "biology", title: "Evolution: The Origins of Life",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio12-1", code: "BIO12", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio12-s1", code: "BIO12.1", syllabusRef: "1.5.1", title: "Variation", notes: [], keyTerms: [], questions: [] },
      { id: "bio12-s2", code: "BIO12.2", syllabusRef: "1.5.2", title: "The theory of evolution by natural selection", notes: [], keyTerms: [], questions: [] },
      { id: "bio12-s3", code: "BIO12.3", syllabusRef: "1.5.3", title: "Evidence for evolution", notes: [], keyTerms: [], questions: [] },
      { id: "bio12-s4", code: "BIO12.4", syllabusRef: "1.5.3", title: "The importance of the theory", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio13", number: 13, subject: "biology", title: "Enzymes",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio13-1", code: "BIO13", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio13-s1", code: "BIO13.1", syllabusRef: "2.1.1", title: "Enzymes as catalysts", notes: [], keyTerms: [], questions: [] },
      { id: "bio13-s2", code: "BIO13.2", syllabusRef: "2.1.2", title: "Enzyme structure and specificity", notes: [], keyTerms: [], questions: [] },
      { id: "bio13-s3", code: "BIO13.3", syllabusRef: "2.1.3", title: "Investigation: rate of enzyme activity", notes: [], keyTerms: [], questions: [] },
      { id: "bio13-s4", code: "BIO13.4", syllabusRef: "2.1.4", title: "Industrial enzymes", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio14", number: 14, subject: "biology", title: "Photosynthesis",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio14-1", code: "BIO14", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio14-s1", code: "BIO14.1", syllabusRef: "2.2.1", title: "Photosynthesis as an anabolic process", notes: [], keyTerms: [], questions: [] },
      { id: "bio14-s2", code: "BIO14.2", syllabusRef: "2.2.2", title: "Investigation: rate of photosynthesis", notes: [], keyTerms: [], questions: [] },
      { id: "bio14-s3", code: "BIO14.3", syllabusRef: "2.2.4", title: "The light-dependent reactions", notes: [], keyTerms: [], questions: [] },
      { id: "bio14-s4", code: "BIO14.4", syllabusRef: "2.2.4", title: "The light-independent reactions", notes: [], keyTerms: [], questions: [] },
      { id: "bio14-s5", code: "BIO14.5", syllabusRef: "2.2.5", title: "The chloroplast's internal structure", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio15", number: 15, subject: "biology", title: "Respiration",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio15-1", code: "BIO15", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio15-s1", code: "BIO15.1", syllabusRef: "2.2.1", title: "Respiration as a catabolic process", notes: [], keyTerms: [], questions: [] },
      { id: "bio15-s2", code: "BIO15.2", syllabusRef: "2.2.3", title: "Investigation: conditions for fermentation", notes: [], keyTerms: [], questions: [] },
      { id: "bio15-s3", code: "BIO15.3", syllabusRef: "2.2.4", title: "First-stage process", notes: [], keyTerms: [], questions: [] },
      { id: "bio15-s4", code: "BIO15.4", syllabusRef: "2.2.4", title: "Second-stage process", notes: [], keyTerms: [], questions: [] },
      { id: "bio15-s5", code: "BIO15.5", syllabusRef: "2.2.5", title: "The mitochondrion's internal structure and ATP synthase", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio16", number: 16, subject: "biology", title: "Cell Division and Cancer",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio16-1", code: "BIO16", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio16-s1", code: "BIO16.1", syllabusRef: "2.3.1", title: "The cell cycle", notes: [], keyTerms: [], questions: [] },
      { id: "bio16-s2", code: "BIO16.2", syllabusRef: "2.3.2", title: "Mitosis and meiosis", notes: [], keyTerms: [], questions: [] },
      { id: "bio16-s3", code: "BIO16.3", syllabusRef: "2.3.3", title: "DNA replication and mitosis in the cell cycle", notes: [], keyTerms: [], questions: [] },
      { id: "bio16-s4", code: "BIO16.4", syllabusRef: "2.3.7", title: "Cancer", notes: [], keyTerms: [], questions: [] },
      { id: "bio16-s5", code: "BIO16.5", syllabusRef: "2.3.8", title: "Causes, prevention and treatment of cancer", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio17", number: 17, subject: "biology", title: "DNA Replication, Protein Synthesis and Mutations",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio17-1", code: "BIO17", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio17-s1", code: "BIO17.1", syllabusRef: "2.3.4", title: "Modelling DNA replication and information flow", notes: [], keyTerms: [], questions: [] },
      { id: "bio17-s2", code: "BIO17.2", syllabusRef: "2.3.5", title: "Transcription and translation", notes: [], keyTerms: [], questions: [] },
      { id: "bio17-s3", code: "BIO17.3", syllabusRef: "2.3.6", title: "Mutations", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio18", number: 18, subject: "biology", title: "The Musculoskeletal System",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio18-1", code: "BIO18", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio18-s1", code: "BIO18.1", syllabusRef: "2.4.1", title: "The musculoskeletal system as a system for response", notes: [], keyTerms: [], questions: [] },
      { id: "bio18-s2", code: "BIO18.2", syllabusRef: "2.4.2", title: "The axial skeleton", notes: [], keyTerms: [], questions: [] },
      { id: "bio18-s3", code: "BIO18.3", syllabusRef: "2.4.2", title: "The appendicular skeleton", notes: [], keyTerms: [], questions: [] },
      { id: "bio18-s4", code: "BIO18.4", syllabusRef: "2.4.3", title: "Muscles and joints", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio19", number: 19, subject: "biology", title: "The Nervous System",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio19-1", code: "BIO19", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio19-s1", code: "BIO19.1", syllabusRef: "2.4.4", title: "CNS and PNS", notes: [], keyTerms: [], questions: [] },
      { id: "bio19-s2", code: "BIO19.2", syllabusRef: "2.4.4", title: "The reflex action", notes: [], keyTerms: [], questions: [] },
      { id: "bio19-s3", code: "BIO19.3", syllabusRef: "2.4.6", title: "Neurons", notes: [], keyTerms: [], questions: [] },
      { id: "bio19-s4", code: "BIO19.4", syllabusRef: "2.4.7", title: "Neurotransmission", notes: [], keyTerms: [], questions: [] },
      { id: "bio19-s5", code: "BIO19.5", syllabusRef: "2.4.8", title: "Conduction across the synaptic cleft and its disruption", notes: [], keyTerms: [], questions: [] },
      { id: "bio19-s6", code: "BIO19.6", syllabusRef: "2.4.9", title: "Dopamine and endorphins", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio20", number: 20, subject: "biology", title: "The Endocrine System",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio20-1", code: "BIO20", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio20-s1", code: "BIO20.1", syllabusRef: "2.4.10", title: "Glands, locations and hormones", notes: [], keyTerms: [], questions: [] },
      { id: "bio20-s2", code: "BIO20.2", syllabusRef: "2.4.11", title: "Hormonal manipulation", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio21", number: 21, subject: "biology", title: "Homeostasis",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio21-1", code: "BIO21", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio21-s1", code: "BIO21.1", syllabusRef: "2.4.1", title: "Structures and systems for response", notes: [], keyTerms: [], questions: [] },
      { id: "bio21-s2", code: "BIO21.2", syllabusRef: "2.4.5", title: "Homeostasis as a stimulus-response model", notes: [], keyTerms: [], questions: [] },
      { id: "bio21-s3", code: "BIO21.3", syllabusRef: "2.4.5", title: "Nervous vs hormonal coordination", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio22", number: 22, subject: "biology", title: "Immunity",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio22-1", code: "BIO22", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio22-s1", code: "BIO22.1", syllabusRef: "2.4.12", title: "Pathogens", notes: [], keyTerms: [], questions: [] },
      { id: "bio22-s2", code: "BIO22.2", syllabusRef: "2.4.12", title: "Innate and adaptive immunity", notes: [], keyTerms: [], questions: [] },
      { id: "bio22-s3", code: "BIO22.3", syllabusRef: "2.4.12", title: "Acquired immunity, prevention and treatment", notes: [], keyTerms: [], questions: [] },
      { id: "bio22-s4", code: "BIO22.4", syllabusRef: "2.4.13", title: "Viruses: replication", notes: [], keyTerms: [], questions: [] },
      { id: "bio22-s5", code: "BIO22.5", syllabusRef: "2.4.14", title: "White blood cells", notes: [], keyTerms: [], questions: [] },
      { id: "bio22-s6", code: "BIO22.6", syllabusRef: "2.4.15", title: "Emergence and spread of infectious disease", notes: [], keyTerms: [], questions: [] },
      { id: "bio22-s7", code: "BIO22.7", syllabusRef: "2.4.16", title: "Emerging diseases and society", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio23", number: 23, subject: "biology", title: "Human Reproduction",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio23-1", code: "BIO23", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio23-s1", code: "BIO23.1", syllabusRef: "2.5.1", title: "The male reproductive system", notes: [], keyTerms: [], questions: [] },
      { id: "bio23-s2", code: "BIO23.2", syllabusRef: "2.5.1", title: "The female reproductive system", notes: [], keyTerms: [], questions: [] },
      { id: "bio23-s3", code: "BIO23.3", syllabusRef: "2.5.1", title: "Gametes and fertilisation", notes: [], keyTerms: [], questions: [] },
      { id: "bio23-s4", code: "BIO23.4", syllabusRef: "2.5.2", title: "The menstrual cycle", notes: [], keyTerms: [], questions: [] },
      { id: "bio23-s5", code: "BIO23.5", syllabusRef: "2.5.3", title: "Pregnancy", notes: [], keyTerms: [], questions: [] },
      { id: "bio23-s6", code: "BIO23.6", syllabusRef: "2.5.4", title: "Hormones in reproduction", notes: [], keyTerms: [], questions: [] },
      { id: "bio23-s7", code: "BIO23.7", syllabusRef: "2.5.5", title: "Prenatal and postnatal care", notes: [], keyTerms: [], questions: [] },
      { id: "bio23-s8", code: "BIO23.8", syllabusRef: "2.5.6", title: "Fertility control and infertility", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio24", number: 24, subject: "biology", title: "Plant Reproduction",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio24-1", code: "BIO24", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio24-s1", code: "BIO24.1", syllabusRef: "2.5.7", title: "Flower structure and pollination", notes: [], keyTerms: [], questions: [] },
      { id: "bio24-s2", code: "BIO24.2", syllabusRef: "2.5.7", title: "Investigation: insect- and wind-pollinated plants", notes: [], keyTerms: [], questions: [] },
      { id: "bio24-s3", code: "BIO24.3", syllabusRef: "2.5.8", title: "Seeds", notes: [], keyTerms: [], questions: [] },
      { id: "bio24-s4", code: "BIO24.4", syllabusRef: "2.5.8", title: "Fruit and seed dispersal", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio25", number: 25, subject: "biology", title: "Transport Across Membranes",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio25-1", code: "BIO25", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio25-s1", code: "BIO25.1", syllabusRef: "2.6.1", title: "Diffusion, osmosis and active transport", notes: [], keyTerms: [], questions: [] },
      { id: "bio25-s2", code: "BIO25.2", syllabusRef: "2.6.1", title: "Osmosis in food preservation and plant health", notes: [], keyTerms: [], questions: [] },
      { id: "bio25-s3", code: "BIO25.3", syllabusRef: "2.6.2", title: "Investigation: rate of osmosis", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio26", number: 26, subject: "biology", title: "The Urinary System",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio26-1", code: "BIO26", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio26-s1", code: "BIO26.1", syllabusRef: "2.6.3", title: "The urinary system", notes: [], keyTerms: [], questions: [] },
      { id: "bio26-s2", code: "BIO26.2", syllabusRef: "2.6.3", title: "The nephron", notes: [], keyTerms: [], questions: [] },
      { id: "bio26-s3", code: "BIO26.3", syllabusRef: "2.6.3", title: "ADH and osmoregulation", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio27", number: 27, subject: "biology", title: "The Digestive System",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio27-1", code: "BIO27", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio27-s1", code: "BIO27.1", syllabusRef: "2.6.4", title: "The digestive system", notes: [], keyTerms: [], questions: [] },
      { id: "bio27-s2", code: "BIO27.2", syllabusRef: "2.6.4", title: "Mechanical breakdown", notes: [], keyTerms: [], questions: [] },
      { id: "bio27-s3", code: "BIO27.3", syllabusRef: "2.6.4", title: "Chemical breakdown", notes: [], keyTerms: [], questions: [] },
      { id: "bio27-s4", code: "BIO27.4", syllabusRef: "2.6.5", title: "Absorption, transport and storage", notes: [], keyTerms: [], questions: [] },
      { id: "bio27-s5", code: "BIO27.5", syllabusRef: "2.6.6", title: "Diet", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio28", number: 28, subject: "biology", title: "The Breathing System",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio28-1", code: "BIO28", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio28-s1", code: "BIO28.1", syllabusRef: "2.6.7", title: "Gas exchange and the breathing mechanism", notes: [], keyTerms: [], questions: [] },
      { id: "bio28-s2", code: "BIO28.2", syllabusRef: "2.6.8", title: "CO₂ as a controlling factor in breathing", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio29", number: 29, subject: "biology", title: "The Circulatory System and Blood",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio29-1", code: "BIO29", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio29-s1", code: "BIO29.1", syllabusRef: "2.6.9", title: "Investigation: the heart", notes: [], keyTerms: [], questions: [] },
      { id: "bio29-s2", code: "BIO29.2", syllabusRef: "2.6.10", title: "Circulation", notes: [], keyTerms: [], questions: [] },
      { id: "bio29-s3", code: "BIO29.3", syllabusRef: "2.6.11", title: "Heartbeat", notes: [], keyTerms: [], questions: [] },
      { id: "bio29-s4", code: "BIO29.4", syllabusRef: "2.6.12", title: "Blood", notes: [], keyTerms: [], questions: [] },
      { id: "bio29-s5", code: "BIO29.5", syllabusRef: "2.6.13", title: "Blood vessels", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio30", number: 30, subject: "biology", title: "Transport in Plants",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio30-1", code: "BIO30", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio30-s1", code: "BIO30.1", syllabusRef: "2.6.14", title: "Plant structures for transport", notes: [], keyTerms: [], questions: [] },
      { id: "bio30-s2", code: "BIO30.2", syllabusRef: "2.6.15", title: "Transport of water and minerals", notes: [], keyTerms: [], questions: [] },
      { id: "bio30-s3", code: "BIO30.3", syllabusRef: "2.6.15", title: "Transport of CO₂ and photosynthetic products", notes: [], keyTerms: [], questions: [] },
      { id: "bio30-s4", code: "BIO30.4", syllabusRef: "2.6.8", title: "CO₂ as a controlling factor in plant stomata", notes: [], keyTerms: [], questions: [] },
      { id: "bio30-s5", code: "BIO30.5", syllabusRef: "2.6.16", title: "Investigation: rate of transpiration", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio31", number: 31, subject: "biology", title: "Ecology, Ecosystems and Biodiversity",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio31-1", code: "BIO31", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio31-s1", code: "BIO31.1", syllabusRef: "3.1.1", title: "Biosphere, ecosystems, habitats and biodiversity", notes: [], keyTerms: [], questions: [] },
      { id: "bio31-s2", code: "BIO31.2", syllabusRef: "3.1.2", title: "Biodiversity loss and conservation", notes: [], keyTerms: [], questions: [] },
      { id: "bio31-s3", code: "BIO31.3", syllabusRef: "3.1.3", title: "Investigation: human activity and species diversity", notes: [], keyTerms: [], questions: [] },
      { id: "bio31-s4", code: "BIO31.4", syllabusRef: "3.1.4", title: "Simpson's Diversity Index", notes: [], keyTerms: [], questions: [] },
      { id: "bio31-s5", code: "BIO31.5", syllabusRef: "3.1.5", title: "Carrying capacity and limiting factors", notes: [], keyTerms: [], questions: [] },
      { id: "bio31-s6", code: "BIO31.6", syllabusRef: "3.1.6", title: "Population curves", notes: [], keyTerms: [], questions: [] },
      { id: "bio31-s7", code: "BIO31.7", syllabusRef: "3.1.7", title: "Energy and nutrient transfer", notes: [], keyTerms: [], questions: [] },
      { id: "bio31-s8", code: "BIO31.8", syllabusRef: "3.1.8", title: "Pyramids of numbers", notes: [], keyTerms: [], questions: [] },
      { id: "bio31-s9", code: "BIO31.9", syllabusRef: "3.1.9", title: "Pyramids of biomass", notes: [], keyTerms: [], questions: [] },
      { id: "bio31-s10", code: "BIO31.10", syllabusRef: "3.1.10", title: "The niche", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio32", number: 32, subject: "biology", title: "Investigating an Ecosystem",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio32-1", code: "BIO32", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio32-s1", code: "BIO32.1", syllabusRef: "3.1.11", title: "Collection and identification", notes: [], keyTerms: [], questions: [] },
      { id: "bio32-s2", code: "BIO32.2", syllabusRef: "3.1.11", title: "Surveys", notes: [], keyTerms: [], questions: [] },
      { id: "bio32-s3", code: "BIO32.3", syllabusRef: "3.1.11", title: "Abiotic factors", notes: [], keyTerms: [], questions: [] },
      { id: "bio32-s4", code: "BIO32.4", syllabusRef: "3.1.11", title: "Biotic factors and relationships", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio33", number: 33, subject: "biology", title: "Microorganisms",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio33-1", code: "BIO33", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio33-s1", code: "BIO33.1", syllabusRef: "3.2.1", title: "Bacteria and fungi", notes: [], keyTerms: [], questions: [] },
      { id: "bio33-s2", code: "BIO33.2", syllabusRef: "3.2.2", title: "Investigation: growth of microorganisms", notes: [], keyTerms: [], questions: [] },
      { id: "bio33-s3", code: "BIO33.3", syllabusRef: "3.2.3", title: "Microorganisms in industry", notes: [], keyTerms: [], questions: [] },
      { id: "bio33-s4", code: "BIO33.4", syllabusRef: "3.2.4", title: "The microbiome", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio34", number: 34, subject: "biology", title: "Nutrient Cycling",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio34-1", code: "BIO34", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio34-s1", code: "BIO34.1", syllabusRef: "3.2.5", title: "The carbon cycle", notes: [], keyTerms: [], questions: [] },
      { id: "bio34-s2", code: "BIO34.2", syllabusRef: "3.2.6", title: "The nitrogen cycle", notes: [], keyTerms: [], questions: [] },
      { id: "bio34-s3", code: "BIO34.3", syllabusRef: "3.2.7", title: "Ethics and sustainability of nutrient cycling", notes: [], keyTerms: [], questions: [] },
      { id: "bio34-s4", code: "BIO34.4", syllabusRef: "3.2.8", title: "Climate change and biological strategies", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio35", number: 35, subject: "biology", title: "Genetic Engineering",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio35-1", code: "BIO35", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio35-s1", code: "BIO35.1", syllabusRef: "3.3.1", title: "Genetic engineering", notes: [], keyTerms: [], questions: [] },
      { id: "bio35-s2", code: "BIO35.2", syllabusRef: "3.3.2", title: "DNA profiling", notes: [], keyTerms: [], questions: [] },
      { id: "bio35-s3", code: "BIO35.3", syllabusRef: "3.3.3", title: "Generating a DNA profile", notes: [], keyTerms: [], questions: [] },
      { id: "bio35-s4", code: "BIO35.4", syllabusRef: "3.3.4", title: "DNA sequencing", notes: [], keyTerms: [], questions: [] },
      { id: "bio35-s5", code: "BIO35.5", syllabusRef: "3.3.5", title: "Bioinformatics: genome databases", notes: [], keyTerms: [], questions: [] },
      { id: "bio35-s6", code: "BIO35.6", syllabusRef: "3.3.6", title: "Investigation: DNA-profile patterns", notes: [], keyTerms: [], questions: [] },
      { id: "bio35-s7", code: "BIO35.7", syllabusRef: "3.3.7", title: "Ethics of genetic technologies", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "bio-acronyms", number: 36, subject: "biology", title: "Biology Acronyms and Key Terms",
      examQuestions: [],
      learningOutcomes: [
      { id: "bio-acronyms-1", code: "BIO36", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
      { id: "bio-acronyms-s1", code: "BIO36.1", syllabusRef: "Appendix 1", title: "Acronyms and key terms", notes: [], keyTerms: [], questions: [] },
      { id: "bio-acronyms-s2", code: "BIO36.2", syllabusRef: "Appendix 1", title: "Action verbs", notes: [], keyTerms: [], questions: [] }
      ],
    },
    { id: "geo-plate-tectonics", number: 1, subject: "geography", title: "Plate Tectonics — Earth's Structure, Continental Drift, Sea-Floor Spreading, Plate Boundaries", examQuestions: [], learningOutcomes: [
        { id: "geo-plate-tectonics-1", code: "GEO1", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-plate-tectonics-s1", code: "GEO1.1", syllabusRef: "1.1", title: "The internal structure of the earth", notes: [], keyTerms: [], questions: [] },
        { id: "geo-plate-tectonics-s2", code: "GEO1.2", syllabusRef: "1.1", title: "The plate tectonics model", notes: [], keyTerms: [], questions: [] },
        { id: "geo-plate-tectonics-s3", code: "GEO1.3", syllabusRef: "1.1", title: "Plate boundaries as zones of crustal construction and destruction", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-volcanoes-earthquakes", number: 2, subject: "geography", title: "Volcanic and Earthquake Activity", examQuestions: [], learningOutcomes: [
        { id: "geo-volcanoes-earthquakes-1", code: "GEO2", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-volcanoes-earthquakes-s1", code: "GEO2.1", syllabusRef: "1.1", title: "The geography of volcanoes", notes: [], keyTerms: [], questions: [] },
        { id: "geo-volcanoes-earthquakes-s2", code: "GEO2.2", syllabusRef: "1.1", title: "The geography of earthquakes", notes: [], keyTerms: [], questions: [] },
        { id: "geo-volcanoes-earthquakes-s3", code: "GEO2.3", syllabusRef: "1.3", title: "Landforms from volcanic and plutonic structures", notes: [], keyTerms: [], questions: [] },
        { id: "geo-volcanoes-earthquakes-s4", code: "GEO2.4", syllabusRef: "1.3", title: "Landforms from sedimentary structures", notes: [], keyTerms: [], questions: [] },
        { id: "geo-volcanoes-earthquakes-s5", code: "GEO2.5", syllabusRef: "1.3", title: "Landforms from structures of deformation", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-rocks-weathering", number: 3, subject: "geography", title: "Rocks, Weathering and Mass Movement", examQuestions: [], learningOutcomes: [
        { id: "geo-rocks-weathering-1", code: "GEO3", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-rocks-weathering-s1", code: "GEO3.1", syllabusRef: "1.2", title: "The rock cycle and rock formation", notes: [], keyTerms: [], questions: [] },
        { id: "geo-rocks-weathering-s2", code: "GEO3.2", syllabusRef: "1.2", title: "Human interaction with the rock cycle", notes: [], keyTerms: [], questions: [] },
        { id: "geo-rocks-weathering-s3", code: "GEO3.3", syllabusRef: "1.2", title: "Weathering processes", notes: [], keyTerms: [], questions: [] },
        { id: "geo-rocks-weathering-s4", code: "GEO3.4", syllabusRef: "1.4", title: "Landforms associated with particular rock types", notes: [], keyTerms: [], questions: [] },
        { id: "geo-rocks-weathering-s5", code: "GEO3.5", syllabusRef: "1.2", title: "Mass movement (mass wasting) processes and the factors governing them", notes: [], keyTerms: [], questions: [] },
        { id: "geo-rocks-weathering-s6", code: "GEO3.6", syllabusRef: "1.2", title: "Erosion by wind", notes: [], keyTerms: [], questions: [] },
        { id: "geo-rocks-weathering-s7", code: "GEO3.7", syllabusRef: "1.7", title: "Human interaction: mass movement", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-glaciation", number: 4, subject: "geography", title: "Glaciation — Glacial Processes, Landforms and Isostasy", examQuestions: [], learningOutcomes: [
        { id: "geo-glaciation-1", code: "GEO4", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-glaciation-s1", code: "GEO4.1", syllabusRef: "1.5", title: "Glacial processes, patterns and associated landforms", notes: [], keyTerms: [], questions: [] },
        { id: "geo-glaciation-s2", code: "GEO4.2", syllabusRef: "1.6", title: "Isostasy", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-rivers", number: 5, subject: "geography", title: "Rivers — Fluvial Processes and Landforms", examQuestions: [], learningOutcomes: [
        { id: "geo-rivers-1", code: "GEO5", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-rivers-s1", code: "GEO5.1", syllabusRef: "1.5", title: "Fluvial processes, patterns and associated landforms", notes: [], keyTerms: [], questions: [] },
        { id: "geo-rivers-s2", code: "GEO5.2", syllabusRef: "1.6", title: "Fluvial adjustment to base level", notes: [], keyTerms: [], questions: [] },
        { id: "geo-rivers-s3", code: "GEO5.3", syllabusRef: "1.6", title: "Cyclic landscape development and peneplains", notes: [], keyTerms: [], questions: [] },
        { id: "geo-rivers-s4", code: "GEO5.4", syllabusRef: "1.7", title: "Human interaction: river processes", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-sea", number: 6, subject: "geography", title: "The Sea at Work — Coastal Processes and Landforms", examQuestions: [], learningOutcomes: [
        { id: "geo-sea-1", code: "GEO6", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-sea-s1", code: "GEO6.1", syllabusRef: "1.5", title: "Coastal processes, patterns and associated landforms", notes: [], keyTerms: [], questions: [] },
        { id: "geo-sea-s2", code: "GEO6.2", syllabusRef: "1.7", title: "Human interaction: coastal processes", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-aerial-photographs", number: 7, subject: "geography", title: "Aerial Photographs — Interpretation, Location, Sketch Maps and Land Use", examQuestions: [], learningOutcomes: [
        { id: "geo-aerial-photographs-1", code: "GEO7", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-aerial-photographs-s1", code: "GEO7.1", syllabusRef: "3", title: "Aerial photograph interpretation", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-mapwork", number: 8, subject: "geography", title: "Ordnance Survey Mapwork and the Geographical Investigation", examQuestions: [], learningOutcomes: [
        { id: "geo-mapwork-1", code: "GEO8", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-mapwork-s1", code: "GEO8.1", syllabusRef: "3", title: "Map interpretation", notes: [], keyTerms: [], questions: [] },
        { id: "geo-mapwork-s2", code: "GEO8.2", syllabusRef: "3", title: "Textual sources", notes: [], keyTerms: [], questions: [] },
        { id: "geo-mapwork-s3", code: "GEO8.3", syllabusRef: "3", title: "The Geographical Investigation (20%)", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-weather-climate", number: 9, subject: "geography", title: "Weather and Climate — Weather Maps and Satellite Imagery", examQuestions: [], learningOutcomes: [
        { id: "geo-weather-climate-1", code: "GEO9", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-weather-climate-s1", code: "GEO9.1", syllabusRef: "3", title: "Weather maps and weather data", notes: [], keyTerms: [], questions: [] },
        { id: "geo-weather-climate-s2", code: "GEO9.2", syllabusRef: "3", title: "Satellite imagery", notes: [], keyTerms: [], questions: [] },
        { id: "geo-weather-climate-s3", code: "GEO9.3", syllabusRef: "3", title: "Geographical information systems (GIS)", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-graph-skills", number: 10, subject: "geography", title: "Tables, Graphs and Data Skills", examQuestions: [], learningOutcomes: [
        { id: "geo-graph-skills-1", code: "GEO10", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-graph-skills-s1", code: "GEO10.1", syllabusRef: "3", title: "Figure interpretation", notes: [], keyTerms: [], questions: [] },
        { id: "geo-graph-skills-s2", code: "GEO10.2", syllabusRef: "3", title: "Census of population data", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-region-concept", number: 11, subject: "geography", title: "The Concept of a Region — Defining and Classifying Regions", examQuestions: [], learningOutcomes: [
        { id: "geo-region-concept-1", code: "GEO11", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-concept-s1", code: "GEO11.1", syllabusRef: "2.1", title: "Physical regions", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-concept-s2", code: "GEO11.2", syllabusRef: "2.1", title: "Administrative regions at different scales", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-concept-s3", code: "GEO11.3", syllabusRef: "2.1", title: "Cultural regions", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-concept-s4", code: "GEO11.4", syllabusRef: "2.1", title: "Socio-economic regions", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-concept-s5", code: "GEO11.5", syllabusRef: "2.1", title: "Nodal/city/urban regions", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-region-ireland", number: 12, subject: "geography", title: "Irish Regions — Core and Peripheral", examQuestions: [], learningOutcomes: [
        { id: "geo-region-ireland-1", code: "GEO12", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-ireland-s1", code: "GEO12.1", syllabusRef: "2.2", title: "A Core Irish Region", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-ireland-s2", code: "GEO12.2", syllabusRef: "2.2", title: "A Peripheral Irish Region", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-region-european", number: 13, subject: "geography", title: "European Regions — Core, Peripheral and Complexity of Regions", examQuestions: [], learningOutcomes: [
        { id: "geo-region-european-1", code: "GEO13", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-european-s1", code: "GEO13.1", syllabusRef: "2.2", title: "A Core European Region: the Paris Basin", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-european-s2", code: "GEO13.2", syllabusRef: "2.2", title: "A Peripheral European Region: the Mezzogiorno", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-european-s3", code: "GEO13.3", syllabusRef: "2.3", title: "The complexity of regions (i)", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-european-s4", code: "GEO13.4", syllabusRef: "2.4", title: "The complexity of regions (ii)", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-region-continental", number: 14, subject: "geography", title: "A Continental / Subcontinental Region", examQuestions: [], learningOutcomes: [
        { id: "geo-region-continental-1", code: "GEO14", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-continental-s1", code: "GEO14.1", syllabusRef: "2.2", title: "India", notes: [], keyTerms: [], questions: [] },
        { id: "geo-region-continental-s2", code: "GEO14.2", syllabusRef: "2.2", title: "Brazil", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-economic-development", number: 15, subject: "geography", title: "Economic Development — Measuring Development and the Distribution of Wealth", examQuestions: [], learningOutcomes: [
        { id: "geo-economic-development-1", code: "GEO15", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-development-s1", code: "GEO15.1", syllabusRef: "4.1", title: "Measuring economic development", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-development-s2", code: "GEO15.2", syllabusRef: "4.2", title: "Spatial variations in development", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-development-s3", code: "GEO15.3", syllabusRef: "4.2", title: "Case study of a developing economy", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-development-s4", code: "GEO15.4", syllabusRef: "4.2", title: "Global issues and a justice perspective", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-economic-activities", number: 16, subject: "geography", title: "Primary, Secondary and Tertiary Economic Activities", examQuestions: [], learningOutcomes: [
        { id: "geo-economic-activities-1", code: "GEO16", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-activities-s1", code: "GEO16.1", syllabusRef: "4.2", title: "Case study of a developed economy", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-activities-s2", code: "GEO16.2", syllabusRef: "4.3", title: "The mobility of modern economic activities and factors in their location", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-economic-environment", number: 17, subject: "geography", title: "Economic Activity and Environmental Impact", examQuestions: [], learningOutcomes: [
        { id: "geo-economic-environment-1", code: "GEO17", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-environment-s1", code: "GEO17.1", syllabusRef: "4.5", title: "Renewable and non-renewable resources in the economy", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-environment-s2", code: "GEO17.2", syllabusRef: "4.5", title: "Burning fossil fuels and using alternative energy sources", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-environment-s3", code: "GEO17.3", syllabusRef: "4.5", title: "Environmental pollution", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-environment-s4", code: "GEO17.4", syllabusRef: "4.5", title: "Sustainable economic development", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-environment-s5", code: "GEO17.5", syllabusRef: "4.5", title: "Conflicts between economic interests and environmental interests", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-economic-eu", number: 18, subject: "geography", title: "Ireland and the European Union", examQuestions: [], learningOutcomes: [
        { id: "geo-economic-eu-1", code: "GEO18", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-eu-s1", code: "GEO18.1", syllabusRef: "4.4", title: "EU trading patterns", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-eu-s2", code: "GEO18.2", syllabusRef: "4.4", title: "Irish trading patterns with the EU", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-eu-s3", code: "GEO18.3", syllabusRef: "4.4", title: "How the EU influences the Irish economy", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-economic-globalisation", number: 19, subject: "geography", title: "The Global Economy — Multinationals and Globalisation", examQuestions: [], learningOutcomes: [
        { id: "geo-economic-globalisation-1", code: "GEO19", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-globalisation-s1", code: "GEO19.1", syllabusRef: "4.3", title: "One multinational company (MNC)", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-globalisation-s2", code: "GEO19.2", syllabusRef: "4.3", title: "The MNC and change", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-globalisation-s3", code: "GEO19.3", syllabusRef: "4.3", title: "Patterns in world trade", notes: [], keyTerms: [], questions: [] },
        { id: "geo-economic-globalisation-s4", code: "GEO19.4", syllabusRef: "4.3", title: "How the global economy is organised", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-population-migration", number: 20, subject: "geography", title: "Population Dynamics, Overpopulation and Migration", examQuestions: [], learningOutcomes: [
        { id: "geo-population-migration-1", code: "GEO20", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-population-migration-s1", code: "GEO20.1", syllabusRef: "5.1", title: "Changing population characteristics", notes: [], keyTerms: [], questions: [] },
        { id: "geo-population-migration-s2", code: "GEO20.2", syllabusRef: "5.2", title: "Overpopulation", notes: [], keyTerms: [], questions: [] },
        { id: "geo-population-migration-s3", code: "GEO20.3", syllabusRef: "5.3", title: "Changing migration patterns in Ireland", notes: [], keyTerms: [], questions: [] },
        { id: "geo-population-migration-s4", code: "GEO20.4", syllabusRef: "5.3", title: "Migration policy in Ireland and the EU", notes: [], keyTerms: [], questions: [] },
        { id: "geo-population-migration-s5", code: "GEO20.5", syllabusRef: "5.3", title: "Ethnic, racial and religious issues arising from migration", notes: [], keyTerms: [], questions: [] },
        { id: "geo-population-migration-s6", code: "GEO20.6", syllabusRef: "5.3", title: "Rural-to-urban migration in developed and developing regions", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-urban", number: 21, subject: "geography", title: "Urban Geography — Settlement, Urban Land Use, Planning and Urban Problems", examQuestions: [], learningOutcomes: [
        { id: "geo-urban-1", code: "GEO21", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-urban-s1", code: "GEO21.1", syllabusRef: "5.4", title: "Pre-historic and historic settlement", notes: [], keyTerms: [], questions: [] },
        { id: "geo-urban-s2", code: "GEO21.2", syllabusRef: "5.4", title: "Rural settlement", notes: [], keyTerms: [], questions: [] },
        { id: "geo-urban-s3", code: "GEO21.3", syllabusRef: "5.4", title: "Urban settlement: site, hierarchy, hinterland and central place theory", notes: [], keyTerms: [], questions: [] },
        { id: "geo-urban-s4", code: "GEO21.4", syllabusRef: "5.5", title: "Urban land use and planning", notes: [], keyTerms: [], questions: [] },
        { id: "geo-urban-s5", code: "GEO21.5", syllabusRef: "5.6", title: "Urban problems in developed-world cities", notes: [], keyTerms: [], questions: [] },
        { id: "geo-urban-s6", code: "GEO21.6", syllabusRef: "5.6", title: "Urban planning and renewal", notes: [], keyTerms: [], questions: [] },
        { id: "geo-urban-s7", code: "GEO21.7", syllabusRef: "5.6", title: "Developing-world cities", notes: [], keyTerms: [], questions: [] },
        { id: "geo-urban-s8", code: "GEO21.8", syllabusRef: "5.6", title: "The future of urbanism", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-option-atmosphere-ocean", number: 22, subject: "geography", title: "Option — The Atmosphere-Ocean Environment", examQuestions: [], learningOutcomes: [
        { id: "geo-option-atmosphere-ocean-1", code: "GEO22", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-atmosphere-ocean-s1", code: "GEO22.1", syllabusRef: "9.1", title: "The atmosphere and oceans as linked systems", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-atmosphere-ocean-s2", code: "GEO22.2", syllabusRef: "9.2", title: "Solar energy and its redistribution", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-atmosphere-ocean-s3", code: "GEO22.3", syllabusRef: "9.3", title: "Exchanges of water between oceans and atmosphere", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-atmosphere-ocean-s4", code: "GEO22.4", syllabusRef: "9.4", title: "Atmospheric and oceanic circulation", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-atmosphere-ocean-s5", code: "GEO22.5", syllabusRef: "9.5", title: "Climatic environments and climate change", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-atmosphere-ocean-s6", code: "GEO22.6", syllabusRef: "9.6", title: "Climate and economic development", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-option-culture-identity", number: 23, subject: "geography", title: "Option — Culture and Identity", examQuestions: [], learningOutcomes: [
        { id: "geo-option-culture-identity-1", code: "GEO23", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-culture-identity-s1", code: "GEO23.1", syllabusRef: "8.1", title: "Racial groupings", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-culture-identity-s2", code: "GEO23.2", syllabusRef: "8.1", title: "Language as a cultural indicator", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-culture-identity-s3", code: "GEO23.3", syllabusRef: "8.1", title: "Religion as a cultural indicator", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-culture-identity-s4", code: "GEO23.4", syllabusRef: "8.1", title: "Everyday expressions of culture and identity", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-culture-identity-s5", code: "GEO23.5", syllabusRef: "8.2", title: "Nationality and the nation state", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-culture-identity-s6", code: "GEO23.6", syllabusRef: "8.3", title: "A European regional case study of identity", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-option-geoecology", number: 24, subject: "geography", title: "Option — Geoecology (Soils and Biomes)", examQuestions: [], learningOutcomes: [
        { id: "geo-option-geoecology-1", code: "GEO24", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-geoecology-s1", code: "GEO24.1", syllabusRef: "7.1", title: "Soil composition and characteristics", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-geoecology-s2", code: "GEO24.2", syllabusRef: "7.2", title: "Soil processes and the global pattern of soils", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-geoecology-s3", code: "GEO24.3", syllabusRef: "7.2", title: "Human interference with soils", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-geoecology-s4", code: "GEO24.4", syllabusRef: "7.3", title: "One major biome in detail: hot desert or tropical rainforest", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-geoecology-s5", code: "GEO24.5", syllabusRef: "7.4", title: "Human alteration of biomes", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "geo-option-global-interdependence", number: 25, subject: "geography", title: "Option — Global Interdependence", examQuestions: [], learningOutcomes: [
        { id: "geo-option-global-interdependence-1", code: "GEO25", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-global-interdependence-s1", code: "GEO25.1", syllabusRef: "6.1", title: "Views of development and underdevelopment", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-global-interdependence-s2", code: "GEO25.2", syllabusRef: "6.2", title: "An interdependent global economy", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-global-interdependence-s3", code: "GEO25.3", syllabusRef: "6.3", title: "Empowering people: linking economic growth with human development", notes: [], keyTerms: [], questions: [] },
        { id: "geo-option-global-interdependence-s4", code: "GEO25.4", syllabusRef: "6.4", title: "Sustainable development as a model for the future", notes: [], keyTerms: [], questions: [] }
    ] },
    {
      id: "maths1", number: 1, subject: "maths", title: "Algebra - Cubics",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths1-1", code: "M1.1", title: "Cubic equations — key methods", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths2", number: 2, subject: "maths", title: "Algebra - Expressions & Factorising",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths2-1", code: "M2.1", title: "Algebraic expressions and factorisation", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths3", number: 3, subject: "maths", title: "Algebra - Inequalities",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths3-1", code: "M3.1", title: "Solving inequalities", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths4", number: 4, subject: "maths", title: "Algebra - Quadratics",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths4-1", code: "M4.1", title: "Quadratic equations and the discriminant", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths5", number: 5, subject: "maths", title: "Algebra - Simultaneous Equations",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths5-1", code: "M5.1", title: "Solving simultaneous equations", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths6", number: 6, subject: "maths", title: "Algebra - Solving Equations",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths6-1", code: "M6.1", title: "Solving equations — general methods", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths7", number: 7, subject: "maths", title: "Area & Volume",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths7-1", code: "M7.1", title: "Area and volume formulae", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths8", number: 8, subject: "maths", title: "Co-Ordinate Geometry of the Circle",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths8-1", code: "M8.1", title: "Circle equations and properties", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths9", number: 9, subject: "maths", title: "Co-Ordinate Geometry of the Line",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths9-1", code: "M9.1", title: "Lines — equations and properties", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths10", number: 10, subject: "maths", title: "Complex Numbers",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths10-1", code: "M10.1", title: "Complex numbers — arithmetic and geometry", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths11", number: 11, subject: "maths", title: "Differentiation - Applications",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths11-1", code: "M11.1", title: "Applications of differentiation", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths12", number: 12, subject: "maths", title: "Differentiation - Rules",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths12-1", code: "M12.1", title: "Rules of differentiation", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths13", number: 13, subject: "maths", title: "Financial Maths",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths13-1", code: "M13.1", title: "Financial maths — interest and annuities", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths14", number: 14, subject: "maths", title: "Functions",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths14-1", code: "M14.1", title: "Functions — definitions and operations", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths15", number: 15, subject: "maths", title: "Geometry",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths15-1", code: "M15.1", title: "Geometry theorems and proofs", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths16", number: 16, subject: "maths", title: "Geometry - Constructions & Proofs",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths16-1", code: "M16.1", title: "Geometric constructions", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths17", number: 17, subject: "maths", title: "Indices and Logs",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths17-1", code: "M17.1", title: "Laws of indices and logarithms", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths18", number: 18, subject: "maths", title: "Induction",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths18-1", code: "M18.1", title: "Proof by mathematical induction", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths19", number: 19, subject: "maths", title: "Integration",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths19-1", code: "M19.1", title: "Integration — rules and applications", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths20", number: 20, subject: "maths", title: "Probability",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths20-1", code: "M20.1", title: "Probability — rules and distributions", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths21", number: 21, subject: "maths", title: "Sequences & Series",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths21-1", code: "M21.1", title: "Arithmetic and geometric sequences and series", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths22", number: 22, subject: "maths", title: "Statistics - Descriptive Statistics",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths22-1", code: "M22.1", title: "Descriptive statistics", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths23", number: 23, subject: "maths", title: "Statistics - Inferential Statistics",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths23-1", code: "M23.1", title: "Hypothesis testing and confidence intervals", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths24", number: 24, subject: "maths", title: "Statistics - Z Scores",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths24-1", code: "M24.1", title: "Normal distribution and z-scores", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths25", number: 25, subject: "maths", title: "Trigonometry - Functions & Identities",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths25-1", code: "M25.1", title: "Trig functions, identities and equations", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "maths26", number: 26, subject: "maths", title: "Trigonometry - Triangles",
      examQuestions: [],
      learningOutcomes: [
      { id: "maths26-1", code: "M26.1", title: "Sine rule, cosine rule and area", notes: [], keyTerms: [], questions: [] }
      ],
    },

    /* =================== LC CHEMISTRY HL =================== */
    /* All chemistry chapters are split into the subsections of course-outlines/chemistry.md:
       <chapter>-1 is the chapter review (it keeps the chapter's test questions) and
       <chapter>-s<n> are the outline's subsections, whose notes come from content/chemistry/
       via chemistry-notes.js. `syllabusRef` is the specification reference (NCCA
       specification introduced Sept 2025, first examined June 2027). */
    {
      id: "chem1", number: 1, subject: "chemistry", title: "The Nature of Science",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem1-1", code: "CHEM1", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem1-s1", code: "CHEM1.1", syllabusRef: "U1.1, U1 LA", title: "How science works: ideas and models", notes: [], keyTerms: [], questions: [] },
        { id: "chem1-s2", code: "CHEM1.2", syllabusRef: "U1 LA, U1.2", title: "Science as a global enterprise and researching an issue", notes: [], keyTerms: [], questions: [] },
        { id: "chem1-s3", code: "CHEM1.3", syllabusRef: "U2.1–U2.2, U2.3", title: "Questions, hypotheses and designing investigations", notes: [], keyTerms: [], questions: [] },
        { id: "chem1-s4", code: "CHEM1.4", syllabusRef: "U2 LA, U2.4", title: "Measurement, error and data", notes: [], keyTerms: [], questions: [] },
        { id: "chem1-s5", code: "CHEM1.5", syllabusRef: "U2.5, U2.6", title: "Reflecting, recording and communicating findings", notes: [], keyTerms: [], questions: [] },
        { id: "chem1-s6", code: "CHEM1.6", syllabusRef: "U3.1–U3.2, U3.3", title: "Chemistry in society and the media", notes: [], keyTerms: [], questions: [] },
        { id: "chem1-s7", code: "CHEM1.7", syllabusRef: "U4.1–U4.2, Assessment", title: "Representation and the Chemistry in Practice Investigation", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem2", number: 2, subject: "chemistry", title: "Atomic Structure: The Nuclear Model",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem2-1", code: "CHEM2", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem2-s1", code: "CHEM2.1", syllabusRef: "1.2.1, 1.2 LA", title: "Atomic structure: the nuclear model", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem3", number: 3, subject: "chemistry", title: "Atomic Structure: The Bohr and Orbital Models",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem3-1", code: "CHEM3", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem3-s1", code: "CHEM3.1", syllabusRef: "1.2.2, 1.2.3, 1.2.4, 1.2.5", title: "The orbital model and electronic structure", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem4", number: 4, subject: "chemistry", title: "The Periodic Table: Arrangement of Electrons",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem4-1", code: "CHEM4", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem4-s1", code: "CHEM4.1", syllabusRef: "1.3.1, 1.3.3, 1.3 LA", title: "The periodic table: arrangement and use", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem5", number: 5, subject: "chemistry", title: "Chemical Bonding and Structure",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem5-1", code: "CHEM5", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem5-s1", code: "CHEM5.1", syllabusRef: "2.1.1, 2.1.3, 2.2.5", title: "Bonding, formulae and shapes", notes: [], keyTerms: [], questions: [] },
        { id: "chem5-s2", code: "CHEM5.2", syllabusRef: "2.1.5", title: "Investigation: identifying ions in salts and solutions", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem6", number: 6, subject: "chemistry", title: "Electronegativity and the Continuum of Chemical Bonding",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem6-1", code: "CHEM6", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem6-s1", code: "CHEM6.1", syllabusRef: "2.1.2, 2.1.4, 2.2.1", title: "Bond type and intermolecular forces", notes: [], keyTerms: [], questions: [] },
        { id: "chem6-s2", code: "CHEM6.2", syllabusRef: "2.2.2, 2.2.3, 2.2.4", title: "Polarity, shape and physical properties", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem7", number: 7, subject: "chemistry", title: "Families and Trends in the Periodic Table",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem7-1", code: "CHEM7", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem7-s1", code: "CHEM7.1", syllabusRef: "1.3.2, 1.3.4, 1.3.5", title: "Families and trends in the periodic table", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem8", number: 8, subject: "chemistry", title: "The Mole: The Chemist's Counting Unit",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem8-1", code: "CHEM8", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem8-s1", code: "CHEM8.1", syllabusRef: "1.4.1, 1.4.2, 1.4.3, 1.4.4", title: "The mole and molar volume", notes: [], keyTerms: [], questions: [] },
        { id: "chem8-s2", code: "CHEM8.2", syllabusRef: "1.4.5, 1.4.6", title: "Solutions and concentration", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem9", number: 9, subject: "chemistry", title: "Kinetic Theory of Matter and Behaviour of Gases",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem9-1", code: "CHEM9", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem9-s1", code: "CHEM9.1", syllabusRef: "1.1 LA, 1.1.1", title: "The kinetic theory and its evidence", notes: [], keyTerms: [], questions: [] },
        { id: "chem9-s2", code: "CHEM9.2", syllabusRef: "1.1.2, 1.1.3", title: "Using the kinetic theory: separation techniques", notes: [], keyTerms: [], questions: [] },
        { id: "chem9-s3", code: "CHEM9.3", syllabusRef: "2.3.1, 2.3.2", title: "Gas laws and the ideal gas equation", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem10", number: 10, subject: "chemistry", title: "Law of Conservation of Mass: Introducing Stoichiometry",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem10-1", code: "CHEM10", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem10-s1", code: "CHEM10.1", syllabusRef: "1.1.4, 1.1.5", title: "Physical and chemical change", notes: [], keyTerms: [], questions: [] },
        { id: "chem10-s2", code: "CHEM10.2", syllabusRef: "1.4.7", title: "Formulae and balancing equations", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem11", number: 11, subject: "chemistry", title: "Acids and Bases",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem11-1", code: "CHEM11", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem11-s1", code: "CHEM11.1", syllabusRef: "3.4.1, 3.4.2", title: "Acids, bases and their reactions", notes: [], keyTerms: [], questions: [] },
        { id: "chem11-s2", code: "CHEM11.2", syllabusRef: "3.4.3, 3.4.4, 3.4.7", title: "Acid–base theories and strength", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem12", number: 12, subject: "chemistry", title: "Volumetric Analysis: Acid–Base",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem12-1", code: "CHEM12", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem12-s1", code: "CHEM12.1", syllabusRef: "4.1.1, 4.1.2", title: "Standard solutions and acid–base titrations", notes: [], keyTerms: [], questions: [] },
        { id: "chem12-s2", code: "CHEM12.2", syllabusRef: "4.1.3, 4.1.4, 4.1.5", title: "Titration curves, indicators and vinegar", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem13", number: 13, subject: "chemistry", title: "Acid–Base Volumetric Exam-Style Questions",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem13-1", code: "CHEM13", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem13-s1", code: "CHEM13.1", syllabusRef: "4.1.7", title: "Acid–base volumetric problems", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem14", number: 14, subject: "chemistry", title: "Oxidation and Reduction",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem14-1", code: "CHEM14", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem14-s1", code: "CHEM14.1", syllabusRef: "3.5.1", title: "Oxidation and reduction", notes: [], keyTerms: [], questions: [] },
        { id: "chem14-s2", code: "CHEM14.2", syllabusRef: "3.5.2, 3.5.3", title: "Balancing redox equations and the electrochemical series", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem15", number: 15, subject: "chemistry", title: "Volumetric Analysis: Oxidation-Reduction",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem15-1", code: "CHEM15", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem15-s1", code: "CHEM15.1", syllabusRef: "4.1.2, 4.1.6", title: "Redox titrations and iron tablets", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem16", number: 16, subject: "chemistry", title: "Oxidation–Reduction Volumetric Exam-Style Questions",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem16-1", code: "CHEM16", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem16-s1", code: "CHEM16.1", syllabusRef: "4.1.7", title: "Redox volumetric problems", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem17", number: 17, subject: "chemistry", title: "Rates of Reaction",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem17-1", code: "CHEM17", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem17-s1", code: "CHEM17.1", syllabusRef: "3.2.1, 3.2.2", title: "Rate of reaction and collision theory", notes: [], keyTerms: [], questions: [] },
        { id: "chem17-s2", code: "CHEM17.2", syllabusRef: "3.2.3", title: "Investigation: factors affecting rate", notes: [], keyTerms: [], questions: [] },
        { id: "chem17-s3", code: "CHEM17.3", syllabusRef: "3.2.4, 3.2.5", title: "Catalysis", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem18", number: 18, subject: "chemistry", title: "Chemical Equilibrium",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem18-1", code: "CHEM18", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem18-s1", code: "CHEM18.1", syllabusRef: "3.3.1, 3.3.2, 3.3.3", title: "Dynamic equilibrium and Kc", notes: [], keyTerms: [], questions: [] },
        { id: "chem18-s2", code: "CHEM18.2", syllabusRef: "3.3.4, 3.3.5", title: "Le Châtelier's principle", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem19", number: 19, subject: "chemistry", title: "pH and Indicators",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem19-1", code: "CHEM19", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem19-s1", code: "CHEM19.1", syllabusRef: "3.4.5, 3.4.6", title: "Self-ionisation of water and pH", notes: [], keyTerms: [], questions: [] },
        { id: "chem19-s2", code: "CHEM19.2", syllabusRef: "3.4.8, 3.4.9, 3.4.10", title: "pH calculations and dissociation constants", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem20", number: 20, subject: "chemistry", title: "Environmental Chemistry",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem20-1", code: "CHEM20", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem20-s1", code: "CHEM20.1", syllabusRef: "4.3.1, 4.3.2", title: "The greenhouse effect", notes: [], keyTerms: [], questions: [] },
        { id: "chem20-s2", code: "CHEM20.2", syllabusRef: "4.3.3", title: "Water contamination", notes: [], keyTerms: [], questions: [] },
        { id: "chem20-s3", code: "CHEM20.3", syllabusRef: "4.3.4", title: "Treating drinking water", notes: [], keyTerms: [], questions: [] },
        { id: "chem20-s4", code: "CHEM20.4", syllabusRef: "4.3.5", title: "The lithium-ion cell", notes: [], keyTerms: [], questions: [] },
        { id: "chem20-s5", code: "CHEM20.5", syllabusRef: "4.3.8", title: "Researching chemistry", notes: [], keyTerms: [], questions: [] }
      ],
    },
    {
      id: "chem21", number: 21, subject: "chemistry", title: "Thermochemistry",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem21-1", code: "CHEM21", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem21-s1", code: "CHEM21.1", syllabusRef: "3.1.1, 3.1.2", title: "Energy changes in reactions", notes: [], keyTerms: [], questions: [] },
        { id: "chem21-s2", code: "CHEM21.2", syllabusRef: "3.1.3, 3.1.4", title: "Calculating ΔH and the heat of neutralisation", notes: [], keyTerms: [], questions: [] },
        { id: "chem21-s3", code: "CHEM21.3", syllabusRef: "3.1.5", title: "ΔH from bond enthalpies", notes: [], keyTerms: [], questions: [] },
        { id: "chem21-s4", code: "CHEM21.4", syllabusRef: "3.1.6", title: "Hess's law", notes: [], keyTerms: [], questions: [] },
        { id: "chem21-s5", code: "CHEM21.5", syllabusRef: "3.1.7, 3.1.8", title: "Combustion and heats of combustion", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem22", number: 22, subject: "chemistry", title: "Electrochemistry",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem22-1", code: "CHEM22", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem22-s1", code: "CHEM22.1", syllabusRef: "3.5.4, 3.5.5, 3.5.6", title: "Galvanic and electrolytic cells", notes: [], keyTerms: [], questions: [] },
        { id: "chem22-s2", code: "CHEM22.2", syllabusRef: "3.5.7, 3.5.8, 3.5.9", title: "Fuel cells and sustainability", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem23", number: 23, subject: "chemistry", title: "Allotropes of Carbon. Hydrocarbons",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem23-1", code: "CHEM23", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem23-s1", code: "CHEM23.1", syllabusRef: "2.4.1, 2.4.2", title: "Hydrocarbons: sources, uses and impact", notes: [], keyTerms: [], questions: [] },
        { id: "chem23-s2", code: "CHEM23.2", syllabusRef: "2.4.3", title: "Investigation: preparing ethene", notes: [], keyTerms: [], questions: [] },
        { id: "chem23-s3", code: "CHEM23.3", syllabusRef: "2.4.4, 2.4.5, 2.4.6", title: "Groups of hydrocarbons and their properties", notes: [], keyTerms: [], questions: [] },
        { id: "chem23-s4", code: "CHEM23.4", syllabusRef: "2.4.7, 2.4.8, 2.4.9", title: "Shapes, bonding and isomerism", notes: [], keyTerms: [], questions: [] },
        { id: "chem23-s5", code: "CHEM23.5", syllabusRef: "4.3.6, 4.3.7", title: "Allotropes of carbon and their uses", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem24", number: 24, subject: "chemistry", title: "More Families of Organic Compounds",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem24-1", code: "CHEM24", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem24-s1", code: "CHEM24.1", syllabusRef: "4.2.2, 4.2.3", title: "Functional groups, naming and representation", notes: [], keyTerms: [], questions: [] },
        { id: "chem24-s2", code: "CHEM24.2", syllabusRef: "4.2.5, 4.2.12", title: "Physical properties and acidity", notes: [], keyTerms: [], questions: [] },
        { id: "chem24-s3", code: "CHEM24.3", syllabusRef: "4.2.1, 4.2.15", title: "Organic products and pharmaceuticals", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem25", number: 25, subject: "chemistry", title: "Reactions of Organic Compounds",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem25-1", code: "CHEM25", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem25-s1", code: "CHEM25.1", syllabusRef: "4.2.6, 4.2.16", title: "Types of organic reaction and addition polymers", notes: [], keyTerms: [], questions: [] },
        { id: "chem25-s2", code: "CHEM25.2", syllabusRef: "4.2.4, 4.2.7, 4.2.8", title: "Tests, reaction schemes and preparing an ester", notes: [], keyTerms: [], questions: [] },
        { id: "chem25-s3", code: "CHEM25.3", syllabusRef: "4.2.9", title: "Investigation: synthesising benzoic acid", notes: [], keyTerms: [], questions: [] },
        { id: "chem25-s4", code: "CHEM25.4", syllabusRef: "4.2.10", title: "Reaction mechanisms", notes: [], keyTerms: [], questions: [] },
        { id: "chem25-s5", code: "CHEM25.5", syllabusRef: "4.2.11", title: "Redox and acid–base reactions of organic compounds", notes: [], keyTerms: [], questions: [] },
        { id: "chem25-s6", code: "CHEM25.6", syllabusRef: "4.2.13, 4.2.14", title: "Surfactants and soap", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "chem26", number: 26, subject: "chemistry", title: "Stoichiometry: Limiting Reactants and Percentage Yield",
      examQuestions: [],
      learningOutcomes: [
        { id: "chem26-1", code: "CHEM26", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "chem26-s1", code: "CHEM26.1", syllabusRef: "1.4.7", title: "Quantitative problems from balanced equations", notes: [], keyTerms: [], questions: [] },
        { id: "chem26-s2", code: "CHEM26.2", syllabusRef: "1.4.7", title: "Theoretical, actual and percentage yield", notes: [], keyTerms: [], questions: [] },
        { id: "chem26-s3", code: "CHEM26.3", syllabusRef: "1.4.7", title: "Limiting reagents", notes: [], keyTerms: [], questions: [] }
      ],
    },

    // ── History ────────────────────────────────────────────────────────────────
    { id: "hist-ire1", number: 1,  subject: "history", title: "Ireland T1 — Ireland and the Union, 1815-1870",                              examQuestions: [], learningOutcomes: [
        { id: "hist-ire1-1", code: "Ire.1", title: "Chapter review",                              notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire1-s1", code: "Ire.1.1", syllabusRef: "I1 P; P-CS", title: "The government of Ireland under the Union and the campaign for Catholic Emancipation, 1815–1829", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire1-s2", code: "Ire.1.2", syllabusRef: "I1 P", title: "O'Connell after 1829, the Tithe War, the Poor Law and Young Ireland, 1830–1848", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire1-s3", code: "Ire.1.3", syllabusRef: "I1 S; P", title: "The Irish countryside, economic crisis and the Great Famine: causes, course and government responses, 1815–1850", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire1-s4", code: "Ire.1.4", syllabusRef: "I1 S-CS", title: "Private responses to Famine and the Famine's impact", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire1-s5", code: "Ire.1.5", syllabusRef: "I1 S", title: "Post-Famine Ireland: economy and society, 1850–1870", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire1-s6", code: "Ire.1.6", syllabusRef: "I1 P", title: "Electoral reform, sectarianism in politics, Fenianism and Liberal reforms, 1850–1870", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire1-s7", code: "Ire.1.7", syllabusRef: "I1 C; C-CS", title: "Culture, religion and science: identities, the Synod of Thurles, the creative arts and science", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hist-ire2", number: 2,  subject: "history", title: "Ireland T2 — Movements for political and social reform, 1870-1914",          examQuestions: [], learningOutcomes: [
        { id: "hist-ire2-1", code: "Ire.2", title: "Chapter review",          notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire2-s1", code: "Ire.2.1", syllabusRef: "I2 P", title: "The Home Rule movement: origins, Butt and the rise of Parnell, 1870–1885", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire2-s2", code: "Ire.2.2", syllabusRef: "I2 S", title: "Land agitation and land reform, 1870–1914", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire2-s3", code: "Ire.2.3", syllabusRef: "I2 P-CS", title: "Case study: the elections of 1885 and 1886 — issues and outcomes", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire2-s4", code: "Ire.2.4", syllabusRef: "I2 P", title: "Parnell's fall, Redmond's leadership and Home Rule's rivals, 1886–1914", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire2-s5", code: "Ire.2.5", syllabusRef: "I2 P; S", title: "Unionism and the Ulster Question, 1870–1914", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire2-s6", code: "Ire.2.6", syllabusRef: "I2 P; S", title: "The suffrage movement and educational reforms", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire2-s7", code: "Ire.2.7", syllabusRef: "I2 S; S-CS", title: "Unionisation of the working classes and the Dublin strike and lockout, 1913", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire2-s8", code: "Ire.2.8", syllabusRef: "I2 S", title: "The co-operative movement and industrial Belfast: the shipyards", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire2-s9", code: "Ire.2.9", syllabusRef: "I2 C-CS", title: "Case study: the GAA to 1891", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire2-s10", code: "Ire.2.10", syllabusRef: "I2 C", title: "Cultural revivals and the consolidation of Catholic identity", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire2-s11", code: "Ire.2.11", syllabusRef: "Part I A–B, pp. 8–10, 15; Guidelines pp. 12–13, 24–32", title: "Working with evidence: history, the historian and the documents-based question", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hist-ire3", number: 3,  subject: "history", title: "Ireland T3 — The pursuit of sovereignty and the impact of partition, 1912-1949", examQuestions: [], learningOutcomes: [
        { id: "hist-ire3-1", code: "Ire.3", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire3-s1", code: "Ire.3.1", syllabusRef: "I3 P", title: "The Home Rule Bill, World War I and the 1916 Rising, 1912–1916", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire3-s2", code: "Ire.3.2", syllabusRef: "I3 P", title: "The second Sinn Féin, the 1918 election and the War of Independence, 1917–1921", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire3-s3", code: "Ire.3.3", syllabusRef: "I3 P; S", title: "Partition and Northern Ireland under the Unionist Party, 1912–1949", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire3-s4", code: "Ire.3.4", syllabusRef: "I3 P-CS", title: "Case study: the Treaty negotiations, October–December 1921", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire3-s5", code: "Ire.3.5", syllabusRef: "I3 P", title: "The Civil War, state building and the consolidation of democracy, 1922–1932", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire3-s6", code: "Ire.3.6", syllabusRef: "I3 P", title: "De Valera in power, Anglo-Irish relations and from Free State to Republic, 1932–1949", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire3-s7", code: "Ire.3.7", syllabusRef: "I3 S", title: "Economy and society: world crisis and from free trade to protectionism, 1922–1945", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire3-s8", code: "Ire.3.8", syllabusRef: "I3 P; S", title: "The impact of World War II on independent Ireland", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire3-s9", code: "Ire.3.9", syllabusRef: "I3 P; S-CS", title: "Northern Ireland during World War II and case study: Belfast during World War II", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire3-s10", code: "Ire.3.10", syllabusRef: "I3 C", title: "State and culture, North and South: language, religion, education and cultural identity, 1920–1949", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire3-s11", code: "Ire.3.11", syllabusRef: "I3 C-CS", title: "Case study: the Eucharistic Congress, 1932", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hist-ire4", number: 4,  subject: "history", title: "Ireland T4 — The Irish diaspora, 1840-1966",                                 examQuestions: [], learningOutcomes: [
        { id: "hist-ire4-1", code: "Ire.4", title: "Chapter review",                                 notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire4-s1", code: "Ire.4.1", syllabusRef: "I4 S; S-CS", title: "Emigration before and during the Famine, 1840–1855, and case study: Grosse Isle", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire4-s2", code: "Ire.4.2", syllabusRef: "I4 S", title: "Emigration, 1855–1914 and 1920–1966; restriction and regulation after 1920", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire4-s3", code: "Ire.4.3", syllabusRef: "I4 P", title: "The Irish in the USA and Britain: anti-Irish sentiment and political participation", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire4-s4", code: "Ire.4.4", syllabusRef: "I4 P", title: "Irish nationalism and Ulster Unionism as international forces", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire4-s5", code: "Ire.4.5", syllabusRef: "I4 P-CS", title: "Case study: de Valera in America, June 1919–December 1920", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire4-s6", code: "Ire.4.6", syllabusRef: "I4 C", title: "The Catholic Church, the GAA, Protestant churches and the Orange Order abroad", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire4-s7", code: "Ire.4.7", syllabusRef: "I4 C; C-CS", title: "Irish missionaries in Africa and Asia; case study: the Holy Ghost mission to Nigeria, 1945–1966", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire4-s8", code: "Ire.4.8", syllabusRef: "I4 C", title: "Images of Ireland: film, music, tourism and heritage, and John F. Kennedy", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hist-ire5", number: 5,  subject: "history", title: "Ireland T5 — Politics and society in Northern Ireland, 1949-1993",            examQuestions: [], learningOutcomes: [
        { id: "hist-ire5-1", code: "Ire.5", title: "Chapter review",            notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire5-s1", code: "Ire.5.1", syllabusRef: "I5 P; S", title: "Brookeborough's Northern Ireland and the welfare state, 1949–1963", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire5-s2", code: "Ire.5.2", syllabusRef: "I5 P", title: "O'Neill and the Civil Rights movement, 1963–1969", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire5-s3", code: "Ire.5.3", syllabusRef: "I5 S-CS", title: "Case study: the Coleraine University controversy", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire5-s4", code: "Ire.5.4", syllabusRef: "I5 P", title: "The outbreak of the Troubles: from 1969 to Direct Rule, 1972", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire5-s5", code: "Ire.5.5", syllabusRef: "I5 P-CS", title: "Case study: the Sunningdale Agreement and the power-sharing executive, 1973–1974", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire5-s6", code: "Ire.5.6", syllabusRef: "I5 P", title: "Direct Rule and the search for a settlement, 1974–1993", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire5-s7", code: "Ire.5.7", syllabusRef: "I5 P", title: "Republican and Loyalist terrorism and the Republic's responses to the Troubles, 1969–1993", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire5-s8", code: "Ire.5.8", syllabusRef: "I5 S", title: "The impact of the Troubles on the economy and society", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire5-s9", code: "Ire.5.9", syllabusRef: "I5 C", title: "Religious affiliation, cultural identity, ecumenism and cultural responses to the Troubles", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire5-s10", code: "Ire.5.10", syllabusRef: "I5 C-CS", title: "Case study: the Apprentice Boys of Derry", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hist-ire6", number: 6,  subject: "history", title: "Ireland T6 — Government, economy and society in the Republic, 1949-1989",     examQuestions: [], learningOutcomes: [
        { id: "hist-ire6-1", code: "Ire.6", title: "Chapter review",     notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire6-s1", code: "Ire.6.1", syllabusRef: "I6 P", title: "Alternating governments and their economic and social policies, 1948–1959", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire6-s2", code: "Ire.6.2", syllabusRef: "I6 P; P-CS", title: "Economic planning and the move to free trade; case study: the First Programme for Economic Expansion, 1958–1963", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire6-s3", code: "Ire.6.3", syllabusRef: "I6 P; S", title: "Changes in education, health and social welfare provision", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire6-s4", code: "Ire.6.4", syllabusRef: "I6 P", title: "Economic and social challenges of the 1970s and 1980s: Lynch, Haughey and FitzGerald", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire6-s5", code: "Ire.6.5", syllabusRef: "I6 P", title: "Anglo-Irish relations, 1949–1989", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire6-s6", code: "Ire.6.6", syllabusRef: "I6 P", title: "Increasing international involvement: the UN and the EEC", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire6-s7", code: "Ire.6.7", syllabusRef: "I6 S; S-CS", title: "The impact of EEC membership; case study: the impact of the EEC on fisheries", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire6-s8", code: "Ire.6.8", syllabusRef: "I6 S", title: "Demographic and social change: the status of women and social change, 1949–1989", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire6-s9", code: "Ire.6.9", syllabusRef: "I6 C", title: "Culture and religion: the Irish language, Vatican II and the communications revolution", notes: [], keyTerms: [], questions: [] },
        { id: "hist-ire6-s10", code: "Ire.6.10", syllabusRef: "I6 C-CS", title: "Case study: the impact of RTÉ, 1962–1972", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hist-eur1", number: 7,  subject: "history", title: "Europe T1 — Nationalism and state formation in Europe, 1815-1871",            examQuestions: [], learningOutcomes: [
        { id: "hist-eur1-1", code: "Eur.1", title: "Chapter review",            notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur1-s1", code: "Eur.1.1", syllabusRef: "E1 P", title: "The Vienna settlement and the system of Metternich under attack, 1815–1848", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur1-s2", code: "Eur.1.2", syllabusRef: "E1 P-CS", title: "Case study: the 1848 Revolution in Germany", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur1-s3", code: "Eur.1.3", syllabusRef: "E1 P", title: "The Germanic lands from Confederation to Empire, 1850–1871", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur1-s4", code: "Eur.1.4", syllabusRef: "E1 P", title: "Italy moves towards unity, 1815–1871", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur1-s5", code: "Eur.1.5", syllabusRef: "E1 P; S", title: "Autocracy in the East: Balkan nationalism (Greece and Serbia) and serfdom in Russia", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur1-s6", code: "Eur.1.6", syllabusRef: "E1 P", title: "The State in France: monarchy, republic and Empire, 1815–1871", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur1-s7", code: "Eur.1.7", syllabusRef: "E1 S", title: "The changing economy and society: agriculture, industrialisation, urban growth and education", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur1-s8", code: "Eur.1.8", syllabusRef: "E1 S", title: "Responses to industrial society: trade unionism, socialism, Chartism, mass politics and Peel", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur1-s9", code: "Eur.1.9", syllabusRef: "E1 S-CS", title: "Case study: Robert Owen's model village at New Lanark", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur1-s10", code: "Eur.1.10", syllabusRef: "E1 C; C-CS", title: "Case study: Haussmann's Paris, and city planning", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur1-s11", code: "Eur.1.11", syllabusRef: "E1 C", title: "Cultural nationalism, the churches and social change, and developments in science", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hist-eur2", number: 8,  subject: "history", title: "Europe T2 — Nation states and international tensions, 1871-1920",             examQuestions: [], learningOutcomes: [
        { id: "hist-eur2-1", code: "Eur.2", title: "Chapter review",             notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur2-s1", code: "Eur.2.1", syllabusRef: "E2 P", title: "The Second Reich, Bismarck's foreign policy and the changing balance of power, 1871–1890", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur2-s2", code: "Eur.2.2", syllabusRef: "E2 P", title: "The structures of European diplomacy, the New Imperialism and colonial rivalries", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur2-s3", code: "Eur.2.3", syllabusRef: "E2 P; P-CS", title: "Wilhelm II and Weltpolitik; case study: the naval policy of Wilhelm II", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur2-s4", code: "Eur.2.4", syllabusRef: "E2 P", title: "Serbia, the Second International and the outbreak of war in 1914", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur2-s5", code: "Eur.2.5", syllabusRef: "E2 P", title: "The conduct of war, 1914–1918", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur2-s6", code: "Eur.2.6", syllabusRef: "E2 P", title: "War and revolution in Germany, and the Peace Settlement, 1918–1920", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur2-s7", code: "Eur.2.7", syllabusRef: "E2 S", title: "Economic growth and social tensions: industrialisation in Germany and the Krupp family", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur2-s8", code: "Eur.2.8", syllabusRef: "E2 S; P", title: "Industrialisation, economic crisis and revolution in Tsarist Russia, 1871–1920", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur2-s9", code: "Eur.2.9", syllabusRef: "E2 S; S-CS", title: "The impact of war on society and economy; case study: women in the workforce during World War I", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur2-s10", code: "Eur.2.10", syllabusRef: "E2 C", title: "Culture and religion: national identity, the literature of WWI, church–state tensions and anti-Semitism", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur2-s11", code: "Eur.2.11", syllabusRef: "E2 C; C-CS", title: "Science, technology and medicine; case study: the invention and early history of the motor car", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hist-eur3", number: 9,  subject: "history", title: "Europe T3 — Dictatorship and democracy in Europe, 1920-1945",                 examQuestions: [], learningOutcomes: [
        { id: "hist-eur3-1", code: "Eur.3", title: "Chapter review",                 notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s1", code: "Eur.3.1", syllabusRef: "E3 P", title: "Origins and growth of the fascist regimes: Mussolini's Italy", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s2", code: "Eur.3.2", syllabusRef: "E3 P; S", title: "Weimar Germany and the rise of Hitler, 1920–1933", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s3", code: "Eur.3.3", syllabusRef: "E3 P", title: "The Nazi state in peace, 1933–1939, and Hitler's foreign policy", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s4", code: "Eur.3.4", syllabusRef: "E3 P; S", title: "Communism in Russia: Lenin, Stalin and the Soviet alternative", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s5", code: "Eur.3.5", syllabusRef: "E3 P-CS", title: "Case study: Stalin's show trials", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s6", code: "Eur.3.6", syllabusRef: "E3 P", title: "France: the Third Republic, 1920–1940, and the Vichy state", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s7", code: "Eur.3.7", syllabusRef: "E3 S", title: "Economic and social problems of inter-war Britain, and Keynes", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s8", code: "Eur.3.8", syllabusRef: "E3 S-CS", title: "Case study: the Jarrow March, October 1936", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s9", code: "Eur.3.9", syllabusRef: "E3 P; C", title: "The Second World War: blitzkrieg, wartime alliances, the technology of warfare and Churchill", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s10", code: "Eur.3.10", syllabusRef: "E3 S", title: "Society during World War II: the Home Front, rationing, evacuees, refugees, collaboration and resistance", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s11", code: "Eur.3.11", syllabusRef: "E3 S", title: "Anti-Semitism and the Holocaust", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s12", code: "Eur.3.12", syllabusRef: "E3 C; C-CS", title: "Nazi propaganda; case study: the Nuremberg Rallies", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur3-s13", code: "Eur.3.13", syllabusRef: "E3 C", title: "Church–state relations under Mussolini and Hitler; Anglo-American popular culture: radio and cinema", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hist-eur4", number: 10, subject: "history", title: "Europe T4 — Division and realignment in Europe, 1945-1992",                   examQuestions: [], learningOutcomes: [
        { id: "hist-eur4-1", code: "Eur.4", title: "Chapter review",                   notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s1", code: "Eur.4.1", syllabusRef: "E4 P", title: "Origins of the Cold War, the division of Germany and the Sovietisation of Eastern Europe, 1945–1949", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s2", code: "Eur.4.2", syllabusRef: "E4 P", title: "The main crises of the Cold War, Khrushchev and détente", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s3", code: "Eur.4.3", syllabusRef: "E4 P-CS", title: "Case study: the Hungarian Uprising, 1956", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s4", code: "Eur.4.4", syllabusRef: "E4 P", title: "Reform movements in Eastern Europe, the collapse of the Soviet Union, and fragmentation and realignment, 1953–1992", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s5", code: "Eur.4.5", syllabusRef: "E4 P", title: "Moves towards European unity and the EEC, 1945–1992", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s6", code: "Eur.4.6", syllabusRef: "E4 S", title: "The Western economies, 1945–1973: growth, Marshall Aid, free trade, immigration and the welfare state", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s7", code: "Eur.4.7", syllabusRef: "E4 S; S-CS", title: "Case study: the Oil Crisis, 1973, and the Western economies, 1973–1990; Margaret Thatcher", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s8", code: "Eur.4.8", syllabusRef: "E4 S", title: "The communist economies: problems and outcomes", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s9", code: "Eur.4.9", syllabusRef: "E4 S", title: "Marriage, the family and the changing role of women; affluence, leisure time and the consumer society", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s10", code: "Eur.4.10", syllabusRef: "E4 C", title: "Literature and social criticism, East and West; changing patterns in religious observance", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s11", code: "Eur.4.11", syllabusRef: "E4 C-CS", title: "Case study: the Second Vatican Council", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s12", code: "Eur.4.12", syllabusRef: "E4 C", title: "Youth and popular culture (including sport) and the mass media", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur4-s13", code: "Eur.4.13", syllabusRef: "E4 C", title: "The impact of advances in the biological sciences, nuclear power and the computer", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hist-eur5", number: 11, subject: "history", title: "Europe T5 — European retreat from empire and the aftermath, 1945-1990",       examQuestions: [], learningOutcomes: [
        { id: "hist-eur5-1", code: "Eur.5", title: "Chapter review",       notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur5-s1", code: "Eur.5.1", syllabusRef: "E5 P; P-CS", title: "World War II and Asia; case study: British withdrawal from India, 1945–1947", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur5-s2", code: "Eur.5.2", syllabusRef: "E5 P", title: "Independence struggles in Indochina and the East Indies", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur5-s3", code: "Eur.5.3", syllabusRef: "E5 P", title: "British withdrawal from Palestine, the origins of the Arab–Israeli conflict and the Suez Crisis, 1956", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur5-s4", code: "Eur.5.4", syllabusRef: "E5 P", title: "Africa and the \"winds of change\": Algeria and de Gaulle", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur5-s5", code: "Eur.5.5", syllabusRef: "E5 P", title: "Africa: Nigeria, the Congo, Tanzania and Angola", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur5-s6", code: "Eur.5.6", syllabusRef: "E5 S-CS", title: "Case study: the secession of Katanga, 1960–1965", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur5-s7", code: "Eur.5.7", syllabusRef: "E5 S", title: "Economic consequences of decolonisation: the Lomé Conventions, trade, aid and famine, and Nyerere's ujamaa", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur5-s8", code: "Eur.5.8", syllabusRef: "E5 S; C", title: "Immigration patterns and policies in Britain and France; multi-racial Britain", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur5-s9", code: "Eur.5.9", syllabusRef: "E5 C-CS", title: "Case study: race relations in France in the 1980s", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur5-s10", code: "Eur.5.10", syllabusRef: "E5 C", title: "Culture and religion: indigenous and colonial culture, Islam and Christianity, English as a world language and post-colonial literature", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hist-eur6", number: 12, subject: "history", title: "Europe T6 — The United States and the world, 1945-1989",                      examQuestions: [], learningOutcomes: [
        { id: "hist-eur6-1", code: "Eur.6", title: "Chapter review",                      notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s1", code: "Eur.6.1", syllabusRef: "E6 P", title: "US politics: structures and tensions, and the Presidency from Roosevelt to Reagan", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s2", code: "Eur.6.2", syllabusRef: "E6 P", title: "US foreign policy, 1945–1972: Berlin, Korea, Cuba and Vietnam", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s3", code: "Eur.6.3", syllabusRef: "E6 P-CS", title: "Case study: Lyndon Johnson and Vietnam, 1963–1968", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s4", code: "Eur.6.4", syllabusRef: "E6 P", title: "Domestic factors in US foreign policy: McCarthyism, the anti-war movement and race relations", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s5", code: "Eur.6.5", syllabusRef: "E6 P", title: "The decline of Cold War certainties, 1973–1989: withdrawal from Vietnam, détente, SALT and Star Wars", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s6", code: "Eur.6.6", syllabusRef: "E6 S", title: "The US economy, 1945–1968: sources of the boom and the multinational corporation", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s7", code: "Eur.6.7", syllabusRef: "E6 S", title: "The US economy, 1968–1989: Vietnam, the federal deficit, recession and international competition", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s8", code: "Eur.6.8", syllabusRef: "E6 S", title: "Demographic growth and affluence: consumerism, leisure, work, women and the family", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s9", code: "Eur.6.9", syllabusRef: "E6 S", title: "Troubled affluence: racial conflict and the civil rights movement, urban poverty, drugs and crime", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s10", code: "Eur.6.10", syllabusRef: "E6 S-CS", title: "Case study: the Montgomery bus boycott, 1956", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s11", code: "Eur.6.11", syllabusRef: "E6 C", title: "Culture: consensus and its collapse — Hollywood, the red scare, youth culture, counter-culture and multiculturalism", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s12", code: "Eur.6.12", syllabusRef: "E6 C", title: "Religion, the mass media and mass higher education in modern American culture", notes: [], keyTerms: [], questions: [] },
        { id: "hist-eur6-s13", code: "Eur.6.13", syllabusRef: "E6 C; C-CS", title: "Advances in military, space and information technology; case study: the Moon landing, 1969", notes: [], keyTerms: [], questions: [] }
    ] },

    // ── Home Economics ─────────────────────────────────────────────────────────
    // Chapters follow course-outlines/homeeconomics.md: <id>-1 is the chapter review (test
    // questions, generated notes); <id>-s<n> are the syllabus subsections notes are written for.
    { id: "hom-proteins", number: 1, subject: "home-economics", title: "Proteins and Amino Acids", examQuestions: [], learningOutcomes: [
        { id: "hom-proteins-1", code: "HOM1", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-proteins-s1", code: "HOM1.1", syllabusRef: "1.1.2", title: "Composition and amino acids", notes: [], keyTerms: [], questions: [] },
        { id: "hom-proteins-s2", code: "HOM1.2", syllabusRef: "1.1.2", title: "Structure", notes: [], keyTerms: [], questions: [] },
        { id: "hom-proteins-s3", code: "HOM1.3", syllabusRef: "1.1.2", title: "Classification", notes: [], keyTerms: [], questions: [] },
        { id: "hom-proteins-s4", code: "HOM1.4", syllabusRef: "1.1.2", title: "Sources", notes: [], keyTerms: [], questions: [] },
        { id: "hom-proteins-s5", code: "HOM1.5", syllabusRef: "1.1.2", title: "Properties", notes: [], keyTerms: [], questions: [] },
        { id: "hom-proteins-s6", code: "HOM1.6", syllabusRef: "1.1.2", title: "Biological functions", notes: [], keyTerms: [], questions: [] },
        { id: "hom-proteins-s7", code: "HOM1.7", syllabusRef: "1.1.2", title: "Biological value", notes: [], keyTerms: [], questions: [] },
        { id: "hom-proteins-s8", code: "HOM1.8", syllabusRef: "1.1.2", title: "Energy value", notes: [], keyTerms: [], questions: [] },
        { id: "hom-proteins-s9", code: "HOM1.9", syllabusRef: "1.3.2", title: "Alternative (novel) protein foods", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-carbohydrates", number: 2, subject: "home-economics", title: "Carbohydrates and Dietary Fibre", examQuestions: [], learningOutcomes: [
        { id: "hom-carbohydrates-1", code: "HOM2", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-carbohydrates-s1", code: "HOM2.1", syllabusRef: "1.1.3", title: "Formation of carbohydrates in plants", notes: [], keyTerms: [], questions: [] },
        { id: "hom-carbohydrates-s2", code: "HOM2.2", syllabusRef: "1.1.3", title: "Composition, structure and classification", notes: [], keyTerms: [], questions: [] },
        { id: "hom-carbohydrates-s3", code: "HOM2.3", syllabusRef: "1.1.3", title: "Sources", notes: [], keyTerms: [], questions: [] },
        { id: "hom-carbohydrates-s4", code: "HOM2.4", syllabusRef: "1.1.3", title: "Properties", notes: [], keyTerms: [], questions: [] },
        { id: "hom-carbohydrates-s5", code: "HOM2.5", syllabusRef: "1.1.3", title: "Functions", notes: [], keyTerms: [], questions: [] },
        { id: "hom-carbohydrates-s6", code: "HOM2.6", syllabusRef: "1.1.3", title: "Energy value and dietary fibre targets", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-lipids", number: 3, subject: "home-economics", title: "Lipids and Fats", examQuestions: [], learningOutcomes: [
        { id: "hom-lipids-1", code: "HOM3", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-lipids-s1", code: "HOM3.1", syllabusRef: "1.1.4", title: "Fatty acids", notes: [], keyTerms: [], questions: [] },
        { id: "hom-lipids-s2", code: "HOM3.2", syllabusRef: "1.1.4", title: "Triglycerides and the classification of lipids", notes: [], keyTerms: [], questions: [] },
        { id: "hom-lipids-s3", code: "HOM3.3", syllabusRef: "1.1.4", title: "Sources", notes: [], keyTerms: [], questions: [] },
        { id: "hom-lipids-s4", code: "HOM3.4", syllabusRef: "1.1.4", title: "Properties", notes: [], keyTerms: [], questions: [] },
        { id: "hom-lipids-s5", code: "HOM3.5", syllabusRef: "1.1.4", title: "Functions and energy value", notes: [], keyTerms: [], questions: [] },
        { id: "hom-lipids-s6", code: "HOM3.6", syllabusRef: "1.3.2", title: "Fats and oils as a food commodity", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-vitamins-minerals", number: 4, subject: "home-economics", title: "Vitamins and Minerals", examQuestions: [], learningOutcomes: [
        { id: "hom-vitamins-minerals-1", code: "HOM4", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-vitamins-minerals-s1", code: "HOM4.1", syllabusRef: "1.1.5", title: "Fat-soluble vitamins", notes: [], keyTerms: [], questions: [] },
        { id: "hom-vitamins-minerals-s2", code: "HOM4.2", syllabusRef: "1.1.5", title: "Water-soluble vitamins C, B12 and folate", notes: [], keyTerms: [], questions: [] },
        { id: "hom-vitamins-minerals-s3", code: "HOM4.3", syllabusRef: "1.1.5", title: "The other B-group vitamins", notes: [], keyTerms: [], questions: [] },
        { id: "hom-vitamins-minerals-s4", code: "HOM4.4", syllabusRef: "1.1.6", title: "Mineral elements", notes: [], keyTerms: [], questions: [] },
        { id: "hom-vitamins-minerals-s5", code: "HOM4.5", syllabusRef: "1.1.6", title: "Factors affecting the absorption of minerals", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-digestion-metabolism", number: 5, subject: "home-economics", title: "Digestion and Metabolism", examQuestions: [], learningOutcomes: [
        { id: "hom-digestion-metabolism-1", code: "HOM5", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-digestion-metabolism-s1", code: "HOM5.1", syllabusRef: "1.1.2", title: "Digestion and absorption of protein", notes: [], keyTerms: [], questions: [] },
        { id: "hom-digestion-metabolism-s2", code: "HOM5.2", syllabusRef: "1.1.3", title: "Digestion and absorption of carbohydrates", notes: [], keyTerms: [], questions: [] },
        { id: "hom-digestion-metabolism-s3", code: "HOM5.3", syllabusRef: "1.1.4", title: "Digestion and absorption of lipids", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-energy-nutrition", number: 6, subject: "home-economics", title: "Energy Balance and Nutritional Needs", examQuestions: [], learningOutcomes: [
        { id: "hom-energy-nutrition-1", code: "HOM6", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-energy-nutrition-s1", code: "HOM6.1", syllabusRef: "1.2.1", title: "Energy requirements and the role of energy", notes: [], keyTerms: [], questions: [] },
        { id: "hom-energy-nutrition-s2", code: "HOM6.2", syllabusRef: "1.2.1", title: "Energy balance", notes: [], keyTerms: [], questions: [] },
        { id: "hom-energy-nutrition-s3", code: "HOM6.3", syllabusRef: "1.1.2", title: "Energy value of the nutrients", notes: [], keyTerms: [], questions: [] },
        { id: "hom-energy-nutrition-s4", code: "HOM6.4", syllabusRef: "1.2.2", title: "Dietary guidelines", notes: [], keyTerms: [], questions: [] },
        { id: "hom-energy-nutrition-s5", code: "HOM6.5", syllabusRef: "1.2.4", title: "The Irish diet", notes: [], keyTerms: [], questions: [] },
        { id: "hom-energy-nutrition-s6", code: "HOM6.6", syllabusRef: "1.1.7", title: "Water", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-meal-planning", number: 7, subject: "home-economics", title: "Meal Planning and Special Diets", examQuestions: [], learningOutcomes: [
        { id: "hom-meal-planning-1", code: "HOM7", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-meal-planning-s1", code: "HOM7.1", syllabusRef: "1.1.1", title: "Food choices", notes: [], keyTerms: [], questions: [] },
        { id: "hom-meal-planning-s2", code: "HOM7.2", syllabusRef: "1.2.3", title: "Dietary requirements through the life cycle", notes: [], keyTerms: [], questions: [] },
        { id: "hom-meal-planning-s3", code: "HOM7.3", syllabusRef: "1.2.3", title: "Diet-related problems", notes: [], keyTerms: [], questions: [] },
        { id: "hom-meal-planning-s4", code: "HOM7.4", syllabusRef: "1.2.3", title: "Modified diets", notes: [], keyTerms: [], questions: [] },
        { id: "hom-meal-planning-s5", code: "HOM7.5", syllabusRef: "1.3.3", title: "Meal management and planning", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-food-industry", number: 8, subject: "home-economics", title: "The Irish Food Industry", examQuestions: [], learningOutcomes: [
        { id: "hom-food-industry-1", code: "HOM8", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-industry-s1", code: "HOM8.1", syllabusRef: "1.3.1", title: "Structure of the Irish food industry", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-industry-s2", code: "HOM8.2", syllabusRef: "1.3.1", title: "Small businesses and home enterprises", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-industry-s3", code: "HOM8.3", syllabusRef: "1.3.1", title: "Careers in food and related industries", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-meat-preparation", number: 9, subject: "home-economics", title: "Meat: Selection, Properties, and Cooking", examQuestions: [], learningOutcomes: [
        { id: "hom-meat-preparation-1", code: "HOM9", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-meat-preparation-s1", code: "HOM9.1", syllabusRef: "1.3.2", title: "Nutritional significance and structure of meat", notes: [], keyTerms: [], questions: [] },
        { id: "hom-meat-preparation-s2", code: "HOM9.2", syllabusRef: "1.3.2", title: "Selection and storage", notes: [], keyTerms: [], questions: [] },
        { id: "hom-meat-preparation-s3", code: "HOM9.3", syllabusRef: "1.3.2", title: "Preparation and cooking", notes: [], keyTerms: [], questions: [] },
        { id: "hom-meat-preparation-s4", code: "HOM9.4", syllabusRef: "1.3.2", title: "Meat processing and meat products", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-fish-seafood", number: 10, subject: "home-economics", title: "Fish and Seafood", examQuestions: [], learningOutcomes: [
        { id: "hom-fish-seafood-1", code: "HOM10", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-fish-seafood-s1", code: "HOM10.1", syllabusRef: "1.3.2", title: "Classification, nutritional significance and contribution to the diet", notes: [], keyTerms: [], questions: [] },
        { id: "hom-fish-seafood-s2", code: "HOM10.2", syllabusRef: "1.3.2", title: "Selection, spoilage and storage", notes: [], keyTerms: [], questions: [] },
        { id: "hom-fish-seafood-s3", code: "HOM10.3", syllabusRef: "1.3.2", title: "Preparation and cooking", notes: [], keyTerms: [], questions: [] },
        { id: "hom-fish-seafood-s4", code: "HOM10.4", syllabusRef: "1.3.2", title: "Fish processing and fish products", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-dairy-eggs", number: 11, subject: "home-economics", title: "Dairy Products and Eggs", examQuestions: [], learningOutcomes: [
        { id: "hom-dairy-eggs-1", code: "HOM11", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-dairy-eggs-s1", code: "HOM11.1", syllabusRef: "1.3.2", title: "Milk: nutritional significance and contribution to the diet", notes: [], keyTerms: [], questions: [] },
        { id: "hom-dairy-eggs-s2", code: "HOM11.2", syllabusRef: "1.3.2", title: "Milk processing", notes: [], keyTerms: [], questions: [] },
        { id: "hom-dairy-eggs-s3", code: "HOM11.3", syllabusRef: "1.3.2", title: "Cream, butter and yoghurt", notes: [], keyTerms: [], questions: [] },
        { id: "hom-dairy-eggs-s4", code: "HOM11.4", syllabusRef: "1.3.2", title: "Cheese", notes: [], keyTerms: [], questions: [] },
        { id: "hom-dairy-eggs-s5", code: "HOM11.5", syllabusRef: "1.3.2", title: "Eggs: structure, nutritional significance and contribution to the diet", notes: [], keyTerms: [], questions: [] },
        { id: "hom-dairy-eggs-s6", code: "HOM11.6", syllabusRef: "1.3.2", title: "Eggs: selection, storage, properties and culinary uses", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-cereals-grains", number: 12, subject: "home-economics", title: "Cereals and Grains", examQuestions: [], learningOutcomes: [
        { id: "hom-cereals-grains-1", code: "HOM12", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cereals-grains-s1", code: "HOM12.1", syllabusRef: "1.3.2", title: "Structure and nutritional significance", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cereals-grains-s2", code: "HOM12.2", syllabusRef: "1.3.2", title: "Cereals and cereal products", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cereals-grains-s3", code: "HOM12.3", syllabusRef: "1.3.2", title: "Milling and flour", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cereals-grains-s4", code: "HOM12.4", syllabusRef: "1.3.2", title: "Preparation and cooking of cereals", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cereals-grains-s5", code: "HOM12.5", syllabusRef: "1.3.4", title: "Two types of pastry", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-fruit-vegetables", number: 13, subject: "home-economics", title: "Fruit and Vegetables", examQuestions: [], learningOutcomes: [
        { id: "hom-fruit-vegetables-1", code: "HOM13", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-fruit-vegetables-s1", code: "HOM13.1", syllabusRef: "1.3.2", title: "Classification, nutritional significance and contribution to the diet", notes: [], keyTerms: [], questions: [] },
        { id: "hom-fruit-vegetables-s2", code: "HOM13.2", syllabusRef: "1.3.2", title: "Selection, storage and spoilage", notes: [], keyTerms: [], questions: [] },
        { id: "hom-fruit-vegetables-s3", code: "HOM13.3", syllabusRef: "1.3.2", title: "Preparation and cooking", notes: [], keyTerms: [], questions: [] },
        { id: "hom-fruit-vegetables-s4", code: "HOM13.4", syllabusRef: "1.3.2", title: "Processing", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-cooking-methods", number: 14, subject: "home-economics", title: "Cooking Methods and Heat Transfer", examQuestions: [], learningOutcomes: [
        { id: "hom-cooking-methods-1", code: "HOM14", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cooking-methods-s1", code: "HOM14.1", syllabusRef: "1.3.4", title: "Physical and chemical changes during preparation and cooking", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cooking-methods-s2", code: "HOM14.2", syllabusRef: "1.3.4", title: "Heat transfer and the principles of cooking", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cooking-methods-s3", code: "HOM14.3", syllabusRef: "1.3.4", title: "Choice of cooking method", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cooking-methods-s4", code: "HOM14.4", syllabusRef: "1.3.4", title: "Soups and sauces", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cooking-methods-s5", code: "HOM14.5", syllabusRef: "1.3.4", title: "Food preparation and cooking equipment", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cooking-methods-s6", code: "HOM14.6", syllabusRef: "1.3.4", title: "Recipe balance, presentation and dishes for different needs", notes: [], keyTerms: [], questions: [] },
        { id: "hom-cooking-methods-s7", code: "HOM14.7", syllabusRef: "assessment", title: "Food Studies practical coursework (20% of total marks)", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-food-additives", number: 15, subject: "home-economics", title: "Food Additives and Processing", examQuestions: [], learningOutcomes: [
        { id: "hom-food-additives-1", code: "HOM15", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-additives-s1", code: "HOM15.1", syllabusRef: "1.3.5", title: "Processed foods and three processed-food profiles", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-additives-s2", code: "HOM15.2", syllabusRef: "1.3.5", title: "Packaging and labelling", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-additives-s3", code: "HOM15.3", syllabusRef: "1.3.5", title: "Contaminants in the food chain", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-additives-s4", code: "HOM15.4", syllabusRef: "1.3.6", title: "Classes of food additives", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-additives-s5", code: "HOM15.5", syllabusRef: "1.3.6", title: "Legal control of additives in the EU", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-additives-s6", code: "HOM15.6", syllabusRef: "1.3.4", title: "Evaluation and sensory analysis", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-food-preservation", number: 16, subject: "home-economics", title: "Food Preservation and Storage", examQuestions: [], learningOutcomes: [
        { id: "hom-food-preservation-1", code: "HOM16", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-preservation-s1", code: "HOM16.1", syllabusRef: "1.3.9", title: "Principles of food preservation", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-preservation-s2", code: "HOM16.2", syllabusRef: "1.3.9", title: "Freezing", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-preservation-s3", code: "HOM16.3", syllabusRef: "1.3.9", title: "Heat processing", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-preservation-s4", code: "HOM16.4", syllabusRef: "1.3.9", title: "Dehydration", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-preservation-s5", code: "HOM16.5", syllabusRef: "1.3.9", title: "Chemical preservation", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-preservation-s6", code: "HOM16.6", syllabusRef: "1.3.9", title: "Fermentation", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-preservation-s7", code: "HOM16.7", syllabusRef: "1.3.9", title: "Irradiation", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-preservation-s8", code: "HOM16.8", syllabusRef: "1.3.9", title: "Comparative evaluation of preserved foods", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-preservation-s9", code: "HOM16.9", syllabusRef: "1.3.9", title: "Practical application of two methods of preservation", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-food-safety", number: 17, subject: "home-economics", title: "Food Safety and Microorganisms", examQuestions: [], learningOutcomes: [
        { id: "hom-food-safety-1", code: "HOM17", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-safety-s1", code: "HOM17.1", syllabusRef: "1.3.8", title: "Moulds and yeasts", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-safety-s2", code: "HOM17.2", syllabusRef: "1.3.8", title: "Food poisoning bacteria", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-safety-s3", code: "HOM17.3", syllabusRef: "1.3.8", title: "Micro-organisms and the control of microbial spoilage", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-safety-s4", code: "HOM17.4", syllabusRef: "1.3.8", title: "Uses of micro-organisms in food production", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-safety-s5", code: "HOM17.5", syllabusRef: "1.3.8", title: "Enzymes and food spoilage", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-safety-s6", code: "HOM17.6", syllabusRef: "1.3.10", title: "Safe food preparation", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-safety-s7", code: "HOM17.7", syllabusRef: "1.3.10", title: "HACCP and ISO 9000", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-safety-s8", code: "HOM17.8", syllabusRef: "1.3.10", title: "National agencies in food safety", notes: [], keyTerms: [], questions: [] },
        { id: "hom-food-safety-s9", code: "HOM17.9", syllabusRef: "1.3.7", title: "Food legislation", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-resource-management", number: 18, subject: "home-economics", title: "Family Resource Management", examQuestions: [], learningOutcomes: [
        { id: "hom-resource-management-1", code: "HOM18", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-resource-management-s1", code: "HOM18.1", syllabusRef: "2.1", title: "Family resource management", notes: [], keyTerms: [], questions: [] },
        { id: "hom-resource-management-s2", code: "HOM18.2", syllabusRef: "2.1.1", title: "Components of management and decision-making", notes: [], keyTerms: [], questions: [] },
        { id: "hom-resource-management-s3", code: "HOM18.3", syllabusRef: "2.1.2", title: "Factors that affect management", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-personal-finance", number: 19, subject: "home-economics", title: "Personal Finance and Budgeting", examQuestions: [], learningOutcomes: [
        { id: "hom-personal-finance-1", code: "HOM19", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-personal-finance-s1", code: "HOM19.1", syllabusRef: "2.1.3", title: "Household income", notes: [], keyTerms: [], questions: [] },
        { id: "hom-personal-finance-s2", code: "HOM19.2", syllabusRef: "2.1.3", title: "Household expenditure and budgeting", notes: [], keyTerms: [], questions: [] },
        { id: "hom-personal-finance-s3", code: "HOM19.3", syllabusRef: "2.1.3", title: "Methods of payment and credit", notes: [], keyTerms: [], questions: [] },
        { id: "hom-personal-finance-s4", code: "HOM19.4", syllabusRef: "2.1.3", title: "Saving", notes: [], keyTerms: [], questions: [] },
        { id: "hom-personal-finance-s5", code: "HOM19.5", syllabusRef: "2.1.3", title: "Insurance", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-consumer-rights", number: 20, subject: "home-economics", title: "Consumer Rights and Protection", examQuestions: [], learningOutcomes: [
        { id: "hom-consumer-rights-1", code: "HOM20", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-consumer-rights-s1", code: "HOM20.1", syllabusRef: "2.2.1", title: "Consumer choices", notes: [], keyTerms: [], questions: [] },
        { id: "hom-consumer-rights-s2", code: "HOM20.2", syllabusRef: "2.2.1", title: "The purchasing process", notes: [], keyTerms: [], questions: [] },
        { id: "hom-consumer-rights-s3", code: "HOM20.3", syllabusRef: "2.2.2", title: "Consumer responsibility: information and rights", notes: [], keyTerms: [], questions: [] },
        { id: "hom-consumer-rights-s4", code: "HOM20.4", syllabusRef: "2.2.3", title: "Consumer protection legislation", notes: [], keyTerms: [], questions: [] },
        { id: "hom-consumer-rights-s5", code: "HOM20.5", syllabusRef: "2.2.3", title: "Voluntary and statutory consumer protection bodies", notes: [], keyTerms: [], questions: [] },
        { id: "hom-consumer-rights-s6", code: "HOM20.6", syllabusRef: "2.2.3", title: "Complaints and the small claims procedure", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-environmental-issues", number: 21, subject: "home-economics", title: "Environmental Issues and Sustainability", examQuestions: [], learningOutcomes: [
        { id: "hom-environmental-issues-1", code: "HOM21", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-environmental-issues-s1", code: "HOM21.1", syllabusRef: "2.2.2", title: "Renewable and non-renewable resources", notes: [], keyTerms: [], questions: [] },
        { id: "hom-environmental-issues-s2", code: "HOM21.2", syllabusRef: "2.2.2", title: "Recycling and waste management", notes: [], keyTerms: [], questions: [] },
        { id: "hom-environmental-issues-s3", code: "HOM21.3", syllabusRef: "2.2.2", title: "Pollution", notes: [], keyTerms: [], questions: [] },
        { id: "hom-environmental-issues-s4", code: "HOM21.4", syllabusRef: "2.2.2", title: "Environmentally responsible practices in the home", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-appliances-equipment", number: 22, subject: "home-economics", title: "Household Appliances and Equipment", examQuestions: [], learningOutcomes: [
        { id: "hom-appliances-equipment-1", code: "HOM22", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-appliances-equipment-s1", code: "HOM22.1", syllabusRef: "2.1.5", title: "Household technology and home management", notes: [], keyTerms: [], questions: [] },
        { id: "hom-appliances-equipment-s2", code: "HOM22.2", syllabusRef: "2.1.5", title: "Selecting a large and a small household appliance", notes: [], keyTerms: [], questions: [] },
        { id: "hom-appliances-equipment-s3", code: "HOM22.3", syllabusRef: "2.1.5", title: "An appliance with a motor", notes: [], keyTerms: [], questions: [] },
        { id: "hom-appliances-equipment-s4", code: "HOM22.4", syllabusRef: "2.1.5", title: "An appliance with a heating element", notes: [], keyTerms: [], questions: [] },
        { id: "hom-appliances-equipment-s5", code: "HOM22.5", syllabusRef: "2.1.5", title: "A refrigeration appliance", notes: [], keyTerms: [], questions: [] },
        { id: "hom-appliances-equipment-s6", code: "HOM22.6", syllabusRef: "2.1.5", title: "A microwave oven", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-sociological-concepts", number: 23, subject: "home-economics", title: "Sociological Terms and Concepts", examQuestions: [], learningOutcomes: [
        { id: "hom-sociological-concepts-1", code: "HOM23", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-sociological-concepts-s1", code: "HOM23.1", syllabusRef: "3.1.1", title: "Society, culture, norms and mores, values", notes: [], keyTerms: [], questions: [] },
        { id: "hom-sociological-concepts-s2", code: "HOM23.2", syllabusRef: "3.1.1", title: "Role, status, socio-economic groupings, social mobility", notes: [], keyTerms: [], questions: [] },
        { id: "hom-sociological-concepts-s3", code: "HOM23.3", syllabusRef: "3.1.1", title: "Primary and secondary social groups, kinship, socialisation", notes: [], keyTerms: [], questions: [] },
        { id: "hom-sociological-concepts-s4", code: "HOM23.4", syllabusRef: "3.1.1", title: "Social institutions", notes: [], keyTerms: [], questions: [] },
        { id: "hom-sociological-concepts-s5", code: "HOM23.5", syllabusRef: "3.1.1", title: "Social change", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-family-society", number: 24, subject: "home-economics", title: "The Family in Society", examQuestions: [], learningOutcomes: [
        { id: "hom-family-society-1", code: "HOM24", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-society-s1", code: "HOM24.1", syllabusRef: "3.1.2", title: "Defining the family", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-society-s2", code: "HOM24.2", syllabusRef: "3.1.3", title: "The historical development of the Irish family", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-society-s3", code: "HOM24.3", syllabusRef: "3.1.3", title: "Modern family structures", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-society-s4", code: "HOM24.4", syllabusRef: "3.1.3", title: "Changes affecting family structures", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-society-s5", code: "HOM24.5", syllabusRef: "3.1.4", title: "Family functions", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-family-caring", number: 25, subject: "home-economics", title: "The Family as a Caring Unit", examQuestions: [], learningOutcomes: [
        { id: "hom-family-caring-1", code: "HOM25", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-caring-s1", code: "HOM25.1", syllabusRef: "3.1.6", title: "Roles and responsibilities in the family", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-caring-s2", code: "HOM25.2", syllabusRef: "3.1.6", title: "Child–parent relationships", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-caring-s3", code: "HOM25.3", syllabusRef: "3.1.6", title: "Older people in the family", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-caring-s4", code: "HOM25.4", syllabusRef: "3.1.6", title: "Family members with special needs", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-marriage", number: 26, subject: "home-economics", title: "Marriage", examQuestions: [], learningOutcomes: [
        { id: "hom-marriage-1", code: "HOM26", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-marriage-s1", code: "HOM26.1", syllabusRef: "3.1.5", title: "Definition of marriage", notes: [], keyTerms: [], questions: [] },
        { id: "hom-marriage-s2", code: "HOM26.2", syllabusRef: "3.1.5", title: "Cultural variations and the marriage relationship", notes: [], keyTerms: [], questions: [] },
        { id: "hom-marriage-s3", code: "HOM26.3", syllabusRef: "3.1.5", title: "Preparing for marriage", notes: [], keyTerms: [], questions: [] },
        { id: "hom-marriage-s4", code: "HOM26.4", syllabusRef: "3.1.5", title: "When a marriage breaks down", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-family-law", number: 27, subject: "home-economics", title: "Family Law", examQuestions: [], learningOutcomes: [
        { id: "hom-family-law-1", code: "HOM27", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-law-s1", code: "HOM27.1", syllabusRef: "3.1.7", title: "The Family Law (Maintenance of Spouses and Children) Act 1976", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-law-s2", code: "HOM27.2", syllabusRef: "3.1.7", title: "The Family Home Protection Act 1976", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-law-s3", code: "HOM27.3", syllabusRef: "3.1.7", title: "Barring orders under the Domestic Violence Act 2018", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-law-s4", code: "HOM27.4", syllabusRef: "3.1.7", title: "The Judicial Separation and Family Law Reform Act 1989", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-law-s5", code: "HOM27.5", syllabusRef: "3.1.7", title: "The Child Care Act 1991", notes: [], keyTerms: [], questions: [] },
        { id: "hom-family-law-s6", code: "HOM27.6", syllabusRef: "3.1.7", title: "Making a will", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-housing", number: 28, subject: "home-economics", title: "Housing and Accommodation", examQuestions: [], learningOutcomes: [
        { id: "hom-housing-1", code: "HOM28", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-housing-s1", code: "HOM28.1", syllabusRef: "2.1.4", title: "Housing choices", notes: [], keyTerms: [], questions: [] },
        { id: "hom-housing-s2", code: "HOM28.2", syllabusRef: "2.1.3", title: "Housing finance", notes: [], keyTerms: [], questions: [] },
        { id: "hom-housing-s3", code: "HOM28.3", syllabusRef: "4.1.1", title: "Housing styles", notes: [], keyTerms: [], questions: [] },
        { id: "hom-housing-s4", code: "HOM28.4", syllabusRef: "4.1.2", title: "Housing provision", notes: [], keyTerms: [], questions: [] },
        { id: "hom-housing-s5", code: "HOM28.5", syllabusRef: "4.2", title: "Location, planning and professional services", notes: [], keyTerms: [], questions: [] },
        { id: "hom-housing-s6", code: "HOM28.6", syllabusRef: "4.2", title: "House design and building standards", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-home-interior", number: 29, subject: "home-economics", title: "Designing the House Interior", examQuestions: [], learningOutcomes: [
        { id: "hom-home-interior-1", code: "HOM29", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-home-interior-s1", code: "HOM29.1", syllabusRef: "4.3", title: "Elements and principles of design and factors in interior design", notes: [], keyTerms: [], questions: [] },
        { id: "hom-home-interior-s2", code: "HOM29.2", syllabusRef: "4.3", title: "Floors, walls, furniture and soft furnishings", notes: [], keyTerms: [], questions: [] },
        { id: "hom-home-interior-s3", code: "HOM29.3", syllabusRef: "4.3", title: "Materials used in the home", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-home-services", number: 30, subject: "home-economics", title: "The Energy-Efficient Home, Systems and Services", examQuestions: [], learningOutcomes: [
        { id: "hom-home-services-1", code: "HOM30", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-home-services-s1", code: "HOM30.1", syllabusRef: "4.4", title: "Energy supplies to the home", notes: [], keyTerms: [], questions: [] },
        { id: "hom-home-services-s2", code: "HOM30.2", syllabusRef: "4.4", title: "Emissions, energy inefficiency and energy efficiency", notes: [], keyTerms: [], questions: [] },
        { id: "hom-home-services-s3", code: "HOM30.3", syllabusRef: "4.5.1", title: "Electricity", notes: [], keyTerms: [], questions: [] },
        { id: "hom-home-services-s4", code: "HOM30.4", syllabusRef: "4.5.2", title: "Water", notes: [], keyTerms: [], questions: [] },
        { id: "hom-home-services-s5", code: "HOM30.5", syllabusRef: "4.5.3", title: "Heating", notes: [], keyTerms: [], questions: [] },
        { id: "hom-home-services-s6", code: "HOM30.6", syllabusRef: "4.5.4", title: "Insulation", notes: [], keyTerms: [], questions: [] },
        { id: "hom-home-services-s7", code: "HOM30.7", syllabusRef: "4.5.5", title: "Ventilation", notes: [], keyTerms: [], questions: [] },
        { id: "hom-home-services-s8", code: "HOM30.8", syllabusRef: "4.5.6", title: "Lighting", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-textiles-fibres", number: 31, subject: "home-economics", title: "Textiles and Fabric Properties", examQuestions: [], learningOutcomes: [
        { id: "hom-textiles-fibres-1", code: "HOM31", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-textiles-fibres-s1", code: "HOM31.1", syllabusRef: "2.1.6", title: "Textiles as a household resource", notes: [], keyTerms: [], questions: [] },
        { id: "hom-textiles-fibres-s2", code: "HOM31.2", syllabusRef: "2.1.6", title: "Safety in household textiles", notes: [], keyTerms: [], questions: [] },
        { id: "hom-textiles-fibres-s3", code: "HOM31.3", syllabusRef: "5.2", title: "Fibre classification", notes: [], keyTerms: [], questions: [] },
        { id: "hom-textiles-fibres-s4", code: "HOM31.4", syllabusRef: "5.2", title: "Fabric profiles", notes: [], keyTerms: [], questions: [] },
        { id: "hom-textiles-fibres-s5", code: "HOM31.5", syllabusRef: "5.2", title: "Fabric construction, finishes, colour, design and testing", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-clothing-selection", number: 32, subject: "home-economics", title: "Clothing Selection and Care", examQuestions: [], learningOutcomes: [
        { id: "hom-clothing-selection-1", code: "HOM32", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-clothing-selection-s1", code: "HOM32.1", syllabusRef: "2.1.6", title: "Textile care", notes: [], keyTerms: [], questions: [] },
        { id: "hom-clothing-selection-s2", code: "HOM32.2", syllabusRef: "5.1", title: "Influences on clothing", notes: [], keyTerms: [], questions: [] },
        { id: "hom-clothing-selection-s3", code: "HOM32.3", syllabusRef: "5.1", title: "Current fashion trends", notes: [], keyTerms: [], questions: [] },
        { id: "hom-clothing-selection-s4", code: "HOM32.4", syllabusRef: "5.1", title: "Elements and principles of design in clothing", notes: [], keyTerms: [], questions: [] },
        { id: "hom-clothing-selection-s5", code: "HOM32.5", syllabusRef: "5.3", title: "The design process and garment construction", notes: [], keyTerms: [], questions: [] },
        { id: "hom-clothing-selection-s6", code: "HOM32.6", syllabusRef: "5.4", title: "The clothing and textile industries in Ireland", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-social-change", number: 33, subject: "home-economics", title: "Social Change and the Family", examQuestions: [], learningOutcomes: [
        { id: "hom-social-change-1", code: "HOM33", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-social-change-s1", code: "HOM33.1", syllabusRef: "6.1", title: "Changes in settlement patterns from rural to urban", notes: [], keyTerms: [], questions: [] },
        { id: "hom-social-change-s2", code: "HOM33.2", syllabusRef: "6.1", title: "Working hours, leisure time and conditions of work", notes: [], keyTerms: [], questions: [] },
        { id: "hom-social-change-s3", code: "HOM33.3", syllabusRef: "6.1", title: "Education and social welfare", notes: [], keyTerms: [], questions: [] },
        { id: "hom-social-change-s4", code: "HOM33.4", syllabusRef: "6.1", title: "Changing attitudes", notes: [], keyTerms: [], questions: [] },
        { id: "hom-social-change-s5", code: "HOM33.5", syllabusRef: "6.1", title: "Women in the workforce and equality legislation", notes: [], keyTerms: [], questions: [] },
        { id: "hom-social-change-s6", code: "HOM33.6", syllabusRef: "6.1", title: "Unemployment", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-education", number: 34, subject: "home-economics", title: "Education", examQuestions: [], learningOutcomes: [
        { id: "hom-education-1", code: "HOM34", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-education-s1", code: "HOM34.1", syllabusRef: "6.2", title: "The purpose of education", notes: [], keyTerms: [], questions: [] },
        { id: "hom-education-s2", code: "HOM34.2", syllabusRef: "6.2", title: "Factors that influence educational achievement", notes: [], keyTerms: [], questions: [] },
        { id: "hom-education-s3", code: "HOM34.3", syllabusRef: "6.2", title: "The provision of education in Ireland", notes: [], keyTerms: [], questions: [] },
        { id: "hom-education-s4", code: "HOM34.4", syllabusRef: "6.2", title: "Equality of opportunity in education", notes: [], keyTerms: [], questions: [] },
        { id: "hom-education-s5", code: "HOM34.5", syllabusRef: "6.2", title: "Contemporary initiatives to improve access to education", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-work-leisure", number: 35, subject: "home-economics", title: "Work and Leisure", examQuestions: [], learningOutcomes: [
        { id: "hom-work-leisure-1", code: "HOM35", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-work-leisure-s1", code: "HOM35.1", syllabusRef: "6.3.1", title: "Concepts of work and attitudes to work", notes: [], keyTerms: [], questions: [] },
        { id: "hom-work-leisure-s2", code: "HOM35.2", syllabusRef: "6.3.1", title: "Changes in patterns of work", notes: [], keyTerms: [], questions: [] },
        { id: "hom-work-leisure-s3", code: "HOM35.3", syllabusRef: "6.3.1", title: "Unpaid and voluntary work", notes: [], keyTerms: [], questions: [] },
        { id: "hom-work-leisure-s4", code: "HOM35.4", syllabusRef: "6.3.1", title: "The Protection of Young Persons (Employment) Act (1996)", notes: [], keyTerms: [], questions: [] },
        { id: "hom-work-leisure-s5", code: "HOM35.5", syllabusRef: "6.3.2", title: "Reconciling employment with family responsibilities", notes: [], keyTerms: [], questions: [] },
        { id: "hom-work-leisure-s6", code: "HOM35.6", syllabusRef: "6.3.2", title: "Child care", notes: [], keyTerms: [], questions: [] },
        { id: "hom-work-leisure-s7", code: "HOM35.7", syllabusRef: "6.4", title: "Leisure", notes: [], keyTerms: [], questions: [] },
        { id: "hom-work-leisure-s8", code: "HOM35.8", syllabusRef: "6.4", title: "Evaluating leisure facilities", notes: [], keyTerms: [], questions: [] }
    ] },
    { id: "hom-unemployment-poverty", number: 36, subject: "home-economics", title: "Unemployment, Poverty, and Social Responses", examQuestions: [], learningOutcomes: [
        { id: "hom-unemployment-poverty-1", code: "HOM36", title: "Chapter review", notes: [], keyTerms: [], questions: [] },
        { id: "hom-unemployment-poverty-s1", code: "HOM36.1", syllabusRef: "6.5", title: "Defining unemployment", notes: [], keyTerms: [], questions: [] },
        { id: "hom-unemployment-poverty-s2", code: "HOM36.2", syllabusRef: "6.5", title: "Causes of unemployment", notes: [], keyTerms: [], questions: [] },
        { id: "hom-unemployment-poverty-s3", code: "HOM36.3", syllabusRef: "6.5", title: "Effects of unemployment", notes: [], keyTerms: [], questions: [] },
        { id: "hom-unemployment-poverty-s4", code: "HOM36.4", syllabusRef: "6.6.1", title: "Concepts of poverty", notes: [], keyTerms: [], questions: [] },
        { id: "hom-unemployment-poverty-s5", code: "HOM36.5", syllabusRef: "6.6.2", title: "Causes and effects of poverty", notes: [], keyTerms: [], questions: [] },
        { id: "hom-unemployment-poverty-s6", code: "HOM36.6", syllabusRef: "6.7", title: "Statutory responses", notes: [], keyTerms: [], questions: [] },
        { id: "hom-unemployment-poverty-s7", code: "HOM36.7", syllabusRef: "6.7", title: "Community responses", notes: [], keyTerms: [], questions: [] }
    ] },

    /* =================== LC PHYSICS HL =================== */
    /* Chapters and subsections follow course-outlines/physics.md (NCCA specification introduced
       Sept 2025, first examined June 2027). <chapter>-s<n> are the outline's subsections; notes
       will come from content/physics/. No "-1" chapter review: there are no legacy test questions. */
    {
      id: "phy1", number: 1, subject: "physics", title: "The Nature of Science",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy1-s1", code: "PHY1.1", syllabusRef: "U1.1, U1 LA, U1.2, U3 LA, U3.1–U3.2", title: "How science works and science in society", notes: [], keyTerms: [], questions: [] },
        { id: "phy1-s2", code: "PHY1.2", syllabusRef: "U2.1–U2.2, U2 LA, U2.3, U2.5–U2.6", title: "Questions, hypotheses and designing investigations", notes: [], keyTerms: [], questions: [] },
        { id: "phy1-s3", code: "PHY1.3", syllabusRef: "U2 LA, U2.4", title: "Error and analysing data", notes: [], keyTerms: [], questions: [] },
        { id: "phy1-s4", code: "PHY1.4", syllabusRef: "U2 LA, U4b.1, U4b LA", title: "Units, dimensions and orders of magnitude", notes: [], keyTerms: [], questions: [] },
        { id: "phy1-s5", code: "PHY1.5", syllabusRef: "U4.1–U4.2, U4 LA", title: "Models in physics", notes: [], keyTerms: [], questions: [] },
        { id: "phy1-s6", code: "PHY1.6", syllabusRef: "Assessment", title: "The Physics in Practice Investigation", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy2", number: 2, subject: "physics", title: "Motion in a Straight Line",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy2-s1", code: "PHY2.1", syllabusRef: "1.1.1, 1.1 LA", title: "Describing motion and motion graphs", notes: [], keyTerms: [], questions: [] },
        { id: "phy2-s2", code: "PHY2.2", syllabusRef: "1.1.3, 1.1 LA", title: "The equations of motion", notes: [], keyTerms: [], questions: [] },
        { id: "phy2-s3", code: "PHY2.3", syllabusRef: "1.1.2", title: "Investigation: constant and varying motion", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy3", number: 3, subject: "physics", title: "Vectors and Scalars",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy3-s1", code: "PHY3.1", syllabusRef: "1.1 LA, 1.1.4", title: "Scalars, vectors and resultants", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy4", number: 4, subject: "physics", title: "Forces and Newton's Laws of Motion",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy4-s1", code: "PHY4.1", syllabusRef: "1.2.1, 1.2 LA", title: "Newton's laws and types of force", notes: [], keyTerms: [], questions: [] },
        { id: "phy4-s2", code: "PHY4.2", syllabusRef: "1.2.2, 1.2.3", title: "Newton's second law: verifying and applying", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy5", number: 5, subject: "physics", title: "Density and Pressure",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy5-s1", code: "PHY5.1", syllabusRef: "1.2.5, 1.2 LA, 1.2.4", title: "Density and pressure", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy6", number: 6, subject: "physics", title: "Momentum and Collisions",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy6-s1", code: "PHY6.1", syllabusRef: "1.2 LA, 1.2.6", title: "Momentum and its conservation", notes: [], keyTerms: [], questions: [] },
        { id: "phy6-s2", code: "PHY6.2", syllabusRef: "1.2.7, 1.2 LA, 1.2.8", title: "Modelling collisions", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy7", number: 7, subject: "physics", title: "Hooke's Law, Work and Energy",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy7-s1", code: "PHY7.1", syllabusRef: "1.3.1, 1.3 LA, 1.3.2, 1.3.3", title: "Stretching, compressing and Hooke's law", notes: [], keyTerms: [], questions: [] },
        { id: "phy7-s2", code: "PHY7.2", syllabusRef: "1.4.1, 1.4 LA, 1.4.2, 1.4.3", title: "Work, energy and power", notes: [], keyTerms: [], questions: [] },
        { id: "phy7-s3", code: "PHY7.3", syllabusRef: "1.4.4, 1.4 LA, 1.4.5", title: "Conservation of energy", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy8", number: 8, subject: "physics", title: "Gravity",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy8-s1", code: "PHY8.1", syllabusRef: "1.5 LA, 1.5.2, 1.5.3", title: "Universal gravitation and field strength", notes: [], keyTerms: [], questions: [] },
        { id: "phy8-s2", code: "PHY8.2", syllabusRef: "1.5.1, 1.5 LA", title: "Measuring g: four models", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy9", number: 9, subject: "physics", title: "Circular Motion and Orbits",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy9-s1", code: "PHY9.1", syllabusRef: "1.6.1, 1.6 LA, 1.6.2", title: "Centripetal force and circular motion", notes: [], keyTerms: [], questions: [] },
        { id: "phy9-s2", code: "PHY9.2", syllabusRef: "1.6.3, 1.6 LA, 1.6.4", title: "Orbits, Kepler's third law and satellites", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy10", number: 10, subject: "physics", title: "Temperature, Heat Capacity and Latent Heat",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy10-s1", code: "PHY10.1", syllabusRef: "2.1 LA, 2.1.1", title: "Temperature and thermometers", notes: [], keyTerms: [], questions: [] },
        { id: "phy10-s2", code: "PHY10.2", syllabusRef: "2.1 LA, 2.1.2", title: "Specific heat capacity", notes: [], keyTerms: [], questions: [] },
        { id: "phy10-s3", code: "PHY10.3", syllabusRef: "2.1 LA, 2.1.3, 2.1.4, 2.1.5", title: "Latent heat and heat problems", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy11", number: 11, subject: "physics", title: "Heat Transfer, Efficiency and Insulation",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy11-s1", code: "PHY11.1", syllabusRef: "2.1 LA", title: "The particle model of heat transfer", notes: [], keyTerms: [], questions: [] },
        { id: "phy11-s2", code: "PHY11.2", syllabusRef: "2.1 LA, 2.1.5, 2.1.6", title: "Heat pumps, efficiency, U-values and insulation", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy12", number: 12, subject: "physics", title: "Waves, Wave Motion and Resonance",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy12-s1", code: "PHY12.1", syllabusRef: "2.2.1, 2.2 LA", title: "Travelling waves and their characteristics", notes: [], keyTerms: [], questions: [] },
        { id: "phy12-s2", code: "PHY12.2", syllabusRef: "2.2.2, 2.2 LA", title: "Resonance", notes: [], keyTerms: [], questions: [] },
        { id: "phy12-s3", code: "PHY12.3", syllabusRef: "2.3.1, 2.3 LA", title: "Wave behaviour", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy13", number: 13, subject: "physics", title: "Refraction, Lenses and Optics",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy13-s1", code: "PHY13.1", syllabusRef: "2.3 LA, 2.3.2", title: "Refraction and total internal reflection", notes: [], keyTerms: [], questions: [] },
        { id: "phy13-s2", code: "PHY13.2", syllabusRef: "2.3 LA, 2.3.3", title: "Lenses", notes: [], keyTerms: [], questions: [] },
        { id: "phy13-s3", code: "PHY13.3", syllabusRef: "2.3.4", title: "Optics in technology and medicine", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy14", number: 14, subject: "physics", title: "The Electromagnetic Spectrum",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy14-s1", code: "PHY14.1", syllabusRef: "2.4.1, 2.4 LA, 2.4.2", title: "The electromagnetic spectrum and dispersion", notes: [], keyTerms: [], questions: [] },
        { id: "phy14-s2", code: "PHY14.2", syllabusRef: "2.4.3, 2.4 LA", title: "Solar irradiance", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy15", number: 15, subject: "physics", title: "Sound, Ultrasound and the Doppler Effect",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy15-s1", code: "PHY15.1", syllabusRef: "2.5.1, 2.5 LA, 2.5.2", title: "Sound: wave nature, pitch and loudness", notes: [], keyTerms: [], questions: [] },
        { id: "phy15-s2", code: "PHY15.2", syllabusRef: "2.5.3, 2.5 LA", title: "Ultrasound", notes: [], keyTerms: [], questions: [] },
        { id: "phy15-s3", code: "PHY15.3", syllabusRef: "2.7 LA, 2.7.1, 2.7.2", title: "The Doppler effect", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy16", number: 16, subject: "physics", title: "Superposition: Stationary Waves and the Wave Nature of Light",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy16-s1", code: "PHY16.1", syllabusRef: "2.6.1, 2.6 LA, 2.6.2, 2.6.3", title: "Stationary waves on strings", notes: [], keyTerms: [], questions: [] },
        { id: "phy16-s2", code: "PHY16.2", syllabusRef: "2.6 LA, 2.6.4", title: "Interference and the wavelength of light", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy17", number: 17, subject: "physics", title: "Static Electricity",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy17-s1", code: "PHY17.1", syllabusRef: "3.1 LA, 3.1.1", title: "Charge and charging", notes: [], keyTerms: [], questions: [] },
        { id: "phy17-s2", code: "PHY17.2", syllabusRef: "3.1.2–3.1.3, 3.1 LA, 3.1.4", title: "Conductors, insulators and static phenomena", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy18", number: 18, subject: "physics", title: "Electric Fields",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy18-s1", code: "PHY18.1", syllabusRef: "3.2.1, 3.2 LA", title: "Coulomb's law", notes: [], keyTerms: [], questions: [] },
        { id: "phy18-s2", code: "PHY18.2", syllabusRef: "3.2.2, 3.2 LA, 3.2.3, 3.2.4", title: "Electric fields and potential", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy19", number: 19, subject: "physics", title: "Electric Current, Potential Difference and Resistance",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy19-s1", code: "PHY19.1", syllabusRef: "3.3.1, 3.3 LA", title: "Current, potential difference and emf", notes: [], keyTerms: [], questions: [] },
        { id: "phy19-s2", code: "PHY19.2", syllabusRef: "3.3.4, 3.3 LA, 3.3.6", title: "Ohm's law, resistivity and temperature", notes: [], keyTerms: [], questions: [] },
        { id: "phy19-s3", code: "PHY19.3", syllabusRef: "3.3.1, 3.3.7, 3.3.8, 3.3 LA", title: "Series and parallel circuits", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy20", number: 20, subject: "physics", title: "Semiconductors and Non-Ohmic Conductors",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy20-s1", code: "PHY20.1", syllabusRef: "3.3 LA, 3.3.3, 3.3.5", title: "Doping, the diode and non-ohmic conductors", notes: [], keyTerms: [], questions: [] },
        { id: "phy20-s2", code: "PHY20.2", syllabusRef: "3.3 LA, 3.3.2", title: "Transistors and semiconductors in the real world", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy21", number: 21, subject: "physics", title: "Electrical Energy, Power and Safety",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy21-s1", code: "PHY21.1", syllabusRef: "3.3.1, 3.3 LA", title: "Electrical energy, power and the heating effect", notes: [], keyTerms: [], questions: [] },
        { id: "phy21-s2", code: "PHY21.2", syllabusRef: "3.3.1, 3.3 LA", title: "Fuses, circuit breakers and mains safety", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy22", number: 22, subject: "physics", title: "Magnetism and the Motor Effect",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy22-s1", code: "PHY22.1", syllabusRef: "3.4.1, 3.4 LA, 3.4.2", title: "Magnetic fields and magnets", notes: [], keyTerms: [], questions: [] },
        { id: "phy22-s2", code: "PHY22.2", syllabusRef: "3.4 LA, 3.5.1, 3.5.2, 3.5 LA, 3.5.3", title: "The motor effect and the DC motor", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy23", number: 23, subject: "physics", title: "Electromagnetic Induction, Generators and Transformers",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy23-s1", code: "PHY23.1", syllabusRef: "3.6 LA, 3.6.1", title: "Flux and the laws of induction", notes: [], keyTerms: [], questions: [] },
        { id: "phy23-s2", code: "PHY23.2", syllabusRef: "3.6.2, 3.6 LA, 3.6.3", title: "Generators, alternating current and uses of induction", notes: [], keyTerms: [], questions: [] },
        { id: "phy23-s3", code: "PHY23.3", syllabusRef: "3.6.2, 3.6.4, 3.6 LA", title: "Transformers", notes: [], keyTerms: [], questions: [] },
        { id: "phy23-s4", code: "PHY23.4", syllabusRef: "3.6.5, 3.6.6", title: "Generation and the National Grid", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy24", number: 24, subject: "physics", title: "The Electron, the Photoelectric Effect and X-Rays",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy24-s1", code: "PHY24.1", syllabusRef: "4.1.1, 4.1 LA, 4.1.2, 4.1.3", title: "The electron and thermionic emission", notes: [], keyTerms: [], questions: [] },
        { id: "phy24-s2", code: "PHY24.2", syllabusRef: "4.2.1, 4.2 LA, 4.2.2", title: "The photoelectric effect", notes: [], keyTerms: [], questions: [] },
        { id: "phy24-s3", code: "PHY24.3", syllabusRef: "4.2.3, 4.2.4, 4.2 LA, 4.2.5", title: "Photocells, sensors and X-rays", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy25", number: 25, subject: "physics", title: "Atomic Models and Radioactivity",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy25-s1", code: "PHY25.1", syllabusRef: "4.3.1, 4.3 LA, 4.3.2", title: "Atomic models and emission spectra", notes: [], keyTerms: [], questions: [] },
        { id: "phy25-s2", code: "PHY25.2", syllabusRef: "4.4.1, 4.4 LA, 4.4.2", title: "Radioactivity: detection and the three emissions", notes: [], keyTerms: [], questions: [] },
        { id: "phy25-s3", code: "PHY25.3", syllabusRef: "4.4.3, 4.4.4, 4.4 LA", title: "Radioactive decay and half-life", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "phy26", number: 26, subject: "physics", title: "Nuclear Energy and Particle Physics",
      examQuestions: [],
      learningOutcomes: [
        { id: "phy26-s1", code: "PHY26.1", syllabusRef: "4.5 LA, 4.4 LA, 4.5.1", title: "Mass–energy, binding energy and accelerators", notes: [], keyTerms: [], questions: [] },
        { id: "phy26-s2", code: "PHY26.2", syllabusRef: "4.5.2, 4.5.3, 4.5 LA", title: "The standard model of matter", notes: [], keyTerms: [], questions: [] },
        { id: "phy26-s3", code: "PHY26.3", syllabusRef: "4.6.1, 4.6 LA, 4.6.2", title: "Fission, fusion and nuclear power", notes: [], keyTerms: [], questions: [] },
      ],
    },

    /* =================== LC ECONOMICS HL =================== */
    /* Chapters and subsections follow course-outlines/economics.md (NCCA 2019 specification, first
       examined 2021). syllabusRef numbers the spec's unnumbered outcome bullets in printed order. */
    {
      id: "econ1", number: 1, subject: "economics", title: "Economics as a Way of Thinking",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ1-s1", code: "ECON1.1", syllabusRef: "1.1.1, 1.1.2", title: "Thinking like an economist: models, data, positive and normative", notes: [], keyTerms: [], questions: [] },
        { id: "econ1-s2", code: "ECON1.2", syllabusRef: "1.1.3, 1.1.4", title: "Why economists disagree, and the events that changed economics", notes: [], keyTerms: [], questions: [] },
        { id: "econ1-s3", code: "ECON1.3", syllabusRef: "1.1.5", title: "Working with economic data", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ2", number: 2, subject: "economics", title: "The Economic Concepts of Scarcity and Choice",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ2-s1", code: "ECON2.1", syllabusRef: "1.2.1, 1.2.3", title: "Scarcity, choice and opportunity cost", notes: [], keyTerms: [], questions: [] },
        { id: "econ2-s2", code: "ECON2.2", syllabusRef: "1.2.2, 1.2.4, 1.2.5", title: "Economic agents, incentives, micro and macro", notes: [], keyTerms: [], questions: [] },
        { id: "econ2-s3", code: "ECON2.3", syllabusRef: "1.2.6, 1.2.7", title: "Specialisation and cost-benefit analysis", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ3", number: 3, subject: "economics", title: "Economic, Social and Environmental Sustainability",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ3-s1", code: "ECON3.1", syllabusRef: "1.3.1, 1.3.2", title: "Sustainability and its indicators", notes: [], keyTerms: [], questions: [] },
        { id: "econ3-s2", code: "ECON3.2", syllabusRef: "1.3.3", title: "What sustainable development means for people, firms and government", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ4", number: 4, subject: "economics", title: "The Market Economy",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ4-s1", code: "ECON4.1", syllabusRef: "2.1.1", title: "Demand, supply and the price mechanism", notes: [], keyTerms: [], questions: [] },
        { id: "econ4-s2", code: "ECON4.2", syllabusRef: "2.1.2, 2.1.3", title: "Changes in demand and supply, and technology", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ5", number: 5, subject: "economics", title: "The Consumer (Demand)",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ5-s1", code: "ECON5.1", syllabusRef: "2.2.1, 2.2.2, 2.2.4", title: "Consumers: role, incentives, rationality and Irish spending", notes: [], keyTerms: [], questions: [] },
        { id: "econ5-s2", code: "ECON5.2", syllabusRef: "2.2.3", title: "Price elasticity of demand", notes: [], keyTerms: [], questions: [] },
        { id: "econ5-s3", code: "ECON5.3", syllabusRef: "2.2.3", title: "Income elasticity of demand and using elasticities", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ6", number: 6, subject: "economics", title: "The Firm (Supply)",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ6-s1", code: "ECON6.1", syllabusRef: "2.3.1, 2.3.6", title: "Firms: role, incentives and objectives", notes: [], keyTerms: [], questions: [] },
        { id: "econ6-s2", code: "ECON6.2", syllabusRef: "2.3.2", title: "Costs and revenue", notes: [], keyTerms: [], questions: [] },
        { id: "econ6-s3", code: "ECON6.3", syllabusRef: "2.3.3, 2.3.4", title: "Short run, long run and profit maximisation", notes: [], keyTerms: [], questions: [] },
        { id: "econ6-s4", code: "ECON6.4", syllabusRef: "2.3.5", title: "Economies and diseconomies of scale", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ7", number: 7, subject: "economics", title: "Government Intervention in the Market",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ7-s1", code: "ECON7.1", syllabusRef: "2.4.1", title: "The government in a mixed economy", notes: [], keyTerms: [], questions: [] },
        { id: "econ7-s2", code: "ECON7.2", syllabusRef: "2.4.2", title: "Taxes, subsidies, price controls and legislation in markets", notes: [], keyTerms: [], questions: [] },
        { id: "econ7-s3", code: "ECON7.3", syllabusRef: "2.4.3", title: "Regulation in the Irish economy", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ8", number: 8, subject: "economics", title: "Market Structures",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ8-s1", code: "ECON8.1", syllabusRef: "3.1.1, 3.1.2", title: "Market structures and their features", notes: [], keyTerms: [], questions: [] },
        { id: "econ8-s2", code: "ECON8.2", syllabusRef: "3.1.3, 3.1.4, 3.1.5", title: "Perfect competition", notes: [], keyTerms: [], questions: [] },
        { id: "econ8-s3", code: "ECON8.3", syllabusRef: "3.1.3, 3.1.4, 3.1.5", title: "Monopoly", notes: [], keyTerms: [], questions: [] },
        { id: "econ8-s4", code: "ECON8.4", syllabusRef: "3.1.3, 3.1.4, 3.1.6", title: "Monopolistic competition and oligopoly", notes: [], keyTerms: [], questions: [] },
        { id: "econ8-s5", code: "ECON8.5", syllabusRef: "3.1.7, 3.1.8", title: "Market concentration and competition regulation", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ9", number: 9, subject: "economics", title: "The Labour Market",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ9-s1", code: "ECON9.1", syllabusRef: "3.2.1, 3.2.2, 3.2.3, 3.2.4", title: "Factor markets and the demand for labour", notes: [], keyTerms: [], questions: [] },
        { id: "econ9-s2", code: "ECON9.2", syllabusRef: "3.2.5", title: "Marginal productivity: MPP and MRP", notes: [], keyTerms: [], questions: [] },
        { id: "econ9-s3", code: "ECON9.3", syllabusRef: "3.2.6, 3.2.7", title: "The supply of labour", notes: [], keyTerms: [], questions: [] },
        { id: "econ9-s4", code: "ECON9.4", syllabusRef: "3.2.8, 3.2.9", title: "Labour market equilibrium, intervention and wage differentials", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ10", number: 10, subject: "economics", title: "Market Failure",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ10-s1", code: "ECON10.1", syllabusRef: "3.3.1", title: "Causes of market failure", notes: [], keyTerms: [], questions: [] },
        { id: "econ10-s2", code: "ECON10.2", syllabusRef: "3.3.2", title: "Correcting market failure, and government failure", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ11", number: 11, subject: "economics", title: "National Income",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ11-s1", code: "ECON11.1", syllabusRef: "4.1.1", title: "The circular flow of income", notes: [], keyTerms: [], questions: [] },
        { id: "econ11-s2", code: "ECON11.2", syllabusRef: "4.1.2", title: "Measuring national income: GDP, GNP, GNI, GNDI and GNI*", notes: [], keyTerms: [], questions: [] },
        { id: "econ11-s3", code: "ECON11.3", syllabusRef: "4.1.3, 4.1.4", title: "Limits of national income measures and the hidden economy", notes: [], keyTerms: [], questions: [] },
        { id: "econ11-s4", code: "ECON11.4", syllabusRef: "4.1.5", title: "The multiplier", notes: [], keyTerms: [], questions: [] },
        { id: "econ11-s5", code: "ECON11.5", syllabusRef: "4.1.6", title: "Irish macro data and the business cycle", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ12", number: 12, subject: "economics", title: "Fiscal Policy and the Budget Framework",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ12-s1", code: "ECON12.1", syllabusRef: "4.2.1, 4.2.2", title: "Government revenue, expenditure and the budget balance", notes: [], keyTerms: [], questions: [] },
        { id: "econ12-s2", code: "ECON12.2", syllabusRef: "4.2.3, 4.2.4", title: "Fiscal policy and the business cycle", notes: [], keyTerms: [], questions: [] },
        { id: "econ12-s3", code: "ECON12.3", syllabusRef: "4.2.5", title: "Fiscal policy in the EU and the eurozone", notes: [], keyTerms: [], questions: [] },
        { id: "econ12-s4", code: "ECON12.4", syllabusRef: "4.2.6", title: "Taxation and inequality", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ13", number: 13, subject: "economics", title: "Employment and Unemployment",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ13-s1", code: "ECON13.1", syllabusRef: "4.3.1", title: "Ireland's labour force", notes: [], keyTerms: [], questions: [] },
        { id: "econ13-s2", code: "ECON13.2", syllabusRef: "4.3.2", title: "Unemployment: causes and impact", notes: [], keyTerms: [], questions: [] },
        { id: "econ13-s3", code: "ECON13.3", syllabusRef: "4.3.3", title: "Employment and poverty", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ14", number: 14, subject: "economics", title: "Monetary Policy and the Price Level",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ14-s1", code: "ECON14.1", syllabusRef: "4.4.1", title: "Inflation and the Consumer Price Index", notes: [], keyTerms: [], questions: [] },
        { id: "econ14-s2", code: "ECON14.2", syllabusRef: "4.4.2", title: "Causes and consequences of inflation and deflation", notes: [], keyTerms: [], questions: [] },
        { id: "econ14-s3", code: "ECON14.3", syllabusRef: "4.4.3, 4.4.4", title: "Central banks, the ECB and Ireland in the eurozone", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ15", number: 15, subject: "economics", title: "The Financial Sector",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ15-s1", code: "ECON15.1", syllabusRef: "4.5.1, 4.5.3", title: "The money market and interest rates", notes: [], keyTerms: [], questions: [] },
        { id: "econ15-s2", code: "ECON15.2", syllabusRef: "4.5.2", title: "Credit creation", notes: [], keyTerms: [], questions: [] },
        { id: "econ15-s3", code: "ECON15.3", syllabusRef: "4.5.4", title: "Financial institutions and regulators", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ16", number: 16, subject: "economics", title: "Economic Growth and Development",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ16-s1", code: "ECON16.1", syllabusRef: "5.1.1, 5.1.2", title: "Profiling countries and the sources of growth", notes: [], keyTerms: [], questions: [] },
        { id: "econ16-s2", code: "ECON16.2", syllabusRef: "5.1.3", title: "Ireland and a less-developed country: the IHDI", notes: [], keyTerms: [], questions: [] },
        { id: "econ16-s3", code: "ECON16.3", syllabusRef: "5.1.4", title: "Ireland's overseas development programme", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ17", number: 17, subject: "economics", title: "Globalisation",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ17-s1", code: "ECON17.1", syllabusRef: "5.2.1", title: "Globalisation and its implications", notes: [], keyTerms: [], questions: [] },
        { id: "econ17-s2", code: "ECON17.2", syllabusRef: "5.2.2, 5.2.3", title: "Multinationals and FDI in Ireland", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "econ18", number: 18, subject: "economics", title: "International Trade and Competitiveness",
      examQuestions: [],
      learningOutcomes: [
        { id: "econ18-s1", code: "ECON18.1", syllabusRef: "5.3.1, 5.3.2", title: "Irish trade and the balance of payments", notes: [], keyTerms: [], questions: [] },
        { id: "econ18-s2", code: "ECON18.2", syllabusRef: "5.3.3, 5.3.4", title: "Competitiveness and comparative advantage", notes: [], keyTerms: [], questions: [] },
        { id: "econ18-s3", code: "ECON18.3", syllabusRef: "5.3.5", title: "Free trade, protection and fair trade", notes: [], keyTerms: [], questions: [] },
        { id: "econ18-s4", code: "ECON18.4", syllabusRef: "5.3.6", title: "Exchange rates", notes: [], keyTerms: [], questions: [] },
        { id: "econ18-s5", code: "ECON18.5", syllabusRef: "5.3.7", title: "Trade agreements and global institutions", notes: [], keyTerms: [], questions: [] },
      ],
    },
    /* Chapters and subsections follow course-outlines/accounting.md (approved 2026-12-11; syllabus
       introduced 1995, first examined 1997). syllabusRef is the syllabus section (the outline maps each subsection to its §items). */
    {
      id: "acc1", number: 1, subject: "accounting", title: "The Conceptual Framework of Accounting",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc1-s1", code: "ACC1.1", syllabusRef: "8.1", title: "Purpose, users and qualities of accounting information", notes: [], keyTerms: [], questions: [] },
        { id: "acc1-s2", code: "ACC1.2", syllabusRef: "8.1", title: "Concepts, conventions, bases and policies", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc2", number: 2, subject: "accounting", title: "The Regulatory Framework of Accounting (HL)",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc2-s1", code: "ACC2.1", syllabusRef: "8.2", title: "Regulation, the true and fair view and the auditor", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc3", number: 3, subject: "accounting", title: "Accounting Records and Double Entry",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc3-s1", code: "ACC3.1", syllabusRef: "8.3.1, 8.11", title: "Source documents, day books, the ledger and the trial balance (incl. computers and spreadsheets, 8.11)", notes: [], keyTerms: [], questions: [] },
        { id: "acc3-s2", code: "ACC3.2", syllabusRef: "8.3.1, 8.11", title: "Capital and revenue; VAT, PAYE and PRSI", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc4", number: 4, subject: "accounting", title: "Accruals, Prepayments and Bad Debts",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc4-s1", code: "ACC4.1", syllabusRef: "8.3.1", title: "Accruals and prepayments", notes: [], keyTerms: [], questions: [] },
        { id: "acc4-s2", code: "ACC4.2", syllabusRef: "8.3.1", title: "Bad debts and the provision for bad debts", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc5", number: 5, subject: "accounting", title: "Depreciation and Revaluation of Fixed Assets",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc5-s1", code: "ACC5.1", syllabusRef: "8.3.1", title: "Depreciation methods and the ledger accounts", notes: [], keyTerms: [], questions: [] },
        { id: "acc5-s2", code: "ACC5.2", syllabusRef: "8.3.1", title: "Disposals, additions and revaluation", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc6", number: 6, subject: "accounting", title: "Bank Reconciliation Statements",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc6-s1", code: "ACC6.1", syllabusRef: "8.3.2", title: "Bank reconciliation", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc7", number: 7, subject: "accounting", title: "Control Accounts",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc7-s1", code: "ACC7.1", syllabusRef: "8.3.3", title: "Debtors and creditors control accounts", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc8", number: 8, subject: "accounting", title: "Correction of Errors and Suspense Accounts",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc8-s1", code: "ACC8.1", syllabusRef: "8.3.4", title: "Errors, the journal and the suspense account", notes: [], keyTerms: [], questions: [] },
        { id: "acc8-s2", code: "ACC8.2", syllabusRef: "8.3.4", title: "Corrected net profit and balance sheet (HL)", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc9", number: 9, subject: "accounting", title: "Tabular Statements",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc9-s1", code: "ACC9.1", syllabusRef: "8.3.1, 8.5", title: "The effect of transactions on the balance sheet", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc10", number: 10, subject: "accounting", title: "Final Accounts of a Sole Trader",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc10-s1", code: "ACC10.1", syllabusRef: "8.4", title: "Trading, profit and loss account and balance sheet", notes: [], keyTerms: [], questions: [] },
        { id: "acc10-s2", code: "ACC10.2", syllabusRef: "8.4", title: "Year-end adjustments in the final accounts", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc11", number: 11, subject: "accounting", title: "Company Capital, Reserves and Loans",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc11-s1", code: "ACC11.1", syllabusRef: "8.5.1", title: "Share capital, reserves and loan capital", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc12", number: 12, subject: "accounting", title: "Final Accounts of a Limited Company",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc12-s1", code: "ACC12.1", syllabusRef: "8.5.2", title: "Company profit and loss account: interest, tax and dividends", notes: [], keyTerms: [], questions: [] },
        { id: "acc12-s2", code: "ACC12.2", syllabusRef: "8.5.2", title: "Company balance sheet and revaluation", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc13", number: 13, subject: "accounting", title: "Published Accounts and Annual Reports (HL)",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc13-s1", code: "ACC13.1", syllabusRef: "8.5.3", title: "Directors, auditors and the annual report", notes: [], keyTerms: [], questions: [] },
        { id: "acc13-s2", code: "ACC13.2", syllabusRef: "8.5.3", title: "Published profit and loss account and balance sheet with notes", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc14", number: 14, subject: "accounting", title: "Manufacturing Accounts",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc14-s1", code: "ACC14.1", syllabusRef: "8.6.1", title: "The manufacturing account and unit cost", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc15", number: 15, subject: "accounting", title: "Stock: Valuation, Mark-up and Margin",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc15-s1", code: "ACC15.1", syllabusRef: "8.6.2", title: "Stock valuation and its effect on profit", notes: [], keyTerms: [], questions: [] },
        { id: "acc15-s2", code: "ACC15.2", syllabusRef: "8.6.2", title: "Mark-up, margin and stock turnover", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc16", number: 16, subject: "accounting", title: "Club Accounts",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc16-s1", code: "ACC16.1", syllabusRef: "8.6.3", title: "Club records and the receipts and payments account", notes: [], keyTerms: [], questions: [] },
        { id: "acc16-s2", code: "ACC16.2", syllabusRef: "8.6.3", title: "Income and expenditure account and balance sheet", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc17", number: 17, subject: "accounting", title: "Accounts of Service Firms",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc17-s1", code: "ACC17.1", syllabusRef: "8.6.3", title: "Service firm final accounts", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc18", number: 18, subject: "accounting", title: "Departmental Accounts",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc18-s1", code: "ACC18.1", syllabusRef: "8.6.4", title: "Departmental trading and profit and loss accounts", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc19", number: 19, subject: "accounting", title: "Farm Accounts",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc19-s1", code: "ACC19.1", syllabusRef: "8.6.5", title: "Farm records and final accounts", notes: [], keyTerms: [], questions: [] },
        { id: "acc19-s2", code: "ACC19.2", syllabusRef: "8.6.5", title: "Enterprise analysis and farm decisions", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc20", number: 20, subject: "accounting", title: "Incomplete Records",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc20-s1", code: "ACC20.1", syllabusRef: "8.7", title: "The net worth method", notes: [], keyTerms: [], questions: [] },
        { id: "acc20-s2", code: "ACC20.2", syllabusRef: "8.7", title: "Final accounts from incomplete records (control accounts; mark-up, margin and ratios (HL))", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc21", number: 21, subject: "accounting", title: "Cash Flow Statements",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc21-s1", code: "ACC21.1", syllabusRef: "8.8", title: "Profit and cash; the reconciliation of operating profit", notes: [], keyTerms: [], questions: [] },
        { id: "acc21-s2", code: "ACC21.2", syllabusRef: "8.8", title: "The cash flow statement and what it shows", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc22", number: 22, subject: "accounting", title: "Interpretation of Accounts",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc22-s1", code: "ACC22.1", syllabusRef: "8.9", title: "Ratio analysis: users, purpose and limits", notes: [], keyTerms: [], questions: [] },
        { id: "acc22-s2", code: "ACC22.2", syllabusRef: "8.9", title: "Calculating the ratios", notes: [], keyTerms: [], questions: [] },
        { id: "acc22-s3", code: "ACC22.3", syllabusRef: "8.9", title: "Interpreting ratios and writing reports", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc23", number: 23, subject: "accounting", title: "Management Accounting and Cost Behaviour",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc23-s1", code: "ACC23.1", syllabusRef: "8.10", title: "Management accounting and cost classification", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc24", number: 24, subject: "accounting", title: "Product Costing",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc24-s1", code: "ACC24.1", syllabusRef: "8.10", title: "Overhead apportionment, absorption rates and job costing", notes: [], keyTerms: [], questions: [] },
        { id: "acc24-s2", code: "ACC24.2", syllabusRef: "8.10", title: "Under- and over-absorption and stock valuation in costing", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc25", number: 25, subject: "accounting", title: "Marginal Costing and Break-even Analysis",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc25-s1", code: "ACC25.1", syllabusRef: "8.10", title: "Contribution, break-even and margin of safety", notes: [], keyTerms: [], questions: [] },
        { id: "acc25-s2", code: "ACC25.2", syllabusRef: "8.10", title: "Sensitivity analysis and decisions (HL)", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc26", number: 26, subject: "accounting", title: "Budgets and the Master Budget",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc26-s1", code: "ACC26.1", syllabusRef: "8.10", title: "Budgeting: purpose and process", notes: [], keyTerms: [], questions: [] },
        { id: "acc26-s2", code: "ACC26.2", syllabusRef: "8.10", title: "Functional budgets and the master budget", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc27", number: 27, subject: "accounting", title: "Cash Budgets",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc27-s1", code: "ACC27.1", syllabusRef: "8.10", title: "The cash budget", notes: [], keyTerms: [], questions: [] },
      ],
    },
    {
      id: "acc28", number: 28, subject: "accounting", title: "Flexible Budgets and Budgetary Control (HL)",
      examQuestions: [],
      learningOutcomes: [
        { id: "acc28-s1", code: "ACC28.1", syllabusRef: "8.10", title: "Flexible budgets and comparing actual with budget", notes: [], keyTerms: [], questions: [] },
      ],
    },
  ],
};
