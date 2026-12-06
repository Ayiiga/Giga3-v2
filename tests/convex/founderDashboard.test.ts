/**
 * @vitest-environment edge-runtime
 */
/// <reference types="vite/client" />
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { convexTest } from "convex-test";
import { api } from "../../convex/_generated/api";
import schema from "../../convex/schema";

const modules = import.meta.glob("../../convex/**/*.*s");
const adminKey = "founder-dashboard-test-only";

beforeEach(() => vi.stubEnv("PLATFORM_STATS_ADMIN_KEY", adminKey));
afterEach(() => vi.unstubAllEnvs());

describe("Founder dashboard aggregate metrics", () => {
  it("denies unauthorized readers and returns real zero for empty authorized data", async () => {
    const t = convexTest(schema, modules);
    expect(await t.query(api.adminUsers.getPlatformOverview, {})).toBeNull();
    expect(await t.query(api.adminUsers.getPlatformOverview, { adminKey: "incorrect" })).toBeNull();
    const stats = await t.query(api.adminUsers.getPlatformOverview, { adminKey });
    expect(stats?.totalUsers).toBe(0);
    expect(stats?.academy).toMatchObject({ uniqueLearners: 0, enrolments: 0, validCertificates: 0, courses: [] });
  });

  it("deduplicates course enrolments, distinguishes learners and course seats, and excludes withdrawn records", async () => {
    const t = convexTest(schema, modules);
    await t.run(async (ctx) => {
      const now = Date.now();
      const userId = "learner-a@example.test";
      await ctx.db.insert("users", { email: userId, tokens: 0, plan: "free", tier: "free", subscriptionPlan: "free", credits: 25, starterCreditsGranted: true });
      for (const [email, courseSlug, status, updatedAt] of [
        [userId, "ai", "active", now - 1000],
        [userId, "ai", "completed", now],
        [userId, "web", "active", now],
        ["learner-b@example.test", "ai", "active", now],
        ["learner-c@example.test", "web", "withdrawn", now],
      ] as const) {
        await ctx.db.insert("gigaLearnAcademyEnrolments", { userId: email, courseSlug, status, enrolledAt: now - 2000, updatedAt, progressPercent: status === "completed" ? 100 : 0 });
      }
      for (const status of ["valid", "revoked"] as const) {
        await ctx.db.insert("gigaLearnAcademyCertificates", {
          publicId: "test-" + status, issuanceKey: "test-" + status, userId,
          learnerDisplayName: "Private learner name", courseSlug: "ai", courseTitle: "AI",
          issuingOrganization: "Test Academy", issuedAt: now, completedAt: now,
          status, templateVersion: "1", verificationUrl: "https://example.test/cert", updatedAt: now,
        });
      }
    });
    const stats = await t.query(api.adminUsers.getPlatformOverview, { adminKey });
    expect(stats).toMatchObject({ totalUsers: 1, newSignups24h: 1, newSignups7d: 1, newSignups30d: 1 });
    expect(stats?.academy).toEqual({
      uniqueLearners: 2, enrolments: 3, activeEnrolments: 2, completedEnrolments: 1,
      withdrawnEnrolments: 1, validCertificates: 1, revokedCertificates: 1,
      courses: [
        { courseSlug: "ai", enrolled: 2, active: 1, completed: 1 },
        { courseSlug: "web", enrolled: 1, active: 1, completed: 0 },
      ],
    });
    expect(JSON.stringify(stats)).not.toContain("@example.test");
    expect(JSON.stringify(stats)).not.toContain("Private learner name");
  });

  it("does not misrepresent a truncated enrolment scan as the full total", async () => {
    const t = convexTest(schema, modules);
    await t.run(async (ctx) => {
      const now = Date.now();
      for (let i = 0; i < 1001; i++) {
        await ctx.db.insert("gigaLearnAcademyEnrolments", {
          userId: "test-" + i, courseSlug: "ai", status: "active",
          enrolledAt: now, updatedAt: now, progressPercent: 0,
        });
      }
    });
    expect((await t.query(api.adminUsers.getPlatformOverview, { adminKey }))?.academy).toBeNull();
  }, 20000);
});
