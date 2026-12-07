"use client";

import { recordDiscoveryPracticeStart, recordExamPracticeCompletion } from "@/lib/analytics/recordExamPractice";
import { AcademyChrome } from "@/components/gigalearn/academy/AcademyChrome";
import { ExamPracticeShareButton } from "@/components/gigalearn/exam/ExamPracticeShareButton";
import { PremiumPracticeNudge } from "@/components/gigalearn/exam/PremiumPracticeNudge";
import { ConvexAppShell } from "@/components/providers/ConvexAppShell";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ProductSignInPrompt } from "@/components/seo/ProductSignInPrompt";
import { getSessionToken } from "@/lib/auth";
import { getConvexClient } from "@/lib/convex";
import { hasPersistedAuth } from "@/lib/auth/sessionRestore";
import { getBuiltinAcademyCourse } from "@/lib/gigalearn/academy/courseCatalog";
import { techModeShowsImmediateFeedback } from "@/lib/gigalearn/academy/techBanks/immediateFeedback";
import {
  getTechCourseMeta,
  techPracticeHref,
} from "@/lib/gigalearn/academy/techBanks/techBankMeta";
import type {
  TechPracticeMode,
  TechQuestionType,
} from "@/lib/gigalearn/academy/techBanks/techBankTypes";
import { ACADEMY_SURFACE_CLASS } from "@/lib/gigalearn/academy/visualTheme";
import {
  EXAM_PRACTICE_FREE_QUESTION_COUNT,
  EXAM_PRACTICE_PREMIUM_QUESTION_COUNT,
  hasExamPracticePremiumAccess,
  isExamPracticeCourseSlug,
  isOpenExamPracticeCourseSlug,
} from "@/lib/gigalearn/examPractice/practiceLimits";
import {
  rewardForCorrectAnswer,
  rewardForIncorrectAnswer,
  rewardForSessionScore,
} from "@/lib/gigalearn/examPractice/rewardCopy";
import { cn } from "@/lib/utils";
import { api } from "convex/_generated/api";
import type { Id } from "convex/_generated/dataModel";
import { useMutation, useQuery } from "convex/react";
import { Check, Clock3, Play, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";

type LearnFeedback = {
  correct: boolean;
  explanation: string;
  correctIndex: number | null;
  selectedIndex?: number;
  pendingReview?: boolean;
  selfAssessment?: boolean;
  writtenAnswer?: string;
  markingGuide?: string[];
  maxMarks?: number;
  modelExplanation?: string;
  /** Matched provisional key — never drives verified praise rewards. */
  provisionalMatch?: boolean;
  optionExplanations?: string[];
};

const MODES: { id: TechPracticeMode; label: string; hint: string }[] = [
  { id: "learn", label: "Learn", hint: "One question · explain after submit" },
  {
    id: "practice_test",
    label: "Practice test",
    hint: "Feedback after each answer · score summary at finish",
  },
  { id: "timed", label: "Timed", hint: "Server deadline · auto-submit" },
  { id: "topic", label: "Topic", hint: "Pick a topic below" },
  { id: "random", label: "Random", hint: "Shuffled approved set" },
  { id: "revision", label: "Revision", hint: "Retry previous misses" },
  { id: "challenge", label: "Challenge", hint: "Scenario-style items" },
];

function TechHubInner() {
  const params = useSearchParams();
  const courseSlug = (params.get("course") || "").trim().toLowerCase();
  const isExamCourse = isExamPracticeCourseSlug(courseSlug);
  const openExamPractice = isOpenExamPracticeCourseSlug(courseSlug);
  const requiresBeceSubject = courseSlug === "exam-bece-prep";
  const initialMode = (params.get("mode") || (isExamCourse ? "practice_test" : "learn")).trim() as TechPracticeMode;
  const urlCount = Number(params.get("count") || "");
  const urlQType = (params.get("qtype") || "").trim().toLowerCase();
  const initialQuestionType: TechQuestionType | "" =
    urlQType === "true_false" || urlQType === "mcq" || urlQType === "structured"
      ? urlQType
      : openExamPractice ? "mcq" : "";
  const sessionToken = getSessionToken();
  const course = useMemo(
    () => (courseSlug ? getBuiltinAcademyCourse(courseSlug) : undefined),
    [courseSlug]
  );
  const [liveInventory, setLiveInventory] = useState<Array<{ id: string; label: string; mcqCount: number; structuredCount: number; questionCount: number }> | null>(null);
  useEffect(() => {
    if (!requiresBeceSubject) return;
    let active = true;
    const client = getConvexClient();
    if (client) void client.query(api.gigaLearnTechBanks.getBecePracticeInventory, {}).then((rows) => { if (active) setLiveInventory(rows); }).catch(() => { if (active) setLiveInventory(null); });
    return () => { active = false; };
  }, [requiresBeceSubject]);
  const meta = useMemo(() => {
    const base = courseSlug ? getTechCourseMeta(courseSlug) : undefined;
    return base && requiresBeceSubject && liveInventory ? { ...base, topics: liveInventory } : base;
  }, [courseSlug, requiresBeceSubject, liveInventory]);

  const summary = useQuery(
    api.gigaLearnTechBanks.getTechCoursePracticeSummary,
    sessionToken && courseSlug ? { sessionToken, courseSlug } : "skip"
  );
  const chatCredits = useQuery(
    api.users.getChatCredits,
    sessionToken && isExamCourse && !openExamPractice ? { sessionToken } : "skip"
  );
  const enrol = useMutation(api.gigaLearnAcademy.enrolInCourse);
  const startSession = useMutation(api.gigaLearnTechBanks.startTechPracticeSession);
  const saveAnswer = useMutation(api.gigaLearnTechBanks.saveTechPracticeAnswer);
  const submitSession = useMutation(api.gigaLearnTechBanks.submitTechPracticeSession);

  // Premium packs: any active paid plan (Basic GHS 60+) or credit-pack purchase.
  // `subscriptionActive` covers basic/pro/premium; `isPremium` / purchase history
  // cover pack buyers. Residual balance alone must not unlock (server same).
  const premiumAccess = hasExamPracticePremiumAccess({
    subscriptionActive: chatCredits?.subscriptionActive,
    isPremium: chatCredits?.isPremium,
    hasPurchasedCredits: chatCredits?.hasPurchasedCredits,
    examPracticePremiumExpiresAt: chatCredits?.examPracticePremiumExpiresAt,
  });

  const [mode, setMode] = useState<TechPracticeMode>(
    MODES.some((m) => m.id === initialMode) ? initialMode : "learn"
  );
  const [topicId, setTopicId] = useState(requiresBeceSubject
    ? meta?.topics.find((entry) => entry.id === params.get("topic"))?.id ?? meta?.topics[0]?.id ?? ""
    : params.get("topic") || "");
  const [questionType, setQuestionType] = useState<TechQuestionType | "">(
    initialQuestionType
  );
  const countChoices = useMemo(() => {
    if (!isExamCourse) return [5, 10, 15, 20, 30];
    if (openExamPractice) {
      const topic = meta?.topics.find((entry) => entry.id === topicId);
      const available = questionType === "structured" ? topic?.structuredCount ?? 0
        : questionType === "mcq" && topic?.structuredCount ? topic.questionCount - topic.structuredCount
        : topic?.questionCount ?? meta?.extractedFromSource ?? 0;
      const cap = Math.min(available, EXAM_PRACTICE_PREMIUM_QUESTION_COUNT);
      return [...new Set([5, 10, 15, 20, 50, 100, 200, 300, 400, cap].filter((n) => n > 0 && n <= cap))];
    }
    return premiumAccess ? [10, 20, 50, 100, 200, EXAM_PRACTICE_PREMIUM_QUESTION_COUNT]
      : [10, 20, 30, EXAM_PRACTICE_FREE_QUESTION_COUNT];
  }, [isExamCourse, openExamPractice, premiumAccess, meta, topicId, questionType]);

  const defaultCount = useMemo(() => {
    const requested = urlCount > 0 ? urlCount : openExamPractice ? 10 : isExamCourse ? EXAM_PRACTICE_FREE_QUESTION_COUNT : 10;
    return countChoices.reduce((best, n) => Math.abs(n - requested) < Math.abs(best - requested) ? n : best, countChoices[0] ?? 10);
  }, [urlCount, countChoices, isExamCourse, openExamPractice]);

  const [count, setCount] = useState(defaultCount);
  const [isReviewSet, setIsReviewSet] = useState(false);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<Id<"gigaLearnTechSessions"> | null>(null);
  const [localQuestions, setLocalQuestions] = useState<
    Array<{
      questionId: string;
      topicLabel: string;
      curriculumStrand?: string;
      curriculumSubStrand?: string;
      questionText: string;
      options: string[];
      difficulty: string;
      questionType?: TechQuestionType;
      maxMarks?: number;
    }>
  >([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [textAnswers, setTextAnswers] = useState<Record<string, string>>({});
  const [reward, setReward] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  /** Persist feedback per question so Previous/Next does not lose notes. */
  const [feedbackByQuestion, setFeedbackByQuestion] = useState<
    Record<string, LearnFeedback>
  >({});
  /** Client praise once per questionId (server scoring remains finalize-once). */
  const rewardedQuestionIdsRef = useRef<Set<string>>(new Set());
  // Synchronous guard: a rapid second tap must not race a pending answer save.
  const savingAnswerRef = useRef(false);
  const immediateFeedback = techModeShowsImmediateFeedback(mode);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [serverSkew, setServerSkew] = useState(0);
  const [showIncorrectOnly, setShowIncorrectOnly] = useState(false);
  const [results, setResults] = useState<null | {
    score: number;
    maxScore: number;
    percent?: number;
    rewardXp?: number;
    rewardLabel?: string | null;
    totalXp?: number;
    sessionsCompleted?: number;
    results: Array<{
      questionId: string;
      selectedIndex: number | null;
      correctIndex: number;
      correct: boolean;
      explanation: string;
      questionText: string;
      options: string[];
      writtenAnswer?: string | null;
      markingGuide?: string[];
      maxMarks?: number;
      requiresSelfAssessment?: boolean;
      optionExplanations?: string[];
      provisional?: boolean;
      provisionalMatch?: boolean;
      scored?: boolean;
    }>;
  }>(null);

  useEffect(() => {
    setCount(defaultCount);
  }, [defaultCount]);

  const hasVisibleFeedback = Boolean(feedbackByQuestion[localQuestions[index]?.questionId]);
  useEffect(() => {
    if (hasVisibleFeedback) feedbackRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [hasVisibleFeedback, index]);
  useEffect(() => {
    if (results) resultsRef.current?.focus({ preventScroll: false });
  }, [results]);

  const liveSession = useQuery(
    api.gigaLearnTechBanks.getTechPracticeSession,
    sessionToken && sessionId ? { sessionToken, sessionId } : "skip"
  );

  useEffect(() => {
    if (!liveSession) return;
    setServerSkew(liveSession.serverNow - Date.now());
    if (liveSession.timedOut && liveSession.status === "in_progress" && sessionToken && sessionId) {
      void submitSession({ sessionToken, sessionId })
        .then((r) => {
          setResults({
            score: r.score ?? 0,
            maxScore: r.maxScore ?? 0,
            percent: r.percent,
            rewardXp: r.rewardXp,
            rewardLabel: r.rewardLabel,
            totalXp: r.totalXp,
            sessionsCompleted: r.sessionsCompleted,
            results: r.results ?? [],
          });
        })
        .catch(() => undefined);
    }
  }, [liveSession, sessionId, sessionToken, submitSession]);

  const [nowTick, setNowTick] = useState(Date.now());
  useEffect(() => {
    if (!endsAt || results) return;
    const id = window.setInterval(() => setNowTick(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [endsAt, results]);

  useEffect(() => {
    if (isExamCourse && results?.results.some((row) => row.selectedIndex != null)) {
      recordExamPracticeCompletion();
    }
  }, [isExamCourse, results]);

  const secondsLeft =
    endsAt != null ? Math.max(0, Math.floor((endsAt - (nowTick + serverSkew)) / 1000)) : null;

  if (!courseSlug || !course || !meta) {
    return (
      <AcademyChrome active="course" title="Technology Learning Hub">
        <p className="text-sm text-muted">Choose a Technology course from the Academy catalogue.</p>
        <ButtonLink href="/gigalearn/academy/courses/" className="mt-4 min-h-11">
          Open catalogue
        </ButtonLink>
      </AcademyChrome>
    );
  }

  if (!sessionToken && !hasPersistedAuth()) {
    return (
      <AcademyChrome active="course" title={course.title}>
        <ProductSignInPrompt
          productName="Technology Learning Hub"
          description="Sign in to enrol and practise with server-graded questions."
          nextPath={techPracticeHref(courseSlug, { mode })}
        />
      </AcademyChrome>
    );
  }

  if (summary === undefined) {
    return (
      <AcademyChrome active="course" title={course.title}>
        <p className="text-sm text-muted" role="status">Loading practice…</p>
      </AcademyChrome>
    );
  }

  async function ensureEnrolled() {
    if (!sessionToken) throw new Error("Sign in required.");
    if (summary?.enrolled) return;
    await enrol({ sessionToken, courseSlug });
  }

  async function onStart() {
    if (!sessionToken) return;
    setBusy(true);
    setError(null);
    try {
      await ensureEnrolled();
      const started = await startSession({
        sessionToken,
        courseSlug,
        mode,
        // BECE subject links carry topicId even in Practice / Timed modes. Keep
        // that subject constraint so a Maths session cannot draw RME questions.
        topicId: isExamCourse && topicId ? topicId : mode === "topic" || mode === "challenge" ? topicId || undefined : undefined,
        count,
        timeLimitMinutes: mode === "timed" ? 30 : undefined,
        questionType: questionType || undefined,
      });
      if (isExamCourse && started.questions.length > 0) recordDiscoveryPracticeStart();
      setSessionId(started.sessionId);
      setIsReviewSet(started.isReviewSet ?? false);
      setShowIncorrectOnly(false);
      setResults(null);
      setLocalQuestions(
        started.questions.map(
          (q: {
            questionId: string;
            topicLabel: string;
            curriculumStrand?: string;
            curriculumSubStrand?: string;
            questionText: string;
            options: string[];
            difficulty: string;
            questionType?: TechQuestionType;
            maxMarks?: number;
          }) => ({
            ...q,
            questionType: q.questionType === "true_false" ? "true_false" : q.questionType === "structured" ? "structured" : "mcq",
          })
        )
      );
      setIndex(0);
      setAnswers({});
      setTextAnswers({});
      setFeedbackByQuestion({});
      setReward(null);
      setStreak(0);
      rewardedQuestionIdsRef.current = new Set();
      setEndsAt(started.endsAt);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start practice.");
    } finally {
      setBusy(false);
    }
  }

  const current = localQuestions[index];

  async function onSubmitAnswer(selectedIndex: number) {
    if (!sessionToken || !sessionId || !current || savingAnswerRef.current) return;
    // Immediate-feedback modes: one reveal + one praise pulse per question.
    if (immediateFeedback && feedbackByQuestion[current.questionId] != null) return;
    savingAnswerRef.current = true;
    const questionId = current.questionId;
    const previousAnswer = answers[questionId];
    // Highlight exactly the tapped display-order option without waiting for the network.
    setAnswers((prev) => ({ ...prev, [questionId]: selectedIndex }));
    setBusy(true);
    setError(null);
    try {
      const res = await saveAnswer({
        sessionToken,
        sessionId,
        questionId,
        selectedIndex,
      });
      const savedIndex = (res.feedback as LearnFeedback | null)?.selectedIndex ?? selectedIndex;
      setAnswers((prev) => ({ ...prev, [questionId]: savedIndex }));
      if (res.autoSubmitted) {
        setResults({
          score: res.autoSubmitted.score ?? 0,
          maxScore: res.autoSubmitted.maxScore ?? 0,
          percent: res.autoSubmitted.percent,
          rewardXp: res.autoSubmitted.rewardXp,
          rewardLabel: res.autoSubmitted.rewardLabel,
          totalXp: res.autoSubmitted.totalXp,
          sessionsCompleted: res.autoSubmitted.sessionsCompleted,
          results: res.autoSubmitted.results ?? [],
        });
        return;
      }
      if (res.feedback) {
        const fb = res.feedback as LearnFeedback;
        setFeedbackByQuestion((prev) => ({ ...prev, [current.questionId]: fb }));
        const alreadyRewarded = rewardedQuestionIdsRef.current.has(current.questionId);
        if (!alreadyRewarded) {
          rewardedQuestionIdsRef.current.add(current.questionId);
          // Unverified / provisional keys never grant correctness-dependent praise.
          if (fb.pendingReview) {
            // Encourage continued practice without claiming correctness or extending a verified streak.
            setStreak(0);
            setReward(null);
          } else if (fb.correct) {
            const nextStreak = streak + 1;
            setStreak(nextStreak);
            setReward(
              rewardForCorrectAnswer({
                streak: nextStreak,
                seed: index + nextStreak,
              })
            );
          } else {
            setStreak(0);
            setReward(rewardForIncorrectAnswer({ seed: index }));
          }
        }
      }
    } catch (e) {
      // Never leave an unsaved optimistic choice looking like a recorded answer.
      setAnswers((prev) => {
        const next = { ...prev };
        if (previousAnswer === undefined) delete next[questionId];
        else next[questionId] = previousAnswer;
        return next;
      });
      setError(e instanceof Error ? e.message : "Could not save answer.");
    } finally {
      savingAnswerRef.current = false;
      setBusy(false);
    }
  }

  async function onSubmitTextAnswer() {
    if (!sessionToken || !sessionId || !current || current.questionType !== "structured" || savingAnswerRef.current) return;
    const response = (textAnswers[current.questionId] ?? "").trim();
    if (response.length < (requiresBeceSubject ? 1 : 2)) {
      setError("Write your response before saving it.");
      return;
    }
    if (response.length > 5000) {
      setError("Your response must be 5,000 characters or fewer.");
      return;
    }
    if (immediateFeedback && feedbackByQuestion[current.questionId] != null) return;
    savingAnswerRef.current = true;
    setBusy(true);
    setError(null);
    try {
      const res = await saveAnswer({
        sessionToken,
        sessionId,
        questionId: current.questionId,
        textAnswer: response,
      });
      if (res.autoSubmitted) {
        setResults({
          score: res.autoSubmitted.score ?? 0,
          maxScore: res.autoSubmitted.maxScore ?? 0,
          percent: res.autoSubmitted.percent,
          rewardXp: res.autoSubmitted.rewardXp,
          rewardLabel: res.autoSubmitted.rewardLabel,
          totalXp: res.autoSubmitted.totalXp,
          sessionsCompleted: res.autoSubmitted.sessionsCompleted,
          results: res.autoSubmitted.results ?? [],
        });
        return;
      }
      const feedback = res.feedback as LearnFeedback | null;
      if (feedback?.writtenAnswer !== undefined) {
        setTextAnswers((prev) => ({ ...prev, [current.questionId]: feedback.writtenAnswer! }));
      }
      setFeedbackByQuestion((prev) => ({
        ...prev,
        [current.questionId]: feedback ?? {
          correct: false,
          pendingReview: true,
          explanation: "Written response saved; it is not automatically scored.",
          correctIndex: null,
        },
      }));
      setAnswers((prev) => ({ ...prev, [current.questionId]: -1 }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save written response.");
    } finally {
      savingAnswerRef.current = false;
      setBusy(false);
    }
  }

  function goToQuestion(nextIndex: number) {
    // Keep the question stable until its answer has been persisted.
    if (savingAnswerRef.current || busy) return;
    setIndex(nextIndex);
    setReward(null);
  }

  async function onFinish() {
    if (!sessionToken || !sessionId) return;
    setBusy(true);
    setError(null);
    try {
      const res = await submitSession({ sessionToken, sessionId });
      setResults({
        score: res.score ?? 0,
        maxScore: res.maxScore ?? 0,
        percent: res.percent,
        rewardXp: res.rewardXp,
        rewardLabel: res.rewardLabel,
        totalXp: res.totalXp,
        sessionsCompleted: res.sessionsCompleted,
        results: res.results ?? [],
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not submit session.");
    } finally {
      setBusy(false);
    }
  }

  if (results) {
    const sessionPraise =
      results.rewardLabel ||
      (results.percent != null ? rewardForSessionScore(results.percent) : null);
    const shareKind = courseSlug.includes("bece")
      ? ("bece" as const)
      : courseSlug.includes("teacher-promotion") ||
          courseSlug.startsWith("exam-ad") ||
          courseSlug.includes("director")
        ? ("teacher_promotion" as const)
        : null;
    const incorrect = results.results.filter(
      (r) => !r.correct && r.scored !== false && !r.provisional && !r.requiresSelfAssessment
    );
    const attempted = results.results.filter((r) => r.selectedIndex != null || r.writtenAnswer?.trim()).length;
    const reviewRows = showIncorrectOnly ? incorrect : results.results;
    return (
      <AcademyChrome active="course" title={`${course.title} · Results`}>
        <article
          className={cn(ACADEMY_SURFACE_CLASS.catalogue, "space-y-4 p-4 sm:p-6")}
          data-testid="tech-practice-results"
        >
          <div ref={resultsRef} tabIndex={-1} className="rounded-2xl bg-gradient-to-br from-indigo-800 to-fuchsia-800 p-4 text-white">
            <h2 className="text-xl font-extrabold">Session complete</h2>
            {openExamPractice && mode !== "revision" ? (
              <button type="button" disabled={busy} onClick={() => void onStart()}
                className="mt-3 min-h-11 w-full rounded-xl bg-white px-4 py-2 font-bold text-indigo-900 hover:bg-indigo-50 disabled:opacity-70 sm:w-auto">
                {busy ? "Preparing questions…" : "Start next set"}
              </button>
            ) : null}
          </div>
          {error ? <p className="text-sm text-rose-800" role="alert">{error}</p> : null}
          {sessionPraise ? (
            <p className="exam-session-reward" role="status" data-testid="session-reward-label">
              {sessionPraise}
            </p>
          ) : null}
          {results.results.some((row) => row.requiresSelfAssessment) && (
            <p className="text-sm text-slate-600">Use the marking points to review your written responses.</p>
          )}
          <p className="text-sm text-slate-600">
            {results.maxScore > 0
              ? `Practice score ${results.score}/${results.maxScore}${
                  results.percent != null ? ` · ${results.percent}%` : ""
                }`
              : "No objective answers were scored in this session."}
          </p>
          <div className="grid gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-sm text-emerald-950 sm:grid-cols-2">
            <p>
              Questions attempted: <strong>{attempted}</strong>
            </p>
            <p>
              Correct answers: <strong>{results.score}</strong>
              {results.percent != null ? ` · ${results.percent}%` : ""}
            </p>
            <p data-testid="session-reward-xp">
              Reward earned:{" "}
              <strong>{results.rewardXp != null ? `${results.rewardXp} practice XP` : "—"}</strong>
              <span className="block text-xs font-normal text-emerald-800">
                Non-monetary learning XP (not wallet credits). Provisional items do not earn XP.
              </span>
            </p>
            <p>
              Rank practice progress:{" "}
              <strong>
                {results.sessionsCompleted != null
                  ? `${results.sessionsCompleted} session${results.sessionsCompleted === 1 ? "" : "s"}`
                  : "saved"}
                {results.totalXp != null ? ` · ${results.totalXp} XP total` : ""}
              </strong>
            </p>
          </div>
          <ul className="space-y-3">
            {reviewRows.map((r, i) => (
              <li key={r.questionId} className="rounded-xl border border-slate-200 p-3 text-sm">
                <p className="font-semibold text-slate-900">
                  {i + 1}. {r.questionText}
                </p>
                <p
                  className={
                    r.requiresSelfAssessment
                      ? "mt-1 text-blue-800"
                      : r.provisional
                      ? "mt-1 text-amber-800"
                      : r.correct
                        ? "mt-1 text-emerald-700"
                        : "mt-1 text-rose-700"
                  }
                >
                  {r.requiresSelfAssessment
                    ? "Written response · self-assessment required"
                    : r.provisional
                    ? r.provisionalMatch
                      ? "Matched the practice answer · unscored"
                      : "Different from the practice answer · unscored"
                    : r.correct
                      ? "Correct"
                      : "Incorrect"}
                  {!r.provisional && r.correctIndex >= 0
                    ? ` · Answer: ${r.options[r.correctIndex] ?? "—"}`
                    : r.provisional && r.correctIndex >= 0
                      ? ` · Practice answer: ${r.options[r.correctIndex] ?? "—"}`
                      : ""}
                </p>
                <p className="mt-1 text-slate-600">{r.provisional ? r.explanation.replace(/^Answer under review\. Provisional key \(not human-verified\)\.\s*/, "") : r.explanation}</p>
                {r.writtenAnswer != null ? <div className="mt-2 rounded-lg bg-slate-50 p-3"><p className="text-xs font-semibold uppercase text-slate-500">Your written response</p><p className="mt-1 whitespace-pre-wrap">{r.writtenAnswer || "No response saved."}</p></div> : null}
                {r.markingGuide?.length ? <div className="mt-2 rounded-lg border border-blue-200 bg-blue-50 p-3"><p className="text-xs font-semibold uppercase text-blue-900">Self-assessment marking points · up to {r.maxMarks ?? 0} marks</p><ul className="mt-1 list-disc space-y-1 pl-5 text-slate-700">{r.markingGuide.map((point, pi) => <li key={pi}>{point}</li>)}</ul></div> : null}
                {r.optionExplanations && r.optionExplanations.length === r.options.length ? (
                  <ul className="exam-session-option-notes mt-2 space-y-1.5">
                    {r.options.map((opt, oi) => {
                      const note = r.optionExplanations?.[oi] ?? "";
                      const isKey = oi === r.correctIndex;
                      return (
                        <li
                          key={`${r.questionId}-rev-${oi}`}
                          className={cn(
                            "rounded-lg border px-2.5 py-2 text-xs leading-snug",
                            isKey
                              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                              : "border-slate-200 bg-slate-50 text-slate-700"
                          )}
                        >
                          <span className="font-semibold">
                            {String.fromCharCode(65 + oi)}. {opt}
                          </span>
                          <span className="mt-0.5 block font-normal">{note}</span>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <Button
              type="button"
              variant="secondary"
              className="min-h-11"
              disabled={incorrect.length === 0}
              onClick={() => setShowIncorrectOnly((v) => !v)}
              data-testid="review-incorrect"
            >
              {showIncorrectOnly
                ? "Show all answers"
                : `Review incorrect (${incorrect.length})`}
            </Button>
            <Button
              type="button"
              className="min-h-11"
              onClick={() => {
                setResults(null);
                setSessionId(null);
                setLocalQuestions([]);
                setReward(null);
                setStreak(0);
                setShowIncorrectOnly(false);
                setFeedbackByQuestion({});
                rewardedQuestionIdsRef.current = new Set();
              }}
            >
              {openExamPractice ? "Change practice settings" : "Continue practising"}
            </Button>
            {courseSlug.startsWith("exam-ad") ||
            courseSlug.includes("director") ||
            courseSlug.includes("teacher-promotion") ? (
              <ButtonLink
                href="/gigalearn/exam/promotion/"
                variant="secondary"
                className="min-h-11"
              >
                Choose another rank
              </ButtonLink>
            ) : null}
            {shareKind ? (
              <ExamPracticeShareButton
                kind={shareKind}
                label="Share this practice"
                className="sm:min-w-[12rem]"
              />
            ) : null}
            <ButtonLink
              href={`/gigalearn/academy/course/?slug=${encodeURIComponent(courseSlug)}`}
              variant="secondary"
              className="min-h-11"
            >
              Back to course
            </ButtonLink>
          </div>
        </article>
      </AcademyChrome>
    );
  }

  if (sessionId && current) {
    const selected = answers[current.questionId];
    const currentTextAnswer = textAnswers[current.questionId] ?? "";
    const activeFeedback = feedbackByQuestion[current.questionId] ?? null;
    const revealed = immediateFeedback && activeFeedback != null;
    const markedAnswers = Object.values(feedbackByQuestion).filter(
      (feedback) => !feedback.pendingReview && !feedback.selfAssessment && feedback.correctIndex != null
    );
    const correctAnswers = markedAnswers.filter((feedback) => feedback.correct).length;
    const isTrueFalse =
      current.questionType === "true_false" ||
      (current.options.length === 2 &&
        current.options[0]?.toLowerCase() === "true" &&
        current.options[1]?.toLowerCase() === "false");
    const mm =
      secondsLeft != null ? String(Math.floor(secondsLeft / 60)).padStart(2, "0") : null;
    const ss = secondsLeft != null ? String(secondsLeft % 60).padStart(2, "0") : null;

    return (
      <AcademyChrome active="course" title={course.title} focused>
        <div
          className={cn(
            "exam-session",
            courseSlug.includes("bece") && "exam-session--bece"
          )}
        >
          <div className="exam-session-toolbar">
            <Link
              href={`/gigalearn/academy/course/?slug=${encodeURIComponent(courseSlug)}`}
              className="exam-session-close"
              aria-label="Exit practice"
            >
              <X className="h-5 w-5" />
            </Link>
            <div className="exam-session-toolbar-center">
              <p className="exam-session-toolbar-title">
                Question {index + 1} of {localQuestions.length}
              </p>
              <div
                className="exam-session-progress"
                aria-hidden
              >
                <div
                  className="exam-session-progress-fill"
                  style={{
                    width: `${Math.round(((index + 1) / localQuestions.length) * 100)}%`,
                  }}
                />
              </div>
              <p className="exam-session-toolbar-sub" aria-live="polite">
                {Object.keys(answers).length} answered
                {immediateFeedback && markedAnswers.length > 0 ? ` · ${correctAnswers}/${markedAnswers.length} correct` : ""}
                {streak > 1 ? ` · streak ${streak}` : ""}
              </p>
            </div>
            {mm && ss ? (
              <div className="exam-session-timer" aria-live="polite">
                <span className="exam-session-timer-label">Time left</span>
                <span className="exam-session-timer-value">
                  {mm}:{ss}
                </span>
              </div>
            ) : (
              <span className="w-16" />
            )}
          </div>

          <div className="exam-session-body exam-session-body--compact">
            <article className="exam-session-card exam-session-card--pad">
              <div className="exam-session-chips">
                <span className="exam-session-chip">{current.topicLabel}</span>
                <span className="exam-session-chip exam-session-chip--muted capitalize">
                  {isTrueFalse ? "True / False" : current.difficulty}
                </span>
              </div>
              <p className="exam-session-kicker">
                {isTrueFalse ? "Statement" : "Question"} {index + 1}
              </p>
              {current.curriculumStrand && (
                <p className="mt-2 text-sm text-muted">
                  {current.curriculumStrand}
                  {current.curriculumSubStrand && " · " + current.curriculumSubStrand}
                </p>
              )}
              <h2 className="exam-session-stem">{current.questionText}</h2>
              {isReviewSet ? <p className="rounded-xl bg-indigo-100 p-3 text-sm font-semibold text-indigo-950">Review set · You’ve answered these questions before.</p> : null}
              {busy && answers[current.questionId] != null && !revealed ? (
                <p className="rounded-xl bg-indigo-50 p-3 text-sm font-semibold text-indigo-950" role="status">Checking your answer…</p>
              ) : null}
              {revealed && reward && !activeFeedback?.pendingReview ? (
                <p className="exam-session-reward" role="status" data-testid="exam-reward">
                  {reward}
                </p>
              ) : null}
              {revealed && activeFeedback ? (
                <div ref={feedbackRef} className={cn(
                  "exam-session-explain",
                  activeFeedback.selfAssessment || activeFeedback.pendingReview
                    ? "exam-session-explain--neutral"
                    : activeFeedback.correct ? "exam-session-explain--correct" : "exam-session-explain--incorrect"
                )}>
                  <div role="status" aria-atomic="true">
                    <p>
                      <span className="exam-session-explain-label">
                        {activeFeedback.selfAssessment
                          ? "Response saved — "
                          : activeFeedback.pendingReview
                          ? "Practice answer — "
                          : activeFeedback.correct
                            ? "Correct — "
                            : "Incorrect. Correct answer — "}
                      </span>
                      {!activeFeedback.selfAssessment && activeFeedback.correctIndex != null && current.options[activeFeedback.correctIndex]
                        ? current.options[activeFeedback.correctIndex].replace(/[.!?]$/, "") + ". "
                        : null}
                      {activeFeedback.explanation}
                      {activeFeedback.pendingReview && (
                        <small className="mt-2 block">
                          {activeFeedback.correctIndex != null && (
                            activeFeedback.provisionalMatch ? "You chose the practice answer. " : "Review the practice answer above. "
                          )}
                          Not counted in your score.
                        </small>
                      )}
                    </p>
                  </div>
                  {activeFeedback.selfAssessment && activeFeedback.markingGuide?.length ? (
                    <div className="mt-2 rounded-lg border border-blue-200 bg-blue-50 p-3" data-testid="immediate-written-marking-guide">
                      <p className="font-semibold">Model answer / marking points{activeFeedback.maxMarks ? ` · up to ${activeFeedback.maxMarks} marks` : ""}</p>
                      <ul className="mt-1 list-disc space-y-1 pl-5">{activeFeedback.markingGuide.map((point, pi) => <li key={pi}>{point}</li>)}</ul>
                      {activeFeedback.modelExplanation && <p className="mt-2">{activeFeedback.modelExplanation}</p>}
                    </div>
                  ) : null}
                  {activeFeedback.optionExplanations &&
                  activeFeedback.optionExplanations.length === current.options.length ? (
                    <details className="mt-2">
                      <summary className="cursor-pointer py-2 font-semibold">Why each option works or doesn’t</summary>
                      <ul className="exam-session-option-notes space-y-2">
                        {current.options.map((opt, oi) => {
                          const note = activeFeedback.optionExplanations?.[oi] ?? "";
                          const isKey = activeFeedback.correctIndex === oi;
                          const pending = Boolean(activeFeedback.pendingReview);
                          return (
                            <li
                              key={`${current.questionId}-note-${oi}`}
                              className={cn(
                                "rounded-lg border px-3 py-2 text-sm leading-snug",
                                isKey && pending
                                  ? "border-amber-200 bg-amber-50 text-amber-950"
                                  : isKey
                                    ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                                    : "border-slate-200 bg-slate-50 text-slate-700"
                              )}
                              data-testid={
                                isKey
                                  ? pending
                                    ? "exam-option-note-provisional"
                                    : "exam-option-note-correct"
                                  : "exam-option-note"
                              }
                            >
                              <span className="font-semibold">
                                {isTrueFalse
                                  ? opt.toUpperCase()
                                  : `${String.fromCharCode(65 + oi)}. ${opt}`}
                              </span>
                              <span className="mt-0.5 block font-normal">{note}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </details>
                  ) : null}
                </div>
              ) : null}

              {current.questionType === "structured" ? (
                <div className="space-y-3">
                  <label htmlFor="structured-response" className="block text-sm font-semibold text-slate-800">
                    Your written response {current.maxMarks ? `(up to ${current.maxMarks} marks)` : ""}
                  </label>
                  <textarea
                    id="structured-response"
                    value={currentTextAnswer}
                    onChange={(event) => setTextAnswers((prev) => ({ ...prev, [current.questionId]: event.target.value }))}
                    maxLength={5000}
                    rows={requiresBeceSubject && (current.maxMarks ?? 0) <= 2 ? 2 : 8}
                    disabled={busy || revealed}
                    placeholder={requiresBeceSubject && (current.maxMarks ?? 0) <= 2 ? "Type your short answer here." : "Write your answer here. Explain your points clearly and use examples where needed."}
                    className={cn("w-full rounded-xl border border-slate-300 bg-white p-3 text-base text-slate-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-200 disabled:bg-slate-50", requiresBeceSubject && (current.maxMarks ?? 0) <= 2 ? "min-h-16" : "min-h-40")}
                    data-testid="structured-response-input"
                  />
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <span>Written answers are saved securely with your practice session.</span>
                    <span>{currentTextAnswer.length}/5000</span>
                  </div>
                  <button type="button" onClick={() => void onSubmitTextAnswer()} disabled={busy || revealed || currentTextAnswer.trim().length < (requiresBeceSubject ? 1 : 2)} className="min-h-11 rounded-xl bg-violet-700 px-5 py-2 font-semibold text-white disabled:opacity-50" data-testid="save-structured-response">
                    {busy ? "Saving…" : revealed ? "Response saved" : "Save written response"}
                  </button>
                </div>
              ) : (
              <ul
                className={cn(
                  "exam-session-options",
                  isTrueFalse && "exam-session-options--true-false"
                )}
                role="list"
              >
                {current.options.map((opt, optIndex) => {
                  const isSelected = selected === optIndex;
                  const pending = Boolean(activeFeedback?.pendingReview);
                  const isScoredCorrect =
                    revealed &&
                    !pending &&
                    activeFeedback?.correctIndex === optIndex;
                  const isVerifiedWrong =
                    revealed &&
                    !pending &&
                    isSelected &&
                    !activeFeedback?.correct;
                  const isProvisionalKey =
                    revealed &&
                    pending &&
                    activeFeedback?.correctIndex === optIndex;
                  const label = isTrueFalse ? opt.toUpperCase() : opt;
                  return (
                    <li key={optIndex}>
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        disabled={busy || (immediateFeedback && revealed)}
                        onClick={() => {
                          if (immediateFeedback) {
                            if (!revealed) void onSubmitAnswer(optIndex);
                          } else {
                            if (selected === optIndex || savingAnswerRef.current) return;
                            // The shared handler owns optimistic selection and rollback.
                            void onSubmitAnswer(optIndex);
                          }
                        }}
                        className={cn(
                          isTrueFalse ? "exam-session-tf" : "exam-session-option",
                          isScoredCorrect &&
                            (isTrueFalse
                              ? "exam-session-tf--correct"
                              : "exam-session-option--correct"),
                          isVerifiedWrong &&
                            (isTrueFalse
                              ? "exam-session-tf--wrong"
                              : "exam-session-option--wrong"),
                          isProvisionalKey && "exam-session-option--provisional",
                          isSelected && (!revealed || (pending && !isProvisionalKey)) &&
                            (isTrueFalse
                              ? "exam-session-tf--picked"
                              : "exam-session-option--picked")
                        )}
                      >
                        {isTrueFalse ? (
                          <span className="exam-session-tf-label">{label}</span>
                        ) : (
                          <>
                            <span className="exam-session-option-letter">
                              {String.fromCharCode(65 + optIndex)}.
                            </span>
                            <span className="exam-session-option-text">{opt}</span>
                          </>
                        )}
                        {isSelected && (revealed || savingAnswerRef.current) ? (
                          <span className="shrink-0 text-xs font-semibold">
                            {revealed ? "Your choice" : "Saving…"}
                          </span>
                        ) : null}
                        {revealed && !isSelected && (isScoredCorrect || isProvisionalKey) ? (
                          <span className="shrink-0 text-xs font-semibold">
                            {isScoredCorrect ? "Correct answer" : "Practice answer"}
                          </span>
                        ) : null}
                        {isScoredCorrect ? (
                          <Check className="exam-session-icon-ok" aria-hidden />
                        ) : null}
                        {isVerifiedWrong ? (
                          <X className="exam-session-icon-bad" aria-hidden />
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
              )}
              {error ? <p className="mt-3 text-sm text-rose-700" role="alert">{error}</p> : null}
            </article>
          </div>

          <div className="exam-session-footer">
            <button
              type="button"
              className="exam-session-btn-secondary"
              disabled={index === 0 || busy}
              onClick={() => goToQuestion(Math.max(0, index - 1))}
            >
              ← Previous
            </button>
            {index < localQuestions.length - 1 ? (
              <button
                type="button"
                className="exam-session-btn-primary"
                disabled={busy || (immediateFeedback && !revealed)}
                onClick={() =>
                  goToQuestion(Math.min(localQuestions.length - 1, index + 1))
                }
              >
                Next →
              </button>
            ) : (
              <button
                type="button"
                className="exam-session-btn-primary"
                disabled={busy || (immediateFeedback && !revealed)}
                onClick={() => void onFinish()}
              >
                Finish &amp; review
              </button>
            )}
          </div>
        </div>
      </AcademyChrome>
    );
  }

  return (
    <AcademyChrome active="course" title="Technology Learning Hub">
      <div className="space-y-4">
        <section className={cn(ACADEMY_SURFACE_CLASS.catalogue, "space-y-3 p-4 sm:p-6")}>
          <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">
            Technology · {course.subject}
          </p>
          <h2 className="text-2xl font-bold text-[#1E1B4B]">{course.title}</h2>
          <p className="text-sm text-slate-600">{course.description}</p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600">
            {course.learningObjectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-violet-50 p-3">
              <dt className="text-[11px] font-medium uppercase text-violet-800">{openExamPractice ? "Bank total" : "Questions"}</dt>
              <dd className="text-xl font-bold text-[#1E1B4B]">{meta.approvedQuestionCount}</dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="text-[11px] font-medium uppercase text-slate-600">Topics</dt>
              <dd className="text-xl font-bold">{meta.topics.length}</dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="text-[11px] font-medium uppercase text-slate-600">Difficulty</dt>
              <dd className="text-lg font-bold capitalize">{course.difficulty}</dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="text-[11px] font-medium uppercase text-slate-600">Duration</dt>
              <dd className="text-lg font-bold">{Math.round(course.durationMinutes / 60)}h</dd>
            </div>
          </dl>
          {meta.awaitingMaterials ? (
            <p
              className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-sm text-amber-950"
              data-testid="tech-awaiting-materials"
            >
              Question bank PDF not imported yet for this course. The pathway is published so you
              can enrol; interactive practice unlocks after a validated import.
            </p>
          ) : (
            <p className="text-xs text-slate-500">
              {requiresBeceSubject
                ? "Bank total across all subjects and formats. The subject picker shows how many questions are available in each subject."
                : "Counts include all published practice questions in this bank."}
            </p>
          )}
        </section>

        {summary.enrolled ? (
          <section className={cn(ACADEMY_SURFACE_CLASS.performance, "p-4 sm:p-5")}>
            <h3 className="font-bold">Your progress</h3>
            <p className="mt-1 text-sm text-slate-600">
              Pathway {summary.progressPercent}% · Sessions completed {summary.sessionsCompleted}
              {summary.bestScorePercent != null ? ` · Best ${summary.bestScorePercent}%` : ""}
              {summary.revisionQuestionCount
                ? ` · ${summary.revisionQuestionCount} to revise`
                : ""}
            </p>
          </section>
        ) : null}

        {!meta.awaitingMaterials ? (
          <section className={cn(ACADEMY_SURFACE_CLASS.catalogue, "space-y-4 rounded-2xl p-4 sm:p-6")} data-testid="tech-practice-setup">
            <div className="rounded-2xl border border-violet-200 bg-violet-50 p-4 text-violet-950">
              <h3 className="text-xl font-extrabold text-violet-950">Start your practice test</h3>
              <p className="mt-1 text-sm text-slate-700">Choose a mode and how many questions to practise.</p>
            </div>
            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold text-slate-800">Practice mode</legend>
              <div className="grid grid-cols-3 gap-2">
                {([
                  { id: "practice_test" as const, label: "Practice", hint: "Instant explanations" },
                  { id: "timed" as const, label: "Timed", hint: "Instant feedback with a deadline" },
                  { id: "revision" as const, label: "Revision", hint: "Retry misses" },
                ]).map((m) => (
                  <button key={m.id} type="button" onClick={() => setMode(m.id)} aria-pressed={mode === m.id}
                    className={cn("min-h-[76px] rounded-xl border px-2 py-3 text-center transition",
                      mode === m.id ? "border-violet-600 bg-violet-50 text-violet-950 ring-1 ring-violet-500" : "border-slate-200 bg-white text-slate-700 hover:border-violet-300")}>
                    <span className="block text-sm font-bold">{m.label}</span>
                    <span className="mt-1 block text-[11px] text-slate-500">{m.hint}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <details className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <summary className="cursor-pointer py-1 text-sm font-semibold text-slate-700">More practice options</summary>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {MODES.filter((m) => ["learn", "topic", "random", "challenge"].includes(m.id)).map((m) => (
                  <button key={m.id} type="button" onClick={() => setMode(m.id)} aria-pressed={mode === m.id}
                    className={cn("rounded-lg border px-3 py-2 text-left text-sm",
                      mode === m.id ? "border-violet-500 bg-violet-50 font-semibold text-violet-950" : "border-slate-200 bg-white text-slate-700")}>
                    <span className="block font-semibold">{m.label}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">{m.hint}</span>
                  </button>
                ))}
              </div>
            </details>
            {(requiresBeceSubject || mode === "topic" || mode === "challenge") && (
              <label className="block rounded-2xl border border-teal-200 bg-teal-50 p-3 text-sm text-teal-950">
                <span className="mb-1 block font-bold">{requiresBeceSubject ? "Choose a subject" : "Choose a topic"}</span>
                <select className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3" value={topicId} onChange={(e) => { setTopicId(e.target.value); setQuestionType(openExamPractice ? "mcq" : ""); }}>
                  {!requiresBeceSubject ? <option value="">All topics / pick one</option> : null}
                  {meta.topics.map((t) => <option key={t.id} value={t.id}>{t.label} ({requiresBeceSubject ? `${t.questionCount - (t.structuredCount ?? 0)} objective · ${t.structuredCount ?? 0} written` : t.questionCount})</option>)}
                </select>
              </label>
            )}
            {isExamCourse ? (
              <fieldset className="space-y-2">
                <legend className="text-sm font-semibold text-slate-800">Question type</legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {([
                    { id: "" as const, label: openExamPractice ? "Mixed" : "Mixed (recommended)" },
                    { id: "mcq" as const, label: "Multiple choice" },
                    { id: "true_false" as const, label: "True / False" },
                    { id: "structured" as const, label: "Structured response" },
                  ]).filter((opt) => !openExamPractice || opt.id === "" || opt.id === "mcq" || (opt.id === "structured" && meta.topics.some((entry) => entry.id === topicId && entry.structuredCount))).map((opt) => (
                    <button key={opt.id || "mixed"} type="button" onClick={() => setQuestionType(opt.id)} aria-pressed={questionType === opt.id}
                      className={cn("min-h-11 rounded-xl border px-3 py-2 text-left text-sm font-semibold",
                        questionType === opt.id ? "border-teal-600 bg-teal-50 text-teal-950" : "border-slate-200 bg-white text-slate-800")}>
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs leading-5 text-slate-500">Only question formats with published items in this bank can be selected.</p>
                {requiresBeceSubject && !liveInventory && <p className="text-xs text-slate-600">Showing last published catalogue counts; live availability may differ.</p>}
              </fieldset>
            ) : null}
            <label className="block text-sm">
              <span className="mb-1 block font-semibold text-slate-800">Number of questions</span>
              <select className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-base" value={count} onChange={(e) => setCount(Number(e.target.value))}>
                {countChoices.map((n) => <option key={n} value={n}>{n}{isExamCourse && !openExamPractice && n > EXAM_PRACTICE_FREE_QUESTION_COUNT ? " (Basic GHS 60+ / pack)" : !openExamPractice && n === EXAM_PRACTICE_FREE_QUESTION_COUNT ? " (Free)" : ""}</option>)}
              </select>
            </label>
            {openExamPractice ? <p className="text-sm text-slate-600">All published questions are free to practise.</p> : isExamCourse ? (
              <p className="rounded-xl bg-violet-50 px-3 py-3 text-xs leading-5 text-slate-700">
                Free practice includes up to {EXAM_PRACTICE_FREE_QUESTION_COUNT} questions. Premium access unlocks up to {EXAM_PRACTICE_PREMIUM_QUESTION_COUNT}, depending on bank size.
              </p>
            ) : null}
            {isExamCourse && !openExamPractice && !premiumAccess ? <PremiumPracticeNudge variant="locked" /> : null}
            {error ? <p className="text-sm text-rose-700" role="alert">{error}</p> : null}
            <Button type="button" className="min-h-14 w-full rounded-xl text-base font-bold shadow-md" disabled={busy || ((mode === "topic" || requiresBeceSubject) && !topicId) || countChoices.length === 0} onClick={() => void onStart()}>
              <Play className="mr-2 h-5 w-5" aria-hidden />
              {busy ? "Preparing your test…" : summary.enrolled ? "Start Practice Test" : "Enrol & Start Practice Test"}
            </Button>
            {mode === "timed" ? <p className="flex items-start gap-2 text-xs text-slate-500"><Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />Timed mode uses a server deadline. Changing the device clock cannot extend the attempt.</p> : null}
          </section>
        ) : null}

        <div className="flex flex-col gap-2 sm:flex-row">
          <ButtonLink
            href={`/gigalearn/academy/course/?slug=${encodeURIComponent(courseSlug)}`}
            variant="secondary"
            className="min-h-11"
          >
            Course pathway
          </ButtonLink>
          <ButtonLink href="/gigalearn/academy/courses/" variant="secondary" className="min-h-11">
            Catalogue
          </ButtonLink>
        </div>
      </div>
    </AcademyChrome>
  );
}

export function TechHubPractice() {
  return (
    <ConvexAppShell>
      <Suspense
        fallback={
          <AcademyChrome active="course" title="Technology Learning Hub">
            <p className="text-sm text-muted" role="status">Loading practice…</p>
          </AcademyChrome>
        }
      >
        <TechHubInner />
      </Suspense>
    </ConvexAppShell>
  );
}
