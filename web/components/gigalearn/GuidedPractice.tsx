"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useMutation } from "convex/react";
import { api } from "convex/_generated/api";
import { getSessionToken } from "@/lib/auth";
import { offlineProgressOwner } from "@/lib/gigalearn/offlineProgressOwner";
import { newOfflineProgressEventId, queueOfflineAssessmentEvent } from "@/lib/gigalearn/offlineProgressQueue";
import { useGigaLearnOfflineProgressSync } from "@/hooks/useGigaLearnOfflineProgressSync";
import { LearningAward } from "./LearningAward";

export type PracticeStep = { id: string; title: string; render: () => ReactNode };
type Result = { attempts: number; mistakes: number; passed: boolean };
type Progress = Record<string, Result>;
const feedbackTime = 3500;

const Grading = createContext<((correct: boolean, final?: boolean) => void) | null>(null);

export function useGuidedGrading() {
  return useContext(Grading);
}

export function usePracticeAdvance(active: boolean, next: () => void) {
  const latest = useRef(next);
  latest.current = next;
  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => latest.current(), feedbackTime);
    return () => window.clearTimeout(timer);
  }, [active]);
}

function load(key: string, steps: readonly PracticeStep[]): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "{}");
    const progress: Progress = {};
    for (const { id } of steps) {
      const result: Partial<Result> | undefined = saved?.[id];
      if (result && Number.isSafeInteger(result.attempts) && result.attempts! > 0 && typeof result.passed === "boolean") {
        progress[id] = { attempts: result.attempts!, mistakes: Math.max(0, Math.min(result.attempts!, Number(result.mistakes) || 0)), passed: result.passed };
      }
    }
    return progress;
  } catch {
    return {};
  }
}

export function GuidedPractice({ path, owner, subject, steps }: {
  path: string; owner: string | null; subject: string; steps: readonly PracticeStep[];
}) {
  const key = `gigalearn:guided:v1:${owner ? `account:${owner}` : "guest"}:${path}`;
  const [progress, setProgress] = useState(() => load(key, steps));
  const currentProgress = useRef(progress);
  const [index, setIndex] = useState(() => {
    const next = steps.findIndex(({ id }) => !currentProgress.current[id]?.passed);
    return next < 0 ? steps.length : next;
  });
  const [advance, setAdvance] = useState(false);
  const [replay, setReplay] = useState(false);
  const [deviceSaved, setDeviceSaved] = useState(true);
  const [copyStatus, setCopyStatus] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const moving = useRef(false);
  const step = steps[index];
  const completed = steps.filter(({ id }) => progress[id]?.passed).length;
  const recordAssessment = useMutation(api.gigaLearnProgress.recordAssessment);
  const sessionToken = getSessionToken();
  const sync = useGigaLearnOfflineProgressSync(sessionToken);

  useEffect(() => {
    if (!moving.current) return;
    heading.current?.focus();
    moving.current = false;
  }, [index]);

  usePracticeAdvance(advance, () => {
    moving.current = true;
    setIndex((previous) => previous + 1);
    setAdvance(false);
  });

  function report(correct: boolean, final = true) {
    if (!step || advance) return;
    const previous = currentProgress.current[step.id];
    if (!previous?.passed) {
      const result = { attempts: (previous?.attempts ?? 0) + 1, mistakes: (previous?.mistakes ?? 0) + (correct ? 0 : 1), passed: correct && final };
      const updated = { ...currentProgress.current, [step.id]: result };
      currentProgress.current = updated;
      setProgress(updated);
      try {
        localStorage.setItem(key, JSON.stringify(updated));
      } catch {
        setDeviceSaved(false);
      }
      const token = getSessionToken();
      if (token && owner && offlineProgressOwner(token) === owner && result.passed) {
        const event = {
          owner, clientEventId: newOfflineProgressEventId(), createdAt: Date.now(),
          subject, topicKey: `guided/${path}/${step.id}`, score: 100,
          toolId: "guided-practicals",
        };
        const queue = () => queueOfflineAssessmentEvent(event).then(sync.refreshPending).catch(() => setDeviceSaved(false));
        if (navigator.onLine === false) void queue();
        else {
          void recordAssessment({
            sessionToken: token, subject: event.subject, topicKey: event.topicKey,
            score: event.score, toolId: event.toolId, clientCreatedAt: event.createdAt,
          }).catch(queue);
        }
      }
    }
    if (correct && final) setAdvance(true);
  }

  async function copyProgress() {
    const lines = steps.map(({ id, title }) => {
      const result = progress[id];
      return `${title}: ${result?.passed ? "completed" : result ? "in progress" : "not started"}${result ? ` (${result.attempts} checks, ${result.mistakes} ${result.mistakes === 1 ? "retry" : "retries"})` : ""}`;
    });
    try {
      await navigator.clipboard.writeText([`${subject} · ${completed}/${steps.length} completed`, ...lines].join("\n"));
      setCopyStatus("Progress copied. Share it with your teacher or caregiver when you’re ready.");
    } catch {
      setCopyStatus("Could not copy. You can show this progress summary on your device.");
    }
  }

  return (
    <div className="space-y-3">
      <header className="rounded-2xl border border-border bg-card p-4">
        <p className="text-sm font-semibold">{completed} of {steps.length} completed</p>
        <progress className="mt-1 h-2 w-full accent-violet-600" aria-label="Activities completed" value={completed} max={steps.length} />
        <h3 ref={heading} tabIndex={-1} className="mt-2 scroll-mt-24 text-lg font-bold">
          {step ? `${index + 1}. ${step.title}` : "Path complete"}
        </h3>
      </header>
      <div role="status" className="text-sm font-semibold text-muted">
        {advance && (index + 1 === steps.length ? "Correct! Your path is complete." : "Correct! Next activity opens automatically.")}
      </div>
      {step ? (
        <Grading.Provider key={step.id} value={report}>
          {step.render()}
        </Grading.Provider>
      ) : (
        <section className="space-y-3 rounded-2xl border border-border bg-card p-4">
          <LearningAward title="Practical Path Champion" detail={`You completed all ${steps.length} activities.`} tone="violet" />
          <button className="gigalearn-control px-3" type="button" onClick={() => { setReplay(true); setIndex(0); }}>Practise again</button>
        </section>
      )}
      <details className="gigalearn-play-details">
        <summary className="font-semibold">My progress · {completed}/{steps.length}</summary>
        <ul className="mt-2 space-y-1 text-sm">
          {steps.map(({ id, title }) => {
            const result = progress[id];
            return <li key={id}><strong>{title}</strong> · {result?.passed ? "Completed" : result ? "In progress" : "Not started"}{result ? ` · ${result.attempts} checks · ${result.mistakes} ${result.mistakes === 1 ? "retry" : "retries"}` : ""}</li>;
          })}
        </ul>
        <p className="mt-2 text-sm text-muted">{deviceSaved ? (replay ? "Replay keeps your earlier completions." : "Your place is saved on this device.") : "Progress could not be saved on this device."}</p>
        {completed > 0 && <button type="button" className="gigalearn-control mt-3 px-3" onClick={() => void copyProgress()}>Copy progress summary</button>}
        <p role="status" className="text-sm text-muted">{copyStatus}</p>
        {sync.pendingCount > 0 && <div className="space-y-2">
          <p className="text-sm text-muted">{sync.pendingCount} progress updates awaiting sync.</p>
          <button type="button" className="gigalearn-control px-3" disabled={sync.syncState === "syncing"} onClick={() => void sync.retrySync()}>Sync progress</button>
        </div>}
      </details>
    </div>
  );
}
