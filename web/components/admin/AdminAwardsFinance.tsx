"use client";
import { useAction, useMutation, usePaginatedQuery, useQuery } from "convex/react";
import { api } from "convex/_generated/api";
import type { Id } from "convex/_generated/dataModel";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function AdminAwardsFinance({ adminSessionToken, seasonId, draft, rulesVersion }: { adminSessionToken: string; seasonId: Id<"awardsSeasons">; draft: boolean; rulesVersion: number }) {
  const creds = { adminSessionToken };
  const data = useQuery(api.gigaSocialAwardsCommerce.adminLedger, { ...creds, seasonId });
  const receipts = usePaginatedQuery(api.gigaSocialAwardsCommerce.adminReceipts, { ...creds, seasonId }, { initialNumItems: 25 });
  const adopt = useMutation(api.gigaSocialAwardsAdmin.adoptGrowthVotingRules);
  const refund = useAction(api.paystack.refundAwardsPayment);
  const verify = useAction(api.paystack.verifyAwardsReceiptAsAdmin);
  const review = useMutation(api.gigaSocialAwardsGrowth.reviewReferral);
  const assess = useMutation(api.gigaSocialAwardsAdmin.submitAssessmentScore);
  const [scores, setScores] = useState<Record<string, string>>({ quality: "", originality: "", impact: "", consistency: "" });
  const validScores = Object.values(scores).every(value => value.trim() !== "" && Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 100);
  const [selected, setSelected] = useState<Id<"awardsCandidates"> | null>(null);
  const referrals = useQuery(api.gigaSocialAwardsGrowth.listReferralReviews, selected ? { ...creds, candidateId: selected } : "skip");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState("");
  const [reviewNote, setReviewNote] = useState("");
  const money = (value = 0) => `GH₵${(value / 100).toFixed(2)}`;
  async function run(fn: () => Promise<unknown>) { setBusy(true); try { const result = await fn(); setMessage(result && typeof result === "object" && "status" in result ? `Provider status: ${String(result.status)}. Only processed refunds reverse votes; pending or needs-attention cases require follow-up.` : "Record saved."); } catch (e) { setMessage(e instanceof Error ? e.message : "Request failed."); } finally { setBusy(false); } }
  return <section className="space-y-3 rounded-xl border border-violet-200 p-4">
    <h3 className="font-semibold">Private awards finance and growth</h3>
    {draft ? <Button disabled={busy} onClick={() => void run(() => adopt({ ...creds, seasonId, confirm: true }))}>Apply GH₵1 voting and growth rules to this draft</Button> : null}
    <p className="text-sm">Gross receipts: {money(data?.values.grossPesewas)} · Verified processing fees: {money(data?.values.feePesewas)} · Confirmed refunds: {money(data?.values.refundedPesewas)}</p>
    <p className="text-sm">Net receipts with verified fees: {money(data?.values.knownNetPesewas)} · Payments awaiting fee verification: {money(data?.values.unverifiedFeeGrossPesewas)} · Refund liability: {money(data?.values.refundLiabilityPesewas)}</p>
    <p className="text-xs text-muted">Receipts are not a bank balance or confirmation of available prize funding. Prize payouts and sponsor commitments must be reconciled separately. Creator-tip balances are not included.</p>
    <p className="font-semibold">Verified new active users: {data?.values.qualifiedReferrals ?? 0} / 20,000</p>
    <fieldset className="grid gap-2 rounded-lg border border-border p-3 sm:grid-cols-2"><legend className="text-sm font-semibold">Assessment rubric — administrator enters actual scores (0–100)</legend>{Object.entries(scores).map(([key, value]) => <label key={key} className="text-sm capitalize">{key}<input type="number" min={0} max={100} className="input-surface ml-2 w-20" value={value} onChange={e => setScores(old => ({ ...old, [key]: e.target.value }))} /></label>)}</fieldset>
    <div className="space-y-2">{data?.candidates.filter(c => c.status !== "withdrawn" && c.status !== "disqualified").map(c => <div key={c.candidateId} className="flex flex-wrap items-center gap-2 text-sm"><span>{c.displayName}:</span>{([['qualification', 5], ['semi_final', 25]] as const).map(([stage, threshold]) => <Button key={stage} size="sm" variant="outline" disabled={busy || !validScores || (rulesVersion === 2 && (c.growth.qualifiedReferrals ?? 0) < threshold)} onClick={() => void run(() => assess({ ...creds, candidateId: c.candidateId, assessorUserId: "administrator", stage, scoresJson: JSON.stringify(Object.fromEntries(Object.entries(scores).map(([key, value]) => [key, Number(value)]))) }))}>{stage === "qualification" ? "Record qualification assessment" : "Record semi-final assessment"}</Button>)}</div>)}</div>
    <ul className="space-y-2">{data?.candidates.map(c => <li key={c.candidateId} className="rounded-lg border border-border p-3 text-sm"><p>{c.displayName} · Free votes: {c.totalVotes - (c.values.paidVotes ?? 0)} · Paid votes: {c.values.paidVotes ?? 0} · Total: {c.totalVotes} · Verified referrals: {c.growth.qualifiedReferrals ?? 0}</p><Button size="sm" variant="outline" onClick={() => setSelected(c.candidateId)}>Review referrals</Button></li>)}</ul>
    {selected ? <div className="space-y-2"><label className="block text-sm">Referral review reason<input className="input-surface mt-1 w-full" value={reviewNote} onChange={e => setReviewNote(e.target.value)} /></label>{referrals?.map(r => <div key={r._id} className="break-all border-t border-border pt-2 text-sm">{r.referredUserId} · {r.qualifiedAt ? "Activity qualified" : "Awaiting activity"} · {r.revoked ? "Revoked" : "Active"}<Button size="sm" variant="outline" disabled={busy || reviewNote.trim().length < 5} onClick={() => void run(() => review({ ...creds, referralId: r._id, revoked: !r.revoked, note: reviewNote }))}>{r.revoked ? "Restore after review" : "Revoke after review"}</Button></div>)}</div> : null}
    <h4 className="font-semibold">Private payment receipts</h4>
    <ul className="space-y-2 text-sm">{receipts.results.map(r => <li key={r.reference} className="break-all border-t border-border pt-2">{r.reference} · {r.payerUserId} · {r.kind} · {r.quantity} votes · GH₵{r.amountGhs.toFixed(2)} · Refunded: GH₵{r.refundedGhs.toFixed(2)} · {r.status.replaceAll("_", " ")}<Button size="sm" variant="outline" onClick={() => setReference(r.reference)}>Select for refund review</Button></li>)}</ul>
    {receipts.status === "CanLoadMore" ? <Button variant="outline" onClick={() => receipts.loadMore(25)}>More receipts</Button> : null}
    <label className="block text-sm">Payment reference for full refund / status check<input className="input-surface mt-1 w-full" value={reference} onChange={e => setReference(e.target.value)} /></label>
    <Button variant="outline" disabled={busy || !reference.trim()} onClick={() => void run(() => verify({ ...creds, reference: reference.trim() }))}>Verify payment and refresh fees</Button>
    <Button disabled={busy || !reference.trim()} onClick={() => { if (window.confirm("Initiate or check a full refund for this payment? A processed refund removes its paid votes.")) void run(() => refund({ ...creds, reference: reference.trim(), confirm: true })); }}>Refund / check refund status</Button>
    {message ? <p role="status" className="text-sm">{message}</p> : null}
  </section>;
}
