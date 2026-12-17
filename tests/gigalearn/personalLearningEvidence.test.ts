/** @vitest-environment happy-dom */
import { beforeEach, describe, expect, it } from "vitest";
import { clearAllClientAuth, setAuthSession, setUserEmail } from "../../web/lib/auth";
import { clearSignals, getSignals, logSignal } from "../../web/lib/gigalearn/signals";
import { computeMastery } from "../../web/lib/gigalearn/mastery";
import { collectKnownTopics, groupRevisionTopics } from "../../web/lib/gigalearn/revision";

const base = {
  subjectId: "mathematics", levelId: "basic-8", gradeId: "JHS 2",
  strand: "Number", subStrand: "Fractions", topic: "Addition",
  indicator: "B8.1", type: "quiz" as const, score: 100,
  correct: true, detail: "",
};

const token = (email: string, signature = "first") =>
  `giga3.v1.${Buffer.from(JSON.stringify({ email })).toString("base64url")}.${signature}`;

beforeEach(() => localStorage.clear());

describe("learning signal account partition", () => {
  it("isolates signed-in accounts and guest history across session refreshes", () => {
    logSignal({ ...base, detail: "guest" });
    setAuthSession("alice@example.com", token("alice@example.com"));
    expect(getSignals()).toEqual([]);
    logSignal({ ...base, detail: "alice" });
    setAuthSession("bob@example.com", token("bob@example.com"));
    expect(getSignals()).toEqual([]);
    logSignal({ ...base, detail: "bob" });
    setAuthSession("alice@example.com", token("alice@example.com", "refreshed"));
    expect(getSignals().map(s => s.detail)).toEqual(["alice"]);
    clearSignals();
    setAuthSession("bob@example.com", token("bob@example.com"));
    expect(getSignals().map(s => s.detail)).toEqual(["bob"]);
    clearAllClientAuth();
    expect(getSignals().map(s => s.detail)).toEqual(["guest"]);
  });

  it("does not import legacy unowned records or read a mismatched session", () => {
    localStorage.setItem("giga3_gigalearn_signals", JSON.stringify([{ ...base, detail: "legacy" }]));
    expect(getSignals()).toEqual([]);
    setAuthSession("alice@example.com", token("alice@example.com"));
    logSignal({ ...base, detail: "alice" });
    setUserEmail("bob@example.com");
    expect(getSignals()).toEqual([]);
    logSignal({ ...base, detail: "mismatch" });
    setAuthSession("alice@example.com", token("alice@example.com"));
    expect(getSignals().map(s => s.detail)).toEqual(["alice"]);
    expect(localStorage.getItem("giga3_gigalearn_signals")).toContain("legacy");
  });
});

describe("topic-specific learning evidence", () => {
  it("does not treat unrelated mistakes as mistakes in a mastered topic", () => {
    for (let i = 0; i < 5; i++) logSignal({ ...base, at: 1000 + i });
    logSignal({ ...base, topic: "Subtraction", indicator: "B8.2", correct: false, score: 0, at: 2000 });
    const signals = getSignals();
    const groups = groupRevisionTopics(collectKnownTopics(signals), { signals });
    expect(groups.mastered.find(t => t.topic === "Addition")).toMatchObject({
      missedRecently: false, recentScores: [100, 100, 100, 100, 100],
    });
    expect(groups.reviewNow.find(t => t.topic === "Subtraction")).toMatchObject({
      missedRecently: true, recentScores: [0],
    });
    expect(groups.reviewNow.some(t => t.topic === "Addition")).toBe(false);
  });

  it("does not inflate mastery with ungraded practice counts or similar topic names", () => {
    logSignal({ ...base, topic: "Addition of decimals", at: 1000 });
    const result = computeMastery(base, {
      signals: getSignals(),
      serverRows: [
        { topicKey: "mathematics/basic-8/number/fractions/addition", lastScore: 100, practiceCount: 50 },
        { topicKey: "mathematics/basic-8/number/fractions/subtraction", lastScore: 100, practiceCount: 50 },
      ],
    });
    expect(result.attempts).toBe(0);
    expect(result.state).toBe("learning");
    expect(result.needsMoreEvidence).toBe(true);
  });
});
