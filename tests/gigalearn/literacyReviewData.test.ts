// @vitest-environment happy-dom
import { describe,it,expect,afterEach } from "vitest";
import { literacyPalette,literacyReviewQuestions,loadLiteracyReview,saveLiteracyReview,advanceLiteracyReview,recommendLiteracyGroup } from "../../web/components/gigalearn/literacyReviewData";
import { phonicsPicture } from "../../web/components/gigalearn/phonicsAdventureData";
function lum(hex:string){
 const rgb=hex.slice(1).match(/../g)!.map(s=>parseInt(s,16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
 return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
}
function contrast(a:string,b:string){const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
afterEach(()=>localStorage.clear());
describe("Sound Garden review",()=>{
 it("provides seven accessible colour pairs",()=>{
 expect(literacyPalette).toHaveLength(7);
 for(const p of literacyPalette){expect(contrast(p.bg,"#ffffff")).toBeGreaterThanOrEqual(4.5);expect(contrast(p.bg,p.light)).toBeGreaterThanOrEqual(4.5);}
 });
 it("validates fourteen distinct review questions",()=>{
 expect(literacyReviewQuestions).toHaveLength(7);
 const all=literacyReviewQuestions.flat();
 expect(new Set(all.map(q=>q.prompt)).size).toBe(14);
 for(const q of all){expect(q.options.length).toBe(3);expect(q.options[q.answer]).toBeDefined();if(q.picture)expect(phonicsPicture(q.picture)).toBeDefined();}
 });
 it("schedules independent due review, but assisted answers require practice",()=>{
 const now=1700000000000;
 const first=advanceLiteracyReview(null,true,false,now);
 expect(first.dueAt).toBe(now+86400000);
 expect(advanceLiteracyReview(first,true,false,now)).toEqual(first);
 const next=advanceLiteracyReview(first,true,false,first.dueAt);
 expect(next.dueAt).toBe(first.dueAt+3*86400000);
 const missed=advanceLiteracyReview(next,true,true,now);
 expect(missed.stage).toBe(-1);expect(missed.dueAt).toBe(now);
 expect(recommendLiteracyGroup([first,missed,null],now)).toBe(1);
 expect(recommendLiteracyGroup([first,null],now)).toBe(1);
 expect(recommendLiteracyGroup([first],now)).toBeNull();
 });
 it("keeps account and sound group records separate",()=>{
 const r=advanceLiteracyReview(null,true,false,1700000000000);
 expect(saveLiteracyReview("account-a",0,r)).toBe(true);
 expect(loadLiteracyReview("account-a",0)).toEqual(r);
 expect(loadLiteracyReview("account-a",1)).toBeNull();
 expect(loadLiteracyReview("account-b",0)).toBeNull();
 });
});
