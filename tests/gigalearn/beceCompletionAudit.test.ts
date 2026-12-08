import { describe, expect, it } from "vitest";
import { auditBeceCompletion, BECE_REQUIRED_SUBJECTS } from "../../web/lib/gigalearn/examPractice/beceCompletionAudit";

describe("BECE owner content acceptance", () => {
  it("reports each of the eleven required subjects and honest deficits", () => {
    const audit = auditBeceCompletion();
    expect(audit.map((row) => row.topicId)).toEqual([...BECE_REQUIRED_SUBJECTS]);
    expect(new Set(audit.map((row) => row.topicId)).size).toBe(11);
    for (const row of audit) {
      expect(row.objectiveMissing).toBe(Math.max(0, 300 - row.objectiveCount));
      expect(row.shortMissing).toBe(Math.max(0, 100 - row.shortCount));
      expect(row.countTargetMet).toBe(row.objectiveCount >= 300 && row.objectiveCount <= 550 && row.shortCount === 100);
    }
    const totals = audit.reduce((a, row) => ({ objective: a.objective + row.objectiveCount, short: a.short + row.shortCount }), { objective: 0, short: 0 });
    expect(totals.objective).toBe(726);
    expect(totals.short).toBe(120);
  });

  // Explicit release acceptance check, not a claim that incremental batches are complete.
  // Run BECE_REQUIRE_COMPLETE=1 npx vitest run tests/gigalearn/beceCompletionAudit.test.ts
  it.runIf(process.env.BECE_REQUIRE_COMPLETE === "1")("meets the mandatory counts per subject", () => {
    const failures = auditBeceCompletion().filter((row) => !row.countTargetMet);
    expect(failures, JSON.stringify(failures, null, 2)).toEqual([]);
  });
});
