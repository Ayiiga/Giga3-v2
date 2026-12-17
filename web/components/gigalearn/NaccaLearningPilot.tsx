"use client";

import { useState } from "react";
import { useFoundationNarration } from "./useFoundationNarration";
import { naccaPilotStandards, nextPilotItem, pilotResult, pilotItemsFor, type PilotAttempt, type PilotKey } from "@/lib/gigalearn/naccaPilot";

const modes = [
  { id: "diagnostic", label: "Diagnostic assessment", mapping: "number", adaptive: false },
  { id: "adaptive", label: "Adaptive exam practice", mapping: "number", adaptive: true },
  { id: "phonics", label: "Listen and match", mapping: "sound", adaptive: false },
  { id: "game", label: "Alphabet trail game", mapping: "alphabet", adaptive: false },
] as const;
type Mode = typeof modes[number];
const button = "gigalearn-control min-h-12 px-3 py-2";
const primary = button + " gigalearn-control--primary";

function Activity({ mode }: { mode: Mode }) {
  const narration = useFoundationNarration();
  const [attempts, setAttempts] = useState<PilotAttempt[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const q = nextPilotItem(mode.mapping, attempts, mode.adaptive);
  const mapping = naccaPilotStandards[mode.mapping];
  const result = pilotResult(mode.mapping, attempts);
  const target = pilotItemsFor(mode.mapping).length;
  function reset() { narration.stop(); setAttempts([]); setChoice(null); }
  return <section className="space-y-3 rounded-2xl border border-border p-4" aria-label={mode.label}>
    <p className="text-sm font-semibold">{mapping.level} · {mapping.subject}</p>
    <p className="text-xs text-muted">{mapping.strand} / {mapping.subStrand}</p>
    <p className="text-xs">Content standard: {mapping.standard} · Indicator: {mapping.indicator}</p>
    <p className="text-sm">{mapping.objective}</p>
    <a className="text-sm underline" href={mapping.source} target="_blank" rel="noreferrer">NaCCA curriculum source ({mapping.edition})</a>
    <progress className="h-2 w-full accent-violet-600" aria-label="Activity progress" value={attempts.length} max={target} />
    {q ? <>
      <p className="text-xs text-muted">Question {attempts.length + 1} of {target}{mode.adaptive ? " · Difficulty " + q.difficulty + "/3" : ""}</p>
      <fieldset className="space-y-3">
        <legend className="font-semibold">{q.stem}</legend>
        {q.audio && <><button type="button" className={primary} onClick={() => void narration.toggle(q.audio!)}>{narration.playing ? "Stop audio" : "Hear the word"}</button>
          <p className="text-xs text-muted">Say the word with a teacher or caregiver. Listening and matching do not assess spoken pronunciation.</p></>}
        <div className="grid gap-2 sm:grid-cols-2">
          {q.options.map((option,i) => <button key={option} type="button" className={button + " text-left"} aria-pressed={choice === i} disabled={choice !== null} onClick={() => setChoice(i)}>{option}</button>)}
        </div>
      </fieldset>
      {choice !== null && <>
        <p role="status" className="rounded-xl border border-border p-3 text-sm"><strong>{choice === q.answer ? "Excellent! " : "Good effort. "}</strong>{q.explanation}</p>
        <button type="button" className={primary} onClick={() => {
          narration.stop();
          setAttempts(old => old.some(a => a.id === q.id) ? old : [...old, { id: q.id, correct: choice === q.answer }]);
          setChoice(null);
        }}>{attempts.length + 1 === target ? "See results" : "Next question"}</button>
      </>}
      {narration.audioError && <p role="status" className="text-sm">Audio is unavailable. Ask an adult to read the word.</p>}
    </> : <div className="space-y-3" aria-live="polite">
      <h4 className="text-lg font-bold">{mode.id === "game" ? "Alphabet trail complete!" : "Activity complete!"}</h4>
      <p>{result.correct} of {result.total} correct · {result.percent}%</p>
      <p className="text-sm">{result.percent === 100 ? "Well done! Keep practising with different examples." : "Review the explanations and try again with your teacher."}</p>
      <p className="text-xs text-muted">This short activity provides formative feedback, not an official grade or proof of full indicator mastery.</p>
      <button type="button" className={primary} onClick={reset}>Try again</button>
    </div>}
  </section>;
}

export function NaccaLearningPilot({ initialMapping }: { initialMapping?: PilotKey }) {
  const [mode, setMode] = useState<Mode>(() => modes.find(m => m.mapping === initialMapping) ?? modes[0]);
  return <section className="space-y-3 rounded-3xl border border-accent/25 p-4" aria-labelledby="nacca-practice-heading">
    <h3 id="nacca-practice-heading" className="text-lg font-bold">Curriculum practice</h3>
    <p className="text-sm text-muted">Pilot activities mapped to selected NaCCA indicators. Original practice content; not an official examination or NaCCA approval.</p>
    <div role="group" aria-label="Choose activity" className="grid grid-cols-2 gap-2">
      {modes.map(m => <button type="button" className={button} aria-pressed={m.id === mode.id} key={m.id} onClick={() => setMode(m)}>{m.label}</button>)}
    </div>
    <Activity key={mode.id} mode={mode} />
  </section>;
}
