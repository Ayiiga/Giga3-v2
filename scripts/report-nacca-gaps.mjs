import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
export function buildGapReport(manifest, scope) {
  const rows=manifest.reviewedSourcePages, candidates=scope.entries;
  if (!Array.isArray(rows)||!Array.isArray(candidates)) throw new Error("Invalid curriculum inputs");
  const pair=r=>JSON.stringify([r.grade,r.subject]);
  const hierarchy=r=>JSON.stringify([r.edition,r.grade,r.subject,r.strand,r.subStrand,r.standard,r.indicator]);
  const blank=()=>({recorded:0,pageImageEvidence:0,hierarchyChecked:0,independentlyReviewed:0});
  const grouped=new Map(), seen=new Set(), duplicateHierarchy=[];
  for(const r of rows){
    const key=pair(r),h=hierarchy(r),g=grouped.get(key)??blank();
    if(seen.has(h)) duplicateHierarchy.push(h);
    seen.add(h);g.recorded++;
    if(r.sourceInspection==="page-image")g.pageImageEvidence++;
    if(r.hierarchySourceChecked===true)g.hierarchyChecked++;
    if(r.independentItemReview==="passed")g.independentlyReviewed++;
    grouped.set(key,g);
  }
  const byPhase={},candidateKeys=new Set(candidates.map(pair));
  const gaps=candidates.map(r=>{
    const counts=grouped.get(pair(r))??blank();
    const phase=byPhase[r.phase]??={candidateRows:0,rowsWithMappings:0,rowsWithoutMappings:0};
    phase.candidateRows++;if(counts.recorded)phase.rowsWithMappings++;else phase.rowsWithoutMappings++;
    return {phase:r.phase,grade:r.grade,subject:r.subject,scopeStatus:r.scopeStatus,catalogue:r.catalogue,...counts};
  });
  return {status:"planning-only-not-release-evidence",releaseStatus:manifest.releaseStatus,scopeStatus:scope.status,recordedMappings:rows.length,candidateRows:candidates.length,distinctCandidateRows:candidateKeys.size,rowsWithMappings:gaps.filter(r=>r.recorded>0).length,rowsWithoutMappings:gaps.filter(r=>r.recorded===0).length,pageImageEvidence:rows.filter(r=>r.sourceInspection==="page-image").length,missingExplicitPageImageEvidence:rows.filter(r=>r.sourceInspection!=="page-image").map(r=>({grade:r.grade,subject:r.subject,standard:r.standard,indicator:r.indicator,source:r.source,priorEvidence:r.sourceInspection??null})),missingIndependentReview:rows.filter(r=>r.independentItemReview!=="passed").length,duplicateHierarchy,mappingsOutsideCandidateScope:rows.filter(r=>!candidateKeys.has(pair(r))).map(r=>({grade:r.grade,subject:r.subject,indicator:r.indicator})),byPhase,gradeSubjectGaps:gaps};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const read=name=>JSON.parse(readFileSync(new URL("../docs/gigalearn/"+name,import.meta.url),"utf8"));
  console.log(JSON.stringify(buildGapReport(read("nacca-release-manifest.json"),read("nacca-subject-scope-candidates.json")),null,2));
}
