import type { GigaLearnQuestion } from "@/lib/gigalearn/questions";
import type { PracticeModeId } from "@/lib/gigalearn/practiceModes";

import { getSessionToken, getUserEmail } from "@/lib/auth";
import { offlineProgressOwner } from "@/lib/gigalearn/offlineProgressOwner";

const SESSION_KEY = "giga3_gigalearn_practice_session_v2";
function currentKey(): string | null {
  const token = getSessionToken();
  const email = getUserEmail();
  if (!token && !email) return SESSION_KEY + ":guest";
  const owner = offlineProgressOwner(token);
  return owner && (!email || email === owner) ? SESSION_KEY + ":account:" + encodeURIComponent(owner) : null;
}

export type PracticeSessionSnapshot = {
  toolId: string;
  mode: PracticeModeId;
  level: string;
  subject?: string;
  curriculum?: string;
  questions: GigaLearnQuestion[];
  index: number;
  answers: Record<string, string>;
  results: Record<string, boolean>;
  finished?: boolean;
  streak?: number;
  startedAt: number;
  updatedAt: number;
};

export function loadPracticeSession(): PracticeSessionSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const key = currentKey();
    if (!key) return null;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PracticeSessionSnapshot;
    if (!parsed.questions?.length) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function savePracticeSession(snapshot: PracticeSessionSnapshot): void {
  if (typeof window === "undefined") return;
  try {
    const key = currentKey();
    if (key) localStorage.setItem(key, JSON.stringify({ ...snapshot, updatedAt: Date.now() }));
  } catch {
    /* quota */
  }
}

export function clearPracticeSession(): void {
  if (typeof window === "undefined") return;
  try {
    const key = currentKey();
    if (key) localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}
