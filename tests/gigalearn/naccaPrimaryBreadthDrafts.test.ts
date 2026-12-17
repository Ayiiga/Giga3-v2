import {readFileSync} from "node:fs";
import {describe,expect,it} from "vitest";
import {naccaPilotStandards,naccaPilotItems} from "../../web/lib/gigalearn/naccaPilot";
const candidate=JSON.parse(readFileSync(new URL("../../docs/gigalearn/nacca-primary-breadth-review-candidates.json",import.meta.url),"utf8"));
const manifest=JSON.parse(readFileSync(new URL("../../docs/gigalearn/nacca-release-manifest.json",import.meta.url),"utf8"));
describe("quarantined primary breadth drafts",()=>{
 it("keeps pending language candidates out of the active bank and release manifest",()=>{
  expect(candidate.status).toBe("quarantined-awaiting-page-image-and-independent-review");
  const mappingKey=(r:any)=>JSON.stringify([r.grade,r.subject,r.standard,r.indicator]);
  const active=new Set(manifest.reviewedSourcePages.map(mappingKey));
  const ids=new Set(naccaPilotItems.map(q=>q.id));
  expect(candidate.entries).toHaveLength(3);
  for(const row of candidate.entries){
   expect(row.sourceInspection).toBe(row.grade==="B4"?"source-text-only":"page-image");
   expect(row.hierarchySourceChecked).toBe(row.grade!=="B4");
   expect(row.independentItemReview).toBe("pending");
   expect(active.has(mappingKey(row))).toBe(false);
   expect(Object.values(naccaPilotStandards).some(m=>m.level==="Basic "+row.grade.slice(1)&&m.subject===row.subject&&m.standard===row.standard&&m.indicator===row.indicator)).toBe(false);
   expect(row.guidedTask.instructions.length).toBeGreaterThan(1);
   for(const q of row.questions){expect(ids.has(q.id)).toBe(false);expect(q.options[q.answer]).toBeTruthy();}
   if(row.subject==="Ghanaian Language")expect(row.questions).toHaveLength(0);
  }
 });
});
