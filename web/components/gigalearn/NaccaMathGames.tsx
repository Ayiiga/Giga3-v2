"use client";

import { useState } from "react";
import { naccaPilotStandards } from "@/lib/gigalearn/naccaPilot";

const control="gigalearn-control min-h-12 px-3 py-2";
const primary=control+" gigalearn-control--primary";
const fmt=(n:number)=>n.toLocaleString("en-GB");

export function NaccaMathGames() {
  const [game,setGame]=useState<"place"|"chance">("place");
  return <section className="space-y-3 rounded-2xl border border-border p-4" aria-label="Interactive mathematics games">
    <h4 className="text-lg font-bold">Mathematics lab</h4>
    <div className="grid grid-cols-2 gap-2">
      <button type="button" className={control} aria-pressed={game==="place"} onClick={()=>setGame("place")}>Place-value builder</button>
      <button type="button" className={control} aria-pressed={game==="chance"} onClick={()=>setGame("chance")}>Chance lab</button>
    </div>
    {game==="place"?<PlaceValueGame/>:<ChanceLab/>}
  </section>;
}
const targets=[364000,582000,907000,640000,271000];
function PlaceValueGame(){
  const [round,setRound]=useState(0);
  const [counts,setCounts]=useState([0,0,0]);
  const [checked,setChecked]=useState(false);
  const units=[100000,10000,1000];
  const target=targets[round]!;
  const total=counts.reduce((sum,count,i)=>sum+count*units[i]!,0);
  const correct=checked&&total===target;
  const mapping=naccaPilotStandards.b6Model;
  function change(i:number,delta:number){
    setCounts(old=>old.map((n,j)=>i===j?Math.max(0,Math.min(9,n+delta)):n));
    setChecked(false);
  }
  return <div className="space-y-3">
    <p className="text-xs text-muted">{mapping.level} · {mapping.subject} · {mapping.strand} / {mapping.subStrand}</p>
    <p className="text-xs">Standard {mapping.standard} · Indicator {mapping.indicator}</p>
    <a href={mapping.source} target="_blank" rel="noreferrer" className="text-sm underline">Curriculum source</a>
    <p>Build the number <strong>{fmt(target)}</strong> with the three place-value counters.</p>
    <div className="grid grid-cols-3 gap-2">
      {units.map((unit,i)=><div key={unit} className="space-y-2 rounded-xl border border-border p-2 text-center">
        <p className="text-xs font-semibold">{fmt(unit)}</p><p className="text-xl font-bold">{counts[i]}</p>
        <button type="button" className={control+" w-full"} aria-label={"Add "+fmt(unit)} disabled={counts[i]===9||correct} onClick={()=>change(i,1)}>+</button>
        <button type="button" className={control+" w-full"} aria-label={"Remove "+fmt(unit)} disabled={!counts[i]||correct} onClick={()=>change(i,-1)}>−</button>
      </div>)}
    </div>
    <p aria-live="polite">Your model: <strong>{fmt(total)}</strong></p>
    <button type="button" className={primary} disabled={correct} onClick={()=>setChecked(true)}>Check model</button>
    {checked&&<p role="status">{correct?"Excellent! Your place-value model is correct.":total<target?"Your model is too small. Add value.":"Your model is too large. Remove value."}</p>}
    {correct&&<button type="button" className={control} onClick={()=>{setRound(r=>(r+1)%targets.length);setCounts([0,0,0]);setChecked(false);}}>Next challenge</button>}
    <button type="button" className={control} onClick={()=>{setCounts([0,0,0]);setChecked(false);}}>Reset model</button>
  </div>;
}
function ChanceLab(){
  const [red,setRed]=useState(3);
  const [blue,setBlue]=useState(2);
  const [prediction,setPrediction]=useState<"red"|"blue"|"equal"|null>(null);
  const [outcomes,setOutcomes]=useState<("red"|"blue")[]>([]);
  const mapping=naccaPilotStandards.b5ChanceTrials;
  const design=naccaPilotStandards.b5DesignChance;
  const total=red+blue;
  const redCount=outcomes.filter(x=>x==="red").length;
  const blueCount=outcomes.length-redCount;
  const expected=red===blue?"equal":red>blue?"red":"blue";
  const draw=()=>{if(prediction&&total>0){const outcome: "red"|"blue"=Math.random()*total<red?"red":"blue";setOutcomes(old=>old.length>=20?old:[...old,outcome]);}};
  function reset(){setOutcomes([]);setPrediction(null);}
  return <div className="space-y-3">
    <p className="text-xs text-muted">{mapping.level} · {mapping.subject} · {mapping.strand} / {mapping.subStrand}</p>
    <p className="text-xs">Standard {mapping.standard} · Indicators {design.indicator}, {mapping.indicator}</p>
    <a href={mapping.source} target="_blank" rel="noreferrer" className="text-sm underline">Curriculum source</a>
    <p>Design a virtual bag of coloured counters, predict the more likely result, then draw with replacement.</p>
    <div className="grid grid-cols-2 gap-2">
      <label className="text-sm">Red counters<input type="number" min={0} max={10} step={1} value={red} disabled={outcomes.length>0} className="block w-full rounded-xl border border-border bg-card p-3" onChange={e=>{setRed(Math.max(0,Math.min(10,Math.trunc(Number(e.target.value)||0))));setPrediction(null);}}/></label>
      <label className="text-sm">Blue counters<input type="number" min={0} max={10} step={1} value={blue} disabled={outcomes.length>0} className="block w-full rounded-xl border border-border bg-card p-3" onChange={e=>{setBlue(Math.max(0,Math.min(10,Math.trunc(Number(e.target.value)||0))));setPrediction(null);}}/></label>
    </div>
    {total===0?<p role="status">Add at least one counter before drawing.</p>:<>
      <p className="text-sm">Which colour is more likely?</p>
      <div className="flex flex-wrap gap-2">{(["red","blue","equal"] as const).map(p=><button type="button" className={control} key={p} aria-pressed={prediction===p} disabled={outcomes.length>0} onClick={()=>setPrediction(p)}>{p==="equal"?"Equally likely":p}</button>)}</div>
      <button type="button" className={primary} disabled={!prediction||outcomes.length>=20} onClick={draw}>Draw a counter ({outcomes.length}/20)</button>
      <p aria-live="polite">{outcomes.length?"Last result: "+outcomes[outcomes.length-1]:"No draws yet"}</p>
      <div className="grid grid-cols-2 gap-2 text-center"><p className="rounded-xl border border-border p-2">Red: <strong>{redCount}</strong></p><p className="rounded-xl border border-border p-2">Blue: <strong>{blueCount}</strong></p></div>
      {outcomes.length>=10&&<div className="space-y-1 text-sm" role="status"><p>{prediction===expected?"Your prediction matches the bag's contents.":"Compare your prediction with the numbers of each colour."}</p><p>Red is drawn in {redCount} of {outcomes.length} trials. Blue is drawn in {blueCount}. Short trials can differ from the predicted likelihood.</p><p>Explain your results to a teacher or partner.</p></div>}
    </>}
    <button type="button" className={control} onClick={reset}>Start new experiment</button>
  </div>;
}
