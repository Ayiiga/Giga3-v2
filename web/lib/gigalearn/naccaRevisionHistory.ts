import { getSessionToken, getUserEmail } from "@/lib/auth";
import { offlineProgressOwner } from "./offlineProgressOwner";
import { pilotItemsFor, type PilotKey } from "./naccaPilot";

export type CurriculumAnswer = { mapping: PilotKey; itemId: string; selected: number; at: number };
const DAY = 86400000;

export function curriculumHistoryKey(): string | null {
  try {
    const token = getSessionToken();
    const email = getUserEmail();
    if (!token && !email) return "giga3_nacca_answer_history_v1:guest";
    const owner = offlineProgressOwner(token);
    return owner && (!email || email === owner) ? "giga3_nacca_answer_history_v1:" + encodeURIComponent(owner) : null;
  } catch { return null; }
}

export function readCurriculumAnswers(key = curriculumHistoryKey()): CurriculumAnswer[] {
  if (!key || key !== curriculumHistoryKey()) return [];
  try {
    const rows = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(rows) ? rows : [];
  } catch { return []; }
}

export function recordCurriculumAnswer(key: string | null, answer: CurriculumAnswer) {
  if (!key || key !== curriculumHistoryKey()) return;
  const item = pilotItemsFor(answer.mapping).find(q => q.id === answer.itemId);
  if (!item || !Number.isInteger(answer.selected) || answer.selected < 0 || answer.selected >= item.options.length || !Number.isFinite(answer.at)) return;
  try {
    const previous = readCurriculumAnswers(key);
    const existing = previous.find(row => row.mapping === answer.mapping && row.itemId === answer.itemId);
    if (existing && existing.at >= answer.at) return;
    const rest = previous.filter(row => row.mapping !== answer.mapping || row.itemId !== answer.itemId);
    localStorage.setItem(key, JSON.stringify([answer,...rest].slice(0,1000)));
  } catch { /* storage unavailable; session practice still works */ }
}

export type SyncedCurriculumAnswer = { itemId: string; correct: boolean; at: number };

export function curriculumRevision(mapping: PilotKey, answers: readonly CurriculumAnswer[], now = Date.now(), synced: readonly SyncedCurriculumAnswer[] = []) {
  return pilotItemsFor(mapping).flatMap(item => {
    const latest = answers.filter(a => a.mapping === mapping && a.itemId === item.id &&
      Number.isInteger(a.selected) && a.selected >= 0 && a.selected < item.options.length &&
      Number.isFinite(a.at) && a.at <= now).sort((a,b)=>b.at-a.at)[0];
    const remote = synced.filter(a => a.itemId === item.id && Number.isFinite(a.at) && a.at <= now && typeof a.correct === "boolean").sort((a,b)=>b.at-a.at)[0];
    const useRemote = !!remote && (!latest || remote.at >= latest.at);
    if (!latest && !remote) return [];
    const correct = useRemote ? remote!.correct : latest!.selected === item.answer;
    const at = useRemote ? remote!.at : latest!.at;
    const dueAt = at + (correct ? 3 * DAY : 0);
    return [{ item, correct, dueAt, due: dueAt <= now }];
  }).sort((a,b)=>a.dueAt-b.dueAt);
}
