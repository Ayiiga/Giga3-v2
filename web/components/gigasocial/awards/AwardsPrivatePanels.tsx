"use client";
import { useAction, useQuery } from "convex/react";
import { api } from "convex/_generated/api";
import type { Id } from "convex/_generated/dataModel";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

const money = (pesewas = 0) => `GH₵${(pesewas / 100).toFixed(2)}`;
export function AwardsApplicantLinks({ sessionToken }: { sessionToken: string }) {
  const rows = useQuery(api.gigaSocialAwardsCommerce.myCandidates, { sessionToken });
  return rows?.length ? <section className="rounded-xl border border-border p-4"><h2 className="font-semibold">Your applicant dashboards</h2><ul>{rows.map(row => <li key={row.displayCode} className="mt-3"><details><summary className="cursor-pointer font-semibold">{row.displayName} · {row.displayCode} · {row.status}</summary><ApplicantAwardStats sessionToken={sessionToken} candidateId={row.candidateId} /></details><a className="text-sm underline" href={`/gigasocial/awards/candidate/?code=${encodeURIComponent(row.displayCode)}`}>Public candidate page</a></li>)}</ul></section> : null;
}
export function ApplicantAwardStats({ sessionToken, candidateId }: { sessionToken: string; candidateId: Id<"awardsCandidates"> }) {
  const stats = useQuery(api.gigaSocialAwardsCommerce.myCandidateStats, { sessionToken, candidateId });
  if (!stats) return <p>Loading your private totals…</p>;
  const stage = stats.verifiedReferrals >= 100 ? "Final assessment eligible" : stats.verifiedReferrals >= 25 ? "Semi-final assessment eligible" : stats.verifiedReferrals >= 5 ? "Qualified for assessment" : "Entry";
  return <section className="rounded-xl border border-violet-200 bg-violet-50 p-4 text-violet-950">
    <h2 className="font-semibold">Your private applicant dashboard</h2>
    <p className="mt-2">Free votes: {stats.freeVotes} · Paid votes: {stats.paidVotes} · Total: {stats.totalVotes}</p>
    <p>Attributed gross receipts: {money(stats.values.grossPesewas)} · Recorded fees: {money(stats.values.feePesewas)} · Refunds: {money(stats.values.refundedPesewas)}</p>
    <p>Payments pending: {stats.values.pendingOrders ?? 0} · Refund review: {money(stats.values.refundLiabilityPesewas)}</p>
    {stats.rulesVersion === 2 ? <><p className="mt-2">Verified new active referrals: {stats.verifiedReferrals} · {stage}</p><p className="text-sm">Assessment thresholds: 5 → 25 → 100. Eligibility does not guarantee advancement.</p></> : <p className="text-sm">This season retains its previously published eligibility rules.</p>}
    <p className="text-sm">You cannot view competitors’ private totals or voter payment details.</p>
    <a className="underline" href="/contact/">Request eligibility or payment review</a>
  </section>;
}

export function AwardsPaymentReceipts({ sessionToken }: { sessionToken: string }) {
  const receipts = useQuery(api.gigaSocialAwardsCommerce.myReceipts, { sessionToken });
  const reconcile = useAction(api.paystack.reconcilePayment);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState("");
  return <section className="rounded-xl border border-border p-4">
    <h2 className="font-semibold">Your awards payment receipts</h2>
    <p className="text-sm text-muted">Your 50 most recent payments. These receipts are private to your account.</p>
    {receipts?.length === 0 ? <p className="mt-2 text-sm">No awards payments yet.</p> : null}
    <ul className="mt-2 space-y-3">{receipts?.map(r => <li key={r.reference} className="break-all rounded-lg border border-border p-3 text-sm">
      <p>{r.kind === "vote" ? `${r.quantity} purchased votes` : "Awards Fund contribution"} · GH₵{r.amountGhs.toFixed(2)} · Refunded: GH₵{r.refundedGhs.toFixed(2)} · {r.status.replaceAll("_", " ")}</p>
      <p>{r.reference}</p>
      {r.status === "pending" || r.status === "failed" ? <Button size="sm" disabled={Boolean(busy)} onClick={async () => {
        setBusy(r.reference); try { await reconcile({ sessionToken, reference: r.reference }); setMessage("Payment checked. Your receipt status will update."); } catch (e) { setMessage(e instanceof Error ? e.message : "Could not verify payment."); } finally { setBusy(""); }
      }}>Check payment</Button> : null}
    </li>)}</ul>
    {message ? <p role="status" className="mt-2 text-sm">{message}</p> : null}
    <a href="/contact/" className="text-sm underline">Request payment or refund review</a>
  </section>;
}
