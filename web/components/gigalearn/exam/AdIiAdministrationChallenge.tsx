"use client";

import { AD_II_ADMINISTRATION_QUESTIONS as questions } from "@/lib/gigalearn/examPractice/adIiAdministrationChallenge";
import { EXAM_PRACTICE_DESTINATIONS } from "@/lib/gigalearn/examPractice/centreConfig";
import { optionIds, scoreQuiz, type QuizAnswerMap } from "@/lib/gigalearn/examPractice/quizEngine";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function AdIiAdministrationChallenge() {
  const [answers, setAnswers] = useState<QuizAnswerMap>({});
  const [submitted, setSubmitted] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const results = useRef<HTMLHeadingElement>(null);
  const score = scoreQuiz(questions, answers);
  const topicsToReview = Array.from(new Set(
    questions.filter((question) => answers[question.id] !== question.correct).map((question) => question.topic)
  ));

  useEffect(() => {
    if (submitted) results.current?.focus();
  }, [submitted]);

  return (
    <div className="exam-session mx-auto max-w-3xl">
      <header className="exam-session-banner">
        <div className="exam-ghana-stripe" aria-hidden />
        <div className="exam-session-banner-inner">
          <h1 ref={heading} tabIndex={-1} className="exam-session-banner-title">
            AD II Administration Challenge
          </h1>
          <p className="exam-session-banner-sub">
            Set 1 · 1 December 2026 · {questions.length} original practice questions
          </p>
        </div>
      </header>
      <div className="exam-session-body space-y-4">
        <Link href={EXAM_PRACTICE_DESTINATIONS.promotionRankSelect} className="exam-session-btn-secondary inline-flex min-h-11 items-center">
          Back to Teacher Promotion
        </Link>

        {submitted ? (
          <div className="space-y-4">
            <section className="exam-session-card exam-session-card--pad space-y-2" aria-labelledby="challenge-score">
              <h2 ref={results} id="challenge-score" tabIndex={-1} className="exam-session-title">
                You scored {score.correct} out of {score.total}
              </h2>
              {topicsToReview.length > 0 ? (
                <p className="text-sm text-slate-700">Review {topicsToReview.join(", ")}.</p>
              ) : null}
            </section>
            <ol aria-label="Answer review" className="space-y-4">
              {questions.map((question, index) => {
                const selected = answers[question.id];
                const correct = selected === question.correct;

                return (
                  <li key={question.id} className="exam-session-card exam-session-card--pad space-y-2">
                    <h3 className="font-semibold text-slate-950">{index + 1}. {question.stem}</h3>
                    <p className={correct ? "text-emerald-800" : "text-red-800"}>
                      {correct ? "Correct" : "Incorrect"} · Your answer was {selected ? `${selected}. ${question.options[selected]}` : "unanswered"}
                    </p>
                    <p className="font-medium text-slate-950">Correct answer · {question.correct}. {question.options[question.correct]}</p>
                    <p className="text-slate-700">{question.explanation}</p>
                    <a className="inline-flex min-h-11 items-center text-sm font-semibold text-emerald-800 underline" href={question.source.href}>
                      {question.source.label}
                    </a>
                  </li>
                );
              })}
            </ol>
            <button type="button" className="exam-session-btn-primary min-h-11" onClick={() => {
              setAnswers({});
              setSubmitted(false);
              heading.current?.focus();
            }}>
              Practise again
            </button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={(event) => {
            event.preventDefault();
            if (score.answered === questions.length) setSubmitted(true);
          }}>
            <p className="text-sm text-slate-700">Choose one answer per question. Your score and explanations appear after you submit all {questions.length} answers.</p>
            {questions.map((question, index) => (
              <div key={question.id} className="exam-session-card exam-session-card--pad">
                <fieldset className="min-w-0 space-y-2">
                  <legend className="mb-3 font-semibold text-slate-950">{index + 1}. {question.stem}</legend>
                  {optionIds().map((option) => (
                    <label key={option} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 text-slate-900 has-[:checked]:border-emerald-700 has-[:checked]:bg-emerald-50">
                      <input type="radio" name={question.id} value={option}
                        className="h-4 w-4 shrink-0 accent-emerald-700"
                        checked={answers[question.id] === option}
                        onChange={() => setAnswers((previous) => ({ ...previous, [question.id]: option }))}
                      />
                      <span>{option}. {question.options[option]}</span>
                    </label>
                  ))}
                </fieldset>
              </div>
            ))}
            <p aria-live="polite" className="text-sm text-slate-700">{score.answered} of {questions.length} answered</p>
            <button type="submit" disabled={score.answered !== questions.length} className="exam-session-btn-primary min-h-11 w-full">
              Submit answers
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
