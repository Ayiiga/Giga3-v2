import {describe,expect,it} from "vitest";
import {buildGapReport} from "../../scripts/report-nacca-gaps.mjs";
describe("NaCCA gap report",()=>{
 it("does not mistake text-only or partial scope for release verification",()=>{
 const row={edition:"2019",grade:"B1",subject:"Science",strand:"Matter",subStrand:"Materials",standard:"B1.1.1.1",indicator:"B1.1.1.1.1",sourceInspection:"source-text-only",independentItemReview:"pending"};
 const manifest={releaseStatus:"blocked",reviewedSourcePages:[row]};
 const scope={status:"candidate-not-complete",entries:[{phase:"lower-primary",grade:"B1",subject:"Science"},{phase:"lower-primary",grade:"B2",subject:"Science"}]};
 const r=buildGapReport(manifest,scope);
 expect(r.status).toBe("planning-only-not-release-evidence");expect(r.releaseStatus).toBe("blocked");expect(r.rowsWithMappings).toBe(1);expect(r.rowsWithoutMappings).toBe(1);expect(r.pageImageEvidence).toBe(0);expect(r.missingExplicitPageImageEvidence).toHaveLength(1);expect(r.missingIndependentReview).toBe(1);expect(buildGapReport({...manifest,reviewedSourcePages:[row,row]},scope).duplicateHierarchy).toHaveLength(1);
 });
});
