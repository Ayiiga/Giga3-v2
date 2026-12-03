"use client";

import { useMutation, useQuery } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import Link from "next/link";
import { useState } from "react";
import { api } from "convex/_generated/api";
import { getSessionToken } from "@/lib/auth";
import { Button } from "@/components/ui/Button";

const time = new Intl.DateTimeFormat("en-GH", {
  timeZone: "Africa/Accra",
  dateStyle: "medium",
  timeStyle: "short",
});

export function FrontDeskDemoPanel() {
  const [sessionToken] = useState(() => getSessionToken());
  const calendar = useQuery(api.frontDeskDemo.getCalendar, sessionToken ? { sessionToken } : {});
  const propose = useMutation(api.frontDeskDemo.propose);
  const confirm = useMutation(api.frontDeskDemo.confirm);
  const discard = useMutation(api.frontDeskDemo.discardProposal);
  const [startsAt, setStartsAt] = useState("");
  const [existingId, setExistingId] = useState("");
  const [proposal, setProposal] = useState<FunctionReturnType<typeof api.frontDeskDemo.propose>>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  if (!calendar?.enabled) return null;

  async function perform(action: () => Promise<void>) {
    setBusy(true);
    setMessage("");
    try {
      await action();
    } catch {
      setMessage("The demo calendar could not complete that action. Check your selection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="front-desk-demo-title" className="space-y-4 rounded-2xl border border-border p-4 sm:p-6">
      <h2 id="front-desk-demo-title" className="text-xl font-bold">Giga3Front Desk</h2>
      <p className="text-sm text-muted">
        Demo calendar for Accra Tailoring Studio. Fitting appointments use Ghana time (GMT).
        This calendar is private to your account. Demo bookings carry no charge.
      </p>
      {!calendar.signedIn || !sessionToken ? (
        <Link className="font-semibold text-accent underline" href="/chat/login/">Sign in to try the demo</Link>
      ) : proposal ? (
        <div className="space-y-3">
          <p className="font-semibold">Review this demo appointment</p>
          {proposal.previousStartsAt !== undefined && <p>Current time: {time.format(proposal.previousStartsAt)}</p>}
          <p>{proposal.startsAt === undefined ? "Cancel the appointment above." : `Fitting appointment: ${time.format(proposal.startsAt)}`}</p>
          <div className="flex flex-wrap gap-2">
            <Button disabled={busy} onClick={() => void perform(async () => {
              await confirm({ sessionToken, calendarId: proposal.calendarId, revision: proposal.revision });
              setMessage(proposal.startsAt === undefined ? "Demo appointment cancelled." : "Demo appointment confirmed.");
              setProposal(undefined);
              setExistingId("");
              setStartsAt("");
            })}>Confirm {proposal.startsAt === undefined ? "cancellation" : "demo appointment"}</Button>
            <Button variant="secondary" disabled={busy} onClick={() => void perform(async () => {
              await discard({ sessionToken, calendarId: proposal.calendarId, revision: proposal.revision });
              setProposal(undefined);
            })}>Change selection</Button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <label className="block text-sm font-medium">
            Demo appointment
            <select className="mt-1 block w-full rounded border border-border p-2" value={existingId} onChange={event => setExistingId(event.target.value)} disabled={busy}>
              <option value="">New appointment</option>
              {calendar.bookings.map(booking => <option key={booking.id} value={booking.id}>{time.format(booking.startsAt)}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Available times (GMT)
            <select className="mt-1 block w-full rounded border border-border p-2" value={startsAt} onChange={event => setStartsAt(event.target.value)} disabled={busy}>
              <option value="">Choose an available time</option>
              {calendar.available.map(slot => <option key={slot} value={slot}>{time.format(slot)}</option>)}
            </select>
          </label>
          <div className="flex flex-wrap gap-2">
            <Button disabled={busy || !startsAt} onClick={() => void perform(async () => {
              setProposal(await propose({ sessionToken, startsAt: Number(startsAt), ...(existingId ? { bookingId: Number(existingId) } : {}) }));
            })}>{existingId ? "Review reschedule" : "Review booking"}</Button>
            {existingId && <Button variant="secondary" disabled={busy} onClick={() => void perform(async () => {
              setProposal(await propose({ sessionToken, bookingId: Number(existingId) }));
            })}>Review cancellation</Button>}
          </div>
        </div>
      )}
      <p role="status">{message}</p>
    </section>
  );
}
