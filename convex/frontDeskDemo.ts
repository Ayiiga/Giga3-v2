import { v } from "convex/values";
import { mutation, query, type QueryCtx } from "./_generated/server";
import { requireSession, tryRequireSession } from "./auth";

const dayMs = 86_400_000;
const hourMs = 3_600_000;
const sessionArgs = { sessionToken: v.string() };

function enabled() {
  return process.env.GIGA3_FRONT_DESK_DEMO === "true";
}

function listSlots(now: number) {
  const midnight = Math.floor(now / dayMs) * dayMs;
  return Array.from({ length: 7 }, (_, index) => midnight + (index + 1) * dayMs)
    .filter(day => ![0, 6].includes(new Date(day).getUTCDay()))
    .flatMap(day => [10, 14].map(hour => day + hour * hourMs));
}

function findCalendar(ctx: QueryCtx, owner: string) {
  return ctx.db.query("frontDeskDemoCalendars").withIndex("by_owner", q => q.eq("owner", owner)).unique();
}

async function authorizedCalendar(ctx: QueryCtx, sessionToken: string) {
  if (!enabled()) throw new Error("Giga3Front Desk demo is unavailable.");
  const owner = await requireSession(sessionToken, ctx);
  return { owner, calendar: await findCalendar(ctx, owner) };
}

export const getCalendar = query({
  args: { sessionToken: v.optional(v.string()) },
  handler: async (ctx, { sessionToken }) => {
    if (!enabled()) return { enabled: false } as const;
    const owner = await tryRequireSession(sessionToken, ctx);
    if (!owner) return { enabled: true, signedIn: false } as const;
    const calendar = await findCalendar(ctx, owner);
    const now = Date.now();
    const bookings = (calendar?.bookings ?? []).filter(booking => booking.startsAt > now);
    return {
      enabled: true,
      signedIn: true,
      bookings,
      available: listSlots(now).filter(slot => !bookings.some(booking => booking.startsAt === slot)),
    } as const;
  },
});

export const propose = mutation({
  args: {
    ...sessionArgs,
    startsAt: v.optional(v.number()),
    bookingId: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { owner, calendar } = await authorizedCalendar(ctx, args.sessionToken);
    const now = Date.now();
    const bookings = (calendar?.bookings ?? []).filter(booking => booking.startsAt > now);
    const previous = bookings.find(booking => booking.id === args.bookingId);
    if (args.bookingId !== undefined && !previous) throw new Error("Demo booking is unavailable.");
    if (args.startsAt === undefined && !previous) throw new Error("Select a demo appointment.");
    if (args.startsAt !== undefined && (!listSlots(now).includes(args.startsAt) ||
      bookings.some(booking => booking.startsAt === args.startsAt))) {
      throw new Error("That demo time is unavailable.");
    }
    const proposed = {
      ...(args.bookingId === undefined ? {} : { bookingId: args.bookingId }),
      ...(args.startsAt === undefined ? {} : { startsAt: args.startsAt }),
      ...(previous ? { previousStartsAt: previous.startsAt } : {}),
      expiresAt: now + 5 * 60_000,
    };
    const revision = (calendar?.revision ?? 0) + 1;
    const calendarId = calendar?._id ?? await ctx.db.insert("frontDeskDemoCalendars", {
      owner, revision, bookings, proposed,
    });
    if (calendar) await ctx.db.patch(calendarId, { revision, bookings, proposed });
    return { calendarId, revision, ...proposed };
  },
});

export const confirm = mutation({
  args: { ...sessionArgs, calendarId: v.id("frontDeskDemoCalendars"), revision: v.number() },
  handler: async (ctx, { sessionToken, calendarId, revision }) => {
    const { calendar } = await authorizedCalendar(ctx, sessionToken);
    if (!calendar || calendar._id !== calendarId || calendar.revision !== revision) {
      throw new Error("This confirmation is no longer current.");
    }
    if (calendar.confirmedRevision === revision) return { confirmed: true };
    const proposed = calendar.proposed;
    const now = Date.now();
    if (!proposed || proposed.expiresAt <= now) throw new Error("Review the demo appointment again.");
    const bookings = calendar.bookings.filter(booking => booking.startsAt > now);
    if (proposed.bookingId !== undefined && !bookings.some(booking =>
      booking.id === proposed.bookingId && booking.startsAt === proposed.previousStartsAt)) {
      throw new Error("The original demo booking changed.");
    }

    const updated = bookings.filter(booking => booking.id !== proposed.bookingId);
    if (proposed.startsAt !== undefined) {
      // The proposal already validated the slot against the rolling offer window.
      if (proposed.startsAt <= now ||
        updated.some(booking => booking.startsAt === proposed.startsAt)) {
        throw new Error("That demo time is unavailable.");
      }
      updated.push({ id: proposed.bookingId ?? revision, startsAt: proposed.startsAt });
    }
    await ctx.db.patch(calendarId, { bookings: updated, proposed: undefined, confirmedRevision: revision });
    return { confirmed: true };
  },
});

export const discardProposal = mutation({
  args: { ...sessionArgs, calendarId: v.id("frontDeskDemoCalendars"), revision: v.number() },
  handler: async (ctx, { sessionToken, calendarId, revision }) => {
    const { calendar } = await authorizedCalendar(ctx, sessionToken);
    if (calendar?._id === calendarId && calendar.revision === revision && calendar.proposed) {
      await ctx.db.patch(calendarId, { revision: revision + 1, proposed: undefined });
    }
  },
});
