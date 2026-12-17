"use client";
import { useState } from "react";
import { naccaPilotStandards } from "@/lib/gigalearn/naccaPilot";
import { linearSearchStep, searchRounds } from "@/lib/gigalearn/naccaComputingGames";

const control="gigalearn-control min-h-12 px-3 py-2";
export function NaccaComputingGames(){
  const [round,setRound]=useState(0);
  const [comparisons,setComparisons]=useState(0);
  const [prediction,setPrediction]=useState<number|null>(null);
  const {values,target}=searchRounds[round]!;
  const result=linearSearchStep(values,target,comparisons);
  const mapping=naccaPilotStandards.c7Search;
  const finished=result.status!=="searching";
  return <section className="space-y-3 rounded-2xl border border-border p-4" aria-label="Linear search game">
    <h4 className="text-lg font-bold">Linear Search Lab</h4>
    <p className="text-xs text-muted">{mapping.level} · {mapping.subject} · {mapping.strand} / {mapping.subStrand}</p>
    <p className="text-xs">Standard {mapping.standard} · Indicator {mapping.indicator}</p>
    <a className="text-sm underline" href={mapping.source} target="_blank" rel="noreferrer">Curriculum source</a>
    <p>Find <strong>{target}</strong> by checking values from left to right. Predict how many comparisons the algorithm needs.</p>
    <div className="flex flex-wrap gap-2" aria-label="Prediction">{Array.from({length:values.length},(_,i)=>i+1).map(n=><button key={n} type="button" className={control} disabled={comparisons>0} aria-pressed={prediction===n} onClick={()=>setPrediction(n)}>{n}</button>)}</div>
    <ol className="grid grid-cols-3 gap-2" aria-label="Search values">{values.map((value,i)=><li key={i} className="rounded-xl border border-border p-3 text-center">
      <span className="block text-lg font-bold">{value}</span>
      <span className="block text-xs">{result.index===i?"Found":i<result.comparisons?"Checked":"Not checked"}</span>
    </li>)}</ol>
    <p aria-live="polite">Comparisons: {result.comparisons}. {result.status==="found"?"Found at position "+(result.index+1):result.status==="not-found"?"Target not in the list.":"Search in progress."}</p>
    <button type="button" className={control+" gigalearn-control--primary"} disabled={prediction===null||finished} onClick={()=>setComparisons(n=>n+1)}>Check next value</button>
    {finished&&<div className="space-y-2" role="status"><p>{prediction===result.comparisons?"Excellent! Your prediction was correct.":"Compare your prediction with the completed search."}</p><p className="text-sm">A linear search stops when it finds the target or reaches the end of the list.</p><button type="button" className={control} onClick={()=>{setRound(r=>(r+1)%searchRounds.length);setComparisons(0);setPrediction(null);}}>Next challenge</button></div>}
    <button type="button" className={control} onClick={()=>{setComparisons(0);setPrediction(null);}}>Restart</button>
  </section>;
}
