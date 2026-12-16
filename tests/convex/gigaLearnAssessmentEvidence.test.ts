/** @vitest-environment edge-runtime */
/// <reference types="vite/client" />

import { convexTest } from "convex-test";
import { describe, expect, it } from "vitest";
import { internal } from "../../convex/_generated/api";
import schema from "../../convex/schema";

const modules = import.meta.glob("../../convex/**/*.*s");
const args = {
  userId: "progress-evidence@example.com",
  topicKey: "science/fractions",
  subject: "science",
  curriculum: "gh-ccp",
  toolId: "quiz-generator",
};

describe("GigaLearn assessment evidence", () => {
  it("does not create progress for ungraded generation", async () => {
    const t = convexTest(schema, modules);
    for (const toolId of ["quiz-generator", "practice-questions", "exam-prep", "revision-guide"]) {
      await t.mutation(internal.gigaLearnProgress.recordAssessmentInternal, { ...args, toolId });
    }
    expect(await t.run(async ({ db }) => db.query("gigaLearnProgress").collect())).toEqual([]);
  });

  it("preserves existing progress when generation has no valid score", async () => {
    const t = convexTest(schema, modules);
    await t.mutation(internal.gigaLearnProgress.recordAssessmentInternal, { ...args, score: 87 });
    const rows = () => t.run(async ({ db }) => db.query("gigaLearnProgress").collect());
    const before = await rows();
    expect(before).toHaveLength(1);
    expect(before[0]).toMatchObject({ lastScore: 87, needsReassess: false });
    for (const score of [undefined, -1, 101]) {
      await t.mutation(internal.gigaLearnProgress.recordAssessmentInternal, {
        ...args, ...(score === undefined ? {} : { score }),
      });
    }
    expect(await rows()).toEqual(before);
  });

  it("retains a genuine explicit zero rather than treating it as missing", async () => {
    const t = convexTest(schema, modules);
    await t.mutation(internal.gigaLearnProgress.recordAssessmentInternal, { ...args, score: 0 });
    const rows = await t.run(async ({ db }) => db.query("gigaLearnProgress").collect());
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ lastScore: 0, needsReassess: true });
  });
});
