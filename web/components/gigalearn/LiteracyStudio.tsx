"use client";
import { useRef, useState, type PointerEvent } from "react";
import { readers, soundBoxes, rhymeRounds, wordChanges, changeLetter, traceLetters, strokeGuides } from "./literacyStudioData";
import { useFoundationNarration } from "./useFoundationNarration";
const btn="gigalearn-control min-h-12 px-3 py-2";
const main=btn+" gigalearn-control--primary";
const panel="space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6";

function Reader(){
 const [index,setIndex]=useState(0);
 const [picked,setPicked]=useState<number|null>(null);
 const narration=useFoundationNarration();
 const item=readers[index];
 function go(i:number){narration.stop();setIndex(i);setPicked(null);}
 return <section className={panel} aria-label="Guided readers">
 <h3 className="text-xl font-bold">Guided reading • Group {item.group}</h3>
 <div className="flex flex-wrap gap-2">{readers.map((r,i)=><button key={r.title} type="button" className={btn} aria-pressed={i===index} onClick={()=>go(i)}>{r.group}</button>)}</div>
 <h4 className="text-xl font-bold">{item.title}</h4>
 <p className="rounded-xl border border-border p-4 text-2xl leading-relaxed">{item.text}</p>
 {item.help.length>0 && <p>Words to practise with a teacher first: {item.help.join(", ")}</p>}
 <button type="button" className={main} onClick={()=>void narration.toggle(item.text)}>{narration.playing?"Stop reading":"Hear story"}</button>
 {narration.audioError&&<p role="status">Read the story with an adult.</p>}
 <fieldset className="grid gap-2"><legend>{item.question}</legend>{item.choices.map((c,i)=><button type="button" className={btn} key={c} aria-pressed={picked===i} onClick={()=>setPicked(i)}>{c}</button>)}</fieldset>
 <p role="status">{picked===null?"":picked===item.answer?"Well done! Tell someone how you know.":"Read the story again and look for a clue."}</p>
 <p>{item.create}</p>
 </section>;
}

type Point={x:number;y:number};
function Trace(){
 const [letter,setLetter]=useState("s");
 const [strokes,setStrokes]=useState<Point[][]>([]);
 const [step,setStep]=useState(0);
 const active=useRef<number|null>(null);
 const guides=strokeGuides[letter];
 function point(e:PointerEvent<SVGSVGElement>){
 const r=e.currentTarget.getBoundingClientRect();
 return {x:Math.max(0,Math.min(160,(e.clientX-r.left)*160/r.width)),y:Math.max(0,Math.min(220,(e.clientY-r.top)*220/r.height))};
 }
 function start(e:PointerEvent<SVGSVGElement>){
 if(active.current!==null||e.button!==0)return;
 e.currentTarget.setPointerCapture(e.pointerId);active.current=e.pointerId;
 const p=point(e);setStrokes(old=>[...old.slice(-29),[p]]);
 }
 function move(e:PointerEvent<SVGSVGElement>){
 if(active.current!==e.pointerId)return;const p=point(e);
 setStrokes(old=>old.length?[...old.slice(0,-1),[...old[old.length-1].slice(-999),p]]:old);
 }
 function end(e:PointerEvent<SVGSVGElement>){if(active.current===e.pointerId)active.current=null;}
 function choose(l:string){active.current=null;setLetter(l);setStrokes([]);setStep(0);}
 return <section className={panel} aria-label="Letter tracing studio">
 <h3 className="text-xl font-bold">Finger tracing &amp; handwriting</h3>
 <label className="block">Choose a letter <select className={btn} value={letter} onChange={e=>choose(e.target.value)}>{traceLetters.map(l=><option key={l}>{l}</option>)}</select></label>
 <p>{guides?"Follow the highlighted stroke with your finger, then choose the next stroke.":"Practise drawing over the letter outline with an adult."}</p>
 <svg viewBox="0 0 160 220" className="mx-auto w-full max-w-64 rounded-2xl bg-violet-50" style={{touchAction:"none"}} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end} role="img" aria-label={"Trace letter "+letter}>
 {guides ? guides.map((d,i)=><path key={d} d={d} fill="none" stroke={i===step?"#6d28d9":"#8874b5"} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>) : <text x="80" y="150" textAnchor="middle" fontSize="140" fontFamily="sans-serif" fill="#8874b5">{letter}</text>}
 {strokes.map((s,i)=><g key={i}><circle cx={s[0].x} cy={s[0].y} r="3" fill="#5b21b6"/><polyline points={s.map(p=>p.x+","+p.y).join(" ")} fill="none" stroke="#5b21b6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/></g>)}
 </svg>
 <div className="flex flex-wrap gap-2"><button type="button" className={btn} disabled={!strokes.length} onClick={()=>setStrokes(old=>old.slice(0,-1))}>Undo stroke</button><button type="button" className={btn} onClick={()=>{setStrokes([]);setStep(0);}}>Clear</button>{guides&&<button type="button" className={btn} onClick={()=>setStep(s=>(s+1)%guides.length)}>Next guide stroke</button>}</div>
 <p>Ask a teacher to check the shape and direction. You can also trace on paper, in the air or on a safe textured surface.</p>
 </section>;
}

type Game="segments"|"rhyme"|"change";
function GameRound({game}:{game:Game}){
 const [round,setRound]=useState(0);const [picked,setPicked]=useState<string|null>(null);
 const narration=useFoundationNarration();
 const segment=soundBoxes[round%soundBoxes.length],rhyme=rhymeRounds[round%rhymeRounds.length],change=wordChanges[round%wordChanges.length];
 const count=game==="segments"?soundBoxes.length:game==="rhyme"?rhymeRounds.length:wordChanges.length;
 const choices:readonly string[]=game==="segments"?segment.choices.map(String):game==="rhyme"?rhyme.choices:change.choices;
 const answer=game==="segments"?String(segment.sounds.length):game==="rhyme"?rhyme.answer:change.target[change.position];
 const prompt=game==="segments"?"How many sounds are in "+segment.word+"?":game==="rhyme"?"Which word rhymes with "+rhyme.word+"?":"Change "+change.from+" into "+change.target+". Which letter replaces letter "+(change.position+1)+"?";
 return <section className={panel} aria-label="Literacy game">
 <p className="font-semibold">Round {round+1} of {count}</p><h3 className="text-xl font-bold">{prompt}</h3>
 <button type="button" className={main} onClick={()=>void narration.toggle(game==="rhyme"?rhyme.word+". "+choices.join(". "):game==="segments"?segment.word:change.from+". "+change.target)}>{narration.playing?"Stop audio":"Hear words"}</button>
 {narration.audioError&&<p role="status">Ask an adult to read the words aloud.</p>}
 <div className="grid grid-cols-3 gap-2">{choices.map(c=><button type="button" className={btn+" text-xl"} key={c} aria-pressed={picked===c} onClick={()=>setPicked(c)}>{c}</button>)}</div>
 {picked!==null&&<p role="status">{picked===answer?"Excellent!": "Try again with your partner."} {game==="change"?"Your word: "+changeLetter(change.from,change.position,picked):""}</p>}
 {picked===answer&&game==="segments"&&<div className="flex gap-2">{segment.sounds.map((s,i)=><span key={i} className="rounded-lg border border-border p-3 text-xl">{s}</span>)}</div>}
 {picked===answer&&<button type="button" className={main} onClick={()=>{narration.stop();setPicked(null);setRound((r)=>(r+1)%count);}}>{round===count-1?"Play again":"Next round"}</button>}
 <p>Take turns making a new example with a friend or caregiver.</p>
 </section>;
}
export function LiteracyStudio(){
 const [mode,setMode]=useState<"read"|"trace"|Game>("read");
 const modes=[["read","Guided readers"],["trace","Finger tracing"],["segments","Sound boxes"],["rhyme","Rhyme match"],["change","Word transformation"]] as const;
 return <div className="space-y-4"><div className="flex flex-wrap gap-2" role="group" aria-label="Literacy studio activities">{modes.map(([id,label])=><button key={id} type="button" className={btn} aria-pressed={mode===id} onClick={()=>setMode(id)}>{label}</button>)}</div>
 {mode==="read"?<Reader/>:mode==="trace"?<Trace/>:<GameRound key={mode} game={mode}/>}</div>;
}
