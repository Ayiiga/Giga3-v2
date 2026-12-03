const site = "https://www.giga3ai.com";

export const exams = {
  bece: {
    title: "BECE",
    url: `${site}/gigalearn/exam/bece/`,
    questions: [
      {
        id: "bece-english-1",
        subject: "English",
        prompt: "Choose the correct verb: Every Saturday, Esi and her brother ___ their grandmother.",
        options: ["visits", "visit", "visiting", "was visiting"],
        answer: 1,
        explanation: "The compound subject ‘Esi and her brother’ takes the plural present-tense form ‘visit’.",
      },
      {
        id: "bece-maths-1",
        subject: "Mathematics",
        prompt: "A shopper spends GH₵24 out of GH₵60. What percentage of the money was spent?",
        options: ["24%", "36%", "40%", "60%"],
        answer: 2,
        explanation: "Divide 24 by 60 and multiply by 100. The answer is 40%.",
      },
    ],
  },
  wassce: {
    title: "WASSCE",
    url: `${site}/gigalearn/exam/wassce/`,
    questions: [
      {
        id: "wassce-maths-1",
        subject: "Core Mathematics",
        prompt: "The first term of an arithmetic sequence is 7 and its common difference is 4. What is the 12th term?",
        options: ["44", "51", "55", "63"],
        answer: 1,
        explanation: "There are 11 differences between the first and twelfth terms: 7 + 11 × 4 = 51.",
      },
      {
        id: "wassce-english-1",
        subject: "English",
        prompt: "Choose the sentence in which the introductory phrase correctly modifies the subject.",
        options: [
          "After reading the report, Ama corrected the figures.",
          "After reading the report, the figures were corrected.",
          "After reading the report, the deadline seemed close.",
          "After reading the report, the figures confused Ama.",
        ],
        answer: 0,
        explanation: "Ama is the person who read the report, and she is the subject immediately after the introductory phrase.",
      },
    ],
  },
  "teacher-promotion": {
    title: "Teacher Promotion",
    url: `${site}/gigalearn/exam/promotion/`,
    questions: [
      {
        id: "promotion-assessment-1",
        subject: "Classroom assessment",
        prompt: "An exit ticket shows most pupils share the same misunderstanding. What is the most helpful first response?",
        options: ["Move on and keep the planned schedule", "Use a new example to address the misunderstanding, then check again", "Repeat the test without feedback", "Record the marks as final"],
        answer: 1,
        explanation: "Formative assessment informs teaching. Address the common misunderstanding and check whether it has been resolved.",
      },
      {
        id: "promotion-lesson-planning-1",
        subject: "Lesson planning",
        prompt: "Which learning objective is easiest to assess at the end of a lesson?",
        options: ["Understand science", "Appreciate the topic", "Identify two differences between solids and liquids", "Enjoy class activities"],
        answer: 2,
        explanation: "Identifying two differences specifies an observable outcome and a clear criterion.",
      },
    ],
  },
};

export const learning = {
  academy: {
    title: "GigaLearn Academy Course Catalogue",
    url: `${site}/gigalearn/academy/courses/`,
    workspaceUrl: `${site}/gigalearn/academy/`,
    description: "Browse course outlines and practical projects, or open the Academy to continue learning on Giga3 AI.",
    studyTip: "Choose a course and set one small project milestone for the week.",
  },
  "exam-practice": {
    title: "GigaLearn Exam Practice",
    url: `${site}/gigalearn/exam/`,
    description: "Open the GigaLearn practice hub for BECE, WASSCE, and Teacher Promotion.",
    studyTip: "Choose one subject and review the explanations for any questions you miss.",
  },
  "teaching-materials": {
    title: "GigaLearn Learning Aids & Practical Resources",
    url: `${site}/gigalearn/resources/`,
    description: "Browse JHS and SHS teaching materials, laboratory apparatus and practical guides.",
    studyTip: "Pick one apparatus or diagram and identify it from memory before checking the material.",
  },
  learn: {
    title: "GigaLearn",
    url: `${site}/gigalearn/`,
    description: "Start with GigaLearn lessons and structured study support for JHS and SHS.",
    studyTip: "Pick one topic and explain what you learned in your own words before trying a practice question.",
  },
  awards: {
    title: "GigaSocial Awards",
    url: `${site}/gigasocial/awards/`,
    guideUrl: `${site}/blog/gigasocial-awards-nomination-voting-guide/`,
    description: "Check the official awards page for the current season, eligibility, nominations and voting rules.",
  },
  blog: {
    title: "Giga3 AI Blog",
    url: `${site}/blog/`,
    description: "Browse Giga3 AI articles on education, AI, technology and creator opportunities.",
  },
};
