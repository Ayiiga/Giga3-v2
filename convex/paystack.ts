import { socialBoostOptions } from "./socialBoostOptions";
import {
  action,
  httpAction,
  internalMutation,
  internalQuery,
  query,
} from "./_generated/server";
import type { ActionCtx } from "./_generated/server";
import type { Doc } from "./_generated/dataModel";
import { api, internal } from "./_generated/api";
import { v } from "convex/values";
import { getCreditPack } from "./creditPacks";
import { getVideoCreditPack, getVideoSubscription, VIDEO_SUBSCRIPTION_PERIOD_MS } from "./videoPlans";
import {
  getPlanMonthlyCredits,
  getPlanPriceGhs,
  productIdToPlanId,
  SUBSCRIPTION_PLANS,
  type PaidPlanId,
} from "./subscriptionPlans";
import {
  assertPaystackProductionReady,
  getPaystackMode,
  getPaystackSecret,
  parsePaystackAmountPesewas,
} from "./paystackConfig";
import { requireSession } from "./auth";
import { sessionArgs } from "./validators";
import { toClientPaymentView } from "./paymentViews";
import {
  appliesPlatformFee,
  computePlatformFeeGhs,
} from "./platformRevenue";
import { withRetries } from "./mediaUtils";
import { getCreatorTipTier } from "./gigaSocialEconomy";
import { adminCredentialArgs, ensureAdminAccess } from "./adminAccess";
import { extractReusableAuthorization } from "./subscriptionRenewalLogic";
import {
  FOUNDING_MEMBERS_PRODUCT_ID,
  getFoundingMembersProduct,
} from "./foundingMembersOffer";

const PAYSTACK_BASE = "https://api.paystack.co";

/** Ghana checkout channels — MoMo, cards, bank, USSD, etc. */
const PAYSTACK_CHANNELS = [
  "card",
  "mobile_money",
  "ussd",
  "bank",
  "bank_transfer",
  "qr",
] as const;

/** Allowlist-filter requested checkout channels; fall back to all channels. */
function sanitizePaystackChannels(requested: string[] | undefined): string[] {
  if (!requested || requested.length === 0) return [...PAYSTACK_CHANNELS];
  const allowed = new Set<string>(PAYSTACK_CHANNELS);
  const filtered = requested
    .map((c) => c.trim().toLowerCase())
    .filter((c) => allowed.has(c));
  return filtered.length > 0 ? [...new Set(filtered)] : [...PAYSTACK_CHANNELS];
}

function paystackSecret(): string {
  const key = getPaystackSecret();
  if (!key) throw new Error("PAYSTACK_SECRET_KEY is not configured");
  return key;
}

function parsePaystackCurrency(paystackResponse: string): string | null {
  try {
    const parsed = JSON.parse(paystackResponse) as {
      currency?: string;
      data?: { currency?: string };
    };
    const currency = parsed.currency ?? parsed.data?.currency;
    return typeof currency === "string" ? currency.toUpperCase() : null;
  } catch {
    return null;
  }
}

/**
 * The charged amount/currency must match the record we created at initialize.
 */
function validatePaymentAmount(record: { amountGhs: number }, paystackResponse: string) {
  const currency = parsePaystackCurrency(paystackResponse);
  if (currency !== "GHS") {
    throw new Error(`Payment currency mismatch: expected GHS, got ${currency ?? "no currency"}`);
  }
  const pesewas = parsePaystackAmountPesewas(paystackResponse);
  if (pesewas === null) {
    // Fail closed: never grant credits/subscriptions without a parseable charged amount.
    throw new Error(
      "Payment amount missing from Paystack response — cannot fulfil safely"
    );
  }
  const expected = toPesewas(record.amountGhs);
  if (pesewas < expected) {
    throw new Error(
      `Payment amount mismatch: expected ${expected} pesewas, got ${pesewas}`
    );
  }
}

export function toPesewas(ghs: number): number {
  return Math.round(ghs * 100);
}

class PaystackHttpError extends Error {
  constructor(message: string, readonly httpStatus: number) { super(message); }
}

export async function paystackPost(path: string, body: unknown, timeoutMs?: number) {
  return withRetries(
    `paystack POST ${path}`,
    async () => {
      const res = await fetch(`${PAYSTACK_BASE}${path}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${paystackSecret()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        ...(timeoutMs ? { signal: AbortSignal.timeout(timeoutMs) } : {}),
      });
      const data = await res.json();
      if (!res.ok || !data.status) {
        throw new PaystackHttpError(data.message ?? "Paystack request failed", res.status);
      }
      return data;
    },
    { attempts: 3, baseDelayMs: 600 }
  );
}

async function paystackGet(path: string) {
  return withRetries(
    `paystack GET ${path}`,
    async () => {
      const res = await fetch(`${PAYSTACK_BASE}${path}`, {
        headers: { Authorization: `Bearer ${paystackSecret()}` },
      });
      const data = await res.json();
      if (!res.ok || !data.status) {
        throw new PaystackHttpError(data.message ?? "Paystack verify failed", res.status);
      }
      return data;
    },
    { attempts: 3, baseDelayMs: 600 }
  );
}

function getProduct(productId: string) {
  const planId = productIdToPlanId(productId);
  if (planId) {
    const amountGhs = getPlanPriceGhs(planId);
    return {
      label: SUBSCRIPTION_PLANS[planId].label,
      amountGhs,
      type: "subscription" as const,
      planId,
      credits: getPlanMonthlyCredits(planId),
    };
  }

  const pack = getCreditPack(productId);
  if (pack) {
    return {
      label: pack.label,
      amountGhs: pack.amountGhs,
      type: pack.type,
      credits: pack.credits,
      planId: undefined,
    };
  }

  const videoSub = getVideoSubscription(productId);
  if (videoSub) {
    return {
      label: videoSub.label,
      amountGhs: videoSub.amountGhs,
      type: videoSub.type,
      videoCredits: videoSub.videoCredits,
      videoPlanId: videoSub.planId,
      planId: undefined,
    };
  }

  const videoPack = getVideoCreditPack(productId);
  if (videoPack) {
    return {
      label: videoPack.label,
      amountGhs: videoPack.amountGhs,
      type: videoPack.type,
      videoCredits: videoPack.videoCredits,
      planId: undefined,
    };
  }

  if (productId === FOUNDING_MEMBERS_PRODUCT_ID) {
    return getFoundingMembersProduct();
  }

  throw new Error("Unknown product");
}

function getMarketplaceProduct(listing: {
  _id: string;
  title: string;
  priceGhs: number;
  creatorId: string;
}) {
  return {
    label: listing.title,
    amountGhs: listing.priceGhs,
    type: "marketplace" as const,
    marketplaceListingId: listing._id,
    creatorId: listing.creatorId,
  };
}

function paystackKeyMode(key: string): "live" | "test" | "unknown" {
  if (key.startsWith("pk_live_") || key.startsWith("sk_live_")) return "live";
  if (key.startsWith("pk_test_") || key.startsWith("sk_test_")) return "test";
  return "unknown";
}

/** Public checkout config for Paystack Inline (popup). Secret key stays server-only. */
export const getClientConfig = query({
  args: {},
  handler: async () => {
    const publicKey = process.env.PAYSTACK_PUBLIC_KEY?.trim();
    if (!publicKey) {
      return { enabled: false as const };
    }
    const mode = paystackKeyMode(publicKey);
    const secret = process.env.PAYSTACK_SECRET_KEY?.trim();
    const keyMismatch =
      Boolean(secret) &&
      paystackKeyMode(secret) !== "unknown" &&
      mode !== "unknown" &&
      paystackKeyMode(secret) !== mode;

    return {
      enabled: true as const,
      publicKey,
      mode,
      currency: "GHS" as const,
      keyMismatch,
    };
  },
});

export const getPaymentByReferenceInternal = internalQuery({
  args: { reference: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("payments")
      .withIndex("by_reference", (q) => q.eq("reference", args.reference))
      .first();
  },
});

/** Authenticated — returns only the caller's payment with client-safe fields. */
export const getPaymentByReference = query({
  args: {
    reference: v.string(),
    ...sessionArgs,
  },
  handler: async (ctx, args) => {
    const userId = await requireSession(args.sessionToken, ctx);
    const record = await ctx.db
      .query("payments")
      .withIndex("by_reference", (q) => q.eq("reference", args.reference))
      .first();
    if (!record || record.userId !== userId) return null;
    return toClientPaymentView(record);
  },
});

/** Client-safe Paystack configuration status (no secrets). */
export const getPaystackStatus = query({
  args: {},
  handler: async () => {
    const mode = getPaystackMode();
    const requireLive = process.env.PAYSTACK_REQUIRE_LIVE === "true";
    const frontend = process.env.FRONTEND_URL ?? "https://www.giga3ai.com";
    return {
      mode,
      requireLive,
      frontendUrl: frontend,
      liveReady: mode === "live",
      webhookPath: "/paystack/webhook",
    };
  },
});

export const createPendingPayment = internalMutation({
  args: {
    userId: v.string(),
    reference: v.string(),
    productId: v.string(),
    type: v.union(
      v.literal("subscription"),
      v.literal("credits"),
      v.literal("video_subscription"),
      v.literal("video_credits"),
      v.literal("marketplace"),
      v.literal("creator_gift"),
      v.literal("boost_campaign"),
      v.literal("awards_vote"),
      v.literal("awards_fund"),
      v.literal("exam_founding_premium")
    ),
    amountGhs: v.number(),
    planId: v.optional(
      v.union(v.literal("basic"), v.literal("pro"), v.literal("premium"))
    ),
    creditsGranted: v.optional(v.number()),
    videoCreditsGranted: v.optional(v.number()),
    videoPlanId: v.optional(v.string()),
    marketplaceListingId: v.optional(v.id("marketplaceListings")),
    creatorId: v.optional(v.string()),
    giftType: v.optional(v.string()),
    giftPostId: v.optional(v.id("socialPosts")),
    giftMessage: v.optional(v.string()),
    boostTargetType: v.optional(
      v.union(
        v.literal("post"),
        v.literal("video"),
        v.literal("marketplace"),
        v.literal("business")
      )
    ),
    boostTargetId: v.optional(v.string()),
    boostDurationDays: v.optional(v.number()),
    boostOptions: v.optional(socialBoostOptions),
    isRenewal: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("payments", {
      userId: args.userId,
      provider: "paystack",
      reference: args.reference,
      productId: args.productId,
      type: args.type,
      amountGhs: args.amountGhs,
      planId: args.planId,
      creditsGranted: args.creditsGranted,
      videoCreditsGranted: args.videoCreditsGranted,
      videoPlanId: args.videoPlanId,
      marketplaceListingId: args.marketplaceListingId,
      creatorId: args.creatorId,
      giftType: args.giftType,
      giftPostId: args.giftPostId,
      giftMessage: args.giftMessage,
      boostTargetType: args.boostTargetType,
      boostTargetId: args.boostTargetId,
      boostDurationDays: args.boostDurationDays,
      boostOptions: args.boostOptions,
      isRenewal: args.isRenewal,
      status: "pending",
      createdAt: Date.now(),
    });
  },
});

export const fulfillPayment = internalMutation({
  args: {
    reference: v.string(),
    paystackResponse: v.string(),
    /** @deprecated Ignored — amount/currency mismatches never fulfil. Kept for call-site compatibility. */
    strictAmountCheck: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const record = await ctx.db
      .query("payments")
      .withIndex("by_reference", (q) => q.eq("reference", args.reference))
      .first();
    if (!record) throw new Error("Payment record not found");
    if (record.status === "success") return { alreadyFulfilled: true as const };

    try {
      validatePaymentAmount(record, args.paystackResponse);
    } catch (amountErr) {
      // Underpaid or wrong-currency charge: record it, alert, and never grant value.
      console.error("[paystack] amount validation:", amountErr);
      await ctx.db.patch(record._id, {
        status: "failed",
        paystackResponse: args.paystackResponse,
      });
      await ctx.runMutation(internal.securityMonitoring.recordSecurityEvent, {
        eventType: "payment_amount_mismatch",
        severity: "high",
        message: amountErr instanceof Error ? amountErr.message : "Payment amount mismatch",
        email: record.userId,
        metadata: JSON.stringify({ reference: record.reference, productId: record.productId }),
      });
      throw amountErr;
    }

    // Save reusable card authorizations so subscriptions can renew automatically.
    if (record.type === "subscription" || record.type === "video_subscription") {
      const auth = extractReusableAuthorization(args.paystackResponse);
      if (auth) {
        await ctx.runMutation(internal.subscriptionRenewal.saveAuthorization, {
          userId: record.userId,
          sourceReference: record.reference,
          ...auth,
          customerEmail: auth.customerEmail ?? record.userId,
        });
      }
    }

    if (record.type === "awards_vote" || record.type === "awards_fund") {
      await ctx.runMutation(internal.gigaSocialAwardsCommerce.fulfill, {
        reference: record.reference, paystackResponse: args.paystackResponse,
      });
    } else if (record.type === "subscription" && record.planId) {
      const planId = record.planId as PaidPlanId;
      const creditsToGrant =
        record.creditsGranted ?? getPlanMonthlyCredits(planId);
      await ctx.runMutation(internal.subscriptions.activateSubscription, {
        userId: record.userId,
        planId: record.planId,
        paystackReference: record.reference,
        paymentId: record._id,
        creditsToGrant,
        source: record.isRenewal ? "renewal" : "checkout",
      });
      await ctx.runMutation(internal.credits.grantCreditsInternal, {
        userId: record.userId,
        credits: creditsToGrant,
        action: "subscription_refill",
        reference: record.reference,
        setBalance: true,
      });
    } else if (record.type === "credits" && record.creditsGranted) {
      await ctx.runMutation(internal.credits.grantCreditsInternal, {
        userId: record.userId,
        credits: record.creditsGranted,
        action: "credit_purchase",
        reference: record.reference,
      });
    } else if (record.type === "video_subscription" && record.videoPlanId) {
      const videoCredits =
        record.videoCreditsGranted ??
        getVideoSubscription(record.videoPlanId)?.videoCredits ??
        0;
      await ctx.runMutation(internal.videoInternal.activateVideoSubscriptionInternal, {
        userId: record.userId,
        planId: record.videoPlanId,
        paystackReference: record.reference,
        paymentId: record._id,
        videoCreditsToGrant: videoCredits,
        periodMs: VIDEO_SUBSCRIPTION_PERIOD_MS,
      });
      await ctx.runMutation(internal.videoCredits.grantVideoCreditsInternal, {
        userId: record.userId,
        credits: videoCredits,
        action: "video_subscription_refill",
        reference: record.reference,
        setBalance: true,
      });
    } else if (record.type === "video_credits" && record.videoCreditsGranted) {
      await ctx.runMutation(internal.videoCredits.grantVideoCreditsInternal, {
        userId: record.userId,
        credits: record.videoCreditsGranted,
        action: "video_pack_purchase",
        reference: record.reference,
      });
    } else if (record.type === "marketplace" && record.marketplaceListingId) {
      await ctx.runMutation(internal.marketplacePayments.fulfillMarketplacePurchaseInternal, {
        reference: record.reference,
        buyerId: record.userId,
        listingId: record.marketplaceListingId,
        amountGhs: record.amountGhs,
      });
    } else if (
      record.type === "creator_gift" &&
      record.creatorId &&
      record.giftType
    ) {
      await ctx.runMutation(internal.gigaSocialEconomy.fulfillCreatorGiftInternal, {
        reference: record.reference,
        senderId: record.userId,
        creatorId: record.creatorId,
        giftType: record.giftType,
        amountGhs: record.amountGhs,
        postId: record.giftPostId,
        message: record.giftMessage,
      });
    } else if (
      record.type === "boost_campaign" &&
      record.boostTargetType &&
      record.boostTargetId &&
      record.boostDurationDays
    ) {
      await ctx.runMutation(internal.gigaSocialEconomy.activateBoostCampaignInternal, {
        reference: record.reference,
        creatorId: record.userId,
        targetType: record.boostTargetType,
        targetId: record.boostTargetId,
        budgetGhs: record.amountGhs,
        durationDays: record.boostDurationDays,
        options: record.boostOptions,
      });
    } else if (record.type === "exam_founding_premium") {
      await ctx.runMutation(
        internal.foundingMembersOffer.fulfillFoundingMembersPurchase,
        {
          userId: record.userId,
          paymentReference: record.reference,
          amountGhs: record.amountGhs,
        }
      );
    }

    // Mark paid only after every downstream fulfilment has completed.
    // If a step throws, keep the payment retryable; fulfilment operations use
    // payment references to make replay safe.
    await ctx.db.patch(record._id, {
      status: "success",
      paystackResponse: args.paystackResponse,
      ...(appliesPlatformFee(record.type)
        ? { platformFeeGhs: computePlatformFeeGhs(record.amountGhs) }
        : {}),
    });

    if (record.type === "subscription" && record.planId && !record.isRenewal) {
      await ctx.scheduler.runAfter(0, internal.platformStats.recordHomepageSubscription, {
        paymentId: record._id,
      });
    }

    return { alreadyFulfilled: false as const };
  },
});

export const markPaymentFailed = internalMutation({
  args: {
    reference: v.string(),
    paystackResponse: v.string(),
  },
  handler: async (ctx, args) => {
    const record = await ctx.db
      .query("payments")
      .withIndex("by_reference", (q) => q.eq("reference", args.reference))
      .first();
    if (!record || record.status === "success") return { updated: false as const };
    if (record.type === "awards_vote" || record.type === "awards_fund") {
      const response = JSON.parse(args.paystackResponse);
      const state = (response.data ?? response).status;
      if (["pending", "processing", "ongoing", "queued"].includes(state)) return { updated: false as const };
      await ctx.runMutation(internal.gigaSocialAwardsCommerce.markFailed, { reference: args.reference });
    }
    await ctx.db.patch(record._id, {
      status: "failed",
      paystackResponse: args.paystackResponse,
    });
    if (record.type === "exam_founding_premium") {
      await ctx.runMutation(
        internal.foundingMembersOffer.releaseReservationByReference,
        { paymentReference: args.reference, reason: "failed" }
      );
    }
    return { updated: true as const };
  },
});

export const initializePayment = action({
  args: {
    sessionToken: v.string(),
    productId: v.string(),
    /** Optional Paystack checkout channels (e.g. ["mobile_money"]). Defaults to all. */
    channels: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    assertPaystackProductionReady();
    const userId = await requireSession(args.sessionToken, ctx);
    const user = await ctx.runQuery(api.users.getUser, {
      sessionToken: args.sessionToken,
    });
    const email = (user?.email ?? userId).trim().toLowerCase();
    if (!email.includes("@")) {
      throw new Error("A valid email is required for checkout");
    }

    const catalog = getProduct(args.productId);
    if (catalog.amountGhs <= 0) {
      throw new Error("Invalid product price");
    }

    const reference = `giga3_${args.productId}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const frontend = process.env.FRONTEND_URL ?? "https://www.giga3ai.com";
    const mode = getPaystackMode();

    // Founding Members: reserve a server-side seat before calling Paystack.
    if (catalog.type === "exam_founding_premium") {
      await ctx.runMutation(internal.foundingMembersOffer.reserveSlotForCheckout, {
        userId,
        paymentReference: reference,
      });
    }

    await ctx.runMutation(internal.paystack.createPendingPayment, {
      userId,
      reference,
      productId: args.productId,
      type: catalog.type,
      amountGhs: catalog.amountGhs,
      planId: "planId" in catalog ? catalog.planId : undefined,
      creditsGranted: "credits" in catalog ? catalog.credits : undefined,
      videoCreditsGranted: "videoCredits" in catalog ? catalog.videoCredits : undefined,
      videoPlanId: "videoPlanId" in catalog ? catalog.videoPlanId : undefined,
    });

    try {
      const init = await paystackPost("/transaction/initialize", {
        email,
        amount: toPesewas(catalog.amountGhs),
        currency: "GHS",
        reference,
        channels: sanitizePaystackChannels(args.channels),
        callback_url: `${frontend}/payment/success/?reference=${encodeURIComponent(reference)}`,
        metadata: {
          userId,
          productId: args.productId,
          paystack_mode: mode,
          custom_fields: [
            { display_name: "Product", variable_name: "product", value: catalog.label },
            {
              display_name: "Amount (GHS)",
              variable_name: "amount_ghs",
              value: String(catalog.amountGhs),
            },
          ],
        },
      });

      const authorizationUrl = init.data?.authorization_url as string | undefined;
      const accessCode = init.data?.access_code as string | undefined;
      if (!authorizationUrl?.trim()) {
        throw new Error("Paystack did not return a checkout URL. Please try again.");
      }

      return {
        authorizationUrl,
        accessCode: accessCode?.trim() ?? "",
        reference,
        amountGhs: catalog.amountGhs,
        label: catalog.label,
        mode,
      };
    } catch (err) {
      if (catalog.type === "exam_founding_premium") {
        // markPaymentFailed also releases the Founding Members reservation.
        await ctx.runMutation(internal.paystack.markPaymentFailed, {
          reference,
          paystackResponse: JSON.stringify({
            error: err instanceof Error ? err.message : "initialize_failed",
          }),
        });
      }
      throw err;
    }
  },
});

async function verifyAndFulfill(
  ctx: ActionCtx,
  reference: string
): Promise<Doc<"payments"> | null> {
  const verified = await paystackGet(
    `/transaction/verify/${encodeURIComponent(reference)}`
  );

  if (verified.data.status !== "success") {
    await ctx.runMutation(internal.paystack.markPaymentFailed, {
      reference,
      paystackResponse: JSON.stringify(verified.data),
    });
    throw new Error("Payment not successful");
  }

  await ctx.runMutation(internal.paystack.fulfillPayment, {
    reference,
    paystackResponse: JSON.stringify(verified.data),
  });

  const record = await ctx.runQuery(internal.paystack.getPaymentByReferenceInternal, {
    reference,
  });
  if (record?.type === "awards_vote" || record?.type === "awards_fund") await ctx.runMutation(internal.gigaSocialAwardsCommerce.refreshFee, { reference, providerJson: JSON.stringify(verified.data) });
  return record;
}

export const initializeMarketplacePayment = action({
  args: {
    sessionToken: v.string(),
    listingId: v.id("marketplaceListings"),
  },
  handler: async (ctx, args) => {
    assertPaystackProductionReady();
    const userId = await requireSession(args.sessionToken, ctx);
    const listing = await ctx.runQuery(internal.marketplace.getListingForCheckoutInternal, {
      listingId: args.listingId,
    });
    if (!listing) throw new Error("Listing not found");
    if (listing.creatorId === userId) {
      throw new Error("You cannot purchase your own listing");
    }
    if (!listing.hasFile) {
      throw new Error(
        "This product isn't ready for purchase yet — the creator hasn't uploaded the file. Please check back soon."
      );
    }
    if (!listing.purchaseReady) {
      throw new Error(
        "This product is awaiting admin review. Please check back soon."
      );
    }
    const alreadyOwned = await ctx.runQuery(
      internal.marketplace.isListingPurchasedInternal,
      { buyerId: userId, listingId: args.listingId }
    );
    if (alreadyOwned) {
      throw new Error("You already own this product. Find it in My purchases.");
    }

    const user = await ctx.runQuery(api.users.getUser, {
      sessionToken: args.sessionToken,
    });
    const email = (user?.email ?? userId).trim().toLowerCase();
    const catalog = getMarketplaceProduct(listing);
    const productId = `marketplace_${args.listingId}`;
    const reference = `giga3_mk_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const frontend = process.env.FRONTEND_URL ?? "https://www.giga3ai.com";
    const mode = getPaystackMode();

    await ctx.runMutation(internal.paystack.createPendingPayment, {
      userId,
      reference,
      productId,
      type: "marketplace",
      amountGhs: catalog.amountGhs,
      marketplaceListingId: args.listingId,
      creatorId: catalog.creatorId,
    });

    const init = await paystackPost("/transaction/initialize", {
      email,
      amount: toPesewas(catalog.amountGhs),
      currency: "GHS",
      reference,
      callback_url: `${frontend}/payment/success/?reference=${encodeURIComponent(reference)}&marketplace=1`,
      metadata: {
        userId,
        productId,
        listingId: args.listingId,
        paystack_mode: mode,
      },
    });

    return {
      authorizationUrl: init.data?.authorization_url as string,
      accessCode: (init.data?.access_code as string | undefined)?.trim() ?? "",
      reference,
      amountGhs: catalog.amountGhs,
      label: catalog.label,
      mode,
    };
  },
});

/** Tip a creator via Paystack (mobile money, card, bank, etc.). */
export const initializeCreatorGiftPayment = action({
  args: {
    sessionToken: v.string(),
    creatorId: v.string(),
    giftType: v.string(),
    postId: v.optional(v.id("socialPosts")),
    message: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    assertPaystackProductionReady();
    const senderId = await requireSession(args.sessionToken, ctx);
    if (senderId === args.creatorId) {
      throw new Error("You cannot tip yourself.");
    }

    const tier = getCreatorTipTier(args.giftType);
    if (!tier || tier.amountGhs <= 0) {
      throw new Error("Invalid tip amount.");
    }

    const creatorProfile = await ctx.runQuery(api.gigaSocialEconomy.getGiftsHub, {
      sessionToken: args.sessionToken,
      creatorId: args.creatorId,
    });
    if (!creatorProfile) throw new Error("Creator not found.");

    const user = await ctx.runQuery(api.users.getUser, {
      sessionToken: args.sessionToken,
    });
    const email = (user?.email ?? senderId).trim().toLowerCase();
    if (!email.includes("@")) {
      throw new Error("A valid email is required for checkout");
    }

    const productId = `creator_gift_${tier.id}`;
    const reference = `giga3_tip_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const frontend = process.env.FRONTEND_URL ?? "https://www.giga3ai.com";
    const mode = getPaystackMode();
    const label = `${tier.emoji} ${tier.label} tip · GHC ${tier.amountGhs}`;

    await ctx.runMutation(internal.paystack.createPendingPayment, {
      userId: senderId,
      reference,
      productId,
      type: "creator_gift",
      amountGhs: tier.amountGhs,
      creatorId: args.creatorId,
      giftType: tier.id,
      giftPostId: args.postId,
      giftMessage: args.message?.trim().slice(0, 200),
    });

    const init = await paystackPost("/transaction/initialize", {
      email,
      amount: toPesewas(tier.amountGhs),
      currency: "GHS",
      reference,
      channels: [...PAYSTACK_CHANNELS],
      callback_url: `${frontend}/payment/success/?reference=${encodeURIComponent(reference)}&tip=1`,
      metadata: {
        userId: senderId,
        productId,
        creatorId: args.creatorId,
        giftType: tier.id,
        paystack_mode: mode,
        custom_fields: [
          { display_name: "Tip", variable_name: "tip", value: label },
          {
            display_name: "Creator",
            variable_name: "creator",
            value: creatorProfile.handle ?? args.creatorId,
          },
        ],
      },
    });

    const authorizationUrl = init.data?.authorization_url as string | undefined;
    if (!authorizationUrl?.trim()) {
      throw new Error("Paystack did not return a checkout URL. Please try again.");
    }

    return {
      authorizationUrl,
      accessCode: (init.data?.access_code as string | undefined)?.trim() ?? "",
      reference,
      amountGhs: tier.amountGhs,
      label,
      mode,
    };
  },
});

/** Pay for an ad boost via Paystack (mobile money, card, bank, etc.). */
export const initializeBoostPayment = action({
  args: {
    sessionToken: v.string(),
    targetType: v.union(
      v.literal("post"),
      v.literal("video"),
      v.literal("marketplace"),
      v.literal("business")
    ),
    targetId: v.string(),
    budgetGhs: v.number(),
    durationDays: v.number(),
    options: v.optional(socialBoostOptions),
  },
  handler: async (ctx, args) => {
    assertPaystackProductionReady();
    const userId = await requireSession(args.sessionToken, ctx);

    const prepared = await ctx.runQuery(
      internal.gigaSocialEconomy.validateBoostCheckoutInternal,
      {
        creatorId: userId,
        targetType: args.targetType,
        targetId: args.targetId,
        budgetGhs: args.budgetGhs,
        durationDays: args.durationDays,
        options: args.options,
      }
    );

    const user = await ctx.runQuery(api.users.getUser, {
      sessionToken: args.sessionToken,
    });
    const email = (user?.email ?? userId).trim().toLowerCase();
    if (!email.includes("@")) {
      throw new Error("A valid email is required for checkout");
    }

    const productId = `boost_${prepared.targetType}_${prepared.durationDays}d`;
    const reference = `giga3_boost_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const frontend = process.env.FRONTEND_URL ?? "https://www.giga3ai.com";
    const mode = getPaystackMode();

    await ctx.runMutation(internal.paystack.createPendingPayment, {
      userId,
      reference,
      productId,
      type: "boost_campaign",
      amountGhs: prepared.budgetGhs,
      creatorId: userId,
      boostTargetType: prepared.targetType,
      boostTargetId: prepared.targetId,
      boostDurationDays: prepared.durationDays,
      boostOptions: prepared.options,
    });

    const init = await paystackPost("/transaction/initialize", {
      email,
      amount: toPesewas(prepared.budgetGhs),
      currency: "GHS",
      reference,
      channels: [...PAYSTACK_CHANNELS],
      callback_url: `${frontend}/payment/success/?reference=${encodeURIComponent(reference)}&boost=1`,
      metadata: {
        userId,
        productId,
        boostTargetType: prepared.targetType,
        boostTargetId: prepared.targetId,
        paystack_mode: mode,
        custom_fields: [
          {
            display_name: "Boost",
            variable_name: "boost",
            value: prepared.label,
          },
        ],
      },
    });

    const authorizationUrl = init.data?.authorization_url as string | undefined;
    if (!authorizationUrl?.trim()) {
      throw new Error("Paystack did not return a checkout URL. Please try again.");
    }

    return {
      authorizationUrl,
      accessCode: (init.data?.access_code as string | undefined)?.trim() ?? "",
      reference,
      amountGhs: prepared.budgetGhs,
      label: prepared.label,
      mode,
    };
  },
});

/** GH₵1 paid votes and separately labelled cash contributions; never creator tips. */
export const initializeAwardsPayment = action({
  args: { sessionToken: v.string(), candidateId: v.id("awardsCandidates"), kind: v.union(v.literal("vote"), v.literal("fund")), quantity: v.number(), amountGhs: v.optional(v.number()), acceptRules: v.literal(true) },
  handler: async (ctx, args): Promise<{ authorizationUrl: string; reference: string; amountGhs: number }> => {
    assertPaystackProductionReady();
    if (getPaystackMode() !== "live" && /giga3ai\.com/i.test(process.env.FRONTEND_URL ?? "https://www.giga3ai.com")) throw new Error("Live Paystack configuration is required for awards checkout on the production site.");
    const userId = await requireSession(args.sessionToken, ctx);
    const user = await ctx.runQuery(api.users.getUser, { sessionToken: args.sessionToken });
    const email = user?.email?.trim();
    if (!email?.includes("@")) throw new Error("A valid account email is required for checkout.");
    const prepareArgs = { userId, candidateId: args.candidateId, kind: args.kind, quantity: args.quantity, amountGhs: args.amountGhs };
    let order = await ctx.runMutation(internal.gigaSocialAwardsCommerce.prepare, prepareArgs);
    const frontend = process.env.FRONTEND_URL ?? "https://www.giga3ai.com";
    if (order.reused && !order.authorizationUrl) {
      if (Date.now() - order.createdAt < 90000) throw new Error("Checkout is still being prepared. Retry shortly; your payment reference is in your private receipts.");
      // A timeout is uncertain: reconcile the original reference before replacing it.
      let replace = false;
      try {
        const existing = await paystackGet(`/transaction/verify/${encodeURIComponent(order.reference)}`);
        if (existing.data?.status === "success") {
          await ctx.runMutation(internal.paystack.fulfillPayment, { reference: order.reference, paystackResponse: JSON.stringify(existing.data) });
          return { authorizationUrl: `${frontend}/payment/success/?reference=${encodeURIComponent(order.reference)}&awards=1`, reference: order.reference, amountGhs: order.amountPesewas / 100 };
        }
        replace = ["failed", "abandoned"].includes(existing.data?.status);
      } catch (e) {
        replace = e instanceof PaystackHttpError && (e.httpStatus === 404 || (e.httpStatus === 400 && /not found|invalid reference/i.test(e.message)));
        if (!replace) throw e;
      }
      if (!replace) throw new Error("The original payment is still pending at Paystack. Check its receipt before starting another payment.");
      await ctx.runMutation(internal.paystack.markPaymentFailed, { reference: order.reference, paystackResponse: JSON.stringify({ status: "failed", reason: "checkout_reconciled_not_payable" }) });
      order = await ctx.runMutation(internal.gigaSocialAwardsCommerce.prepare, prepareArgs);
    }
    if (order.authorizationUrl) return { authorizationUrl: order.authorizationUrl, reference: order.reference, amountGhs: order.amountPesewas / 100 };
    let init;
    try { init = await paystackPost("/transaction/initialize", {
      email, amount: order.amountPesewas, currency: "GHS", reference: order.reference,
      channels: [...PAYSTACK_CHANNELS],
      callback_url: `${frontend}/payment/success/?reference=${encodeURIComponent(order.reference)}&awards=1`,
      metadata: { productId: `awards_${args.kind}_${args.candidateId}`, userId, awardsKind: args.kind, rulesVersion: 2 },
    }, 20000); } catch (e) {
      if (e instanceof PaystackHttpError && (e.httpStatus === 200 || (e.httpStatus >= 400 && e.httpStatus < 500 && ![408, 409, 429].includes(e.httpStatus)))) {
        await ctx.runMutation(internal.paystack.markPaymentFailed, { reference: order.reference, paystackResponse: JSON.stringify({ status: "failed", reason: "checkout_initialization_rejected" }) });
      }
      throw e;
    }
    const authorizationUrl = init.data?.authorization_url;
    if (typeof authorizationUrl !== "string") throw new Error("Checkout is pending. Check your payment reference before retrying.");
    await ctx.runMutation(internal.gigaSocialAwardsCommerce.storeCheckout, { reference: order.reference, authorizationUrl });
    return { authorizationUrl, reference: order.reference, amountGhs: order.amountPesewas / 100 };
  },
});

/** Only admins initiate full refunds; provider references make retries idempotent. */
export const refundAwardsPayment = action({
  args: { ...adminCredentialArgs, reference: v.string(), confirm: v.literal(true) },
  handler: async (ctx, args): Promise<{ status: string }> => {
    await ensureAdminAccess(args);
    const row = await ctx.runQuery(internal.gigaSocialAwardsCommerce.getOrder, { reference: args.reference });
    if (!row) throw new Error("Award payment not found.");
    if (row.status === "refunded") return { status: "refunded" };
    if (!['paid', 'refund_required', 'refund_requested'].includes(row.status)) throw new Error("Only settled award payments can be refunded.");
    const attempt = await ctx.runMutation(internal.gigaSocialAwardsCommerce.markRefundRequested, { reference: row.reference });
    const refundReference = attempt.refundReference;
    if (!refundReference) throw new Error("A refund is already processing at Paystack. Wait for its provider reference or review the existing case in Paystack.");
    const existing = await paystackGet(`/refund?reference=${encodeURIComponent(refundReference)}`);
    let provider = Array.isArray(existing.data) ? existing.data.find((r: { reference: string }) => r.reference === refundReference) : undefined;
    if (!provider) provider = (await paystackPost('/refund', { transaction: row.reference, reference: refundReference, amount: attempt.amountPesewas, currency: 'GHS' })).data;
    if (provider?.status === 'processed') await ctx.runMutation(internal.gigaSocialAwardsCommerce.completeRefund, { reference: row.reference, providerJson: JSON.stringify({ ...provider, refund_reference: refundReference, transaction_reference: row.reference }) });
    if (provider?.status === 'failed') {
      await ctx.runMutation(internal.gigaSocialAwardsCommerce.releaseFailedRefund, { reference: row.reference, refundReference });
      throw new Error("Paystack reports that this refund failed. The customer has not been refunded. You can retry with a fresh refund reference.");
    }
    return { status: provider?.status ?? "pending" };
  },
});

export const verifyAwardsReceiptAsAdmin = action({
  args: { ...adminCredentialArgs, reference: v.string() },
  handler: async (ctx, args): Promise<{ status: string }> => {
    await ensureAdminAccess(args);
    const order = await ctx.runQuery(internal.gigaSocialAwardsCommerce.getOrder, { reference: args.reference });
    if (!order) throw new Error("Award payment not found.");
    const verified = await paystackGet(`/transaction/verify/${encodeURIComponent(args.reference)}`);
    if (verified.data?.reference !== order.reference || verified.data?.currency !== "GHS" || verified.data?.amount !== order.amountPesewas) throw new Error("Award payment verification mismatch.");
    if (verified.data?.status === "success") await ctx.runMutation(internal.paystack.fulfillPayment, { reference: args.reference, paystackResponse: JSON.stringify(verified.data) });
    else if (!["reversed", "reversal_pending"].includes(verified.data?.status)) throw new Error("Payment is not yet settled by Paystack.");
    await ctx.runMutation(internal.gigaSocialAwardsCommerce.refreshFee, { reference: args.reference, providerJson: JSON.stringify(verified.data) });
    return { status: verified.data.status };
  },
});

export const verifyPayment = action({
  args: {
    reference: v.string(),
    ...sessionArgs,
  },
  handler: async (ctx, args) => {
    const userId = await requireSession(args.sessionToken, ctx);
    const existing = await ctx.runQuery(
      internal.paystack.getPaymentByReferenceInternal,
      { reference: args.reference }
    );
    if (!existing || existing.userId !== userId) {
      throw new Error("Payment reference not found");
    }

    const record = await verifyAndFulfill(ctx, args.reference);

    return {
      status: "success" as const,
      type: record?.type,
      planId: record?.planId,
      creditsGranted: record?.creditsGranted,
    };
  },
});

/** Re-run Paystack verify for a pending payment (recovery after client/network errors). */
export const reconcilePayment = action({
  args: {
    reference: v.string(),
    ...sessionArgs,
  },
  handler: async (ctx, args) => {
    const userId = await requireSession(args.sessionToken, ctx);
    const existing = await ctx.runQuery(
      internal.paystack.getPaymentByReferenceInternal,
      { reference: args.reference }
    );
    if (!existing || existing.userId !== userId) {
      throw new Error("Payment reference not found");
    }
    if (existing.status === "success") {
      return { status: "success" as const, alreadyFulfilled: true };
    }
    const record = await verifyAndFulfill(ctx, args.reference);
    return {
      status: "success" as const,
      alreadyFulfilled: false,
      type: record?.type,
      planId: record?.planId,
      creditsGranted: record?.creditsGranted,
    };
  },
});

export const processWebhookPayload = internalMutation({
  args: { payload: v.string() },
  handler: async (ctx, args) => {
    const event = JSON.parse(args.payload) as {
      event?: string;
      data?: { reference?: string; refund_reference?: string; amount?: string | number; status?: string; transaction_reference?: string; transaction?: { reference?: string } };
    };

    if (event.event?.startsWith("refund.")) {
      const refundTransaction = event.data?.transaction_reference ?? event.data?.transaction?.reference;
      if (!refundTransaction) return { handled: false, reason: "missing_refund_transaction" };
      const awardOrder = await ctx.db.query("awardsOrders").withIndex("by_reference", q => q.eq("reference", refundTransaction)).unique();
      if (!awardOrder) return { handled: false, reason: "not_awards_refund" };
      if (event.event === "refund.processed") {
        await ctx.runMutation(internal.gigaSocialAwardsCommerce.completeRefund, { reference: refundTransaction, providerJson: JSON.stringify({ ...event.data, transaction_reference: refundTransaction }) });
      } else if (event.event === "refund.failed") {
        await ctx.runMutation(internal.gigaSocialAwardsCommerce.releaseFailedRefund, { reference: refundTransaction, refundReference: typeof event.data?.refund_reference === "string" ? event.data.refund_reference : undefined });
      } else if (["refund.pending", "refund.processing", "refund.needs-attention"].includes(event.event) && awardOrder.status !== "refunded") {
        await ctx.runMutation(internal.gigaSocialAwardsCommerce.markRefundRequested, { reference: refundTransaction, refundReference: typeof event.data?.refund_reference === "string" ? event.data.refund_reference : undefined, amountPesewas: event.data?.amount === undefined ? undefined : Number(event.data.amount), fromProvider: true });
      }
      return { handled: true, reference: refundTransaction, outcome: event.event };
    }

    const reference = event.data?.reference;
    if (!reference) {
      return { handled: false, reason: "missing_reference" };
    }

    if (event.event === "charge.failed") {
      await ctx.runMutation(internal.paystack.markPaymentFailed, {
        reference,
        paystackResponse: args.payload,
      });
      return { handled: true, reference, outcome: "failed" as const };
    }

    if (event.event !== "charge.success") {
      return { handled: false, reason: event.event ?? "unknown" };
    }

    if (event.data?.status && event.data.status !== "success") {
      return { handled: false, reason: `status_${event.data.status}` };
    }

    await ctx.runMutation(internal.paystack.fulfillPayment, {
      reference,
      paystackResponse: args.payload,
    });

    return { handled: true, reference, outcome: "success" as const };
  },
});

async function verifyPaystackSignature(
  payload: ArrayBuffer,
  signature: string,
  secret: string
): Promise<boolean> {
  if (!/^[a-f0-9]{128}$/.test(signature)) return false;
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["verify"]
  );
  const signatureBytes = new Uint8Array(64);
  for (let i = 0; i < signatureBytes.length; i += 1) {
    signatureBytes[i] = Number.parseInt(signature.slice(i * 2, i * 2 + 2), 16);
  }
  return crypto.subtle.verify("HMAC", key, signatureBytes, payload);
}

export const paystackWebhook = httpAction(async (ctx, request) => {
  const signature = request.headers.get("x-paystack-signature") ?? "";
  const rawPayload = await request.arrayBuffer();

  try {
    const secret = process.env.PAYSTACK_SECRET_KEY;
    if (!secret) throw new Error("PAYSTACK_SECRET_KEY is not configured");

    const valid = await verifyPaystackSignature(rawPayload, signature, secret);
    if (!valid) {
      return new Response(JSON.stringify({ ok: false, error: "Invalid signature" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const result = await ctx.runMutation(internal.paystack.processWebhookPayload, {
      payload: new TextDecoder().decode(rawPayload),
    });
    return new Response(JSON.stringify({ ok: true, ...result }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("[paystack webhook]", err);
    // A failed fulfilment must be retried by Paystack. Returning 200 would
    // permanently acknowledge a charge whose product was not delivered.
    return new Response(
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : "Webhook error",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
});
