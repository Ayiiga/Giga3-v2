import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
const source = (path: string) => readFileSync(resolve(__dirname, "../..", path), "utf8");

describe("security event privacy and Marketplace abuse controls", () => {
  it("does not persist or return raw emails as hashes in new security events", () => {
    const monitoring = source("convex/securityMonitoring.ts");
    expect(monitoring).not.toContain("hashIdentifier(");
    expect(monitoring).not.toContain("emailHash");
    expect(source("convex/users.ts")).not.toContain("emailHash: email.slice");
    expect(source("convex/accountDeletion.ts")).not.toContain("emailHash: email.slice");
    expect(monitoring).toContain("sampleMayBeTruncated");
  });
  it("checks authenticated buyer's recent enquiry volume before insertion", () => {
    const request = source("convex/marketplacePhysicalInquiries.ts").split("export const getMyInquiryForListing")[0];
    expect(request).toContain('requireSession(args.sessionToken, ctx)');
    expect(request).toContain('.withIndex("by_buyer_updated", q => q.eq("buyerId", buyerId).gte("updatedAt"');
    expect(request.indexOf("recentByUpdate.length >= 30")).toBeGreaterThan(0);
    expect(request.indexOf("recentByUpdate.length >= 30")).toBeLessThan(request.indexOf('ctx.db.insert("marketplacePhysicalInquiries"'));
  });
});
