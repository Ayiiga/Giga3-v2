import type { TechBankQuestion } from "../academy/techBanks/techBankTypes";

const subjects = {
  "wassce-english": {
    label: "English Language",
    items: [
      ["Comprehension", "Inference", "The chairperson thanked members for their ‘remarkable punctuality’ after starting the meeting half an hour late because most seats were empty. What is the likely effect of the quoted expression?", "It criticises the late arrivals through irony.", "It praises the members who arrived late.", "It blames the chairperson for ending the meeting early.", "It signals that the meeting time was changed.", "The apparent praise contradicts the circumstances and is used to criticise lateness."],
      ["Lexis and Structure", "Sentence interpretation", "Which sentence has the same meaning as ‘Had the driver checked the fuel gauge, the bus would not have stopped’?", "The driver did not check the gauge, and the bus stopped.", "The driver checked the gauge after the bus stopped.", "The driver checked the gauge, but the bus still stopped.", "The bus stopped so that the driver could check the gauge.", "The inverted conditional describes an unreal past condition and an outcome that could have been avoided."],
      ["Summary", "Selecting main ideas", "Market vendors moved their goods indoors after heavy rain damaged several outdoor stalls. Which summary retains the main action and its reason?", "Rain damage to outdoor stalls prompted vendors to move their goods indoors.", "Vendors moved their goods indoors so that repairs could begin.", "Heavy rain damaged the goods after vendors moved them indoors.", "Vendors moved outdoors after rain damaged indoor stalls.", "The summary keeps the move and its stated cause without adding repairs or changing what was damaged."],
    ],
  },
  "wassce-core-mathematics": {
    label: "Core Mathematics",
    items: [
      ["Number", "Sets", "Of 48 learners, 30 study French, 25 study ICT and five study neither. How many study both?", "12", "7", "18", "43", "43 study at least one subject. The overlap is 30 + 25 − 43 = 12."],
      ["Number", "Indices", "If 3 raised to the power 2x equals 81, find x.", "2", "4", "9", "40.5", "81 equals 3 raised to the fourth power, so 2x = 4 and x = 2."],
      ["Algebra", "Simultaneous equations", "Two exercise books and one pen cost GH₵19. One exercise book and two pens cost GH₵14. What is the cost of one exercise book?", "GH₵8", "GH₵3", "GH₵5", "GH₵11", "Let the prices be b and p. Eliminating p from 2b + p = 19 and b + 2p = 14 gives 3b = 24."],
      ["Algebra", "Linear inequalities", "Which interval is the solution of 4 − 3x ≥ 10?", "x ≤ −2", "x ≥ −2", "x ≤ 2", "x ≥ 2", "Subtract 4 to get −3x ≥ 6. Dividing by −3 reverses the sign, giving x ≤ −2."],
      ["Geometry and Mensuration", "Similarity", "Two similar solids have corresponding lengths in the ratio 2:3. If the smaller solid has volume 40 cm³, find the larger volume.", "135 cm³", "60 cm³", "90 cm³", "120 cm³", "The volume scale factor is (3/2)³ = 27/8. Multiply 40 by 27/8 to get 135."],
      ["Geometry and Mensuration", "Coordinate geometry", "A line passes through (2, 3) and (6, 11). What is its equation?", "y = 2x − 1", "y = 2x + 1", "y = 4x − 5", "y = x + 1", "The gradient is (11 − 3)/(6 − 2) = 2. Substituting (2, 3) gives intercept −1."],
      ["Statistics and Probability", "Grouped data", "The intervals 0–9, 10–19 and 20–29 have frequencies 3, 7 and 5 respectively. Which interval contains the median observation?", "10–19", "0–9", "20–29", "The median is exactly 19", "There are 15 observations, so the median is the eighth. The second interval contains positions 4 through 10."],
      ["Algebra", "Sequences", "The first three terms of a geometric sequence are 5, 15 and 45. What is the sum of the first four terms?", "200", "135", "180", "160", "The ratio is 3, so the fourth term is 135. The sum is 5 + 15 + 45 + 135 = 200."],
      ["Algebra", "Quadratic equations", "A rectangle has a perimeter of 34 cm and an area of 60 cm². What is the length of its longer side?", "12 cm", "10 cm", "15 cm", "17 cm", "The sides sum to 17 and multiply to 60. The pair 5 and 12 satisfies both conditions."],
      ["Geometry and Mensuration", "Trigonometry", "A rope of length 10 m runs from the ground to the top of a vertical pole. If it makes a 60° angle with level ground, how high is the pole?", "5√3 m", "5 m", "10√3 m", "10/√3 m", "Height is opposite the angle, so it equals 10 sin 60°, or 5√3 m."],
      ["Statistics and Probability", "Dependent events", "A bag contains five red and three blue counters. Two are drawn without replacement. What is the probability that both are red?", "5/14", "25/64", "5/8", "3/14", "Multiply 5/8 by 4/7. The second draw has four red counters left out of seven."],
    ],
  },
  "wassce-integrated-science": {
    label: "Integrated Science",
    items: [
      ["Chemistry", "Acids and bases", "A student dilutes a solution of pH 3 with distilled water. Which change is expected during moderate dilution?", "The pH rises towards 7.", "The pH falls towards 0.", "The pH immediately rises above 7.", "The pH remains exactly 3.", "Dilution lowers the concentration of hydrogen ions. The pH rises towards neutral."],
      ["Biology", "Inheritance", "A plant with genotype Tt is crossed with a plant with genotype tt. If T is completely dominant, what fraction of offspring is expected to show the recessive trait?", "1/2", "1/4", "3/4", "1", "The Tt parent supplies T or t. The tt parent supplies only t. Half the offspring are expected to be tt."],
      ["Agricultural Science", "Soil and crop production", "Two plots have the same crop and rainfall, but one is sandy and dries quickly after watering. Which treatment most directly improves water retention?", "Mix mature compost into the sandy plot.", "Mix more coarse sand into the sandy plot.", "Remove plant residues and topsoil from the sandy plot.", "Compact the sandy plot heavily before planting.", "Organic matter helps sandy soil hold moisture. Adding coarse sand or removing topsoil does not improve its organic matter content."],
    ],
  },
  "wassce-social-studies": {
    label: "Social Studies",
    items: [
      ["Governance, Politics and Stability", "Accountability", "A district assembly publishes a market project’s budget and holds public meetings on expenditure. What makes this an accountability measure?", "Residents can compare reported spending with the approved plan.", "Contractors can amend the budget without informing the assembly.", "Residents take over responsibility for paying contractors.", "The assembly no longer needs to record procurement decisions.", "Budget disclosure and progress reporting give residents evidence they can use to question decisions."],
      ["Social and Economic Development", "Distribution of income", "National income grows, yet many households report little change in their living standards. Which explanation best accounts for both observations?", "Most of the additional income accrues to a small group.", "Every household receives an equal share of the additional income.", "Every household’s real income rises at the same rate.", "Public services improve equally in every district.", "An increase in aggregate income can coexist with little improvement for many households if the gains are concentrated."],
      ["The Environment", "Sustainable development", "A district needs market space, but the proposed site is on a wetland that absorbs seasonal floodwater. Which approach best addresses both needs?", "Build on nearby higher ground and protect the wetland’s drainage function.", "Build on the wetland and direct runoff into low-lying homes.", "Drain the wetland and deepen the market foundations.", "Expand paved parking across the wetland and add warning signs.", "Moving construction to higher ground provides market space while preserving natural flood storage."],
    ],
  },
} as const;

export const wassceOriginalItems: TechBankQuestion[] = Object.entries(subjects).flatMap(([topicId, subject]) =>
  subject.items.map(([strand, subStrand, questionText, answer, b, c, d, explanation], index) => ({
    questionId: `exam-${topicId}-curriculum-v1-${index + 1}`,
    courseSlug: `exam-${topicId}`,
    topicId,
    topicLabel: subject.label,
    questionText,
    options: [answer, b, c, d],
    correctIndex: 0,
    explanation,
    difficulty: "intermediate",
    questionType: "mcq",
    sourceDocument: "Original GigaLearn practice informed by WAEC Ghana exam materials",
    sourceQuestionNumber: index + 1,
    reviewStatus: "pending_review",
      sourceType: "original_practice",
      verificationStatus: "awaiting_verification",
    tags: [strand, subStrand],
    curriculumStrand: strand,
    curriculumSubStrand: subStrand,
  })),
);

// December WASSCE theory practice: written answers use self-assessment, never automatic marks.
wassceOriginalItems.push(...([
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-1",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Inheritance",
    "questionText": "Explain what chromosomes are and state two uses of DNA profiling.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Chromosomes are DNA-containing structures associated with proteins that carry hereditary information. (2)",
      "Establish biological relationships, such as paternity, through comparison of DNA profiles. (1)",
      "Identify individuals in forensic investigations by comparing suitable DNA samples. (1)"
    ],
    "maxMarks": 4,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 1,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Inheritance"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-2",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Noble gases",
    "questionText": "Name three noble gases in the atmosphere and explain their low chemical reactivity.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Any three: helium, neon, argon, krypton, xenon. (3)",
      "Their outer electron shells are complete, so they have little tendency to gain, lose or share electrons. (2)"
    ],
    "maxMarks": 5,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 2,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Noble gases"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-3",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Post-harvest management",
    "questionText": "A farmer loses maize to mould and insects after harvesting. Explain three preventive measures.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Dry maize to a safe moisture content before storage to discourage mould. (2)",
      "Use clean, dry, pest-resistant storage containers or suitable hermetic bags. (2)",
      "Inspect grain regularly and separate damaged or infested grain to reduce spread. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 3,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Post-harvest management"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-4",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Electronics",
    "questionText": "Explain the function of an inductor and give two applications.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "An inductor stores energy in a magnetic field when current flows and opposes changes in current. (2)",
      "It is used in filters or chokes to suppress unwanted alternating signals. (1)",
      "It is used in power converters or tuned radio circuits. (1)"
    ],
    "maxMarks": 4,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 4,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Electronics"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-5",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Solar energy",
    "questionText": "Explain three applications of solar energy in everyday life.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Photovoltaic panels convert sunlight into electricity. (2)",
      "Solar water heaters transfer solar energy to water. (2)",
      "Solar dryers use heat from sunlight to remove moisture from crops. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 5,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Solar energy"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-6",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Crop classification",
    "questionText": "Give two examples each of stem tubers, tuberous roots and legumes.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Stem tubers: yam, potato. (2)",
      "Tuberous roots: cassava, sweet potato. (2)",
      "Legumes: cowpea, groundnut; other valid legumes accepted. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 6,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Crop classification"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-7",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Saponification",
    "questionText": "Explain saponification and describe the effect of adding concentrated sodium chloride solution during soap preparation.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Fats or oils react with a strong alkali to produce soap and glycerol. (2)",
      "The added salt reduces soap solubility, causing the soap to separate or precipitate. (2)"
    ],
    "maxMarks": 4,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 7,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Saponification"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-8",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Nervous system",
    "questionText": "Define reflex action and describe the pathway when a hand touches a hot surface.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "A reflex is a rapid, automatic response to a stimulus. (2)",
      "A receptor detects heat or pain and a sensory neurone carries an impulse to the spinal cord. (2)",
      "A relay neurone passes the impulse to a motor neurone, which stimulates the muscle to withdraw the hand. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 8,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Nervous system"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-9",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Mechanical energy",
    "questionText": "A stone is released from rest at a height of 15 m. Neglect air resistance and take g = 10 m/s². Calculate its speed immediately before impact.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Apply conservation of mechanical energy: mgh = ½mv². (2)",
      "v² = 2 × 10 × 15 = 300 m²/s². (1)",
      "v = √300 ≈ 17.3 m/s. (1)"
    ],
    "maxMarks": 4,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 9,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Mechanical energy"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-10",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Genetic variation",
    "questionText": "Explain three mechanisms that introduce genetic variation in sexually reproducing organisms.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Mutation creates new alleles by altering DNA. (2)",
      "Crossing over during meiosis recombines alleles on homologous chromosomes. (2)",
      "Independent assortment or random fertilisation produces different combinations of alleles. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 10,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Genetic variation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-11",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Weather and motion",
    "questionText": "A moving air mass travels at a constant speed of 18 m/s for 25 minutes. Calculate the distance travelled in kilometres.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Time = 25 × 60 = 1500 s. (1)",
      "Distance = speed × time = 18 × 1500 = 27,000 m. (2)",
      "Distance = 27 km. (1)"
    ],
    "maxMarks": 4,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 11,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Weather and motion"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-12",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Radioactivity",
    "questionText": "What are radioisotopes? Explain two beneficial uses.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Radioisotopes are isotopes with unstable nuclei that undergo radioactive decay. (2)",
      "Medical tracers can help image or monitor organs; suitable isotopes can treat certain cancers. (2 for one valid explanation)",
      "Industrial tracers detect leaks or measure thickness; carbon-14 dating estimates ages of suitable organic materials. (2 for one distinct valid use)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 12,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Radioactivity"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-13",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Animal reproduction",
    "questionText": "State four signs that a cow is approaching parturition.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Udder enlargement or colostrum production. (1)",
      "Relaxation of pelvic ligaments. (1)",
      "Swollen vulva or mucus discharge. (1)",
      "Restlessness, isolation or frequent lying down and rising. (1)"
    ],
    "maxMarks": 4,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 13,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Animal reproduction"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-14",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Organic chemistry",
    "questionText": "Identify the functional groups in CH3COOH, CH3CH2OH and CH2=CH2.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "CH3COOH: carboxyl group (–COOH). (1)",
      "CH3CH2OH: hydroxyl group (–OH). (1)",
      "CH2=CH2: carbon–carbon double bond (alkene). (1)"
    ],
    "maxMarks": 3,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 14,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Organic chemistry"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-15",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Vegetable production",
    "questionText": "Explain how soil type, accessibility and slope influence selection of a lettuce farm site.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Fertile, well-drained soil supports roots and avoids waterlogging. (2)",
      "Accessibility helps transport inputs and perishable produce quickly. (2)",
      "A gently sloping or level site reduces erosion and facilitates irrigation. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 15,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Vegetable production"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-16",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Personal hygiene",
    "questionText": "Explain three ways poor personal hygiene can affect health.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Failure to wash hands can spread pathogens causing diarrhoeal illnesses. (2)",
      "Poor oral hygiene can contribute to dental caries and gum disease. (2)",
      "Inadequate skin hygiene can contribute to certain skin infections. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 16,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Personal hygiene"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-17",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Electromagnetism",
    "questionText": "Describe how a simple electromagnet works and give two applications.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Electric current through a coil creates a magnetic field. (2)",
      "A soft iron core strengthens the field and loses most magnetism when current is switched off. (1)",
      "Any two: electric bells, relays, magnetic lifting cranes, loudspeakers. (2)"
    ],
    "maxMarks": 5,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 17,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Electromagnetism"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-18",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Poultry management",
    "questionText": "Explain three management measures that can reduce cannibalism in a poultry flock.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Provide sufficient floor space to reduce crowding and stress. (2)",
      "Provide adequate balanced feed and water with sufficient access points. (2)",
      "Manage lighting and separate injured or aggressive birds to reduce pecking. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 18,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Poultry management"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-19",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Optics",
    "questionText": "Explain the formation of a primary rainbow in sunlight after rainfall.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Sunlight refracts and disperses into colours on entering droplets. (2)",
      "Light reflects internally at the back of droplets. (1)",
      "Light refracts again as it exits, with colours reaching the observer at different angles. (2)"
    ],
    "maxMarks": 5,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 19,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Optics"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-20",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Ecosystems",
    "questionText": "Explain three reasons why energy transferred to the next trophic level is less than energy available at the previous level.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Organisms use energy in respiration; much is released as heat. (2)",
      "Not all biomass is eaten by the next consumer. (2)",
      "Some ingested material is not digested and is lost in waste. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 20,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Ecosystems"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-21",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Solution concentration",
    "questionText": "Calculate the molar concentration of a solution made by dissolving 12 g of NaOH and making the solution up to 750 cm³. Relative atomic masses: Na = 23, O = 16, H = 1.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Molar mass of NaOH = 40 g/mol. (1)",
      "Amount = 12 ÷ 40 = 0.30 mol. (1)",
      "Volume = 0.750 dm³. (1)",
      "Concentration = 0.30 ÷ 0.750 = 0.40 mol/dm³. (1)"
    ],
    "maxMarks": 4,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 21,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Solution concentration"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-22",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Photosynthesis",
    "questionText": "Explain the roles of light, chlorophyll, water and carbon dioxide during photosynthesis.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Light supplies energy. (1)",
      "Chlorophyll absorbs light energy. (1)",
      "Water provides hydrogen/electrons and oxygen is released during light-dependent reactions. (1)",
      "Carbon dioxide supplies carbon for carbohydrate synthesis. (1)"
    ],
    "maxMarks": 4,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 22,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Photosynthesis"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-23",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Respiration",
    "questionText": "Compare aerobic respiration and anaerobic respiration in human skeletal muscle.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Aerobic respiration requires oxygen; anaerobic energy release can occur without sufficient oxygen. (2)",
      "Aerobic respiration yields more ATP per glucose molecule. (2)",
      "Aerobic products include carbon dioxide and water; anaerobic glycolysis produces lactate. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 23,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Respiration"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-24",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Newton's laws",
    "questionText": "A trolley of mass 35 kg accelerates at 2.4 m/s². Calculate the net force and explain what happens to acceleration if the net force doubles without changing mass.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "F = ma. (1)",
      "F = 35 × 2.4 = 84 N. (2)",
      "Acceleration doubles to 4.8 m/s² because acceleration is directly proportional to net force at constant mass. (2)"
    ],
    "maxMarks": 5,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 24,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Newton's laws"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-written-25",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Digestion",
    "questionText": "Explain one digestive function each of the mouth, stomach, small intestine and liver.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Mouth: chewing breaks food into smaller pieces; saliva begins starch digestion. (2)",
      "Stomach: churns food and uses acid and pepsin for protein digestion. (2)",
      "Small intestine: completes much digestion and absorbs nutrients. (2)",
      "Liver: produces bile that emulsifies fats. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 25,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Digestion"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-1",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Family systems",
    "questionText": "Explain four consequences of weakening extended-family support for a household.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Reduced financial or material support during emergencies. (2)",
      "Reduced access to shared childcare or eldercare. (2)",
      "Less opportunity for intergenerational transmission of values and knowledge. (2)",
      "Greater isolation or pressure on immediate caregivers. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 1,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Family systems"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-2",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Personal development",
    "questionText": "Explain three ways an adolescent living away from family can maintain personal development.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Seek support from a trusted adult or counsellor for guidance. (2)",
      "Develop a study routine and realistic goals. (2)",
      "Build supportive friendships and maintain safe contact with family when possible. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 2,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Personal development"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-3",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Adolescent health",
    "questionText": "Distinguish adolescent reproductive health from adolescent reproductive rights.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Reproductive health concerns physical, mental and social well-being in relation to the reproductive system and sexuality. (2)",
      "Reproductive rights concern informed choices, privacy, access to appropriate information and services, and freedom from coercion or discrimination, consistent with applicable law. (2)"
    ],
    "maxMarks": 4,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 3,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Adolescent health"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-4",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Adolescent health",
    "questionText": "Explain four practical strategies for maintaining health in a school environment.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Practise handwashing and personal hygiene to reduce infections. (2)",
      "Eat balanced meals and drink safe water to support growth. (2)",
      "Seek guidance or medical care for health concerns. (2)",
      "Exercise, rest adequately and avoid harmful substances. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 4,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Adolescent health"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-5",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Education",
    "questionText": "Distinguish informal education from non-formal education using an example of each.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Informal education occurs through everyday experience, such as learning a home skill from a relative. (2)",
      "Non-formal education is organised learning outside the formal education system, such as a community literacy class. (2)"
    ],
    "maxMarks": 4,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 5,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Education"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-6",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Technical education",
    "questionText": "Explain four strategies for making technical and vocational education more useful for young people in Ghana.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Equip workshops with suitable modern tools and safety facilities. (2)",
      "Partner with employers to provide supervised apprenticeships and placements. (2)",
      "Support teacher training and curricula that reflect labour-market needs. (2)",
      "Improve access through scholarships, guidance and inclusive facilities. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 6,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Social and Economic Development",
      "Technical education"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-7",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Parenting",
    "questionText": "Explain four responsibilities of parents or caregivers towards adolescents.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Provide basic needs such as food, shelter and healthcare. (2)",
      "Support education and opportunities to develop skills. (2)",
      "Offer emotional support, guidance and age-appropriate boundaries. (2)",
      "Protect adolescents from exploitation, abuse and neglect. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 7,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Parenting"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-8",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Family conflict",
    "questionText": "A teenager and caregiver disagree over study time and household chores. Explain four peaceful ways of resolving the disagreement.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Listen to each person's concerns without interruption. (2)",
      "Explain needs respectfully without insults. (2)",
      "Negotiate a realistic timetable with agreed responsibilities. (2)",
      "Use a trusted neutral mediator if direct discussion does not resolve the conflict. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 8,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Family conflict"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-9",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Constitutional rule",
    "questionText": "Explain four possible consequences of a breakdown in constitutional rule.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Weakening of checks and balances can allow abuse of power. (2)",
      "Civil liberties may be restricted without proper safeguards. (2)",
      "Political uncertainty may undermine investment and public services. (2)",
      "Disputes over legitimacy can increase instability or violence. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 9,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Governance, Politics and Stability",
      "Constitutional rule"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-10",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Constitutionalism",
    "questionText": "Explain four measures that strengthen constitutionalism.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Maintain independent courts that can enforce constitutional limits. (2)",
      "Strengthen legislative oversight of the executive. (2)",
      "Support credible elections and peaceful transfers of power. (2)",
      "Promote civic education, independent media and lawful public participation. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 10,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Governance, Politics and Stability",
      "Constitutionalism"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-11",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Chieftaincy conflicts",
    "questionText": "Explain four ways unresolved chieftaincy disputes may hinder community development.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Insecurity can disrupt schooling and business. (2)",
      "Property damage can divert resources to reconstruction. (2)",
      "Displacement can interrupt livelihoods and access to services. (2)",
      "Mistrust can hinder cooperation on local development projects. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 11,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Governance, Politics and Stability",
      "Chieftaincy conflicts"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-12",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Conflict resolution",
    "questionText": "Explain four approaches government and community leaders can use to prevent inter-ethnic conflict.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Support impartial mediation and dialogue between affected groups. (2)",
      "Apply laws fairly and protect vulnerable people. (2)",
      "Promote equitable access to services and opportunities. (2)",
      "Establish early-warning and community peacebuilding arrangements. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 12,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Governance, Politics and Stability",
      "Conflict resolution"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-13",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "International trade",
    "questionText": "Explain four benefits of international trade to Ghana.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Exports can generate foreign exchange. (2)",
      "Imports can provide equipment and goods not efficiently produced locally. (2)",
      "Access to larger markets can support business expansion and employment. (2)",
      "International commercial links may promote technology and knowledge transfer. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 13,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Social and Economic Development",
      "International trade"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-14",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "International trade",
    "questionText": "Explain four strategies to reduce Ghana's vulnerability to external trade shocks.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Diversify export products and markets. (2)",
      "Develop local processing to increase the value of exports. (2)",
      "Improve domestic productivity and quality standards. (2)",
      "Use prudent reserves, trade risk management or targeted lawful support for affected producers. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 14,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Social and Economic Development",
      "International trade"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-15",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Self-confidence",
    "questionText": "Define self-confidence and explain three constructive ways to develop it.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Self-confidence is belief in one's ability and judgement. (2)",
      "Set attainable goals and reflect on progress. (2)",
      "Practise relevant skills and seek constructive feedback. (2)",
      "Learn from mistakes and seek supportive relationships. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 15,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Self-confidence"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-16",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Child welfare",
    "questionText": "Explain four signs that a child may need welfare support and one appropriate response by a school.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Persistent hunger, unsafe work, unexplained prolonged absence or unmet healthcare needs are possible indicators; each valid sign earns 1. (4)",
      "Follow safeguarding procedures and assess or refer concerns to appropriate professionals rather than assuming parental neglect from poverty or appearance alone. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 16,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Child welfare"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-17",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Environmental conservation",
    "questionText": "Explain four practical ways a community can conserve its physical environment.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Restore vegetation and protect trees to reduce erosion. (2)",
      "Separate and dispose of waste responsibly to reduce pollution. (2)",
      "Protect water bodies from dumping and harmful extraction. (2)",
      "Use sustainable farming and enforce environmental rules fairly. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 17,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Environmental conservation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-18",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Forms of education",
    "questionText": "Compare formal and non-formal education using three features.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Formal education generally follows recognised institutional stages; non-formal programmes operate outside that system. (2)",
      "Formal programmes commonly follow standard curricula; non-formal programmes are often tailored to participant needs. (2)",
      "Formal study often leads to recognised qualifications; non-formal courses may also certify skills but are more varied in assessment. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 18,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Forms of education"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-19",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Informal learning",
    "questionText": "Explain four characteristics of informal education.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "It develops through everyday experiences rather than a prescribed programme. (2)",
      "It may occur at home, work or in the community. (2)",
      "Parents, peers, observation and participation can facilitate learning. (2)",
      "It normally does not require formal assessment or qualifications. (2)"
    ],
    "maxMarks": 8,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 19,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "The Environment",
      "Informal learning"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-written-20",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Conflict management",
    "questionText": "Define conflict management and distinguish mediation from negotiation.",
    "options": [],
    "correctIndex": -1,
    "markingGuide": [
      "Conflict management uses strategies to prevent escalation and handle disagreements constructively. (2)",
      "Negotiation involves parties discussing and seeking an agreement directly. (2)",
      "Mediation involves a neutral third party facilitating communication and settlement. (2)"
    ],
    "maxMarks": 6,
    "explanation": "Compare your response with the marking guide; accept equivalent scientifically or conceptually correct answers.",
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style revision informed by user-supplied trial topics; not an official examination",
    "sourceQuestionNumber": 20,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Governance, Politics and Stability",
      "Conflict management"
    ]
  }
] satisfies TechBankQuestion[]));

// WASSCE English expansion: original objective and written revision.
wassceOriginalItems.push(...([
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-1",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Concord",
    "questionText": "Neither the drivers nor the conductor ___ willing to accept responsibility.",
    "options": [
      "was",
      "were",
      "are",
      "have been"
    ],
    "correctIndex": 0,
    "explanation": "With neither...nor, agreement follows the nearer subject, conductor.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 1,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Concord"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-2",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Concord",
    "questionText": "A number of applicants ___ submitted their forms already.",
    "options": [
      "has",
      "have",
      "is",
      "was"
    ],
    "correctIndex": 1,
    "explanation": "A number of followed by a plural noun takes a plural verb.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 2,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Concord"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-3",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Tense",
    "questionText": "By next June, Efua ___ at the clinic for ten years.",
    "options": [
      "has worked",
      "had worked",
      "will have worked",
      "works"
    ],
    "correctIndex": 2,
    "explanation": "The future perfect indicates completion or accumulated duration by a future point.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 3,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Tense"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-4",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Conditionals",
    "questionText": "If the alarm had sounded earlier, the occupants ___ sooner.",
    "options": [
      "would escape",
      "will escape",
      "had escaped",
      "would have escaped"
    ],
    "correctIndex": 3,
    "explanation": "The unreal past condition takes would have plus a past participle.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 4,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Conditionals"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-5",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Relative clauses",
    "questionText": "The woman ___ bicycle was stolen reported the incident.",
    "options": [
      "whose",
      "whom",
      "which",
      "who"
    ],
    "correctIndex": 0,
    "explanation": "Whose expresses possession.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 5,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Relative clauses"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-6",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Indirect questions",
    "questionText": "Choose the correct question: Could you explain ___?",
    "options": [
      "why did the machine stop",
      "why the machine stopped",
      "why does the machine stopped",
      "why stopped the machine"
    ],
    "correctIndex": 1,
    "explanation": "Embedded questions use statement word order.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 6,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Indirect questions"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-7",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Subjunctive",
    "questionText": "The committee recommended that each candidate ___ present at the interview.",
    "options": [
      "is",
      "was",
      "be",
      "has been"
    ],
    "correctIndex": 2,
    "explanation": "A recommendation may be followed by the mandative subjunctive base form be.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 7,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Subjunctive"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-8",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Comparison",
    "questionText": "Of the two proposals, the second is the ___.",
    "options": [
      "most practical",
      "much practical",
      "very practical",
      "more practical"
    ],
    "correctIndex": 3,
    "explanation": "The comparative form compares two items.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 8,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Comparison"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-9",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Modifiers",
    "questionText": "Which sentence clearly states that Kojo was carrying the basket?",
    "options": [
      "Carrying the basket, Kojo walked past the gate.",
      "Carrying the basket, the gate was passed by Kojo.",
      "The gate, carrying the basket, was passed by Kojo.",
      "Carrying the basket, the path led Kojo to the gate."
    ],
    "correctIndex": 0,
    "explanation": "The introductory participial phrase modifies the following subject, Kojo.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 9,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Modifiers"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-10",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Parallel structure",
    "questionText": "Choose the sentence with parallel grammatical structure.",
    "options": [
      "She enjoys reading, to swim and cycling.",
      "She enjoys reading, swimming and cycling.",
      "She enjoys to read, swimming and cycle.",
      "She enjoys read, to swim and cycling."
    ],
    "correctIndex": 1,
    "explanation": "All three coordinated objects are gerunds.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 10,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Parallel structure"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-11",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Prepositions",
    "questionText": "The treasurer must account ___ every cedi spent on the project.",
    "options": [
      "to",
      "with",
      "for",
      "by"
    ],
    "correctIndex": 2,
    "explanation": "Account for means explain or justify.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 11,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Prepositions"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-12",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Verb patterns",
    "questionText": "The manager objected to ___ the deadline without consultation.",
    "options": [
      "change",
      "have changed",
      "be changed",
      "changing"
    ],
    "correctIndex": 3,
    "explanation": "To here is a preposition and takes a gerund.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 12,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Verb patterns"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-13",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Pronoun reference",
    "questionText": "In “The committee sent its report to the board, which rejected it,” what does which refer to?",
    "options": [
      "the board",
      "the report",
      "the committee",
      "the rejection"
    ],
    "correctIndex": 0,
    "explanation": "The relative clause follows and describes the board.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 13,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Pronoun reference"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-14",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Voice",
    "questionText": "Choose the passive equivalent of “The technicians are installing the equipment.”",
    "options": [
      "The equipment was installed by the technicians.",
      "The equipment is being installed by the technicians.",
      "The equipment has been installed by the technicians.",
      "The equipment is installed by the technicians."
    ],
    "correctIndex": 1,
    "explanation": "Present continuous passive uses is being plus past participle.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 14,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Voice"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-15",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Question tags",
    "questionText": "The visitors scarcely knew the route, ___?",
    "options": [
      "didn't they",
      "do they",
      "did they",
      "weren't they"
    ],
    "correctIndex": 2,
    "explanation": "Scarcely has negative force, so the tag is positive.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 15,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Question tags"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-16",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Context",
    "questionText": "The auditor described the missing receipts as a discrepancy. What does discrepancy mean here?",
    "options": [
      "an agreement",
      "a prediction",
      "a concession",
      "an inconsistency"
    ],
    "correctIndex": 3,
    "explanation": "A discrepancy is a difference between things expected to agree.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 16,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Context"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-17",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Context",
    "questionText": "The lawyer's argument was cogent. Which word is nearest in meaning?",
    "options": [
      "convincing",
      "lengthy",
      "hesitant",
      "ambiguous"
    ],
    "correctIndex": 0,
    "explanation": "Cogent describes reasoning that is clear and persuasive.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 17,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Context"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-18",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Antonyms",
    "questionText": "Choose the opposite of frugal in the context of spending money.",
    "options": [
      "economical",
      "extravagant",
      "prudent",
      "thrifty"
    ],
    "correctIndex": 1,
    "explanation": "A frugal person spends carefully; an extravagant person spends excessively.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 18,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Antonyms"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-19",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Collocation",
    "questionText": "Which phrase is standard English?",
    "options": [
      "lift an objection",
      "rise an objection",
      "raise an objection",
      "grow an objection"
    ],
    "correctIndex": 2,
    "explanation": "Raise an objection is the conventional collocation.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 19,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Collocation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-20",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Phrasal verbs",
    "questionText": "The team decided to put off the inspection until the rains stopped. Put off means ___.",
    "options": [
      "cancel permanently",
      "carry out",
      "bring forward",
      "postpone"
    ],
    "correctIndex": 3,
    "explanation": "To put off an event is to delay it.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 20,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Phrasal verbs"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-21",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Idioms",
    "questionText": "When the new chairperson broke the ice, the discussion became relaxed. What did she do?",
    "options": [
      "Reduced initial social tension",
      "Ended the discussion abruptly",
      "Introduced a contentious accusation",
      "Stopped people from speaking"
    ],
    "correctIndex": 0,
    "explanation": "Breaking the ice means making people feel more comfortable at first.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 21,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Idioms"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-22",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Register",
    "questionText": "Which expression is appropriate in a formal report?",
    "options": [
      "We found a bunch of weird things.",
      "The investigation revealed several inconsistencies.",
      "Things were kind of mixed up.",
      "You wouldn't believe what we found."
    ],
    "correctIndex": 1,
    "explanation": "The first uses precise neutral formal language.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 22,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Register"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-23",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Word formation",
    "questionText": "Which word is the noun corresponding to the adjective resilient?",
    "options": [
      "resiliently",
      "resiliency-free",
      "resilience",
      "resilient"
    ],
    "correctIndex": 2,
    "explanation": "Resilience is a noun denoting the capacity to recover.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 23,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Word formation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-24",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Confusables",
    "questionText": "The new regulation will ___ the way traders display prices.",
    "options": [
      "effect",
      "affection",
      "effective",
      "affect"
    ],
    "correctIndex": 3,
    "explanation": "Affect is a verb meaning influence in this context.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 24,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Confusables"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-25",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Precision",
    "questionText": "Which word describes a person who studies birds?",
    "options": [
      "ornithologist",
      "entomologist",
      "geologist",
      "botanist"
    ],
    "correctIndex": 0,
    "explanation": "Ornithology is the scientific study of birds.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 25,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Precision"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-26",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Inference",
    "questionText": "“Although the hall was decorated, the chairs remained stacked and no guests had arrived.” What can reasonably be inferred?",
    "options": [
      "The event had been cancelled.",
      "Preparations were not yet complete.",
      "The guests had already left.",
      "The hall had never been used."
    ],
    "correctIndex": 1,
    "explanation": "The chairs are not arranged and guests have yet to arrive.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 26,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Comprehension",
      "Inference"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-27",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Tone",
    "questionText": "“What a brilliant idea to leave the only key inside the locked room!” What is the speaker's tone?",
    "options": [
      "admiring",
      "indifferent",
      "sarcastic",
      "apologetic"
    ],
    "correctIndex": 2,
    "explanation": "Apparent praise contrasts with an obvious mistake.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 27,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Comprehension",
      "Tone"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-28",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Purpose",
    "questionText": "A leaflet compares water-filter methods, explains limitations and gives instructions for maintenance. Its primary purpose is to ___.",
    "options": [
      "narrate a personal adventure",
      "advertise an unspecified brand",
      "describe an imaginary event",
      "inform and guide readers"
    ],
    "correctIndex": 3,
    "explanation": "Comparison and instructions supply practical information.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 28,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Comprehension",
      "Purpose"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-29",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Evidence",
    "questionText": "“The clinic opened on Sundays after patients reported difficulty attending on weekdays.” Which statement is supported?",
    "options": [
      "The change responded to patients' scheduling difficulties.",
      "The clinic previously opened only at weekends.",
      "Sunday visits were free of charge.",
      "Weekday appointments were abolished."
    ],
    "correctIndex": 0,
    "explanation": "The passage explicitly links Sunday opening to reported difficulties.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 29,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Comprehension",
      "Evidence"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-30",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Reference",
    "questionText": "“The residents rejected the proposed levy. This prompted the assembly to reconsider its budget.” What does This refer to?",
    "options": [
      "the original budget proposal alone",
      "the residents' rejection of the levy",
      "the assembly's final decision",
      "the levy being collected"
    ],
    "correctIndex": 1,
    "explanation": "This refers to the preceding event.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 30,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Comprehension",
      "Reference"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-31",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Main idea",
    "questionText": "“The garden produces vegetables for the kitchen. Learners also use it to investigate soil, insects and plant growth.” What is the central idea?",
    "options": [
      "The kitchen is responsible for teaching science.",
      "Insects have destroyed the school garden.",
      "The garden provides food and learning opportunities.",
      "Vegetables are grown only for sale."
    ],
    "correctIndex": 2,
    "explanation": "The two stated benefits are food and practical learning.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 31,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Comprehension",
      "Main idea"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-32",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Summary",
    "curriculumSubStrand": "Conciseness",
    "questionText": "Select the most concise accurate version: “At this particular point in time, the bridge is not safe for use.”",
    "options": [
      "The bridge has always been unsafe.",
      "The bridge is now being repaired.",
      "The bridge is safe at certain times.",
      "The bridge is currently unsafe."
    ],
    "correctIndex": 3,
    "explanation": "Currently preserves the time qualifier without redundant wording.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 32,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Summary",
      "Conciseness"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-33",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Summary",
    "curriculumSubStrand": "Essential information",
    "questionText": "“After a pump failed, residents shared water from a nearby borehole until repairs were completed.” Which summary preserves the cause and response?",
    "options": [
      "Residents used a nearby borehole while the faulty pump was repaired.",
      "Residents repaired a borehole after sharing a pump.",
      "The pump failed because residents shared water.",
      "A new borehole replaced every pump in the area."
    ],
    "correctIndex": 0,
    "explanation": "The key events are pump failure, temporary sharing and repair.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 33,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Summary",
      "Essential information"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-34",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Cohesion",
    "questionText": "“The new library has more books. ___, its opening hours have been extended.” Choose the connector indicating addition.",
    "options": [
      "Nevertheless",
      "Furthermore",
      "Consequently",
      "Instead"
    ],
    "correctIndex": 1,
    "explanation": "Furthermore introduces an additional benefit.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 34,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Writing",
      "Cohesion"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-35",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Punctuation",
    "questionText": "Which sentence correctly uses a semicolon between independent clauses?",
    "options": [
      "The road; was narrow and steep.",
      "Because the road was narrow; the bus slowed.",
      "The road was narrow; the bus proceeded slowly.",
      "The bus; proceeding slowly along the road."
    ],
    "correctIndex": 2,
    "explanation": "Both sides of the correct semicolon can stand as sentences.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 35,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Writing",
      "Punctuation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-36",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Argument",
    "questionText": "Which statement is a reason supporting a proposal to provide drinking water in schools?",
    "options": [
      "Some classrooms are painted blue.",
      "Schools open at different times across districts.",
      "A library can contain both fiction and reference books.",
      "Reliable access to safe water can reduce dehydration during lessons."
    ],
    "correctIndex": 3,
    "explanation": "The reason directly links the proposal with a learner benefit.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 36,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Writing",
      "Argument"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-37",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Imagery",
    "questionText": "“The dry leaves whispered beneath her feet.” Which device attributes a human action to leaves?",
    "options": [
      "personification",
      "hyperbole",
      "paradox",
      "allusion"
    ],
    "correctIndex": 0,
    "explanation": "Whispering is a human-like action attributed to leaves.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 37,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Literature",
      "Imagery"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-38",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Sound devices",
    "questionText": "Which expression chiefly illustrates alliteration?",
    "options": [
      "The clock struck midnight.",
      "Bright birds built nests.",
      "The waves rolled ashore.",
      "He was as tall as a tree."
    ],
    "correctIndex": 1,
    "explanation": "The initial consonant sound b repeats.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 38,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Literature",
      "Sound devices"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-39",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Narrative viewpoint",
    "questionText": "“I watched the canoe disappear, but I did not know what the fishermen were thinking.” Which viewpoint is used?",
    "options": [
      "third-person omniscient",
      "second-person narration",
      "first-person limited",
      "third-person objective"
    ],
    "correctIndex": 2,
    "explanation": "The narrator uses I and cannot access other minds.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 39,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Literature",
      "Narrative viewpoint"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-mcq-40",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Dramatic irony",
    "questionText": "In a play, the audience knows that a letter is forged, but the character receiving it believes it genuine. This is ___.",
    "options": [
      "soliloquy",
      "flashback",
      "euphemism",
      "dramatic irony"
    ],
    "correctIndex": 3,
    "explanation": "The audience knows a fact that a character does not.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 40,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Literature",
      "Dramatic irony"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-1",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Sentence transformation",
    "questionText": "Rewrite in reported speech: “I will deliver the parcel tomorrow,” Akua said.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 3,
    "markingGuide": [
      "Akua said that she would deliver the parcel the following day. (3)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 1,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Sentence transformation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-2",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Conditional sentences",
    "questionText": "Rewrite using unless: If you do not register before Friday, you cannot compete.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 2,
    "markingGuide": [
      "Unless you register before Friday, you cannot compete. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 2,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Conditional sentences"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-3",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Editing",
    "questionText": "Correct the errors in: The list of names were submitted yesterday, but neither of the two forms have been signed.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 2,
    "markingGuide": [
      "The list of names was submitted yesterday. (1)",
      "Neither of the two forms has been signed. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 3,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Editing"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-4",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Voice",
    "questionText": "Rewrite in the passive voice: The council will announce the successful applicants on Monday.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 3,
    "markingGuide": [
      "The successful applicants will be announced by the council on Monday. (3)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 4,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Voice"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-5",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Relative clauses",
    "questionText": "Combine into one sentence using a relative clause: I met a nurse. Her brother teaches at our school.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 3,
    "markingGuide": [
      "I met a nurse whose brother teaches at our school. (3)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 5,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Grammar",
      "Relative clauses"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-6",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Context",
    "questionText": "Explain the meaning of reluctant and use it in a sentence that demonstrates the meaning.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 3,
    "markingGuide": [
      "Unwilling or hesitant to do something. (1)",
      "A grammatical sentence conveying reluctance, e.g. Kofi was reluctant to speak because he feared being misunderstood. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 6,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Context"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-7",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Word formation",
    "questionText": "Use the appropriate noun and adjective forms of the verb persuade in two separate sentences.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "Noun: persuasion, e.g. Her persuasion encouraged the group to reconsider. (2)",
      "Adjective: persuasive, e.g. He presented a persuasive argument. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 7,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Vocabulary",
      "Word formation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-8",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Formal letter",
    "questionText": "Write the opening paragraph of a letter to a district assembly requesting repair of a damaged footbridge.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 6,
    "markingGuide": [
      "Identify the recipient or public authority and purpose of writing. (2)",
      "Clearly identify the problem and request. (2)",
      "Use respectful formal language and coherent sentences. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 8,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Writing",
      "Formal letter"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-9",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Argumentative essay",
    "questionText": "Write a paragraph arguing for or against a ban on single-use plastics at school.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 8,
    "markingGuide": [
      "State a clear position. (2)",
      "Develop a relevant reason with an example or explanation. (4)",
      "Maintain coherence and appropriate language. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 9,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Writing",
      "Argumentative essay"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-10",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Narrative",
    "questionText": "Write a short narrative opening in which a character discovers that a planned journey must change unexpectedly.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 6,
    "markingGuide": [
      "Establish a credible setting and character. (2)",
      "Introduce the unexpected complication. (2)",
      "Use clear, engaging description and coherent tense. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 10,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Writing",
      "Narrative"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-11",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Article",
    "questionText": "Write an article introduction and outline three developed points on how young people can use digital technology responsibly.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 10,
    "markingGuide": [
      "Engaging relevant introduction. (2)",
      "Three developed points such as checking information, protecting personal data and balancing screen time; 2 each. (6)",
      "Logical organisation and appropriate article register. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 11,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Writing",
      "Article"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-12",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Speech",
    "questionText": "Write the opening of a speech encouraging students to report bullying safely.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 6,
    "markingGuide": [
      "Appropriate salutation and introduction. (2)",
      "Clear purpose and supportive message. (2)",
      "Encourage reporting to trusted adults without blaming affected students. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 12,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Writing",
      "Speech"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-13",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Inference",
    "questionText": "Read: “Nana checked the sky twice, then moved the chairs into the hall. By evening the courtyard was flooded.” Explain why Nana probably moved the chairs.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "He anticipated rain or flooding. (2)",
      "His checking the sky and the later flooding support the inference. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 13,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Comprehension",
      "Inference"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-14",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Cause and effect",
    "questionText": "Read: “When the feeder road was repaired, traders began arriving earlier and vegetables reached the market in better condition.” State two effects and explain one plausible reason.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "Traders arrived earlier. (1)",
      "Vegetables reached the market in better condition. (1)",
      "Improved road conditions likely reduced travel delays or damage in transit. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 14,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Comprehension",
      "Cause and effect"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-15",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Tone",
    "questionText": "Read: “At last, after only three hours of waiting, our punctual bus arrived.” Identify the tone and explain its effect.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "Sarcastic or ironic tone. (2)",
      "The contrast between punctual and the long delay criticises lateness. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 15,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Comprehension",
      "Tone"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-16",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Summary",
    "curriculumSubStrand": "Main points",
    "questionText": "Summarise in one sentence: A school installed rainwater tanks to reduce reliance on piped water. It also introduced regular checks for leaks so that less water would be wasted.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "Mention rainwater tanks reducing reliance on piped water. (2)",
      "Mention leak checks reducing waste, combined in one concise sentence. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 16,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Summary",
      "Main points"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-17",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Summary",
    "curriculumSubStrand": "Paraphrase",
    "questionText": "Rewrite concisely without changing meaning: In spite of the fact that the team had limited funds, it managed to complete the project within the period of time that was available.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 3,
    "markingGuide": [
      "Although the team had limited funds, it completed the project on time. (3)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 17,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Summary",
      "Paraphrase"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-18",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Poetry",
    "questionText": "Read: “The moon hung like a silver coin above the roofs.” Identify the literary device and explain its effect.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 3,
    "markingGuide": [
      "Simile. (1)",
      "The comparison evokes a round, bright or silvery moon and creates a vivid visual image. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 18,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Literature",
      "Poetry"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-19",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Drama",
    "questionText": "Explain how a soliloquy differs from dialogue and give a possible dramatic purpose of each.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 6,
    "markingGuide": [
      "A soliloquy reveals a character's thoughts, usually while alone or unheard by others. (2)",
      "Dialogue is conversation between characters. (2)",
      "Soliloquy can reveal motives; dialogue can develop conflict or relationships. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 19,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Literature",
      "Drama"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-expansion-written-20",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Prose",
    "questionText": "A narrator repeatedly insists that a storm is harmless, although water is rising and neighbours are evacuating. Explain how this may establish an unreliable narrator.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the model marking points; equivalent correct answers are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "The narrator's claim conflicts with observable evidence. (2)",
      "Readers may question the narrator's judgement or trustworthiness. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 20,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Literature",
      "Prose"
    ]
  }
] satisfies TechBankQuestion[]));

// Core Mathematics expansion.
wassceOriginalItems.push(...([
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-1",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Sets",
    "questionText": "In a group of 60, 12 study neither French nor Music. If 18 study both, how many study exactly one?",
    "options": [
      "30",
      "48",
      "42",
      "36"
    ],
    "correctIndex": 0,
    "explanation": "At least one is 48; subtract the 18 who study both.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 1,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Sets"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-2",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Fractions",
    "questionText": "A tank is initially three-quarters full. Two-fifths of the water is used. What fraction of the tank remains filled?",
    "options": [
      "7/20",
      "9/20",
      "3/10",
      "11/20"
    ],
    "correctIndex": 1,
    "explanation": "Remaining water is 3/4 × 3/5 = 9/20 of capacity.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 2,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Fractions"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-3",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Percentages",
    "questionText": "A price rises by 25% and then falls by 20%. What is the net percentage change?",
    "options": [
      "5% increase",
      "5% decrease",
      "0%",
      "10% decrease"
    ],
    "correctIndex": 2,
    "explanation": "The multiplier is 1.25 × 0.8 = 1.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 3,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Percentages"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-4",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Ratio",
    "questionText": "A sum of GH₵840 is divided in the ratio 2:3:7. What is the largest share?",
    "options": [
      "GH₵420",
      "GH₵350",
      "GH₵560",
      "GH₵490"
    ],
    "correctIndex": 3,
    "explanation": "There are 12 parts; 7 × 840/12 = 490.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 4,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Ratio"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-5",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Standard form",
    "questionText": "Express 0.000072 × 3000 in standard form.",
    "options": [
      "2.16 × 10⁻¹",
      "2.16 × 10⁻²",
      "2.16 × 10¹",
      "7.2 × 10⁻¹"
    ],
    "correctIndex": 0,
    "explanation": "7.2 × 10⁻⁵ × 3 × 10³ = 21.6 × 10⁻².",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 5,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Standard form"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-6",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Surds",
    "questionText": "Simplify √75 − √12.",
    "options": [
      "7√3",
      "3√3",
      "√63",
      "√3"
    ],
    "correctIndex": 1,
    "explanation": "√75 = 5√3 and √12 = 2√3.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 6,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Surds"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-7",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Logarithms",
    "questionText": "Evaluate log₁₀ 0.001.",
    "options": [
      "3",
      "−2",
      "−3",
      "0.001"
    ],
    "correctIndex": 2,
    "explanation": "10⁻³ = 0.001.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 7,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Logarithms"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-8",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Financial arithmetic",
    "questionText": "GH₵2400 earns simple interest at 7.5% per year. What interest is earned in 18 months?",
    "options": [
      "GH₵180",
      "GH₵360",
      "GH₵300",
      "GH₵270"
    ],
    "correctIndex": 3,
    "explanation": "I = 2400 × 0.075 × 1.5 = 270.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 8,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Financial arithmetic"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-9",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Number bases",
    "questionText": "Convert 10110₂ to base ten.",
    "options": [
      "22",
      "20",
      "26",
      "18"
    ],
    "correctIndex": 0,
    "explanation": "16 + 4 + 2 = 22.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 9,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Number bases"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-10",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Approximation",
    "questionText": "A length recorded as 8.4 cm is correct to the nearest 0.1 cm. What is its lower bound?",
    "options": [
      "8.30 cm",
      "8.35 cm",
      "8.39 cm",
      "8.45 cm"
    ],
    "correctIndex": 1,
    "explanation": "Half the rounding unit is 0.05; subtract from 8.4.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 10,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Approximation"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-11",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Factorisation",
    "questionText": "Factorise 6x² − 7x − 3.",
    "options": [
      "(3x − 1)(2x + 3)",
      "(6x + 1)(x − 3)",
      "(3x + 1)(2x − 3)",
      "(3x − 3)(2x + 1)"
    ],
    "correctIndex": 2,
    "explanation": "Expanding the correct factors gives 6x² − 9x + 2x − 3.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 11,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Factorisation"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-12",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Algebraic fractions",
    "questionText": "Simplify (x² − 9)/(x + 3), for x ≠ −3.",
    "options": [
      "x + 3",
      "x² − 3",
      "x − 9",
      "x − 3"
    ],
    "correctIndex": 3,
    "explanation": "Factor the numerator as (x − 3)(x + 3) and cancel.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 12,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Algebraic fractions"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-13",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Quadratics",
    "questionText": "Find the sum of the roots of 2x² − 5x − 7 = 0.",
    "options": [
      "5/2",
      "−5/2",
      "7/2",
      "−7/2"
    ],
    "correctIndex": 0,
    "explanation": "For ax² + bx + c = 0, the sum is −b/a.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 13,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Quadratics"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-14",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Simultaneous equations",
    "questionText": "If 3x + 2y = 19 and x − y = 3, find y.",
    "options": [
      "5",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "Substitute x = y + 3: 5y + 9 = 19.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 14,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Simultaneous equations"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-15",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Inequalities",
    "questionText": "Solve 2 ≤ 3x − 1 < 11.",
    "options": [
      "1 < x ≤ 4",
      "0 ≤ x < 4",
      "1 ≤ x < 4",
      "1 ≤ x < 3"
    ],
    "correctIndex": 2,
    "explanation": "Add 1 throughout and divide by 3.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 15,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Inequalities"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-16",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Relations",
    "questionText": "If f(x) = 2x − 5, find f(f(4)).",
    "options": [
      "3",
      "6",
      "−1",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "f(4) = 3 and f(3) = 1.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 16,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Relations"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-17",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Variation",
    "questionText": "y varies inversely as x. If y = 8 when x = 3, find y when x = 12.",
    "options": [
      "2",
      "4",
      "32",
      "6"
    ],
    "correctIndex": 0,
    "explanation": "xy = 24, so y = 24/12.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 17,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Variation"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-18",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Arithmetic progression",
    "questionText": "The 4th and 9th terms of an arithmetic sequence are 14 and 34 respectively. Find the common difference.",
    "options": [
      "5",
      "4",
      "6",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "The five intervals increase by 20, giving 4 per interval.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 18,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Arithmetic progression"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-19",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Geometric progression",
    "questionText": "Find the fifth term of the sequence 81, 27, 9, ...",
    "options": [
      "3",
      "1/3",
      "1",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "Each term is one-third of the previous term.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 19,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Geometric progression"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-20",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Rearranging formulae",
    "questionText": "Make r the subject of A = πr², where r is positive.",
    "options": [
      "r = A/π",
      "r = √A/π",
      "r = π/A",
      "r = √(A/π)"
    ],
    "correctIndex": 3,
    "explanation": "Divide by π and take the positive square root.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 20,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Rearranging formulae"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-21",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Angles",
    "questionText": "Each exterior angle of a regular polygon is 24°. How many sides has the polygon?",
    "options": [
      "15",
      "12",
      "18",
      "24"
    ],
    "correctIndex": 0,
    "explanation": "Exterior angles sum to 360°, so 360/24 = 15.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 21,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Angles"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-22",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Circle geometry",
    "questionText": "An angle at the centre subtends an arc of 110°. What is the angle at the circumference subtending the same arc?",
    "options": [
      "110°",
      "55°",
      "70°",
      "125°"
    ],
    "correctIndex": 1,
    "explanation": "The central angle is twice the angle at the circumference on the remaining arc.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 22,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Circle geometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-23",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Pythagoras",
    "questionText": "A rectangular field has diagonal 25 m and width 7 m. Find its length.",
    "options": [
      "18 m",
      "32 m",
      "24 m",
      "20 m"
    ],
    "correctIndex": 2,
    "explanation": "Length squared = 625 − 49 = 576.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 23,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Pythagoras"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-24",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Sectors",
    "questionText": "Find the area of a sector of radius 6 cm and central angle 120°.",
    "options": [
      "24π cm²",
      "36π cm²",
      "6π cm²",
      "12π cm²"
    ],
    "correctIndex": 3,
    "explanation": "One-third of π × 6² is 12π.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 24,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Sectors"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-25",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Cylinder",
    "questionText": "A cylindrical container has radius 3 cm and height 10 cm. Find its volume.",
    "options": [
      "90π cm³",
      "60π cm³",
      "30π cm³",
      "180π cm³"
    ],
    "correctIndex": 0,
    "explanation": "V = πr²h = 90π.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 25,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Cylinder"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-26",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Cone",
    "questionText": "Find the curved surface area of a cone of radius 5 cm and slant height 13 cm.",
    "options": [
      "25π cm²",
      "65π cm²",
      "60π cm²",
      "130π cm²"
    ],
    "correctIndex": 1,
    "explanation": "Curved surface area equals πrl.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 26,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Cone"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-27",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Scale drawing",
    "questionText": "On a 1:25,000 map, two towns are 8 cm apart. What is the actual distance?",
    "options": [
      "20 km",
      "0.2 km",
      "2 km",
      "200 km"
    ],
    "correctIndex": 2,
    "explanation": "8 × 25,000 cm = 200,000 cm = 2 km.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 27,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Scale drawing"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-28",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Coordinate geometry",
    "questionText": "Find the midpoint of the segment joining (−3, 7) and (9, −1).",
    "options": [
      "(6, 6)",
      "(−6, 4)",
      "(3, 4)",
      "(3, 3)"
    ],
    "correctIndex": 3,
    "explanation": "Average the corresponding coordinates.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 28,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Coordinate geometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-29",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Gradients",
    "questionText": "What is the gradient of a line perpendicular to a line with gradient −2/3?",
    "options": [
      "3/2",
      "−3/2",
      "2/3",
      "−2/3"
    ],
    "correctIndex": 0,
    "explanation": "The product of perpendicular nonvertical gradients is −1.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 29,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Gradients"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-30",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Trigonometry",
    "questionText": "In a right triangle, the side adjacent to angle θ is 12 cm and the hypotenuse is 13 cm. Find sin θ.",
    "options": [
      "12/13",
      "5/13",
      "5/12",
      "12/5"
    ],
    "correctIndex": 1,
    "explanation": "The opposite side is √(169 − 144) = 5.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 30,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Trigonometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-31",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Bearings",
    "questionText": "The bearing of B from A is 065°. What is the bearing of A from B?",
    "options": [
      "115°",
      "295°",
      "245°",
      "155°"
    ],
    "correctIndex": 2,
    "explanation": "Reverse bearings differ by 180°.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 31,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Bearings"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-32",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Transformations",
    "questionText": "Reflect the point (4, −2) in the y-axis.",
    "options": [
      "(4, 2)",
      "(−4, 2)",
      "(−2, 4)",
      "(−4, −2)"
    ],
    "correctIndex": 3,
    "explanation": "Reflection in the y-axis reverses the x-coordinate only.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 32,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Transformations"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-33",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Mean",
    "questionText": "The mean of five numbers is 18. A sixth number, 30, is added. Find the new mean.",
    "options": [
      "20",
      "24",
      "19",
      "21"
    ],
    "correctIndex": 0,
    "explanation": "The new sum is 90 + 30 = 120; divide by 6.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 33,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Mean"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-34",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Median",
    "questionText": "Find the median of 11, 3, 8, 15, 5, 10.",
    "options": [
      "8",
      "9",
      "10",
      "8.5"
    ],
    "correctIndex": 1,
    "explanation": "The ordered middle values are 8 and 10.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 34,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Median"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-35",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Frequency",
    "questionText": "Scores 1, 2 and 3 occur 4, 5 and 1 times respectively. Find the mean score.",
    "options": [
      "2",
      "1.5",
      "1.7",
      "2.2"
    ],
    "correctIndex": 2,
    "explanation": "Weighted sum = 4 + 10 + 3 = 17; frequency total is 10.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 35,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Frequency"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-36",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Pie charts",
    "questionText": "A sector of 72° in a pie chart represents 18 learners. How many learners are represented by the whole chart?",
    "options": [
      "72",
      "108",
      "80",
      "90"
    ],
    "correctIndex": 3,
    "explanation": "72° is one-fifth of the circle.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 36,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Pie charts"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-37",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Probability",
    "questionText": "Two fair six-sided dice are thrown. What is the probability that their sum is 9?",
    "options": [
      "1/9",
      "1/6",
      "1/12",
      "1/4"
    ],
    "correctIndex": 0,
    "explanation": "Four ordered pairs sum to 9 out of 36 outcomes.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 37,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Probability"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-38",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Complementary events",
    "questionText": "The probability that a machine fails on a particular day is 0.08. Find the probability it does not fail that day.",
    "options": [
      "0.08",
      "0.92",
      "0.8",
      "0.98"
    ],
    "correctIndex": 1,
    "explanation": "Complementary probabilities sum to 1.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 38,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Complementary events"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-39",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Independent events",
    "questionText": "A fair coin and a fair six-sided die are tossed. Find the probability of a head and an even number.",
    "options": [
      "1/2",
      "1/3",
      "1/4",
      "1/6"
    ],
    "correctIndex": 2,
    "explanation": "Independent probabilities multiply: 1/2 × 3/6.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 39,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Independent events"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-mcq-40",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Range",
    "questionText": "A data set has minimum 12 and maximum 45. Each observation is increased by 7. What is the new range?",
    "options": [
      "40",
      "26",
      "52",
      "33"
    ],
    "correctIndex": 3,
    "explanation": "Adding the same constant to every value leaves the range unchanged.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 40,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Range"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-1",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Compound interest",
    "questionText": "GH₵5000 is invested for two years at 8% compound interest per annum. Calculate the final amount and interest earned.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "A = 5000(1.08)². (2)",
      "Final amount = GH₵5832. (1)",
      "Interest = GH₵832. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 1,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Compound interest"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-2",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Rates",
    "questionText": "A vehicle travels 120 km in 2 hours and another 90 km in 1.5 hours. Calculate its average speed for the whole journey.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "Total distance = 210 km. (1)",
      "Total time = 3.5 h. (1)",
      "Average speed = 210/3.5 = 60 km/h. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 2,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Rates"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-3",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Sets",
    "questionText": "Of 80 pupils, 42 play football, 35 play volleyball and 15 play both. Find the number who play neither and the number who play only football.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "Union = 42 + 35 − 15 = 62. (2)",
      "Neither = 80 − 62 = 18. (1)",
      "Only football = 42 − 15 = 27. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 3,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Sets"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-4",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Ratio and proportion",
    "questionText": "A recipe for 8 people requires 600 g of rice. Calculate the quantity for 14 people and the number of people served by 1.5 kg.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 5,
    "markingGuide": [
      "Rice per person = 75 g. (1)",
      "For 14 = 1050 g. (2)",
      "1500/75 = 20 people. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 4,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Ratio and proportion"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-5",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Surds",
    "questionText": "Rationalise the denominator of 6/(√5 − 1) and simplify.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "Multiply numerator and denominator by √5 + 1. (2)",
      "Denominator becomes 5 − 1 = 4. (1)",
      "Result = 3(√5 + 1)/2. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 5,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Number",
      "Surds"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-6",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Quadratic equations",
    "questionText": "Solve 3x² − 11x + 6 = 0 by factorisation.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 5,
    "markingGuide": [
      "(3x − 2)(x − 3) = 0. (2)",
      "3x − 2 = 0 or x − 3 = 0. (1)",
      "x = 2/3 or 3. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 6,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Quadratic equations"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-7",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Simultaneous equations",
    "questionText": "Three notebooks and two pens cost GH₵26. Two notebooks and five pens cost GH₵32. Find the price of each item.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 6,
    "markingGuide": [
      "Let n and p denote prices; 3n + 2p = 26 and 2n + 5p = 32. (2)",
      "Eliminate p or n, obtaining 11n = 66. (2)",
      "Notebook GH₵6 and pen GH₵4. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 7,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Simultaneous equations"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-8",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Functions",
    "questionText": "Given f(x) = 4x − 7, find f⁻¹(x) and evaluate f⁻¹(13).",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "Set y = 4x − 7; rearrange x = (y + 7)/4. (2)",
      "f⁻¹(x) = (x + 7)/4. (1)",
      "f⁻¹(13) = 5. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 8,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Functions"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-9",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Sequences",
    "questionText": "An arithmetic sequence has first term 7 and common difference 4. Find the 15th term and the sum of its first 15 terms.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 5,
    "markingGuide": [
      "a₁₅ = 7 + 14 × 4 = 63. (2)",
      "S₁₅ = 15(7 + 63)/2. (2)",
      "S₁₅ = 525. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 9,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Sequences"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-10",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Direct variation",
    "questionText": "The area of a circle varies directly as the square of its radius. A circle of radius 4 cm has area 16π cm². Derive the constant and find the radius when the area is 49π cm².",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "A = kr². (1)",
      "k = 16π/16 = π. (1)",
      "r² = 49. (1)",
      "r = 7 cm, positive radius. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 10,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Direct variation"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-11",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Trigonometry",
    "questionText": "A vertical tree casts a shadow of length 9 m when the angle of elevation of the sun is 40°. Calculate the tree's height to one decimal place.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "tan 40° = h/9. (2)",
      "h = 9 tan 40°. (1)",
      "h ≈ 7.6 m. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 11,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Trigonometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-12",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Cylinder",
    "questionText": "A closed cylindrical tin has radius 4 cm and height 12 cm. Find its total surface area in terms of π.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 5,
    "markingGuide": [
      "Two circular ends: 2πr² = 32π. (2)",
      "Curved area = 2πrh = 96π. (2)",
      "Total = 128π cm². (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 12,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Cylinder"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-13",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Similarity",
    "questionText": "Two similar triangles have areas 36 cm² and 81 cm². The shorter corresponding side is 8 cm. Find the longer corresponding side.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "Area ratio = 36:81 = 4:9. (1)",
      "Length ratio = 2:3. (2)",
      "Longer side = 8 × 3/2 = 12 cm. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 13,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Similarity"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-14",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Coordinate geometry",
    "questionText": "Find the equation of the straight line through (−2, 5) and (4, −7).",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 5,
    "markingGuide": [
      "Gradient = (−7 − 5)/(4 + 2) = −2. (2)",
      "Substitute (−2, 5): 5 = 4 + c, so c = 1. (2)",
      "y = −2x + 1. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 14,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Coordinate geometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-15",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Bearings and distances",
    "questionText": "A boat sails 12 km due east and then 5 km due north. Find its straight-line distance from its starting point and the bearing from the start, to the nearest degree.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 5,
    "markingGuide": [
      "Distance = √(12² + 5²) = 13 km. (2)",
      "Angle measured clockwise from north = arctan(12/5). (2)",
      "Bearing = 067°. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 15,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Geometry and Mensuration",
      "Bearings and distances"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-16",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Grouped data",
    "questionText": "The intervals 0–9, 10–19 and 20–29 have frequencies 2, 6 and 2. Estimate the mean using class midpoints.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 5,
    "markingGuide": [
      "Midpoints 4.5, 14.5 and 24.5. (2)",
      "Weighted sum = 9 + 87 + 49 = 145. (2)",
      "Total frequency = 10; estimated mean = 14.5. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 16,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Grouped data"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-17",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Probability",
    "questionText": "A bag holds four green, three red and two blue balls. Two are drawn without replacement. Calculate the probability that both are blue.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "First probability = 2/9. (1)",
      "Second probability = 1/8. (1)",
      "Product = 2/72 = 1/36. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 17,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Probability"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-18",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Data analysis",
    "questionText": "For the values 2, 4, 4, 6 and 9, calculate the mean, median, mode and range.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 4,
    "markingGuide": [
      "Mean = 25/5 = 5. (1)",
      "Median = 4. (1)",
      "Mode = 4. (1)",
      "Range = 9 − 2 = 7. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 18,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Data analysis"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-19",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Cumulative frequency",
    "questionText": "For scores below 10, 20, 30 and 40, cumulative frequencies are 3, 11, 19 and 24. Find the frequencies of the four intervals and identify the median interval.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 6,
    "markingGuide": [
      "Frequencies are 3, 8, 8, 5. (4)",
      "12th and 13th observations fall in the 20–29 interval; median interval is 20 to below 30. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 19,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Statistics and Probability",
      "Cumulative frequency"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-expansion-written-20",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Linear inequalities",
    "questionText": "A transport company charges GH₵15 plus GH₵3 per kilometre. A customer has GH₵66. Write an inequality and find the greatest whole number of kilometres affordable.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare the working and final answer with the marking guide; equivalent correct methods are acceptable.",
    "maxMarks": 5,
    "markingGuide": [
      "15 + 3d ≤ 66, d ≥ 0. (2)",
      "3d ≤ 51, so d ≤ 17. (2)",
      "Maximum whole distance = 17 km. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 20,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Algebra",
      "Linear inequalities"
    ]
  }
] satisfies TechBankQuestion[]));

// Integrated Science expansion.
wassceOriginalItems.push(...([
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-1",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Cell biology",
    "questionText": "Which feature distinguishes a typical mature plant cell from an animal cell?",
    "options": [
      "Cellulose cell wall",
      "Cell membrane",
      "Ribosomes",
      "Mitochondria"
    ],
    "correctIndex": 0,
    "explanation": "Both cell types have membranes, ribosomes and mitochondria; the cellulose wall is characteristic of plants.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 1,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Cell biology"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-2",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Osmosis",
    "questionText": "A potato strip becomes firmer after being immersed in distilled water. Which process explains this?",
    "options": [
      "Starch moves out by diffusion.",
      "Water enters its cells by osmosis.",
      "Solutes enter by active transport.",
      "Water leaves its cells by osmosis."
    ],
    "correctIndex": 1,
    "explanation": "Water enters cells down a water potential gradient through selectively permeable membranes.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 2,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Osmosis"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-3",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Enzymes",
    "questionText": "Why does boiling most human digestive enzymes greatly reduce their activity?",
    "options": [
      "Their substrates become enzymes.",
      "Their amino acids all evaporate.",
      "Their active-site structure is disrupted.",
      "Their active sites multiply."
    ],
    "correctIndex": 2,
    "explanation": "High temperatures denature the proteins and alter active-site shape.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 3,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Enzymes"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-4",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Transport",
    "questionText": "Which blood vessel carries oxygenated blood from the lungs to the heart?",
    "options": [
      "Pulmonary artery",
      "Vena cava",
      "Hepatic portal vein",
      "Pulmonary vein"
    ],
    "correctIndex": 3,
    "explanation": "The pulmonary veins return oxygenated blood to the left atrium.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 4,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Transport"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-5",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Excretion",
    "questionText": "Which organ converts much of the toxic ammonia produced during amino acid metabolism into urea?",
    "options": [
      "Liver",
      "Kidney",
      "Lung",
      "Pancreas"
    ],
    "correctIndex": 0,
    "explanation": "The liver converts ammonia to urea; kidneys subsequently excrete it.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 5,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Excretion"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-6",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Gas exchange",
    "questionText": "What property of alveoli most directly reduces the diffusion distance for respiratory gases?",
    "options": [
      "They contain mucus-producing glands.",
      "Their walls are one cell thick.",
      "They have rings of cartilage.",
      "They are lined with thick muscle."
    ],
    "correctIndex": 1,
    "explanation": "Thin alveolar walls shorten the distance for diffusion.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 6,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Gas exchange"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-7",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Reproduction",
    "questionText": "During human reproduction, where does fertilisation normally occur?",
    "options": [
      "Uterine cavity",
      "Cervix",
      "Fallopian tube",
      "Ovary"
    ],
    "correctIndex": 2,
    "explanation": "The ovum and sperm usually meet in the oviduct.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 7,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Reproduction"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-8",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Inheritance",
    "questionText": "In a cross between two heterozygotes Bb and Bb with complete dominance, what proportion of offspring is expected to be homozygous dominant?",
    "options": [
      "1/2",
      "3/4",
      "1",
      "1/4"
    ],
    "correctIndex": 3,
    "explanation": "The genotype ratio is BB:Bb:bb = 1:2:1.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 8,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Inheritance"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-9",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Ecology",
    "questionText": "Which organism in a grassland food chain converts atmospheric carbon dioxide into organic compounds using sunlight?",
    "options": [
      "Grass",
      "Grasshopper",
      "Lizard",
      "Hawk"
    ],
    "correctIndex": 0,
    "explanation": "Grass is a photosynthetic producer.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 9,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Ecology"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-10",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Disease prevention",
    "questionText": "Which intervention specifically interrupts the transmission of malaria by mosquitoes?",
    "options": [
      "Drinking boiled water",
      "Sleeping under an insecticide-treated net",
      "Covering food containers",
      "Washing hands before meals"
    ],
    "correctIndex": 1,
    "explanation": "Treated bed nets reduce bites by infected Anopheles mosquitoes.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 10,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Disease prevention"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-11",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Atomic structure",
    "questionText": "An atom has 17 protons and 18 neutrons. What is its mass number?",
    "options": [
      "17",
      "18",
      "35",
      "34"
    ],
    "correctIndex": 2,
    "explanation": "Mass number is the sum of protons and neutrons.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 11,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Atomic structure"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-12",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Periodic table",
    "questionText": "Why do sodium and potassium have similar chemical properties?",
    "options": [
      "They have equal atomic masses.",
      "They have the same number of occupied shells.",
      "They have equal neutron numbers.",
      "They each have one outer-shell electron."
    ],
    "correctIndex": 3,
    "explanation": "Both belong to Group 1 and have one valence electron.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 12,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Periodic table"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-13",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Bonding",
    "questionText": "Which substance contains an ionic lattice under ordinary solid-state conditions?",
    "options": [
      "Magnesium oxide",
      "Carbon dioxide",
      "Methane",
      "Iodine"
    ],
    "correctIndex": 0,
    "explanation": "MgO contains Mg²⁺ and O²⁻ ions in a lattice.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 13,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Bonding"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-14",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Mixtures",
    "questionText": "A sample contains insoluble sand and dissolved sodium chloride in water. What process first separates the sand?",
    "options": [
      "Simple distillation",
      "Filtration",
      "Crystallisation",
      "Chromatography"
    ],
    "correctIndex": 1,
    "explanation": "Filtration retains insoluble particles while the solution passes through.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 14,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Mixtures"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-15",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Acids and bases",
    "questionText": "Which products form when hydrochloric acid reacts completely with sodium hydroxide?",
    "options": [
      "Sodium oxide and hydrogen",
      "Sodium chloride and oxygen",
      "Sodium chloride and water",
      "Chlorine and water"
    ],
    "correctIndex": 2,
    "explanation": "Neutralisation produces a salt and water.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 15,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Acids and bases"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-16",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Oxidation",
    "questionText": "In the reaction Zn + Cu²⁺ → Zn²⁺ + Cu, which species is oxidised?",
    "options": [
      "Cu²⁺",
      "Cu",
      "Neither reactant",
      "Zn"
    ],
    "correctIndex": 3,
    "explanation": "Zinc loses two electrons to become Zn²⁺.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 16,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Oxidation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-17",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Rates",
    "questionText": "Why does crushing a solid reactant usually increase its reaction rate with a solution?",
    "options": [
      "It increases exposed surface area.",
      "It increases the solid's molar mass.",
      "It reduces the concentration of the solution.",
      "It changes the equilibrium constant directly."
    ],
    "correctIndex": 0,
    "explanation": "Greater exposed surface permits more frequent collisions.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 17,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Rates"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-18",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Organic chemistry",
    "questionText": "Which compound is an alkane?",
    "options": [
      "C₃H₆",
      "C₃H₈",
      "C₂H₂",
      "C₂H₄O"
    ],
    "correctIndex": 1,
    "explanation": "Propane satisfies the acyclic alkane formula CₙH₂ₙ₊₂.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 18,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Organic chemistry"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-19",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Stoichiometry",
    "questionText": "How many moles are in 11 g of carbon dioxide, given its molar mass is 44 g/mol?",
    "options": [
      "0.5 mol",
      "2 mol",
      "0.25 mol",
      "4 mol"
    ],
    "correctIndex": 2,
    "explanation": "Amount = mass/molar mass = 11/44.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 19,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Stoichiometry"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-20",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Solutions",
    "questionText": "What volume of 0.20 mol/dm³ solution contains 0.10 mol of solute?",
    "options": [
      "2.00 dm³",
      "0.02 dm³",
      "0.10 dm³",
      "0.50 dm³"
    ],
    "correctIndex": 3,
    "explanation": "V = n/c = 0.10/0.20 = 0.50 dm³.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 20,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Solutions"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-21",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Motion",
    "questionText": "A cyclist increases speed uniformly from 4 m/s to 16 m/s in 6 s. Find the acceleration.",
    "options": [
      "2 m/s²",
      "3 m/s²",
      "12 m/s²",
      "20 m/s²"
    ],
    "correctIndex": 0,
    "explanation": "Acceleration = change in velocity divided by time.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 21,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Motion"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-22",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Momentum",
    "questionText": "A 3 kg object moves at 8 m/s. Calculate its momentum.",
    "options": [
      "11 kg m/s",
      "24 kg m/s",
      "2.67 kg m/s",
      "192 kg m/s"
    ],
    "correctIndex": 1,
    "explanation": "Momentum p = mv = 3 × 8.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 22,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Momentum"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-23",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Pressure",
    "questionText": "A force of 180 N acts normally on an area of 0.06 m². Find the pressure.",
    "options": [
      "1080 Pa",
      "30 Pa",
      "3000 Pa",
      "10.8 Pa"
    ],
    "correctIndex": 2,
    "explanation": "Pressure = force/area = 180/0.06.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 23,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Pressure"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-24",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Work and energy",
    "questionText": "A worker lifts a 60 N load vertically through 2.5 m. How much work is done against gravity?",
    "options": [
      "24 J",
      "62.5 J",
      "120 J",
      "150 J"
    ],
    "correctIndex": 3,
    "explanation": "Work = force × displacement in the force direction.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 24,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Work and energy"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-25",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Power",
    "questionText": "A machine transfers 4800 J in 40 s. What is its average power?",
    "options": [
      "120 W",
      "192 W",
      "48 W",
      "480 W"
    ],
    "correctIndex": 0,
    "explanation": "Power = energy transferred/time = 4800/40.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 25,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Power"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-26",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Electricity",
    "questionText": "A 12 V supply is connected across a 6 Ω resistor. What current flows?",
    "options": [
      "72 A",
      "2 A",
      "0.5 A",
      "6 A"
    ],
    "correctIndex": 1,
    "explanation": "Ohm's law: I = V/R.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 26,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Electricity"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-27",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Electric circuits",
    "questionText": "Two resistors of 3 Ω and 6 Ω are connected in parallel. Find their equivalent resistance.",
    "options": [
      "9 Ω",
      "4.5 Ω",
      "2 Ω",
      "3 Ω"
    ],
    "correctIndex": 2,
    "explanation": "1/R = 1/3 + 1/6 = 1/2.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 27,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Electric circuits"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-28",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Waves",
    "questionText": "A wave has frequency 20 Hz and wavelength 0.75 m. Find its speed.",
    "options": [
      "26.7 m/s",
      "20.75 m/s",
      "0.0375 m/s",
      "15 m/s"
    ],
    "correctIndex": 3,
    "explanation": "Wave speed = frequency × wavelength.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 28,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Waves"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-29",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Heat transfer",
    "questionText": "Why is a shiny external surface useful on a vacuum flask?",
    "options": [
      "It reduces heat transfer by radiation.",
      "It increases convection inside the vacuum.",
      "It prevents all conduction through the stopper.",
      "It increases thermal radiation."
    ],
    "correctIndex": 0,
    "explanation": "Shiny surfaces are poor emitters and absorbers of thermal radiation.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 29,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Heat transfer"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-30",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Optics",
    "questionText": "A ray enters glass from air at an oblique angle. How does its direction change?",
    "options": [
      "It bends away from the normal.",
      "It bends towards the normal.",
      "It always reflects at 90°.",
      "It travels parallel to the surface."
    ],
    "correctIndex": 1,
    "explanation": "Light slows in glass and refracts towards the normal.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 30,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Optics"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-31",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Soil",
    "questionText": "Which soil property is most directly improved by adding well-decomposed organic matter to sandy soil?",
    "options": [
      "Sand grain diameter",
      "Bedrock depth",
      "Water-holding capacity",
      "Mineral particle density"
    ],
    "correctIndex": 2,
    "explanation": "Organic matter increases moisture retention.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 31,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Soil"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-32",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Crop nutrition",
    "questionText": "Yellowing of older leaves and generally stunted growth can indicate a deficiency of which major nutrient?",
    "options": [
      "Calcium",
      "Iron",
      "Boron",
      "Nitrogen"
    ],
    "correctIndex": 3,
    "explanation": "Nitrogen is mobile in plants; deficiency often begins on older leaves.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 32,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Crop nutrition"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-33",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Crop rotation",
    "questionText": "Why include a suitable legume in a cereal crop rotation?",
    "options": [
      "Its associated nitrogen-fixing bacteria can improve nitrogen inputs.",
      "It removes all soil pathogens permanently.",
      "It eliminates the need for irrigation.",
      "It prevents all weeds from germinating."
    ],
    "correctIndex": 0,
    "explanation": "Symbiotic bacteria fix atmospheric nitrogen, some of which can benefit the rotation.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 33,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Crop rotation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-34",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Propagation",
    "questionText": "Which method is commonly used to propagate cassava vegetatively?",
    "options": [
      "Leaf spores",
      "Stem cuttings",
      "Root nodules",
      "Flower pollen"
    ],
    "correctIndex": 1,
    "explanation": "Cassava is normally propagated using pieces of mature stem.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 34,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Propagation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-35",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Pest management",
    "questionText": "Which action exemplifies biological pest control?",
    "options": [
      "Applying a broad-spectrum insecticide",
      "Burning all crop residues",
      "Releasing an appropriate natural enemy of the pest",
      "Increasing nitrogen fertiliser"
    ],
    "correctIndex": 2,
    "explanation": "Biological control uses living organisms to suppress pests.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 35,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Pest management"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-36",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Livestock nutrition",
    "questionText": "Which nutrient is chiefly required in increased amounts for building body tissues in growing animals?",
    "options": [
      "Water",
      "Carbohydrate",
      "Mineral salt",
      "Protein"
    ],
    "correctIndex": 3,
    "explanation": "Protein supplies amino acids for tissue growth.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 36,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Livestock nutrition"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-37",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Poultry",
    "questionText": "What is the primary purpose of brooding newly hatched chicks?",
    "options": [
      "Providing suitable warmth and care before they regulate body temperature well",
      "Encouraging adult hens to lay more eggs",
      "Separating eggs according to size",
      "Preserving feed for the dry season"
    ],
    "correctIndex": 0,
    "explanation": "Chicks require controlled warmth during early development.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 37,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Poultry"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-38",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Farm records",
    "questionText": "Which record helps a farmer compare the cost of feed with income from egg sales?",
    "options": [
      "Rainfall record",
      "Financial record",
      "Breeding pedigree",
      "Vaccination schedule"
    ],
    "correctIndex": 1,
    "explanation": "Financial records track expenses and revenue.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 38,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Farm records"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-39",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Food preservation",
    "questionText": "Why does refrigeration slow spoilage of fresh produce?",
    "options": [
      "It sterilises all produce immediately.",
      "It removes every water molecule.",
      "It slows many microbial and enzymatic processes.",
      "It converts nutrients into preservatives."
    ],
    "correctIndex": 2,
    "explanation": "Lower temperatures generally slow biological activity.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 39,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Food preservation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-mcq-40",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Erosion",
    "questionText": "Why is planting across a gentle slope along contour lines useful?",
    "options": [
      "It accelerates runoff directly downhill.",
      "It removes the need for drainage in every field.",
      "It increases wind speed at soil level.",
      "It slows surface runoff and helps reduce soil loss."
    ],
    "correctIndex": 3,
    "explanation": "Contour planting interrupts downhill flow and reduces erosion.",
    "difficulty": "intermediate",
    "questionType": "mcq",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 40,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Erosion"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-1",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Microscopy",
    "questionText": "A cell image is 45 mm long and the actual cell is 0.075 mm long. Calculate the magnification and explain one limitation of magnification without improved resolution.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Magnification = image size/actual size. (1)",
      "45/0.075 = 600×. (2)",
      "Enlarging an unresolved image does not reveal additional detail. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 1,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Microscopy"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-2",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Diffusion and osmosis",
    "questionText": "Explain two differences between diffusion and osmosis and give a biological example of osmosis.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Diffusion can involve many types of particles; osmosis concerns water. (2)",
      "Osmosis requires a selectively permeable membrane; diffusion need not. (2)",
      "Example: water uptake into root hair cells through their membranes. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 2,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Diffusion and osmosis"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-3",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Blood circulation",
    "questionText": "Trace blood from the right ventricle to the left ventricle, naming the major chambers and vessels.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Right ventricle to pulmonary artery. (1)",
      "Pulmonary artery to lung capillaries where gas exchange occurs. (2)",
      "Pulmonary veins to left atrium. (2)",
      "Through mitral valve into left ventricle. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 3,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Blood circulation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-4",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Homeostasis",
    "questionText": "Explain how sweating and dilation of skin blood vessels help regulate body temperature in a hot environment.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Sweat evaporates from skin, using heat energy and cooling the body. (2)",
      "Skin blood vessels dilate, increasing blood flow near the surface and promoting heat loss when surroundings are cooler than skin. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 4,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Homeostasis"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-5",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Ecology",
    "questionText": "A pesticide kills many insects in a field. Explain three possible ecological consequences.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Insect-eating predators may have less food. (2)",
      "Beneficial pollinators may decline, reducing pollination. (2)",
      "Resistant insects may survive and reproduce or residues may affect non-target organisms. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 5,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Biology",
      "Ecology"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-6",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Atomic structure",
    "questionText": "For an isotope with atomic number 12 and mass number 26, determine the numbers of protons, neutrons and electrons in a neutral atom.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Protons = 12. (1)",
      "Neutrons = 26 − 12 = 14. (2)",
      "Electrons = 12 for a neutral atom. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 6,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Atomic structure"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-7",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Separation",
    "questionText": "Describe a procedure for obtaining pure dry salt from a mixture of salt and sand.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Add water and stir to dissolve salt. (2)",
      "Filter to remove insoluble sand. (2)",
      "Evaporate some water and allow crystallisation; separate and dry the crystals. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 7,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Separation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-8",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Neutralisation",
    "questionText": "Write a balanced equation for sulfuric acid reacting with potassium hydroxide and identify the salt formed.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O. (3)",
      "Salt: potassium sulfate. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 8,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Neutralisation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-9",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Moles",
    "questionText": "Calculate the mass of 0.35 mol of calcium carbonate, given Ca = 40, C = 12 and O = 16.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Molar mass = 40 + 12 + 3 × 16 = 100 g/mol. (2)",
      "Mass = nM. (1)",
      "Mass = 0.35 × 100 = 35 g. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 9,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Moles"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-10",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Corrosion",
    "questionText": "Explain why iron rusts faster in moist salty conditions and give two protection methods.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Water and oxygen are required for ordinary rusting. (2)",
      "Dissolved salts increase electrolyte conductivity, accelerating electrochemical corrosion. (2)",
      "Any two: painting, galvanising, oiling, suitable protective coatings; 1 each. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 10,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Chemistry",
      "Corrosion"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-11",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Density",
    "questionText": "A solid has mass 216 g and displaces 80 cm³ of water. Calculate its density in g/cm³ and kg/m³.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Density = mass/volume = 216/80. (2)",
      "2.7 g/cm³. (1)",
      "2700 kg/m³. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 11,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Density"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-12",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Momentum",
    "questionText": "A 0.15 kg ball initially at rest is struck and leaves at 20 m/s. Calculate the change in momentum and average force if contact lasts 0.05 s.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Change in momentum = 0.15 × 20 − 0 = 3 kg m/s. (2)",
      "Average force = change in momentum/time = 3/0.05. (2)",
      "Force = 60 N in the direction of motion. (1)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 12,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Momentum"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-13",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Electrical energy",
    "questionText": "A 900 W appliance operates for 40 minutes. Calculate electrical energy consumed in kWh and joules.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Time = 2/3 hour or 2400 s. (1)",
      "Energy = 0.9 × 2/3 = 0.6 kWh. (2)",
      "Energy = 900 × 2400 = 2,160,000 J. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 13,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Electrical energy"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-14",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Series circuits",
    "questionText": "A 4 Ω and an 8 Ω resistor are connected in series to a 24 V ideal source. Calculate total resistance, current and voltage across the 8 Ω resistor.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "R = 4 + 8 = 12 Ω. (1)",
      "I = 24/12 = 2 A. (2)",
      "V = 2 × 8 = 16 V. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 14,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Series circuits"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-15",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Heat",
    "questionText": "Explain how conduction and convection transfer heat, using a saucepan of water as an example.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Conduction transfers energy through interactions between neighbouring particles without bulk movement; heat moves through the metal base. (3)",
      "Convection involves bulk movement of fluid; heated water becomes less dense and rises while cooler water sinks. (3)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 15,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Physics",
      "Heat"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-16",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Soil conservation",
    "questionText": "Explain three practical measures for reducing erosion on cultivated sloping land.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Contour cultivation slows downhill runoff. (2)",
      "Mulching or cover crops protect soil from raindrop impact. (2)",
      "Terracing or vegetative barriers reduce flow velocity and retain soil. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 16,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Soil conservation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-17",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Plant nutrition",
    "questionText": "Explain how nitrogen, phosphorus and potassium contribute to healthy crop growth.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Nitrogen supports protein synthesis and vegetative growth. (2)",
      "Phosphorus supports energy transfer and root development. (2)",
      "Potassium supports enzyme activity, water regulation and crop quality. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 17,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Plant nutrition"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-18",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Integrated pest management",
    "questionText": "Outline four components of an integrated pest management approach for a vegetable farm.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Monitor and identify pests and damage. (2)",
      "Use cultural prevention such as crop rotation or sanitation. (2)",
      "Protect or introduce appropriate natural enemies. (2)",
      "Use approved targeted pesticides only when necessary, following labels and safety guidance. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 18,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Integrated pest management"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-19",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Livestock health",
    "questionText": "Explain three reasons for keeping vaccination and disease-treatment records on a livestock farm.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Help schedule required vaccinations and avoid missed doses. (2)",
      "Provide history for veterinary diagnosis and treatment decisions. (2)",
      "Help track withdrawal periods and protect food safety. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 19,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Livestock health"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-expansion-written-20",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Farm economics",
    "questionText": "A poultry farmer spends GH₵450 on feed, GH₵150 on other expenses and sells eggs for GH₵840. Calculate total expenditure, profit and profit as a percentage of expenditure.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent scientifically correct answers are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Total expenditure = 450 + 150 = GH₵600. (1)",
      "Profit = 840 − 600 = GH₵240. (2)",
      "Profit percentage = 240/600 × 100 = 40%. (2)"
    ],
    "difficulty": "intermediate",
    "questionType": "structured",
    "sourceDocument": "Original GigaLearn WASSCE-style practice; not an official WAEC examination",
    "sourceQuestionNumber": 20,
    "reviewStatus": "pending_review",
    "sourceType": "original_practice",
    "verificationStatus": "awaiting_verification",
    "publicationStatus": "published_practice",
    "tags": [
      "original_practice",
      "Agricultural Science",
      "Farm economics"
    ]
  }
] satisfies TechBankQuestion[]));
