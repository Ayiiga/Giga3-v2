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
      "resile",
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
    "curriculumSubStrand": "Soil leaching",
    "questionText": "After repeated heavy rain, soluble nitrate is carried from topsoil into deeper layers beyond the roots of a crop. What is this process called?",
    "options": [
      "Capillary rise",
      "Mineralisation",
      "Leaching",
      "Nitrogen fixation"
    ],
    "correctIndex": 2,
    "explanation": "Leaching is the downward movement of dissolved substances with percolating water.",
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
      "Soil leaching"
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

// Social Studies expansion.
wassceOriginalItems.push(...([
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-1",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Self identity",
    "questionText": "A learner recognises that she communicates well but needs to improve her numeracy. Which concept is she demonstrating?",
    "options": [
      "Self-awareness",
      "Self-pity",
      "Conformity",
      "Social exclusion"
    ],
    "correctIndex": 0,
    "explanation": "Self-awareness includes recognising personal strengths and limitations.",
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
      "The Environment",
      "Self identity"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-2",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Goal setting",
    "questionText": "Which goal best illustrates measurable and time-bound planning?",
    "options": [
      "Become successful at some point.",
      "Complete three revision exercises each week for the next month.",
      "Improve in everything immediately.",
      "Study whenever motivation appears."
    ],
    "correctIndex": 1,
    "explanation": "The first specifies an observable task and a timeframe.",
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
      "The Environment",
      "Goal setting"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-3",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Socialisation",
    "questionText": "Which example best illustrates secondary socialisation?",
    "options": [
      "An infant learns basic language at home.",
      "A baby develops a reflex response.",
      "A newly employed person learns workplace norms.",
      "A child inherits a blood group."
    ],
    "correctIndex": 2,
    "explanation": "Secondary socialisation occurs in institutions and groups beyond initial family socialisation.",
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
      "The Environment",
      "Socialisation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-4",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Culture",
    "questionText": "A Ghanaian community records traditional stories in its local language and teaches them to children. Which cultural function is chiefly illustrated?",
    "options": [
      "Replacement of cultural identity",
      "Economic specialisation",
      "Political decentralisation",
      "Transmission of cultural heritage"
    ],
    "correctIndex": 3,
    "explanation": "Oral traditions transmit knowledge and values across generations.",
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
      "The Environment",
      "Culture"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-5",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Adolescence",
    "questionText": "A student is pressured to engage in unsafe behaviour to gain acceptance by friends. Which response demonstrates assertiveness?",
    "options": [
      "Declining clearly and seeking support when necessary",
      "Agreeing to avoid disagreement",
      "Threatening all members of the group",
      "Withdrawing from all social interaction permanently"
    ],
    "correctIndex": 0,
    "explanation": "Assertiveness respects one's boundaries and others without aggression.",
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
      "The Environment",
      "Adolescence"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-6",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Health",
    "questionText": "Which strategy best supports informed adolescent health decisions?",
    "options": [
      "Relying exclusively on unverified social media claims",
      "Seeking accurate age-appropriate information from qualified health professionals",
      "Avoiding all discussion of health concerns",
      "Accepting every health claim made by peers"
    ],
    "correctIndex": 1,
    "explanation": "Reliable information supports informed choices and appropriate care.",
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
      "The Environment",
      "Health"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-7",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Family",
    "questionText": "A family shares responsibility for caring for an elderly relative. Which family function is demonstrated?",
    "options": [
      "Monetary regulation",
      "Judicial administration",
      "Social support",
      "Industrial production"
    ],
    "correctIndex": 2,
    "explanation": "Family members provide care and practical assistance.",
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
      "The Environment",
      "Family"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-8",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Child protection",
    "questionText": "A teacher notices repeated unexplained injuries on a pupil. What is the most appropriate initial professional response?",
    "options": [
      "Publish the pupil's photograph online to attract attention.",
      "Question the suspected person publicly without safeguarding guidance.",
      "Ignore the signs unless the pupil supplies proof.",
      "Follow safeguarding procedures and report the concern through authorised channels."
    ],
    "correctIndex": 3,
    "explanation": "Safeguarding requires appropriate confidential reporting, not public exposure.",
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
      "The Environment",
      "Child protection"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-9",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Education",
    "questionText": "Which example best illustrates non-formal education?",
    "options": [
      "A community organisation runs an organised adult literacy course.",
      "A pupil attends a regular JHS mathematics lesson.",
      "A child learns cooking by observing a parent incidentally.",
      "A university student sits a degree examination."
    ],
    "correctIndex": 0,
    "explanation": "Non-formal learning is organised outside the formal education system.",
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
      "The Environment",
      "Education"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-10",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Environment",
    "questionText": "Why does removing vegetation from a steep hillside often increase soil erosion?",
    "options": [
      "Plant roots make all rainfall evaporate.",
      "Rainwater reaches exposed soil more directly and runoff can increase.",
      "Exposed soil automatically becomes impermeable.",
      "Removing vegetation permanently prevents sediment movement."
    ],
    "correctIndex": 1,
    "explanation": "Vegetation intercepts rain and roots help hold soil together.",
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
      "The Environment",
      "Environment"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-11",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Water pollution",
    "questionText": "A stream becomes contaminated with untreated sewage. Which consequence most directly threatens public health?",
    "options": [
      "Lower transmission of intestinal pathogens",
      "Reduced bacterial contamination",
      "Increased risk of waterborne infections",
      "Greater safety of untreated drinking water"
    ],
    "correctIndex": 2,
    "explanation": "Sewage may contain pathogens that cause waterborne illness.",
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
      "The Environment",
      "Water pollution"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-12",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Urbanisation",
    "questionText": "A town's population grows faster than its water supply and sanitation services. Which planning response best addresses this problem?",
    "options": [
      "Reduce service maintenance while population grows.",
      "Restrict all new businesses regardless of water demand.",
      "Build housing without planning water connections.",
      "Expand infrastructure according to projected population needs."
    ],
    "correctIndex": 3,
    "explanation": "Infrastructure planning must account for actual and anticipated demand.",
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
      "The Environment",
      "Urbanisation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-13",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Resource management",
    "questionText": "Which practice best illustrates sustainable use of a forest resource?",
    "options": [
      "Harvesting at a managed rate while restoring trees and protecting habitats",
      "Clearing mature forest without regeneration",
      "Burning woodland annually to expand unused land",
      "Removing protected vegetation before assessing impacts"
    ],
    "correctIndex": 0,
    "explanation": "Sustainable use balances extraction with regeneration and ecosystem protection.",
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
      "The Environment",
      "Resource management"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-14",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Disaster preparedness",
    "questionText": "Which action is a preparedness measure before seasonal flooding?",
    "options": [
      "Assessing damage after floodwater recedes",
      "Developing evacuation plans and identifying safe routes",
      "Distributing emergency supplies only after displacement",
      "Reconstructing washed-away bridges after an event"
    ],
    "correctIndex": 1,
    "explanation": "Preparedness takes place before a hazard strikes.",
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
      "The Environment",
      "Disaster preparedness"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-15",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Constitutionalism",
    "questionText": "Which action most directly illustrates the rule of law?",
    "options": [
      "Exempting officials from legal accountability",
      "Allowing punishment without an impartial process",
      "Applying established laws through fair procedures to officials and citizens alike",
      "Replacing laws with personal instructions from leaders"
    ],
    "correctIndex": 2,
    "explanation": "Rule of law subjects public power and individuals to law.",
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
      "Governance, Politics and Stability",
      "Constitutionalism"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-16",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Separation of powers",
    "questionText": "Why is an independent judiciary important in a constitutional democracy?",
    "options": [
      "It replaces the legislature in all lawmaking.",
      "It gives the executive unrestricted power.",
      "It prevents citizens from challenging public decisions.",
      "It can adjudicate disputes without improper influence from other branches."
    ],
    "correctIndex": 3,
    "explanation": "Judicial independence supports impartial interpretation and enforcement of law.",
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
      "Governance, Politics and Stability",
      "Separation of powers"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-17",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Civic responsibility",
    "questionText": "Which action is an example of constructive civic participation?",
    "options": [
      "Attending a public consultation and presenting evidence-based concerns",
      "Destroying public property to express dissatisfaction",
      "Sharing knowingly false reports about public projects",
      "Preventing other citizens from expressing lawful views"
    ],
    "correctIndex": 0,
    "explanation": "Public consultation enables peaceful informed participation.",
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
      "Governance, Politics and Stability",
      "Civic responsibility"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-18",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Accountability",
    "questionText": "A public institution documents procurement decisions and makes them available for lawful scrutiny. Which principle is promoted?",
    "options": [
      "Nepotism",
      "Transparency",
      "Censorship",
      "Patronage"
    ],
    "correctIndex": 1,
    "explanation": "Accessible records enable people to scrutinise public decisions.",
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
      "Governance, Politics and Stability",
      "Accountability"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-19",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Human rights",
    "questionText": "Which response best respects freedom of expression and the rights of others during a public debate?",
    "options": [
      "Silence every person who disagrees.",
      "Threaten speakers whose arguments are unpopular.",
      "Allow differing views while addressing arguments without threats.",
      "Publish private information to intimidate critics."
    ],
    "correctIndex": 2,
    "explanation": "Respectful debate permits disagreement while avoiding intimidation.",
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
      "Governance, Politics and Stability",
      "Human rights"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-20",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Conflict resolution",
    "questionText": "A neutral community leader helps two parties communicate but does not impose a decision. Which process is this?",
    "options": [
      "Litigation",
      "Arbitration with a binding award",
      "Coercion",
      "Mediation"
    ],
    "correctIndex": 3,
    "explanation": "A mediator facilitates communication and voluntary settlement.",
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
      "Governance, Politics and Stability",
      "Conflict resolution"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-21",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Peacebuilding",
    "questionText": "After a community conflict, leaders organise joint projects involving previously divided groups. What is the main intended purpose?",
    "options": [
      "Rebuilding trust through cooperation",
      "Increasing segregation",
      "Preventing dialogue",
      "Rewarding hostile behaviour"
    ],
    "correctIndex": 0,
    "explanation": "Joint action can restore relationships and cooperation.",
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
      "Governance, Politics and Stability",
      "Peacebuilding"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-22",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Decentralisation",
    "questionText": "What is a potential benefit of transferring appropriate decision-making authority to local government?",
    "options": [
      "National responsibilities disappear entirely.",
      "Local decisions can reflect community needs more closely.",
      "Every local decision becomes free of oversight.",
      "Local services automatically require no funding."
    ],
    "correctIndex": 1,
    "explanation": "Decentralisation can bring decisions closer to residents.",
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
      "Governance, Politics and Stability",
      "Decentralisation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-23",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Elections",
    "questionText": "Why should an election administrator apply the same lawful rules to competing candidates?",
    "options": [
      "To ensure one candidate wins without competition",
      "To remove the need for voter participation",
      "To protect impartiality and public confidence in the process",
      "To prevent candidates from raising legitimate complaints"
    ],
    "correctIndex": 2,
    "explanation": "Consistent rules support a fair process.",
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
      "Governance, Politics and Stability",
      "Elections"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-24",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Public ethics",
    "questionText": "An officer awards a contract to a relative despite a better eligible bid. What ethical issue is most evident?",
    "options": [
      "Division of labour",
      "Freedom of association",
      "Public consultation",
      "Conflict of interest"
    ],
    "correctIndex": 3,
    "explanation": "The officer's private relationship conflicts with impartial public duty.",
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
      "Governance, Politics and Stability",
      "Public ethics"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-25",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "National integration",
    "questionText": "Which school activity best promotes unity in a culturally diverse classroom?",
    "options": [
      "Collaborative projects that respect different languages and traditions",
      "Ranking cultures by supposed superiority",
      "Excluding minority cultural perspectives",
      "Assigning leadership according to ethnic background alone"
    ],
    "correctIndex": 0,
    "explanation": "Respectful collaboration supports mutual understanding.",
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
      "Governance, Politics and Stability",
      "National integration"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-26",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Community security",
    "questionText": "Why is community cooperation important in preventing violent conflict?",
    "options": [
      "It eliminates the need for lawful public institutions.",
      "It helps identify tensions early and supports peaceful responses.",
      "It guarantees that no disputes will arise.",
      "It permits communities to bypass every legal process."
    ],
    "correctIndex": 1,
    "explanation": "Cooperation can enable early warning and prevention.",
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
      "Governance, Politics and Stability",
      "Community security"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-27",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Productivity",
    "questionText": "A workshop produces more chairs per worker-hour after training while quality remains unchanged. What has increased?",
    "options": [
      "Inflation",
      "Unemployment",
      "Labour productivity",
      "Population density"
    ],
    "correctIndex": 2,
    "explanation": "Productivity measures output relative to an input.",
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
      "Social and Economic Development",
      "Productivity"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-28",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Entrepreneurship",
    "questionText": "A baker interviews potential customers before introducing a new product. Which business activity is illustrated?",
    "options": [
      "Debt recovery",
      "Inventory disposal",
      "Tax assessment",
      "Market research"
    ],
    "correctIndex": 3,
    "explanation": "Market research gathers evidence about customer demand.",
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
      "Social and Economic Development",
      "Entrepreneurship"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-29",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Savings",
    "questionText": "Which practice most directly helps a household prepare for unexpected expenditure?",
    "options": [
      "Regularly setting aside an affordable emergency fund",
      "Spending all income before the next payday",
      "Borrowing for every ordinary purchase",
      "Ignoring recurring financial obligations"
    ],
    "correctIndex": 0,
    "explanation": "Emergency savings provide a buffer against unforeseen costs.",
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
      "Social and Economic Development",
      "Savings"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-30",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Budgeting",
    "questionText": "A household's income remains unchanged while food costs rise. Which response reflects responsible budgeting?",
    "options": [
      "Increase all expenditures without tracking them.",
      "Review spending priorities and adjust discretionary expenditure.",
      "Assume the higher costs will disappear automatically.",
      "Stop recording income and expenses."
    ],
    "correctIndex": 1,
    "explanation": "Reprioritising expenditure helps manage limited resources.",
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
      "Social and Economic Development",
      "Budgeting"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-31",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Inflation",
    "questionText": "If prices rise while a worker's nominal earnings stay constant, what generally happens to purchasing power?",
    "options": [
      "It rises in the same proportion as prices.",
      "It is guaranteed to double.",
      "It falls.",
      "It becomes independent of prices."
    ],
    "correctIndex": 2,
    "explanation": "Unchanged earnings purchase fewer goods at higher prices.",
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
      "Social and Economic Development",
      "Inflation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-32",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Employment",
    "questionText": "Which intervention most directly addresses a mismatch between workers' skills and available jobs?",
    "options": [
      "Reducing access to vocational education",
      "Closing all job information services",
      "Increasing paperwork for job seekers",
      "Training linked to employer skill requirements"
    ],
    "correctIndex": 3,
    "explanation": "Relevant training can bridge specific skills gaps.",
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
      "Social and Economic Development",
      "Employment"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-33",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Trade",
    "questionText": "Ghana exports processed cocoa products instead of exporting only raw beans. Which potential benefit is most directly illustrated?",
    "options": [
      "Capturing more value through domestic processing",
      "Eliminating all exposure to foreign demand",
      "Ending the need for quality standards",
      "Preventing all imports of machinery"
    ],
    "correctIndex": 0,
    "explanation": "Processing can retain more economic value domestically.",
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
      "Social and Economic Development",
      "Trade"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-34",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Taxation",
    "questionText": "What is a principal purpose of collecting public taxes?",
    "options": [
      "Guaranteeing every taxpayer equal cash payments",
      "Financing public services and lawful government expenditure",
      "Eliminating the need for public budgets",
      "Removing the obligation to account for government spending"
    ],
    "correctIndex": 1,
    "explanation": "Tax revenues finance public expenditure subject to public accountability.",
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
      "Social and Economic Development",
      "Taxation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-35",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Infrastructure",
    "questionText": "Why can reliable electricity support small business development?",
    "options": [
      "It makes customer demand unnecessary.",
      "It removes the need for business planning.",
      "It reduces disruptions to production and service delivery.",
      "It guarantees profits regardless of costs."
    ],
    "correctIndex": 2,
    "explanation": "Stable power helps businesses operate consistently.",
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
      "Social and Economic Development",
      "Infrastructure"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-36",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Population",
    "questionText": "Which demographic information is most useful for planning future primary-school capacity?",
    "options": [
      "Number of retired workers alone",
      "Total exports in the previous year",
      "Average rainfall without population data",
      "Projected number of children of primary-school age"
    ],
    "correctIndex": 3,
    "explanation": "Age-specific projections inform the number of places needed.",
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
      "Social and Economic Development",
      "Population"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-37",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Migration",
    "questionText": "A district experiences a substantial loss of trained health workers to other regions. Which consequence is most likely if replacements are not recruited?",
    "options": [
      "Reduced local access to skilled health services",
      "Automatic improvement in patient-to-staff ratios",
      "Elimination of training costs nationwide",
      "Immediate increase in local staffing capacity"
    ],
    "correctIndex": 0,
    "explanation": "Outmigration of skilled staff can create shortages.",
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
      "Social and Economic Development",
      "Migration"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-38",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Gender equity",
    "questionText": "Which policy best illustrates equitable access to skills training?",
    "options": [
      "Reserve training places only for one gender without justification.",
      "Remove discriminatory barriers and provide reasonable support for disadvantaged learners.",
      "Require unrelated financial conditions for vulnerable applicants.",
      "Exclude learners whose communities lack training centres."
    ],
    "correctIndex": 1,
    "explanation": "Equity addresses barriers to meaningful participation.",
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
      "Social and Economic Development",
      "Gender equity"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-39",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Development",
    "questionText": "Why is income alone an incomplete measure of human development?",
    "options": [
      "Higher income always reduces educational opportunities.",
      "Every aspect of well-being can be measured by earnings.",
      "Health, education and living conditions also influence well-being.",
      "Income has no relationship to living conditions."
    ],
    "correctIndex": 2,
    "explanation": "Development includes multiple dimensions beyond financial resources.",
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
      "Social and Economic Development",
      "Development"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-mcq-40",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Technology",
    "questionText": "A cooperative introduces digital inventory records for its members. What is a realistic operational benefit?",
    "options": [
      "Guaranteed elimination of every business loss",
      "Automatic replacement of all suppliers",
      "Permanent immunity from data errors",
      "Improved tracking of stock quantities and transactions"
    ],
    "correctIndex": 3,
    "explanation": "Digital records can support tracking when maintained accurately.",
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
      "Social and Economic Development",
      "Technology"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-1",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Personal development",
    "questionText": "Explain three ways a young person can set and monitor achievable educational goals.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Identify specific realistic learning outcomes. (2)",
      "Break each outcome into manageable tasks and deadlines. (2)",
      "Review progress regularly and adjust the plan using feedback. (2)"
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
      "The Environment",
      "Personal development"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-2",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Socialisation",
    "questionText": "Distinguish primary and secondary socialisation and give one example of each.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Primary socialisation involves early learning of norms, often in the family; e.g. a child learning greetings. (3)",
      "Secondary socialisation involves learning roles and norms in later or wider institutions; e.g. school or workplace rules. (3)"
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
      "The Environment",
      "Socialisation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-3",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Culture",
    "questionText": "Explain three ways Ghanaian communities can preserve cultural heritage while respecting diversity.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Document oral traditions and languages with community consent. (2)",
      "Support festivals, museums or apprenticeships that transmit heritage. (2)",
      "Teach appreciation of different cultural practices without discrimination. (2)"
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
      "The Environment",
      "Culture"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-4",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Peer influence",
    "questionText": "A learner is pressured by friends to miss lessons. Explain three constructive responses.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Decline assertively and explain personal priorities. (2)",
      "Seek support from trusted adults or supportive peers. (2)",
      "Choose alternative activities or friendships that respect educational goals. (2)"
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
      "The Environment",
      "Peer influence"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-5",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Population and settlements",
    "questionText": "Explain three challenges rapid urban growth can create if public infrastructure does not expand sufficiently.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Housing shortages can cause overcrowding or insecure settlements. (2)",
      "Sanitation and waste services may become overwhelmed. (2)",
      "Transport congestion or pressure on schools and health services may increase. (2)"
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
      "The Environment",
      "Population and settlements"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-6",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Disaster management",
    "questionText": "Outline three actions a community can take before seasonal flooding and explain why each helps.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Identify flood-prone areas and communicate warnings to reduce exposure. (2)",
      "Plan evacuation routes and safe shelter to support timely relocation. (2)",
      "Clear appropriate drainage safely or protect flood-storage areas to reduce risk. (2)"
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
      "The Environment",
      "Disaster management"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-7",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Water conservation",
    "questionText": "Explain four measures a household or school can adopt to reduce water waste.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Repair leaking taps and pipes. (2)",
      "Use water-efficient fixtures or controlled flow. (2)",
      "Collect rainwater safely for appropriate non-drinking uses. (2)",
      "Monitor usage and teach responsible water practices. (2)"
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
      "The Environment",
      "Water conservation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-8",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Rule of law",
    "questionText": "Explain three ways observance of the rule of law can promote democratic stability.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Predictable laws reduce arbitrary exercise of power. (2)",
      "Fair legal processes provide peaceful ways to settle disputes. (2)",
      "Equal accountability can strengthen public trust in institutions. (2)"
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
      "Governance, Politics and Stability",
      "Rule of law"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-9",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Citizenship",
    "questionText": "Explain four responsibilities citizens can fulfil to support community development.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Obey lawful regulations and respect others' rights. (2)",
      "Participate in public consultations and elections where eligible. (2)",
      "Protect public property and the environment. (2)",
      "Contribute through lawful taxes or appropriate voluntary community activities. (2)"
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
      "Governance, Politics and Stability",
      "Citizenship"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-10",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Public accountability",
    "questionText": "A district assembly plans a school building project. Explain three ways residents can monitor progress responsibly.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Review publicly available project and budget information. (2)",
      "Attend public meetings or submit appropriate information requests. (2)",
      "Report evidence-based concerns through lawful oversight or complaints channels. (2)"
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
      "Governance, Politics and Stability",
      "Public accountability"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-11",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Media literacy",
    "questionText": "Explain three ways a citizen can evaluate a political claim before sharing it online.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Check who published the claim and whether the source is credible. (2)",
      "Compare with independent reliable evidence and relevant official records. (2)",
      "Check dates, context and whether images or quotations have been altered. (2)"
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
      "Governance, Politics and Stability",
      "Media literacy"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-12",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "National integration",
    "questionText": "Explain three roles schools can play in fostering national integration.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Teach respect for different cultures and equal dignity. (2)",
      "Provide inclusive cooperative activities across backgrounds. (2)",
      "Address discrimination and resolve disputes fairly. (2)"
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
      "Governance, Politics and Stability",
      "National integration"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-13",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Public ethics",
    "questionText": "Explain the concept of conflict of interest and suggest three measures to manage it in public procurement.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "A private interest may interfere with impartial performance of public duty. (2)",
      "Declare relevant interests. (2)",
      "Recuse conflicted decision-makers where required. (2)",
      "Use transparent competitive procedures and independent oversight. (2)"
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
      "Governance, Politics and Stability",
      "Public ethics"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-14",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Entrepreneurship",
    "questionText": "Explain four steps a young entrepreneur should take before launching a small business.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Research customer needs and existing competitors. (2)",
      "Estimate startup costs, pricing and likely revenue. (2)",
      "Identify legal requirements and appropriate resources. (2)",
      "Test the product or service and use feedback to refine it. (2)"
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
      "Social and Economic Development",
      "Entrepreneurship"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-15",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Financial literacy",
    "questionText": "Explain three advantages of preparing and reviewing a household budget.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Prioritises essentials within available income. (2)",
      "Identifies unnecessary spending or emerging deficits. (2)",
      "Supports planned saving and preparation for emergencies. (2)"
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
      "Social and Economic Development",
      "Financial literacy"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-16",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Employment",
    "questionText": "Explain three ways vocational training can contribute to economic development.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Provides skills needed by employers and self-employed workers. (2)",
      "Can improve productivity and quality of goods or services. (2)",
      "Can support entrepreneurship and reduce skills mismatches. (2)"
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
      "Social and Economic Development",
      "Employment"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-17",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Public infrastructure",
    "questionText": "Explain three ways improved feeder roads can support rural development.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Reduce transport delays and costs for farm produce. (2)",
      "Improve access to schools, markets and health services. (2)",
      "Encourage business activity and access to employment opportunities. (2)"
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
      "Social and Economic Development",
      "Public infrastructure"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-18",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Population planning",
    "questionText": "Explain three uses of reliable population data in national development planning.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Estimate demand for schools and healthcare by age and location. (2)",
      "Guide allocation of infrastructure and public resources. (2)",
      "Support planning for employment, housing or social protection. (2)"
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
      "Social and Economic Development",
      "Population planning"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-19",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Economic inclusion",
    "questionText": "Explain four strategies to improve economic participation of people with disabilities.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Provide accessible workplaces and training facilities. (2)",
      "Offer reasonable accommodations and assistive tools. (2)",
      "Enforce non-discriminatory recruitment and workplace policies. (2)",
      "Improve access to skills training, information and business support. (2)"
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
      "Social and Economic Development",
      "Economic inclusion"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-expansion-written-20",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Sustainable development",
    "questionText": "Explain how a community can balance employment creation with environmental protection in a new processing facility.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking points; equivalent valid examples and explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Assess environmental and social impacts and consult affected people before construction. (2)",
      "Use efficient production methods and treat waste appropriately. (2)",
      "Provide fair and safe jobs, monitor compliance and remedy environmental harm. (2)"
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
      "Social and Economic Development",
      "Sustainable development"
    ]
  }
] satisfies TechBankQuestion[]));

// December expansion batch 2: diverse original WASSCE revision.
wassceOriginalItems.push(...([
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-1",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Number bases",
    "questionText": "Add 1011₂ and 110₂, giving your answer in base two.",
    "options": [
      "10001₂",
      "1111₂",
      "10000₂",
      "10101₂"
    ],
    "correctIndex": 0,
    "explanation": "The decimal values are 11 and 6, whose sum 17 is 10001₂.",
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
      "Number bases"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-2",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Modular arithmetic",
    "questionText": "What is the remainder when 7³ is divided by 5?",
    "options": [
      "2",
      "3",
      "4",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "7³ = 343 = 5 × 68 + 3.",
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
      "Modular arithmetic"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-3",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Bounds",
    "questionText": "A mass of 2.7 kg is rounded to the nearest 0.1 kg. Which interval contains its actual mass m?",
    "options": [
      "2.6 ≤ m < 2.8",
      "2.65 < m ≤ 2.75",
      "2.65 ≤ m < 2.75",
      "2.7 ≤ m < 2.8"
    ],
    "correctIndex": 2,
    "explanation": "Half the rounding unit is 0.05 kg; the upper endpoint rounds to 2.8 kg.",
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
      "Bounds"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-4",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Indices",
    "questionText": "Simplify (16/81) raised to the power −3/4.",
    "options": [
      "8/27",
      "9/4",
      "81/16",
      "27/8"
    ],
    "correctIndex": 3,
    "explanation": "The fourth root is 2/3; its negative third power is (3/2)³.",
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
      "Indices"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-5",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Logarithms",
    "questionText": "If log₁₀ 2 = 0.3010, find log₁₀ 80.",
    "options": [
      "1.9030",
      "1.3010",
      "2.9030",
      "0.9030"
    ],
    "correctIndex": 0,
    "explanation": "80 = 10 × 2³; log is 1 + 3(0.3010).",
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
      "Logarithms"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-6",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Financial arithmetic",
    "questionText": "A shop reduces the marked price of GH₵360 by 15%, then charges 5% of the reduced price as delivery. What is the total payment?",
    "options": [
      "GH₵324.00",
      "GH₵321.30",
      "GH₵306.00",
      "GH₵323.40"
    ],
    "correctIndex": 1,
    "explanation": "Reduced price is 306; delivery is 15.30.",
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
      "Financial arithmetic"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-7",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Rates",
    "questionText": "A tap fills a tank at 18 litres per minute while an outlet drains 6 litres per minute. How long does an initially empty 300-litre tank take to fill?",
    "options": [
      "16⅔ minutes",
      "50 minutes",
      "25 minutes",
      "12.5 minutes"
    ],
    "correctIndex": 2,
    "explanation": "Net rate is 12 litres per minute; 300/12 = 25.",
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
      "Rates"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-8",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Proportion",
    "questionText": "Eight workers complete a task in 15 days at equal constant rates. How long would twelve workers take under identical conditions?",
    "options": [
      "22.5 days",
      "12 days",
      "8 days",
      "10 days"
    ],
    "correctIndex": 3,
    "explanation": "The work requires 120 worker-days; divide by 12.",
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
      "Proportion"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-9",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Polynomials",
    "questionText": "Find the remainder when x³ − 4x + 7 is divided by x − 2.",
    "options": [
      "7",
      "0",
      "3",
      "11"
    ],
    "correctIndex": 0,
    "explanation": "By the remainder theorem, substitute 2: 8 − 8 + 7.",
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
      "Algebra",
      "Polynomials"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-10",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Linear equations",
    "questionText": "Solve (2x − 1)/3 = (x + 4)/5.",
    "options": [
      "7/17",
      "17/7",
      "13/7",
      "17/13"
    ],
    "correctIndex": 1,
    "explanation": "Cross-multiplying gives 10x − 5 = 3x + 12.",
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
      "Algebra",
      "Linear equations"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-11",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Quadratics",
    "questionText": "Which equation has roots −4 and 3?",
    "options": [
      "x² − x − 12 = 0",
      "x² + x + 12 = 0",
      "x² + x − 12 = 0",
      "x² − 7x + 12 = 0"
    ],
    "correctIndex": 2,
    "explanation": "The product (x + 4)(x − 3) expands to x² + x − 12.",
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
      "Quadratics"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-12",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Quadratic graphs",
    "questionText": "Find the minimum value of y = (x − 3)² + 5 for real x.",
    "options": [
      "3",
      "−5",
      "14",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "The square is nonnegative and equals zero at x = 3.",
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
      "Quadratic graphs"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-13",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Functions",
    "questionText": "For f(x) = x² − 4 with domain x ≥ 0, find f⁻¹(x).",
    "options": [
      "√(x + 4)",
      "√x − 4",
      "x² + 4",
      "√(x − 4)"
    ],
    "correctIndex": 0,
    "explanation": "Solve y = x² − 4 for the nonnegative x.",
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
      "Functions"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-14",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Sequences",
    "questionText": "Find the sum of all positive multiples of 6 from 6 through 60.",
    "options": [
      "360",
      "330",
      "300",
      "660"
    ],
    "correctIndex": 1,
    "explanation": "There are ten terms; 10(6 + 60)/2 = 330.",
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
      "Sequences"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-15",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Variation",
    "questionText": "z varies jointly as x and y. If z = 30 when x = 2 and y = 5, find z when x = 4 and y = 3.",
    "options": [
      "60",
      "18",
      "36",
      "45"
    ],
    "correctIndex": 2,
    "explanation": "z = kxy gives k = 3; then z = 3 × 4 × 3.",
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
      "Variation"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-16",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Inequalities",
    "questionText": "Which integer is the greatest solution of 5x + 2 < 23?",
    "options": [
      "5",
      "3",
      "6",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "x < 21/5 = 4.2, so 4 is greatest.",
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
      "Inequalities"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-17",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Graphs",
    "questionText": "Where does the graph y = 3x − 12 cross the x-axis?",
    "options": [
      "(4, 0)",
      "(0, −12)",
      "(−4, 0)",
      "(12, 0)"
    ],
    "correctIndex": 0,
    "explanation": "At the x-intercept y = 0, so x = 4.",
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
      "Graphs"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-18",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Circle geometry",
    "questionText": "Two opposite angles of a cyclic quadrilateral are 2x and 3x. Find x.",
    "options": [
      "45°",
      "36°",
      "60°",
      "30°"
    ],
    "correctIndex": 1,
    "explanation": "Opposite angles sum to 180°, giving 5x = 180°.",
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
      "Geometry and Mensuration",
      "Circle geometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-19",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Vectors",
    "questionText": "Find the magnitude of the vector (−8, 6).",
    "options": [
      "14",
      "2",
      "10",
      "√28"
    ],
    "correctIndex": 2,
    "explanation": "Magnitude is √(64 + 36) = 10.",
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
      "Geometry and Mensuration",
      "Vectors"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-20",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Vectors",
    "questionText": "If a = (2, −3) and b = (−1, 4), find 2a + b.",
    "options": [
      "(5, −10)",
      "(1, 1)",
      "(3, 2)",
      "(3, −2)"
    ],
    "correctIndex": 3,
    "explanation": "2a = (4, −6); adding b gives (3, −2).",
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
      "Geometry and Mensuration",
      "Vectors"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-21",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Trigonometry",
    "questionText": "If tan θ = 3/4 and θ is acute, find cos θ.",
    "options": [
      "4/5",
      "3/5",
      "3/4",
      "5/4"
    ],
    "correctIndex": 0,
    "explanation": "A corresponding right triangle has opposite 3, adjacent 4 and hypotenuse 5.",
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
      "Trigonometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-22",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Arc length",
    "questionText": "A circular arc of radius 21 cm subtends 60° at the centre. Find its length in terms of π.",
    "options": [
      "21π cm",
      "7π cm",
      "14π cm",
      "3.5π cm"
    ],
    "correctIndex": 1,
    "explanation": "Arc length is (60/360) × 2π × 21.",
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
      "Arc length"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-23",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Mensuration",
    "questionText": "A sphere has radius 3 cm. Find its surface area.",
    "options": [
      "27π cm²",
      "12π cm²",
      "36π cm²",
      "9π cm²"
    ],
    "correctIndex": 2,
    "explanation": "Surface area = 4πr².",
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
      "Mensuration"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-24",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Volume",
    "questionText": "A rectangular water tank measures 1.2 m by 0.5 m by 0.4 m. What is its capacity in litres?",
    "options": [
      "24 L",
      "2400 L",
      "0.24 L",
      "240 L"
    ],
    "correctIndex": 3,
    "explanation": "Volume is 0.24 m³; one cubic metre equals 1000 litres.",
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
      "Volume"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-25",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Transformations",
    "questionText": "Enlarge the point (−2, 3) about the origin by scale factor −2.",
    "options": [
      "(4, −6)",
      "(−4, 6)",
      "(4, 6)",
      "(−2, −3)"
    ],
    "correctIndex": 0,
    "explanation": "Multiply both coordinates by −2.",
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
      "Transformations"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-26",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Similarity",
    "questionText": "A model is built at a linear scale of 1:5. What is the ratio of model surface area to actual surface area?",
    "options": [
      "1:5",
      "1:25",
      "1:125",
      "5:1"
    ],
    "correctIndex": 1,
    "explanation": "Area scales as the square of the linear scale.",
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
      "Similarity"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-27",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Quartiles",
    "questionText": "For the ordered observations 2, 4, 6, 8, 10, 12, 14, 16, find the interquartile range using the median-of-halves method.",
    "options": [
      "10",
      "6",
      "8",
      "12"
    ],
    "correctIndex": 2,
    "explanation": "Q₁ = 5 and Q₃ = 13, so IQR = 8.",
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
      "Statistics and Probability",
      "Quartiles"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-28",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Probability",
    "questionText": "A fair die is rolled once. Given that the result is greater than 3, what is the probability it is even?",
    "options": [
      "1/3",
      "1/2",
      "1/6",
      "2/3"
    ],
    "correctIndex": 3,
    "explanation": "The conditional sample space is 4, 5, 6; two results are even.",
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
      "Statistics and Probability",
      "Probability"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-29",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Counting",
    "questionText": "A student has four shirts and three trousers. How many distinct shirt-and-trouser outfits can be made?",
    "options": [
      "12",
      "7",
      "24",
      "9"
    ],
    "correctIndex": 0,
    "explanation": "Each of four shirts can be paired with three trousers.",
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
      "Statistics and Probability",
      "Counting"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-mcq-30",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Weighted mean",
    "questionText": "A final grade is 30% coursework and 70% examination. A candidate scores 80% and 60% respectively. Find the final grade.",
    "options": [
      "70%",
      "66%",
      "74%",
      "62%"
    ],
    "correctIndex": 1,
    "explanation": "0.3 × 80 + 0.7 × 60 = 66.",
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
      "Statistics and Probability",
      "Weighted mean"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-written-1",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Financial arithmetic",
    "questionText": "A merchant imports goods costing GH₵2400, pays transport of GH₵180 and sells them for GH₵3225. Calculate profit and profit percentage on total cost.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Total cost = GH₵2580. (1)",
      "Profit = 3225 − 2580 = GH₵645. (2)",
      "Profit percentage = 645/2580 × 100 = 25%. (2)"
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
      "Financial arithmetic"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-written-2",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Number bases",
    "questionText": "Convert 243 in base five to base ten, then express the result in base two.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "2 × 25 + 4 × 5 + 3 = 73. (2)",
      "73 = 64 + 8 + 1. (1)",
      "Binary representation = 1001001₂. (2)"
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
      "Number bases"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-written-3",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Algebraic fractions",
    "questionText": "Solve 1/x + 1/(x + 2) = 3/4, stating excluded values.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 7,
    "markingGuide": [
      "x ≠ 0, −2. (1)",
      "Multiply by 4x(x + 2): 4(x + 2) + 4x = 3x(x + 2). (2)",
      "3x² − 2x − 8 = 0 = (3x + 4)(x − 2). (2)",
      "x = 2 or −4/3, both allowed. (2)"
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
      "Algebra",
      "Algebraic fractions"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-written-4",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Quadratic modelling",
    "questionText": "A rectangular garden has length 3 m more than its width and area 54 m². Find its dimensions.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Let width be w and length w + 3. (1)",
      "w(w + 3) = 54; w² + 3w − 54 = 0. (2)",
      "(w + 9)(w − 6) = 0; reject negative width. (2)",
      "Width 6 m, length 9 m. (1)"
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
      "Algebra",
      "Quadratic modelling"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-written-5",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Geometric progression",
    "questionText": "A geometric progression has second term 12 and fourth term 108, with positive common ratio. Find the first term and sum of the first four terms.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "ar = 12 and ar³ = 108. (2)",
      "r² = 9; r = 3. (1)",
      "a = 4. (1)",
      "Sum = 4 + 12 + 36 + 108 = 160. (2)"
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
      "Algebra",
      "Geometric progression"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-written-6",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Vectors",
    "questionText": "Given A(−1, 2), B(5, 10) and C(3, −4), find vector AB, its magnitude and vector BC.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "AB = (6, 8). (2)",
      "Magnitude = √(36 + 64) = 10. (2)",
      "BC = (−2, −14). (2)"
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
      "Geometry and Mensuration",
      "Vectors"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-written-7",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Circle sectors",
    "questionText": "A sector has arc length 8π cm and radius 12 cm. Calculate its central angle in degrees and area in terms of π.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "8π = (θ/360) × 24π. (2)",
      "θ = 120°. (1)",
      "Area = (120/360)π(12²) = 48π cm². (2)"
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
      "Geometry and Mensuration",
      "Circle sectors"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-written-8",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Cone",
    "questionText": "A right circular cone has height 12 cm and radius 5 cm. Find its slant height and total surface area in terms of π.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Slant height = √(12² + 5²) = 13 cm. (2)",
      "Curved area = π × 5 × 13 = 65π. (2)",
      "Base area = 25π; total = 90π cm². (2)"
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
      "Geometry and Mensuration",
      "Cone"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-written-9",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Probability",
    "questionText": "A box has 6 red and 4 blue counters. Two are drawn without replacement. Find the probability of drawing one of each colour in either order.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "P(red then blue) = 6/10 × 4/9. (2)",
      "P(blue then red) = 4/10 × 6/9. (2)",
      "Sum = 48/90 = 8/15. (2)"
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
      "Statistics and Probability",
      "Probability"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch2-written-10",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Frequency tables",
    "questionText": "A test has scores 2, 4, 6 and 8 with frequencies 3, 5, 4 and 2. Calculate the mean and median.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Total frequency = 14; weighted sum = 66. (2)",
      "Mean = 66/14 = 33/7. (2)",
      "The 7th and 8th observations both equal 4; median = 4. (2)"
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
      "Statistics and Probability",
      "Frequency tables"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-1",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Agreement",
    "questionText": "The news from the district office ___ encouraging.",
    "options": [
      "is",
      "are",
      "were",
      "have been"
    ],
    "correctIndex": 0,
    "explanation": "News is grammatically singular.",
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
      "Agreement"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-2",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Determiners",
    "questionText": "There are ___ chairs left than we expected.",
    "options": [
      "less",
      "fewer",
      "least",
      "little"
    ],
    "correctIndex": 1,
    "explanation": "Fewer modifies plural countable nouns.",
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
      "Determiners"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-3",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Tense",
    "questionText": "When the bell rang, the students ___ their examination for twenty minutes.",
    "options": [
      "have been writing",
      "will be writing",
      "had been writing",
      "are writing"
    ],
    "correctIndex": 2,
    "explanation": "The past perfect continuous describes an ongoing action before a past event.",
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
    "questionId": "exam-wassce-english-dec9-batch2-mcq-4",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Modal verbs",
    "questionText": "Choose the modal expressing the strongest deduction from the evidence: The lights are off and the door is locked; the caretaker ___ have left already.",
    "options": [
      "ought to",
      "would rather",
      "need",
      "must"
    ],
    "correctIndex": 3,
    "explanation": "Must have expresses a strong deduction about the past.",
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
      "Modal verbs"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-5",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Inversion",
    "questionText": "No sooner had the guests sat down ___ the power went off.",
    "options": [
      "than",
      "when",
      "while",
      "as"
    ],
    "correctIndex": 0,
    "explanation": "The established correlative construction is no sooner...than.",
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
      "Inversion"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-6",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Pronouns",
    "questionText": "The award should go to ___ completes the project first.",
    "options": [
      "whomever",
      "whoever",
      "whom",
      "whose"
    ],
    "correctIndex": 1,
    "explanation": "Whoever is the subject of the subordinate clause completes the project.",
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
      "Pronouns"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-7",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Articles",
    "questionText": "Which sentence uses an indefinite article correctly?",
    "options": [
      "She is a honest officer.",
      "She is an university student.",
      "She is an honest officer.",
      "She is an European visitor."
    ],
    "correctIndex": 2,
    "explanation": "Honest begins with a vowel sound because the h is silent.",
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
      "Articles"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-8",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Conjunctions",
    "questionText": "The workers continued despite the heavy rain. Which alternative retains the meaning?",
    "options": [
      "Because it rained heavily, the workers continued.",
      "The workers continued until it rained.",
      "The rain stopped because the workers continued.",
      "Although it rained heavily, the workers continued."
    ],
    "correctIndex": 3,
    "explanation": "Although introduces a concessive clause.",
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
      "Conjunctions"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-9",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Verb forms",
    "questionText": "Choose the standard completion: The witness denied ___ the document.",
    "options": [
      "signing",
      "to sign",
      "sign",
      "to signing"
    ],
    "correctIndex": 0,
    "explanation": "Deny takes a gerund complement.",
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
      "Verb forms"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-10",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Context",
    "questionText": "The committee decided to defer its decision until more evidence arrived. Defer means ___.",
    "options": [
      "reverse",
      "postpone",
      "announce",
      "confirm"
    ],
    "correctIndex": 1,
    "explanation": "To defer a decision is to delay it.",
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
      "Vocabulary",
      "Context"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-11",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Antonyms",
    "questionText": "In describing a witness's account, what is the opposite of explicit?",
    "options": [
      "precise",
      "direct",
      "implicit",
      "unambiguous"
    ],
    "correctIndex": 2,
    "explanation": "Implicit meaning is suggested rather than stated openly.",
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
      "Vocabulary",
      "Antonyms"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-12",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Collocations",
    "questionText": "Which expression is conventional?",
    "options": [
      "arrive a consensus",
      "gain to consensus",
      "make to consensus",
      "reach a consensus"
    ],
    "correctIndex": 3,
    "explanation": "Reach a consensus means achieve general agreement.",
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
      "Vocabulary",
      "Collocations"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-13",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Idioms",
    "questionText": "The chairperson asked the members to keep an open mind. What did she mean?",
    "options": [
      "Consider different views fairly.",
      "Reveal confidential information.",
      "Refuse to revise their opinions.",
      "Accept every proposal without question."
    ],
    "correctIndex": 0,
    "explanation": "An open mind is receptive to new evidence and views.",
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
      "Vocabulary",
      "Idioms"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-14",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Confusable words",
    "questionText": "The headteacher gave the visitors a guided tour of the school ___.",
    "options": [
      "premise",
      "premises",
      "promises",
      "permissions"
    ],
    "correctIndex": 1,
    "explanation": "Premises refers to a building and associated land.",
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
      "Vocabulary",
      "Confusable words"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-15",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Inference",
    "questionText": "“The apprentice measured the board twice before making a single cut.” What trait is most strongly suggested?",
    "options": [
      "Impatience",
      "Indifference",
      "Carefulness",
      "Forgetfulness"
    ],
    "correctIndex": 2,
    "explanation": "Repeated checking before cutting indicates care.",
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
      "Comprehension",
      "Inference"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-16",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Contrast",
    "questionText": "“Unlike his brother, who preferred to work alone, Musa invited others to join his project.” What difference is established?",
    "options": [
      "Musa disliked his brother's work.",
      "Both brothers avoided teamwork.",
      "His brother organised the project.",
      "Musa preferred collaboration in this project."
    ],
    "correctIndex": 3,
    "explanation": "The stated contrast concerns working alone versus inviting collaborators.",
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
      "Comprehension",
      "Contrast"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-17",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Coherence",
    "questionText": "Which sentence best concludes a paragraph describing three benefits of school gardening?",
    "options": [
      "These benefits show why a garden can enrich school life.",
      "A garden is located behind a building in some schools.",
      "Next, let us define the word gardening for the first time.",
      "Some people prefer watching television at home."
    ],
    "correctIndex": 0,
    "explanation": "The sentence synthesises the paragraph's stated benefits.",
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
      "Writing",
      "Coherence"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-18",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Punctuation",
    "questionText": "Which sentence correctly uses a colon to introduce a list?",
    "options": [
      "Bring: three items are required for the lesson.",
      "Bring three items: a ruler, a pencil and an eraser.",
      "The three items are: a ruler, a pencil and an eraser.",
      "Bring three: items to the examination hall."
    ],
    "correctIndex": 1,
    "explanation": "A colon follows the complete introductory clause in the first option.",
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
      "Writing",
      "Punctuation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-19",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Figurative language",
    "questionText": "“His promises were castles built on sand.” Which device is most prominent?",
    "options": [
      "Simile",
      "Onomatopoeia",
      "Metaphor",
      "Apostrophe"
    ],
    "correctIndex": 2,
    "explanation": "Promises are directly equated with unstable castles without like or as.",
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
      "Literature",
      "Figurative language"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-mcq-20",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Plot",
    "questionText": "A story opens with the hero's arrest, then returns to events that led to it. What is the return to earlier events called?",
    "options": [
      "Climax",
      "Foreshadowing",
      "Resolution",
      "Flashback"
    ],
    "correctIndex": 3,
    "explanation": "A flashback interrupts chronological order to present earlier events.",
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
      "Literature",
      "Plot"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-written-1",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Concord",
    "questionText": "Correct the errors: Each of the players have a jersey, and the equipment are in the store.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 2,
    "markingGuide": [
      "Each of the players has a jersey. (1)",
      "The equipment is in the store. (1)"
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
      "Concord"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-written-2",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Sentence transformation",
    "questionText": "Begin with “Not until”: The audience understood the joke only after the speaker explained it.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 3,
    "markingGuide": [
      "Not until the speaker explained it did the audience understand the joke. (3)"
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
      "Sentence transformation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-written-3",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Conditionals",
    "questionText": "Rewrite using a third conditional: The driver ignored the warning and therefore damaged the engine.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 3,
    "markingGuide": [
      "If the driver had not ignored the warning, the driver would not have damaged the engine. (3; equivalent wording accepted)"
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
      "Conditionals"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-written-4",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Meaning in context",
    "questionText": "Explain the difference in meaning between economical and economic, and use each in a sentence.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Economical means avoiding waste or expense, with a valid example. (2)",
      "Economic relates to the economy, with a valid example. (2)"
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
      "Vocabulary",
      "Meaning in context"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-written-5",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Report",
    "questionText": "Write a brief report to your school administration describing two problems observed during a classroom inspection and recommending remedies.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 12,
    "markingGuide": [
      "Appropriate report heading and purpose. (2)",
      "Two clearly described relevant problems. (4)",
      "Two feasible corresponding remedies. (4)",
      "Coherent formal expression. (2)"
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
      "Writing",
      "Report"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-written-6",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Debate",
    "questionText": "Prepare an opening statement supporting or opposing the motion that every secondary school should have a student-run environmental club.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Address audience and state position. (2)",
      "Develop two relevant arguments with examples or reasons. (4)",
      "Use persuasive, respectful language and coherent organisation. (2)"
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
      "Writing",
      "Debate"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-written-7",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Informal letter",
    "questionText": "Write a short letter to a cousin describing a skill you recently learned and explaining how it may benefit your future.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 10,
    "markingGuide": [
      "Suitable informal opening and closing. (2)",
      "Clearly describe a skill and how it was learned. (3)",
      "Explain a plausible future benefit. (3)",
      "Coherent and appropriate language. (2)"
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
      "Writing",
      "Informal letter"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-written-8",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Inference",
    "questionText": "Read: “The library opened earlier during revision week, and the attendant noticed that the first seats were occupied before the usual opening time.” Explain what the observation suggests and cite evidence.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Students were willing to use the library earlier or early access met a demand. (2)",
      "Seats were occupied before the previous normal opening time. (2)"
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
      "Comprehension",
      "Inference"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-written-9",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Summary",
    "curriculumSubStrand": "Synthesis",
    "questionText": "In one sentence summarise: “The community replaced broken streetlights. Volunteers also cleared bushes along the footpaths, making the route easier to see after dark.”",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Mention replacement of streetlights and clearing of bushes. (2)",
      "Express improved visibility or safety without adding unsupported facts. (1)",
      "One concise grammatical sentence. (1)"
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
      "Summary",
      "Synthesis"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch2-written-10",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Characterisation",
    "questionText": "Read: “Despite losing the contest, Adjoa congratulated the winner and returned to practise.” Identify two character traits and support each from the extract.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Sportsmanship or generosity, supported by congratulating the winner. (2)",
      "Determination or resilience, supported by returning to practise. (2)"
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
      "Literature",
      "Characterisation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-1",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Cell division",
    "questionText": "Which process produces gametes with half the chromosome number of the parent cell?",
    "options": [
      "Meiosis",
      "Mitosis",
      "Binary fission",
      "Budding"
    ],
    "correctIndex": 0,
    "explanation": "Meiosis reduces chromosome number through two divisions after one DNA replication.",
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
      "Cell division"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-2",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Plant transport",
    "questionText": "Which tissue transports sugars from photosynthetic leaves to other parts of a plant?",
    "options": [
      "Xylem",
      "Phloem",
      "Epidermis",
      "Cortex"
    ],
    "correctIndex": 1,
    "explanation": "Phloem translocates sugars and other organic solutes.",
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
      "Plant transport"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-3",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Transpiration",
    "questionText": "Which environmental change generally decreases transpiration when other conditions remain constant?",
    "options": [
      "Increasing wind speed",
      "Increasing light intensity from darkness",
      "Increasing relative humidity",
      "Increasing temperature within normal conditions"
    ],
    "correctIndex": 2,
    "explanation": "Higher humidity reduces the water vapour gradient between leaf and air.",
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
      "Transpiration"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-4",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Nutrition",
    "questionText": "A persistent deficiency of vitamin C can cause which disorder?",
    "options": [
      "Rickets",
      "Night blindness",
      "Beriberi",
      "Scurvy"
    ],
    "correctIndex": 3,
    "explanation": "Vitamin C deficiency impairs collagen formation and causes scurvy.",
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
      "Nutrition"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-5",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Immunity",
    "questionText": "Which cells can differentiate into antibody-secreting plasma cells?",
    "options": [
      "B lymphocytes",
      "Red blood cells",
      "Platelets",
      "Motor neurones"
    ],
    "correctIndex": 0,
    "explanation": "Activated B lymphocytes can differentiate into plasma cells.",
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
      "Immunity"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-6",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Isotopes",
    "questionText": "Chlorine-35 and chlorine-37 atoms differ in their number of ___.",
    "options": [
      "protons",
      "neutrons",
      "electrons in neutral atoms",
      "valence electrons"
    ],
    "correctIndex": 1,
    "explanation": "Isotopes of an element have the same proton number but different neutron numbers.",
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
      "Chemistry",
      "Isotopes"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-7",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Gas tests",
    "questionText": "Which gas relights a glowing splint?",
    "options": [
      "Hydrogen",
      "Carbon dioxide",
      "Oxygen",
      "Nitrogen"
    ],
    "correctIndex": 2,
    "explanation": "Oxygen supports combustion sufficiently to relight a glowing splint.",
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
      "Chemistry",
      "Gas tests"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-8",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Electrolysis",
    "questionText": "During electrolysis of molten sodium chloride, which substance forms at the cathode?",
    "options": [
      "Chlorine",
      "Sodium hydroxide",
      "Oxygen",
      "Sodium"
    ],
    "correctIndex": 3,
    "explanation": "Sodium ions gain electrons at the negative cathode.",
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
      "Chemistry",
      "Electrolysis"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-9",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Acid reactions",
    "questionText": "When calcium carbonate reacts with dilute hydrochloric acid, which gas is released?",
    "options": [
      "Carbon dioxide",
      "Hydrogen",
      "Oxygen",
      "Chlorine"
    ],
    "correctIndex": 0,
    "explanation": "Acid-carbonate reactions yield salt, water and carbon dioxide.",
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
      "Chemistry",
      "Acid reactions"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-10",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Bonding",
    "questionText": "Why does graphite conduct electricity along its layers?",
    "options": [
      "Its carbon atoms are all positively charged ions.",
      "It contains delocalised electrons that can move along the layers.",
      "It contains free protons between its layers.",
      "Its covalent bonds break whenever a voltage is applied."
    ],
    "correctIndex": 1,
    "explanation": "Each carbon contributes an electron to the delocalised system.",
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
      "Chemistry",
      "Bonding"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-11",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Acceleration",
    "questionText": "An object moves at constant speed in a circle. Why is it accelerating?",
    "options": [
      "Its mass changes continuously.",
      "Its speed increases at every point.",
      "Its velocity changes direction continuously.",
      "Its kinetic energy must increase continuously."
    ],
    "correctIndex": 2,
    "explanation": "Velocity includes direction; changing direction implies acceleration.",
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
      "Physics",
      "Acceleration"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-12",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Machines",
    "questionText": "A machine receives 600 J and delivers 450 J of useful work. What is its efficiency?",
    "options": [
      "25%",
      "80%",
      "133⅓%",
      "75%"
    ],
    "correctIndex": 3,
    "explanation": "Efficiency = useful output/input × 100 = 450/600 × 100.",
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
      "Physics",
      "Machines"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-13",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Electricity",
    "questionText": "What is the purpose of connecting a fuse in series with an appliance?",
    "options": [
      "To interrupt excessive current",
      "To increase supply voltage",
      "To store electrical energy",
      "To maintain a constant current in all conditions"
    ],
    "correctIndex": 0,
    "explanation": "A fuse melts when current exceeds its rating and interrupts the circuit.",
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
      "Physics",
      "Electricity"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-14",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Magnetism",
    "questionText": "Where is the magnetic field generally strongest around a bar magnet?",
    "options": [
      "Exactly halfway between its poles outside the magnet",
      "Near its poles",
      "At every point equally",
      "Only at distant points"
    ],
    "correctIndex": 1,
    "explanation": "Field lines are densest near the poles.",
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
      "Physics",
      "Magnetism"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-15",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Sound",
    "questionText": "Which factor determines the pitch of a sound most directly?",
    "options": [
      "Amplitude",
      "Wave intensity",
      "Frequency",
      "Duration"
    ],
    "correctIndex": 2,
    "explanation": "Higher frequency generally corresponds to higher pitch.",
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
      "Physics",
      "Sound"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-16",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Soil properties",
    "questionText": "Which soil component consists of decomposed organic matter that helps retain nutrients?",
    "options": [
      "Gravel",
      "Quartz sand",
      "Bedrock",
      "Humus"
    ],
    "correctIndex": 3,
    "explanation": "Humus contributes organic matter and nutrient retention.",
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
      "Agricultural Science",
      "Soil properties"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-17",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Irrigation",
    "questionText": "Which irrigation method delivers water directly near plant roots through emitters?",
    "options": [
      "Drip irrigation",
      "Flood irrigation",
      "Overhead sprinkler irrigation",
      "Basin irrigation"
    ],
    "correctIndex": 0,
    "explanation": "Drip systems deliver controlled water near roots.",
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
      "Agricultural Science",
      "Irrigation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-18",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Weeds",
    "questionText": "Why is early weed control important for newly established crops?",
    "options": [
      "It guarantees pollination in every crop.",
      "It reduces competition for light, water and nutrients.",
      "It removes the need for soil fertility management.",
      "It prevents all animal diseases."
    ],
    "correctIndex": 1,
    "explanation": "Young crops are vulnerable to resource competition.",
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
      "Agricultural Science",
      "Weeds"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-19",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Animal production",
    "questionText": "Which term describes the removal of an animal's testes to prevent reproduction?",
    "options": [
      "Dehorning",
      "Weaning",
      "Castration",
      "Culling"
    ],
    "correctIndex": 2,
    "explanation": "Castration involves removal or loss of testicular function.",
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
      "Agricultural Science",
      "Animal production"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-mcq-20",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Storage",
    "questionText": "Why should harvested grain be protected from moisture during storage?",
    "options": [
      "Moisture prevents all insect activity.",
      "Water increases the dry matter content of grain.",
      "Moist storage guarantees preservation of seed viability.",
      "Excess moisture encourages mould and deterioration."
    ],
    "correctIndex": 3,
    "explanation": "Higher moisture supports fungal growth and spoilage.",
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
      "Agricultural Science",
      "Storage"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-written-1",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Plant transport",
    "questionText": "Compare xylem and phloem with respect to substances transported, direction of transport and structure.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Xylem transports water and dissolved minerals; phloem transports sugars and other organic solutes. (2)",
      "Xylem transport is mainly from roots upward; phloem moves from sources to sinks in either direction across the plant. (2)",
      "Mature xylem vessels are dead and lignified; phloem sieve tubes are living and associated with companion cells. (2)"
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
      "Plant transport"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-written-2",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Genetics",
    "questionText": "In a species, tallness T is completely dominant to shortness t. Cross two heterozygous tall plants and give genotype and phenotype ratios.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Parental genotypes Tt × Tt and gametes T, t for each. (2)",
      "Offspring TT, Tt, Tt, tt; genotype ratio 1:2:1. (2)",
      "Phenotype ratio 3 tall:1 short. (2)"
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
      "Genetics"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-written-3",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Chemical equations",
    "questionText": "Balance the equation for complete combustion of propane, C₃H₈, and name the products.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. (3)",
      "Products: carbon dioxide and water. (2)"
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
      "Chemistry",
      "Chemical equations"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-written-4",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Water treatment",
    "questionText": "Explain how sedimentation, filtration and disinfection contribute to making water safer to drink.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Sedimentation allows heavier suspended particles to settle. (2)",
      "Filtration removes remaining suspended particles using a suitable medium. (2)",
      "Disinfection reduces disease-causing microorganisms through an appropriate controlled method. (2)"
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
      "Chemistry",
      "Water treatment"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-written-5",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Levers",
    "questionText": "A 250 N load is placed 0.4 m from a fulcrum. An effort acts at a perpendicular distance of 1 m on the opposite side. Calculate the balancing effort and ideal mechanical advantage.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Load moment = 250 × 0.4 = 100 N m. (2)",
      "Effort = 100/1 = 100 N. (2)",
      "Mechanical advantage = 250/100 = 2.5. (1)"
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
      "Physics",
      "Levers"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-written-6",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Heat capacity",
    "questionText": "Calculate the energy required to heat 0.5 kg of water from 25°C to 65°C, assuming no heat loss. Specific heat capacity of water = 4200 J/(kg °C).",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Temperature change = 40°C. (1)",
      "Q = mcΔT. (1)",
      "Q = 0.5 × 4200 × 40 = 84,000 J. (2)"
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
      "Physics",
      "Heat capacity"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-written-7",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Electrical circuits",
    "questionText": "Two resistors of 4 Ω and 12 Ω are connected in parallel across a 12 V supply. Calculate equivalent resistance and total current.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "1/R = 1/4 + 1/12 = 1/3. (2)",
      "R = 3 Ω. (1)",
      "Total current = 12/3 = 4 A. (2)"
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
      "Physics",
      "Electrical circuits"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-written-8",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Soil management",
    "questionText": "Explain three reasons for testing soil before applying fertiliser.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Identifies nutrient deficiencies to select suitable fertiliser. (2)",
      "Measures acidity or alkalinity to guide appropriate amendments. (2)",
      "Reduces unnecessary expenditure and risk of nutrient pollution through targeted application. (2)"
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
      "Agricultural Science",
      "Soil management"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-written-9",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Animal husbandry",
    "questionText": "Explain three features of a suitable housing system for poultry in a warm climate.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Ventilation removes heat and moisture. (2)",
      "Adequate space reduces crowding and stress. (2)",
      "Dry, clean litter and secure construction reduce disease and predator risk. (2)"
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
      "Agricultural Science",
      "Animal husbandry"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch2-written-10",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Crop production",
    "questionText": "Distinguish between direct sowing and transplanting, and give a suitable example of each.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Direct sowing places seeds at their final growing location, e.g. maize. (3)",
      "Transplanting moves seedlings from a nursery to the final growing location, e.g. tomato or lettuce. (3)"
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
      "Agricultural Science",
      "Crop production"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-1",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Social institutions",
    "questionText": "Which institution principally provides a child's earliest socialisation in most households?",
    "options": [
      "Family",
      "Commercial bank",
      "Political party",
      "Trade union"
    ],
    "correctIndex": 0,
    "explanation": "The family commonly introduces children to language, values and behaviour.",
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
      "The Environment",
      "Social institutions"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-2",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Cultural change",
    "questionText": "A community modifies a traditional festival to accommodate modern public safety arrangements while preserving its central meaning. What does this illustrate?",
    "options": [
      "Cultural extinction",
      "Cultural adaptation",
      "Political exclusion",
      "Economic inflation"
    ],
    "correctIndex": 1,
    "explanation": "Adaptation involves modifying practices in response to changing conditions.",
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
      "The Environment",
      "Cultural change"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-3",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Resource conservation",
    "questionText": "Which action best illustrates reuse rather than recycling?",
    "options": [
      "Melting glass to produce new bottles",
      "Processing waste paper into pulp",
      "Refilling an existing glass bottle",
      "Converting aluminium cans into new metal products"
    ],
    "correctIndex": 2,
    "explanation": "Reuse employs an item again without reprocessing its material.",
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
      "The Environment",
      "Resource conservation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-4",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Land use",
    "questionText": "Why should development plans reserve suitable space for drainage channels?",
    "options": [
      "To increase the concentration of buildings in waterways",
      "To replace all sources of drinking water",
      "To guarantee that flooding cannot occur anywhere",
      "To reduce obstruction of stormwater flow and flood risk"
    ],
    "correctIndex": 3,
    "explanation": "Functional drainage routes allow stormwater to flow away more effectively.",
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
      "The Environment",
      "Land use"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-5",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Education",
    "questionText": "Which learning outcome most directly demonstrates critical thinking?",
    "options": [
      "Evaluating competing explanations using evidence",
      "Repeating every claim without checking",
      "Memorising a passage without understanding",
      "Accepting an argument solely because it is popular"
    ],
    "correctIndex": 0,
    "explanation": "Critical thinking involves evaluating evidence and reasoning.",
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
      "The Environment",
      "Education"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-6",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Health promotion",
    "questionText": "Which measure most directly reduces transmission of faecal pathogens in school?",
    "options": [
      "Increasing classroom seating capacity",
      "Handwashing with soap after toilet use",
      "Using louder school bells",
      "Painting the outside of classrooms"
    ],
    "correctIndex": 1,
    "explanation": "Handwashing interrupts transfer of pathogens from contaminated hands.",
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
      "The Environment",
      "Health promotion"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-7",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Democracy",
    "questionText": "Why is political opposition valuable in a multiparty democracy?",
    "options": [
      "It guarantees immediate replacement of every government.",
      "It removes the need for independent institutions.",
      "It can scrutinise government decisions and propose alternatives.",
      "It gives one party exclusive authority over elections."
    ],
    "correctIndex": 2,
    "explanation": "Opposition contributes scrutiny and alternative policy ideas.",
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
      "Governance, Politics and Stability",
      "Democracy"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-8",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Human rights",
    "questionText": "Which response best protects due process when a person is accused of misconduct?",
    "options": [
      "Assume guilt because an accusation was made.",
      "Punish relatives instead of examining the allegation.",
      "Refuse to consider relevant evidence from the accused.",
      "Allow the person to respond and assess evidence through a fair procedure."
    ],
    "correctIndex": 3,
    "explanation": "Due process requires fair procedures and an opportunity to respond.",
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
      "Governance, Politics and Stability",
      "Human rights"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-9",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Civil society",
    "questionText": "Which activity is a typical contribution of a civil society organisation?",
    "options": [
      "Monitoring public services and advocating for community concerns",
      "Issuing binding court judgments without legal authority",
      "Directly replacing all elected representatives",
      "Printing national currency independently"
    ],
    "correctIndex": 0,
    "explanation": "Civil society can advocate and monitor institutions without replacing state functions.",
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
      "Governance, Politics and Stability",
      "Civil society"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-10",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Conflict analysis",
    "questionText": "Two communities disagree over the location of a boundary. What is the most useful initial step toward constructive settlement?",
    "options": [
      "Assign blame before hearing either community.",
      "Establish the competing claims and examine relevant evidence.",
      "Demand that both abandon all their interests.",
      "Prevent all representatives from communicating."
    ],
    "correctIndex": 1,
    "explanation": "Understanding the claims and evidence supports informed resolution.",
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
      "Governance, Politics and Stability",
      "Conflict analysis"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-11",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Public participation",
    "questionText": "A district consults residents before choosing between a clinic and a water project. What is the principal value of consultation?",
    "options": [
      "It guarantees that every resident gets a preferred outcome.",
      "It transfers all statutory authority to meeting attendees.",
      "It helps identify priorities and concerns before a decision.",
      "It removes the need to consider costs."
    ],
    "correctIndex": 2,
    "explanation": "Consultation informs decisions with affected people's perspectives.",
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
      "Governance, Politics and Stability",
      "Public participation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-12",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Leadership",
    "questionText": "A school prefect explains a decision, invites questions and accepts responsibility for its outcome. Which leadership quality is most evident?",
    "options": [
      "Intimidation",
      "Indifference",
      "Authoritarian secrecy",
      "Accountability"
    ],
    "correctIndex": 3,
    "explanation": "Accountability involves explaining decisions and accepting responsibility.",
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
      "Governance, Politics and Stability",
      "Leadership"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-13",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Peaceful coexistence",
    "questionText": "Which action best illustrates tolerance in a religiously diverse community?",
    "options": [
      "Respecting others' right to observe their beliefs peacefully",
      "Requiring everyone to adopt identical beliefs",
      "Excluding people from public services because of religion",
      "Prohibiting all discussion of cultural practices"
    ],
    "correctIndex": 0,
    "explanation": "Tolerance permits respectful differences without discrimination.",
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
      "Governance, Politics and Stability",
      "Peaceful coexistence"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-14",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Opportunity cost",
    "questionText": "A community can fund either a borehole or a market shelter this year. It selects the borehole. What is the opportunity cost, assuming the shelter was its next-best option?",
    "options": [
      "The entire annual budget irrespective of alternatives",
      "The forgone benefit of the market shelter",
      "The price charged for borehole water",
      "The physical cost of maintaining both projects"
    ],
    "correctIndex": 1,
    "explanation": "Opportunity cost is the value of the next-best alternative forgone.",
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
      "Social and Economic Development",
      "Opportunity cost"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-15",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Division of labour",
    "questionText": "Why can division of labour increase output in a workshop?",
    "options": [
      "It eliminates all coordination requirements.",
      "It requires every worker to perform every task simultaneously.",
      "Workers can specialise and improve efficiency at particular tasks.",
      "It guarantees that no worker needs training."
    ],
    "correctIndex": 2,
    "explanation": "Specialisation can improve skill and reduce switching between tasks.",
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
      "Social and Economic Development",
      "Division of labour"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-16",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Consumer protection",
    "questionText": "A trader discovers a defect in goods offered for sale. Which action supports responsible consumer protection?",
    "options": [
      "Conceal the defect to protect profit.",
      "Relabel defective goods as new without inspection.",
      "Refuse all customer enquiries about quality.",
      "Disclose the defect and provide an appropriate remedy under applicable rules."
    ],
    "correctIndex": 3,
    "explanation": "Honest disclosure and appropriate remedies support informed purchasing.",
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
      "Social and Economic Development",
      "Consumer protection"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-17",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Economic sectors",
    "questionText": "Which activity belongs primarily to the secondary sector?",
    "options": [
      "Processing cassava into flour",
      "Growing cassava on a farm",
      "Selling flour in a retail shop",
      "Transporting flour to customers"
    ],
    "correctIndex": 0,
    "explanation": "The secondary sector transforms raw materials into manufactured products.",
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
      "Social and Economic Development",
      "Economic sectors"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-18",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Cooperatives",
    "questionText": "Why might small-scale farmers establish a purchasing cooperative?",
    "options": [
      "To prevent members from accessing market information",
      "To combine demand and negotiate better terms for inputs",
      "To eliminate every risk of crop failure",
      "To ensure all farmers produce identical crops"
    ],
    "correctIndex": 1,
    "explanation": "Collective purchasing can reduce transaction costs and improve bargaining power.",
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
      "Social and Economic Development",
      "Cooperatives"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-19",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Public goods",
    "questionText": "Why is street lighting often provided collectively?",
    "options": [
      "It benefits only the owner of the nearest building.",
      "It requires payment before every pedestrian passes.",
      "Many people can benefit from it without individually purchasing each use.",
      "Its usefulness ends whenever more than one person uses it."
    ],
    "correctIndex": 2,
    "explanation": "Street lighting is a common example of a collectively provided benefit.",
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
      "Social and Economic Development",
      "Public goods"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-mcq-20",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Digital inclusion",
    "questionText": "Which intervention most directly helps rural learners participate in online education where connectivity is unreliable?",
    "options": [
      "Require high-bandwidth video for every task.",
      "Replace all downloadable materials with live sessions.",
      "Restrict learning access to devices with the newest specifications.",
      "Provide affordable connectivity and suitable offline learning alternatives."
    ],
    "correctIndex": 3,
    "explanation": "Connectivity support and offline options address practical access barriers.",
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
      "Social and Economic Development",
      "Digital inclusion"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-written-1",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Social institutions",
    "questionText": "Explain two ways the family and two ways the school contribute to socialisation.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Family teaches language and everyday cultural practices. (2)",
      "Family models behaviour and introduces responsibilities. (2)",
      "School teaches shared rules and civic or social norms. (2)",
      "School develops cooperation and interaction with diverse peers. (2)"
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
      "The Environment",
      "Social institutions"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-written-2",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Environmental management",
    "questionText": "A community's drains become blocked by plastic waste. Explain three consequences and propose three corresponding preventive measures.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 9,
    "markingGuide": [
      "Consequences: flooding, contaminated standing water or damage to roads/property; any three developed points, 1 each. (3)",
      "Prevention: reliable waste collection, suitable drain maintenance and education/enforcement against dumping; any three developed corresponding measures, 2 each. (6)"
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
      "The Environment",
      "Environmental management"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-written-3",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Migration",
    "questionText": "Explain three factors that may encourage rural-to-urban migration and two possible effects on rural communities.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 10,
    "markingGuide": [
      "Factors: perceived employment, educational opportunities and access to services; 2 marks per explained factor. (6)",
      "Effects: potential labour loss and potential remittances or changed household responsibilities; 2 each. (4)"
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
      "The Environment",
      "Migration"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-written-4",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Democracy",
    "questionText": "Explain three ways a responsible political opposition can contribute to democratic governance.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Scrutinises government proposals and expenditure. (2)",
      "Offers alternative policy ideas for public consideration. (2)",
      "Represents differing public views and supports lawful accountability. (2)"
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
      "Governance, Politics and Stability",
      "Democracy"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-written-5",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Human rights",
    "questionText": "Explain why rights and responsibilities are related, using three examples from school or community life.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Freedom of expression accompanies respect for others' rights and avoidance of threats. (2)",
      "Access to shared school facilities accompanies care for those facilities. (2)",
      "Participation in community activities accompanies respect for lawful rules and other participants. (2)"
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
      "Governance, Politics and Stability",
      "Human rights"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-written-6",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Leadership",
    "questionText": "Explain three qualities that can make a community leader effective and trustworthy.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Integrity: acts honestly and avoids misuse of authority. (2)",
      "Accountability: explains decisions and accepts scrutiny. (2)",
      "Inclusiveness: listens to affected people and considers different needs. (2)"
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
      "Governance, Politics and Stability",
      "Leadership"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-written-7",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Economic sectors",
    "questionText": "Distinguish primary, secondary and tertiary economic activities, giving a Ghanaian example of each.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 9,
    "markingGuide": [
      "Primary: extraction or production of raw materials, e.g. cocoa farming. (3)",
      "Secondary: processing raw materials, e.g. cocoa processing. (3)",
      "Tertiary: providing services, e.g. retail or transport. (3)"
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
      "Social and Economic Development",
      "Economic sectors"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-written-8",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Cooperatives",
    "questionText": "Explain three benefits and one challenge of operating a farmers' cooperative.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Collective purchasing may improve input prices. (2)",
      "Joint marketing may improve bargaining power or market access. (2)",
      "Members can share information, training or facilities. (2)",
      "Challenge: coordination, governance, unequal participation or financing; explain one. (2)"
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
      "Social and Economic Development",
      "Cooperatives"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-written-9",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Consumer awareness",
    "questionText": "Explain four precautions a consumer should take before purchasing an expensive electronic device.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Compare prices and specifications against actual needs. (2)",
      "Check seller reliability and authenticity. (2)",
      "Read warranty and return conditions. (2)",
      "Verify total cost and keep purchase records. (2)"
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
      "Social and Economic Development",
      "Consumer awareness"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch2-written-10",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Public finance",
    "questionText": "Explain three ways transparent use of public revenue can support national development.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response against the marking points; equivalent valid answers and methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Allows scrutiny of expenditure against public priorities. (2)",
      "Can deter misuse and improve allocation of scarce funds. (2)",
      "Can strengthen public confidence and willingness to comply with lawful revenue obligations. (2)"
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
      "Social and Economic Development",
      "Public finance"
    ]
  }
] satisfies TechBankQuestion[]));

// Batch 3 mathematics.
wassceOriginalItems.push(...([
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-1",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Sets",
    "questionText": "In a class, 24 learners take Art, 19 take Music and 8 take both. If 5 take neither, how many learners are in the class?",
    "options": [
      "40",
      "48",
      "35",
      "51"
    ],
    "correctIndex": 0,
    "explanation": "24+19−8+5=40.",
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
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-2",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Fractions",
    "questionText": "What fraction of 2½ is 3/8?",
    "options": [
      "15/16",
      "3/20",
      "3/5",
      "5/3"
    ],
    "correctIndex": 1,
    "explanation": "Divide 3/8 by 5/2 to obtain 3/20.",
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
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-3",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Percentages",
    "questionText": "A salary after a 12% increase is GH₵1680. What was the salary before the increase?",
    "options": [
      "GH₵1478.40",
      "GH₵1881.60",
      "GH₵1500",
      "GH₵1560"
    ],
    "correctIndex": 2,
    "explanation": "1680/1.12=1500.",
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
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-4",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Rates",
    "questionText": "A car uses 8 litres of fuel per 100 km. How far can it travel on 30 litres at this rate?",
    "options": [
      "240 km",
      "300 km",
      "400 km",
      "375 km"
    ],
    "correctIndex": 3,
    "explanation": "30×100/8=375.",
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
      "Rates"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-5",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Standard form",
    "questionText": "Evaluate (6×10⁷)/(1.5×10⁻²), giving the result in standard form.",
    "options": [
      "4×10⁹",
      "4×10⁵",
      "9×10⁹",
      "4×10⁻⁹"
    ],
    "correctIndex": 0,
    "explanation": "6/1.5=4 and 7−(−2)=9.",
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
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-6",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Indices",
    "questionText": "Solve 2^(x+1)=32^(x−1).",
    "options": [
      "2/3",
      "3/2",
      "1",
      "4/3"
    ],
    "correctIndex": 1,
    "explanation": "32=2⁵, so x+1=5x−5 and x=6/4.",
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
      "Indices"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-7",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Logarithms",
    "questionText": "Solve log₂(x−1)=3.",
    "options": [
      "7",
      "8",
      "9",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "x−1=2³=8.",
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
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-8",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Surds",
    "questionText": "Simplify (√7+√3)(√7−√3).",
    "options": [
      "10",
      "√4",
      "2√21",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "Difference of squares gives 7−3=4.",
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
      "Surds"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-9",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Number bases",
    "questionText": "What is the value of the digit 3 in 1324₅, expressed in base ten?",
    "options": [
      "75",
      "15",
      "375",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "The digit is in the 5² place, so its value is 3×25.",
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
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-10",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Financial arithmetic",
    "questionText": "A loan of GH₵8000 attracts GH₵1440 simple interest in three years. Find the annual interest rate.",
    "options": [
      "18%",
      "6%",
      "4.5%",
      "9%"
    ],
    "correctIndex": 1,
    "explanation": "Rate=1440/(8000×3)×100=6%.",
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
      "Financial arithmetic"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-11",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Expansion",
    "questionText": "Expand (2a−3b)².",
    "options": [
      "4a²−9b²",
      "4a²−6ab+9b²",
      "4a²−12ab+9b²",
      "4a²+12ab+9b²"
    ],
    "correctIndex": 2,
    "explanation": "Use (u−v)²=u²−2uv+v².",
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
      "Expansion"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-12",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Factorisation",
    "questionText": "Factorise 4p²−25q².",
    "options": [
      "(4p−5q)(p+5q)",
      "(2p−5q)²",
      "(4p−25q)(p+q)",
      "(2p−5q)(2p+5q)"
    ],
    "correctIndex": 3,
    "explanation": "Difference of two squares.",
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
      "Factorisation"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-13",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Linear equations",
    "questionText": "Solve 0.4x−1.2=0.1x+0.6.",
    "options": [
      "6",
      "3",
      "4.5",
      "−6"
    ],
    "correctIndex": 0,
    "explanation": "0.3x=1.8.",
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
      "Linear equations"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-14",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Simultaneous equations",
    "questionText": "If x+y=11 and x²−y²=33, find x.",
    "options": [
      "4",
      "7",
      "8",
      "6"
    ],
    "correctIndex": 1,
    "explanation": "Since (x−y)(x+y)=33, x−y=3. Add equations to get 2x=14.",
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
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-15",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Quadratic equations",
    "questionText": "For which value of k does x²−6x+k=0 have equal real roots?",
    "options": [
      "36",
      "3",
      "9",
      "−9"
    ],
    "correctIndex": 2,
    "explanation": "Discriminant 36−4k=0.",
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
      "Quadratic equations"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-16",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Algebraic fractions",
    "questionText": "Simplify 1/(x−1)−1/(x+1), for x≠±1.",
    "options": [
      "−2/(x²−1)",
      "2x/(x²−1)",
      "1/(x²−1)",
      "2/(x²−1)"
    ],
    "correctIndex": 3,
    "explanation": "The numerator is (x+1)−(x−1)=2.",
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
      "Algebraic fractions"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-17",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Inequalities",
    "questionText": "How many integers satisfy −3<x≤2?",
    "options": [
      "5",
      "4",
      "6",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "They are −2,−1,0,1,2.",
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
      "Inequalities"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-18",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Variation",
    "questionText": "y varies directly as √x. If y=12 when x=9, find y when x=25.",
    "options": [
      "100/3",
      "20",
      "36",
      "15"
    ],
    "correctIndex": 1,
    "explanation": "y=k√x; k=4, so y=4×5.",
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
      "Variation"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-19",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Functions",
    "questionText": "Given f(x)=3x+2 and g(x)=x², find g(f(2)).",
    "options": [
      "14",
      "36",
      "64",
      "100"
    ],
    "correctIndex": 2,
    "explanation": "f(2)=8 and g(8)=64.",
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
      "Functions"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-20",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Sequences",
    "questionText": "The sum of the first n terms of a sequence is Sₙ=n²+2n. Find its fourth term.",
    "options": [
      "24",
      "8",
      "7",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "a₄=S₄−S₃=24−15=9.",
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
      "Sequences"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-21",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Graphs",
    "questionText": "At what point do y=2x+3 and y=−x+9 intersect?",
    "options": [
      "(2,7)",
      "(3,9)",
      "(1,5)",
      "(4,11)"
    ],
    "correctIndex": 0,
    "explanation": "Equate expressions: 3x=6, so x=2 and y=7.",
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
      "Algebra",
      "Graphs"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-22",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Angles",
    "questionText": "An isosceles triangle has vertex angle 46°. What is each base angle?",
    "options": [
      "46°",
      "67°",
      "134°",
      "72°"
    ],
    "correctIndex": 1,
    "explanation": "Remaining 134° is divided equally.",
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
      "Angles"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-23",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Circle geometry",
    "questionText": "A tangent touches a circle at T and O is its centre. What is the angle between OT and the tangent?",
    "options": [
      "45°",
      "60°",
      "90°",
      "180°"
    ],
    "correctIndex": 2,
    "explanation": "The tangent is perpendicular to the radius at the contact point.",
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
      "Circle geometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-24",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Polygons",
    "questionText": "Find the sum of the interior angles of a decagon.",
    "options": [
      "1800°",
      "1260°",
      "1620°",
      "1440°"
    ],
    "correctIndex": 3,
    "explanation": "(10−2)×180=1440.",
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
      "Polygons"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-25",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Triangles",
    "questionText": "A triangle has sides 6 cm, 8 cm and 11 cm. How is it classified by its largest angle?",
    "options": [
      "Obtuse-angled",
      "Right-angled",
      "Acute-angled",
      "Equiangular"
    ],
    "correctIndex": 0,
    "explanation": "11²=121 exceeds 6²+8²=100.",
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
      "Triangles"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-26",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Mensuration",
    "questionText": "Find the area of a trapezium whose parallel sides are 9 cm and 15 cm, separated by 7 cm.",
    "options": [
      "168 cm²",
      "84 cm²",
      "42 cm²",
      "105 cm²"
    ],
    "correctIndex": 1,
    "explanation": "Area=½(9+15)×7.",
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
      "Mensuration"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-27",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Prisms",
    "questionText": "A triangular prism has a cross-sectional area of 28 cm² and length 15 cm. Find its volume.",
    "options": [
      "210 cm³",
      "43 cm³",
      "420 cm³",
      "840 cm³"
    ],
    "correctIndex": 2,
    "explanation": "Volume is cross-sectional area times length.",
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
      "Prisms"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-28",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Spheres",
    "questionText": "Find the volume of a sphere of diameter 6 cm.",
    "options": [
      "288π cm³",
      "27π cm³",
      "12π cm³",
      "36π cm³"
    ],
    "correctIndex": 3,
    "explanation": "Radius is 3; volume=4π(27)/3.",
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
      "Spheres"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-29",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Coordinate geometry",
    "questionText": "What is the distance between points (−2,−3) and (2,5)?",
    "options": [
      "4√5",
      "12",
      "8√2",
      "√12"
    ],
    "correctIndex": 0,
    "explanation": "Difference vector (4,8); distance √80=4√5.",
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
      "Coordinate geometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-30",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Transformations",
    "questionText": "Rotate (3,−2) by 90° anticlockwise about the origin.",
    "options": [
      "(−2,−3)",
      "(2,3)",
      "(−3,2)",
      "(3,2)"
    ],
    "correctIndex": 1,
    "explanation": "Rule (x,y)→(−y,x).",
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
      "Transformations"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-31",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Bearings",
    "questionText": "A point lies due south-west of a reference point. What is its three-figure bearing?",
    "options": [
      "135°",
      "315°",
      "225°",
      "045°"
    ],
    "correctIndex": 2,
    "explanation": "South-west is halfway between 180° and 270°.",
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
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-32",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Trigonometry",
    "questionText": "If sin θ=0.6 for acute θ, calculate cos θ.",
    "options": [
      "0.4",
      "0.36",
      "1.2",
      "0.8"
    ],
    "correctIndex": 3,
    "explanation": "cos²θ=1−0.36=0.64; positive root is 0.8.",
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
      "Trigonometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-33",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Mode",
    "questionText": "The values 1,2,3,4 occur 3,7,7,2 times respectively. What are the modes?",
    "options": [
      "2 and 3",
      "2 only",
      "3 only",
      "7"
    ],
    "correctIndex": 0,
    "explanation": "The greatest frequency occurs at both 2 and 3.",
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
      "Mode"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-34",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Mean",
    "questionText": "A group of 12 has mean mark 15, and another group of 8 has mean mark 20. Find the combined mean.",
    "options": [
      "17.5",
      "17",
      "18",
      "16"
    ],
    "correctIndex": 1,
    "explanation": "Combined total=180+160=340; divide by 20.",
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
      "Mean"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-35",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Data presentation",
    "questionText": "Which graph is suitable for representing frequencies of continuous data grouped into unequal intervals?",
    "options": [
      "Pie chart using class midpoint as angle",
      "Line graph of individual unordered values",
      "Histogram using frequency density",
      "Bar chart with equal heights for all classes"
    ],
    "correctIndex": 2,
    "explanation": "Frequency density makes each bar's area proportional to frequency.",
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
      "Data presentation"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-36",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Probability",
    "questionText": "A card is chosen at random from a standard 52-card deck. What is the probability of a king or a heart?",
    "options": [
      "17/52",
      "1/13",
      "1/4",
      "4/13"
    ],
    "correctIndex": 3,
    "explanation": "4 kings+13 hearts−1 overlap=16 cards; 16/52=4/13.",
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
      "Probability"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-37",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Probability",
    "questionText": "A box contains 5 white and 3 black counters. A counter is drawn, replaced, then another is drawn. Find the probability of two black counters.",
    "options": [
      "9/64",
      "3/28",
      "3/8",
      "15/64"
    ],
    "correctIndex": 0,
    "explanation": "Replacement preserves the 3/8 probability; square it.",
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
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-38",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Expected frequency",
    "questionText": "A fair die is rolled 180 times. What is the expected number of rolls showing a multiple of 3?",
    "options": [
      "30",
      "60",
      "90",
      "120"
    ],
    "correctIndex": 1,
    "explanation": "Two of six faces qualify; 180×2/6=60.",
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
      "Expected frequency"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-39",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Range",
    "questionText": "All observations in a data set are multiplied by −3. How does the range change?",
    "options": [
      "It is multiplied by −3.",
      "It decreases by 3.",
      "It is multiplied by 3.",
      "It remains unchanged."
    ],
    "correctIndex": 2,
    "explanation": "The distance between extrema scales by the absolute multiplier.",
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
      "Range"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-mcq-40",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Probability",
    "questionText": "Events A and B are mutually exclusive, with P(A)=0.35 and P(B)=0.45. Find P(neither A nor B).",
    "options": [
      "0.80",
      "0.1575",
      "0.55",
      "0.20"
    ],
    "correctIndex": 3,
    "explanation": "Disjoint union has probability 0.80; its complement is 0.20.",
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
      "Probability"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-1",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Financial arithmetic",
    "questionText": "A trader marks goods costing GH₵600 up by 40% and then offers a 10% discount. Find selling price and percentage profit on cost.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Marked price=840. (2)",
      "Selling price=756. (2)",
      "Profit percentage=156/600×100=26%. (2)"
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
      "Financial arithmetic"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-2",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Bounds",
    "questionText": "A rectangular sheet is measured as 12 cm by 8 cm, each to the nearest centimetre. Find its minimum possible area and upper bound for area.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Length bounds 11.5≤L<12.5; width 7.5≤W<8.5. (2)",
      "Minimum=11.5×7.5=86.25 cm². (2)",
      "Upper bound=12.5×8.5=106.25 cm². (2)"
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
      "Bounds"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-3",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Indices",
    "questionText": "Solve 9^(x−1)=27^(2x+1).",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Write as powers of 3. (1)",
      "2x−2=6x+3. (2)",
      "x=−5/4. (1)"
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
      "Indices"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-4",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Number",
    "curriculumSubStrand": "Sets",
    "questionText": "In a group of 50, 28 take French and 23 take Computing; 9 take neither. Determine the intersection and number taking exactly one.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Union=50−9=41. (1)",
      "Intersection=28+23−41=10. (2)",
      "Exactly one=41−10=31. (1)"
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
      "Sets"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-5",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Quadratic equations",
    "questionText": "Solve x²+4x−1=0 by completing the square.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "x²+4x=1. (1)",
      "(x+2)²=5. (2)",
      "x=−2±√5. (2)"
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
      "Algebra",
      "Quadratic equations"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-6",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Linear programming",
    "questionText": "A school buys x notebooks and y pens. It can spend GH₵100, notebooks cost GH₵5 and pens GH₵2. It requires at least 6 notebooks and 10 pens. Write all constraints and find the maximum number of pens if it buys exactly 6 notebooks.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "5x+2y≤100. (2)",
      "x≥6, y≥10, x and y integers. (2)",
      "At x=6, 2y≤70; maximum 35 pens. (2)"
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
      "Linear programming"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-7",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Functions",
    "questionText": "For f(x)=2x−1 and g(x)=x+4, solve f(g(x))=g(f(x))+6.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "f(g(x))=2x+7. (2)",
      "g(f(x))=2x+3. (2)",
      "Equality would require 2x+7=2x+9, impossible; no solution. (2)"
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
      "Functions"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-8",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Algebra",
    "curriculumSubStrand": "Sequences",
    "questionText": "A student saves GH₵10 in week one and increases weekly savings by GH₵3 each week. In which week will weekly savings reach GH₵40, and what total will be saved by that week?",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "10+3(n−1)=40. (2)",
      "n=11. (1)",
      "Total=11(10+40)/2=275 cedis. (2)"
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
      "Sequences"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-9",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Circle geometry",
    "questionText": "An angle at the circumference subtending a particular minor arc is 35°. Find the angle at the centre subtending that arc and the reflex central angle.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Central angle=2×35=70°. (2)",
      "Reflex angle=360−70=290°. (2)"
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
      "Geometry and Mensuration",
      "Circle geometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-10",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Trigonometry",
    "questionText": "From a point 20 m from the base of a vertical building on level ground, the angle of elevation to the roof is 35°. Find its height to one decimal place.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "tan35°=h/20. (2)",
      "h=20tan35°. (1)",
      "h≈14.0 m. (1)"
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
      "Geometry and Mensuration",
      "Trigonometry"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-11",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Mensuration",
    "questionText": "A cylindrical tank radius 0.7 m and height 2 m is open at the top. Calculate the area of metal needed, in terms of π, ignoring thickness and waste.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Base area=0.49π. (2)",
      "Curved area=2π×0.7×2=2.8π. (2)",
      "Total=3.29π m². (1)"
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
      "Mensuration"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-12",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Geometry and Mensuration",
    "curriculumSubStrand": "Vectors",
    "questionText": "Given u=(3,4) and v=(−2,1), calculate 3u−2v and its magnitude.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "3u=(9,12), 2v=(−4,2). (2)",
      "Difference=(13,10). (2)",
      "Magnitude=√269. (1)"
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
      "Vectors"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-13",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Data interpretation",
    "questionText": "A survey records daily travel times in minutes: 10,12,15,15,18,20,25. Find median, mode and range, then explain why the mean may be influenced by a very long additional trip.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Median=15. (1)",
      "Mode=15. (1)",
      "Range=15. (1)",
      "Mean uses every numerical value; a very large added value pulls it upward. (2)"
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
      "Statistics and Probability",
      "Data interpretation"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-14",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Probability",
    "questionText": "A bag holds 4 red, 5 yellow and 1 green ball. Find the probability of drawing no yellow in two successive draws without replacement.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Five non-yellow balls initially. (1)",
      "P(first non-yellow)=5/10; P(second)=4/9. (2)",
      "Product=20/90=2/9. (2)"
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
      "Statistics and Probability",
      "Probability"
    ]
  },
  {
    "questionId": "exam-wassce-core-mathematics-dec9-batch3-written-15",
    "courseSlug": "exam-wassce-core-mathematics",
    "topicId": "wassce-core-mathematics",
    "topicLabel": "Core Mathematics",
    "curriculumStrand": "Statistics and Probability",
    "curriculumSubStrand": "Frequency distribution",
    "questionText": "A factory records defects per item: 0,1,2,3, with frequencies 16,9,4,1. Calculate the mean number of defects and percentage of items with at least one defect.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your solution with the marking guide; equivalent correct methods are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Total=30, weighted defects=0+9+8+3=20. (2)",
      "Mean=20/30=2/3. (1)",
      "14/30×100=46⅔%. (2)"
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
      "Statistics and Probability",
      "Frequency distribution"
    ]
  }
] satisfies TechBankQuestion[]));

// Batch 3 English.
wassceOriginalItems.push(...([
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-1",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Agreement",
    "questionText": "The captain, together with her assistants, ___ responsible for the equipment.",
    "options": [
      "is",
      "are",
      "have been",
      "were"
    ],
    "correctIndex": 0,
    "explanation": "The subject captain is singular; the together-with phrase does not change its number.",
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
      "Agreement"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-2",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Pronouns",
    "questionText": "Between you and ___, the proposal needs revision.",
    "options": [
      "I",
      "me",
      "my",
      "mine"
    ],
    "correctIndex": 1,
    "explanation": "Between is a preposition and requires the object pronoun me.",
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
      "Pronouns"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-3",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Tense",
    "questionText": "Choose the completion that describes an action in progress at a specific future time: At noon tomorrow, we ___ the bridge.",
    "options": [
      "had inspected",
      "have inspected",
      "will be inspecting",
      "were inspecting"
    ],
    "correctIndex": 2,
    "explanation": "Future continuous expresses an action in progress at a future time.",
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
    "questionId": "exam-wassce-english-dec9-batch3-mcq-4",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Modal verbs",
    "questionText": "Which sentence expresses absence of obligation rather than prohibition?",
    "options": [
      "You must not attend the meeting.",
      "You are forbidden to attend the meeting.",
      "You cannot attend the meeting.",
      "You need not attend the meeting."
    ],
    "correctIndex": 3,
    "explanation": "Need not means attending is not required.",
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
      "Modal verbs"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-5",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Relative clauses",
    "questionText": "Which sentence contains a non-defining relative clause?",
    "options": [
      "The library, which opened last year, has new computers.",
      "The books that arrived yesterday are on the shelf.",
      "Students who register early receive a timetable.",
      "The road that leads to the farm is narrow."
    ],
    "correctIndex": 0,
    "explanation": "Commas set off supplementary information about the identified library.",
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
    "questionId": "exam-wassce-english-dec9-batch3-mcq-6",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Participles",
    "questionText": "___ the instructions carefully, the technician began the repair.",
    "options": [
      "Have read",
      "Having read",
      "Reads",
      "To reading"
    ],
    "correctIndex": 1,
    "explanation": "Having read indicates completed prior action by the technician.",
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
      "Participles"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-7",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Prepositions",
    "questionText": "The new policy is consistent ___ the school's existing rules.",
    "options": [
      "for",
      "at",
      "with",
      "by"
    ],
    "correctIndex": 2,
    "explanation": "Consistent with is the standard combination.",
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
      "Prepositions"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-8",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Verb patterns",
    "questionText": "Choose the standard completion: The coach made the players ___ the exercise again.",
    "options": [
      "to repeat",
      "repeating",
      "repeated",
      "repeat"
    ],
    "correctIndex": 3,
    "explanation": "Active causative make takes object plus bare infinitive.",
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
      "Verb patterns"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-9",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Passive voice",
    "questionText": "Which sentence is the passive of “Someone has stolen the bicycle”?",
    "options": [
      "The bicycle has been stolen.",
      "The bicycle had been stolen.",
      "The bicycle was being stolen.",
      "The bicycle will be stolen."
    ],
    "correctIndex": 0,
    "explanation": "Present perfect passive uses has been plus past participle.",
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
      "Passive voice"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-10",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Reported speech",
    "questionText": "The teacher asked, “Where did you put the file?” Which is the standard reported question?",
    "options": [
      "The teacher asked where did I put the file.",
      "The teacher asked where I had put the file.",
      "The teacher asked where I putted the file.",
      "The teacher asked where had I put the file."
    ],
    "correctIndex": 1,
    "explanation": "Reported questions use statement order and commonly backshift past simple to past perfect.",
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
      "Reported speech"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-11",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Question tags",
    "questionText": "Complete: Let's begin the discussion, ___?",
    "options": [
      "will we",
      "do we",
      "shall we",
      "aren't we"
    ],
    "correctIndex": 2,
    "explanation": "The conventional tag after let's is shall we.",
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
      "Question tags"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-12",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Comparison",
    "questionText": "Choose the standard construction: The more you practise, ___.",
    "options": [
      "more confident you become",
      "the most confident you become",
      "you become the more confident",
      "the more confident you become"
    ],
    "correctIndex": 3,
    "explanation": "The paired comparative construction requires the before both comparatives.",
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
      "Comparison"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-13",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Context",
    "questionText": "“The committee's decision was unanimous.” What does unanimous mean?",
    "options": [
      "Agreed to by all members voting",
      "Reached by one member alone",
      "Rejected by most members",
      "Postponed indefinitely"
    ],
    "correctIndex": 0,
    "explanation": "Unanimous means all relevant participants agree.",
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
      "Vocabulary",
      "Context"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-14",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Context",
    "questionText": "“The technician gave a plausible explanation for the fault.” Plausible means ___.",
    "options": [
      "definitely disproved",
      "apparently reasonable",
      "deliberately offensive",
      "unnecessarily long"
    ],
    "correctIndex": 1,
    "explanation": "A plausible explanation appears believable or reasonable.",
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
      "Vocabulary",
      "Context"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-15",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Antonyms",
    "questionText": "What is the opposite of abundant in describing supplies?",
    "options": [
      "adequate",
      "plentiful",
      "scarce",
      "ample"
    ],
    "correctIndex": 2,
    "explanation": "Scarce means available in insufficient or limited quantities.",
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
      "Vocabulary",
      "Antonyms"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-16",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Word formation",
    "questionText": "Choose the correct completion: The witness's account lacked ___.",
    "options": [
      "credible",
      "credibly",
      "credulous",
      "credibility"
    ],
    "correctIndex": 3,
    "explanation": "The verb lacked requires a noun; credibility means believability.",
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
      "Word formation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-17",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Collocation",
    "questionText": "Which phrase is standard when describing an investigation?",
    "options": [
      "conduct an inquiry",
      "perform to an inquiry",
      "operate an inquiry",
      "produce to an inquiry"
    ],
    "correctIndex": 0,
    "explanation": "Conduct an inquiry is conventional usage.",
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
      "Collocation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-18",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Phrasal verbs",
    "questionText": "The engineers called off the test because the equipment was unsafe. What does called off mean?",
    "options": [
      "Continued",
      "Cancelled",
      "Postponed by exactly one hour",
      "Started"
    ],
    "correctIndex": 1,
    "explanation": "Call off means cancel.",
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
      "Phrasal verbs"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-19",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Idioms",
    "questionText": "A supervisor says a new worker has learned the ropes. What does this mean?",
    "options": [
      "The worker has bought new ropes.",
      "The worker has abandoned the job.",
      "The worker has learned how the work is done.",
      "The worker has been promoted automatically."
    ],
    "correctIndex": 2,
    "explanation": "Learn the ropes means become familiar with the procedures.",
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
      "Idioms"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-20",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Confusables",
    "questionText": "Choose the correct word: The new machine is a useful ___ to the existing equipment.",
    "options": [
      "compliment",
      "complaisance",
      "compliance",
      "complement"
    ],
    "correctIndex": 3,
    "explanation": "A complement completes or enhances something else.",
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
      "Confusables"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-21",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Register",
    "questionText": "Which sentence is most appropriate in minutes of a formal meeting?",
    "options": [
      "The motion was adopted after discussion.",
      "We all had a good chat and went with it.",
      "Everybody sort of liked the idea.",
      "The idea was cool, so we agreed."
    ],
    "correctIndex": 0,
    "explanation": "Minutes use concise, neutral formal language.",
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
      "Register"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-22",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Inference",
    "questionText": "“The mechanic returned with a spare belt before opening the engine cover.” What is most reasonably suggested?",
    "options": [
      "The mechanic had completed all repairs.",
      "The mechanic anticipated a possible belt fault.",
      "The engine had no moving parts.",
      "The customer supplied the spare belt."
    ],
    "correctIndex": 1,
    "explanation": "Bringing a spare before inspection suggests anticipation of a possible fault.",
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
      "Comprehension",
      "Inference"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-23",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Cause and effect",
    "questionText": "“Because the seedlings were watered regularly, fewer of them wilted during the dry spell.” Which cause is stated?",
    "options": [
      "The dry spell alone",
      "Fewer seedlings being planted",
      "Regular watering",
      "The removal of every wilted seedling"
    ],
    "correctIndex": 2,
    "explanation": "The because clause explicitly gives the reason.",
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
      "Comprehension",
      "Cause and effect"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-24",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Tone",
    "questionText": "“The delay was unfortunate, but we appreciate your patience and will provide another appointment.” Which tone predominates?",
    "options": [
      "Triumphant and boastful",
      "Hostile and threatening",
      "Mocking and sarcastic",
      "Apologetic and reassuring"
    ],
    "correctIndex": 3,
    "explanation": "The speaker acknowledges inconvenience and offers reassurance.",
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
      "Comprehension",
      "Tone"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-25",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Evidence",
    "questionText": "“Only applicants who submitted both documents were shortlisted.” Which statement necessarily follows?",
    "options": [
      "Every shortlisted applicant submitted both documents.",
      "Every applicant who submitted both documents was shortlisted.",
      "Nobody submitted more than two documents.",
      "Applicants were shortlisted before submission."
    ],
    "correctIndex": 0,
    "explanation": "The sentence states a necessary, not sufficient, condition.",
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
      "Comprehension",
      "Evidence"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-26",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Reference",
    "questionText": "“The volunteers collected bottles and cans. These were transported to a recycling centre.” What does These refer to?",
    "options": [
      "the volunteers",
      "bottles and cans",
      "the transport workers",
      "the recycling centre"
    ],
    "correctIndex": 1,
    "explanation": "The demonstrative refers to the collected objects.",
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
      "Reference"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-27",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Summary",
    "curriculumSubStrand": "Conciseness",
    "questionText": "Which replacement preserves the meaning of “due to the fact that the road was blocked”?",
    "options": [
      "although the road was blocked",
      "until the road was blocked",
      "because the road was blocked",
      "unless the road was blocked"
    ],
    "correctIndex": 2,
    "explanation": "Because gives the same causal relationship concisely.",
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
      "Summary",
      "Conciseness"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-28",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Summary",
    "curriculumSubStrand": "Main idea",
    "questionText": "“The clinic introduced appointments to reduce waiting time and began sending reminders to reduce missed visits.” Choose the best summary.",
    "options": [
      "The clinic stopped accepting patients without reminders.",
      "The clinic reduced its staff because patients were absent.",
      "The clinic increased waiting time to improve attendance.",
      "The clinic introduced appointments and reminders to improve attendance and waiting times."
    ],
    "correctIndex": 3,
    "explanation": "The correct summary retains both interventions and their purposes.",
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
      "Summary",
      "Main idea"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-29",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Linking",
    "questionText": "“The experiment failed to produce the expected result. ___, the learners gained useful information.” Choose a contrast connector.",
    "options": [
      "Nevertheless",
      "Therefore",
      "Furthermore",
      "For example"
    ],
    "correctIndex": 0,
    "explanation": "Nevertheless signals a concession despite the preceding difficulty.",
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
      "Writing",
      "Linking"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-30",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Punctuation",
    "questionText": "Which sentence correctly punctuates a direct question?",
    "options": [
      "“Where is the register”? asked Esi.",
      "“Where is the register?” asked Esi.",
      "“Where is the register,” asked Esi?",
      "“Where is the register.” asked Esi."
    ],
    "correctIndex": 1,
    "explanation": "The question mark belongs inside the quotation and no extra comma is required.",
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
      "Writing",
      "Punctuation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-31",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Paragraphing",
    "questionText": "Which principle most improves paragraph unity?",
    "options": [
      "Giving every sentence a different unrelated topic",
      "Repeating the opening sentence word for word throughout",
      "Developing one central idea with relevant supporting details",
      "Avoiding all examples and explanations"
    ],
    "correctIndex": 2,
    "explanation": "Unity requires supporting sentences to develop a shared main idea.",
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
      "Writing",
      "Paragraphing"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-32",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Argumentation",
    "questionText": "Which statement is a counterargument to the claim that all homework should be online?",
    "options": [
      "Online platforms can provide quick feedback.",
      "Digital homework can reduce paper use.",
      "Teachers may distribute assignments electronically.",
      "Some learners lack reliable internet access at home."
    ],
    "correctIndex": 3,
    "explanation": "Unequal internet access challenges universal online homework.",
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
      "Writing",
      "Argumentation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-33",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Poetry",
    "questionText": "“The drum went boom in the courtyard.” Which device is illustrated by boom?",
    "options": [
      "Onomatopoeia",
      "Oxymoron",
      "Euphemism",
      "Metonymy"
    ],
    "correctIndex": 0,
    "explanation": "Boom imitates the sound described.",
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
      "Literature",
      "Poetry"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-34",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Figurative language",
    "questionText": "“I have told you a thousand times to close the gate.” Assuming it is an exaggeration, which device is used?",
    "options": [
      "Understatement",
      "Hyperbole",
      "Alliteration",
      "Litotes"
    ],
    "correctIndex": 1,
    "explanation": "Hyperbole deliberately exaggerates for emphasis.",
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
      "Literature",
      "Figurative language"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-35",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Figurative language",
    "questionText": "Which phrase is an oxymoron?",
    "options": [
      "A golden sunrise",
      "A narrow road",
      "Deafening silence",
      "A gentle breeze"
    ],
    "correctIndex": 2,
    "explanation": "Deafening and silence appear contradictory when combined.",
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
      "Literature",
      "Figurative language"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-36",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Drama",
    "questionText": "A brief remark made to the audience that other characters are conventionally not meant to hear is called an ___.",
    "options": [
      "epilogue",
      "chorus",
      "dialogue",
      "aside"
    ],
    "correctIndex": 3,
    "explanation": "An aside communicates privately to the audience within dramatic convention.",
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
      "Literature",
      "Drama"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-37",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Prose",
    "questionText": "A story's central struggle between opposing forces is its ___.",
    "options": [
      "conflict",
      "setting",
      "diction",
      "point of view"
    ],
    "correctIndex": 0,
    "explanation": "Conflict drives the struggle or tension in a narrative.",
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
      "Prose"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-38",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Characterisation",
    "questionText": "A narrator describes a character as generous rather than showing their actions. What technique is used?",
    "options": [
      "Indirect characterisation",
      "Direct characterisation",
      "Foreshadowing",
      "Stream of consciousness"
    ],
    "correctIndex": 1,
    "explanation": "The narrator states the trait explicitly.",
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
      "Characterisation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-39",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Setting",
    "questionText": "Which element of setting is established by “in a fishing village during the rainy season”?",
    "options": [
      "Narrator and dialogue",
      "Conflict and climax",
      "Place and time",
      "Theme and resolution"
    ],
    "correctIndex": 2,
    "explanation": "The village gives place; rainy season supplies temporal context.",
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
      "Setting"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-mcq-40",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Theme",
    "questionText": "A story repeatedly shows characters losing friends because they lie. Which theme is most strongly suggested?",
    "options": [
      "Travel broadens experience.",
      "Education guarantees wealth.",
      "Nature always defeats technology.",
      "Dishonesty undermines trust."
    ],
    "correctIndex": 3,
    "explanation": "The repeated consequence links lying to loss of trust.",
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
      "Theme"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-1",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Editing",
    "questionText": "Correct: The students was informed that the examination have been postponed.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 2,
    "markingGuide": [
      "Students were informed. (1)",
      "Examination has or had been postponed, according to tense context. (1)"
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
      "Editing"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-2",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Relative clauses",
    "questionText": "Combine: The farmer bought a tractor. The tractor had been manufactured locally. Use a non-defining relative clause.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 3,
    "markingGuide": [
      "The farmer bought a tractor, which had been manufactured locally. (3)"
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
      "Relative clauses"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-3",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Voice",
    "questionText": "Change to passive voice: The committee is considering three applications.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 3,
    "markingGuide": [
      "Three applications are being considered by the committee. (3)"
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
      "Voice"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-4",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Grammar",
    "curriculumSubStrand": "Sentence transformation",
    "questionText": "Rewrite using “despite”: Although the task was difficult, the team completed it.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 3,
    "markingGuide": [
      "Despite the difficulty of the task, the team completed it. (3)"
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
      "Sentence transformation"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-5",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Word usage",
    "questionText": "Explain the difference between stationery and stationary, using each correctly in a sentence.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Stationery means writing materials; correct example. (2)",
      "Stationary means not moving; correct example. (2)"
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
      "Vocabulary",
      "Word usage"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-6",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Vocabulary",
    "curriculumSubStrand": "Idioms",
    "questionText": "Explain “a blessing in disguise” and give an original situation illustrating it.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "An apparently unfortunate event that later brings a benefit. (2)",
      "A coherent example showing initial disadvantage and later benefit. (2)"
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
      "Idioms"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-7",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Formal letter",
    "questionText": "Write a letter to the district director requesting improved library resources for your school. Explain two needs and two feasible requests.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 14,
    "markingGuide": [
      "Appropriate address, salutation, subject and closing. (3)",
      "Two clearly explained needs. (4)",
      "Two relevant feasible requests. (4)",
      "Coherence and formal language. (3)"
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
      "Writing",
      "Formal letter"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-8",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Article",
    "questionText": "Write an article for a school magazine explaining three ways students can develop good study habits.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 15,
    "markingGuide": [
      "Relevant title and engaging introduction. (3)",
      "Three developed habits, such as scheduling, active recall and reviewing errors; 3 each. (9)",
      "Coherent organisation and suitable language. (3)"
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
      "Article"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-9",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Narrative",
    "questionText": "Write a short story ending with the sentence “That day I learned the value of patience.”",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 15,
    "markingGuide": [
      "A coherent plot showing an event requiring patience. (5)",
      "Character development and credible sequence. (4)",
      "Appropriate ending using the supplied sentence. (2)",
      "Clear expression and accurate language. (4)"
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
      "Narrative"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-10",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Writing",
    "curriculumSubStrand": "Speech",
    "questionText": "Prepare a speech for a student assembly on reducing waste in school, with three practical proposals.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 15,
    "markingGuide": [
      "Appropriate audience address and purpose. (3)",
      "Three developed feasible proposals. (9)",
      "Persuasive structure, conclusion and clear language. (3)"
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
      "Speech"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-11",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Evidence",
    "questionText": "Read: “The association planned a clean-up for Saturday. Rain prevented outdoor work, so members sorted recyclable materials inside the hall instead.” State the original plan, reason for change and alternative activity.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Outdoor clean-up on Saturday. (1)",
      "Rain prevented outdoor work. (1)",
      "Sorting recyclable materials inside the hall. (2)"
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
      "Comprehension",
      "Evidence"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-12",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Comprehension",
    "curriculumSubStrand": "Inference",
    "questionText": "Read: “The shopkeeper counted the day's receipts three times, then asked the assistant to check the delivery records.” Give a plausible inference and support it with two details.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "The shopkeeper may have suspected a discrepancy or wanted to verify records. (2)",
      "Repeated counting suggests concern or checking. (1)",
      "Requesting delivery records suggests cross-checking transactions. (1)"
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
      "Comprehension",
      "Inference"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-13",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Summary",
    "curriculumSubStrand": "Selection",
    "questionText": "Summarise in one sentence: “The school introduced a quiet reading period because many learners struggled with concentration. Teachers also recommended suitable books to encourage reluctant readers.”",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Mention quiet reading time to support concentration. (2)",
      "Mention book recommendations to encourage reading. (2)",
      "Concise grammatical single sentence. (1)"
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
      "Summary",
      "Selection"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-14",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Drama",
    "questionText": "Explain the difference between dramatic irony and suspense, with one original example of each.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Dramatic irony involves audience knowledge unavailable to a character, with valid example. (3)",
      "Suspense involves uncertainty or anticipation of what happens next, with valid example. (3)"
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
      "Literature",
      "Drama"
    ]
  },
  {
    "questionId": "exam-wassce-english-dec9-batch3-written-15",
    "courseSlug": "exam-wassce-english",
    "topicId": "wassce-english",
    "topicLabel": "English Language",
    "curriculumStrand": "Literature",
    "curriculumSubStrand": "Poetry",
    "questionText": "Read: “The river carried yesterday's whispers / past the sleeping town.” Identify one example of figurative language and explain its possible effect.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent correct answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Personification of river or town, or metaphorical whispers, with appropriate quotation. (2)",
      "Plausible explanation, such as suggesting memory, secrecy or quietness. (2)"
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
      "Literature",
      "Poetry"
    ]
  }
] satisfies TechBankQuestion[]));

// Batch 3 integrated science.
wassceOriginalItems.push(...([
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-1",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Cell structure",
    "questionText": "Which organelle contains digestive enzymes that break down worn-out components in a typical animal cell?",
    "options": [
      "Lysosome",
      "Ribosome",
      "Centrosome",
      "Nucleolus"
    ],
    "correctIndex": 0,
    "explanation": "Lysosomes contain hydrolytic enzymes for intracellular digestion.",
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
      "Cell structure"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-2",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Cell metabolism",
    "questionText": "Which organelle is the main site of aerobic ATP production in a typical eukaryotic cell?",
    "options": [
      "Golgi apparatus",
      "Mitochondrion",
      "Nucleus",
      "Vacuole"
    ],
    "correctIndex": 1,
    "explanation": "Most ATP from aerobic respiration is produced by oxidative phosphorylation in mitochondria.",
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
      "Cell metabolism"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-3",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Membrane transport",
    "questionText": "A mineral ion moves into a root cell against its concentration gradient. Which process can achieve this?",
    "options": [
      "Simple diffusion",
      "Osmosis",
      "Active transport",
      "Facilitated diffusion alone"
    ],
    "correctIndex": 2,
    "explanation": "Active transport uses energy to move substances against their gradients.",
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
      "Membrane transport"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-4",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Cell division",
    "questionText": "What normally happens to chromosome number in daughter cells after mitosis of a diploid body cell?",
    "options": [
      "It becomes haploid.",
      "It becomes triploid.",
      "It doubles permanently.",
      "It remains diploid."
    ],
    "correctIndex": 3,
    "explanation": "Mitosis separates replicated chromosomes to maintain chromosome number in each daughter cell.",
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
      "Cell division"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-5",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Photosynthesis",
    "questionText": "Why is a leaf destarched before an experiment testing the effect of light on starch formation?",
    "options": [
      "To reduce pre-existing starch that could affect the result",
      "To remove all chlorophyll from the leaf",
      "To increase the concentration of atmospheric oxygen",
      "To stop water transport permanently"
    ],
    "correctIndex": 0,
    "explanation": "Destarching reduces stored starch so detected starch can be attributed to the test conditions.",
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
      "Photosynthesis"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-6",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Plant nutrition",
    "questionText": "Why can magnesium deficiency cause yellowing in plant leaves?",
    "options": [
      "Magnesium directly replaces carbon dioxide in photosynthesis.",
      "Magnesium is a component of chlorophyll.",
      "Magnesium forms the cellulose of cell walls.",
      "Magnesium is the only element in starch."
    ],
    "correctIndex": 1,
    "explanation": "Chlorophyll contains magnesium; deficiency can impair chlorophyll formation.",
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
      "Plant nutrition"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-7",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Digestive system",
    "questionText": "What is the principal digestive role of bile salts?",
    "options": [
      "Hydrolysing starch to maltose directly",
      "Breaking proteins into amino acids directly",
      "Emulsifying fats to increase their exposed surface area",
      "Converting glucose into glycogen"
    ],
    "correctIndex": 2,
    "explanation": "Bile salts disperse fat into smaller droplets, facilitating lipase action.",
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
      "Digestive system"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-8",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Blood",
    "questionText": "Which component of blood is principally responsible for transporting oxygen?",
    "options": [
      "Platelets",
      "Blood plasma proteins",
      "Neutrophils",
      "Red blood cells"
    ],
    "correctIndex": 3,
    "explanation": "Haemoglobin within red cells binds and transports oxygen.",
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
      "Blood"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-9",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Kidney",
    "questionText": "Which process initially moves small solutes and water from glomerular blood into Bowman's capsule?",
    "options": [
      "Ultrafiltration",
      "Peristalsis",
      "Osmotic pumping of proteins",
      "Phagocytosis"
    ],
    "correctIndex": 0,
    "explanation": "Hydrostatic pressure drives ultrafiltration through the glomerular filtration barrier.",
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
      "Kidney"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-10",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Endocrine system",
    "questionText": "Which hormone generally lowers blood glucose concentration after a meal?",
    "options": [
      "Glucagon",
      "Insulin",
      "Adrenaline",
      "Thyroxine"
    ],
    "correctIndex": 1,
    "explanation": "Insulin promotes glucose uptake and storage.",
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
      "Endocrine system"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-11",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Nervous system",
    "questionText": "Which part of a neurone conducts impulses away from the cell body toward other cells?",
    "options": [
      "Dendrite",
      "Nucleus",
      "Axon",
      "Synaptic cleft"
    ],
    "correctIndex": 2,
    "explanation": "The axon transmits impulses away from the soma.",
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
      "Biology",
      "Nervous system"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-12",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Ecology",
    "questionText": "What is the role of decomposers in the carbon cycle?",
    "options": [
      "They permanently remove all atmospheric carbon dioxide.",
      "They manufacture carbon atoms from minerals.",
      "They stop respiration in other organisms.",
      "They break down organic material and return carbon compounds to the environment."
    ],
    "correctIndex": 3,
    "explanation": "Decomposition recycles carbon in dead organic matter.",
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
      "Biology",
      "Ecology"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-13",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Atomic structure",
    "questionText": "A neutral atom loses two electrons. What is the resulting charge?",
    "options": [
      "2+",
      "2−",
      "0",
      "1+"
    ],
    "correctIndex": 0,
    "explanation": "Removing two negative charges gives a net positive charge of two.",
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
      "Atomic structure"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-14",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Periodic table",
    "questionText": "Which trend generally occurs across Period 3 from sodium to chlorine?",
    "options": [
      "Number of occupied electron shells increases.",
      "Atomic radius decreases.",
      "Atomic number decreases.",
      "Number of valence electrons stays constant."
    ],
    "correctIndex": 1,
    "explanation": "Increasing effective nuclear attraction pulls electrons in the same principal shell closer.",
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
      "Periodic table"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-15",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Bonding",
    "questionText": "Which interaction is chiefly responsible for the relatively high boiling point of water compared with hydrogen sulfide?",
    "options": [
      "Ionic bonding between water molecules",
      "Metallic bonding between oxygen atoms",
      "Hydrogen bonding between water molecules",
      "Covalent bonding between different water molecules"
    ],
    "correctIndex": 2,
    "explanation": "Water molecules form relatively strong intermolecular hydrogen bonds.",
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
      "Bonding"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-16",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Chemical equations",
    "questionText": "When H₂ + O₂ → H₂O is balanced using the smallest positive whole-number coefficients, what coefficient is placed before O₂?",
    "options": [
      "2",
      "3",
      "4",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "Two oxygen atoms occur on each side with coefficient one.",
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
      "Chemical equations"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-17",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Reactivity",
    "questionText": "Which metal can displace copper from aqueous copper(II) sulfate under suitable conditions?",
    "options": [
      "Iron",
      "Silver",
      "Gold",
      "Platinum"
    ],
    "correctIndex": 0,
    "explanation": "Iron is more reactive than copper and can reduce Cu²⁺ ions.",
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
      "Reactivity"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-18",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Acids and bases",
    "questionText": "Which indicator is typically pink in an alkaline solution and colourless in a sufficiently acidic one?",
    "options": [
      "Blue litmus",
      "Phenolphthalein",
      "Methyl orange",
      "Universal indicator paper"
    ],
    "correctIndex": 1,
    "explanation": "Phenolphthalein changes from colourless to pink over its alkaline transition range.",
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
      "Acids and bases"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-19",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Gas preparation",
    "questionText": "Which gas turns limewater milky when bubbled through it in moderate amounts?",
    "options": [
      "Nitrogen",
      "Oxygen",
      "Carbon dioxide",
      "Hydrogen"
    ],
    "correctIndex": 2,
    "explanation": "Carbon dioxide reacts with calcium hydroxide to form insoluble calcium carbonate.",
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
      "Gas preparation"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-20",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Reaction rates",
    "questionText": "What does a catalyst do in a chemical reaction?",
    "options": [
      "Increases the enthalpy change of the reaction",
      "Changes the equilibrium constant at fixed temperature",
      "Permanently becomes a product in the balanced equation",
      "Provides a pathway with lower activation energy"
    ],
    "correctIndex": 3,
    "explanation": "A catalyst lowers the activation barrier without changing thermodynamic equilibrium.",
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
      "Reaction rates"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-21",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Solubility",
    "questionText": "A saturated solution is cooled and crystals form. What explains the crystallisation of a solute whose solubility decreases on cooling?",
    "options": [
      "The solution can hold less dissolved solute at the lower temperature.",
      "Cooling creates new solute atoms.",
      "The solvent changes entirely into solute.",
      "The solute becomes permanently insoluble at every temperature."
    ],
    "correctIndex": 0,
    "explanation": "Excess solute separates when the equilibrium solubility falls.",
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
      "Chemistry",
      "Solubility"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-22",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Organic chemistry",
    "questionText": "Which functional group is present in ethanoic acid?",
    "options": [
      "Amino",
      "Carboxyl",
      "Ester",
      "Aldehyde"
    ],
    "correctIndex": 1,
    "explanation": "Ethanoic acid contains the −COOH group.",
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
      "Chemistry",
      "Organic chemistry"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-23",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Stoichiometry",
    "questionText": "How many oxygen atoms occur in one formula unit of Al₂(SO₄)₃?",
    "options": [
      "4",
      "7",
      "12",
      "16"
    ],
    "correctIndex": 2,
    "explanation": "Three sulfate groups each contain four oxygen atoms.",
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
      "Chemistry",
      "Stoichiometry"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-24",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Motion",
    "questionText": "What does the gradient of a velocity-time graph represent?",
    "options": [
      "Displacement",
      "Momentum",
      "Kinetic energy",
      "Acceleration"
    ],
    "correctIndex": 3,
    "explanation": "Acceleration is the rate of change of velocity with time.",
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
      "Motion"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-25",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Motion",
    "questionText": "What does the signed area under a velocity-time graph represent?",
    "options": [
      "Displacement",
      "Acceleration",
      "Force",
      "Power"
    ],
    "correctIndex": 0,
    "explanation": "Integrating velocity over time gives displacement.",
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
      "Motion"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-26",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Forces",
    "questionText": "A book rests on a horizontal table. If its weight is 20 N and no other vertical forces act, what is the normal reaction?",
    "options": [
      "20 N downward",
      "20 N upward",
      "0 N",
      "40 N upward"
    ],
    "correctIndex": 1,
    "explanation": "Vertical equilibrium requires an equal upward reaction.",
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
      "Forces"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-27",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Pressure",
    "questionText": "Why does a dam wall generally need to be thicker near its base?",
    "options": [
      "Atmospheric pressure disappears at the surface.",
      "Water density becomes zero near the surface.",
      "Water pressure increases with depth.",
      "Gravity acts only at the bottom."
    ],
    "correctIndex": 2,
    "explanation": "Hydrostatic gauge pressure equals ρgh.",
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
      "Pressure"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-28",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Buoyancy",
    "questionText": "A fully submerged object displaces 0.002 m³ of water. Given water density 1000 kg/m³ and g=10 m/s², what is the upthrust?",
    "options": [
      "2 N",
      "200 N",
      "0.2 N",
      "20 N"
    ],
    "correctIndex": 3,
    "explanation": "Archimedes' principle gives upthrust=ρVg=20 N.",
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
      "Buoyancy"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-29",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Energy",
    "questionText": "A 4 kg body moves at 3 m/s. Find its kinetic energy.",
    "options": [
      "18 J",
      "12 J",
      "36 J",
      "6 J"
    ],
    "correctIndex": 0,
    "explanation": "KE=½mv²=½×4×9=18 J.",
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
      "Energy"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-30",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Electricity",
    "questionText": "A current of 0.5 A flows through a conductor for 120 seconds. How much charge passes?",
    "options": [
      "240 C",
      "60 C",
      "0.00417 C",
      "120.5 C"
    ],
    "correctIndex": 1,
    "explanation": "Q=It=0.5×120.",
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
      "Electricity"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-31",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Electrical power",
    "questionText": "A lamp operates at 12 V and draws 0.25 A. Find its power.",
    "options": [
      "48 W",
      "12.25 W",
      "3 W",
      "0.0208 W"
    ],
    "correctIndex": 2,
    "explanation": "P=VI=12×0.25.",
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
      "Physics",
      "Electrical power"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-32",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Optics",
    "questionText": "An object is placed beyond twice the focal length of a converging lens. Which description fits the image on the other side?",
    "options": [
      "Virtual, upright and enlarged",
      "Real, upright and enlarged",
      "Virtual, inverted and diminished",
      "Real, inverted and diminished"
    ],
    "correctIndex": 3,
    "explanation": "A convex lens forms a reduced inverted real image between F and 2F.",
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
      "Physics",
      "Optics"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-33",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Waves",
    "questionText": "Which property of light explains why white light separates into colours in a prism?",
    "options": [
      "Different wavelengths refract by different amounts.",
      "All wavelengths travel identically in every medium.",
      "Light has no wave properties.",
      "A prism emits all colours chemically."
    ],
    "correctIndex": 0,
    "explanation": "Dispersion occurs because refractive index depends on wavelength.",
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
      "Physics",
      "Waves"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-34",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Electromagnetism",
    "questionText": "Which change increases the induced emf when a magnet is moved through a coil, other conditions constant?",
    "options": [
      "Hold the magnet stationary in the coil.",
      "Move the magnet faster.",
      "Reduce the number of turns.",
      "Replace the magnet with a nonmagnetic rod."
    ],
    "correctIndex": 1,
    "explanation": "A faster change of magnetic flux increases induced emf.",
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
      "Physics",
      "Electromagnetism"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-35",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Soil pH",
    "questionText": "A soil test gives pH 5.0. Which amendment can generally raise the pH when applied appropriately?",
    "options": [
      "Elemental sulfur",
      "Ammonium sulfate",
      "Agricultural lime",
      "Acidic irrigation solution"
    ],
    "correctIndex": 2,
    "explanation": "Liming materials neutralise soil acidity.",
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
      "Soil pH"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-36",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Soil texture",
    "questionText": "Which soil texture has the greatest proportion of the smallest mineral particles?",
    "options": [
      "Sand",
      "Gravel",
      "Loamy sand",
      "Clay"
    ],
    "correctIndex": 3,
    "explanation": "Clay particles are smaller than silt and sand.",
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
      "Soil texture"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-37",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Farm tools",
    "questionText": "Which implement is especially suited to loosening soil and controlling weeds between crop rows?",
    "options": [
      "Hoe",
      "Secateurs",
      "Watering can",
      "Sickle"
    ],
    "correctIndex": 0,
    "explanation": "A hoe cultivates soil and removes weeds.",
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
      "Farm tools"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-38",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Crop production",
    "questionText": "Why should planting depth be suitable for seed size and species?",
    "options": [
      "All seeds must germinate without any oxygen.",
      "Seeds need suitable moisture, aeration and a manageable distance to emerge.",
      "Deep planting always accelerates emergence.",
      "Seed depth determines the crop's genetic variety."
    ],
    "correctIndex": 1,
    "explanation": "Excessively shallow or deep planting can impair establishment.",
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
      "Crop production"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-39",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Animal nutrition",
    "questionText": "Which feeding component mainly supplies readily available energy in a typical livestock ration?",
    "options": [
      "Trace minerals",
      "Vitamins",
      "Carbohydrates",
      "Water"
    ],
    "correctIndex": 2,
    "explanation": "Carbohydrates are a major dietary energy source.",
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
      "Animal nutrition"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-mcq-40",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Animal health",
    "questionText": "Why should newly acquired animals be quarantined before mixing them with an established herd?",
    "options": [
      "To ensure immediate genetic uniformity",
      "To eliminate the need for future vaccinations",
      "To increase the herd's stocking density",
      "To allow observation for disease and reduce transmission risk"
    ],
    "correctIndex": 3,
    "explanation": "Quarantine helps identify and manage infectious disease risks before mixing.",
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
      "Animal health"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-1",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Experimental methods",
    "questionText": "Describe a controlled experiment to investigate whether light is needed for starch formation in a leaf.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Destarch a healthy plant in darkness. (1)",
      "Cover part of a leaf on both sides with opaque material and expose plant to light. (2)",
      "Remove leaf, kill it in hot water, decolourise using ethanol in a water bath away from flames, rinse and add iodine under supervision. (3)",
      "Exposed region turns blue-black; covered region remains yellow-brown if starch is absent. (2)"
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
      "Experimental methods"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-2",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Nutrition",
    "questionText": "Explain how the villi of the small intestine are adapted for nutrient absorption.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Numerous villi and microvilli increase surface area. (2)",
      "Thin epithelium provides a short transport distance. (2)",
      "Blood capillaries carry away water-soluble nutrients; lacteals receive much absorbed lipid. (2)"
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
      "Nutrition"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-3",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Respiration",
    "questionText": "Compare inhalation and exhalation at rest in humans with respect to the diaphragm, thoracic volume and air pressure.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Inhalation: diaphragm contracts and flattens; exhalation: relaxes and domes. (2)",
      "Thoracic volume increases during inhalation and decreases during exhalation. (2)",
      "Pressure in lungs falls below atmospheric pressure on inhalation and rises above it on exhalation. (2)"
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
      "Respiration"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-4",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Biology",
    "curriculumSubStrand": "Disease prevention",
    "questionText": "Explain three ways communities can reduce the spread of cholera.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Provide safe treated drinking water. (2)",
      "Improve sanitation and prevent faecal contamination of water and food. (2)",
      "Promote handwashing with soap and safe food preparation. (2)"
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
      "Disease prevention"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-5",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Atomic structure",
    "questionText": "An ion has 16 protons, 18 electrons and 16 neutrons. Determine its atomic number, mass number and ionic charge.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Atomic number=16. (1)",
      "Mass number=16+16=32. (2)",
      "Charge=16−18=−2. (1)"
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
      "Chemistry",
      "Atomic structure"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-6",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Stoichiometry",
    "questionText": "Calculate the number of moles and mass of oxygen gas in 11.2 dm³ at STP, using molar gas volume 22.4 dm³/mol and O=16.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "n=11.2/22.4=0.5 mol. (2)",
      "Molar mass O₂=32 g/mol. (1)",
      "Mass=0.5×32=16 g. (1)"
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
      "Stoichiometry"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-7",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Acids and bases",
    "questionText": "Describe how you would prepare dry copper(II) sulfate crystals from copper(II) oxide and dilute sulfuric acid in a supervised laboratory.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 7,
    "markingGuide": [
      "Warm dilute acid carefully and add excess copper(II) oxide while stirring. (2)",
      "Filter away excess insoluble oxide. (2)",
      "Concentrate filtrate gently, cool to crystallise, filter and dry crystals. (3)"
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
      "Acids and bases"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-8",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Chemistry",
    "curriculumSubStrand": "Redox",
    "questionText": "For the reaction Mg + 2HCl → MgCl₂ + H₂, identify the species oxidised and reduced, with electron-transfer explanations.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 4,
    "markingGuide": [
      "Mg is oxidised: Mg → Mg²⁺+2e⁻. (2)",
      "Hydrogen ions are reduced: 2H⁺+2e⁻→H₂. (2)"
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
      "Redox"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-9",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Motion",
    "questionText": "A vehicle accelerates uniformly from rest to 15 m/s in 5 s, then maintains that speed for 12 s. Calculate total distance.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Acceleration stage average speed=7.5 m/s. (2)",
      "First distance=7.5×5=37.5 m. (2)",
      "Constant-speed distance=15×12=180 m. (1)",
      "Total=217.5 m. (1)"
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
      "Physics",
      "Motion"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-10",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Pressure",
    "questionText": "A diver is 4 m below the surface of freshwater. Given density 1000 kg/m³, g=10 m/s² and atmospheric pressure 100,000 Pa, calculate gauge and absolute pressures.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Gauge=ρgh=1000×10×4=40,000 Pa. (3)",
      "Absolute=100,000+40,000=140,000 Pa. (2)"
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
      "Physics",
      "Pressure"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-11",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Machines",
    "questionText": "A pulley system lifts a 300 N load through 0.6 m while an effort of 100 N moves through 2.4 m. Calculate useful work, input work and efficiency.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Useful work=300×0.6=180 J. (2)",
      "Input=100×2.4=240 J. (2)",
      "Efficiency=180/240×100=75%. (2)"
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
      "Machines"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-12",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Physics",
    "curriculumSubStrand": "Waves",
    "questionText": "A sound echo returns 0.8 s after a pulse is emitted toward a wall. If sound speed is 340 m/s, find the distance to the wall and explain why the total travelled distance must be halved.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Round-trip distance=340×0.8=272 m. (2)",
      "The sound travels to the wall and back, covering twice the one-way distance. (2)",
      "Distance=136 m. (1)"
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
      "Waves"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-13",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Crop production",
    "questionText": "Explain three advantages of mulching a vegetable garden and one precaution when applying organic mulch.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Reduces evaporation and conserves moisture. (2)",
      "Suppresses many weeds by blocking light. (2)",
      "Protects soil against raindrop impact or adds organic matter as it decomposes. (2)",
      "Avoid placing thick wet mulch against stems; other relevant precaution accepted. (2)"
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
      "Agricultural Science",
      "Crop production"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-14",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Farm management",
    "questionText": "A farmer harvests 360 kg of maize from 0.6 hectares. Of this, 12% is lost before sale. Calculate yield per hectare and saleable mass.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 5,
    "markingGuide": [
      "Yield=360/0.6=600 kg/ha. (2)",
      "Loss=360×0.12=43.2 kg. (2)",
      "Saleable mass=316.8 kg. (1)"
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
      "Agricultural Science",
      "Farm management"
    ]
  },
  {
    "questionId": "exam-wassce-integrated-science-dec9-batch3-written-15",
    "courseSlug": "exam-wassce-integrated-science",
    "topicId": "wassce-integrated-science",
    "topicLabel": "Integrated Science",
    "curriculumStrand": "Agricultural Science",
    "curriculumSubStrand": "Animal health",
    "questionText": "Explain three benefits of maintaining clean drinking-water facilities for farm animals.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent scientifically valid answers are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Reduces exposure to disease-causing contamination. (2)",
      "Encourages adequate water intake for physiological functions. (2)",
      "Supports feed consumption and productivity while reducing avoidable illness. (2)"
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
      "Agricultural Science",
      "Animal health"
    ]
  }
] satisfies TechBankQuestion[]));

// Batch 3 social studies.
wassceOriginalItems.push(...([
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-1",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Personal development",
    "questionText": "A student accepts constructive feedback and changes an ineffective study habit. Which quality is most clearly demonstrated?",
    "options": [
      "Willingness to learn and improve",
      "Dependence on praise",
      "Resistance to change",
      "Uncritical conformity"
    ],
    "correctIndex": 0,
    "explanation": "The student evaluates feedback and makes a constructive adjustment.",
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
      "The Environment",
      "Personal development"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-2",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Decision making",
    "questionText": "Before choosing a training programme, a school leaver compares cost, interests and career prospects. What skill is being used?",
    "options": [
      "Impulsive decision-making",
      "Informed decision-making",
      "Delegation of authority",
      "Avoidance of responsibility"
    ],
    "correctIndex": 1,
    "explanation": "The decision is based on weighing relevant evidence and alternatives.",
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
      "The Environment",
      "Decision making"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-3",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Self identity",
    "questionText": "Which statement best describes a realistic self-concept?",
    "options": [
      "A belief that one's abilities are always superior to others",
      "An identity determined entirely by peer approval",
      "An understanding of one's abilities, limitations and values",
      "A refusal to acknowledge personal weaknesses"
    ],
    "correctIndex": 2,
    "explanation": "Self-concept concerns beliefs and perceptions about oneself.",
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
      "The Environment",
      "Self identity"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-4",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Family",
    "questionText": "Which example illustrates the economic function of a household?",
    "options": [
      "Members elect a district assembly representative.",
      "Members determine the national interest rate.",
      "Members issue court judgments.",
      "Members pool resources to meet shared needs."
    ],
    "correctIndex": 3,
    "explanation": "Pooling resources helps provide material support for household members.",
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
      "The Environment",
      "Family"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-5",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Parenting",
    "questionText": "Which approach best encourages responsible independence in adolescents?",
    "options": [
      "Gradually giving age-appropriate choices with guidance and boundaries",
      "Making every decision for adolescents without discussion",
      "Removing all expectations and support",
      "Using public humiliation to correct mistakes"
    ],
    "correctIndex": 0,
    "explanation": "Supported choices help develop judgement and responsibility.",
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
      "The Environment",
      "Parenting"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-6",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Culture",
    "questionText": "Why can learning another Ghanaian language strengthen social cohesion?",
    "options": [
      "It requires speakers to abandon their original language.",
      "It can improve communication and understanding across groups.",
      "It eliminates all differences between communities.",
      "It guarantees agreement on every public issue."
    ],
    "correctIndex": 1,
    "explanation": "Language learning can facilitate communication while respecting diversity.",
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
      "The Environment",
      "Culture"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-7",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Social change",
    "questionText": "Which situation illustrates a change in a community's social norms?",
    "options": [
      "Rainfall decreases over several seasons.",
      "A river changes its course after a flood.",
      "Residents increasingly share childcare duties across gender roles.",
      "The price of imported fertiliser rises."
    ],
    "correctIndex": 2,
    "explanation": "Social norms are shared expectations about behaviour.",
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
      "The Environment",
      "Social change"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-8",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Adolescent development",
    "questionText": "Which response best helps a learner manage persistent examination stress?",
    "options": [
      "Avoid sleep to maximise every available study hour.",
      "Use unprescribed medication recommended by friends.",
      "Withdraw from all classes without seeking help.",
      "Plan manageable revision, rest adequately and seek appropriate support."
    ],
    "correctIndex": 3,
    "explanation": "Balanced preparation and support can help manage stress safely.",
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
      "The Environment",
      "Adolescent development"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-9",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Education",
    "questionText": "Why is practical experience valuable alongside classroom instruction in vocational learning?",
    "options": [
      "It allows learners to apply knowledge and develop competence.",
      "It makes theoretical understanding unnecessary.",
      "It eliminates the need for safety procedures.",
      "It guarantees employment regardless of skill."
    ],
    "correctIndex": 0,
    "explanation": "Practical application helps develop usable skills and connects theory with practice.",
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
      "The Environment",
      "Education"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-10",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Health",
    "questionText": "Which community intervention most directly helps prevent the spread of mosquito-borne disease by reducing breeding sites?",
    "options": [
      "Increasing the number of untreated open water containers",
      "Removing unnecessary containers holding stagnant water",
      "Discarding refuse into uncovered drains",
      "Reducing access to information about mosquito prevention"
    ],
    "correctIndex": 1,
    "explanation": "Removing stagnant water can reduce suitable breeding habitats.",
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
      "The Environment",
      "Health"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-11",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Environmental management",
    "questionText": "Which consequence is associated with excessive extraction of groundwater from an aquifer?",
    "options": [
      "Permanent increases in groundwater recharge",
      "Automatic purification of contaminated water",
      "A falling water table",
      "Increased water availability without rainfall"
    ],
    "correctIndex": 2,
    "explanation": "Extraction exceeding recharge lowers groundwater storage and water levels.",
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
      "The Environment",
      "Environmental management"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-12",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Environmental pollution",
    "questionText": "What is a likely consequence of nutrient-rich fertiliser runoff into a lake?",
    "options": [
      "A permanent increase in dissolved oxygen at all depths",
      "Immediate elimination of all aquatic plants",
      "Conversion of freshwater into seawater",
      "Excessive algal growth and possible oxygen depletion"
    ],
    "correctIndex": 3,
    "explanation": "Nutrient enrichment can cause eutrophication and oxygen depletion.",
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
      "The Environment",
      "Environmental pollution"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-13",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Climate resilience",
    "questionText": "Which agricultural measure can help reduce vulnerability to irregular rainfall?",
    "options": [
      "Using suitable drought-tolerant crops and conserving soil moisture",
      "Relying on a single moisture-sensitive crop regardless of conditions",
      "Removing all vegetation cover during the dry season",
      "Ignoring seasonal weather information"
    ],
    "correctIndex": 0,
    "explanation": "Appropriate crops and moisture conservation help manage rainfall variability.",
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
      "The Environment",
      "Climate resilience"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-14",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Population",
    "questionText": "What does population density measure?",
    "options": [
      "The number of births per household",
      "The number of people per unit area",
      "The proportion of employed adults",
      "The number of migrants per year"
    ],
    "correctIndex": 1,
    "explanation": "Density relates population size to the land area occupied.",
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
      "The Environment",
      "Population"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-15",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Settlements",
    "questionText": "Which feature distinguishes a planned settlement from an unplanned one?",
    "options": [
      "Every household has the same income.",
      "All buildings are constructed from the same material.",
      "Land uses and infrastructure are coordinated through an advance layout.",
      "Residents are prohibited from changing occupations."
    ],
    "correctIndex": 2,
    "explanation": "Planning coordinates plots, services and land uses.",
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
      "The Environment",
      "Settlements"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-16",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Constitution",
    "questionText": "What is the principal role of a constitution in a democratic state?",
    "options": [
      "Determining every household's expenditure",
      "Replacing all ordinary legislation and policies",
      "Selecting the winner of every election in advance",
      "Establishing the framework of government and fundamental limits on power"
    ],
    "correctIndex": 3,
    "explanation": "A constitution establishes institutions, powers and foundational rules.",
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
      "Governance, Politics and Stability",
      "Constitution"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-17",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Separation of powers",
    "questionText": "Which situation illustrates legislative oversight of the executive?",
    "options": [
      "Representatives question a minister about implementation of an approved budget.",
      "A court decides a dispute between private individuals.",
      "An agency recruits employees through an approved process.",
      "A family agrees on its monthly expenditure."
    ],
    "correctIndex": 0,
    "explanation": "Legislative questioning can scrutinise executive actions and spending.",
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
      "Governance, Politics and Stability",
      "Separation of powers"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-18",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Judicial independence",
    "questionText": "Which practice most directly threatens judicial impartiality?",
    "options": [
      "Publishing a court's reasoned judgment",
      "Pressuring a judge to decide a case in favour of a political officeholder",
      "Allowing parties to present relevant evidence",
      "Providing lawful opportunities for appeal"
    ],
    "correctIndex": 1,
    "explanation": "Improper pressure undermines independent adjudication.",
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
      "Governance, Politics and Stability",
      "Judicial independence"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-19",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Citizenship",
    "questionText": "What is a constructive response when a citizen disagrees with a proposed public policy?",
    "options": [
      "Prevent other citizens from attending consultations.",
      "Spread false allegations about officials.",
      "Express concerns peacefully through appropriate lawful channels.",
      "Damage public property to interrupt discussion."
    ],
    "correctIndex": 2,
    "explanation": "Lawful peaceful participation permits disagreement and protects others' rights.",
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
      "Governance, Politics and Stability",
      "Citizenship"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-20",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Public ethics",
    "questionText": "An officer requests an unofficial personal payment before providing a service to which a citizen is entitled. Which issue is illustrated?",
    "options": [
      "Legitimate tax collection",
      "Transparent budgeting",
      "Voluntary public consultation",
      "Corruption through bribery"
    ],
    "correctIndex": 3,
    "explanation": "Soliciting an unofficial personal benefit in exchange for official service is bribery.",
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
      "Governance, Politics and Stability",
      "Public ethics"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-21",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Elections",
    "questionText": "Why is ballot secrecy an important electoral safeguard?",
    "options": [
      "It helps voters choose without improper pressure or intimidation.",
      "It prevents officials from counting votes.",
      "It requires candidates to conceal their policies.",
      "It removes the need to verify voter eligibility."
    ],
    "correctIndex": 0,
    "explanation": "Secret voting protects freedom of choice while lawful counting remains possible.",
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
      "Governance, Politics and Stability",
      "Elections"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-22",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Human rights",
    "questionText": "Which response best supports equal access for learners with mobility impairments?",
    "options": [
      "Require learners to attend only inaccessible rooms.",
      "Provide accessible classrooms and reasonable accommodations.",
      "Exclude learners from shared educational activities.",
      "Assume all learners need identical physical arrangements."
    ],
    "correctIndex": 1,
    "explanation": "Accessibility removes barriers to participation.",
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
      "Governance, Politics and Stability",
      "Human rights"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-23",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Public accountability",
    "questionText": "Why should public procurement criteria be stated before bids are evaluated?",
    "options": [
      "To guarantee that the most expensive bid wins",
      "To prevent eligible suppliers from submitting bids",
      "To enable fair comparison against consistent requirements",
      "To permit criteria to change secretly after bids arrive"
    ],
    "correctIndex": 2,
    "explanation": "Pre-established criteria promote consistency and transparency.",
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
      "Governance, Politics and Stability",
      "Public accountability"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-24",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Conflict management",
    "questionText": "What distinguishes a negotiated settlement from a decision imposed by force?",
    "options": [
      "One party must accept terms without being heard.",
      "A third party always imposes a binding decision.",
      "Physical coercion determines the outcome.",
      "The parties voluntarily seek agreement through discussion."
    ],
    "correctIndex": 3,
    "explanation": "Negotiation depends on communication and voluntary agreement.",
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
      "Governance, Politics and Stability",
      "Conflict management"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-25",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Conflict prevention",
    "questionText": "Which action can help reduce rumours that aggravate tensions between communities?",
    "options": [
      "Share verified information through trusted communication channels.",
      "Circulate unconfirmed accusations rapidly.",
      "Block communication among community representatives.",
      "Publish anonymous allegations as established facts."
    ],
    "correctIndex": 0,
    "explanation": "Reliable communication reduces misinformation that may intensify tensions.",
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
      "Governance, Politics and Stability",
      "Conflict prevention"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-26",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Peacebuilding",
    "questionText": "Why is reconciliation often important after a conflict has formally ended?",
    "options": [
      "It guarantees that all past harm is forgotten immediately.",
      "It helps rebuild relationships and address continuing mistrust.",
      "It replaces every lawful accountability process.",
      "It requires all affected people to agree about every event."
    ],
    "correctIndex": 1,
    "explanation": "Reconciliation can address damaged relationships while respecting justice.",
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
      "Governance, Politics and Stability",
      "Peacebuilding"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-27",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Local governance",
    "questionText": "Which information is most relevant when deciding where to locate a public clinic?",
    "options": [
      "The personal preference of a contractor alone",
      "The colour chosen for the district office",
      "Population needs, travel distances and existing health-service coverage",
      "The popularity of unrelated entertainment events"
    ],
    "correctIndex": 2,
    "explanation": "Service location should reflect access needs and current coverage.",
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
      "Governance, Politics and Stability",
      "Local governance"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-28",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "National identity",
    "questionText": "Which practice supports a shared national identity without erasing cultural differences?",
    "options": [
      "Making one ethnic identity a condition of citizenship",
      "Discouraging all minority languages",
      "Denying public participation to cultural minorities",
      "Respecting common civic values while recognising diverse traditions"
    ],
    "correctIndex": 3,
    "explanation": "Inclusive national identity can coexist with distinct cultural identities.",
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
      "Governance, Politics and Stability",
      "National identity"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-29",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Economic scarcity",
    "questionText": "Why must individuals and governments make choices about resource use?",
    "options": [
      "Resources are limited relative to competing wants and needs.",
      "Every available resource can meet every demand simultaneously.",
      "All goods have identical production costs.",
      "Choosing an alternative never involves a trade-off."
    ],
    "correctIndex": 0,
    "explanation": "Scarcity requires allocating resources among competing purposes.",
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
      "Social and Economic Development",
      "Economic scarcity"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-30",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Demand",
    "questionText": "Other things equal, how does a fall in the price of a normal market good generally affect its quantity demanded?",
    "options": [
      "Quantity demanded necessarily falls.",
      "Quantity demanded increases.",
      "The entire demand curve automatically shifts left.",
      "Quantity demanded becomes zero."
    ],
    "correctIndex": 1,
    "explanation": "A lower price generally causes movement along the demand curve to a higher quantity demanded.",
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
      "Social and Economic Development",
      "Demand"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-31",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Supply",
    "questionText": "A farmer's production cost rises substantially while selling prices remain unchanged. What is a likely effect on the willingness to supply output at those prices?",
    "options": [
      "It must increase without limit.",
      "It becomes independent of production costs.",
      "It may decrease.",
      "All production costs automatically disappear."
    ],
    "correctIndex": 2,
    "explanation": "Higher costs reduce profitability at a given price and may reduce supply.",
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
      "Social and Economic Development",
      "Supply"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-32",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Productivity",
    "questionText": "A factory makes 480 units using 60 worker-hours. Find labour productivity.",
    "options": [
      "60 units per worker-hour",
      "420 units per worker-hour",
      "0.125 units per worker-hour",
      "8 units per worker-hour"
    ],
    "correctIndex": 3,
    "explanation": "Output divided by worker-hours is 480/60=8.",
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
      "Social and Economic Development",
      "Productivity"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-33",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Entrepreneurship",
    "questionText": "Which record helps a shopkeeper determine whether sales revenue exceeds total expenses?",
    "options": [
      "Income and expenditure record",
      "Employee birthday register",
      "Building floor plan",
      "Supplier address list alone"
    ],
    "correctIndex": 0,
    "explanation": "Financial records compare revenue with costs.",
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
      "Social and Economic Development",
      "Entrepreneurship"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-34",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Finance",
    "questionText": "Which distinction between savings and borrowing is correct?",
    "options": [
      "Both always require repayment to a lender.",
      "Saving sets aside existing resources; borrowing creates an obligation to repay.",
      "Borrowing means retaining income without spending it.",
      "Saving necessarily incurs interest charges."
    ],
    "correctIndex": 1,
    "explanation": "Borrowing involves debt; saving retains resources for future use.",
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
      "Social and Economic Development",
      "Finance"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-35",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Trade",
    "questionText": "What is an example of an export from Ghana?",
    "options": [
      "Imported machinery purchased by a Ghanaian factory",
      "Locally grown vegetables sold only in the same village",
      "Ghanaian shea butter sold to a buyer abroad",
      "A household purchase from a neighbouring local shop"
    ],
    "correctIndex": 2,
    "explanation": "Exports are goods or services supplied to foreign markets.",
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
      "Social and Economic Development",
      "Trade"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-36",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Trade",
    "questionText": "Why may excessive reliance on a single export commodity create economic vulnerability?",
    "options": [
      "It guarantees stable foreign exchange income.",
      "It eliminates the effect of external market demand.",
      "It ensures all export industries grow equally.",
      "A fall in its world price can sharply reduce export earnings."
    ],
    "correctIndex": 3,
    "explanation": "Concentration exposes earnings to changes affecting that commodity.",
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
      "Social and Economic Development",
      "Trade"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-37",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Employment",
    "questionText": "What distinguishes underemployment from unemployment?",
    "options": [
      "Underemployed people have work but may lack sufficient hours or full use of skills.",
      "Underemployed people are always entirely without work.",
      "Unemployed people necessarily work excessive hours.",
      "Both terms apply only to people outside the labour force."
    ],
    "correctIndex": 0,
    "explanation": "Underemployment concerns inadequate employment, while unemployment concerns being without work and seeking or available for it under standard definitions.",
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
      "Social and Economic Development",
      "Employment"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-38",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Technology",
    "questionText": "Why should a business back up digital records regularly?",
    "options": [
      "To make access controls unnecessary",
      "To reduce the risk of permanent data loss",
      "To guarantee the accuracy of all original entries",
      "To prevent all hardware faults"
    ],
    "correctIndex": 1,
    "explanation": "Backups support recovery after loss or damage.",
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
      "Social and Economic Development",
      "Technology"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-39",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Public services",
    "questionText": "Which example best illustrates preventive rather than curative healthcare?",
    "options": [
      "Treatment of an existing fracture",
      "Surgery to repair a damaged organ",
      "A vaccination campaign",
      "Prescribing medicine for a diagnosed infection"
    ],
    "correctIndex": 2,
    "explanation": "Vaccination aims to prevent disease or severe outcomes before illness.",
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
      "Social and Economic Development",
      "Public services"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-mcq-40",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Development indicators",
    "questionText": "Which indicator directly measures deaths among infants relative to live births?",
    "options": [
      "Literacy rate",
      "Labour participation rate",
      "Population density",
      "Infant mortality rate"
    ],
    "correctIndex": 3,
    "explanation": "Infant mortality is commonly expressed as deaths before age one per thousand live births.",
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
      "Social and Economic Development",
      "Development indicators"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-1",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Personal development",
    "questionText": "Explain three ways a learner can respond constructively to repeated academic setbacks.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Analyse errors and identify specific weak areas. (2)",
      "Seek feedback or appropriate assistance. (2)",
      "Set manageable improvement goals and revise study strategies. (2)"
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
      "The Environment",
      "Personal development"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-2",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Family welfare",
    "questionText": "Explain three ways households can improve communication when members disagree about shared responsibilities.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Use respectful listening and allow each member to explain concerns. (2)",
      "Clarify expectations and agree on a fair division of duties. (2)",
      "Review the agreement and seek neutral assistance when necessary. (2)"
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
      "The Environment",
      "Family welfare"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-3",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Culture",
    "questionText": "Explain two positive and two potentially negative effects of cultural exchange, with relevant examples.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Positive: sharing skills or ideas and improving cross-cultural understanding; two explained examples. (4)",
      "Potential negative: marginalisation of local languages or erosion of practices where exchange is unequal; two explained examples without assuming all change is harmful. (4)"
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
      "The Environment",
      "Culture"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-4",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Health and sanitation",
    "questionText": "A school has inadequate handwashing facilities. Explain three possible consequences and three feasible improvements.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 9,
    "markingGuide": [
      "Consequences include increased risk of infection, absenteeism and poor hygiene habits; any three developed points. (3)",
      "Provide accessible water and soap, maintain facilities and teach appropriate handwashing practices; three explained measures. (6)"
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
      "The Environment",
      "Health and sanitation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-5",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Population",
    "questionText": "Explain three reasons accurate age-disaggregated population data are important to a district planning authority.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Estimating the number of school places required. (2)",
      "Planning health services for different age groups. (2)",
      "Anticipating labour-market needs and support for dependants. (2)"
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
      "The Environment",
      "Population"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-6",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "The Environment",
    "curriculumSubStrand": "Climate and livelihoods",
    "questionText": "Explain three measures that can help smallholder farmers adapt to increasingly variable rainfall.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Select crops or varieties suited to local conditions. (2)",
      "Use soil moisture conservation and appropriate water harvesting or irrigation. (2)",
      "Use reliable seasonal forecasts to guide planting decisions. (2)"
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
      "The Environment",
      "Climate and livelihoods"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-7",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Constitution",
    "questionText": "Explain three reasons a constitution places limits on the powers of public officials.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Prevents arbitrary use of authority. (2)",
      "Protects fundamental rights through enforceable rules. (2)",
      "Clarifies responsibilities and provides mechanisms for oversight. (2)"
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
      "Governance, Politics and Stability",
      "Constitution"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-8",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Electoral participation",
    "questionText": "Explain three ways eligible citizens can contribute to peaceful elections before polling day.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Check registration and understand voting procedures. (2)",
      "Evaluate policies and information using reliable evidence. (2)",
      "Avoid intimidation or misinformation and promote respectful discussion. (2)"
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
      "Governance, Politics and Stability",
      "Electoral participation"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-9",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Public ethics",
    "questionText": "Explain three possible consequences of bribery in public service delivery and three measures to reduce it.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 12,
    "markingGuide": [
      "Consequences: unequal access, higher costs or reduced trust and inefficient allocation; three explained consequences. (6)",
      "Measures: clear service standards and fees, confidential reporting with fair investigation, and transparent oversight; three explained measures. (6)"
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
      "Governance, Politics and Stability",
      "Public ethics"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-10",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Conflict prevention",
    "questionText": "Two neighbouring villages disagree over access to a water source. Propose a four-stage peaceful resolution process.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Gather information about needs and existing arrangements. (2)",
      "Invite legitimate representatives to dialogue with a neutral facilitator. (2)",
      "Agree on fair, feasible access rules respecting applicable rights and law. (2)",
      "Record and monitor the agreement and provide a channel for resolving future disputes. (2)"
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
      "Governance, Politics and Stability",
      "Conflict prevention"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-11",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Governance, Politics and Stability",
    "curriculumSubStrand": "Inclusive governance",
    "questionText": "Explain three ways public authorities can make consultation accessible to groups often excluded from decision-making.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Provide information in accessible formats and relevant languages. (2)",
      "Choose suitable venues, times and remote or written participation options. (2)",
      "Actively seek underrepresented perspectives and explain how submissions were considered. (2)"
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
      "Governance, Politics and Stability",
      "Inclusive governance"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-12",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Scarcity and choice",
    "questionText": "A school has funds to repair a roof or buy new computers but cannot afford both. Explain opportunity cost and suggest three criteria for prioritising the expenditure.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 8,
    "markingGuide": [
      "Opportunity cost is the benefit of the next-best option forgone. (2)",
      "Consider safety and urgency of roof repairs. (2)",
      "Compare expected educational benefits and number of learners affected. (2)",
      "Consider long-term costs, available alternatives and financial feasibility. (2)"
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
      "Social and Economic Development",
      "Scarcity and choice"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-13",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Entrepreneurship",
    "questionText": "Explain three reasons accurate stock records are important in a small retail enterprise.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "They help identify products needing replenishment. (2)",
      "They help detect stock losses or recording errors. (2)",
      "They support purchasing and cash-flow decisions by showing inventory levels. (2)"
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
      "Social and Economic Development",
      "Entrepreneurship"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-14",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Trade",
    "questionText": "Explain three ways domestic processing of agricultural commodities can contribute to economic development.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 6,
    "markingGuide": [
      "Can increase value added and export earnings. (2)",
      "Creates employment in processing, packaging and related services. (2)",
      "Can support supply chains and reduce dependence on exports of raw commodities. (2)"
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
      "Social and Economic Development",
      "Trade"
    ]
  },
  {
    "questionId": "exam-wassce-social-studies-dec9-batch3-written-15",
    "courseSlug": "exam-wassce-social-studies",
    "topicId": "wassce-social-studies",
    "topicLabel": "Social Studies",
    "curriculumStrand": "Social and Economic Development",
    "curriculumSubStrand": "Digital economy",
    "questionText": "Explain three opportunities and two challenges that digital payment systems may create for small businesses.",
    "options": [],
    "correctIndex": -1,
    "explanation": "Compare your response with the marking guide; equivalent valid explanations are accepted.",
    "maxMarks": 10,
    "markingGuide": [
      "Opportunities: convenient transactions, better transaction records and access to remote customers; three developed points. (6)",
      "Challenges: fraud or cybersecurity risks, connectivity problems or transaction fees; two developed points. (4)"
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
      "Social and Economic Development",
      "Digital economy"
    ]
  }
] satisfies TechBankQuestion[]));
