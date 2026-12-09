import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  getTechBankQuestions,
  gradeTechAnswers,
  selectTechQuestionIds,
  toPublicTechQuestion,
} from "../../web/lib/gigalearn/academy/techBanks/techBankServer";
import {
  getTechCourseMeta,
  listTechCourseMeta,
  TECH_HUB_COURSE_SLUGS,
} from "../../web/lib/gigalearn/academy/techBanks/techBankMeta";
import { getExamBankMeta } from "../../web/lib/gigalearn/examPractice/examBankMeta";
import { APPROVED_TECHNOLOGY_COURSE_SLUGS, getBuiltinAcademyCourse, listBuiltinAcademyCourses } from "../../web/lib/gigalearn/academy/courseCatalog";

const ROOT = resolve(__dirname, "../..");
const read = (p: string) => readFileSync(resolve(ROOT, p), "utf8");

describe("Technology Learning Hub question banks", () => {
  it("publishes only the four approved Technology catalogue courses while retaining legacy course data", () => {
    const tech = listBuiltinAcademyCourses().filter((c) => c.category === "Technology");
    expect(tech.map((c) => c.slug).sort()).toEqual([...APPROVED_TECHNOLOGY_COURSE_SLUGS].sort());
    expect(tech).toHaveLength(4);
    expect(getBuiltinAcademyCourse("other-digital-technologies")?.learningObjectives.length).toBeGreaterThan(0);
    const difficulties = new Set(tech.map((c) => c.difficulty));
    expect(difficulties.has("beginner")).toBe(true);
    expect(difficulties.has("intermediate")).toBe(true);
    expect(difficulties.has("advanced")).toBe(false);
    for (const slug of TECH_HUB_COURSE_SLUGS) {
      expect(getBuiltinAcademyCourse(slug)?.learningObjectives.length).toBeGreaterThan(0);
    }
  });

  it("import report does not claim 2500/500 unique and notes missing Mobile PDF", () => {
    const report = JSON.parse(
      read("web/lib/gigalearn/academy/techBanks/import-report.json")
    ) as {
      missingSources: Array<{
        file: string;
        courseSlug: string;
        expectedRepoImportPath?: string;
        status?: string;
      }>;
      totals: {
        techExtracted: number;
        techUniqueApproved: number;
        claimedAs2500Tech: boolean;
        claimedAs2500PromotionVerified?: boolean;
        claimedAs2750PromotionVerified?: boolean;
        promotionRankUniquePublished?: number;
        promotionRankGapTo2750?: number;
        aiExtracted: number;
        aiNearDuplicatesRemoved: number;
        aiUniqueApproved: number;
        aiRejected: number;
        claimedAs500AiUnique: boolean;
        examApproved: number;
        examPendingReview: number;
      };
      techBanks: Array<{
        bankId: string;
        sourceFile: string;
        extracted: number;
        uniqueImportable: number;
        approvedImported: number;
        topicCount: number;
        nearDuplicates?: number;
        claimedAs500Unique?: boolean;
      }>;
      examBanks: Array<{
        sourceFile: string;
        courseSlug?: string;
        approvedImported: number;
        pendingImported: number;
        uniqueImportable?: number;
        claimedAsOfficialWaec?: boolean;
        claimedAsOfficialGes?: boolean;
        claimedAs500Unique?: boolean;
        claimedAs550Unique?: boolean;
        trueFalseImported?: number;
        sourceKind?: string;
      }>;
    };
    expect(report.totals.claimedAs2500Tech).toBe(false);
    expect(report.totals.claimedAs500AiUnique).toBe(false);
    expect(report.missingSources).toHaveLength(1);
    expect(report.missingSources[0]?.courseSlug).toBe("mobile-app-development");
    expect(report.missingSources[0]?.status).toBe("not_uploaded");
    expect(report.missingSources[0]?.expectedRepoImportPath).toContain("mobile-app.json");
    expect(report.totals.techExtracted).toBe(2000);
    expect(report.totals.techUniqueApproved).toBe(1092);
    expect(report.totals.aiExtracted).toBe(500);
    expect(report.totals.aiNearDuplicatesRemoved).toBe(227);
    expect(report.totals.aiUniqueApproved).toBe(273);
    expect(report.totals.aiRejected).toBe(0);
    expect(report.techBanks).toHaveLength(4);
    const ai = report.techBanks.find((b) => b.bankId === "ai-ml");
    expect(ai?.nearDuplicates).toBe(227);
    expect(ai?.claimedAs500Unique).toBe(false);
    for (const bank of report.techBanks) {
      expect(bank.extracted).toBe(500);
      expect(bank.topicCount).toBeGreaterThanOrEqual(20);
      expect(bank.uniqueImportable).toBeLessThan(500);
      expect(bank.approvedImported).toBe(bank.uniqueImportable);
    }
    const bece = report.examBanks.find((b) => b.sourceFile.includes("BECE"));
    const teacher = report.examBanks.find((b) => b.sourceFile.includes("Teachers_Promotion"));
    expect(bece?.approvedImported).toBe(468);
    expect(bece?.claimedAsOfficialWaec).toBe(false);
    expect(bece?.sourceKind).toBe("authored_practice");
    expect(teacher?.approvedImported).toBe(238);
    expect(teacher?.pendingImported).toBe(58);
    expect(teacher?.claimedAsOfficialGes).toBe(false);
    expect(report.totals.examApproved).toBe(706);
    expect(report.totals.examPendingReview).toBe(578);
    expect(report.totals.promotionRankUniquePublished).toBe(2750);
    expect(report.totals.claimedAs2500PromotionVerified).toBe(false);
    expect(report.totals.claimedAs2750PromotionVerified).toBe(false);
    expect(report.totals.promotionRankGapTo2750).toBe(0);
    const adIi = report.examBanks.find((b) => b.courseSlug === "exam-ad-ii");
    expect(adIi?.uniqueImportable).toBe(550);
    expect(adIi?.claimedAs500Unique).toBe(false);
    expect(adIi?.claimedAs550Unique).toBe(false);
    expect(adIi?.trueFalseImported).toBe(103);
  });

  it("each loaded tech bank has approved MCQs with four options and a valid key", () => {
    for (const slug of [
      "website-pwa-development",
      "robotics-intelligent-systems",
      "other-digital-technologies",
      "ai-machine-learning",
    ]) {
      const qs = getTechBankQuestions(slug, { approvedOnly: true });
      expect(qs.length).toBeGreaterThan(200);
      expect(qs.length).toBe(getTechCourseMeta(slug)?.approvedQuestionCount);
      for (const q of qs.slice(0, 40)) {
        expect(q.options).toHaveLength(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.explanation.length).toBeGreaterThan(5);
        expect(q.reviewStatus).toBe("approved");
        const pub = toPublicTechQuestion(q);
        expect(pub).not.toHaveProperty("correctIndex");
        expect(JSON.stringify(pub)).not.toContain('"correctIndex"');
      }
    }
  });

  it("Mobile awaits materials; AI bank is imported", () => {
    expect(getTechCourseMeta("ai-machine-learning")?.awaitingMaterials).toBe(false);
    expect(getTechCourseMeta("mobile-app-development")?.awaitingMaterials).toBe(true);
    expect(getTechBankQuestions("ai-machine-learning").length).toBeGreaterThan(200);
    expect(existsSync(resolve(ROOT, "web/lib/gigalearn/academy/techBanks/ai-ml.json"))).toBe(
      true
    );
    expect(getTechBankQuestions("mobile-app-development")).toHaveLength(0);
  });

  it.each([
    ["exam-bece-prep", "english"],
    ["exam-wassce-english", undefined],
  ])("uses unseen questions before starting a review set for %s", (courseSlug, topicId) => {
    const pool = getTechBankQuestions(courseSlug, { topicId, questionType: "mcq" });
    const args = { courseSlug, topicId, mode: "practice_test", questionType: "mcq", count: 10, seed: 31 } as const;
    expect(pool.length).toBeGreaterThan(20);
    if (topicId === "english") {
      const topic = getExamBankMeta(courseSlug)?.topics.find((entry) => entry.id === topicId);
      expect(pool.length).toBe((topic?.questionCount ?? 0) - (topic?.structuredCount ?? 0));
      expect(pool).toHaveLength(401);
      expect(pool.every((question) => question.explanation.trim() && question.options[question.correctIndex]?.trim())).toBe(true);
      const reading = pool.filter((question) => question.questionId.startsWith("exam-bece-english-reading-"));
      expect(reading).toHaveLength(115);
      expect(new Set(reading.map((question) => question.questionText.split("\n\n")[0])).size).toBe(23);
      expect(pool.filter((question) => question.questionId.startsWith("exam-bece-english-practice-") && question.explanation.trim())).toHaveLength(20);
    }
    const first = selectTechQuestionIds(args);
    const second = selectTechQuestionIds({ ...args, seenQuestionIds: new Set(first) });
    expect(second).toHaveLength(10);
    expect(second.every((id) => !first.includes(id))).toBe(true);
    const remaining = pool.at(-1)!.questionId;
    const seenQuestionIds = new Set(pool.slice(0, -1).map((question) => question.questionId));
    expect(selectTechQuestionIds({ ...args, seenQuestionIds })).toEqual([remaining]);
    seenQuestionIds.add(remaining);
    expect(selectTechQuestionIds({ ...args, seenQuestionIds })).toHaveLength(10);
  });

  it("wires BECE and Teacher Promotion exam banks into shared practice loader", () => {
    const beceMeta = getExamBankMeta("exam-bece-prep");
    const teacherMeta = getExamBankMeta("exam-teacher-promotion");
    const ad2Meta = getExamBankMeta("exam-ad2-study-guide");
    expect(beceMeta?.approvedQuestionCount).toBe(232);
    expect(beceMeta?.pendingQuestionCount).toBe(3933);
    expect(beceMeta?.topics.find((t) => t.id === "ghanaian-language-culture")?.label).toBe("Asante Twi");
    expect(teacherMeta?.approvedQuestionCount).toBe(238);
    expect(teacherMeta?.pendingQuestionCount).toBe(58);
    expect(ad2Meta?.approvedQuestionCount).toBe(0);

    const bece = getTechBankQuestions("exam-bece-prep");
    expect(bece.length).toBe(4165);
    for (const topic of beceMeta?.topics ?? []) {
      const mcq = getTechBankQuestions("exam-bece-prep", { topicId: topic.id, questionType: "mcq", freeTierOnly: true });
      const written = getTechBankQuestions("exam-bece-prep", { topicId: topic.id, questionType: "structured", freeTierOnly: true });
      expect(mcq.length, topic.id).toBe(topic.questionCount - (topic.structuredCount ?? 0));
      expect(written.length, topic.id).toBe(topic.structuredCount ?? 0);
    }
    const batch16 = bece.filter((q) => q.questionId.startsWith("exam-bece-batch16-"));
    expect(batch16).toHaveLength(328);
    for (const [topicId, count] of Object.entries({ rme: 24, computing: 8, "career-technology": 8, french: 160, "ghanaian-language-culture": 24 })) {
      expect(batch16.filter((q) => q.topicId === topicId && q.questionType === "mcq")).toHaveLength(count);
    }
    expect(batch16.filter((q) => q.questionType === "structured" && q.topicId === "french")).toHaveLength(80);
    expect(batch16.filter((q) => q.questionType === "structured" && q.topicId === "ghanaian-language-culture")).toHaveLength(24);
    expect(batch16.every((q) => q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    const batch15 = bece.filter((q) => q.questionId.startsWith("exam-bece-batch15-"));
    expect(batch15).toHaveLength(525);
    const batch15Topics = ["english", "mathematics", "integrated-science", "social-studies", "rme", "computing", "career-technology", "creative-arts"];
    expect(new Set(batch15.map((q) => q.topicId))).toEqual(new Set(batch15Topics));
    for (const topicId of batch15Topics) {
      const items = batch15.filter((q) => q.topicId === topicId);
      expect(items.filter((q) => q.questionType === "mcq")).toHaveLength(40);
      expect(items.filter((q) => q.questionType === "structured")).toHaveLength(({ english: 30, mathematics: 30, "integrated-science": 30, "social-studies": 25, rme: 25, computing: 20, "career-technology": 20, "creative-arts": 25 } as Record<string, number>)[topicId]);
    }
    expect(batch15.every((q) => q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    expect(batch15.filter((q) => q.questionType === "structured").every((q) => q.maxMarks === 1 && q.markingGuide?.length && q.tags.includes("short_response"))).toBe(true);
    const batch14 = bece.filter((q) => q.questionId.startsWith("exam-bece-batch14-"));
    expect(batch14).toHaveLength(560);
    const batch14Topics = ["english", "mathematics", "integrated-science", "social-studies", "rme", "computing", "career-technology", "creative-arts"];
    expect(new Set(batch14.map((q) => q.topicId))).toEqual(new Set(batch14Topics));
    for (const topicId of batch14Topics) {
      const items = batch14.filter((q) => q.topicId === topicId);
      expect(items.filter((q) => q.questionType === "mcq")).toHaveLength(40);
      expect(items.filter((q) => q.questionType === "structured")).toHaveLength(30);
    }
    expect(batch14.every((q) => q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    expect(batch14.filter((q) => q.questionType === "structured").every((q) => q.maxMarks === 1 && q.markingGuide?.length && q.tags.includes("short_response"))).toBe(true);
    const furtherBatch = bece.filter((q) => q.questionId.startsWith("exam-bece-batch13-"));
    expect(furtherBatch).toHaveLength(480);
    const furtherTopics = ["english", "mathematics", "integrated-science", "social-studies", "rme", "computing", "career-technology", "creative-arts"];
    expect(new Set(furtherBatch.map((q) => q.topicId))).toEqual(new Set(furtherTopics));
    for (const topicId of furtherTopics) {
      const items = furtherBatch.filter((q) => q.topicId === topicId);
      expect(items.filter((q) => q.questionType === "mcq")).toHaveLength(40);
      expect(items.filter((q) => q.questionType === "structured")).toHaveLength(20);
    }
    expect(furtherBatch.every((q) => q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    expect(furtherBatch.filter((q) => q.questionType === "structured").every((q) => q.maxMarks === 1 && q.markingGuide?.length && q.tags.includes("short_response"))).toBe(true);
    const newEightSubjectBatch = bece.filter((q) => /^exam-bece-batch1[12]-/.test(q.questionId));
    expect(newEightSubjectBatch).toHaveLength(320);
    const expectedTopics = ["english", "mathematics", "integrated-science", "social-studies", "rme", "computing", "career-technology", "creative-arts"];
    expect(new Set(newEightSubjectBatch.map((q) => q.topicId))).toEqual(new Set(expectedTopics));
    for (const topicId of expectedTopics) {
      expect(newEightSubjectBatch.filter((q) => q.topicId === topicId)).toHaveLength(40);
    }
    expect(newEightSubjectBatch.every((q) => q.questionType === "mcq" && q.options.length === 4 && q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    const tenthBatch = bece.filter((q) => q.questionId.startsWith("exam-bece-batch10-"));
    expect(tenthBatch).toHaveLength(155);
    expect(tenthBatch.every((q) => q.questionType === "mcq" && q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    const ninthBatch = bece.filter((q) => q.questionId.startsWith("exam-bece-batch9-"));
    expect(ninthBatch).toHaveLength(149);
    expect(ninthBatch.every((q) => q.questionType === "mcq" && q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    const eighthBatch = bece.filter((q) => q.questionId.startsWith("exam-bece-batch8-"));
    expect(eighthBatch).toHaveLength(150);
    expect(eighthBatch.every((q) => q.questionType === "mcq" && q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    const seventhBatch = bece.filter((q) => q.questionId.startsWith("exam-bece-batch7-"));
    expect(seventhBatch).toHaveLength(147);
    expect(seventhBatch.every((q) => q.questionType === "mcq" && q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    const sixthBatch = bece.filter((q) => q.questionId.startsWith("exam-bece-batch6-"));
    expect(sixthBatch).toHaveLength(150);
    expect(sixthBatch.every((q) => q.questionType === "mcq" && q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    const fifthBatch = bece.filter((q) => q.questionId.startsWith("exam-bece-batch5-"));
    expect(fifthBatch.filter((q) => q.questionType === "mcq")).toHaveLength(100);
    expect(fifthBatch.filter((q) => q.questionType === "structured")).toHaveLength(50);
    expect(fifthBatch.every((q) => q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    expect(fifthBatch.filter((q) => q.questionType === "structured").every((q) => q.maxMarks === 1 && q.markingGuide?.length)).toBe(true);
    const fourthBatch = bece.filter((q) => q.questionId.startsWith("exam-bece-batch4-"));
    expect(fourthBatch.filter((q) => q.questionType === "mcq")).toHaveLength(90);
    expect(fourthBatch.filter((q) => q.questionType === "structured")).toHaveLength(45);
    expect(fourthBatch.every((q) => q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    expect(fourthBatch.filter((q) => q.questionType === "structured").every((q) => q.maxMarks === 1 && q.markingGuide?.length)).toBe(true);
    const thirdBatch = bece.filter((q) => q.questionId.startsWith("exam-bece-batch3-"));
    expect(thirdBatch.filter((q) => q.questionType === "mcq")).toHaveLength(60);
    expect(thirdBatch.filter((q) => q.questionType === "structured")).toHaveLength(30);
    expect(thirdBatch.every((q) => q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    expect(thirdBatch.filter((q) => q.questionType === "structured").every((q) => q.maxMarks === 1 && q.markingGuide?.length)).toBe(true);
    const coreBatch = bece.filter((q) => q.questionId.startsWith("exam-bece-core-v3-"));
    expect(coreBatch.filter((q) => q.questionType === "mcq")).toHaveLength(59);
    expect(coreBatch.filter((q) => q.questionType === "structured")).toHaveLength(30);
    expect(coreBatch.every((q) => q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification" && q.explanation.trim())).toBe(true);
    expect(coreBatch.filter((q) => q.questionType === "structured").every((q) => q.maxMarks === 1 && q.markingGuide?.length)).toBe(true);
    const newItems = bece.filter((q) => q.questionId.startsWith("exam-bece-dec26-"));
    expect(newItems.filter((q) => q.questionType === "mcq")).toHaveLength(30);
    expect(newItems.filter((q) => q.questionType === "structured")).toHaveLength(60);
    for (const q of newItems) {
      expect(q.sourceType).toBe("original_practice");
      expect(q.verificationStatus).toBe("awaiting_verification");
      expect(q.explanation.trim()).not.toBe("");
      if (q.questionType === "structured") {
        expect(q.markingGuide?.length).toBeGreaterThan(0);
        expect(q.maxMarks).toBe(1);
        expect(toPublicTechQuestion(q)).not.toHaveProperty("markingGuide");
      }
    }
    const asanteTwi = getTechBankQuestions("exam-bece-prep", { topicId: "ghanaian-language-culture" });
    expect(asanteTwi).toHaveLength(354);
    expect(asanteTwi.every((q) => q.reviewStatus === "pending_review")).toBe(true);
    expect(asanteTwi.every((q) => q.sourceType === "original_practice" && q.verificationStatus === "awaiting_verification")).toBe(true);
    const structured = asanteTwi.filter((q) => q.questionType === "structured");
    expect(structured).toHaveLength(94);
    expect(structured.filter((q) => q.tags.includes("short_response"))).toHaveLength(24);
    expect(structured.filter((q) => !q.tags.includes("short_response"))).toHaveLength(70);
    expect(structured.every((q) => q.options.length === 0 && q.maxMarks && q.maxMarks > 0 && q.markingGuide?.length)).toBe(true);
    const structuredPublic = toPublicTechQuestion(structured[0]!);
    expect(structuredPublic.questionType).toBe("structured");
    expect(structuredPublic).not.toHaveProperty("markingGuide");
    const written = gradeTechAnswers({
      courseSlug: "exam-bece-prep",
      questionIds: [structured[0]!.questionId],
      answers: { [structured[0]!.questionId]: "Me din de Ama. Mefiri Kumasi." },
    });
    expect(written.score).toBe(0);
    expect(written.maxScore).toBe(0);
    expect(written.results[0]?.requiresSelfAssessment).toBe(true);
    expect(written.results[0]?.writtenAnswer).toBe("Me din de Ama. Mefiri Kumasi.");
    expect(written.results[0]?.markingGuide?.length).toBeGreaterThan(0);
    expect(getTechBankQuestions("exam-bece-prep", { approvedOnly: false, topicId: "ghanaian-language-culture" })).toHaveLength(354);
    expect(asanteTwi.filter((q) => q.questionType !== "structured" && !q.tags.includes("application"))).toHaveLength(230);
    expect(asanteTwi.filter((q) => q.tags.includes("application"))).toHaveLength(30);
    const structuredIds = selectTechQuestionIds({
      courseSlug: "exam-bece-prep",
      mode: "random",
      topicId: "ghanaian-language-culture",
      questionType: "structured",
      count: 50,
      seed: 144,
    });
    // The selector honors the requested session size (50), while the bank retains all 94 structured items (70 legacy and 24 short responses).
    expect(structuredIds).toHaveLength(50);
    expect(asanteTwi.filter((q) => structuredIds.includes(q.questionId)).every((q) => q.questionType === "structured")).toBe(true);
    expect(getTechCourseMeta("exam-bece-prep")?.awaitingMaterials).toBe(false);
    expect(new Set(bece.map((q) => q.topicId)).size).toBe(10);

    const teacher = getTechBankQuestions("exam-teacher-promotion");
    expect(teacher.length).toBe(295);
    expect(teacher.filter((q) => q.reviewStatus === "pending_review").length).toBe(57);
    expect(teacher.filter((q) => q.questionType === "true_false").length).toBe(57);

    const provisional = teacher.find((q) => q.reviewStatus === "pending_review")!;
    const graded = gradeTechAnswers({
      courseSlug: "exam-teacher-promotion",
      questionIds: [provisional.questionId],
      answers: { [provisional.questionId]: provisional.correctIndex },
    });
    expect(graded.score).toBe(1);
    expect(graded.maxScore).toBe(1);
    expect(graded.results[0]?.correct).toBe(true);

    // Answer keys stripped from public shape for exam banks too.
    const pubBece = toPublicTechQuestion(bece[0]!);
    expect(pubBece).not.toHaveProperty("correctIndex");
    expect(pubBece).not.toHaveProperty("explanation");
    const wrong = gradeTechAnswers({
      courseSlug: "exam-bece-prep",
      questionIds: [bece[0]!.questionId],
      answers: { [bece[0]!.questionId]: (bece[0]!.correctIndex + 1) % 4 },
    });
    expect(wrong.score).toBe(0);
    expect(wrong.results[0]?.correct).toBe(false);

    expect(getBuiltinAcademyCourse("exam-bece-prep")?.category).toBe("Exam prep");
    expect(getBuiltinAcademyCourse("exam-teacher-promotion")?.category).toBe("Exam prep");
    expect(getBuiltinAcademyCourse("exam-bece-prep")?.description).toMatch(/practice|not.*official|WAEC/i);
  });

  it("keeps BECE subject questions isolated across practice modes", () => {
    for (const mode of ["practice_test", "timed", "learn", "random", "revision"] as const) {
      const ids = selectTechQuestionIds({
        courseSlug: "exam-bece-prep",
        mode,
        topicId: "mathematics",
        count: 50,
        seed: 73,
        revisionQuestionIds: mode === "revision" ? getTechBankQuestions("exam-bece-prep", { topicId: "mathematics" }).map((q) => q.questionId) : undefined,
      });
      expect(ids.length).toBeGreaterThan(0);
      const selectedIds = new Set(ids);
      const selectedRows = getTechBankQuestions("exam-bece-prep").filter((q) => selectedIds.has(q.questionId));
      expect(selectedRows).toHaveLength(ids.length);
      expect(selectedRows.every((q) => q.topicId === "mathematics")).toBe(true);
    }
  });

  it("requires a BECE subject in the server start path", () => {
    const convex = read("convex/gigaLearnTechBanks.ts");
    const startBlock = convex.slice(
      convex.indexOf("export const startTechPracticeSession"),
      convex.indexOf("export const getTechPracticeSession")
    );
    expect(startBlock).toContain("const selectedTopicId = args.topicId?.trim() || undefined;");
    expect(startBlock).toContain("topicId: selectedTopicId,");
    expect(startBlock).toContain("Choose a BECE subject before starting practice.");
    expect(startBlock).toContain("questionIds = selectTechQuestionIds({");
  });

  it("allows exam packs up to 500 while tech hub stays at 50", () => {
    const examIds = selectTechQuestionIds({
      courseSlug: "exam-bece-prep",
      mode: "practice_test",
      count: 500,
      seed: 7,
    });
    expect(examIds.length).toBeGreaterThan(50);
    expect(examIds.length).toBeLessThanOrEqual(500);
    const techIds = selectTechQuestionIds({
      courseSlug: "website-pwa-development",
      mode: "random",
      count: 500,
      seed: 7,
    });
    expect(techIds.length).toBeLessThanOrEqual(50);
  });

  it("selects shuffled sets without dropping answer-key integrity", () => {
    const ids = selectTechQuestionIds({
      courseSlug: "website-pwa-development",
      mode: "random",
      count: 10,
      seed: 42,
    });
    expect(ids).toHaveLength(10);
    const ids2 = selectTechQuestionIds({
      courseSlug: "website-pwa-development",
      mode: "random",
      count: 10,
      seed: 42,
    });
    expect(ids2).toEqual(ids);
    const graded = gradeTechAnswers({
      courseSlug: "website-pwa-development",
      questionIds: ids,
      answers: Object.fromEntries(
        ids.map((id) => {
          const q = getTechBankQuestions("website-pwa-development").find(
            (row) => row.questionId === id
          )!;
          return [id, q.correctIndex];
        })
      ),
    });
    expect(graded.score).toBe(graded.maxScore);
    expect(graded.percent).toBe(100);
  });

  it("uses separate BECE objective and written inventories and routes", () => {
    const server = read("convex/gigaLearnTechBanks.ts");
    const inventory = server.slice(server.indexOf("export const getBecePracticeInventory"), server.indexOf("export const listTechHubCatalogue"));
    expect(inventory).toContain('questionType: "mcq"');
    expect(inventory).toContain('questionType: "structured"');
    expect(inventory).toContain("freeTierOnly: true");
    expect(inventory).not.toContain("correctIndex");
    const hub = read("web/components/gigalearn/exam/ExamPracticeHub.tsx");
    expect(hub).toContain("getBecePracticeInventory");
    expect(hub).toContain("qtype=${format}");
    expect(hub).toContain('format === "structured" ? writtenCount : objectiveCount');
    expect(hub).toContain("Math.min(subjectCount, EXAM_PRACTICE_PREMIUM_QUESTION_COUNT)");
    const tech = read("web/components/gigalearn/academy/TechHubPractice.tsx");
    expect(tech).toContain("getBecePracticeInventory");
    expect(tech).toContain("text-slate-700");
  });

  it("guards immediate BECE written feedback until a response is persisted", () => {
    const server = read("convex/gigaLearnTechBanks.ts");
    const save = server.slice(server.indexOf("export const saveTechPracticeAnswer"), server.indexOf("export const submitTechPracticeSession"));
    expect(save).toContain('session.courseSlug === "exam-bece-prep" ? 1 : 2');
    expect(save).toContain('session.mode !== "timed"');
    expect(save).toContain('if (revealWrittenGuide && typeof savedAnswer === "string"');
    expect(save.indexOf("await ctx.db.patch(session._id")).toBeLessThan(save.indexOf("markingGuide: (bankQuestion.markingGuide"));
    expect(save).toContain("...(revealWrittenGuide ? {");
    const ui = read("web/components/gigalearn/academy/TechHubPractice.tsx");
    const submit = ui.slice(ui.indexOf("async function onSubmitTextAnswer"), ui.indexOf("function goToQuestion"));
    expect(submit).toContain("savingAnswerRef.current = true");
    expect(submit).toContain("savingAnswerRef.current = false");
    expect(submit).toContain("res.autoSubmitted");
    expect(submit).toContain("feedback?.writtenAnswer");
    expect(ui).toContain('data-testid="immediate-written-marking-guide"');
    expect(ui).toContain("currentTextAnswer.trim().length < (requiresBeceSubject ? 1 : 2)");
  });

  it("wires Convex tech bank module and session schema", () => {
    const schema = read("convex/schema.ts");
    expect(schema).toContain("gigaLearnTechSessions");
    expect(schema).toContain('v.literal("timed")');
    const convex = read("convex/gigaLearnTechBanks.ts");
    expect(convex).toContain("requireSession(args.sessionToken, ctx)");
    expect(convex).toContain("requireActiveEnrolment");
    expect(convex).toContain("endsAt");
    expect(convex).toContain("presentTechQuestion");
    expect(convex).toContain("buildSessionOptionPermutations");
    expect(convex).toContain("optionPermutationsJson");
    expect(convex).toContain("saveTechPracticeAnswer");
    expect(convex).toContain("submitTechPracticeSession");
    const startBlock = convex.slice(
      convex.indexOf("export const startTechPracticeSession"),
      convex.indexOf("export const getTechPracticeSession")
    );
    expect(startBlock).toContain("presentTechQuestion");
    expect(startBlock).toContain("optionPermutationsJson");
    expect(startBlock).not.toContain("correctIndex:");
    // In-progress session query must not leak keys; learn-mode feedback is gated.
    const getBlock = convex.slice(
      convex.indexOf("export const getTechPracticeSession"),
      convex.indexOf("export const saveTechPracticeAnswer")
    );
    expect(getBlock).toContain("presentTechQuestion");
    expect(getBlock).not.toContain("correctIndex:");
    expect(getBlock).toContain('session.status === "graded"');
    const saveBlock = convex.slice(
      convex.indexOf("export const saveTechPracticeAnswer"),
      convex.indexOf("export const submitTechPracticeSession")
    );
    expect(saveBlock).toContain("techModeShowsImmediateFeedback(session.mode)");
    expect(saveBlock).toContain("feedback: null");
    const practiceUi = read("web/components/gigalearn/academy/TechHubPractice.tsx");
    expect(practiceUi).toContain("startTechPracticeSession");
    expect(practiceUi).toContain('label: "Structured response"');
    expect(practiceUi).toContain('urlQType === "structured"');
    expect(read("web/app/(marketing)/gigalearn/academy/tech/page.tsx")).toContain(
      "Technology Learning Hub"
    );
    // Mobile pipeline stays ready: extract script keeps awaitingMaterials until JSON exists.
    const extract = read("scripts/extract-question-banks.py");
    expect(extract).toContain("mobile-app-development");
    expect(extract).toContain("awaitingMaterials");
    expect(existsSync(resolve(ROOT, "web/lib/gigalearn/academy/techBanks/mobile-app.json"))).toBe(
      false
    );
  });

  it("meta lists all five courses for catalogue badges", () => {
    expect(listTechCourseMeta()).toHaveLength(5);
    expect(
      listTechCourseMeta().reduce((n, c) => n + c.approvedQuestionCount, 0)
    ).toBe(1092);
  });
});

describe("December WASSCE written practice", () => {
  it.each([
    ["exam-wassce-english", "wassce-english", 100, 310],
    ["exam-wassce-core-mathematics", "wassce-core-mathematics", 100, 296],
    ["exam-wassce-integrated-science", "wassce-integrated-science", 100, 324],
    ["exam-wassce-social-studies", "wassce-social-studies", 100, 294],
  ] as const)("keeps written and objective pools separate for %s", (slug, topicId, count, objectiveCount) => {
    const written = getTechBankQuestions(slug, { topicId, questionType: "structured", freeTierOnly: true });
    const objective = getTechBankQuestions(slug, { topicId, questionType: "mcq", freeTierOnly: true });
    expect(written).toHaveLength(count);
    expect(objective).toHaveLength(objectiveCount);
    const topic = getExamBankMeta(slug)?.topics.find((entry) => entry.id === topicId);
    expect(topic?.structuredCount).toBe(count);
    expect(topic?.questionCount).toBe(count + objectiveCount);
    expect(new Set(written.map((q) => q.questionId)).size).toBe(count);
    for (const item of written) {
      expect(item.options).toEqual([]);
      expect(item.correctIndex).toBe(-1);
      expect(item.maxMarks).toBeGreaterThan(0);
      expect(item.markingGuide?.length).toBeGreaterThan(0);
      expect(item.verificationStatus).toBe("awaiting_verification");
      expect(toPublicTechQuestion(item)).not.toHaveProperty("markingGuide");
    }
    const id = written[0]!.questionId;
    const graded = gradeTechAnswers({ courseSlug: slug, questionIds: [id], answers: { [id]: "My written response" } });
    expect(graded.maxScore).toBe(0);
    expect(graded.results[0]?.requiresSelfAssessment).toBe(true);
    expect(graded.results[0]?.markingGuide?.length).toBeGreaterThan(0);
  });
});
