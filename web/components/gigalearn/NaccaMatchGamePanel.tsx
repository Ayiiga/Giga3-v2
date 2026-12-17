"use client";
import {useState} from "react";
import {matchGames,isCorrectPair,rightCardOrder,type MatchGame} from "@/lib/gigalearn/naccaMatchGames";
import {naccaPilotStandards} from "@/lib/gigalearn/naccaPilot";

const control="gigalearn-control min-h-12 px-3 py-2";
function MatchRound({game}:{game:MatchGame}){
 const [round,setRound]=useState(0);
 const [left,setLeft]=useState<number|null>(null);
 const [matched,setMatched]=useState<number[]>([]);
 const [feedback,setFeedback]=useState("");
 const complete=matched.length===game.pairs.length;
 const source=naccaPilotStandards[game.mapping];
 function chooseRight(right:number){
  if(left===null||matched.includes(left)||matched.includes(right)||complete)return;
  if(isCorrectPair(game,left,right)){
   setMatched(old=>old.includes(left)?old:[...old,left]);
   setFeedback("Correct match! "+game.pairs[left]![0]+" matches "+game.pairs[right]![1]+".");
   setLeft(null);
  }else setFeedback("Not quite. Try another match.");
 }
 return <div className="space-y-3">
  <p className="text-xs">{source.level} · {source.subject} · {source.standard} / {source.indicator}</p>
  <a href={source.source} target="_blank" rel="noreferrer" className="text-sm underline">Curriculum source</a>
  <p>{game.prompt}</p>
  <p className="text-sm">Select a card on the left, then its matching card on the right.</p>
  <progress className="h-2 w-full" value={matched.length} max={game.pairs.length} aria-label="Matched pairs"/>
  <div className="grid grid-cols-2 gap-2">
   <div className="space-y-2" aria-label="Prompt cards">
    {game.pairs.map(([label],i)=><button key={i} type="button" className={control+" w-full break-words text-left"} disabled={matched.includes(i)} aria-pressed={left===i} onClick={()=>{setLeft(i);setFeedback("");}}>{label}{matched.includes(i)?" ✓":""}</button>)}
   </div>
   <div className="space-y-2" aria-label="Answer cards">
    {rightCardOrder(game.pairs.length,round).map(i=><button key={i} type="button" className={control+" w-full break-words text-left"} disabled={left===null||matched.includes(i)||complete} onClick={()=>chooseRight(i)}>{game.pairs[i]![1]}{matched.includes(i)?" ✓":""}</button>)}
   </div>
  </div>
  <p role="status" aria-live="polite">{complete?"Excellent! All "+matched.length+" pairs matched.":feedback||matched.length+" of "+game.pairs.length+" pairs matched."}</p>
  <button type="button" className={control} onClick={()=>{setRound(r=>r+1);setLeft(null);setMatched([]);setFeedback("");}}>Replay with rearranged cards</button>
 </div>;
}
export function NaccaMatchGamePanel(){
 const [selected,setSelected]=useState(matchGames[0]!.id);
 const game=matchGames.find(g=>g.id===selected)??matchGames[0]!;
 return <section className="space-y-3 rounded-2xl border border-border p-4" aria-label="Curriculum matching games">
  <h4 className="font-bold">Matching game collection</h4>
  <label className="block text-sm">Choose a challenge
   <select className="mt-1 block w-full rounded-xl border border-border bg-card px-3 py-2 min-h-12" value={game.id} onChange={e=>setSelected(e.target.value)}>
    {matchGames.map(g=><option value={g.id} key={g.id}>{naccaPilotStandards[g.mapping].level} · {g.title}</option>)}
   </select>
  </label>
  <MatchRound key={game.id} game={game}/>
 </section>;
}
