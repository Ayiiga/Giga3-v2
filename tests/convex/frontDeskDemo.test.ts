/** @vitest-environment edge-runtime */
/// <reference types="vite/client" />

import { convexTest } from "convex-test";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import schema from "../../convex/schema";
import { api } from "../../convex/_generated/api";
import { createSessionToken } from "../../convex/sessionAuth";

const modules = import.meta.glob("../../convex/**/*.*s");

beforeEach(() => {
  vi.stubEnv("SESSION_SIGNING_SECRET", "front-desk-demo-test-secret");
  vi.stubEnv("GIGA3_FRONT_DESK_DEMO", "true");
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

async function setup() {
  const t = convexTest(schema, modules);
  const owner = { sessionToken: await createSessionToken("owner@example.com") };
  const other = { sessionToken: await createSessionToken("other@example.com") };
  const calendar = await t.query(api.frontDeskDemo.getCalendar, owner);
  if (!calendar.enabled || !calendar.signedIn) throw new Error("Expected demo calendar");
  const [first, second] = calendar.available;
  return { t, owner, other, first, second };
}

it("keeps the demo disabled without its server flag", async () => {
  const { t, owner, first } = await setup();
  vi.stubEnv("GIGA3_FRONT_DESK_DEMO", undefined);
  expect(await t.query(api.frontDeskDemo.getCalendar, owner)).toEqual({ enabled: false });
  await expect(t.mutation(api.frontDeskDemo.propose, { ...owner, startsAt: first })).rejects.toThrow("unavailable");
});

it("rejects stale and foreign confirmations and replays a confirmation without duplicate bookings", async () => {
  const { t, owner, other, first, second } = await setup();
  const initial = await t.mutation(api.frontDeskDemo.propose, { ...owner, startsAt: first });
  const revised = await t.mutation(api.frontDeskDemo.propose, { ...owner, startsAt: second });
  const previous = { calendarId: initial.calendarId, revision: initial.revision };
  const current = { calendarId: revised.calendarId, revision: revised.revision };
  await expect(t.mutation(api.frontDeskDemo.confirm, { ...owner, ...previous })).rejects.toThrow("no longer current");
  await expect(t.mutation(api.frontDeskDemo.confirm, { ...other, ...current })).rejects.toThrow("no longer current");
  await expect(t.mutation(api.frontDeskDemo.confirm, { sessionToken: "", ...current })).rejects.toThrow();
  await t.mutation(api.frontDeskDemo.confirm, { ...owner, ...current });
  await t.mutation(api.frontDeskDemo.confirm, { ...owner, ...current });
  expect(await t.query(api.frontDeskDemo.getCalendar, owner)).toMatchObject({
    bookings: [{ startsAt: second }],
  });
  expect(await t.query(api.frontDeskDemo.getCalendar, other)).toMatchObject({ bookings: [] });
  await expect(t.mutation(api.frontDeskDemo.propose, { ...owner, startsAt: second })).rejects.toThrow("unavailable");
});

it("reschedules and cancels only after a current confirmation", async () => {
  const { t, owner, first, second } = await setup();
  const review = await t.mutation(api.frontDeskDemo.propose, { ...owner, startsAt: first });
  await t.mutation(api.frontDeskDemo.confirm, { ...owner, calendarId: review.calendarId, revision: review.revision });
  const move = await t.mutation(api.frontDeskDemo.propose, { ...owner, bookingId: review.revision, startsAt: second });
  expect(move.previousStartsAt).toBe(first);
  expect(await t.query(api.frontDeskDemo.getCalendar, owner)).toMatchObject({ bookings: [{ startsAt: first }] });
  await t.mutation(api.frontDeskDemo.confirm, { ...owner, calendarId: move.calendarId, revision: move.revision });
  expect(await t.query(api.frontDeskDemo.getCalendar, owner)).toMatchObject({ bookings: [{ startsAt: second }] });
  const cancel = await t.mutation(api.frontDeskDemo.propose, { ...owner, bookingId: review.revision });
  const confirmation = { ...owner, calendarId: cancel.calendarId, revision: cancel.revision };
  await t.mutation(api.frontDeskDemo.discardProposal, confirmation);
  await expect(t.mutation(api.frontDeskDemo.confirm, confirmation)).rejects.toThrow("no longer current");
  const newCancel = await t.mutation(api.frontDeskDemo.propose, { ...owner, bookingId: review.revision });
  await t.mutation(api.frontDeskDemo.confirm, { ...owner, calendarId: newCancel.calendarId, revision: newCancel.revision });
  expect(await t.query(api.frontDeskDemo.getCalendar, owner)).toMatchObject({ bookings: [] });
});

it("honors an unexpired proposal across Ghana midnight", async () => {
  const now = vi.spyOn(Date, "now").mockReturnValue(Date.parse("2026-12-06T23:59:00Z"));
  const { t, owner, first } = await setup();
  expect(first).toBe(Date.parse("2026-12-07T10:00:00Z"));

  const proposal = await t.mutation(api.frontDeskDemo.propose, { ...owner, startsAt: first });
  now.mockReturnValue(Date.parse("2026-12-07T00:01:00Z"));
  const confirmation = { ...owner, calendarId: proposal.calendarId, revision: proposal.revision };

  await expect(t.mutation(api.frontDeskDemo.confirm, confirmation)).resolves.toEqual({ confirmed: true });
  expect(await t.query(api.frontDeskDemo.getCalendar, owner)).toMatchObject({
    bookings: [{ startsAt: first }],
  });
});
