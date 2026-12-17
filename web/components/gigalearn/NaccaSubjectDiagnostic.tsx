"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "convex/_generated/api";
import { getSessionToken } from "@/lib/auth";
import { curriculumHistoryKey,recordCurriculumAnswer,readCurriculumAnswers } from "@/lib/gigalearn/naccaRevisionHistory";
import { subjectDiagnosticItems,subjectDiagnosticSummary } from "@/lib/gigalearn/naccaSubjectDiagnostic";
import { useFoundationNarration } from "./useFoundationNarration";

const control="gigalearn-control min-h-12 px-3 py-2";

export function NaccaSubjectDiagnostic({level,subject,onReview}:{level:string;subject:string;onReview:(key:import("@/lib/gigalearn/naccaPilot").PilotKey)=>void}) {
  const items=subjectDiagnosticItems(level,subject);
  const [index,setIndex]=useState(0);
  const [answers,setAnswers]=useState<Record<string,number>>({});
  const [selected,setSelected]=useState<number|null>(null);
  const [owner,setOwner]=useState<string|null>(null);
  const [sync,setSync]=useState<"local"|"pending"|"synced">("local");
  const submitted=useRef(new Set<string>());
  const running=useRef(false);
  const retryRequested=useRef(false);
  const narration=useFoundationNarration();
  const submit=useMutation(api.gigaLearnProgress.syncCurriculumAnswers);
  useEffect(()=>{
    const refresh=()=>setOwner(curriculumHistoryKey());
    refresh();window.addEventListener("storage",refresh);window.addEventListener("focus",refresh);
    return()=>{window.removeEventListener("storage",refresh);window.removeEventListener("focus",refresh);};
  },[]);
  useEffect(()=>{submitted.current.clear();setIndex(0);setAnswers({});setSelected(null);setSync("local");},[owner]);
  const item=items[index];
  const activeOwner=owner!==null&&owner===curriculumHistoryKey();
  const results=subjectDiagnosticSummary(items,answers);
  const answered=results.filter(r=>r.answered).length;
  const correct=results.filter(r=>r.correct).length;
  const flush=useCallback(async()=>{
    retryRequested.current=true;
    if(running.current)return;
    running.current=true;
    try{
      while(retryRequested.current){
        retryRequested.current=false;
        const key=curriculumHistoryKey();
        const sessionToken=getSessionToken();
        if(!key||!sessionToken)continue;
        setSync("pending");
        if(!navigator.onLine)continue;
        try{
          const local=readCurriculumAnswers(key);
          for(let i=0;i<local.length;i+=50){
            if(key!==curriculumHistoryKey()||sessionToken!==getSessionToken())break;
            await submit({sessionToken,answers:local.slice(i,i+50).map(a=>({itemId:a.itemId,selected:a.selected,at:a.at}))});
          }
          if(key===curriculumHistoryKey()&&sessionToken===getSessionToken()&&!retryRequested.current)setSync("synced");
        }catch{/* Retry when a connection returns or another answer is saved. */}
      }
    }finally{running.current=false;}
  },[submit]);
  useEffect(()=>{if(owner)void flush();},[owner,answers,flush]);
  useEffect(()=>{
    const retry=()=>void flush();
    window.addEventListener("online",retry);window.addEventListener("focus",retry);
    return()=>{window.removeEventListener("online",retry);window.removeEventListener("focus",retry);};
  },[flush]);
  const save=()=>{
    if(!item||selected===null||!activeOwner||submitted.current.has(item.id))return;
    submitted.current.add(item.id);
    narration.stop();
    const event={mapping:item.mapping,itemId:item.id,selected,at:Date.now()};
    recordCurriculumAnswer(owner,event);
    setAnswers(old=>({...old,[item.id]:selected}));
    setSelected(null);setIndex(i=>i+1);
    if(getSessionToken())setSync("pending");
  };
  return <section className="space-y-3 rounded-2xl border border-border p-4" aria-label="Subject diagnostic">
    <h4 className="text-lg font-bold">{level} · {subject}</h4>
    <p className="text-sm text-muted">One formative question per currently mapped indicator. This is a screening activity, not complete subject coverage or a mastery certificate.</p>
    <progress value={answered} max={Math.max(items.length,1)} className="h-2 w-full" aria-label="Indicator screening progress"/>
    {item ? <>
      <p className="text-xs text-muted">Indicator {index+1} of {items.length}</p>
      <p className="font-semibold">{item.stem}</p>
      {item.audio&&<button type="button" className={control} onClick={()=>void narration.toggle(item.audio!)}>{narration.playing?"Stop audio":"Hear the word"}</button>}
      {narration.audioError&&<p className="text-xs">Ask a teacher or caregiver to read aloud.</p>}
      <div className="grid gap-2 sm:grid-cols-2">{item.options.map((option,i)=><button type="button" key={i} className={control} aria-pressed={selected===i} disabled={!activeOwner} onClick={()=>setSelected(i)}>{option}</button>)}</div>
      <button type="button" className={control+" gigalearn-control--primary"} disabled={selected===null||!activeOwner} onClick={save}>Save answer and continue</button>
    </>: <div className="space-y-3">
      <h5 className="font-semibold">Screening result: {correct}/{answered}</h5>
      <p className="text-xs">{sync==="synced"?"Account progress synced":sync==="pending"?"Saved locally; account sync pending":"Local progress"}</p>
      <ul className="space-y-2">{results.map(r=><li key={r.item.id} className="rounded-xl border border-border p-3 text-sm">
        <p className="font-semibold">{r.mapping.indicator} · {r.mapping.objective}</p>
        <p>{!r.answered?"Not assessed":r.correct?"Correct response":"Needs further practice"}</p>
        <p>{r.item.explanation}</p>
        <button type="button" className={control} onClick={()=>onReview(r.item.mapping)}>Practise this indicator</button>
      </li>)}</ul>
      <button type="button" className={control} onClick={()=>{submitted.current.clear();setIndex(0);setAnswers({});setSelected(null);}}>Restart screening</button>
    </div>}
  </section>;
}
