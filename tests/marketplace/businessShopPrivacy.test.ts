import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { toPublicCreatorProfile } from "../../convex/marketplaceViews";
import type { Doc } from "../../convex/_generated/dataModel";

const source = (path: string) => readFileSync(resolve(__dirname, "../../", path), "utf8");
const fixture = {
  displayName: "Shop", handle: "shop", userId: "private@example.com",
  verified: false, totalSales: 0, createdAt: 1, latitude: 5.6, longitude: -0.2,
  businessLocation: { town: "Accra", region: "Greater Accra", address: "Private address", publishAddress: false },
} as Doc<"creatorProfiles">;

describe("Business shop privacy and commercial disclosure", () => {
  it("keeps private business address and verification GPS off public profiles", () => {
    const result = toPublicCreatorProfile(fixture);
    expect(result).not.toHaveProperty("publicBusinessLocation");
    expect(result).not.toHaveProperty("businessLocation");
    expect(result).not.toHaveProperty("latitude");
    expect(result).not.toHaveProperty("longitude");
    expect(result).not.toHaveProperty("userId");
  });
  it("publishes only explicitly opted-in commercial address fields", () => {
    const result = toPublicCreatorProfile({ ...fixture, businessLocation: {
      town: "Accra", region: "Greater Accra", address: "Shop 1", publishAddress: true,
    } });
    expect(result.publicBusinessLocation).toEqual({ town: "Accra", region: "Greater Accra", address: "Shop 1" });
    expect(result).not.toHaveProperty("businessLocation");
  });
  it("discloses tax-exclusive prices and inactive billing", () => {
    const sell = source("web/components/marketplace/MarketplaceSellClient.tsx");
    expect(sell).toContain("Prices exclude applicable taxes");
    expect(sell).toContain("Subscription billing is not active");
    expect(sell).toContain('["Setup (once)", 150]');
    expect(sell).toContain('["Monthly", 60]');
    expect(sell).toContain('["Yearly", 720]');
  });
  it("selects latest buyer enquiries before applying the limit", () => {
    const schema = source("convex/schema.ts");
    const query = source("convex/marketplacePhysicalInquiries.ts").split("export const getMyInquiries")[1];
    expect(schema).toContain('.index("by_buyer_updated", ["buyerId", "updatedAt"])');
    expect(query).toMatch(/withIndex\("by_buyer_updated"[\s\S]*?\.order\("desc"\)\s*\.paginate\(args\.paginationOpts\)/);
    expect(query).not.toContain("rows.sort");
    expect(source("web/components/marketplace/MarketplacePurchasesClient.tsx")).toContain("loadMoreInquiries(20)");
  });
  it("checks session revocation before changing address settings", () => {
    const mutation = source("convex/creatorProfiles.ts").split("export const upsertProfile")[1].split("export const")[0];
    expect(mutation).toContain("requireSession(args.sessionToken, ctx)");
  });
  it("scopes enquiry tracking to the authenticated buyer and does not promise shipment", () => {
    const src = source("convex/marketplacePhysicalInquiries.ts").split("export const getMyInquiries")[1];
    expect(src).toContain("requireSession(args.sessionToken, ctx)");
    expect(src).toContain('q.eq("buyerId", buyerId)');
    expect(source("web/components/marketplace/MarketplacePurchasesClient.tsx")).toContain("These are not paid orders, shipment bookings or live parcel tracking");
  });
});
