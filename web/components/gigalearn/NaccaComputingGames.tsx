"use client";
import { useState } from "react";
import { naccaPilotStandards } from "@/lib/gigalearn/naccaPilot";
import { linearSearchStep, searchRounds, binaryWeights, binaryTargets, binaryCardValue } from "@/lib/gigalearn/naccaComputingGames";

const control="gigalearn-control min-h-12 px-3 py-2";
function LinearSearchLab(){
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

function BinaryBuilder(){
  const [round,setRound]=useState(0);
  const [bits,setBits]=useState([false,false,false,false]);
  const [checked,setChecked]=useState(false);
  const target=binaryTargets[round]!;
  const value=binaryCardValue(bits);
  const correct=checked&&value===target;
  const source=naccaPilotStandards.c9Bases;
  return <section className="space-y-3 rounded-2xl border border-border p-4" aria-label="Binary number builder">
    <h4 className="text-lg font-bold">Binary Number Builder</h4>
    <p className="text-xs">{source.level} · {source.subject} · {source.standard} / {source.indicator}</p>
    <a href={source.source} target="_blank" rel="noreferrer" className="text-sm underline">Curriculum source</a>
    <p>Represent decimal <strong>{target}</strong> using four binary digits. Turn each place-value card on or off.</p>
    <div className="grid grid-cols-4 gap-2">{binaryWeights.map((weight,i)=><button key={weight} type="button" className={control+" text-center"} aria-label={"Place value "+weight} aria-pressed={bits[i]} disabled={correct} onClick={()=>{setBits(old=>old.map((bit,j)=>j===i?!bit:bit));setChecked(false);}}>
      <span className="block text-xs">{weight}</span><span className="block text-xl font-bold">{bits[i]?1:0}</span>
    </button>)}</div>
    <p aria-live="polite">Binary: {bits.map(bit=>bit?"1":"0").join("")} · Decimal: {value}</p>
    <button type="button" className={control+" gigalearn-control--primary"} disabled={correct} onClick={()=>setChecked(true)}>Check number</button>
    {checked&&<p role="status">{correct?"Excellent! Your binary number is correct.":value<target?"Your decimal value is too small. Try changing the cards.":"Your decimal value is too large. Try changing the cards."}</p>}
    {correct&&<button type="button" className={control} onClick={()=>{setRound(n=>(n+1)%binaryTargets.length);setBits([false,false,false,false]);setChecked(false);}}>Next challenge</button>}
    <button type="button" className={control} onClick={()=>{setBits([false,false,false,false]);setChecked(false);}}>Reset</button>
  </section>;
}

export function NaccaComputingGames(){
  const [game,setGame]=useState<"search"|"binary">("search");
  return <div className="space-y-3">
    <div role="group" aria-label="Choose computing game" className="grid grid-cols-2 gap-2">
      <button type="button" className={control} aria-pressed={game==="search"} onClick={()=>setGame("search")}>Linear search</button>
      <button type="button" className={control} aria-pressed={game==="binary"} onClick={()=>setGame("binary")}>Binary builder</button>
    </div>
    {game==="search"?<LinearSearchLab/>:<BinaryBuilder/>}
  </div>;
}
