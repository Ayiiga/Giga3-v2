"use client";

import { useMemo, useState } from "react";
import { useAction, useMutation, useQuery } from "convex/react";
import { api } from "convex/_generated/api";
import { getSessionToken } from "@/lib/auth";
import { rememberPostLoginPath } from "@/lib/auth/safePostLoginPath";
import { Button } from "@/components/ui/Button";
import { LoadingState } from "@/components/ui/LoadingState";
import { ConvexAppShell } from "@/components/providers/ConvexAppShell";
import { ApplicantAwardStats, AwardsPaymentReceipts } from "./AwardsPrivatePanels";
import {
  candidateSharePath,
  TIP_DISCLAIMER,
} from "@/lib/gigasocial/awards/constants";

function CandidateInner() {
  const params = useMemo(() => {
    if (typeof window === "undefined") return { code: "", token: "" };
    const sp = new URLSearchParams(window.location.search);
    return {
      code: (sp.get("code") || "").trim().toUpperCase(),
      token: (sp.get("t") || "").trim(),
    };
  }, []);

  const sessionToken = useMemo(() => getSessionToken(), []);
  const candidate = useQuery(api.gigaSocialAwards.getPublicCandidate, {
    displayCode: params.code || undefined,
    shareToken: params.token || undefined,
  });
  const castVote = useMutation(api.gigaSocialAwards.castVote);
  const sendCreatorGift = useMutation(api.gigaSocialEconomy.sendCreatorGift);
  const checkout = useAction(api.paystack.initializeAwardsPayment);
  const cashConfig = useQuery(api.gigaSocialAwardsCommerce.capabilities, {});
  const claimReferral = useMutation(api.gigaSocialAwardsGrowth.claimReferral);
  const activeCandidateId = candidate && !candidate.unavailable ? candidate.candidateId : undefined;
  const votingState = useQuery(api.gigaSocialAwardsCommerce.myVotingState, sessionToken && activeCandidateId ? { sessionToken, candidateId: activeCandidateId } : "skip");
  const [quantity, setQuantity] = useState(1);
  const [fundAmount, setFundAmount] = useState(5);
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  if (!params.code && !params.token) {
    return (
      <p className="text-sm text-muted">
        Add a candidate code to the URL, for example{" "}
        <code className="text-xs">?code=GSA-2026-00001</code>.
      </p>
    );
  }

  if (candidate === undefined) return <LoadingState label="Loading candidate…" />;
  if (!candidate) {
    return <p className="text-sm text-muted">Candidate not found.</p>;
  }
  if (candidate.unavailable) {
    return <p className="text-sm text-muted">{candidate.reason}</p>;
  }

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${candidateSharePath({
          displayCode: candidate.displayCode,
          shareToken: candidate.shareToken,
        })}`
      : candidateSharePath({
          displayCode: candidate.displayCode,
          shareToken: candidate.shareToken,
        });

  const onSupport = async (credits: number) => {
    if (!sessionToken) {
      setMsg("Sign in to support this creator with GigaSocial credits.");
      return;
    }
    if (!candidate || candidate.unavailable || !candidate.supportCreatorUserId) return;
    setBusy(true);
    setMsg(null);
    try {
      await sendCreatorGift({
        sessionToken,
        creatorId: candidate.supportCreatorUserId,
        giftType: "awards_candidate_support",
        credits,
        message: "Support from GigaSocial Awards",
      });
      setMsg("Your creator support was sent. Thank you!");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Could not send creator support.");
    } finally {
      setBusy(false);
    }
  };

  const onVote = async () => {
    if (!sessionToken) {
      setMsg("Sign in to cast your free vote.");
      return;
    }
    setBusy(true);
    setMsg(null);
    try {
      await castVote({ sessionToken, candidateId: candidate.candidateId });
      setMsg("Vote recorded. Thank you.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Could not record vote.");
    } finally {
      setBusy(false);
    }
  };

  const onCheckout = async (kind: "vote" | "fund") => {
    if (!sessionToken || !accepted) { setMsg("Sign in and accept the published voting and funding rules first."); return; }
    setBusy(true); setMsg(null);
    try {
      const payment = await checkout({ sessionToken, candidateId: candidate.candidateId, kind, quantity: kind === "vote" ? quantity : 1, amountGhs: kind === "fund" ? fundAmount : undefined, acceptRules: true });
      window.location.assign(payment.authorizationUrl);
    } catch (e) { setMsg(e instanceof Error ? e.message : "Checkout unavailable."); setBusy(false); }
  };

  return (
    <article className="space-y-4">
      <header className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">
          {candidate.displayCode}
        </p>
        <h1 className="text-2xl font-semibold text-foreground">{candidate.displayName}</h1>
        <p className="text-sm text-muted">
          {candidate.category.name} · {candidate.season.title}
        </p>
        {candidate.verifiedCreator ? (
          <p className="text-xs text-emerald-700">Verified creator profile</p>
        ) : null}
      </header>

      <p className="text-sm leading-relaxed text-foreground">{candidate.biography}</p>

      {candidate.portfolioLinks.length ? (
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {candidate.portfolioLinks.map((href) => (
            <li key={href}>
              <a
                href={href}
                className="text-accent underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                {href}
              </a>
            </li>
          ))}
        </ul>
      ) : null}

      <section className="rounded-2xl border border-border p-4">
        <h2 className="text-sm font-semibold">Scoring criteria</h2>
        <p className="mt-1 text-sm text-muted">
          {candidate.scoringCriteria.peoplesChoice
            ? "People’s Choice: public voting only (100%)."
            : `Public voting ${candidate.scoringCriteria.publicVoteWeight}% · Judging ${candidate.scoringCriteria.judgingWeight}% · Category assessment ${candidate.scoringCriteria.assessmentWeight}%.`}
        </p>
        {candidate.votingClosesAt ? (
          <p className="mt-2 text-xs text-muted">
            Voting closes {new Date(candidate.votingClosesAt).toLocaleString()}
          </p>
        ) : null}
        <p className="mt-2 text-xs text-muted">Detailed vote totals and revenue are private to the applicant and authorised administrators.</p>
        <Button
          type="button"
          className="mt-3 min-h-11"
          disabled={!candidate.votingOpen || busy || votingState?.freeVoteUsed || votingState?.isOwner}
          onClick={() => void onVote()}
        >
          {candidate.votingOpen ? (votingState?.freeVoteUsed ? "Free vote used" : busy ? "Recording…" : "Cast free vote") : "Voting closed"}
        </Button>
        {msg ? <p className="mt-2 text-sm text-muted">{msg}</p> : null}
      </section>

      {candidate.season.rulesVersion === 2 ? <section className="space-y-3 rounded-2xl border border-border p-4">
        <h2 className="font-semibold">Voting and Awards Fund</h2>
        <p className="text-sm">One free vote per person, per category, per season. After using it, additional votes cost GH₵1 each. Free and paid votes count equally in the published public-voting component.</p>
        <a className="text-sm underline" href="/gigasocial/awards/#voting-rules">Read voting, funding, eligibility and refund rules</a>
        <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} className="mt-1" />I accept the published rules. Awards Fund contributions generate no votes; payments do not guarantee prizes.</label>
        <label className="block text-sm">Additional votes<input aria-label="Additional votes" type="number" min={1} max={1000} step={1} value={quantity} onChange={e => setQuantity(Number(e.target.value))} className="input-surface ml-2 w-24" /></label>
        <Button disabled={busy || !cashConfig?.liveCheckoutConfigured || !accepted || !candidate.votingOpen || !votingState?.freeVoteUsed || votingState?.isOwner || !Number.isInteger(quantity) || quantity < 1 || quantity > 1000} onClick={() => void onCheckout("vote")}>Pay GH₵{quantity} for {quantity} additional vote{quantity === 1 ? "" : "s"}</Button>
        <p className="text-sm">Net paid-vote receipts and explicitly labelled cash contributions support the awards fund after fees and refunds. They are separate from creator tips.</p>
        <label className="block text-sm">Optional contribution (GH₵)<input aria-label="Awards Fund contribution" type="number" min={1} max={10000} step="0.01" value={fundAmount} onChange={e => setFundAmount(Number(e.target.value))} className="input-surface ml-2 w-24" /></label>
        <Button variant="outline" disabled={busy || !cashConfig?.liveCheckoutConfigured || !sessionToken || !accepted || !candidate.votingOpen || !Number.isFinite(fundAmount) || fundAmount < 1 || fundAmount > 10000} onClick={() => void onCheckout("fund")}>Support the Awards Fund — GH₵{fundAmount}</Button>
        {cashConfig && !cashConfig.liveCheckoutConfigured ? <p className="text-sm">Cash checkout is temporarily unavailable. Your initial free vote remains available.</p> : null}
        {!votingState?.isOwner ? <div className="border-t border-border pt-3"><p className="text-sm">New to Giga3 AI? You may attribute your registration to this creator, then complete an AI conversation or learning assessment on two separate days within seven days of joining. One referral attribution per new person.</p><Button className="mt-2" variant="outline" disabled={busy || !sessionToken} onClick={async () => { if (!sessionToken) return; setBusy(true); try { await claimReferral({ sessionToken, candidateId: candidate.candidateId }); setMsg("Referral accepted. Complete the qualifying activities to count toward this creator’s progress."); } catch (e) { setMsg(e instanceof Error ? e.message : "Referral could not be accepted."); } finally { setBusy(false); } }}>Accept this creator’s referral</Button></div> : null}
        {msg ? <p role="status" className="text-sm">{msg}</p> : null}
      </section> : null}
      {sessionToken && votingState?.isOwner ? <ApplicantAwardStats sessionToken={sessionToken} candidateId={candidate.candidateId} /> : null}
      {sessionToken ? <AwardsPaymentReceipts sessionToken={sessionToken} /> : <p className="text-sm"><a href="/chat/login/" rel="nofollow" className="underline" onClick={() => rememberPostLoginPath(candidateSharePath({ displayCode: candidate.displayCode, shareToken: candidate.shareToken }))}>Sign in or create an account</a> to vote, accept a referral or view your own receipts. You’ll return to this candidate after signing in.</p>}

      <section className="rounded-2xl border border-border p-4">
        <h2 className="text-sm font-semibold">Share</h2>
        <p className="mt-1 break-all text-xs text-muted">{shareUrl}</p>
        <Button
          type="button"
          size="sm"
          className="mt-2"
          onClick={() => void navigator.clipboard?.writeText(shareUrl)}
        >
          Copy voting link
        </Button>
      </section>

      {candidate.tipsEnabled ? (
        <section className="rounded-2xl border border-border p-4">
          <h2 className="text-sm font-semibold">Support the creator</h2>
          <p className="mt-1 text-xs text-muted">{TIP_DISCLAIMER}</p>
          <p className="mt-2 text-sm text-muted">
            Send voluntary support using GigaSocial credits. This is not a cash/Paystack tip; creator crediting follows the existing Gifts policy. Support never affects votes, rankings or judging.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[10, 25, 50].map((credits) => (
              <Button
                key={credits}
                type="button"
                size="sm"
                disabled={busy || !candidate.supportCreatorUserId}
                onClick={() => void onSupport(credits)}
              >
                {busy ? "Sending…" : `Send ${credits} credits`}
              </Button>
            ))}
          </div>
          {msg ? <p className="mt-2 text-sm text-muted">{msg}</p> : null}
        </section>
      ) : (
        <p className="text-xs text-muted">Creator tips are not enabled for this season.</p>
      )}

      <p className="text-xs text-muted">{candidate.operatorDisclosure}</p>
    </article>
  );
}

export function AwardsCandidateClient() {
  return (
    <ConvexAppShell>
      <CandidateInner />
    </ConvexAppShell>
  );
}
