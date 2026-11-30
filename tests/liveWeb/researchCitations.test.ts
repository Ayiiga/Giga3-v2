import { describe, expect, it } from "vitest";
import { researchCitationContext, resolveResearchCitations, hasLongEvidenceOverlap, matchedResearchCitationCount } from "../../convex/liveWeb/researchCitations";
import { prepareAnswerQualityContext, validateAnswerQuality } from "../../convex/answerQuality";
import type { LiveWebSource } from "../../convex/liveWeb/types";

const source: LiveWebSource = { title: "Official measurement guide", uri: "https://example.org/guide", domain: "example.org", accessedAt: 1, excerpt: "The original source contains a substantial passage with enough words for a deterministic local matching check to identify repeated source wording in an answer." };
describe("research citation integrity", () => {
  it("recognizes retrieved citations in high-stakes validation but not mismatched URLs", () => {
    const context = prepareAnswerQualityContext({ mode: "general", query: "What dosage of this drug should I take for my symptoms?" });
    const answer = "The example report describes 2 measurements and 3 observations. Discuss the findings with a clinician. [W1]";
    const resolved = resolveResearchCitations(answer, [source]);
    const good = validateAnswerQuality({ answer: resolved, context, researchCitationSources: [source] });
    expect(good.report.flags).not.toContain("high_stakes_unverified");
    expect(good.report.citationCount).toBe(1);
    expect(good.content).toContain("[Source 1](https://example.org/guide)");
    const wrong = resolved.replace("example.org/guide", "example.org/unretrieved");
    expect(matchedResearchCitationCount(wrong, [source])).toBe(0);
    expect(validateAnswerQuality({ answer: wrong, context, researchCitationSources: [source] }).report.flags).toContain("high_stakes_unverified");
  });
  it("resolves only identifiers in the retrieval snapshot and flags unmatched references", () => {
    const result = resolveResearchCitations("A claim [W1]. Another &#91;W1&#93;. Unmatched [W4].", [source]);
    expect(result).toContain("[Source 1](https://example.org/guide)");
    expect(result).toContain("(source unavailable)");
    expect(result).toContain("need independent verification");
    expect(researchCitationContext([source])).toContain("[W1] Official measurement guide");
  });
  it("never turns an unsafe source URI into a link", () => {
    const bad = { ...source, uri: "javascript:alert(1)" };
    expect(researchCitationContext([bad])).toBe("");
    expect(resolveResearchCitations("[W1]", [bad])).not.toContain("javascript:");
  });
  it("preserves code examples and screens only lengthy exact overlaps", () => {
    const tick = String.fromCharCode(96);
    const code = "Example: " + tick + "[W1]" + tick + "\n~~~text\n[W1]\n~~~";
    expect(resolveResearchCitations(code, [source])).toBe(code);
    expect(hasLongEvidenceOverlap(source.excerpt!, [source])).toBe(true);
    expect(hasLongEvidenceOverlap("The article describes the idea in different words.", [source])).toBe(false);
  });
});
