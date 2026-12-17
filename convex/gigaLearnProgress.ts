import { internalMutation, mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { requireSession, tryRequireSession } from "./auth";
import { sessionArgs } from "./validators";
import { naccaPilotItems, naccaPilotStandards } from "../web/lib/gigalearn/naccaPilot";
import { isOfflineAssessmentStale } from "../web/lib/gigalearn/offlineProgressMerge";

const WEAKNESS_SCORE_THRESHOLD = 70;
const CURRICULUM_PREFIX = "nacca-item-v1/";
// Lexicographic exclusive bound for the reserved item namespace.
const CURRICULUM_PREFIX_END = "nacca-item-v10";
const curriculumTopic = (id: string) => CURRICULUM_PREFIX + id;
function rejectReservedTopic(topicKey: string) {
  if (topicKey.startsWith(CURRICULUM_PREFIX)) throw new Error("Use curriculum answer submission for this topic.");
}

function normalizeTopicKey(args: {
  topicKey?: string;
  subject?: string;
  curriculum?: string;
}): string {
  if (args.topicKey?.trim()) return args.topicKey.trim().slice(0, 120).toLowerCase();
  const parts = [args.curriculum, args.subject].filter(Boolean).map((p) => p!.trim().toLowerCase());
  return parts.join("/").slice(0, 120) || "general";
}

export const listProgress = query({
  args: {
    ...sessionArgs,
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    // Soft-fail invalid/expired tokens so GigaLearn hub useQuery cannot crash.
    const email = await tryRequireSession(args.sessionToken, ctx);
    if (!email) return [];
    const cap = Math.min(args.limit ?? 20, 50);
    const rows = await ctx.db
      .query("gigaLearnProgress")
      .withIndex("by_user_updated", (q) => q.eq("userId", email))
      .order("desc")
      // Individual formative answers are not topic mastery scores. Filter before
      // applying the limit so a large curriculum bank cannot hide topic records.
      .filter(q => q.or(q.lt(q.field("topicKey"), CURRICULUM_PREFIX), q.gte(q.field("topicKey"), CURRICULUM_PREFIX_END)))
      .take(cap);

    return rows.map((row) => ({
      id: row._id,
      topicKey: row.topicKey,
      subject: row.subject,
      curriculum: row.curriculum,
      weakness: row.weakness,
      practiceCount: row.practiceCount,
      lastScore: row.lastScore,
      lastAssessedAt: row.lastAssessedAt,
      needsReassess: row.needsReassess,
      updatedAt: row.updatedAt,
    }));
  },
});

export const recordAssessment = mutation({
  args: {
    sessionToken: v.string(),
    topicKey: v.optional(v.string()),
    subject: v.optional(v.string()),
    curriculum: v.optional(v.string()),
    weakness: v.optional(v.string()),
    score: v.number(),
    toolId: v.optional(v.string()),
    /** Offline queue event timestamp — skips update when server progress is newer. */
    clientCreatedAt: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const email = await requireSession(args.sessionToken, ctx);
    const topicKey = normalizeTopicKey(args);
    rejectReservedTopic(topicKey);
    const now = Date.now();
    const score = Math.max(0, Math.min(100, Math.round(args.score)));

    const existing = await ctx.db
      .query("gigaLearnProgress")
      .withIndex("by_user_topic", (q) => q.eq("userId", email).eq("topicKey", topicKey))
      .first();

    if (
      existing &&
      isOfflineAssessmentStale(existing, args.clientCreatedAt)
    ) {
      return existing._id;
    }

    const weakness =
      score < WEAKNESS_SCORE_THRESHOLD
        ? (args.weakness?.trim().slice(0, 500) ||
            args.subject?.replace(/-/g, " ") ||
            topicKey.replace(/\//g, " "))
        : undefined;

    const patch = {
      subject: args.subject,
      curriculum: args.curriculum,
      weakness,
      lastScore: score,
      lastAssessedAt: now,
      needsReassess: score < WEAKNESS_SCORE_THRESHOLD,
      practiceCount: existing?.practiceCount ?? 0,
      updatedAt: now,
    };

    if (existing) {
      await ctx.db.patch(existing._id, patch);
      return existing._id;
    }

    return await ctx.db.insert("gigaLearnProgress", {
      userId: email,
      topicKey,
      ...patch,
    });
  },
});

export const recordPractice = mutation({
  args: {
    sessionToken: v.string(),
    topicKey: v.string(),
  },
  handler: async (ctx, args) => {
    const email = await requireSession(args.sessionToken, ctx);
    const topicKey = args.topicKey.trim().slice(0, 120).toLowerCase();
    rejectReservedTopic(topicKey);
    const row = await ctx.db
      .query("gigaLearnProgress")
      .withIndex("by_user_topic", (q) => q.eq("userId", email).eq("topicKey", topicKey))
      .first();
    if (!row) throw new Error("Topic not found. Complete an assessment first.");

    await ctx.db.patch(row._id, {
      practiceCount: row.practiceCount + 1,
      needsReassess: true,
      updatedAt: Date.now(),
    });
  },
});

/** Called from gigalearnStudio after quiz/practice generation. */
export const recordAssessmentInternal = internalMutation({
  args: {
    userId: v.string(),
    topicKey: v.optional(v.string()),
    subject: v.optional(v.string()),
    curriculum: v.optional(v.string()),
    score: v.optional(v.number()),
    toolId: v.string(),
  },
  handler: async (ctx, args) => {
    const assessTools = new Set([
      "quiz-generator",
      "practice-questions",
      "exam-prep",
      "revision-guide",
    ]);
    if (!assessTools.has(args.toolId)) return;

    // Generating material is not evidence of assessed learner performance.
    // Missing or invalid scores must not overwrite a real assessment.
    if (args.score === undefined || !Number.isFinite(args.score) || args.score < 0 || args.score > 100) return;
    const score = Math.round(args.score);
    const topicKey = normalizeTopicKey(args);
    rejectReservedTopic(topicKey);
    const now = Date.now();
    const existing = await ctx.db
      .query("gigaLearnProgress")
      .withIndex("by_user_topic", (q) => q.eq("userId", args.userId).eq("topicKey", topicKey))
      .first();

    const weakness =
      score < WEAKNESS_SCORE_THRESHOLD
        ? args.subject?.replace(/-/g, " ") || topicKey.replace(/\//g, " ")
        : undefined;

    const patch = {
      subject: args.subject,
      curriculum: args.curriculum,
      weakness,
      lastScore: score,
      lastAssessedAt: now,
      needsReassess: score < WEAKNESS_SCORE_THRESHOLD,
      practiceCount: existing?.practiceCount ?? 0,
      updatedAt: now,
    };

    if (existing) {
      await ctx.db.patch(existing._id, patch);
      return;
    }

    await ctx.db.insert("gigaLearnProgress", {
      userId: args.userId,
      topicKey,
      ...patch,
    });
  },
});

// Objective formative practice: server checks the selected answer against
// the committed bank. This is not a secure high-stakes exam or official grade.
export const syncCurriculumAnswers = mutation({
  args: {
    sessionToken: v.string(),
    answers: v.array(v.object({ itemId: v.string(), selected: v.number(), at: v.number() })),
  },
  handler: async (ctx, args) => {
    const email = await requireSession(args.sessionToken, ctx);
    if (args.answers.length > 50) throw new Error("Too many answers in one request");
    const now = Date.now();
    let saved = 0;
    for (const answer of args.answers) {
      const item = naccaPilotItems.find(q => q.id === answer.itemId);
      if (!item || !Number.isInteger(answer.selected) || answer.selected < 0 ||
          answer.selected >= item.options.length || !Number.isFinite(answer.at) ||
          answer.at <= 0 || answer.at > now + 60000) continue;
      const at = Math.min(answer.at, now);
      const topicKey = curriculumTopic(item.id);
      const row = await ctx.db.query("gigaLearnProgress")
        .withIndex("by_user_topic", q => q.eq("userId", email).eq("topicKey", topicKey)).first();
      // Duplicate or stale offline events must not overwrite a newer answer.
      if (row && (row.lastAssessedAt ?? 0) >= at) continue;
      const correct = item.answer === answer.selected;
      const mapping = naccaPilotStandards[item.mapping];
      const patch = {
        subject: mapping.subject, curriculum: "NaCCA " + mapping.edition,
        lastScore: correct ? 100 : 0, lastAssessedAt: at,
        needsReassess: !correct, weakness: correct ? undefined : mapping.objective,
        practiceCount: row?.practiceCount ?? 0, updatedAt: now,
      };
      if (row) await ctx.db.patch(row._id, patch);
      else await ctx.db.insert("gigaLearnProgress", { userId: email, topicKey, ...patch });
      saved++;
    }
    return { saved };
  },
});

export const listCurriculumAnswers = query({
  args: { sessionToken: v.string(), mapping: v.string() },
  handler: async (ctx, args) => {
    const email = await tryRequireSession(args.sessionToken, ctx);
    if (!email) return [];
    const items = naccaPilotItems.filter(q => q.mapping === args.mapping).slice(0, 100);
    const rows = await Promise.all(items.map(async item => {
      const row = await ctx.db.query("gigaLearnProgress")
        .withIndex("by_user_topic", q => q.eq("userId", email).eq("topicKey", curriculumTopic(item.id))).first();
      if (!row || row.lastAssessedAt == null || (row.lastScore !== 0 && row.lastScore !== 100)) return null;
      return { itemId: item.id, correct: row.lastScore === 100, at: row.lastAssessedAt };
    }));
    return rows.filter((row): row is NonNullable<typeof row> => row !== null);
  },
});
