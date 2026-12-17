import type { LearningSignal } from "@/lib/gigalearn/signals";

const DAY_MS = 86_400_000;
// Ghana observes UTC throughout the year. Use UTC calendar boundaries,
// independent of the device's configured timezone.
function ghanaDay(at: number): string {
  return new Date(at).toISOString().slice(0, 10);
}

export function dailyLearningSummary(signals: readonly LearningSignal[], now = Date.now()) {
  const seen = new Set<string>();
  const activities = signals.filter(s => {
    if (!s.id || seen.has(s.id) || !Number.isFinite(s.at) || s.at < 0 || s.at > now) return false;
    const scored = (s.type === "quiz" || s.type === "practice" || s.type === "marking") &&
      typeof s.score === "number" && Number.isFinite(s.score) && s.score >= 0 && s.score <= 100;
    if (!scored && s.type !== "flashcard-review" && s.type !== "lesson-completed") return false;
    seen.add(s.id);
    return true;
  });
  const today = ghanaDay(now);
  const dates = new Set(activities.map(s => ghanaDay(s.at)));
  const current = activities.filter(s => ghanaDay(s.at) === today);
  const answered = current.filter(s => s.type === "quiz" || s.type === "practice" || s.type === "marking").length;
  const strong = current.some(s => (s.type === "quiz" || s.type === "practice" || s.type === "marking") && (s.score ?? 0) >= 70);
  const missions = [
    { id: "practice", label: "Complete 3 scored practice activities", count: Math.min(3, answered), target: 3, destination: "learn" as const },
    { id: "strong", label: "Score 70% or more in a practice activity", count: strong ? 1 : 0, target: 1, destination: "learn" as const },
  ];
  let streak = 0;
  // A streak from yesterday stays active until the current day ends.
  const start = dates.has(today) ? 0 : 1;
  for (let i = start; i < start + dates.size; i++) {
    if (!dates.has(ghanaDay(now - i * DAY_MS))) break;
    streak++;
  }
  const activeDays = Array.from({ length: 7 }, (_, i) => ghanaDay(now - i * DAY_MS))
    .filter(day => dates.has(day)).length;
  const completed = missions.filter(m => m.count >= m.target).length;
  return { today, missions, streak, activeDays, completed, studiedToday: dates.has(today) };
}
