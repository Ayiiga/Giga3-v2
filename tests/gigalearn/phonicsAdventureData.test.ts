import { describe, expect, it } from "vitest";
import { statSync } from "node:fs";
import { resolve } from "node:path";
import { phonicsGroups, phonicsPicture, trickyWords, creativeProjects } from "../../web/components/gigalearn/phonicsAdventureData";

describe("phonics adventure content", () => {
  const cards = phonicsGroups.flat();
  it("has seven six-card groups and unique keys for alternative sounds", () => {
    expect(phonicsGroups.map(g => g.length)).toEqual([6,6,6,6,6,6,6]);
    expect(new Set(cards.map(c=>c.id)).size).toBe(42);
    expect(cards.filter(c=>c.letters==="oo")).toHaveLength(2);
    expect(cards.filter(c=>c.letters==="th")).toHaveLength(2);
    for (const c of cards) {
      expect(c.example).not.toBe(c.contrast);
      expect(c.practice).toMatch(/^[a-z]+$/);
      expect(c.cue.length).toBeGreaterThan(10);
    }
  });
  it("resolves all referenced pictures to existing bundled assets", () => {
    const illustrated = cards.filter(c => c.pictureId);
    expect(illustrated.length).toBeGreaterThanOrEqual(15);
    for (const card of illustrated) {
      const picture = phonicsPicture(card.pictureId);
      expect(picture,card.id).toBeDefined();
      expect(statSync(resolve(__dirname,"../../web/public","."+picture!.image)).size).toBeGreaterThan(0);
      expect(picture!.name.toLowerCase()).toBe(card.example);
    }
  });
  it("provides distinct tricky words and creative projects in all worlds", () => {
    expect(new Set(trickyWords.map(w=>w.word)).size).toBe(trickyWords.length);
    expect(Object.keys(creativeProjects)).toEqual(["discovery","foundation","exploration","mastery"]);
    for(const project of Object.values(creativeProjects).flat()) {
      expect(project.prompt.length).toBeGreaterThan(20);
      expect(project.reflection.endsWith("?")).toBe(true);
    }
  });
});
