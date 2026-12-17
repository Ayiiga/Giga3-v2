export const searchRounds = [
  { values:[8,3,12,5], target:12 },
  { values:[9,4,6,2,7], target:10 },
  { values:[15,2,18,7,11,6], target:15 },
  { values:[21,5,14,9,2,17], target:17 },
] as const;

export function linearSearchStep(values: readonly number[], target: number, comparisons: number) {
  const inspected = Math.max(0,Math.min(values.length,Math.trunc(Number.isFinite(comparisons)?comparisons:0)));
  const index = values.slice(0,inspected).indexOf(target);
  if(index>=0) return {status:"found" as const,index,comparisons:index+1};
  return {status:inspected===values.length?"not-found" as const:"searching" as const,index:-1,comparisons:inspected};
}

export const binaryWeights = [8,4,2,1] as const;
export const binaryTargets = [6,11,9,15,4,13,0,10] as const;
export function binaryCardValue(bits: readonly boolean[]) {
  return binaryWeights.reduce((sum,weight,index)=>sum+(bits[index]===true?weight:0),0);
}
