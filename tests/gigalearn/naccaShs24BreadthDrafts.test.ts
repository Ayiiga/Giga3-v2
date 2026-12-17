import {readFileSync} from "node:fs";
import {describe,expect,it} from "vitest";
import {naccaPilotItems,naccaPilotStandards} from "../../web/lib/gigalearn/naccaPilot";
const read=(name:string)=>JSON.parse(readFileSync(new URL("../../docs/gigalearn/"+name,import.meta.url),"utf8"));
describe("SHS 24-combination review batch",()=>{it("keeps unverified drafts outside active curriculum and checks integrity",()=>{
const draft=read("nacca-shs-24-breadth-review-candidates.json"),manifest=read("nacca-release-manifest.json"),scope=read("nacca-subject-scope-candidates.json");
const key=(r:any)=>r.grade+"|"+r.subject;
const allowed=new Set(scope.entries.map(key)),active=new Set(manifest.reviewedSourcePages.map(key)),ids=new Set(naccaPilotItems.map(q=>q.id));
expect(draft.entries).toHaveLength(24);expect(new Set(draft.entries.map(key)).size).toBe(24);expect(draft.entries.flatMap((r:any)=>r.questions)).toHaveLength(48);
for(const r of draft.entries){expect(allowed.has(key(r))).toBe(true);expect(active.has(key(r))).toBe(false);expect(r.promotionStatus).toBe("blocked");expect(r.hierarchySourceChecked).toBe(false);expect(r.independentItemReview).toBe("pending");expect(["catalogue-only","source-text-only"]).toContain(r.sourceInspection);if(r.sourceInspection==="catalogue-only"){expect(r.indicator).toBeNull();expect(r.source).toBeNull();}expect(Object.values(naccaPilotStandards).some(m=>m.level==="SHS "+r.grade.slice(3)&&m.subject===r.subject)).toBe(false);expect(r.guidedTask.instructions.length).toBeGreaterThan(1);for(const q of r.questions){expect(ids.has(q.id)).toBe(false);expect(q.options[q.answer]).toBeTruthy();expect(new Set(q.options).size).toBe(3);}}
});});
