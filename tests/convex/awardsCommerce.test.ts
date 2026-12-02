/** @vitest-environment edge-runtime */
/// <reference types="vite/client" />
import { convexTest } from "convex-test";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import schema from "../../convex/schema";
import { api, internal } from "../../convex/_generated/api";
import { createSessionToken } from "../../convex/sessionAuth";
import { executeConversationalReply } from "../../convex/chatConversationalCore";
import type { ActionCtx } from "../../convex/_generated/server";
import { getFunctionName } from "convex/server";
import { isQualifyingAwardsReply } from "../../convex/chatConversationalAcceptance";
vi.mock("../../convex/chatEngine", async importOriginal => ({
  ...await importOriginal<typeof import("../../convex/chatEngine")>(),
  completeChatWithFailover: vi.fn(async () => ({ providerId: "openai", content: "Hello! How can I help you today?", usedFallback: false })),
}));
const modules = import.meta.glob("../../convex/**/*.*s");
beforeEach(() => vi.stubEnv("SESSION_SIGNING_SECRET", "awards-test-secret"));
afterEach(() => { vi.useRealTimers(); vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

async function setup() {
  const t = convexTest(schema, modules);
  const owner = "creator@example.com", payer = "voter@example.com", other = "other@example.com";
  const ids = await t.run(async ({ db }) => {
    for (const email of [owner, payer, other]) await db.insert("users", { email, tokens: 0, plan: "free", tier: "free", credits: 0, subscriptionPlan: "free", starterCreditsGranted: true });
    const seasonId = await db.insert("awardsSeasons", { slug: "v2", title: "Awards", year: 2026, status: "voting_open", votingClosesAt: Date.now() + 30 * 86400000, rulesVersion: 2, tipsEnabled: true, promoPaymentsEnabled: false, operatorDisclosure: "Giga3 AI", createdAt: Date.now() - 1000, updatedAt: Date.now() });
    const categoryId = await db.insert("awardsCategories", { seasonId, slug: "creators", name: "Creators", description: "Creators", sortOrder: 1, eligibilityJson: "{}", publicVoteWeight: 40, judgingWeight: 40, assessmentWeight: 20, peoplesChoice: false, active: true, createdAt: Date.now(), updatedAt: Date.now() });
    const nominationId = await db.insert("awardsNominations", { seasonId, categoryId, nominatorUserId: owner, nomineeUserId: owner, nomineeDisplayName: "Creator", biography: "Original creator biography with enough useful detail.", portfolioLinksJson: "[]", selfApplication: true, status: "approved", nomineeConsentAt: Date.now(), createdAt: Date.now(), updatedAt: Date.now() });
    const candidateId = await db.insert("awardsCandidates", { seasonId, categoryId, nominationId, creatorUserId: owner, displayName: "Creator", biography: "Biography", portfolioLinksJson: "[]", displayCode: "GSA-2026-00001", shareToken: "public-share-token", status: "active", verifiedCreator: false, voteCount: 0, publishedAt: Date.now(), createdAt: Date.now(), updatedAt: Date.now() });
    return { seasonId, categoryId, candidateId };
  });
  return { t, ...ids, owner, payer, other, ownerToken: await createSessionToken(owner), token: await createSessionToken(payer), otherToken: await createSessionToken(other) };
}
async function order(s: Awaited<ReturnType<typeof setup>>, quantity = 3, kind: "vote" | "fund" = "vote") {
  if (kind === "vote") await s.t.mutation(api.gigaSocialAwards.castVote, { sessionToken: s.token, candidateId: s.candidateId });
  return s.t.mutation(internal.gigaSocialAwardsCommerce.prepare, { userId: s.payer, candidateId: s.candidateId, kind, quantity, ...(kind === "fund" ? { amountGhs: 5 } : {}) });
}
function provider(reference: string, amount: number, changes = {}) { return JSON.stringify({ reference, amount, currency: "GHS", status: "success", fees: 10, ...changes }); }

describe("awards payment and privacy boundaries", () => {
  it("merges discovered refund aliases across three different webhook representations", async () => {
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300) });
    for (const extra of [{ id: 42 }, { id: 42, refund_reference: "refund-42" }, { refund_reference: "refund-42" }]) {
      await s.t.mutation(internal.gigaSocialAwardsCommerce.completeRefund, { reference: row.reference, providerJson: JSON.stringify({ transaction_reference: row.reference, amount: 100, currency: "GHS", status: "processed", ...extra }) });
    }
    const stats = await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId });
    expect(stats?.values.refundedPesewas).toBe(100);
    expect(stats?.totalVotes).toBe(3);
  });

  it("tracks a partial provider refund's actual liability and clears it when processed", async () => {
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300) });
    await s.t.mutation(internal.paystack.processWebhookPayload, { payload: JSON.stringify({ event: "refund.pending", data: { transaction_reference: row.reference, refund_reference: null, amount: "100", currency: "GHS", status: "pending" } }) });
    const stats = () => s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId });
    expect((await stats())?.values.refundLiabilityPesewas).toBe(100);
    vi.stubEnv("PLATFORM_STATS_ADMIN_KEY", "awards-admin");
    await expect(s.t.action(api.paystack.refundAwardsPayment, { adminKey: "awards-admin", reference: row.reference, confirm: true })).rejects.toThrow("already processing");
    await s.t.mutation(internal.paystack.processWebhookPayload, { payload: JSON.stringify({ event: "refund.processed", data: { transaction_reference: row.reference, refund_reference: "provider-partial", amount: "100", currency: "GHS", status: "processed" } }) });
    expect((await stats())?.values.refundLiabilityPesewas).toBe(0);
    expect((await s.t.query(api.gigaSocialAwardsCommerce.myReceipts, { sessionToken: s.token }))[0].status).toBe("paid");
  });

  it("does not reopen a completed partial refund when pending notices arrive late", async () => {
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300) });
    await s.t.mutation(internal.paystack.processWebhookPayload, { payload: JSON.stringify({ event: "refund.processed", data: { transaction_reference: row.reference, refund_reference: "completed-partial", amount: "100", currency: "GHS", status: "processed" } }) });
    for (const refundReference of ["completed-partial", null]) {
      for (const state of ["pending", "processing"]) await s.t.mutation(internal.paystack.processWebhookPayload, { payload: JSON.stringify({ event: `refund.${state}`, data: { transaction_reference: row.reference, refund_reference: refundReference, amount: "100", currency: "GHS", status: state } }) });
    }
    const stats = await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId });
    expect(stats?.values.refundLiabilityPesewas ?? 0).toBe(0);
    expect((await s.t.query(api.gigaSocialAwardsCommerce.myReceipts, { sessionToken: s.token }))[0].status).toBe("paid");
    const next = await s.t.mutation(internal.gigaSocialAwardsCommerce.markRefundRequested, { reference: row.reference });
    expect(next.amountPesewas).toBe(200); expect(next.refundReference).toBeTruthy();
  });

  it("refreshes missing fees after a fully refunded transaction through the admin verifier", async () => {
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300, { fees: null }) });
    await s.t.mutation(internal.gigaSocialAwardsCommerce.completeRefund, { reference: row.reference, providerJson: JSON.stringify({ transaction_reference: row.reference, refund_reference: "full-refund", amount: 300, currency: "GHS", status: "processed" }) });
    vi.stubEnv("PAYSTACK_SECRET_KEY", "sk_live_test_fixture"); vi.stubEnv("PLATFORM_STATS_ADMIN_KEY", "awards-admin");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ status: true, data: JSON.parse(provider(row.reference, 300, { status: "reversed" })) }))));
    await s.t.action(api.paystack.verifyAwardsReceiptAsAdmin, { adminKey: "awards-admin", reference: row.reference });
    const stats = await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId });
    expect(stats?.values.feePesewas).toBe(10); expect(stats?.values.knownNetPesewas).toBe(-10);
  });
  it("retries a definitively rejected initialization immediately with a fresh order", async () => {
    vi.stubEnv("PAYSTACK_SECRET_KEY", "sk_live_test_fixture");
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ status: false, message: "Initialization rejected" }), { status: 400 }));
    vi.stubGlobal("fetch", fetchMock);
    const s = await setup();
    await s.t.mutation(api.gigaSocialAwards.castVote, { sessionToken: s.token, candidateId: s.candidateId });
    const args = { sessionToken: s.token, candidateId: s.candidateId, kind: "vote" as const, quantity: 1, acceptRules: true as const };
    await expect(s.t.action(api.paystack.initializeAwardsPayment, args)).rejects.toThrow("Initialization rejected");
    const old = (await s.t.query(api.gigaSocialAwardsCommerce.myReceipts, { sessionToken: s.token }))[0];
    expect(old.status).toBe("failed");
    fetchMock.mockImplementation(async () => new Response(JSON.stringify({ status: true, data: { authorization_url: "https://checkout.paystack.com/recovered" } }), { status: 200 }));
    const retried = await s.t.action(api.paystack.initializeAwardsPayment, args);
    expect(retried.reference).not.toBe(old.reference);
  });

  it("reconciles an uncertain initialization before retrying a missing transaction", async () => {
    vi.stubEnv("PAYSTACK_SECRET_KEY", "sk_live_test_fixture");
    const s = await setup();
    const old = await order(s, 1);
    const now = Date.now(); vi.spyOn(Date, "now").mockReturnValue(now + 91000);
    const fetchMock = vi.fn(async (url: string) => url.includes("/verify/") ? new Response(JSON.stringify({ status: false, message: "Transaction reference not found" }), { status: 404 }) : new Response(JSON.stringify({ status: true, data: { authorization_url: "https://checkout.paystack.com/recovered" } }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const next = await s.t.action(api.paystack.initializeAwardsPayment, { sessionToken: s.token, candidateId: s.candidateId, kind: "vote", quantity: 1, acceptRules: true });
    expect(next.reference).not.toBe(old.reference);
    expect(fetchMock.mock.calls[0][0]).toContain(`/verify/${old.reference}`);
  });

  it("retries failed refunds using a new stable provider reference", async () => {
    vi.stubEnv("PAYSTACK_SECRET_KEY", "sk_live_test_fixture"); vi.stubEnv("PLATFORM_STATS_ADMIN_KEY", "awards-admin");
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300) });
    const references: string[] = [];
    vi.stubGlobal("fetch", vi.fn(async (url: string, options?: RequestInit) => {
      if (url.includes("/refund?")) return new Response(JSON.stringify({ status: true, data: [] }));
      const request = JSON.parse(options!.body as string); references.push(request.reference);
      return new Response(JSON.stringify({ status: true, data: { reference: request.reference, amount: 300, currency: "GHS", status: references.length === 1 ? "failed" : "processed" } }));
    }));
    const args = { adminKey: "awards-admin", reference: row.reference, confirm: true as const };
    await expect(s.t.action(api.paystack.refundAwardsPayment, args)).rejects.toThrow("fresh refund reference");
    await expect(s.t.action(api.paystack.refundAwardsPayment, args)).resolves.toMatchObject({ status: "processed" });
    expect(references).toHaveLength(2); expect(references[0]).not.toBe(references[1]);
    expect((await s.t.run(({ db }) => db.get(s.candidateId)))?.voteCount).toBe(1);
  });
  it("keeps one free vote per person/category/season under retries", async () => {
    const s = await setup();
    const results = await Promise.allSettled([1, 2].map(() => s.t.mutation(api.gigaSocialAwards.castVote, { sessionToken: s.token, candidateId: s.candidateId })));
    expect(results.filter(r => r.status === "fulfilled")).toHaveLength(1);
    expect((await s.t.run(({ db }) => db.get(s.candidateId)))?.voteCount).toBe(1);
  });
  it("requires the free vote before paid votes and never trusts a client price", async () => {
    const s = await setup();
    await expect(s.t.mutation(internal.gigaSocialAwardsCommerce.prepare, { userId: s.payer, candidateId: s.candidateId, kind: "vote", quantity: 3 })).rejects.toThrow("free vote");
    const row = await order(s);
    expect(row.amountPesewas).toBe(300);
    const again = await s.t.mutation(internal.gigaSocialAwardsCommerce.prepare, { userId: s.payer, candidateId: s.candidateId, kind: "vote", quantity: 3, amountGhs: 0.01 });
    expect(again.reference).toBe(row.reference);
  });
  it("counts a verified payment once across webhook replays and callback verification", async () => {
    const s = await setup(), row = await order(s);
    const args = { reference: row.reference, paystackResponse: provider(row.reference, 300) };
    await s.t.mutation(internal.paystack.fulfillPayment, args);
    await s.t.mutation(internal.paystack.fulfillPayment, args);
    const stats = await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId });
    expect(stats).toMatchObject({ freeVotes: 1, paidVotes: 3, totalVotes: 4 });
    expect(stats.values.knownNetPesewas).toBe(290);
  });
  it.each([{ amount: 100 }, { currency: "USD" }, { status: "pending" }, { reference: "different" }, { amount: 400 }])("does not grant votes for mismatched verification %j", async changes => {
    const s = await setup(), row = await order(s);
    await expect(s.t.mutation(internal.gigaSocialAwardsCommerce.fulfill, { reference: row.reference, paystackResponse: provider(row.reference, 300, changes) })).rejects.toThrow("mismatch");
    expect((await s.t.run(({ db }) => db.get(s.candidateId)))?.voteCount).toBe(1);
  });
  it("does not expose financial data or vote totals through either public candidate query", async () => {
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300) });
    const one = await s.t.query(api.gigaSocialAwards.getPublicCandidate, { displayCode: "GSA-2026-00001" });
    const list = await s.t.query(api.gigaSocialAwards.listPublicCandidates, { seasonSlug: "v2" });
    for (const result of [one, ...list]) { expect(result).not.toHaveProperty("voteCount"); expect(result).not.toHaveProperty("paidVotes"); expect(result).not.toHaveProperty("creatorUserId"); }
    await expect(s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.otherToken, candidateId: s.candidateId })).rejects.toThrow("Only the applicant");
    await expect(s.t.query(api.gigaSocialAwardsCommerce.adminLedger, { seasonId: s.seasonId })).rejects.toThrow("Unauthorized");
    expect(await s.t.query(api.gigaSocialAwardsCommerce.myReceipts, { sessionToken: s.otherToken })).toEqual([]);
    const stats = await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId });
    expect(JSON.stringify(stats)).not.toContain(s.payer);
  });
  it("records cash contributions without votes or crediting a creator tip balance", async () => {
    const s = await setup(), row = await order(s, 1, "fund");
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 500) });
    expect((await s.t.run(({ db }) => db.get(s.candidateId)))?.voteCount).toBe(0);
    expect(await s.t.run(({ db }) => db.query("socialCreatorGifts").collect())).toEqual([]);
  });
  it("records a late payment as a refund liability instead of votes", async () => {
    const s = await setup(), row = await order(s);
    await s.t.run(({ db }) => db.patch(s.seasonId, { status: "judging" }));
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300) });
    expect((await s.t.query(api.gigaSocialAwardsCommerce.myReceipts, { sessionToken: s.token }))[0].status).toBe("refund_required");
    expect((await s.t.run(({ db }) => db.get(s.candidateId)))?.voteCount).toBe(1);
  });
  it("removes refunded votes once and does not treat a pending refund as completed", async () => {
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300) });
    await s.t.mutation(internal.gigaSocialAwardsCommerce.markRefundRequested, { reference: row.reference });
    const args = { reference: row.reference, providerJson: JSON.stringify({ reference: `refund_${row.reference}`, amount: 300, currency: "GHS", status: "processed" }) };
    await expect(s.t.mutation(internal.gigaSocialAwardsCommerce.completeRefund, { ...args, providerJson: args.providerJson.replace("processed", "pending") })).rejects.toThrow("not confirmed");
    await s.t.mutation(internal.gigaSocialAwardsCommerce.completeRefund, args);
    await s.t.mutation(internal.gigaSocialAwardsCommerce.completeRefund, args);
    const stats = await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId });
    expect(stats).toMatchObject({ freeVotes: 1, paidVotes: 0, totalVotes: 1 });
    expect(stats.values.refundedPesewas).toBe(300);
    expect(stats.values.refundLiabilityPesewas).toBe(0);
  });
  it("leaves receipts with unknown fees out of verified net receipts", async () => {
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300, { fees: null }) });
    const stats = await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId });
    expect(stats.values.knownNetPesewas).toBe(0);
    expect(stats.values.unverifiedFeeGrossPesewas).toBe(300);
  });
  it("rejects a tampered session before it can initialize a real charge", async () => {
    vi.stubEnv("PAYSTACK_SECRET_KEY", "sk_live_test_fixture");
    const fetchMock = vi.fn(); vi.stubGlobal("fetch", fetchMock);
    const s = await setup();
    await expect(s.t.action(api.paystack.initializeAwardsPayment, { sessionToken: "forged", candidateId: s.candidateId, kind: "vote", quantity: 1, acceptRules: true })).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("initializes the exact server price once and reuses checkout without another request", async () => {
    vi.stubEnv("PAYSTACK_SECRET_KEY", "sk_live_test_fixture");
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ status: true, data: { authorization_url: "https://checkout.paystack.com/awards-test" } }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const s = await setup();
    await s.t.mutation(api.gigaSocialAwards.castVote, { sessionToken: s.token, candidateId: s.candidateId });
    const args = { sessionToken: s.token, candidateId: s.candidateId, kind: "vote" as const, quantity: 3, amountGhs: 0.01, acceptRules: true as const };
    const first = await s.t.action(api.paystack.initializeAwardsPayment, args);
    const second = await s.t.action(api.paystack.initializeAwardsPayment, args);
    expect(first.reference).toBe(second.reference);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(JSON.parse((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body as string)).toMatchObject({ amount: 300, currency: "GHS", reference: first.reference });
  });

  it("processes partial and full refund webhooks exactly once", async () => {
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300) });
    const partial = { payload: JSON.stringify({ event: "refund.processed", data: { transaction_reference: row.reference, refund_reference: "refund-one", amount: "100", currency: "GHS", status: "processed" } }) };
    await s.t.mutation(internal.paystack.processWebhookPayload, partial);
    await s.t.mutation(internal.paystack.processWebhookPayload, partial);
    expect((await s.t.run(({ db }) => db.get(s.candidateId)))?.voteCount).toBe(3);
    await s.t.mutation(internal.paystack.processWebhookPayload, { payload: JSON.stringify({ event: "refund.processed", data: { transaction_reference: row.reference, refund_reference: "refund-two", amount: "200", currency: "GHS", status: "processed" } }) });
    expect((await s.t.run(({ db }) => db.get(s.candidateId)))?.voteCount).toBe(1);
    const stats = await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId });
    expect(stats.values.refundedPesewas).toBe(300);
    expect(stats.values.knownNetPesewas).toBe(-10);
  });

  it("verifies webhook signatures before recording cash votes", async () => {
    const secret = "sk_live_webhook_fixture";
    vi.stubEnv("PAYSTACK_SECRET_KEY", secret);
    const s = await setup(), row = await order(s);
    const body = JSON.stringify({ event: "charge.success", data: JSON.parse(provider(row.reference, 300)) });
    const denied = await s.t.fetch("/paystack/webhook", { method: "POST", body, headers: { "x-paystack-signature": "forged" } });
    expect(denied.status).toBe(401);
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-512" }, false, ["sign"]);
    const signed = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
    const signature = [...new Uint8Array(signed)].map(byte => byte.toString(16).padStart(2, "0")).join("");
    const accepted = await s.t.fetch("/paystack/webhook", { method: "POST", body, headers: { "x-paystack-signature": signature } });
    expect(accepted.status).toBe(200);
    expect((await s.t.run(({ db }) => db.get(s.candidateId)))?.voteCount).toBe(4);
  });

  it("keeps provider-pending payments pending and allows failed payments to settle later", async () => {
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.markPaymentFailed, { reference: row.reference, paystackResponse: provider(row.reference, 300, { status: "pending" }) });
    expect((await s.t.query(api.gigaSocialAwardsCommerce.myReceipts, { sessionToken: s.token }))[0].status).toBe("pending");
    await s.t.mutation(internal.paystack.markPaymentFailed, { reference: row.reference, paystackResponse: provider(row.reference, 300, { status: "failed" }) });
    expect((await s.t.query(api.gigaSocialAwardsCommerce.myReceipts, { sessionToken: s.token }))[0].status).toBe("failed");
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300) });
    expect((await s.t.run(({ db }) => db.get(s.candidateId)))?.voteCount).toBe(4);
  });

  it("refreshes previously unknown fees without duplicating receipts", async () => {
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300, { fees: null }) });
    for (let i = 0; i < 2; i++) await s.t.mutation(internal.gigaSocialAwardsCommerce.refreshFee, { reference: row.reference, providerJson: provider(row.reference, 300) });
    const stats = await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId });
    expect(stats.values.knownNetPesewas).toBe(290);
    expect(stats.values.unverifiedFeeGrossPesewas).toBe(0);
  });
});

describe("new active referrals and stage gates", () => {
  it("opens a separate same-year version 2 season only with a future voting close", async () => {
    const s = await setup(); vi.stubEnv("PLATFORM_STATS_ADMIN_KEY", "awards-admin");
    const result = await s.t.mutation(api.gigaSocialAwardsAdmin.bootstrapSeason, { adminKey: "awards-admin", year: 2026, slug: "gsa-2026-v2", title: "Community Growth Edition" });
    const args = { adminKey: "awards-admin", seasonId: result.seasonId, status: "voting_open" as const, confirm: true };
    await expect(s.t.mutation(api.gigaSocialAwardsAdmin.setSeasonStatus, args)).rejects.toThrow("closing date");
    await expect(s.t.mutation(api.gigaSocialAwardsAdmin.setSeasonStatus, { ...args, votingClosesAt: Date.now() + 86400000 })).resolves.toMatchObject({ ok: true });
    expect((await s.t.query(api.gigaSocialAwards.listPublicSeasons, {}))[0].slug).toBe("gsa-2026-v2");
  });
  it.each([
    [{ providerId: "local_fallback", content: "The service could not create your image." }, false],
    [{ providerId: "policy", content: "This request is blocked." }, false],
    [{ providerId: "gemini", content: "Here is an explanation of fractions.", usedFallback: true }, true],
  ] as const)("only counts successful delivered replies: %j", (reply, expected) => {
    expect(isQualifyingAwardsReply(reply)).toBe(expected);
  });

  it("preserves legacy assessment eligibility without referral gates", async () => {
    const s = await setup(); vi.stubEnv("PLATFORM_STATS_ADMIN_KEY", "awards-admin");
    await s.t.run(({ db }) => db.patch(s.seasonId, { rulesVersion: undefined }));
    await expect(s.t.mutation(api.gigaSocialAwardsAdmin.submitAssessmentScore, { adminKey: "awards-admin", candidateId: s.candidateId, assessorUserId: "assessor", stage: "semi_final", scoresJson: '{"quality":80}' })).resolves.toMatchObject({ ok: true });
    expect((await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId }))?.rulesVersion).toBe(1);
  });

  it("keeps an inactive applicant's authenticated dashboard independent of their public page", async () => {
    const s = await setup();
    await s.t.run(({ db }) => db.patch(s.candidateId, { status: "withdrawn" }));
    expect(await s.t.query(api.gigaSocialAwards.getPublicCandidate, { displayCode: "GSA-2026-00001" })).toMatchObject({ unavailable: true });
    expect((await s.t.query(api.gigaSocialAwardsCommerce.myCandidates, { sessionToken: s.ownerToken }))[0]).toMatchObject({ candidateId: s.candidateId, status: "withdrawn" });
    expect(await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId })).toMatchObject({ totalVotes: 0 });
  });
  it("qualifies referrals through real conversational-success accounting on two days", async () => {
    const s = await setup();
    await s.t.mutation(api.gigaSocialAwardsGrowth.claimReferral, { sessionToken: s.token, candidateId: s.candidateId });
    const ctx = {
      runQuery: async (ref: unknown) => getFunctionName(ref as never).includes("loadReplyContext") ? { user: { subscriptionPlan: "free", credits: 25 }, history: [] } : { requiresChildAiMode: false, category: "adult" },
      runMutation: async (ref: unknown, args: unknown) => getFunctionName(ref as never).includes("recordAiRequestInternal") ? s.t.mutation(ref as never, args as never) : { written: true },
    } as unknown as ActionCtx;
    const args = { conversationId: "test-conversation" as never, userId: s.payer, content: "Hello", mode: "general", since: Date.now() };
    await executeConversationalReply(ctx, args);
    vi.useFakeTimers(); vi.setSystemTime(Date.now() + 86400000);
    await executeConversationalReply(ctx, { ...args, since: Date.now() });
    const ownerToken = await createSessionToken(s.owner);
    expect((await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: ownerToken, candidateId: s.candidateId }))?.verifiedReferrals).toBe(1);
  });
  it("counts two different usage days once, not repeated events or page opens", async () => {
    const s = await setup();
    await s.t.mutation(api.gigaSocialAwardsGrowth.claimReferral, { sessionToken: s.token, candidateId: s.candidateId });
    await s.t.mutation(api.gigaSocialAwardsGrowth.claimReferral, { sessionToken: s.token, candidateId: s.candidateId });
    for (let i = 0; i < 3; i++) await s.t.mutation(internal.platformStatsRecorder.recordAiRequestInternal, { userId: s.payer, failed: false });
    expect((await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: s.ownerToken, candidateId: s.candidateId })).verifiedReferrals).toBe(0);
    vi.useFakeTimers(); vi.setSystemTime(Date.now() + 86400000);
    await s.t.mutation(internal.platformStatsRecorder.recordAiRequestInternal, { userId: s.payer, failed: false });
    await s.t.mutation(internal.platformStatsRecorder.recordAiRequestInternal, { userId: s.payer, failed: false });
    const token = await createSessionToken(s.owner);
    expect((await s.t.query(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken: token, candidateId: s.candidateId })).verifiedReferrals).toBe(1);
  });
  it("rejects self-referrals, old accounts, and final advancement below 100", async () => {
    const s = await setup();
    await expect(s.t.mutation(api.gigaSocialAwardsGrowth.claimReferral, { sessionToken: s.ownerToken, candidateId: s.candidateId })).rejects.toThrow("new accounts");
    await s.t.run(({ db }) => db.patch(s.seasonId, { createdAt: Date.now() + 1 }));
    await expect(s.t.mutation(api.gigaSocialAwardsGrowth.claimReferral, { sessionToken: s.token, candidateId: s.candidateId })).rejects.toThrow("new accounts");
    vi.stubEnv("PLATFORM_STATS_ADMIN_KEY", "awards-admin");
    await expect(s.t.mutation(api.gigaSocialAwardsAdmin.publishFinalists, { adminKey: "awards-admin", categoryId: s.categoryId, candidateIds: [s.candidateId], confirm: true })).rejects.toThrow();
    await expect(s.t.mutation(api.gigaSocialAwardsAdmin.adoptGrowthVotingRules, { adminKey: "awards-admin", seasonId: s.seasonId, confirm: true })).rejects.toThrow("before nominations");
  });

  it("enforces qualification at 5 and semi-final assessment at 25 on the server", async () => {
    const s = await setup(); vi.stubEnv("PLATFORM_STATS_ADMIN_KEY", "awards-admin");
    const args = { adminKey: "awards-admin", candidateId: s.candidateId, assessorUserId: "assessor", scoresJson: '{"quality":80}' };
    await expect(s.t.mutation(api.gigaSocialAwardsAdmin.submitAssessmentScore, args)).rejects.toThrow("threshold");
    const scope = `growth:${s.seasonId}:${s.owner}`;
    const id = await s.t.run(({ db }) => db.insert("awardsLedger", { scope, values: { qualifiedReferrals: 5 } }));
    await expect(s.t.mutation(api.gigaSocialAwardsAdmin.submitAssessmentScore, args)).resolves.toMatchObject({ ok: true });
    await expect(s.t.mutation(api.gigaSocialAwardsAdmin.submitAssessmentScore, { ...args, stage: "semi_final" })).rejects.toThrow("threshold");
    await s.t.run(({ db }) => db.patch(id, { values: { qualifiedReferrals: 25 } }));
    await expect(s.t.mutation(api.gigaSocialAwardsAdmin.submitAssessmentScore, { ...args, stage: "semi_final" })).resolves.toMatchObject({ ok: true });
  });

  it("advances a reviewed creator at 100 verified referrals and rejects an inactive creator", async () => {
    const s = await setup(); vi.stubEnv("PLATFORM_STATS_ADMIN_KEY", "awards-admin");
    await s.t.run(async ({ db }) => {
      await db.insert("socialProfiles", { userId: s.owner, displayName: "Creator", handle: "creator", skills: [], interests: [], createdAt: Date.now(), updatedAt: Date.now() });
      for (let i = 0; i < 5; i++) await db.insert("socialPosts", { authorId: s.owner, body: `Original reviewed post ${i}`, postType: "text", likeCount: 0, commentCount: 0, shareCount: 0, contentRightsDeclaration: "original", copyrightScreeningStatus: "clear", createdAt: Date.now(), updatedAt: Date.now() });
      await db.insert("awardsLedger", { scope: `growth:${s.seasonId}:${s.owner}`, values: { qualifiedReferrals: 100 } });
    });
    const args = { adminKey: "awards-admin", categoryId: s.categoryId, candidateIds: [s.candidateId], confirm: true };
    await expect(s.t.mutation(api.gigaSocialAwardsAdmin.publishFinalists, args)).resolves.toMatchObject({ ok: true });
    await s.t.run(({ db }) => db.patch(s.candidateId, { status: "disqualified" }));
    await expect(s.t.mutation(api.gigaSocialAwardsAdmin.publishFinalists, args)).rejects.toThrow("Inactive");
  });

  it("deduplicates refund IDs and references across API and webhook representations", async () => {
    const s = await setup(), row = await order(s);
    await s.t.mutation(internal.paystack.fulfillPayment, { reference: row.reference, paystackResponse: provider(row.reference, 300) });
    await s.t.mutation(internal.gigaSocialAwardsCommerce.completeRefund, { reference: row.reference, providerJson: JSON.stringify({ transaction_reference: row.reference, reference: "custom-partial", id: 42, amount: 100, currency: "GHS", status: "processed" }) });
    await s.t.mutation(internal.gigaSocialAwardsCommerce.completeRefund, { reference: row.reference, providerJson: JSON.stringify({ transaction_reference: row.reference, id: 42, amount: 100, currency: "GHS", status: "processed" }) });
    expect((await s.t.run(({ db }) => db.get(s.candidateId)))?.voteCount).toBe(3);
  });
});
