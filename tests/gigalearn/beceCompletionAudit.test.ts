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
    expect(totals.objective).toBe(2747);
    expect(totals.short).toBe(735);
  });

  // Owner's explicit minimum for this release: do not merge/deploy below 50%.
  // Always run this check in CI, even when the full final-acceptance test is disabled.
  it("meets the 1650-objective release gate", () => {
    const actual = auditBeceCompletion().reduce((sum, row) => sum + row.objectiveCount, 0);
    expect(actual, "Owner requires at least 1,650 effective distinct objective questions before deployment").toBeGreaterThanOrEqual(1650);
  });

  // Explicit release acceptance check, not a claim that incremental batches are complete.
  // Run BECE_REQUIRE_COMPLETE=1 npx vitest run tests/gigalearn/beceCompletionAudit.test.ts
  it.runIf(process.env.BECE_REQUIRE_COMPLETE === "1")("meets the mandatory counts per subject", () => {
    const failures = auditBeceCompletion().filter((row) => !row.countTargetMet);
    expect(failures, JSON.stringify(failures, null, 2)).toEqual([]);
  });
});
