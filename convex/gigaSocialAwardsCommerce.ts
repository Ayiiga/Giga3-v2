import { v } from "convex/values";
import { paginationOptsValidator } from "convex/server";
import { internalMutation, internalQuery, query } from "./_generated/server";
import type { Doc } from "./_generated/dataModel";
import { tryRequireSession } from "./auth";
import { adminCredentialArgs, ensureAdminAccess } from "./adminAccess";
import { votingOpen } from "./gigaSocialAwards";
import { bumpAwardsLedger, growthScope, readAwardsLedger } from "./gigaSocialAwardsGrowth";
import { getPaystackMode } from "./paystackConfig";

/** Public feature metadata only; used to prevent frontend/backend deployment races. */
export const capabilities = query({ args: {}, handler: () => ({ rulesVersion: 2, paidVotePesewas: 100, initialFreeVotesPerCategory: 1, privateVoteTotals: true, liveCheckoutConfigured: getPaystackMode() === "live" }) });

function receipt(row: Doc<"awardsOrders">) {
  return { reference: row.reference, candidateId: row.candidateId, kind: row.kind, quantity: row.quantity, amountGhs: row.amountPesewas / 100, refundedGhs: (row.refundedPesewas ?? 0) / 100, status: row.status, createdAt: row.createdAt, settledAt: row.settledAt ?? null };
}

/** Amounts and eligibility come from the server. Pending checkout retries reuse one reference. */
export const prepare = internalMutation({
  args: { userId: v.string(), candidateId: v.id("awardsCandidates"), kind: v.union(v.literal("vote"), v.literal("fund")), quantity: v.number(), amountGhs: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const candidate = await ctx.db.get(args.candidateId);
    if (!candidate || ["disqualified", "withdrawn"].includes(candidate.status)) throw new Error("Candidate unavailable.");
    const user = await ctx.db.query("users").withIndex("by_email", q => q.eq("email", args.userId)).unique();
    if (!user || user.accountStatus === "suspended") throw new Error("An active account is required.");
    const season = await ctx.db.get(candidate.seasonId);
    const category = await ctx.db.get(candidate.categoryId);
    if (!season || season.rulesVersion !== 2 || !votingOpen(season) || !category?.active) throw new Error("Paid voting and awards contributions are not open for this season.");
    if (!Number.isSafeInteger(args.quantity) || args.quantity < 1 || args.quantity > 1000) throw new Error("Choose between 1 and 1,000 votes.");
    if (args.kind === "vote") {
      if (candidate.creatorUserId === args.userId) throw new Error("You cannot vote for yourself.");
      const votes = await ctx.db.query("awardsVotes").withIndex("by_voter_category", q => q.eq("seasonId", candidate.seasonId).eq("categoryId", candidate.categoryId).eq("voterUserId", args.userId)).collect();
      if (!votes.some(row => row.kind !== "paid")) throw new Error("Use your free vote in this category before purchasing additional votes.");
    }
    const amountPesewas = args.kind === "vote" ? args.quantity * 100 : Math.round((args.amountGhs ?? 0) * 100);
    if (!Number.isSafeInteger(amountPesewas) || amountPesewas < 100 || amountPesewas > 1000000) throw new Error("Invalid payment amount.");
    const previous = await ctx.db.query("awardsOrders").withIndex("by_payer", q => q.eq("payerUserId", args.userId)).order("desc").take(100);
    const pending = previous.find(o => o.status === "pending" && o.candidateId === candidate._id && o.kind === args.kind && Date.now() - o.createdAt < 30 * 60000);
    if (pending) {
      if (pending.amountPesewas !== amountPesewas) throw new Error("An earlier payment is pending. Check its receipt before starting another checkout.");
      return { ...pending, reused: true };
    }
    const reference = `g3aw_${crypto.randomUUID().replace(/-/g, "")}`;
    const createdAt = Date.now();
    const orderId = await ctx.db.insert("awardsOrders", { termsVersion: 2, seasonId: season._id, candidateId: candidate._id, payerUserId: args.userId, reference, kind: args.kind, quantity: args.kind === "vote" ? args.quantity : 0, amountPesewas, status: "pending", createdAt });
    await ctx.db.insert("payments", { userId: args.userId, provider: "paystack", reference, productId: `awards_${args.kind}_${candidate._id}`, type: args.kind === "vote" ? "awards_vote" : "awards_fund", amountGhs: amountPesewas / 100, status: "pending", createdAt });
    for (const scope of [`season:${season._id}`, `candidate:${candidate._id}`]) await bumpAwardsLedger(ctx, scope, { pendingOrders: 1 });
    return { ...(await ctx.db.get(orderId))!, reused: false };
  },
});

export const storeCheckout = internalMutation({
  args: { reference: v.string(), authorizationUrl: v.string() },
  handler: async (ctx, args) => {
    const row = await ctx.db.query("awardsOrders").withIndex("by_reference", q => q.eq("reference", args.reference)).unique();
    if (!row) throw new Error("Order unavailable.");
    const url = new URL(args.authorizationUrl);
    if (url.protocol !== "https:" || !["checkout.paystack.com", "checkout.paystack.co"].includes(url.hostname)) throw new Error("Invalid checkout destination.");
    await ctx.db.patch(row._id, { authorizationUrl: url.toString() });
  },
});

/** Called only after signed webhook/server verification; never a client mutation. */
export const fulfill = internalMutation({
  args: { reference: v.string(), paystackResponse: v.string() },
  handler: async (ctx, args) => {
    const row = await ctx.db.query("awardsOrders").withIndex("by_reference", q => q.eq("reference", args.reference)).unique();
    if (!row) throw new Error("Award order not found.");
    if (row.status !== "pending" && row.status !== "failed") return;
    const parsed = JSON.parse(args.paystackResponse);
    const data = parsed.data ?? parsed;
    if (data.status !== "success" || data.reference !== row.reference || data.currency !== "GHS" || data.amount !== row.amountPesewas) throw new Error("Award payment verification mismatch.");
    const feePesewas = Number.isSafeInteger(data.fees) && data.fees >= 0 && data.fees <= row.amountPesewas ? data.fees : undefined;
    const candidate = await ctx.db.get(row.candidateId);
    const season = await ctx.db.get(row.seasonId);
    const category = candidate && await ctx.db.get(candidate.categoryId);
    const payer = await ctx.db.query("users").withIndex("by_email", q => q.eq("email", row.payerUserId)).unique();
    const eligible = payer && payer.accountStatus !== "suspended" && candidate && category?.active && season && votingOpen(season) && !["disqualified", "withdrawn"].includes(candidate.status);
    const votesApplied = Boolean(eligible && row.kind === "vote");
    if (votesApplied && candidate) {
      await ctx.db.insert("awardsVotes", { seasonId: row.seasonId, categoryId: candidate.categoryId, candidateId: candidate._id, voterUserId: row.payerUserId, kind: "paid", quantity: row.quantity, paymentReference: row.reference, createdAt: Date.now() });
      await ctx.db.patch(candidate._id, { voteCount: candidate.voteCount + row.quantity, updatedAt: Date.now() });
    }
    await ctx.db.patch(row._id, { status: eligible ? "paid" : "refund_required", feePesewas, votesApplied, fundsApplied: Boolean(eligible), settledAt: Date.now() });
    for (const scope of [`season:${row.seasonId}`, `candidate:${row.candidateId}`]) await bumpAwardsLedger(ctx, scope, {
      pendingOrders: row.status === "pending" ? -1 : 0, failedOrders: row.status === "failed" ? -1 : 0, paidVotes: votesApplied ? row.quantity : 0,
      grossPesewas: row.amountPesewas, feePesewas: feePesewas ?? 0,
      knownNetPesewas: eligible && feePesewas !== undefined ? row.amountPesewas - feePesewas : 0,
      unverifiedFeeGrossPesewas: feePesewas === undefined ? row.amountPesewas : 0,
      contributionsPesewas: eligible && row.kind === "fund" ? row.amountPesewas : 0,
      refundLiabilityPesewas: eligible ? 0 : row.amountPesewas,
    });
  },
});

export const myReceipts = query({
  args: { sessionToken: v.string() },
  handler: async (ctx, args) => {
    const userId = await tryRequireSession(args.sessionToken, ctx);
    if (!userId) return [];
    return (await ctx.db.query("awardsOrders").withIndex("by_payer", q => q.eq("payerUserId", userId)).order("desc").take(50)).map(receipt);
  },
});

export const myVotingState = query({
  args: { sessionToken: v.string(), candidateId: v.id("awardsCandidates") },
  handler: async (ctx, args) => {
    const userId = await tryRequireSession(args.sessionToken, ctx);
    if (!userId) return null;
    const candidate = await ctx.db.get(args.candidateId);
    if (!candidate) return null;
    const free = await ctx.db.query("awardsVotes").withIndex("by_voter_category", q => q.eq("seasonId", candidate.seasonId).eq("categoryId", candidate.categoryId).eq("voterUserId", userId)).first();
    return { isOwner: candidate.creatorUserId === userId, freeVoteUsed: Boolean(free) };
  },
});

export const myCandidateStats = query({
  args: { sessionToken: v.string(), candidateId: v.id("awardsCandidates") },
  handler: async (ctx, args) => {
    const userId = await tryRequireSession(args.sessionToken, ctx);
    if (!userId) return null;
    const candidate = await ctx.db.get(args.candidateId);
    if (!candidate || candidate.creatorUserId !== userId) throw new Error("Only the applicant can access these totals.");
    const values = await readAwardsLedger(ctx, `candidate:${candidate._id}`);
    const growth = await readAwardsLedger(ctx, growthScope(candidate.seasonId, userId));
    const season = await ctx.db.get(candidate.seasonId);
    return { rulesVersion: season?.rulesVersion ?? 1, totalVotes: candidate.voteCount, freeVotes: candidate.voteCount - (values.paidVotes ?? 0), paidVotes: values.paidVotes ?? 0, values, verifiedReferrals: growth.qualifiedReferrals ?? 0 };
  },
});

export const myCandidates = query({
  args: { sessionToken: v.string() },
  handler: async (ctx, args) => {
    const userId = await tryRequireSession(args.sessionToken, ctx);
    if (!userId) return [];
    return (await ctx.db.query("awardsCandidates").withIndex("by_creator", q => q.eq("creatorUserId", userId)).collect()).map(c => ({ candidateId: c._id, displayCode: c.displayCode, displayName: c.displayName, status: c.status }));
  },
});

export const adminLedger = query({
  args: { ...adminCredentialArgs, seasonId: v.id("awardsSeasons") },
  handler: async (ctx, args) => {
    await ensureAdminAccess(args);
    const values = await readAwardsLedger(ctx, `season:${args.seasonId}`);
    const candidates = await ctx.db.query("awardsCandidates").withIndex("by_season_category", q => q.eq("seasonId", args.seasonId)).collect();
    return { values, targetNewUsers: 20000, candidates: await Promise.all(candidates.map(async c => ({ candidateId: c._id, displayName: c.displayName, status: c.status, totalVotes: c.voteCount, values: await readAwardsLedger(ctx, `candidate:${c._id}`), growth: await readAwardsLedger(ctx, growthScope(c.seasonId, c.creatorUserId)) }))), recentReceipts: (await ctx.db.query("awardsOrders").withIndex("by_season", q => q.eq("seasonId", args.seasonId)).order("desc").take(50)).map(receipt) };
  },
});

export const adminReceipts = query({
  args: { ...adminCredentialArgs, seasonId: v.id("awardsSeasons"), paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    await ensureAdminAccess(args);
    const page = await ctx.db.query("awardsOrders").withIndex("by_season", q => q.eq("seasonId", args.seasonId)).order("desc").paginate(args.paginationOpts);
    return { ...page, page: page.page.map(r => ({ ...receipt(r), payerUserId: r.payerUserId })) };
  },
});

export const getOrder = internalQuery({
  args: { reference: v.string() },
  handler: (ctx, args) => ctx.db.query("awardsOrders").withIndex("by_reference", q => q.eq("reference", args.reference)).unique(),
});

export const markFailed = internalMutation({
  args: { reference: v.string() },
  handler: async (ctx, args) => {
    const row = await ctx.db.query("awardsOrders").withIndex("by_reference", q => q.eq("reference", args.reference)).unique();
    if (!row || row.status !== "pending") return;
    await ctx.db.patch(row._id, { status: "failed" });
    for (const scope of [`season:${row.seasonId}`, `candidate:${row.candidateId}`]) await bumpAwardsLedger(ctx, scope, { pendingOrders: -1, failedOrders: 1 });
  },
});

export const refreshFee = internalMutation({
  args: { reference: v.string(), providerJson: v.string() },
  handler: async (ctx, args) => {
    const row = await ctx.db.query("awardsOrders").withIndex("by_reference", q => q.eq("reference", args.reference)).unique();
    if (!row || row.feePesewas !== undefined || !row.settledAt) return;
    const data = JSON.parse(args.providerJson);
    if (!["success", "reversed", "reversal_pending"].includes(data.status) || data.reference !== row.reference || data.currency !== "GHS" || data.amount !== row.amountPesewas || !Number.isSafeInteger(data.fees) || data.fees < 0 || data.fees > row.amountPesewas) return;
    await ctx.db.patch(row._id, { feePesewas: data.fees });
    for (const scope of [`season:${row.seasonId}`, `candidate:${row.candidateId}`]) await bumpAwardsLedger(ctx, scope, { feePesewas: data.fees, unverifiedFeeGrossPesewas: -(row.amountPesewas - (row.refundedPesewas ?? 0)), knownNetPesewas: row.fundsApplied ? row.amountPesewas - data.fees - (row.refundedPesewas ?? 0) : 0 });
  },
});

export const markRefundRequested = internalMutation({
  args: { reference: v.string(), refundReference: v.optional(v.string()), amountPesewas: v.optional(v.number()), fromProvider: v.optional(v.boolean()) },
  handler: async (ctx, args) => {
    const row = await ctx.db.query("awardsOrders").withIndex("by_reference", q => q.eq("reference", args.reference)).unique();
    if (!row || !["paid", "refund_required", "refund_requested"].includes(row.status)) throw new Error("Only settled award payments can be refunded.");
    if (args.fromProvider) {
      const completed = await ctx.db.query("awardsRefundEvents").withIndex("by_order", q => q.eq("orderId", row._id)).collect();
      if (args.refundReference && completed.some(r => (r.aliases ?? [r.providerKey.slice(row.reference.length + 1)]).includes(args.refundReference!))) {
        return { refundReference: null, amountPesewas: 0, alreadyCompleted: true };
      }
      // After a partial refund, a notice with no identifier cannot distinguish
      // an old replay from a new attempt. Wait for the provider's stable identity
      // rather than reopening a completed request or inventing a liability.
      if (!args.refundReference && completed.length && !row.activeRefundReference) return { refundReference: null, amountPesewas: 0, deferredUntilIdentified: true };
    }
    const remaining = row.amountPesewas - (row.refundedPesewas ?? 0);
    if (row.activeRefundReference && args.refundReference && row.activeRefundReference !== args.refundReference) return { refundReference: row.activeRefundReference, amountPesewas: row.refundRequestedPesewas ?? remaining };
    const requested = args.amountPesewas ?? row.refundRequestedPesewas ?? remaining;
    if (!Number.isSafeInteger(requested) || requested < 1 || requested > remaining) throw new Error("Invalid requested refund amount.");
    const unknownProviderRequest = args.fromProvider || (row.status === "refund_requested" && row.refundRequestedPesewas !== undefined && !row.activeRefundReference);
    const refundReference = row.activeRefundReference ?? args.refundReference ?? (unknownProviderRequest ? undefined : `rf_${row.reference}_${row.refundAttempt ?? 0}_${row.refundedPesewas ?? 0}`);
    const previousLiability = row.status === "refund_requested" ? (row.fundsApplied ? row.refundRequestedPesewas ?? remaining : remaining) : row.status === "refund_required" ? remaining : 0;
    const nextLiability = row.fundsApplied ? requested : remaining;
    for (const scope of [`season:${row.seasonId}`, `candidate:${row.candidateId}`]) await bumpAwardsLedger(ctx, scope, { refundLiabilityPesewas: nextLiability - previousLiability });
    await ctx.db.patch(row._id, { status: "refund_requested", activeRefundReference: refundReference, refundRequestedPesewas: requested });
    return { refundReference: refundReference ?? null, amountPesewas: requested };
  },
});

export const releaseFailedRefund = internalMutation({
  args: { reference: v.string(), refundReference: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const row = await ctx.db.query("awardsOrders").withIndex("by_reference", q => q.eq("reference", args.reference)).unique();
    if (!row || row.status !== "refund_requested") return;
    if (row.activeRefundReference && args.refundReference !== row.activeRefundReference) return;
    if (row.fundsApplied) {
      for (const scope of [`season:${row.seasonId}`, `candidate:${row.candidateId}`]) await bumpAwardsLedger(ctx, scope, { refundLiabilityPesewas: -(row.refundRequestedPesewas ?? row.amountPesewas - (row.refundedPesewas ?? 0)) });
    }
    await ctx.db.patch(row._id, { status: row.fundsApplied ? "paid" : "refund_required", activeRefundReference: undefined, refundRequestedPesewas: undefined, refundAttempt: (row.refundAttempt ?? 0) + 1 });
  },
});

export const completeRefund = internalMutation({
  args: { reference: v.string(), providerJson: v.string() },
  handler: async (ctx, args) => {
    const row = await ctx.db.query("awardsOrders").withIndex("by_reference", q => q.eq("reference", args.reference)).unique();
    if (!row || row.status === "refunded") return;
    const data = JSON.parse(args.providerJson);
    const amount = Number(data.amount);
    if (row.status === "pending" || data.status !== "processed" || data.currency !== "GHS" || !Number.isSafeInteger(amount) || amount <= 0 || (data.transaction_reference !== row.reference && data.reference !== `refund_${row.reference}`)) throw new Error("Refund is not confirmed by Paystack.");
    const aliases = [...new Set([data.refund_reference, data.reference !== row.reference ? data.reference : undefined, data.id].filter(x => x !== undefined && x !== null && x !== "").map(String))];
    if (!aliases.length && amount === row.amountPesewas) aliases.push("full");
    if (!aliases.length) throw new Error("A provider reference is required to deduplicate partial refunds.");
    const providerKey = `${row.reference}:${aliases[0]}`;
    const priorRefunds = await ctx.db.query("awardsRefundEvents").withIndex("by_order", q => q.eq("orderId", row._id)).collect();
    const matching = priorRefunds.find(r => (r.aliases ?? [r.providerKey.slice(row.reference.length + 1)]).some(a => aliases.includes(a)));
    if (matching) {
      await ctx.db.patch(matching._id, { aliases: [...new Set([...(matching.aliases ?? [matching.providerKey.slice(row.reference.length + 1)]), ...aliases])] });
      return;
    }
    const totalRefund = (row.refundedPesewas ?? 0) + amount;
    if (totalRefund > row.amountPesewas) throw new Error("Refund exceeds the original payment.");
    const refundedVotes = row.kind === "vote" && row.fundsApplied ? Math.min(row.quantity, Math.ceil(totalRefund / 100)) : 0;
    const completesAttempt = Boolean(row.activeRefundReference ? aliases.includes(row.activeRefundReference) : row.status === "refund_requested" && row.refundRequestedPesewas === amount);
    const removeVotes = refundedVotes - (row.refundedVotes ?? 0);
    const candidate = await ctx.db.get(row.candidateId);
    if (removeVotes && candidate) await ctx.db.patch(candidate._id, { voteCount: Math.max(0, candidate.voteCount - removeVotes), updatedAt: Date.now() });
    const votes = await ctx.db.query("awardsVotes").withIndex("by_payment", q => q.eq("paymentReference", row.reference)).collect();
    for (const vote of votes) {
      if (refundedVotes >= row.quantity) await ctx.db.delete(vote._id);
      else await ctx.db.patch(vote._id, { quantity: row.quantity - refundedVotes });
    }
    for (const scope of [`season:${row.seasonId}`, `candidate:${row.candidateId}`]) await bumpAwardsLedger(ctx, scope, {
      paidVotes: -removeVotes, refundedPesewas: amount,
      knownNetPesewas: row.fundsApplied && row.feePesewas !== undefined ? -amount : 0,
      unverifiedFeeGrossPesewas: row.feePesewas === undefined ? -amount : 0,
      refundLiabilityPesewas: row.fundsApplied ? (row.status === "refund_requested" && (completesAttempt || totalRefund === row.amountPesewas) ? -(row.refundRequestedPesewas ?? row.amountPesewas - (row.refundedPesewas ?? 0)) : 0) : ["refund_required", "refund_requested"].includes(row.status) ? -amount : 0,
    });
    await ctx.db.insert("awardsRefundEvents", { providerKey, aliases, orderId: row._id, amountPesewas: amount, createdAt: Date.now() });
    await ctx.db.patch(row._id, { status: totalRefund === row.amountPesewas ? "refunded" : completesAttempt ? (row.fundsApplied ? "paid" : "refund_required") : row.status, ...(completesAttempt || totalRefund === row.amountPesewas ? { activeRefundReference: undefined, refundRequestedPesewas: undefined } : {}), votesApplied: row.fundsApplied && row.kind === "vote" && refundedVotes < row.quantity, refundedPesewas: totalRefund, refundedVotes });
  },
});
