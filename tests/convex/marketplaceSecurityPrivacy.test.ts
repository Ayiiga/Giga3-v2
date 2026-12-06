/**
 * @vitest-environment edge-runtime
 */
/// <reference types="vite/client" />
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { convexTest } from "convex-test";
import { api, internal } from "../../convex/_generated/api";
import schema from "../../convex/schema";
import { createSessionToken } from "../../convex/sessionAuth";

const modules = import.meta.glob("../../convex/**/*.*s");
const adminKey = "marketplace-security-test-only";
beforeEach(() => {
  vi.stubEnv("SESSION_SIGNING_SECRET", "local-marketplace-functional-test-secret");
  vi.stubEnv("PLATFORM_STATS_ADMIN_KEY", adminKey);
});
afterEach(() => vi.unstubAllEnvs());

describe("Marketplace privacy and abuse controls", () => {
  it("does not expose historical or new event identifiers or free-form details", async () => {
    const t = convexTest(schema, modules);
    const now = Date.now();
    const email = "private-learner@example.test";
    await t.run(async (ctx) => {
      await ctx.db.insert("securityEvents", {
        eventType: "auth_failure", severity: "high", message: email, emailHash: email,
        metadata: email, dateKey: new Date(now).toISOString().slice(0, 10), createdAt: now,
      });
    });
    const id = await t.mutation(internal.securityMonitoring.recordSecurityEvent, {
      eventType: "auth_failure", severity: "low", message: email, email,
    });
    const stored = await t.run(async (ctx) => await ctx.db.get(id));
    expect(stored?.emailHash).toBeUndefined();
    await expect(t.query(api.securityMonitoring.getSecurityDashboard, {})).rejects.toThrow("Unauthorized");
    const result = await t.query(api.securityMonitoring.getSecurityDashboard, { adminKey });
    expect(result.total).toBe(2);
    expect(result.bySeverity.high).toBe(1);
    expect(JSON.stringify(result)).not.toContain(email);
    expect(result.sampleMayBeTruncated).toBe(false);
  });

  it("limits distinct valid enquiries per buyer without charging them or blocking another buyer", async () => {
    const t = convexTest(schema, modules);
    const buyer = await createSessionToken("buyer-a@example.test");
    const other = await createSessionToken("buyer-b@example.test");
    const ids = await t.run(async (ctx) => {
      const result = [];
      for (let i = 0; i < 16; i++) {
        const now = Date.now();
        result.push(await ctx.db.insert("marketplaceListings", {
          creatorId: "seller@example.test", title: "Test product " + i,
          description: "Test item", category: "retail", productType: "physical_item",
          priceGhs: 20, license: "personal", tags: [], stockQuantity: 5,
          coverImageUrl: "https://example.test/item.png", status: "published",
          ratingAvg: 0, ratingCount: 0, purchaseCount: 0, viewCount: 0,
          createdAt: now, updatedAt: now,
        }));
      }
      return result;
    });
    for (const listingId of ids.slice(0, 15)) {
      await expect(t.mutation(api.marketplacePhysicalInquiries.requestItem, {
        sessionToken: buyer, listingId, message: "Interested in this product",
      })).resolves.toMatchObject({ ok: true });
    }
    await expect(t.mutation(api.marketplacePhysicalInquiries.requestItem, {
      sessionToken: buyer, listingId: ids[15], message: "Interested in this product",
    })).rejects.toThrow("Too many attempts");
    await expect(t.mutation(api.marketplacePhysicalInquiries.requestItem, {
      sessionToken: other, listingId: ids[15], message: "Interested in this product",
    })).resolves.toMatchObject({ ok: true });
    const result = await t.run(async (ctx) => ({
      inquiries: await ctx.db.query("marketplacePhysicalInquiries").collect(),
      purchases: await ctx.db.query("marketplacePurchases").collect(),
      payments: await ctx.db.query("payments").collect(),
      lastListing: await ctx.db.get(ids[15]),
    }));
    expect(result.inquiries).toHaveLength(16);
    expect(result.purchases).toHaveLength(0);
    expect(result.payments).toHaveLength(0);
    expect(result.lastListing?.stockQuantity).toBe(5);
  });
});
