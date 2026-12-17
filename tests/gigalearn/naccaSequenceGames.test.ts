import { describe, expect, it } from "vitest";
import { checkSequence, sequenceGames } from "../../web/lib/gigalearn/naccaSequenceGames";
import { naccaPilotStandards } from "../../web/lib/gigalearn/naccaPilot";

describe("curriculum sequence games", () => {
  it("provides a unique rearrangeable set of tiles for every game", () => {
    expect(sequenceGames).toHaveLength(31);
    expect(new Set(sequenceGames.map(g=>g.id)).size).toBe(sequenceGames.length);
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

it("distinguishes the reflex arc from the typical neuronal pathway",()=>{
  const reflex=sequenceGames.find(game=>game.id==="s3-reflex-pathway")!;
  const neuron=sequenceGames.find(game=>game.id==="s3-neuron-pathway")!;
  expect(reflex.mapping).toBe("s3CNS");
  expect(neuron.mapping).toBe("s3Impulse");
  expect(reflex.steps[0]).toBe("Sensory receptor");
  expect(neuron.steps.at(-1)).toBe("Chemical synapse");
  expect(checkSequence(reflex,neuron.steps)).toBe(false);
});
