"use client";

import { useEffect, useState, useCallback } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "convex/_generated/api";
import { getSessionToken } from "@/lib/auth";
import { logSignal } from "@/lib/gigalearn/signals";
import { curriculumHistoryKey, readCurriculumAnswers, recordCurriculumAnswer, curriculumRevision, type CurriculumAnswer } from "@/lib/gigalearn/naccaRevisionHistory";
import { NaccaSequenceGamePanel } from "./NaccaSequenceGamePanel";
import { useFoundationNarration } from "./useFoundationNarration";
import { naccaPilotStandards, phonicsMappings, nextPilotItem, pilotResult, pilotItemsFor, type PilotAttempt, type PilotKey } from "@/lib/gigalearn/naccaPilot";

const modes = [
  { id: "diagnostic", label: "Diagnostic assessment", adaptive: false },
  { id: "adaptive", label: "Adaptive exam practice", adaptive: true },
  { id: "phonics", label: "Listen and match", adaptive: false },
  { id: "game", label: "Educational games", adaptive: false },
] as const;
type Mode = typeof modes[number] & { mapping: PilotKey };
const academicMappings = (Object.keys(naccaPilotStandards) as PilotKey[]).filter(k => !phonicsMappings.includes(k) && k !== "alphabet");
const button = "gigalearn-control min-h-12 px-3 py-2";
const primary = button + " gigalearn-control--primary";

function Activity({ mode }: { mode: Mode }) {
  const narration = useFoundationNarration();
  const [historyKey,setHistoryKey] = useState<string | null>(null);
  const [token,setToken] = useState<string | null>(null);
  const [syncStatus,setSyncStatus] = useState<"local" | "syncing" | "synced" | "pending">("local");
  const syncAnswers = useMutation(api.gigaLearnProgress.syncCurriculumAnswers);
  const remote = useQuery(api.gigaLearnProgress.listCurriculumAnswers, token ? {sessionToken:token,mapping:mode.mapping} : "skip");
  const [history,setHistory] = useState<CurriculumAnswer[]>([]);
  useEffect(() => {
    const refresh = () => { const key = curriculumHistoryKey(); setHistoryKey(key); setHistory(readCurriculumAnswers(key)); setToken(key ? getSessionToken() : null); };
    refresh(); const timer = window.setInterval(refresh,30000); window.addEventListener("focus",refresh); window.addEventListener("storage",refresh);
    return () => { window.clearInterval(timer); window.removeEventListener("focus",refresh); window.removeEventListener("storage",refresh); };
  }, []);
  const flush = useCallback(async () => {
    if (!token || !historyKey || historyKey !== curriculumHistoryKey() || token !== getSessionToken()) { setSyncStatus("local"); return; }
    const entries = readCurriculumAnswers(historyKey);
    if (!navigator.onLine) { setSyncStatus("pending"); return; }
    setSyncStatus("syncing");
    try {
      for (let offset = 0; offset < entries.length; offset += 50) {
        if (historyKey !== curriculumHistoryKey() || token !== getSessionToken()) return;
        await syncAnswers({sessionToken:token,answers:entries.slice(offset,offset+50).map(a=>({itemId:a.itemId,selected:a.selected,at:a.at}))});
      }
      if (historyKey === curriculumHistoryKey() && token === getSessionToken()) setSyncStatus("synced");
    } catch { if (historyKey === curriculumHistoryKey()) setSyncStatus("pending"); }
  }, [token,historyKey,syncAnswers]);
  useEffect(() => {
    void flush();
    const retry = () => void flush();
    window.addEventListener("online",retry); window.addEventListener("focus",retry);
    return () => {window.removeEventListener("online",retry);window.removeEventListener("focus",retry);};
  }, [flush]);
  const [attempts, setAttempts] = useState<PilotAttempt[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [retryMistakes, setRetryMistakes] = useState(false);
  useEffect(() => {setAttempts([]);setChoice(null);setRetryMistakes(false);},[historyKey]);
  const q = nextPilotItem(mode.mapping, attempts, mode.adaptive);
  const mapping = naccaPilotStandards[mode.mapping];
  const result = pilotResult(mode.mapping, attempts);
  const target = pilotItemsFor(mode.mapping).length;
  const ownsHistory = historyKey !== null && historyKey === curriculumHistoryKey();
  const revision = curriculumRevision(mode.mapping,ownsHistory ? history : [],Date.now(),ownsHistory && token === getSessionToken() ? remote ?? [] : []);
  const due = revision.filter(r => r.due);
  function reset() { narration.stop(); setAttempts([]); setChoice(null); setRetryMistakes(false); }
  return <section className="space-y-3 rounded-2xl border border-border p-4" aria-label={mode.label}>
    <p className="text-sm font-semibold">{mapping.level} · {mapping.subject}</p>
    <p className="text-xs text-muted">{mapping.strand} / {mapping.subStrand}</p>
    <p className="text-xs">Content standard: {mapping.standard} · Indicator: {mapping.indicator}</p>
    <p className="text-sm">{mapping.objective}</p>
    <a className="text-sm underline" href={mapping.source} target="_blank" rel="noreferrer">NaCCA curriculum source ({mapping.edition})</a>
    <p className="text-xs text-muted" role="status">{syncStatus === "synced" ? "Progress synced to your account" : syncStatus === "syncing" ? "Syncing progress…" : syncStatus === "pending" ? "Saved locally — sync pending" : "Progress saved on this device"}</p>
    {revision.length > 0 && <details className="rounded-xl border border-border p-3 text-sm"><summary className="cursor-pointer font-semibold">Your revision queue · {due.length} due</summary><p className="mt-2 text-xs text-muted">Incorrect answers are due now. Correct answers are scheduled for review after three days. Revision uses the latest recorded answer, including account-synced results. Not an official mastery score.</p><ul className="mt-2 space-y-2">{revision.map(r => <li key={r.item.id}><p>{r.item.stem}</p><p className="text-xs">{r.due ? "Review now" : "Next review: " + new Date(r.dueAt).toLocaleDateString("en-GB",{timeZone:"Africa/Accra"})}</p></li>)}</ul></details>}
    <progress className="h-2 w-full accent-violet-600" aria-label="Activity progress" value={attempts.length} max={target} />
    {q ? <>
      <p className="text-xs text-muted">Question {attempts.length + 1} of {target}{mode.adaptive ? " · Difficulty " + q.difficulty + "/3" : ""}</p>
      <fieldset className="space-y-3">
        <legend className="font-semibold">{q.stem}</legend>
        {q.audio && <><button type="button" className={primary} onClick={() => void narration.toggle(q.audio!)}>{narration.playing ? "Stop audio" : "Hear the word"}</button>
          <p className="text-xs text-muted">Say the word with a teacher or caregiver. Ask a teacher or caregiver to observe spoken sounds. This screen checks selected answers, not pronunciation.</p></>}
        <div className="grid gap-2 sm:grid-cols-2">
          {q.options.map((option,i) => <button key={option} type="button" className={button + " text-left"} aria-pressed={choice === i} disabled={choice !== null} onClick={() => setChoice(i)}>{option}</button>)}
        </div>
      </fieldset>
      {choice !== null && <>
        <p role="status" className="rounded-xl border border-border p-3 text-sm"><strong>{choice === q.answer ? "Excellent! " : "Good effort. "}</strong>{q.explanation}</p>
        <button type="button" className={primary} onClick={() => {
          narration.stop();
          recordCurriculumAnswer(historyKey,{mapping:mode.mapping,itemId:q.id,selected:choice,at:Date.now()});
          setHistory(readCurriculumAnswers(historyKey));
          void flush();
          const nextAttempts = attempts.some(a => a.id === q.id) ? attempts : [...attempts, {id:q.id,correct:choice===q.answer}];
          if (nextAttempts.length === target && attempts.length < target && historyKey && historyKey === curriculumHistoryKey()) {
            const completed = pilotResult(mode.mapping,nextAttempts);
            // Record formative engagement only; do not infer full indicator mastery.
            if (completed.percent !== null) logSignal({type:"practice",subjectId:"",levelId:"",gradeId:"",strand:"",subStrand:"",topic:"",indicator:"",score:completed.percent,correct:null,detail:"curriculum-practice-completed"});
          }
          setAttempts(nextAttempts);
          setChoice(null);
        }}>{attempts.length + 1 === target ? "See results" : "Next question"}</button>
      </>}
      {narration.audioError && <p role="status" className="text-sm">Audio is unavailable. Ask an adult to read the word.</p>}
    </> : <div className="space-y-3" aria-live="polite">
      <h4 className="text-lg font-bold">{mode.id === "game" ? "Alphabet trail complete!" : "Activity complete!"}</h4>
      <p>{result.correct} of {result.total} correct · {result.percent}%</p>
      <p className="text-sm">{result.percent === 100 ? "Well done! Keep practising with different examples." : "Review the explanations and try again with your teacher."}</p>
      <p className="text-xs text-muted">This short activity provides formative feedback, not an official grade or proof of full indicator mastery.</p>
      {attempts.some(a => !a.correct) && <>
        <button type="button" className={button} aria-expanded={retryMistakes} onClick={() => setRetryMistakes(v => !v)}>{retryMistakes ? "Hide mistake review" : "Review mistakes"}</button>
        {retryMistakes && <ul className="space-y-2">{pilotItemsFor(mode.mapping).filter(item => attempts.some(a => a.id === item.id && !a.correct)).map(item => <li key={item.id} className="rounded-xl border border-border p-3 text-sm"><p className="font-semibold">{item.stem}</p><p>Correct answer: {item.options[item.answer]}</p><p>{item.explanation}</p></li>)}</ul>}
      </>}
      <button type="button" className={primary} onClick={reset}>Try again</button>
    </div>}
  </section>;
}

export function NaccaLearningPilot({ initialMapping }: { initialMapping?: PilotKey }) {
  const [modeId, setModeId] = useState<Mode["id"]>(() => initialMapping && phonicsMappings.includes(initialMapping) ? "phonics" : initialMapping === "alphabet" ? "game" : "diagnostic");
  const [academic, setAcademic] = useState<PilotKey>(() => initialMapping && academicMappings.includes(initialMapping) ? initialMapping : "number");
  const [phonics,setPhonics] = useState<PilotKey>(() => initialMapping && phonicsMappings.includes(initialMapping) ? initialMapping : "sound");
  const selected = modes.find(m => m.id === modeId) ?? modes[0];
  const mapping = modeId === "phonics" ? phonics : modeId === "game" ? "alphabet" : academic;
  const mode: Mode = { ...selected, mapping };
  return <section className="space-y-3 rounded-3xl border border-accent/25 p-4" aria-labelledby="nacca-practice-heading">
    <h3 id="nacca-practice-heading" className="text-lg font-bold">Curriculum practice</h3>
    <p className="text-sm text-muted">Selected NaCCA indicators with original practice content. Coverage is partial, not an official examination or NaCCA approval.</p>
    <div role="group" aria-label="Choose activity" className="grid grid-cols-2 gap-2">
      {modes.map(m => <button type="button" className={button} aria-pressed={m.id === modeId} key={m.id} onClick={() => setModeId(m.id)}>{m.label}</button>)}
    </div>
    {(modeId === "diagnostic" || modeId === "adaptive") && <label className="block space-y-1 text-sm font-medium">Choose class and topic
      <select className="block min-h-12 w-full rounded-xl border border-border bg-card px-3 py-2" value={academic} onChange={e => setAcademic(e.target.value as PilotKey)}>
        {academicMappings.map(key => { const m = naccaPilotStandards[key]; return <option key={key} value={key}>{m.level} · {m.subject} · {m.objective}</option>; })}
      </select>
    </label>}
    {modeId === "phonics" && <label className="block space-y-1 text-sm font-medium">Choose reading skill
      <select className="block min-h-12 w-full rounded-xl border border-border bg-card px-3 py-2" value={phonics} onChange={e=>setPhonics(e.target.value as PilotKey)}>
        {phonicsMappings.map(key => <option key={key} value={key}>{naccaPilotStandards[key].objective}</option>)}
      </select>
    </label>}
    {modeId === "game" ? <NaccaSequenceGamePanel /> : <Activity key={mode.id + ":" + mapping} mode={mode} />}
  </section>;
}
