import { describe, expect, it } from "vitest";
import { checkSequence, sequenceGames } from "../../web/lib/gigalearn/naccaSequenceGames";
import { naccaPilotStandards } from "../../web/lib/gigalearn/naccaPilot";

describe("curriculum sequence games", () => {
  it("provides a unique rearrangeable set of tiles for every game", () => {
    expect(sequenceGames).toHaveLength(11);
    for (const game of sequenceGames) {
      expect(new Set(game.steps).size).toBe(game.steps.length);
      expect([...game.shuffled].sort()).toEqual([...game.steps].sort());
      expect(checkSequence(game,game.steps)).toBe(true);
      expect(checkSequence(game,game.shuffled)).toBe(false);
      expect(checkSequence(game,game.steps.slice(1))).toBe(false);
      expect(naccaPilotStandards[game.mapping].source).toContain("nacca.gov.gh/");
    }
  });
  it("keeps incomplete and complete metamorphosis separate", () => {
    const housefly=sequenceGames.find(g=>g.id==="housefly-cycle")!;
    const grasshopper=sequenceGames.find(g=>g.id==="grasshopper-cycle")!;
    expect(housefly.steps).toContain("Pupa");
    expect(grasshopper.steps).not.toContain("Pupa");
    expect(checkSequence(housefly,grasshopper.steps)).toBe(false);
  });
});
