import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import type { Doc, Id } from "./_generated/dataModel";
import { requireSession } from "./auth";
import { adminCredentialArgs, ensureAdminAccess } from "./adminAccess";

const WEEK = 7 * 86400000;
export async function bumpAwardsLedger(ctx: MutationCtx, scope: string, delta: Record<string, number>) {
  const row = await ctx.db.query("awardsLedger").withIndex("by_scope", q => q.eq("scope", scope)).unique();
  const values = { ...(row?.values ?? {}) };
  for (const [key, amount] of Object.entries(delta)) values[key] = (values[key] ?? 0) + amount;
  if (row) await ctx.db.patch(row._id, { values });
  else await ctx.db.insert("awardsLedger", { scope, values });
}
export async function readAwardsLedger(ctx: QueryCtx, scope: string) {
  return (await ctx.db.query("awardsLedger").withIndex("by_scope", q => q.eq("scope", scope)).unique())?.values ?? {};
}
export const growthScope = (seasonId: Id<"awardsSeasons">, userId: string) => `growth:${seasonId}:${userId}`;
export async function assertAwardsEntry(ctx: QueryCtx, userId: string) {
  const profile = await ctx.db.query("socialProfiles").withIndex("by_user", q => q.eq("userId", userId)).first();
  const posts = await ctx.db.query("socialPosts").withIndex("by_author_created", q => q.eq("authorId", userId)).collect();
  if (!profile || profile.displayName.trim().length < 2 || profile.handle.trim().length < 2 || posts.filter(p => !p.deletedAt && p.visibility !== "followers" && p.contentRightsDeclaration === "original" && p.copyrightScreeningStatus === "clear").length < 5) {
    throw new Error("Entry requires a completed profile and five original public posts cleared by review.");
  }
}
export async function assertAwardsFinalEligibility(ctx: QueryCtx, candidate: Doc<"awardsCandidates">) {
  const season = await ctx.db.get(candidate.seasonId) as Doc<"awardsSeasons"> | null;
  if (season?.rulesVersion !== 2) return;
  await assertAwardsEntry(ctx, candidate.creatorUserId);
  const values = await readAwardsLedger(ctx, growthScope(candidate.seasonId, candidate.creatorUserId));
  if ((values.qualifiedReferrals ?? 0) < 100) throw new Error("Final assessment requires 100 verified new active referrals.");
}

/** Explicit consent: new accounts only, one permanent attribution, no self-referrals. */
export const claimReferral = mutation({
  args: { sessionToken: v.string(), candidateId: v.id("awardsCandidates") },
  handler: async (ctx, args) => {
    const userId = await requireSession(args.sessionToken, ctx);
    const candidate = await ctx.db.get(args.candidateId);
    if (!candidate || ["withdrawn", "disqualified"].includes(candidate.status)) throw new Error("Candidate unavailable.");
    const season = await ctx.db.get(candidate.seasonId);
    if (season?.rulesVersion !== 2 || !["nominations_open", "voting_open"].includes(season.status)) throw new Error("Referral campaign is not open.");
    if (season.votingClosesAt && Date.now() > season.votingClosesAt) throw new Error("Referral campaign is closed.");
    const user = await ctx.db.query("users").withIndex("by_email", q => q.eq("email", userId)).unique();
    if (!user || user.accountStatus === "suspended" || userId === candidate.creatorUserId || user._creationTime < (season.nominationOpensAt ?? season.createdAt) || Date.now() - user._creationTime > WEEK) throw new Error("Only genuine new accounts within seven days of joining can accept a referral.");
    const previous = await ctx.db.query("awardsReferrals").withIndex("by_referred", q => q.eq("referredUserId", userId)).unique();
    if (previous) {
      if (previous.creatorUserId === candidate.creatorUserId && previous.seasonId === season._id) return { accepted: true };
      throw new Error("This account has already accepted a referral.");
    }
    await ctx.db.insert("awardsReferrals", { seasonId: season._id, creatorUserId: candidate.creatorUserId, referredUserId: userId, createdAt: Date.now(), activityDays: [] });
    return { accepted: true };
  },
});

/** Called only from server-confirmed AI replies and learning assessments, never heartbeat/navigation. */
export async function recordAwardsUsage(ctx: MutationCtx, userId: string) {
  const row = await ctx.db.query("awardsReferrals").withIndex("by_referred", q => q.eq("referredUserId", userId)).unique();
  if (!row || row.revoked || row.qualifiedAt) return;
  const user = await ctx.db.query("users").withIndex("by_email", q => q.eq("email", userId)).unique();
  const season = await ctx.db.get(row.seasonId);
  if (!user || user.accountStatus === "suspended" || !season || !["nominations_open", "voting_open"].includes(season.status) || Date.now() - user._creationTime > WEEK || (season.votingClosesAt && Date.now() > season.votingClosesAt)) return;
  const day = new Date(Date.now()).toISOString().slice(0, 10);
  const activityDays = [...new Set([...row.activityDays, day])];
  const qualifiedAt = activityDays.length >= 2 ? Date.now() : undefined;
  await ctx.db.patch(row._id, { activityDays, qualifiedAt });
  if (qualifiedAt) {
    await bumpAwardsLedger(ctx, growthScope(row.seasonId, row.creatorUserId), { qualifiedReferrals: 1 });
    await bumpAwardsLedger(ctx, `season:${row.seasonId}`, { qualifiedReferrals: 1 });
  }
}

export const reviewReferral = mutation({
  args: { ...adminCredentialArgs, referralId: v.id("awardsReferrals"), revoked: v.boolean(), note: v.string() },
  handler: async (ctx, args) => {
    await ensureAdminAccess(args);
    if (args.note.trim().length < 5) throw new Error("A review reason is required.");
    const row = await ctx.db.get(args.referralId);
    if (!row) throw new Error("Referral not found.");
    if (!args.revoked) {
      const user = await ctx.db.query("users").withIndex("by_email", q => q.eq("email", row.referredUserId)).unique();
      if (!user || user.accountStatus === "suspended") throw new Error("A suspended or missing account cannot be restored as a referral.");
    }
    if (Boolean(row.revoked) !== args.revoked && row.qualifiedAt) {
      const delta = args.revoked ? -1 : 1;
      await bumpAwardsLedger(ctx, growthScope(row.seasonId, row.creatorUserId), { qualifiedReferrals: delta });
      await bumpAwardsLedger(ctx, `season:${row.seasonId}`, { qualifiedReferrals: delta });
    }
    await ctx.db.patch(row._id, { revoked: args.revoked, reviewNote: args.note.trim().slice(0, 500) });
    await ctx.db.insert("awardsAuditLog", { seasonId: row.seasonId, actor: "admin", action: "referral_reviewed", entityType: "awardsReferrals", entityId: row._id, detailJson: JSON.stringify({ revoked: args.revoked, note: args.note.trim() }), createdAt: Date.now() });
  },
});

/** Suspension removes previously qualified referrals; restoration requires an explicit review. */
export async function revokeSuspendedReferral(ctx: MutationCtx, userId: string) {
  const row = await ctx.db.query("awardsReferrals").withIndex("by_referred", q => q.eq("referredUserId", userId)).unique();
  if (!row || row.revoked) return;
  if (row.qualifiedAt) {
    await bumpAwardsLedger(ctx, growthScope(row.seasonId, row.creatorUserId), { qualifiedReferrals: -1 });
    await bumpAwardsLedger(ctx, `season:${row.seasonId}`, { qualifiedReferrals: -1 });
  }
  await ctx.db.patch(row._id, { revoked: true, reviewNote: "Account suspended; explicit admin review required before restoration." });
}

export const listReferralReviews = query({
  args: { ...adminCredentialArgs, candidateId: v.id("awardsCandidates") },
  handler: async (ctx, args) => {
    await ensureAdminAccess(args);
    const candidate = await ctx.db.get(args.candidateId);
    if (!candidate) return [];
    return await ctx.db.query("awardsReferrals").withIndex("by_creator", q => q.eq("seasonId", candidate.seasonId).eq("creatorUserId", candidate.creatorUserId)).take(200);
  },
});
