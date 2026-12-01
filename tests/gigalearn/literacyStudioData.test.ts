import { describe, expect, it } from "vitest";
import { readers, soundBoxes, rhymeRounds, wordChanges, changeLetter, traceLetters, strokeGuides } from "../../web/components/gigalearn/literacyStudioData";

describe("literacy studio data",()=>{
 it("provides a reader and valid comprehension answer for each group",()=>{
 expect(readers.map(r=>r.group)).toEqual([1,2,3,4,5,6,7]);
 for(const r of readers){expect(r.answer).toBeGreaterThanOrEqual(0);expect(r.answer).toBeLessThan(r.choices.length);expect(r.text.length).toBeGreaterThan(10);}
 });
 it("keeps digraphs together in sound boxes",()=>{
 for(const r of soundBoxes){expect(r.sounds.join("")).toBe(r.word);expect(r.choices).toContain(r.sounds.length);}
 expect(soundBoxes.find(r=>r.word==="ship")?.sounds).toEqual(["sh","i","p"]);
 });
 it("has distinct rhyme choices and valid answers",()=>{
 for(const r of rhymeRounds){expect(new Set(r.choices).size).toBe(3);expect(r.choices).toContain(r.answer);}
 });
 it("changes exactly one letter to form target words",()=>{
 for(const r of wordChanges){expect(r.choices.filter(c=>changeLetter(r.from,r.position,c)===r.target)).toHaveLength(1);}
 });
 it("covers all lowercase letters with guides for the first six",()=>{
 expect(traceLetters).toHaveLength(26);
 expect(Object.keys(strokeGuides).sort()).toEqual(["a","i","n","p","s","t"]);
 });
});
