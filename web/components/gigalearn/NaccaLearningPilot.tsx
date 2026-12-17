"use client";

import { useEffect, useState, useCallback } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "convex/_generated/api";
import { getSessionToken } from "@/lib/auth";
import { logSignal } from "@/lib/gigalearn/signals";
import { curriculumHistoryKey, readCurriculumAnswers, recordCurriculumAnswer, curriculumRevision, type CurriculumAnswer } from "@/lib/gigalearn/naccaRevisionHistory";
import { guidedCurriculumTasks } from "@/lib/gigalearn/naccaGuidedTasks";
import { NaccaSubjectDiagnostic } from "./NaccaSubjectDiagnostic";
import { NaccaMatchGamePanel } from "./NaccaMatchGamePanel";
import { NaccaComputingGames } from "./NaccaComputingGames";
import { NaccaMathGames } from "./NaccaMathGames";
import { NaccaSequenceGamePanel } from "./NaccaSequenceGamePanel";
import { useFoundationNarration } from "./useFoundationNarration";
import { naccaPilotStandards, phonicsMappings, nextPilotItem, pilotResult, pilotItemsFor, type PilotAttempt, type PilotKey } from "@/lib/gigalearn/naccaPilot";

const modes = [
  { id: "diagnostic", label: "Diagnostic assessment", adaptive: false },
  { id: "subject-diagnostic", label: "Whole-subject screening", adaptive: false },
  { id: "adaptive", label: "Adaptive exam practice", adaptive: true },
  { id: "phonics", label: "Listen and match", adaptive: false },
  { id: "game", label: "Educational games", adaptive: false },
] as const;
type Mode = typeof modes[number] & { mapping: PilotKey };
const academicMappings = Object.keys(naccaPilotStandards) as PilotKey[];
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
  const [reviewIds,setReviewIds] = useState<string[] | null>(null);
  useEffect(() => {setAttempts([]);setChoice(null);setRetryMistakes(false);setReviewIds(null);},[historyKey]);
  const pool = pilotItemsFor(mode.mapping);
  const q = reviewIds ? reviewIds.flatMap(id=>pool.filter(item=>item.id===id)).find(item=>!attempts.some(a=>a.id===item.id)) : nextPilotItem(mode.mapping, attempts, mode.adaptive);
  const mapping = naccaPilotStandards[mode.mapping];
  const result = pilotResult(mode.mapping, attempts);
  const target = reviewIds ? reviewIds.length : pool.length;
  const ownsHistory = historyKey !== null && historyKey === curriculumHistoryKey();
  const revision = curriculumRevision(mode.mapping,ownsHistory ? history : [],Date.now(),ownsHistory && token === getSessionToken() ? remote ?? [] : []);
  const due = revision.filter(r => r.due);
  const guidedTask = guidedCurriculumTasks.find(task => task.mapping === mode.mapping);
  function reset() { narration.stop(); setAttempts([]); setChoice(null); setRetryMistakes(false); setReviewIds(null); }
  function startReview() {
    if (!ownsHistory || !due.length) return;
    narration.stop(); setAttempts([]); setChoice(null); setRetryMistakes(false);
    setReviewIds(due.map(r=>r.item.id));
  }
  return <section className="space-y-3 rounded-2xl border border-border p-4" aria-label={mode.label}>
    <p className="text-sm font-semibold">{mapping.level} · {mapping.subject}</p>
    <p className="text-xs text-muted">{mapping.strand} / {mapping.subStrand}</p>
    <p className="text-xs">Content standard: {mapping.standard} · Indicator: {mapping.indicator}</p>
    <p className="text-sm">{mapping.objective}</p>
    <a className="text-sm underline" href={mapping.source} target="_blank" rel="noreferrer">NaCCA curriculum source ({mapping.edition})</a>
    <p className="text-xs text-muted" role="status">{syncStatus === "synced" ? "Progress synced to your account" : syncStatus === "syncing" ? "Syncing progress…" : syncStatus === "pending" ? "Saved locally — sync pending" : "Progress saved on this device"}</p>
    {revision.length > 0 && <details className="rounded-xl border border-border p-3 text-sm"><summary className="cursor-pointer font-semibold">Your revision queue · {due.length} due</summary><p className="mt-2 text-xs text-muted">Incorrect answers are due now. Correct answers are scheduled for review after three days. Revision uses the latest recorded answer, including account-synced results. Not an official mastery score.</p>{due.length>0 && <button type="button" className={primary+" mt-2"} disabled={!ownsHistory || choice!==null || (attempts.length>0 && attempts.length<target)} onClick={startReview}>Practise due questions ({due.length})</button>}<ul className="mt-2 space-y-2">{revision.map(r => <li key={r.item.id}><p>{r.item.stem}</p><p className="text-xs">{r.due ? "Review now" : "Next review: " + new Date(r.dueAt).toLocaleDateString("en-GB",{timeZone:"Africa/Accra"})}</p></li>)}</ul></details>}
    {guidedTask && <details className="rounded-xl border border-border p-3 text-sm">
      <summary className="cursor-pointer font-semibold">Practical or oral activity: {guidedTask.title}</summary>
      <ol className="mt-2 list-decimal space-y-1 pl-5">{guidedTask.instructions.map(step=><li key={step}>{step}</li>)}</ol>
      <p className="mt-3 font-semibold">Teacher or caregiver observation</p>
      <ul className="mt-1 list-disc space-y-1 pl-5">{guidedTask.observation.map(step=><li key={step}>{step}</li>)}</ul>
      <p className="mt-2 text-xs text-muted">Discuss the learner's performance. This activity does not automatically award mastery or an official grade.</p>
    </details>}
    {reviewIds && <p className="text-sm font-semibold">Focused revision · {reviewIds.length} scheduled questions</p>}
    <progress className="h-2 w-full accent-violet-600" aria-label="Activity progress" value={attempts.length} max={target} />
    {q ? <>
      <p className="text-xs text-muted">Question {attempts.length + 1} of {target}{mode.adaptive && !reviewIds ? " · Difficulty " + q.difficulty + "/3" : ""}</p>
      <fieldset className="space-y-3">
        <legend className="font-semibold">{q.stem}</legend>
        {q.audio && <><button type="button" className={primary} onClick={() => void narration.toggle(q.audio!)}>{narration.playing ? "Stop audio" : "Hear the word"}</button>
          <p className="text-xs text-muted">Say the word with a teacher or caregiver. Ask a teacher or caregiver to observe spoken sounds. This screen checks selected answers, not pronunciation.</p></>}
        <div className="grid gap-2 sm:grid-cols-2">
          {q.options.map((option,i) => <button key={option} type="button" className={button + " text-left"} aria-pressed={choice === i} disabled={choice !== null || !ownsHistory} onClick={() => setChoice(i)}>{option}</button>)}
        </div>
      </fieldset>
      {choice !== null && <>
        <p role="status" className="rounded-xl border border-border p-3 text-sm"><strong>{choice === q.answer ? "Excellent! " : "Good effort. "}</strong>{q.explanation}</p>
        <button type="button" className={primary} disabled={!ownsHistory} onClick={() => {
          if (historyKey !== curriculumHistoryKey()) return;
          narration.stop();
          recordCurriculumAnswer(historyKey,{mapping:mode.mapping,itemId:q.id,selected:choice,at:Date.now()});
          setHistory(readCurriculumAnswers(historyKey));
          void flush();
          const nextAttempts = attempts.some(a => a.id === q.id) ? attempts : [...attempts, {id:q.id,correct:choice===q.answer}];
          if (nextAttempts.length === target && attempts.length < target && historyKey && historyKey === curriculumHistoryKey()) {
            const completed = pilotResult(mode.mapping,nextAttempts);
            // Record formative engagement only; do not infer full indicator mastery.
            if (completed.percent !== null) logSignal({type:"practice",subjectId:"",levelId:"",gradeId:"",strand:"",subStrand:"",topic:"",indicator:"",score:completed.percent,correct:null,detail:reviewIds ? "curriculum-revision-completed" : "curriculum-practice-completed"});
          }
          setAttempts(nextAttempts);
          setChoice(null);
        }}>{attempts.length + 1 === target ? "See results" : "Next question"}</button>
      </>}
      {narration.audioError && <p role="status" className="text-sm">Audio is unavailable. Ask an adult to read the word.</p>}
    </> : <div className="space-y-3" aria-live="polite">
      <h4 className="text-lg font-bold">{reviewIds ? "Focused revision complete!" : "Activity complete!"}</h4>
      <p>{result.correct} of {result.total} correct · {result.percent}%</p>
      <p className="text-sm">{result.percent === 100 ? "Well done! Keep practising with different examples." : "Review the explanations and try again with your teacher."}</p>
      <p className="text-xs text-muted">This short activity provides formative feedback, not an official grade or proof of full indicator mastery.</p>
      {attempts.some(a => !a.correct) && <>
        <button type="button" className={button} aria-expanded={retryMistakes} onClick={() => setRetryMistakes(v => !v)}>{retryMistakes ? "Hide mistake review" : "Review mistakes"}</button>
        {retryMistakes && <ul className="space-y-2">{pilotItemsFor(mode.mapping).filter(item => attempts.some(a => a.id === item.id && !a.correct)).map(item => <li key={item.id} className="rounded-xl border border-border p-3 text-sm"><p className="font-semibold">{item.stem}</p><p>Correct answer: {item.options[item.answer]}</p><p>{item.explanation}</p></li>)}</ul>}
      </>}
      <button type="button" className={primary} onClick={reset}>{reviewIds?"Return to full practice":"Try again"}</button>
    </div>}
  </section>;
}

export function NaccaLearningPilot({ initialMapping }: { initialMapping?: PilotKey }) {
  const [modeId, setModeId] = useState<Mode["id"]>(() => initialMapping && phonicsMappings.includes(initialMapping) ? "phonics" : initialMapping === "alphabet" ? "game" : "diagnostic");
  const [academic, setAcademic] = useState<PilotKey>(() => initialMapping && academicMappings.includes(initialMapping) ? initialMapping : "number");
  const [phonics,setPhonics] = useState<PilotKey>(() => initialMapping && phonicsMappings.includes(initialMapping) ? initialMapping : "sound");
  const selected = modes.find(m => m.id === modeId) ?? modes[0];
  const academicSource = naccaPilotStandards[academic];
  const levels = [...new Set(academicMappings.map(k=>naccaPilotStandards[k].level))];
  const atLevel = academicMappings.filter(k=>naccaPilotStandards[k].level===academicSource.level);
  const subjects = [...new Set(atLevel.map(k=>naccaPilotStandards[k].subject))];
  const atSubject = atLevel.filter(k=>naccaPilotStandards[k].subject===academicSource.subject);
  const strands = [...new Set(atSubject.map(k=>naccaPilotStandards[k].strand))];
  const atStrand = atSubject.filter(k=>naccaPilotStandards[k].strand===academicSource.strand);
  const subStrands = [...new Set(atStrand.map(k=>naccaPilotStandards[k].subStrand))];
  const atSubStrand = atStrand.filter(k=>naccaPilotStandards[k].subStrand===academicSource.subStrand);
  const standards = [...new Set(atSubStrand.map(k=>naccaPilotStandards[k].standard))];
  const atStandard = atSubStrand.filter(k=>naccaPilotStandards[k].standard===academicSource.standard);
  const choose = (keys: PilotKey[], predicate: (key: PilotKey)=>boolean) => {
    const key=keys.find(predicate);
    if(key) setAcademic(key);
  };
  const selectorClass = "block min-h-12 w-full rounded-xl border border-border bg-card px-3 py-2";
  const mapping = modeId === "phonics" ? phonics : modeId === "game" ? "alphabet" : academic;
  const mode: Mode = { ...selected, mapping };
  return <section className="space-y-3 rounded-3xl border border-accent/25 p-4" aria-labelledby="nacca-practice-heading">
    <h3 id="nacca-practice-heading" className="text-lg font-bold">Curriculum practice</h3>
    <p className="text-sm text-muted">Selected NaCCA indicators with original practice content. Coverage is partial, not an official examination or NaCCA approval.</p>
    <div role="group" aria-label="Choose activity" className="grid grid-cols-2 gap-2">
      {modes.map(m => <button type="button" className={button} aria-pressed={m.id === modeId} key={m.id} onClick={() => setModeId(m.id)}>{m.label}</button>)}
    </div>
    {(modeId === "diagnostic" || modeId === "adaptive" || modeId === "subject-diagnostic") && <div className="grid gap-2 sm:grid-cols-2" aria-label="Curriculum hierarchy">
      <label className="text-sm">Class<select className={selectorClass} value={academicSource.level} onChange={e=>choose(academicMappings,k=>naccaPilotStandards[k].level===e.target.value)}>{levels.map(v=><option key={v}>{v}</option>)}</select></label>
      <label className="text-sm">Subject<select className={selectorClass} value={academicSource.subject} onChange={e=>choose(atLevel,k=>naccaPilotStandards[k].subject===e.target.value)}>{subjects.map(v=><option key={v}>{v}</option>)}</select></label>
      <label className="text-sm">Strand<select className={selectorClass} value={academicSource.strand} onChange={e=>choose(atSubject,k=>naccaPilotStandards[k].strand===e.target.value)}>{strands.map(v=><option key={v}>{v}</option>)}</select></label>
      <label className="text-sm">Sub-strand<select className={selectorClass} value={academicSource.subStrand} onChange={e=>choose(atStrand,k=>naccaPilotStandards[k].subStrand===e.target.value)}>{subStrands.map(v=><option key={v}>{v}</option>)}</select></label>
      <label className="text-sm">Content standard<select className={selectorClass} value={academicSource.standard} onChange={e=>choose(atSubStrand,k=>naccaPilotStandards[k].standard===e.target.value)}>{standards.map(v=><option key={v}>{v}</option>)}</select></label>
      <label className="text-sm">Learning indicator<select className={selectorClass} value={academic} onChange={e=>setAcademic(e.target.value as PilotKey)}>{atStandard.map(k=><option key={k} value={k}>{naccaPilotStandards[k].indicator} · {naccaPilotStandards[k].objective}</option>)}</select></label>
      <p className="text-xs text-muted sm:col-span-2">Only available mapped activities appear here; other grades and indicators are not yet fully implemented.</p>
    </div>}
    {modeId === "phonics" && <label className="block space-y-1 text-sm font-medium">Choose reading skill
      <select className="block min-h-12 w-full rounded-xl border border-border bg-card px-3 py-2" value={phonics} onChange={e=>setPhonics(e.target.value as PilotKey)}>
        {phonicsMappings.map(key => <option key={key} value={key}>{naccaPilotStandards[key].level} · {naccaPilotStandards[key].objective}</option>)}
      </select>
    </label>}
    {modeId === "game" ? <><NaccaSequenceGamePanel /><NaccaMathGames /><NaccaComputingGames /><NaccaMatchGamePanel /></> : modeId === "subject-diagnostic" ? <NaccaSubjectDiagnostic key={academicSource.level+":"+academicSource.subject} level={academicSource.level} subject={academicSource.subject} onReview={key=>{setAcademic(key);setModeId("adaptive");}} /> : <Activity key={mode.id + ":" + mapping} mode={mode} />}
  </section>;
}
