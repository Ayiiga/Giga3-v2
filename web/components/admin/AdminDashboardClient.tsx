"use client";

import { AdminPhase4ControlsPanel } from "@/components/admin/AdminPhase4ControlsPanel";
import { GigaSeoAdminPanel } from "@/components/admin/GigaSeoAdminPanel";
import { AdminPhase5AnalyticsPanel } from "@/components/admin/AdminPhase5AnalyticsPanel";
import { AdminPhase5BetaPanel } from "@/components/admin/AdminPhase5BetaPanel";
import { AdminPhase5ControlsPanel } from "@/components/admin/AdminPhase5ControlsPanel";
import { AdminPhase5FeedbackPanel } from "@/components/admin/AdminPhase5FeedbackPanel";
import { AdminPhase6ControlsPanel } from "@/components/admin/AdminPhase6ControlsPanel";
import { AdminPhase6OpsPanel } from "@/components/admin/AdminPhase6OpsPanel";
import { AdminFoundingMembersPanel } from "@/components/admin/AdminFoundingMembersPanel";
import { AdminPlatformOverview } from "@/components/admin/AdminPlatformOverview";
import { AdminSecurityHealthPanel } from "@/components/admin/AdminSecurityHealthPanel";
import { AdminAwardsPanel } from "@/components/admin/AdminAwardsPanel";
import { AdminSocialEconomyPanel } from "@/components/admin/AdminSocialEconomyPanel";
import { AdminCopyrightReviewPanel } from "@/components/admin/AdminCopyrightReviewPanel";
import { AdminSocialSafetyPanel } from "@/components/admin/AdminSocialSafetyPanel";
import { AdminUsersPanel } from "@/components/admin/AdminUsersPanel";
import { ConvexAppShell } from "@/components/providers/ConvexAppShell";
import { AdminInvitesPanel } from "@/components/admin/AdminInvitesPanel";
import { AdminKeyGate } from "@/components/admin/AdminKeyGate";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useAdminSession } from "@/hooks/useAdminSession";
import { getAdminSessionToken } from "@/lib/adminAuth";
import { formatGhs } from "@/lib/marketplace/catalog";
import { api } from "convex/_generated/api";
import type { Id } from "convex/_generated/dataModel";
import { useMutation, useQuery } from "convex/react";
import { Suspense, useMemo, useState } from "react";

const REVENUE_LABELS: Record<string, string> = {
  subscription: "Subscriptions",
  credits: "Credit packs",
  marketplace: "Marketplace",
  video: "Video",
};

function AdminInner() {
  const admin = useAdminSession();
  const adminCreds = useMemo(() => {
    const token = getAdminSessionToken();
    return token ? { adminSessionToken: token } : null;
  }, [admin.authorized, admin.ready]);

  const overview = useQuery(
    api.adminMarketplace.getAdminOverview,
    adminCreds ?? "skip"
  );
  const setPayoutStatus = useMutation(api.adminMarketplace.setPayoutStatus);
  const setListingStatus = useMutation(api.adminMarketplace.setListingStatus);
  const setListingFileReview = useMutation(api.adminMarketplace.setListingFileReview);
  const resolveListingReport = useMutation(api.adminMarketplace.resolveListingReport);
  const refundCases = useQuery(api.marketplaceRefundRequests.adminListRefundRequests, adminCreds ?? "skip");
  const reviewRefund = useMutation(api.marketplaceRefundRequests.adminReviewRefundRequest);
  const [refundNotes, setRefundNotes] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function run(key: string, fn: () => Promise<unknown>, ok: string) {
    setBusy(key);
    setError(null);
    setNotice(null);
    try {
      await fn();
      setNotice(ok);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(null);
    }
  }

  if (!admin.authorized) {
    return (
      <AdminKeyGate
        ready={admin.ready}
        authorized={admin.authorized}
        error={admin.error}
        pendingKey={admin.pendingKey}
        onPendingKeyChange={admin.setPendingKey}
        onSubmit={() => void admin.submitKey()}
        onAccountSignIn={() => void admin.submitAccountSignIn()}
        canUseAccountSignIn={admin.canUseAccountSignIn}
        accountSignInPending={admin.accountSignInPending}
        title="Admin dashboard"
      />
    );
  }

  if (!adminCreds) {
    return <p className="text-center text-muted">Session expired. Sign in again.</p>;
  }

  if (overview === undefined) {
    return <p className="text-center text-muted">Loading admin dashboard…</p>;
  }

  if (overview === null) {
    return (
      <p className="rounded-2xl border border-red-300 bg-red-50 p-6 text-center text-red-700">
        Unauthorized. Check your admin key.
      </p>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="page-title">Founder Command Centre</h1>
          <p className="mt-2 text-muted">
            Growth, Academy enrolment, financial performance and operational controls.
          </p>
        </div>
        <ButtonLink href="/insights/" variant="ghost">
          Platform analytics →
        </ButtonLink>
      </div>

      {notice && (
        <p className="rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800">{notice}</p>
      )}
      {error && (
        <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-700">{error}</p>
      )}

      <AdminPlatformOverview adminCreds={adminCreds} />
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Financial performance</h2>
        <p className="text-sm text-muted">Recent successful payments, not audited revenue or profit. Marketplace gross sales may include seller proceeds. This sample is not an all-time financial statement.</p>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border bg-card p-5">
          <div className="text-sm text-muted">Gross successful payments (sample)</div>
          <div className="text-2xl font-bold">{formatGhs(overview.revenue.totalRevenueGhs)}</div>
          <div className="mt-1 text-xs text-muted">
            {overview.revenue.successfulCount} successful / {overview.revenue.sampleSize} recent records (max 2,000)
          </div>
        </div>
        {Object.entries(overview.revenue.byType).map(([type, amount]) => (
          <div key={type} className="rounded-2xl border bg-card p-5">
            <div className="text-sm text-muted">{REVENUE_LABELS[type] ?? type}</div>
            <div className="text-2xl font-bold">{formatGhs(amount as number)}</div>
          </div>
        ))}
      </section>
      </section>

      <details className="rounded-2xl border bg-card p-4 sm:p-6">
        <summary className="cursor-pointer text-lg font-semibold">User management</summary>
        <div className="mt-5 space-y-6">
      <AdminUsersPanel
        adminCreds={adminCreds}
        onNotice={(msg) => setNotice(msg)}
        onError={(msg) => setError(msg || null)}
      />
        </div>
      </details>
      <details className="rounded-2xl border bg-card p-4 sm:p-6">
        <summary className="cursor-pointer text-lg font-semibold">SEO, platform operations and administrative controls</summary>
        <div className="mt-5 space-y-6">
      <GigaSeoAdminPanel adminCreds={adminCreds} />
      <AdminFoundingMembersPanel adminCreds={adminCreds} />

      <AdminInvitesPanel />

      <AdminPhase4ControlsPanel
        adminCreds={adminCreds}
        onNotice={(msg) => setNotice(msg)}
        onError={(msg) => setError(msg || null)}
      />

      <AdminPhase5ControlsPanel
        adminCreds={adminCreds}
        onNotice={(msg) => setNotice(msg)}
        onError={(msg) => setError(msg || null)}
      />

      <AdminPhase6ControlsPanel
        adminCreds={adminCreds}
        onNotice={(msg) => setNotice(msg)}
        onError={(msg) => setError(msg || null)}
      />

      <AdminPhase6OpsPanel adminCreds={adminCreds} />

      <AdminPhase5BetaPanel
        adminCreds={adminCreds}
        onNotice={(msg) => setNotice(msg)}
        onError={(msg) => setError(msg || null)}
      />

      <AdminPhase5FeedbackPanel
        adminCreds={adminCreds}
        onNotice={(msg) => setNotice(msg)}
        onError={(msg) => setError(msg || null)}
      />

      <AdminPhase5AnalyticsPanel adminCreds={adminCreds} />

      <AdminSecurityHealthPanel adminCreds={adminCreds} />
        </div>
      </details>
      <details className="rounded-2xl border bg-card p-4 sm:p-6">
        <summary className="cursor-pointer text-lg font-semibold">Marketplace, payouts and buyer protection</summary>
        <div className="mt-5 space-y-6">
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Pending payouts</h2>
          <span className="text-sm text-muted">
            {overview.payoutTotals.pendingCount} · {formatGhs(overview.payoutTotals.pendingGhs)}
          </span>
        </div>
        {overview.pendingPayouts.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-6 text-center text-muted">
            No pending payouts.
          </p>
        ) : (
          <div className="space-y-3">
            {overview.pendingPayouts.map(
              (p: NonNullable<typeof overview>["pendingPayouts"][number]) => (
                <article
                  key={p._id}
                  className="flex flex-col gap-3 rounded-2xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="font-medium">{p.creatorId}</div>
                    <div className="text-sm text-muted">
                      {formatGhs(p.amountGhs)} · {p.status}
                      {p.method ? ` · ${p.method}` : ""}
                      {p.note ? ` · ${p.note}` : ""}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      disabled={busy === p._id}
                      onClick={() =>
                        void run(
                          p._id,
                          () =>
                            setPayoutStatus({
                              ...adminCreds,
                              payoutId: p._id as Id<"creatorPayouts">,
                              status: "paid",
                            }),
                          "Payout marked paid."
                        )
                      }
                    >
                      Mark paid
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={busy === p._id}
                      onClick={() =>
                        void run(
                          p._id,
                          () =>
                            setPayoutStatus({
                              ...adminCreds,
                              payoutId: p._id as Id<"creatorPayouts">,
                              status: "failed",
                            }),
                          "Payout marked failed and balance refunded."
                        )
                      }
                    >
                      Mark failed
                    </Button>
                  </div>
                </article>
              )
            )}
          </div>
        )}
      </section>

      {overview.pendingFileReviews.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg font-semibold">PDF review queue</h2>
          <div className="space-y-3">
            {overview.pendingFileReviews.map(
              (item: NonNullable<typeof overview>["pendingFileReviews"][number]) => (
                <article
                  key={item._id}
                  className="flex flex-col gap-3 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="truncate font-medium">{item.title}</div>
                    <div className="text-sm text-muted">
                      {item.creatorId} · {item.fileName ?? "PDF"} · {item.status}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      disabled={busy === `file-${item._id}`}
                      onClick={() =>
                        void run(
                          `file-${item._id}`,
                          () =>
                            setListingFileReview({
                              ...adminCreds!,
                              listingId: item._id as Id<"marketplaceListings">,
                              status: "approved",
                            }),
                          "PDF approved."
                        )
                      }
                    >
                      Approve PDF
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={busy === `file-${item._id}`}
                      onClick={() =>
                        void run(
                          `file-${item._id}`,
                          () =>
                            setListingFileReview({
                              ...adminCreds!,
                              listingId: item._id as Id<"marketplaceListings">,
                              status: "rejected",
                            }),
                          "PDF rejected."
                        )
                      }
                    >
                      Reject PDF
                    </Button>
                  </div>
                </article>
              )
            )}
          </div>
        </section>
      )}

      {refundCases && refundCases.length > 0 ? (
        <section className="space-y-3 rounded-2xl border border-amber-200 bg-card p-4">
          <h2 className="text-lg font-semibold">Marketplace refund-review requests</h2>
          <p className="text-xs text-muted">
            These are verified paid digital purchase cases. Review Paystack transaction references
            manually; changing case status here DOES NOT issue, confirm or complete a refund.
          </p>
          {refundCases.map(item => (
            <article key={item._id} className="space-y-2 rounded-xl border border-border p-3">
              <p className="text-sm font-semibold">Case {item._id} · {item.status.replace(/_/g, " ")}</p>
              <p className="text-xs text-muted">Purchase reference: {item.paymentReference}</p>
              <p className="text-xs text-muted">Reason: {item.reason.replace(/_/g," ")}</p>
              <p className="whitespace-pre-wrap text-sm">{item.details}</p>
              {item.adminNote ? <p className="text-xs text-muted">Admin note: {item.adminNote}</p> : null}
              {item.status === "requested" || item.status === "in_review" ? (
                <>
                  <textarea aria-label={`Review note for ${item.paymentReference}`}
                    value={refundNotes[item._id] ?? ""}
                    onChange={e => setRefundNotes(v => ({...v, [item._id]: e.target.value}))}
                    placeholder="Review outcome, Paystack dashboard check, and next action"
                    rows={2} maxLength={800} className="w-full rounded-xl border p-2 text-sm"/>
                  <div className="flex flex-wrap gap-2">
                    {([["in_review","Mark reviewing"],["referred_to_paystack","Record Paystack follow-up"],["declined","Decline request"]] as const).map(([status,label]) => (
                      <Button key={status} size="sm" variant="secondary"
                        disabled={busy === item._id || (refundNotes[item._id] ?? "").trim().length < 8}
                        onClick={() => void run(item._id,
                          () => reviewRefund({
                            ...adminCreds!, requestId: item._id,
                            status, note: refundNotes[item._id] ?? "",
                          }),
                          "Review status saved. No refund was issued by this action."
                        )}>{label}</Button>
                    ))}
                  </div>
                </>
              ) : null}
            </article>
          ))}
        </section>
      ) : null}
      {overview.openReports.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg font-semibold">Listing reports</h2>
          <div className="space-y-3">
            {overview.openReports.map(
              (report: NonNullable<typeof overview>["openReports"][number]) => (
                <article
                  key={report._id}
                  className="flex flex-col gap-3 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="font-medium capitalize">{report.reason.replace(/_/g, " ")}</div>
                    <div className="text-sm text-muted">
                      Listing {report.listingId} · reporter {report.reporterId}
                    </div>
                    {report.details ? (
                      <p className="mt-1 text-sm text-muted">{report.details}</p>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={busy === report._id}
                      onClick={() =>
                        void run(
                          report._id,
                          () =>
                            resolveListingReport({
                              ...adminCreds!,
                              reportId: report._id as Id<"marketplaceListingReports">,
                              status: "dismissed",
                            }),
                          "Report dismissed."
                        )
                      }
                    >
                      Dismiss
                    </Button>
                    <Button
                      size="sm"
                      disabled={busy === report._id}
                      onClick={() =>
                        void run(
                          report._id,
                          () =>
                            resolveListingReport({
                              ...adminCreds!,
                              reportId: report._id as Id<"marketplaceListingReports">,
                              status: "reviewed",
                              archiveListing: true,
                            }),
                          "Report reviewed — listing archived."
                        )
                      }
                    >
                      Archive listing
                    </Button>
                  </div>
                </article>
              )
            )}
          </div>
        </section>
      )}

      <section>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-semibold">Listing moderation</h2>
          <span className="text-sm text-muted">
            {overview.listingStats.published} published · {overview.listingStats.draft} draft ·{" "}
            {overview.listingStats.archived} archived ·{" "}
            {overview.listingStats.pendingFileReview} PDFs pending review
          </span>
        </div>
        <div className="space-y-3">
          {overview.listings.map(
            (l: NonNullable<typeof overview>["listings"][number]) => (
              <article
                key={l._id}
                className="flex flex-col gap-3 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium">{l.title}</div>
                  <div className="text-sm text-muted">
                    {l.creatorId} · {formatGhs(l.priceGhs)} · {l.purchaseCount} sales · {l.status}
                    {l.hasFile ? "" : " · ⚠ no file"}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {l.status !== "archived" ? (
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={busy === l._id}
                      onClick={() =>
                        void run(
                          l._id,
                          () =>
                            setListingStatus({
                              ...adminCreds,
                              listingId: l._id as Id<"marketplaceListings">,
                              status: "archived",
                            }),
                          "Listing archived."
                        )
                      }
                    >
                      Archive
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      disabled={busy === l._id}
                      onClick={() =>
                        void run(
                          l._id,
                          () =>
                            setListingStatus({
                              ...adminCreds,
                              listingId: l._id as Id<"marketplaceListings">,
                              status: "published",
                            }),
                          "Listing re-published."
                        )
                      }
                    >
                      Publish
                    </Button>
                  )}
                </div>
              </article>
            )
          )}
        </div>
      </section>

        </div>
      </details>

      <details className="rounded-2xl border bg-card p-4 sm:p-6">
        <summary className="cursor-pointer text-lg font-semibold">GigaSocial, safety, creator economy and awards</summary>
        <div className="mt-5 space-y-6">
      <AdminCopyrightReviewPanel />
      <AdminSocialSafetyPanel adminSessionToken={adminCreds.adminSessionToken} />

      <AdminSocialEconomyPanel
        adminCreds={adminCreds}
        onNotice={(msg) => setNotice(msg)}
        onError={(msg) => setError(msg || null)}
      />

      {adminCreds.adminSessionToken ? (
        <AdminAwardsPanel adminSessionToken={adminCreds.adminSessionToken} />
      ) : null}
        </div>
      </details>
    </div>
  );
}

export function AdminDashboardClient() {
  return (
    <ConvexAppShell>
      <Suspense fallback={<p className="text-center text-muted">Loading…</p>}>
        <AdminInner />
      </Suspense>
    </ConvexAppShell>
  );
}
