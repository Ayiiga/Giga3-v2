"use client";

import { api } from "convex/_generated/api";
import { useQuery } from "convex/react";

type AdminCreds = { adminSessionToken: string };

function MetricCards({ cards }: { cards: { label: string; value: number | string }[] }) {
  return (
    <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className="rounded-2xl border bg-card p-4">
          <div className="text-sm text-muted">{card.label}</div>
          <div className="text-2xl font-bold tabular-nums">{card.value}</div>
        </div>
      ))}
    </div>
  );
}

export function AdminPlatformOverview({ adminCreds }: { adminCreds: AdminCreds }) {
  const stats = useQuery(api.adminUsers.getPlatformOverview, adminCreds);
  if (stats === undefined) return <p className="text-sm text-muted">Loading platform overview…</p>;
  if (stats === null) return <p role="alert" className="text-sm text-muted">Platform metrics unavailable. Check your admin session.</p>;

  const academy = stats.academy;
  const cards = [
    { label: "Registered accounts", value: stats.totalUsers },
    { label: "Seen in last 3 minutes", value: stats.activeUsers },
    { label: "New accounts · 24h", value: stats.measuredAt ? stats.newSignups24h : "Unavailable" },
    { label: "New accounts · 7 days", value: stats.newSignups7d ?? "Unavailable" },
    { label: "New accounts · 30 days", value: stats.newSignups30d ?? "Unavailable" },
    { label: "Verified email accounts", value: stats.verifiedUsers },
    { label: "Active premium subscriptions", value: stats.premiumSubscribers },
    { label: "Non-premium accounts", value: stats.freeUsers },
    { label: "Suspended accounts", value: stats.suspendedUsers },
    { label: "GigaSocial posts", value: stats.gigaSocialPosts },
    { label: "Recorded live sessions", value: stats.liveSessions },
  ];
  const learningCards = academy ? [
    { label: "Unique Academy learners", value: academy.uniqueLearners },
    { label: "Course enrolments (non-withdrawn)", value: academy.enrolments },
    { label: "Active enrolments", value: academy.activeEnrolments },
    { label: "Marked completed", value: academy.completedEnrolments },
    { label: "Withdrawn enrolments", value: academy.withdrawnEnrolments },
    { label: "Valid certificates issued", value: academy.validCertificates },
    { label: "Revoked certificates", value: academy.revokedCertificates },
  ] : [];

  function downloadSnapshot() {
    if (!stats?.measuredAt || !academy) return;
    // Only aggregate values; quote every cell and neutralize formula prefixes.
    const cell = (value: string | number) => {
      const raw = String(value);
      const safe = /^[=+@\-\t\r]/.test(raw) ? "'" + raw : raw;
      return '"' + safe.replace(/"/g, '""') + '"';
    };
    const rows: (string | number)[][] = [
      ["Metric", "Value"],
      ["Snapshot UTC", new Date(stats.measuredAt).toISOString()],
      ...[...cards, ...learningCards].map((item) => [item.label, item.value]),
      ["Scope", "Registered account records; Academy consumer enrolments excluding withdrawals; completion status is not independently verified"],
      [],
      ["Course slug", "Non-withdrawn enrolments", "Active enrolments", "Marked completed"],
      ...academy.courses.map((course) => [course.courseSlug, course.enrolled, course.active, course.completed]),
    ];
    const blob = new Blob([rows.map((row) => row.map(cell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "giga3-impact-snapshot.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section className="space-y-6" aria-label="Founder impact overview">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Growth & educational impact</h2>
          <p className="text-sm text-muted">{stats.measuredAt ? "Snapshot: " + new Date(stats.measuredAt).toLocaleString() : "Snapshot timestamp unavailable"}</p>
        </div>
        <button type="button" disabled={!stats.measuredAt || !academy} onClick={downloadSnapshot} className="rounded-xl border bg-card px-4 py-2 text-sm font-semibold disabled:opacity-50">
          Export impact CSV
        </button>
      </div>
      <h3 className="font-semibold">GigaLearn Academy</h3>
      {academy ? (
        <>
          <MetricCards cards={learningCards} />
          <p className="text-xs text-muted">Learners are distinct user records; one person can enrol in multiple courses. Course completion reflects recorded enrolment status, not independently verified learning outcomes. Valid certificates are recorded issued certificates.</p>
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-left text-sm">
              <caption className="p-3 text-left font-semibold">Course enrolment breakdown</caption>
              <thead><tr className="border-b"><th scope="col" className="p-3">Course</th><th scope="col" className="p-3">Enrolled</th><th scope="col" className="p-3">Active</th><th scope="col" className="p-3">Marked completed</th></tr></thead>
              <tbody>
                {academy.courses.map((course) => (
                  <tr key={course.courseSlug} className="border-b last:border-b-0"><th scope="row" className="p-3 font-medium break-words">{course.courseSlug.replace(/-/g, " ")}</th><td className="p-3">{course.enrolled}</td><td className="p-3">{course.active}</td><td className="p-3">{course.completed}</td></tr>
                ))}
                {academy.courses.length === 0 && <tr><td colSpan={4} className="p-3 text-muted">No non-withdrawn enrolments recorded.</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      ) : <p role="status" className="rounded-xl border p-4 text-sm text-muted">Complete Academy metrics unavailable: backend upgrade or scalable aggregation required. No estimated counts are shown.</p>}
      <h3 className="font-semibold">Platform adoption</h3>
      <MetricCards cards={cards} />
      <p className="text-xs text-muted">New accounts are based on database creation times. Recent presence is not daily or monthly active usage. These are account counts, not independently verified people.</p>
    </section>
  );
}
