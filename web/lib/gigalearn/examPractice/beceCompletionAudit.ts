import { getTechBankQuestions } from "../academy/techBanks/techBankServer";
import { examQuestionKey } from "./examQuestionQuality";

/** Owner-approved completion thresholds. Ewe must remain separate from Asante Twi. */
export const BECE_REQUIRED_SUBJECTS = [
  "english", "mathematics", "integrated-science", "social-studies", "rme",
  "computing", "career-technology", "creative-arts", "french",
  "ghanaian-language-culture", "ewe",
] as const;

export function auditBeceCompletion() {
  return BECE_REQUIRED_SUBJECTS.map((topicId) => {
    const rows = getTechBankQuestions("exam-bece-prep", { topicId, freeTierOnly: true });
    const objective = rows.filter((q) =>
      q.questionType === "mcq" && q.options.length === 4 &&
      Number.isInteger(q.correctIndex) && !!q.options[q.correctIndex]?.trim() &&
      !!q.explanation.trim());
    // Only explicitly identified one/two-mark short responses count; never count older essays.
    const short = rows.filter((q) => q.questionType === "structured" &&
      q.tags.includes("short_response") && (q.maxMarks ?? 0) >= 1 && (q.maxMarks ?? 0) <= 2 &&
      !!q.markingGuide?.some((p) => p.trim()) && !!q.explanation.trim());
    const objectiveCount = new Set(objective.map(examQuestionKey)).size;
    const shortCount = new Set(short.map(examQuestionKey)).size;
    const pendingIndependentReview = [...objective, ...short].filter((q) => q.reviewStatus !== "approved").length;
    return {
      topicId, objectiveCount, shortCount, pendingIndependentReview,
      objectiveMissing: Math.max(0, 300 - objectiveCount),
      shortMissing: Math.max(0, 100 - shortCount),
      countTargetMet: objectiveCount >= 300 && objectiveCount <= 550 && shortCount === 100,
    };
  });
}
