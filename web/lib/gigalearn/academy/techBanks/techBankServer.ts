import { expandedExamItems } from "../../examPractice/expandedExamItems";
import { beceDecemberPractice } from "../../examPractice/beceDecemberPractice";
import { beceCoreBatch2 } from "../../examPractice/beceCoreBatch2";
import { beceBatch3 } from "../../examPractice/beceBatch3";
import { beceBatch4 } from "../../examPractice/beceBatch4";
import { beceBatch5 } from "../../examPractice/beceBatch5";
import { beceBatch6 } from "../../examPractice/beceBatch6";
import { beceBatch7 } from "../../examPractice/beceBatch7";
import { beceBatch8 } from "../../examPractice/beceBatch8";
import { beceBatch9 } from "../../examPractice/beceBatch9";
import { beceBatch10 } from "../../examPractice/beceBatch10";
import { beceBatch11 } from "../../examPractice/beceBatch11";
import { beceBatch12 } from "../../examPractice/beceBatch12";
import { beceBatch13Math } from "../../examPractice/beceBatch13Math";
import { beceBatch13Science } from "../../examPractice/beceBatch13Science";
import { beceBatch13English } from "../../examPractice/beceBatch13English";
import { beceBatch13Social } from "../../examPractice/beceBatch13Social";
import { beceBatch13Rme } from "../../examPractice/beceBatch13Rme";
import { beceBatch13Computing } from "../../examPractice/beceBatch13Computing";
import { beceBatch13Career } from "../../examPractice/beceBatch13Career";
import { beceBatch13Creative } from "../../examPractice/beceBatch13Creative";
import { beceBatch14Math } from "../../examPractice/beceBatch14Math";
import { beceBatch14Science } from "../../examPractice/beceBatch14Science";
import { beceBatch14English } from "../../examPractice/beceBatch14English";
import { beceBatch14Social } from "../../examPractice/beceBatch14Social";
import { beceBatch14Rme } from "../../examPractice/beceBatch14Rme";
import { beceBatch14Computing } from "../../examPractice/beceBatch14Computing";
import { beceBatch14Career } from "../../examPractice/beceBatch14Career";
import { beceBatch14Creative } from "../../examPractice/beceBatch14Creative";
import { beceBatch15 } from "../../examPractice/beceBatch15";
import { beceBatch16 } from "../../examPractice/beceBatch16";
import { wassceOriginalItems } from "../../examPractice/wassceOriginalItems";
import { beceScienceReviewed } from "../../examPractice/beceScienceReviewed";
import { normalizeExamQuestionStem, selectQualityExamQuestions } from "../../examPractice/examQuestionQuality";
/**
 * Server-only Technology Learning Hub bank loader.
 * Import from Convex (or Node tests) — do not import from client components.
 */
import type {
  TechBankQuestion,
  TechPracticeMode,
  TechPublicQuestion,
} from "@/lib/gigalearn/academy/techBanks/techBankTypes";
import aiMl from "@/lib/gigalearn/academy/techBanks/ai-ml.json";
import otherDigital from "@/lib/gigalearn/academy/techBanks/other-digital.json";
import robotics from "@/lib/gigalearn/academy/techBanks/robotics.json";
import websitePwa from "@/lib/gigalearn/academy/techBanks/website-pwa.json";
import becePrep from "@/lib/gigalearn/examPractice/banks/bece-prep.json";
import teacherPromotion from "@/lib/gigalearn/examPractice/banks/teacher-promotion.json";
import adIi from "@/lib/gigalearn/examPractice/banks/ad-ii.json";
import adI from "@/lib/gigalearn/examPractice/banks/ad-i.json";
import deputyDirector from "@/lib/gigalearn/examPractice/banks/deputy-director.json";
import directorIi from "@/lib/gigalearn/examPractice/banks/director-ii.json";
import directorI from "@/lib/gigalearn/examPractice/banks/director-i.json";
import wassceEnglish from "@/lib/gigalearn/examPractice/banks/wassce-english.json";
import wassceCoreMathematics from "@/lib/gigalearn/examPractice/banks/wassce-core-mathematics.json";
import wassceIntegratedScience from "@/lib/gigalearn/examPractice/banks/wassce-integrated-science.json";
import wassceSocialStudies from "@/lib/gigalearn/examPractice/banks/wassce-social-studies.json";
import {
  isExamPracticeCourseSlug,
  isOpenExamPracticeCourseSlug,
  maxPracticeQuestionCount,
} from "@/lib/gigalearn/examPractice/practiceLimits";
import {
  buildOptionPermutation,
  createSeededRng,
  displayCorrectIndex,
  fisherYatesShuffleInPlace,
  toOriginalOptionIndex,
} from "@/lib/gigalearn/examPractice/optionShuffle";
import {
  sanitizePracticeExplanation,
  sanitizePracticeStem,
} from "@/lib/gigalearn/examPractice/sanitizePracticeStem";

type BankFile = {
  bankId: string;
  courseSlug: string;
  title: string;
  sourceDocument: string;
  questions: TechBankQuestion[];
};

const BANKS: Record<string, BankFile> = {
  [websitePwa.courseSlug]: websitePwa as BankFile,
  [robotics.courseSlug]: robotics as BankFile,
  [otherDigital.courseSlug]: otherDigital as BankFile,
  [aiMl.courseSlug]: aiMl as BankFile,
  [becePrep.courseSlug]: { ...(becePrep as BankFile), questions: [...(becePrep as BankFile).questions, ...beceScienceReviewed, ...expandedExamItems.filter((q) => q.courseSlug === becePrep.courseSlug), ...beceDecemberPractice, ...beceCoreBatch2, ...beceBatch3, ...beceBatch4, ...beceBatch5, ...beceBatch6, ...beceBatch7, ...beceBatch8, ...beceBatch9, ...beceBatch10, ...beceBatch11, ...beceBatch12, ...beceBatch13Math, ...beceBatch13Science, ...beceBatch13English, ...beceBatch13Social, ...beceBatch13Rme, ...beceBatch13Computing, ...beceBatch13Career, ...beceBatch13Creative, ...beceBatch14Math, ...beceBatch14Science, ...beceBatch14English, ...beceBatch14Social, ...beceBatch14Rme, ...beceBatch14Computing, ...beceBatch14Career, ...beceBatch14Creative, ...beceBatch15, ...beceBatch16] },
  [teacherPromotion.courseSlug]: teacherPromotion as BankFile,
  [adIi.courseSlug]: adIi as BankFile,
  [adI.courseSlug]: adI as BankFile,
  [deputyDirector.courseSlug]: deputyDirector as BankFile,
  [directorIi.courseSlug]: directorIi as BankFile,
  [directorI.courseSlug]: directorI as BankFile,
  [wassceEnglish.courseSlug]: {
    ...(wassceEnglish as BankFile),
    questions: [...expandedExamItems.filter((q) => q.courseSlug === wassceEnglish.courseSlug), ...wassceOriginalItems.filter((q) => q.courseSlug === wassceEnglish.courseSlug), ...(wassceEnglish as BankFile).questions],
  },
  [wassceCoreMathematics.courseSlug]: {
    ...(wassceCoreMathematics as BankFile),
    questions: [...expandedExamItems.filter((q) => q.courseSlug === wassceCoreMathematics.courseSlug), ...wassceOriginalItems.filter((q) => q.courseSlug === wassceCoreMathematics.courseSlug), ...(wassceCoreMathematics as BankFile).questions],
  },
  [wassceIntegratedScience.courseSlug]: {
    ...(wassceIntegratedScience as BankFile),
    questions: [...expandedExamItems.filter((q) => q.courseSlug === wassceIntegratedScience.courseSlug), ...wassceOriginalItems.filter((q) => q.courseSlug === wassceIntegratedScience.courseSlug), ...(wassceIntegratedScience as BankFile).questions],
  },
  [wassceSocialStudies.courseSlug]: {
    ...(wassceSocialStudies as BankFile),
    questions: [...expandedExamItems.filter((q) => q.courseSlug === wassceSocialStudies.courseSlug), ...wassceOriginalItems.filter((q) => q.courseSlug === wassceSocialStudies.courseSlug), ...(wassceSocialStudies as BankFile).questions],
  },
};

/** Exam practice can score against published practice keys before editorial verification. */
const INCLUDE_PENDING_SLUGS = new Set([
  "exam-bece-prep",
  "exam-teacher-promotion",
  "exam-ad-ii",
  "exam-ad-i",
  "exam-deputy-director",
  "exam-director-ii",
  "exam-director-i",
  "exam-wassce-english",
  "exam-wassce-core-mathematics",
  "exam-wassce-integrated-science",
  "exam-wassce-social-studies",
]);

/**
 * Free callers only receive items tagged free (or legacy items with no accessTier).
 * Premium entitlement unlocks free + premium items. Never expose premium stems
 * to free sessions via selection.
 */
export function isTechQuestionAccessible(
  q: TechBankQuestion,
  premiumAccess: boolean
): boolean {
  if (premiumAccess) return true;
  const tiers = q.accessTier;
  if (!tiers || tiers.length === 0) return true;
  return tiers.includes("free");
}

export function listLoadedTechBankSlugs(): string[] {
  return Object.keys(BANKS);
}

export function getTechBankQuestions(
  courseSlug: string,
  opts?: {
    approvedOnly?: boolean;
    topicId?: string;
    includePending?: boolean;
    /** Historical sessions need their original question and answer mapping. */
    forExistingSession?: boolean;
    /** When true, drop premium-only items (backend entitlement gate). */
    freeTierOnly?: boolean;
    /** Filter to MCQ or True/False only. */
    questionType?: "mcq" | "true_false" | "structured";
  }
): TechBankQuestion[] {
  const slug = courseSlug.trim().toLowerCase();
  const bank = BANKS[slug];
  if (!bank) return [];
  // Defence in depth: a subject session may only draw questions whose
  // embedded courseSlug matches the selected course. This prevents a malformed
  // imported bank from mixing English, Mathematics, or another subject.
  let rows = bank.questions.filter(
    (q) =>
      typeof q.courseSlug === "string" &&
      q.courseSlug.trim().toLowerCase() === slug
  );
  // Retired / draft items stay in JSON for recovery but never enter practice pools.
  rows = rows.filter((q) => {
    const pub = q.publicationStatus;
    return (pub == null || pub === "published_practice") &&
      (opts?.approvedOnly === false || opts?.forExistingSession || !q.tags?.includes("editorial_hold"));
  });
  const includePending = opts?.includePending ?? INCLUDE_PENDING_SLUGS.has(slug);
  if (opts?.approvedOnly === false) {
    // all statuses except rejected
    rows = rows.filter((q) => q.reviewStatus !== "rejected");
  } else if (includePending) {
    rows = rows.filter(
      (q) => q.reviewStatus === "approved" || q.reviewStatus === "pending_review"
    );
  } else {
    rows = rows.filter((q) => q.reviewStatus === "approved");
  }
  if (opts?.topicId) {
    rows = rows.filter((q) => q.topicId === opts.topicId);
  }
  if (opts?.questionType) {
    rows = rows.filter((q) => (q.questionType || "mcq") === opts.questionType);
  }
  if (opts?.freeTierOnly) {
    rows = rows.filter((q) => isTechQuestionAccessible(q, false));
  }
  if (!opts?.forExistingSession && (slug === "exam-bece-prep" || slug.startsWith("exam-wassce-"))) {
    return selectQualityExamQuestions(rows);
  }
  return rows;
}

export function getTechBankQuestionById(
  courseSlug: string,
  questionId: string
): TechBankQuestion | undefined {
  const slug = courseSlug.trim().toLowerCase();
  return getTechBankQuestions(slug, { approvedOnly: false, forExistingSession: true }).find(
    (q) =>
      typeof q.courseSlug === "string" &&
      q.courseSlug.trim().toLowerCase() === slug &&
      q.questionId === questionId
  );
}

export function toPublicTechQuestion(q: TechBankQuestion): TechPublicQuestion {
  return {
    questionId: q.questionId,
    topicId: q.topicId,
    topicLabel: q.topicLabel,
    questionText: sanitizePracticeStem(normalizeExamQuestionStem(q).questionText).replace(/GH■/g, "GH₵"),
    curriculumStrand: q.curriculumStrand,
    curriculumSubStrand: q.curriculumSubStrand,
    options: q.options,
    difficulty: q.difficulty,
    sourceQuestionNumber: q.sourceQuestionNumber,
    reviewStatus: q.reviewStatus,
    questionType: q.questionType,
    maxMarks: q.questionType === "structured" ? q.maxMarks ?? 0 : undefined,
  };
}

/** True/False options stay in fixed True→False order (no Fisher–Yates). */
export function isTrueFalseQuestion(q: {
  questionType?: string;
  options?: readonly string[];
}): boolean {
  if (q.questionType === "true_false") return true;
  if (!q.options || q.options.length !== 2) return false;
  const [a, b] = q.options.map((o) => (o || "").trim().toLowerCase());
  return a === "true" && b === "false";
}

function mulberry32(seed: number): () => number {
  return createSeededRng(seed);
}

function shuffleInPlace<T>(arr: T[], rand: () => number): T[] {
  return fisherYatesShuffleInPlace(arr, rand);
}

/** displayIndex → originalIndex for each question in a practice session. */
export type OptionPermutationMap = Record<string, number[]>;

export function buildSessionOptionPermutations(
  questions: Array<{
    questionId: string;
    options: string[];
    questionType?: string;
  }>,
  seed: number
): OptionPermutationMap {
  const rand = createSeededRng(seed ^ 0x9e3779b9);
  const out: OptionPermutationMap = {};
  for (const q of questions) {
    // Never shuffle True/False — presentation must stay [TRUE] [FALSE].
    if (q.questionType === "structured") {
      out[q.questionId] = [];
      continue;
    }
    if (isTrueFalseQuestion(q)) {
      out[q.questionId] = q.options.map((_, i) => i);
      continue;
    }
    out[q.questionId] = buildOptionPermutation(q.options.length, rand);
  }
  return out;
}

export function presentTechQuestion(
  q: TechBankQuestion,
  permutation?: number[]
): TechPublicQuestion {
  const publicQ = toPublicTechQuestion(q);
  if (!permutation || permutation.length !== q.options.length) return publicQ;
  return {
    ...publicQ,
    options: permutation.map((original) => q.options[original] ?? ""),
  };
}

/** Display-order option notes — never sent before feedback is authorized. */
export function presentOptionExplanations(
  q: TechBankQuestion | null | undefined,
  permutation?: number[]
): string[] | undefined {
  if (!q?.optionExplanations?.length) return undefined;
  if (q.optionExplanations.length !== q.options.length) return undefined;
  const order =
    permutation && permutation.length === q.options.length
      ? permutation
      : q.options.map((_, i) => i);
  return order.map((original) =>
    sanitizePracticeExplanation(q.optionExplanations?.[original] ?? "")
  );
}

export function selectTechQuestionIds(args: {
  courseSlug: string;
  mode: TechPracticeMode;
  topicId?: string;
  count: number;
  seed: number;
  revisionQuestionIds?: string[];
  seenQuestionIds?: ReadonlySet<string>;
  /** When false, exclude premium-only items from the selection pool. */
  premiumAccess?: boolean;
  /** Optional question-format filter for type-specific practice. */
  questionType?: "mcq" | "true_false" | "structured";
}): string[] {
  const isExam = isExamPracticeCourseSlug(args.courseSlug);
  const hardMax = maxPracticeQuestionCount({
    courseSlug: args.courseSlug,
    premiumAccess: args.premiumAccess !== false,
  });
  const count = Math.max(1, Math.min(hardMax, Math.floor(args.count)));
  const rand = mulberry32(args.seed);
  const freeTierOnly = args.premiumAccess === false && !isOpenExamPracticeCourseSlug(args.courseSlug);

  if (args.mode === "revision" && args.revisionQuestionIds?.length) {
    const allowed = new Set(
      getTechBankQuestions(args.courseSlug, {
        approvedOnly: true,
        freeTierOnly,
        // Keep BECE subject selection even when revising previously missed items.
        topicId: isExam && args.topicId ? args.topicId : undefined,
        questionType: args.questionType,
      }).map((q) => q.questionId)
    );
    const ids = args.revisionQuestionIds.filter((id) => allowed.has(id));
    shuffleInPlace(ids, rand);
    return ids.slice(0, count);
  }

  let pool = getTechBankQuestions(args.courseSlug, {
    approvedOnly: true,
    // An explicit topic on an exam course represents the selected subject
    // and must apply in Practice, Timed, Learn, Random, and Topic modes.
    topicId: isExam && args.topicId ? args.topicId : args.mode === "topic" || args.mode === "challenge" ? args.topicId : undefined,
    freeTierOnly,
    questionType: args.questionType,
  });

  if (args.mode === "challenge") {
    pool = pool.filter(
      (q) =>
        /case study|applied|prototype|deployment|responsible|safety/i.test(q.questionText) ||
        q.difficulty !== "beginner"
    );
    if (pool.length < count) {
      pool = getTechBankQuestions(args.courseSlug, {
        approvedOnly: true,
        topicId: args.topicId,
        freeTierOnly,
        questionType: args.questionType,
      });
    }
  }

  const ids = pool.map((q) => q.questionId);
  shuffleInPlace(ids, rand);
  const unseen = args.seenQuestionIds
    ? ids.filter((id) => !args.seenQuestionIds?.has(id))
    : ids;
  // Finish the unseen pool before starting a review set.
  return (unseen.length > 0 ? unseen : ids).slice(0, count);
}

export function hasPracticeAnswerKey(question: TechBankQuestion): boolean {
  return Number.isInteger(question.correctIndex) &&
    Boolean(question.options[question.correctIndex]?.trim());
}

export function scoresAgainstPracticeKey(question: TechBankQuestion): boolean {
  return hasPracticeAnswerKey(question) && (
    question.reviewStatus === "approved" || (
      question.reviewStatus === "pending_review" &&
      isExamPracticeCourseSlug(question.courseSlug) &&
      !question.tags?.includes("editorial_hold")
    )
  );
}

export function gradeTechAnswers(args: {
  courseSlug: string;
  questionIds: string[];
  /** Display indices as chosen by the learner (after option shuffle). */
  answers: Record<string, number | string>;
  /** Optional display→original permutations stored on the session. */
  optionPermutations?: OptionPermutationMap;
}): {
  score: number;
  maxScore: number;
  percent: number;
  results: Array<{
    questionId: string;
    selectedIndex: number | null;
    writtenAnswer?: string | null;
    markingGuide?: string[];
    maxMarks?: number;
    requiresSelfAssessment?: boolean;
    correctIndex: number;
    correct: boolean;
    explanation: string;
    questionText: string;
    options: string[];
    /** Display-order notes parallel to `options` (when available). */
    optionExplanations?: string[];
    provisional?: boolean;
    /** Matched the provisional key — never treated as a verified correct score. */
    provisionalMatch?: boolean;
    /** Counts toward the practice session score. */
    scored?: boolean;
  }>;
} {
  const results = args.questionIds.map((id) => {
    const q = getTechBankQuestionById(args.courseSlug, id);
    const perm = args.optionPermutations?.[id];
    const selectedDisplay =
      typeof args.answers[id] === "number" && Number.isInteger(args.answers[id])
        ? args.answers[id]
        : null;
    const writtenAnswer = typeof args.answers[id] === "string" ? args.answers[id].slice(0, 5000) : null;
    const selectedOriginal =
      selectedDisplay == null ? null : toOriginalOptionIndex(selectedDisplay, perm);
    const presented = q ? presentTechQuestion(q, perm) : null;
    const displayCorrect = q
      ? displayCorrectIndex(q.correctIndex, perm ?? q.options.map((_, i) => i))
      : -1;
    const displayOptionExplanations = presentOptionExplanations(q, perm);
    const cleanStem = presented?.questionText ?? sanitizePracticeStem(q?.questionText ?? "Unavailable");
    const cleanExplanation = q
      ? sanitizePracticeExplanation(q.explanation)
      : "";
    if (q?.questionType === "structured") {
      return {
        questionId: id, selectedIndex: null, writtenAnswer,
        markingGuide: q.markingGuide?.map((point) => sanitizePracticeExplanation(point)) ?? [],
        maxMarks: q.maxMarks ?? 0, requiresSelfAssessment: true, correctIndex: -1,
        correct: false,
        explanation: "Written response saved. Compare your work with the marking points below. This response has not been automatically or teacher graded.",
        questionText: cleanStem, options: [], scored: false,
      };
    }
    if (!q || !hasPracticeAnswerKey(q) || (q.reviewStatus !== "approved" && q.reviewStatus !== "pending_review")) {
      return {
        questionId: id,
        selectedIndex: selectedDisplay,
        correctIndex: -1,
        correct: false,
        explanation:
          "Answer under review — this item was not scored with a verified answer key.",
        questionText: cleanStem,
        options: presented?.options ?? q?.options ?? [],
        optionExplanations: displayOptionExplanations,
        scored: false,
      };
    }
    const provisional = !scoresAgainstPracticeKey(q);
    const matchedKey = selectedOriginal === q.correctIndex;
    if (provisional) {
      return {
        questionId: id,
        selectedIndex: selectedDisplay,
        correctIndex: displayCorrect,
        // Never count provisional keys as verified-correct toward score/rewards.
        correct: false,
        explanation: `Answer under review. Provisional key (not human-verified). ${cleanExplanation}`,
        questionText: cleanStem,
        options: presented?.options ?? q.options,
        optionExplanations: displayOptionExplanations,
        provisional: true,
        provisionalMatch: matchedKey,
        scored: false,
      };
    }
    return {
      questionId: id,
      selectedIndex: selectedDisplay,
      correctIndex: displayCorrect,
      correct: matchedKey,
      explanation: cleanExplanation,
      questionText: cleanStem,
      options: presented?.options ?? q.options,
      optionExplanations: displayOptionExplanations,
      provisional: false,
      scored: true,
    };
  });
  const scored = results.filter((r) => r.scored);
  const maxScore = scored.length;
  const score = scored.filter((r) => r.correct).length;
  return {
    score,
    maxScore,
    percent: maxScore ? Math.round((score / maxScore) * 100) : 0,
    results,
  };
}
