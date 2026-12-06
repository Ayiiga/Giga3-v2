import { describe, expect, it } from "vitest";
import { sampleCount, samplePercent, uptimeLabel, serviceStatusLabel } from "../../web/lib/admin/operationsMetricDisplay";

describe("admin metrics during independent frontend/backend deployments", () => {
  it("does not invent counts or percentages for a legacy commerce payload", () => {
    const legacy: { sampleSize: number; successRatePct: number; failedCount: number; successCount?: number; otherCount?: number; terminalSuccessRatePct?: number } = { sampleSize: 39, successRatePct: 13, failedCount: 1 };
    expect(sampleCount(legacy.successCount)).toBe("Unavailable");
    expect(sampleCount(legacy.otherCount)).toBe("Unavailable");
    expect(samplePercent(legacy.terminalSuccessRatePct)).toBe("Not measured");
    expect(samplePercent(legacy.successRatePct)).toBe("13%");
    expect(sampleCount(legacy.failedCount)).toBe("1");
    expect(sampleCount(undefined)).toBe("Unavailable");
  });
  it("preserves real zeroes and current backend values", () => {
    expect(sampleCount(0)).toBe("0");
    expect(sampleCount(33)).toBe("33");
    expect(samplePercent(0)).toBe("0%");
    expect(samplePercent(83)).toBe("83%");
    expect(samplePercent(null)).toBe("Not measured");
    expect(samplePercent(NaN)).toBe("Not measured");
  });
  it("rejects legacy synthetic uptime and unverified service health", () => {
    const legacy: { uptimePercent: number; measurementStatusVersion?: number } = { uptimePercent: 99.9 };
    const snapshot = { status: "healthy", lastCheck: 1700000000000 };
    expect(uptimeLabel(legacy)).toBe("Not measured");
    expect(uptimeLabel({ uptimePercent: null })).toBe("Not measured");
    expect(serviceStatusLabel(legacy, snapshot)).toBe("No verified recent measurement");
    expect(serviceStatusLabel({ measurementStatusVersion: 1 }, snapshot)).toBe("healthy");
    expect(serviceStatusLabel({ measurementStatusVersion: 1 }, { status: "unknown", lastCheck: null })).toBe("No verified recent measurement");
  });
});
