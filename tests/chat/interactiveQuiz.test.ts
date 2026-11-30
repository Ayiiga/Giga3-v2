import { describe, expect, it } from "vitest";
import { parseInteractiveQuiz } from "../../web/lib/chat/interactiveQuiz";
import { parseMarkdownDocument } from "../../web/lib/chat/messageMarkdownParser";

const quiz = { title: "Equal groups", questions: [{ question: "Two groups of three make how many?", options: ["5", "6", "8"], correctIndex: 1, explanation: "3 + 3 = 6." }] };
describe("interactive practice format", () => {
  it("validates original practice and exposes the quiz block", () => {
    expect(parseInteractiveQuiz(JSON.stringify(quiz))).toEqual(quiz);
    const fence = String.fromCharCode(96).repeat(3);
    expect(parseMarkdownDocument(fence + "giga-quiz\n" + JSON.stringify(quiz) + "\n" + fence)[0].type).toBe("quiz");
  });
  it("rejects malformed, duplicated or out-of-bounds answers", () => {
    expect(parseInteractiveQuiz("{")).toBeNull();
    expect(parseInteractiveQuiz(JSON.stringify({ ...quiz, questions: [{ ...quiz.questions[0], correctIndex: 10 }] }))).toBeNull();
    expect(parseInteractiveQuiz(JSON.stringify({ ...quiz, questions: [{ ...quiz.questions[0], options: ["6", " 6 "] }] }))).toBeNull();
  });
});
