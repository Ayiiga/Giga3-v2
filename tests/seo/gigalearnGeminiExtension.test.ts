import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("GigaLearn Gemini CLI extension", () => {
  const manifest = JSON.parse(readFileSync(resolve("gemini-extension.json"), "utf8"));
  it("uses a discoverable root manifest with a valid extension name and version", () => {
    expect(manifest.name).toMatch(/^[a-z0-9-]+$/);
    expect(manifest.version).toBe("0.2.0");
    expect(manifest.description.length).toBeGreaterThan(0);
    expect(readFileSync(resolve(manifest.contextFileName), "utf8")).toContain("six total");
  });
  it("exposes only the existing public educational MCP tools without credentials or executable commands", () => {
    expect(Object.keys(manifest.mcpServers)).toEqual(["gigalearn"]);
    expect(manifest.mcpServers.gigalearn).toEqual({
      httpUrl: "https://www.giga3ai.com/mcp",
      description: "Read-only GigaLearn public education resources and six original exam samples.",
      timeout: 30000,
      includeTools: ["find_learning_resources", "get_exam_practice", "check_practice_answer"],
    });
    expect(Object.keys(manifest).sort()).toEqual(["contextFileName", "description", "mcpServers", "name", "version"]);
  });
});
