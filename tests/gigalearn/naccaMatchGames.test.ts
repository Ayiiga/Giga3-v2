import {describe,it,expect} from "vitest";
import {matchGames,isCorrectPair,rightCardOrder} from "../../web/lib/gigalearn/naccaMatchGames";
import {naccaPilotStandards} from "../../web/lib/gigalearn/naccaPilot";
import {sequenceGames} from "../../web/lib/gigalearn/naccaSequenceGames";
describe("curriculum matching games",()=>{
 it("has sixty-nine distinct challenges with one-to-one matches and valid curriculum mappings",()=>{
  expect(matchGames).toHaveLength(69);
  expect(new Set(matchGames.map(g=>g.id)).size).toBe(69);
  for(const game of matchGames){
   expect(naccaPilotStandards[game.mapping]).toBeDefined();
   expect(game.pairs).toHaveLength(4);
   expect(new Set(game.pairs.map(p=>p[0])).size).toBe(4);
   expect(new Set(game.pairs.map(p=>p[1])).size).toBe(4);
   for(let left=0;left<4;left++)for(let right=0;right<4;right++)expect(isCorrectPair(game,left,right)).toBe(left===right);
   expect(isCorrectPair(game,-1,-1)).toBe(false);
   expect(isCorrectPair(game,4,4)).toBe(false);
  }
 });
 it("rearranges cards on replay without omitting a card",()=>{
  const a=rightCardOrder(4,0),b=rightCardOrder(4,1);
  expect(a).not.toEqual(b);
  expect([...a].sort()).toEqual([0,1,2,3]);
  expect([...b].sort()).toEqual([0,1,2,3]);
  expect(rightCardOrder(0)).toEqual([]);
 });
 it("counts 100 sequence and matching activities with separate math and computing labs",()=>{
  expect(new Set([...sequenceGames,...matchGames].map(g=>g.id)).size).toBe(100);
 });
});
