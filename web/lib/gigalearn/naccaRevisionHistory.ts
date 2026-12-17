import { getSessionToken, getUserEmail } from "@/lib/auth";
import { offlineProgressOwner } from "./offlineProgressOwner";
import { naccaPilotItems, pilotItemsFor, type PilotKey } from "./naccaPilot";

export type CurriculumAnswer = { mapping: PilotKey; itemId: string; selected: number; at: number };
const DAY = 86400000;
const byId = new Map(naccaPilotItems.map(item=>[item.id,item]));
function validAnswer(value: unknown, now = Date.now()): value is CurriculumAnswer {
  if (!value || typeof value !== "object") return false;
  const a = value as Partial<CurriculumAnswer>;
  const item = typeof a.itemId === "string" ? byId.get(a.itemId) : undefined;
  return !!item && item.mapping === a.mapping && typeof a.selected === "number" && Number.isInteger(a.selected) && a.selected >= 0 && a.selected < item.options.length && typeof a.at === "number" && Number.isFinite(a.at) && a.at > 0 && a.at <= now + 60000;
}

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
    if (!Array.isArray(rows)) return [];
    const latest = new Map<string,CurriculumAnswer>();
    for (const row of rows) if (validAnswer(row)) {
      const previous = latest.get(row.itemId);
      if (!previous || previous.at < row.at) latest.set(row.itemId,row);
    }
    return [...latest.values()].sort((a,b)=>b.at-a.at);
  } catch { return []; }
}

export function recordCurriculumAnswer(key: string | null, answer: CurriculumAnswer) {
  if (!key || key !== curriculumHistoryKey()) return;
  if (!validAnswer(answer)) return;
  try {
    const previous = readCurriculumAnswers(key);
    const existing = previous.find(row => row.mapping === answer.mapping && row.itemId === answer.itemId);
    if (existing && existing.at >= answer.at) return;
    const rest = previous.filter(row => row.mapping !== answer.mapping || row.itemId !== answer.itemId);
    localStorage.setItem(key, JSON.stringify([answer,...rest]));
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
