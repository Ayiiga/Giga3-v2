import type { ExamPracticeQuestion } from "./types";

const psc = "https://psc.gov.gh/wp-content/uploads/2022/01/HR-POLICY-FRAMEWORK-MANUAL.pdf";
const act = "https://ghalii.org/akn/gh/act/2020/1049/eng%402020-10-27/source.pdf";
const agreement = "https://ghanateachers.com/news-media/downloads/category/4-general-files?download=12%3Acollective-agreement-for-teaching-staff-in-the-g-e-s#page=16";

type ChallengeQuestion = ExamPracticeQuestion & {
  source: { label: string; href: string };
};

export const AD_II_ADMINISTRATION_QUESTIONS: ChallengeQuestion[] = [
  {
    id: "ad-ii-admin-01",
    topic: "GES administration",
    stem: "A District Director delegates a GES attendance initiative to a directorate officer. The officer misses two reporting deadlines. Who retains ultimate responsibility for the delegated function?",
    options: {
      A: "The officer who received the delegation",
      B: "The District Director of Education",
      C: "The Regional Director of Education",
      D: "The District Education Oversight Committee",
    },
    correct: "B",
    explanation: "The District Director can assign the work to another officer, but remains ultimately responsible for its performance under section 30(5).",
    source: { label: "Pre-Tertiary Education Act, 2020 (Act 1049), section 30(5)", href: act + "#page=14" },
  },
  {
    id: "ad-ii-admin-02",
    topic: "Notching and promotion",
    stem: "A teacher moves from Step 3 to Step 4 on the same salary scale. Her substantive rank remains Principal Superintendent. How should HR classify the change?",
    options: {
      A: "Promotion to a higher substantive rank",
      B: "Conversion to a different class of posts",
      C: "General adjustment of the salary scale",
      D: "Salary increment by one notch within the existing grade",
    },
    correct: "D",
    explanation: "A notch is a salary step. Moving up one step raises pay within the same grade. Promotion is advancement to a higher position or grade.",
    source: { label: "GES teaching staff collective agreement, section 14", href: agreement },
  },
  {
    id: "ad-ii-admin-03",
    topic: "Secondment",
    stem: "A JHS teacher is formally seconded to a public agency for a literacy programme. The agency opens a higher-grade vacancy. Under the PSC framework, where should the teacher be considered for promotion while seconded?",
    options: {
      A: "At the host agency, because it supervises the daily work",
      B: "At whichever organisation declares a vacancy first",
      C: "At GES, the parent organisation",
      D: "At GES, once the teacher returns from secondment",
    },
    correct: "C",
    explanation: "The teacher remains attached to the parent organisation. GES can consider the teacher for promotion during the secondment. The host's daily supervision does not confer promotion rights there.",
    source: { label: "Public Services Commission HR Manual, section 4.19.3(b)", href: psc + "#page=42" },
  },
  {
    id: "ad-ii-admin-04",
    topic: "Release",
    stem: "During the 2026 GES inter-regional reposting exercise, a teacher receives an assurance letter from the receiving region. She requests release before Headquarters issues her reposting letter. When may the current station release her?",
    options: {
      A: "After the Director-General approves and issues the official reposting letter",
      B: "After the receiving district confirms the vacancy in writing",
      C: "After the current district forwards the application to Headquarters",
      D: "Once the receiving region's assurance reaches the current region",
    },
    correct: "A",
    explanation: "The circular for this exercise required approval and an official reposting letter before release. Assurance supports the application and does not authorise the teacher to leave the current station.",
    source: {
      label: "GES reposting circular of 3 June 2026 (reproduced by GH Educate)",
      href: "https://gheducate.com/wp-content/uploads/TRANSFERS-OFFICIAL-LETTER.pdf",
    },
  },
  {
    id: "ad-ii-admin-05",
    topic: "Transfer",
    stem: "A GES officer moves permanently to another public agency through an approved inter-service transfer. Which feature distinguishes the completed transfer from secondment under the PSC framework?",
    options: {
      A: "The receiving organisation assigns the officer's day-to-day duties",
      B: "The officer's employment relationship with GES ends and the appointing authority changes",
      C: "Both organisations agree to the move",
      D: "The receiving organisation fills an existing vacancy",
    },
    correct: "B",
    explanation: "A completed transfer to approved employment changes the appointing authority and ends the employment relationship with the parent organisation. A secondee keeps that relationship while working temporarily with the host.",
    source: { label: "Public Services Commission HR Manual, sections 4.18.2 and 4.19.2", href: psc + "#page=41" },
  },
  {
    id: "ad-ii-admin-06",
    topic: "Salary administration",
    stem: "A teacher who officially left a management unit still appears on its monthly salary voucher. The validator is unsure whether the receiving unit has updated its records. What should the validator do before the final payroll run?",
    options: {
      A: "Certify the entry since the teacher remains a GES employee",
      B: "Certify the entry because it appeared on last month's approved payroll",
      C: "Check the movement records and flag the discrepancy for correction during validation",
      D: "Ask the receiving unit to resolve the discrepancy after payroll closes",
    },
    correct: "C",
    explanation: "Personnel records must be up to date and vouchers validated before payroll runs. Verify the movement and report the mismatch through payroll validation so it can be corrected without assuming the teacher has left GES.",
    source: {
      label: "Public Financial Management Regulations, 2019 (L.I. 2378), regulation 90",
      href: "https://www.siga.gov.gh/?jet_download=65588f820209012730af32de3bd1eae91a5d4d47#page=51",
    },
  },
  {
    id: "ad-ii-admin-07",
    topic: "Notching and promotion",
    stem: "A teacher is formally promoted to AD II. The first payslip after the promotion still shows the former grade, though basic pay has increased by one notch. What should HR check first?",
    options: {
      A: "Whether the percentage increase exceeds the amount of an ordinary notch",
      B: "Whether the teacher has spent a full year on the new notch",
      C: "Whether the school has already assigned day-to-day duties at the AD II level",
      D: "Whether payroll applied the authorised grade, salary placement and effective date",
    },
    correct: "D",
    explanation: "The payslip must reflect the authorised placement from the applicable effective date. A step increase on the former grade can coexist with a promotion that payroll has yet to implement.",
    source: { label: "GES teaching staff collective agreement, sections 13.3–13.4", href: agreement },
  },
  {
    id: "ad-ii-admin-08",
    topic: "Secondment",
    stem: "An officer on secondment already receives an allowance from GES. The host agency proposes paying an allowance for the same purpose under a different payroll label. How should HR apply the PSC framework?",
    options: {
      A: "Allow both payments since their payroll labels differ",
      B: "Allow a host allowance only if it does not duplicate an allowance paid by GES",
      C: "End the GES allowance and substitute the equivalent host allowance",
      D: "Move the officer's salary and allowances to the host payroll before deciding",
    },
    correct: "B",
    explanation: "The parent organisation continues to pay salary and allowances under the PSC framework. A host allowance can be paid only if it does not duplicate an allowance already received from the parent organisation.",
    source: { label: "Public Services Commission HR Manual, section 4.19.3(a)", href: psc + "#page=42" },
  },
  {
    id: "ad-ii-admin-09",
    topic: "GES administration",
    stem: "Three District Education Directorates in one region implement the same GES directive inconsistently. Which body does Act 1049 expressly assign to coordinate the activities of those district directorates?",
    options: {
      A: "The Regional Education Directorate",
      B: "The District Assembly in the regional capital",
      C: "The District Education Oversight Committee in the largest district",
      D: "The District Education Directorate that implemented the directive first",
    },
    correct: "A",
    explanation: "Section 26(2)(b) assigns coordination of District Education Directorates to the Regional Education Directorate. District Directors lead implementation and administration within their districts.",
    source: { label: "Pre-Tertiary Education Act, 2020 (Act 1049), sections 26 and 30", href: act + "#page=14" },
  },
  {
    id: "ad-ii-admin-10",
    topic: "Salary administration",
    stem: "Personnel records confirm that a teacher was placed on a salary point below the one approved for six months. The substantive grade is correct. What remedy does the teaching staff collective agreement provide?",
    options: {
      A: "Apply the correct salary point prospectively from the next anniversary",
      B: "Treat the six months as qualifying service towards earlier promotion",
      C: "Correct the placement and pay any arrears due",
      D: "Compensate the teacher with an additional notch at the next increment date",
    },
    correct: "C",
    explanation: "Section 13.4 requires GES to correct an improper salary placement and pay arrears due. Here the problem is the salary point, so the existing substantive grade is the basis for the correction.",
    source: { label: "GES teaching staff collective agreement, section 13.4", href: agreement },
  },
];
