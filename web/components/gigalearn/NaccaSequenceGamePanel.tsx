"use client";

import { useState } from "react";
import { naccaPilotStandards } from "@/lib/gigalearn/naccaPilot";
import { checkSequence, sequenceGames, type SequenceGame } from "@/lib/gigalearn/naccaSequenceGames";

const control = "gigalearn-control min-h-12 px-3 py-2";
function Round({ game }: { game: SequenceGame }) {
  const [selected,setSelected] = useState<string[]>([]);
  const [checked,setChecked] = useState(false);
  const correct = checked && checkSequence(game,selected);
  const source = naccaPilotStandards[game.mapping];
  const reset = () => {setSelected([]);setChecked(false);};
  return <div className="space-y-3 rounded-2xl border border-border p-4">
    <h4 className="text-lg font-bold">{game.title}</h4>
    <p className="text-xs text-muted">{source.level} · {source.subject} · {source.strand} / {source.subStrand}</p>
    <p className="text-xs">Standard {source.standard} · Indicator {source.indicator}</p>
    <a className="text-sm underline" href={source.source} target="_blank" rel="noreferrer">Curriculum source</a>
    <p>{game.prompt}</p>
    <ol aria-label="Your sequence" className="grid gap-2">
      {game.steps.map((_,i) => <li key={i} className="rounded-xl border border-border p-3 text-sm">{i+1}. {selected[i] ?? "Choose a tile"}</li>)}
    </ol>
    <div className="grid grid-cols-2 gap-2" role="group" aria-label="Sequence tiles">
      {game.shuffled.map(tile => <button type="button" key={tile} className={control} disabled={checked || selected.includes(tile)} onClick={() => setSelected(old => old.includes(tile) ? old : [...old,tile])}>{tile}</button>)}
    </div>
    <div className="flex flex-wrap gap-2">
      <button type="button" className={control} disabled={!selected.length || correct} onClick={() => {setSelected(old=>old.slice(0,-1));setChecked(false);}}>Undo</button>
      <button type="button" className={control+" gigalearn-control--primary"} disabled={selected.length!==game.steps.length || checked} onClick={()=>setChecked(true)}>Check sequence</button>
      <button type="button" className={control} onClick={reset}>Play again</button>
    </div>
    {checked && <p role="status" className="rounded-xl border border-border p-3"><strong>{correct ? "Excellent! Sequence complete. " : "Try again. "}</strong>{game.explanation}</p>}
    {correct && <p className="text-sm font-semibold">Achievement: Sequence explorer</p>}
    <p className="text-xs text-muted">Explain your sequence to a teacher or partner to demonstrate understanding. This game alone is not proof of full mastery.</p>
  </div>;
}
export function NaccaSequenceGamePanel() {
  const [gameId,setGameId]=useState(sequenceGames[0]!.id);
  const game=sequenceGames.find(g=>g.id===gameId) ?? sequenceGames[0]!;
  return <section className="space-y-3" aria-label="Curriculum sequencing games">
    <label className="block text-sm font-semibold">Choose game
      <select value={gameId} onChange={e=>setGameId(e.target.value)} className="mt-1 block w-full min-h-12 rounded-xl border border-border bg-card px-3 py-2">
        {sequenceGames.map(g=><option key={g.id} value={g.id}>{g.title}</option>)}
      </select>
    </label>
    <Round key={game.id} game={game}/>
  </section>;
}
