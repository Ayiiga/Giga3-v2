"use client";

import { useMemo, useState } from "react";
import { parseInteractiveQuiz, type InteractiveQuiz } from "@/lib/chat/interactiveQuiz";

export function InteractiveQuizBlock({ specJson }: { specJson: string }) {
  const quiz = useMemo(() => parseInteractiveQuiz(specJson), [specJson]);
  if (!quiz) return <p role="status" className="text-sm text-muted">This practice activity could not be displayed. Ask for a text version.</p>;
  return <QuizSession key={specJson} quiz={quiz} />;
}

function QuizSession({ quiz }: { quiz: InteractiveQuiz }) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const done = index >= quiz.questions.length;
  const question = quiz.questions[index];
  const selected = answers[index];
  const answered = selected !== undefined;
  const score = answers.filter((answer, i) => answer === quiz.questions[i].correctIndex).length;
  return (
    <section aria-label={quiz.title} className="my-3 min-w-0 space-y-3 rounded-2xl border border-violet-200 bg-card p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">Original AI-generated practice · check important facts</p>
      <h3 className="text-lg font-semibold break-words">{quiz.title}</h3>
      {done ? (
        <div role="status" className="space-y-3">
          <p className="font-semibold">You scored {score} of {quiz.questions.length}.</p>
          <p>{score === quiz.questions.length ? "Excellent work! Keep exploring." : "Good effort. Review the explanations and try again."}</p>
          <button type="button" className="min-h-11 rounded-xl border border-border px-4 py-2" onClick={() => { setAnswers([]); setIndex(0); }}>Try again</button>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted">Question {index + 1} of {quiz.questions.length} · Score {score}</p>
          <progress className="w-full" aria-label="Quiz progress" max={quiz.questions.length} value={answers.length} />
          <p className="font-medium break-words">{question.question}</p>
          <div role="group" aria-label="Answer options" className="grid gap-2">
            {question.options.map((option, i) => (
              <button key={i} type="button" disabled={answered} aria-pressed={selected === i}
                className={"min-h-12 rounded-xl border px-3 py-2 text-left break-words " + (answered && i === question.correctIndex ? "border-green-500 bg-green-500/10" : answered && i === selected ? "border-red-500 bg-red-500/10" : "border-border hover:bg-accent/10")}
                onClick={() => setAnswers(previous => previous.length === index ? [...previous, i] : previous)}>{option}</button>
            ))}
          </div>
          {answered ? (
            <div className="space-y-2" role="status">
              <p className="font-semibold">{selected === question.correctIndex ? "Correct!" : "Not quite. Correct answer: " + question.options[question.correctIndex]}</p>
              <p className="break-words">{question.explanation}</p>
              <button type="button" className="min-h-11 rounded-xl border border-border px-4 py-2" onClick={() => setIndex(i => Math.min(i + 1, quiz.questions.length))}>{index + 1 === quiz.questions.length ? "See result" : "Next question"}</button>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}
