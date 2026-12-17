import { describe, expect, it } from "vitest";
import { naccaPilotItems, naccaPilotStandards, nextPilotItem, pilotItemsFor, pilotResult } from "../../web/lib/gigalearn/naccaPilot";

describe("NaCCA curriculum practice pilot", () => {
  it("maps every original item to a source-backed standard and indicator", () => {
    expect(new Set(naccaPilotItems.map(q => q.id)).size).toBe(naccaPilotItems.length);
    for (const q of naccaPilotItems) {
      const m = naccaPilotStandards[q.mapping];
      expect(m.indicator.startsWith(m.standard + ".")).toBe(true);
      expect(m.source).toMatch(/^https:\/\/nacca\.gov\.gh\//);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.options[q.answer]).toBeTruthy();
      expect(q.explanation.length).toBeGreaterThan(10);
    }
  });
  it("adapts difficulty upward or downward without repeating answered questions", () => {
    expect(nextPilotItem("number", [], true)?.difficulty).toBe(2);
    expect(nextPilotItem("number", [{id:"num-3",correct:true}], true)?.difficulty).toBe(3);
    expect(nextPilotItem("number", [{id:"num-3",correct:false}], true)?.difficulty).toBe(1);
    expect(nextPilotItem("number", pilotItemsFor("number").map(q=>({id:q.id,correct:true})), true)).toBeUndefined();
  });
  it("ignores duplicates and other activities in diagnostic results", () => {
    expect(pilotResult("number", [{id:"num-1",correct:true},{id:"num-1",correct:false},{id:"num-2",correct:false},{id:"sound-1",correct:true}])).toEqual({correct:1,total:2,percent:50});
    expect(pilotResult("number", [])).toEqual({correct:0,total:0,percent:null});
  });
  it("keeps phonics and alphabet games within their own Basic 1 indicators", () => {
    expect(pilotItemsFor("sound")).toHaveLength(3);
    expect(pilotItemsFor("sound").every(q=>!!q.audio)).toBe(true);
    expect(pilotItemsFor("alphabet")).toHaveLength(3);
    expect(naccaPilotStandards.sound.indicator).toBe("B1.2.2.1.2");
    expect(naccaPilotStandards.alphabet.indicator).toBe("B1.2.2.1.1");
  });
});
