"use client";
import { useState } from "react";
import { literacyPalette, literacyReviewQuestions, loadLiteracyReview, saveLiteracyReview, advanceLiteracyReview, recommendLiteracyGroup } from "./literacyReviewData";
import { phonicsGroups, phonicsPicture } from "./phonicsAdventureData";
import { useFoundationNarration } from "./useFoundationNarration";
const btn="gigalearn-control min-h-12 px-3 py-2";
const panel="space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6";
export function LiteracyReview({owner}:{owner:string|null}){
 const [reviews,setReviews]=useState(()=>literacyPalette.map((_,i)=>owner?loadLiteracyReview(owner,i):null));
 const [group,setGroup]=useState(()=>recommendLiteracyGroup(reviews)??0);
 const [variant,setVariant]=useState(reviews[group]?.nextVariant??0);
 const [picked,setPicked]=useState<number|null>(null);
 const [hint,setHint]=useState(false);
 const [saved,setSaved]=useState<boolean|null>(null);
 const narration=useFoundationNarration();
 const item=literacyReviewQuestions[group][variant];
 const tone=literacyPalette[group];
 const pic=phonicsPicture(item.picture);
 const suggested=recommendLiteracyGroup(reviews);
 function choose(i:number){narration.stop();setGroup(i);setVariant(reviews[i]?.nextVariant??0);setPicked(null);setHint(false);setSaved(null);}
 function answer(i:number){
 if(picked!==null)return;
 narration.stop();setPicked(i);
 const next={...advanceLiteracyReview(reviews[group],i===item.answer,hint),nextVariant:(variant+1)%2};
 setReviews(old=>old.map((r,j)=>j===group?next:r));
 setSaved(owner?saveLiteracyReview(owner,group,next):null);
 }
 return <section className={panel} aria-label="Colourful phonics practice and review">
 <div className="rounded-3xl p-5 text-white" style={{backgroundColor:tone.bg}}>
 <p className="font-semibold">Explore • Practise • Remember</p><h3 className="text-2xl font-bold">Sound Garden</h3>
 <p>Choose a sound group. Return to practise the sounds you are still learning.</p>
 </div>
 <div className="grid grid-cols-2 gap-3 sm:grid-cols-3" role="group" aria-label="Choose a review group">{literacyPalette.map((p,i)=><button type="button" key={p.name} onClick={()=>choose(i)} aria-pressed={group===i} className="min-h-24 rounded-2xl border-2 p-3 text-left" style={{backgroundColor:p.light,color:p.bg,borderColor:group===i?p.bg:"transparent"}}><span className="block font-bold">Group {i+1}{group===i?" • Selected":""}</span><span className="block text-lg font-bold">{phonicsGroups[i].map(s=>s.letters).join(" · ")}</span><span className="text-sm">{reviews[i]===null?"Explore":reviews[i]!.dueAt<=Date.now()?"Ready to review":"Practised"}</span></button>)}</div>
 {suggested!==null&&<button type="button" className={btn} onClick={()=>choose(suggested)}>Suggested practice: Group {suggested+1}</button>}
 <h4 className="text-xl font-bold">{item.prompt}</h4>
 <button type="button" className={btn+" gigalearn-control--primary"} onClick={()=>void narration.toggle(item.prompt+" "+item.options.join(". "))}>{narration.playing?"Stop audio":"Hear the words"}</button>
 {narration.audioError&&<p role="status">Ask an adult to say the words slowly.</p>}
 <div className="grid gap-2 sm:grid-cols-3">{item.options.map((option,i)=><button type="button" key={option} className={btn+" text-xl"} aria-pressed={picked===i} disabled={picked!==null} onClick={()=>answer(i)}>{option}</button>)}</div>
 {picked===null&&<button type="button" className={btn} disabled={hint} onClick={()=>setHint(true)}>Show a hint</button>}
 {hint&&<p>{item.hint}</p>}
 {picked!==null&&<div className="space-y-3 rounded-2xl p-4" style={{backgroundColor:tone.light,color:tone.bg}} aria-live="polite">
 <p className="font-bold">{picked===item.answer?"Brilliant effort!":"Keep exploring!"} The answer is {item.options[item.answer]}.</p>
 {pic&&<img src={pic.image} alt={pic.name} width={768} height={768} className="mx-auto h-[42svh] max-h-80 w-full rounded-xl object-contain"/>}
 <p>{item.transfer}</p>
 <p>{reviews[group]!.stage<0?"Try another example when you are ready.":"Suggested review: "+new Date(reviews[group]!.dueAt).toLocaleDateString()}</p>
 {saved===false&&<p>This device could not save your review.</p>}
 </div>}
 {picked!==null&&<button type="button" className={btn} onClick={()=>{narration.stop();setVariant(v=>(v+1)%2);setPicked(null);setHint(false);setSaved(null);}}>Try another example</button>}
 <p className="text-sm text-muted">{owner?"Review dates are saved for this account on this device.":"Sign in to save review dates on this device."} These short checks suggest practice; they do not certify mastery. Take a break whenever you need one.</p>
 </section>;
}
