export type QuizQuestion = { question: string; options: string[]; correctIndex: number; explanation: string };
export type InteractiveQuiz = { title: string; questions: QuizQuestion[] };

function shortText(value: unknown, max: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= max;
}

/** Validate untrusted model JSON. No HTML, code, URL actions or network calls. */
export function parseInteractiveQuiz(raw: string): InteractiveQuiz | null {
  if (raw.length > 16000) return null;
  try {
    const quiz: unknown = JSON.parse(raw);
    if (!quiz || typeof quiz !== "object") return null;
    const q = quiz as Record<string, unknown>;
    if (!shortText(q.title, 100) || !Array.isArray(q.questions) || q.questions.length < 1 || q.questions.length > 8) return null;
    const questions: QuizQuestion[] = [];
    for (const item of q.questions) {
      if (!item || typeof item !== "object") return null;
      const x = item as Record<string, unknown>;
      if (!shortText(x.question, 500) || !shortText(x.explanation, 600) ||
          !Array.isArray(x.options) || x.options.length < 2 || x.options.length > 4 ||
          !x.options.every(v => shortText(v, 200)) ||
          new Set(x.options.map(v => v.trim().toLowerCase())).size !== x.options.length ||
          typeof x.correctIndex !== "number" || !Number.isInteger(x.correctIndex) ||
          x.correctIndex < 0 || x.correctIndex >= x.options.length) return null;
      questions.push({ question: x.question.trim(), options: x.options.map(v => v.trim()), correctIndex: x.correctIndex, explanation: x.explanation.trim() });
    }
    return { title: q.title.trim(), questions };
  } catch { return null; }
}
