import {describe,expect,it} from "vitest";
import {linearSearchStep,searchRounds,binaryCardValue,binaryTargets} from "../../web/lib/gigalearn/naccaComputingGames";
describe("linear search laboratory",()=>{
 it("stops at the first matching value",()=>{
   expect(linearSearchStep([8,3,12,5],12,2)).toEqual({status:"searching",index:-1,comparisons:2});
   expect(linearSearchStep([8,3,12,5],12,4)).toEqual({status:"found",index:2,comparisons:3});
   expect(linearSearchStep([4,4,2],4,3)).toEqual({status:"found",index:0,comparisons:1});
 });
 it("examines the entire list when a target is absent",()=>{
   expect(linearSearchStep([1,2,3],9,2).status).toBe("searching");
   expect(linearSearchStep([1,2,3],9,3)).toEqual({status:"not-found",index:-1,comparisons:3});
   expect(linearSearchStep([],9,0).status).toBe("not-found");
 });
 it("provides both found and absent challenges",()=>{
   expect(searchRounds.some(r=>linearSearchStep(r.values,r.target,r.values.length).status==="not-found")).toBe(true);
   expect(searchRounds.some(r=>linearSearchStep(r.values,r.target,r.values.length).status==="found")).toBe(true);
 });
});

it("converts every four-bit representation correctly",()=>{
 for(let value=0;value<16;value++){
   const bits=[8,4,2,1].map(weight=>(value&weight)!==0);
   expect(binaryCardValue(bits)).toBe(value);
 }
 expect(binaryTargets.every(n=>n>=0&&n<16)).toBe(true);
});
