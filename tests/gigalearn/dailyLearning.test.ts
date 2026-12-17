import { describe, expect, it } from "vitest";
import { dailyLearningSummary } from "../../web/lib/gigalearn/dailyLearning";
import type { LearningSignal } from "../../web/lib/gigalearn/signals";

const now = Date.parse("2026-12-17T12:00:00Z");
function event(id: string, at = now, overrides: Partial<LearningSignal> = {}): LearningSignal {
  return { id, at, type: "practice", subjectId: "", levelId: "", gradeId: "", strand: "",
    subStrand: "", topic: "", indicator: "", score: 80, correct: null, detail: "", ...overrides };
}

describe("daily learning missions", () => {
  it("starts empty and excludes ungraded and future activity", () => {
    const summary = dailyLearningSummary([
      event("open", now, { type: "tutor-turn", score: null }),
      event("ungraded", now, { score: null }),
      event("future", now + 1000),
    ], now);
    expect(summary.completed).toBe(0);
    expect(summary.streak).toBe(0);
    expect(summary.achievements).toEqual([]);
  });
  it("counts distinct scored events and caps mission progress", () => {
    const a = event("a");
    const summary = dailyLearningSummary([a, a, event("b"), event("c"), event("d")], now);
    expect(summary.missions.map(m => m.count)).toEqual([3, 1]);
    expect(summary.completed).toBe(2);
    expect(summary.achievements.map(b => b.id)).toEqual(["first-activity"]);
  });
  it("keeps yesterday's streak active and handles Ghana midnight", () => {
    const signals = [event("a", Date.parse("2026-12-16T23:59:59Z")), event("b", Date.parse("2026-12-15T20:00:00Z"))];
    const summary = dailyLearningSummary(signals, now);
    expect(summary.streak).toBe(2);
    expect(summary.completed).toBe(0);
    expect(summary.studiedToday).toBe(false);
    expect(dailyLearningSummary([...signals, event("c")], now).achievements.map(b => b.id)).toContain("three-day-streak");
  });
  it("does not cap a consecutive streak at seven days", () => {
    const signals = Array.from({ length: 12 }, (_, i) => event(String(i), now - i * 86400000));
    expect(dailyLearningSummary(signals, now)).toMatchObject({ streak: 12, activeDays: 7 });
    expect(dailyLearningSummary(signals, now + 2 * 86400000).streak).toBe(0);
  });
});
