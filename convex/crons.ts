import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval("check subscribed monitors", { minutes: 1 }, internal.monitoringWorker.run, {});
crons.daily("expire monitoring alerts", { hourUTC: 4, minuteUTC: 20 }, internal.monitoring.expireAlerts, {});

crons.daily(
  "generate queued GigaSEO editorial drafts",
  { hourUTC: 6, minuteUTC: 15 },
  internal.gigaSeo.generateScheduledDraft,
  {},
);

// Charge saved cards for periods ending within 2 days (runs before the expiry sweep).
crons.daily(
  "renew subscriptions via saved payment methods",
  { hourUTC: 2, minuteUTC: 0 },
  internal.subscriptionRenewal.processDueRenewals,
  {}
);

crons.daily(
  "expire subscriptions and downgrade to free",
  { hourUTC: 3, minuteUTC: 0 },
  internal.subscriptions.expireStaleSubscriptions,
  {}
);

// Fail + refund Media Studio / Video AI jobs whose worker died (>30 min processing).
crons.interval(
  "recover stuck media and video jobs",
  { minutes: 10 },
  internal.mediaJobRecovery.recoverStuckJobs,
  {}
);

// Safety net so chat never stays stuck: reschedule/finalize orphaned reply jobs.
crons.interval(
  "recover stuck chat reply jobs",
  { seconds: 60 },
  internal.chatReplyRecovery.recoverStuckJobs,
  {}
);

crons.daily(
  "refresh live news cache",
  { hourUTC: 5, minuteUTC: 30 },
  internal.liveNews.refreshLiveNewsCache,
  {}
);

crons.daily(
  "sports live score push digest",
  { hourUTC: 18, minuteUTC: 0 },
  internal.sportsScores.notifyLiveSportsDigest,
  {}
);

crons.interval(
  "retry queued push notifications",
  { minutes: 5 },
  internal.pushNotificationDispatch.processPushQueue,
  {}
);

// Daily re-engagement emails (create / learn / entertain / GigaSocial) for inactive opted-in users.
// Still occasional per user via minDaysSinceLastEmail.
crons.daily(
  "engagement email digests",
  { hourUTC: 15, minuteUTC: 0 },
  internal.engagementEmailActions.sendEngagementDigests,
  { limit: 50, minInactiveDays: 2, minDaysSinceLastEmail: 4 }
);

// Gradual feature-announcement rollout: send at most 10 emails per day to opted-in users.
// Candidate selection respects unsubscribe/consent, and the 12-day cross-campaign gap.
crons.daily(
  "feature announcement emails — gradual rollout",
  { hourUTC: 14, minuteUTC: 0 },
  internal.engagementEmailActions.sendFeatureAnnouncementEmails,
  { limit: 10, minDaysSinceLastEmail: 12 }
);

crons.interval(
  "push unread chat replies",
  { minutes: 15 },
  internal.notifications.notifyUnreadChatReplies,
  {}
);

crons.interval(
  "push social activity digest",
  { minutes: 15 },
  internal.notifications.notifySocialActivity,
  {}
);

crons.interval(
  "push completed media jobs",
  { minutes: 15 },
  internal.notifications.notifyCompletedMediaJobs,
  {}
);

crons.interval(
  "repeat unseen push notifications",
  { minutes: 15 },
  internal.notifications.repeatUnseenNotifications,
  {}
);

crons.daily(
  "gigalearn morning reminder ghana",
  { hourUTC: 7, minuteUTC: 0 },
  internal.notifications.notifyGigaLearnDaily,
  {}
);

// Evaluate every day; per-user cooldown and event deduplication prevent daily spam.
crons.daily(
  "personalised communication reminders",
  { hourUTC: 13, minuteUTC: 0 },
  internal.notificationsInternal.createEngagementReminders,
  {}
);

// Release abandoned Founding Members checkout seats (default 30 min TTL).
crons.interval(
  "expire founding members reservations",
  { minutes: 10 },
  internal.foundingMembersOffer.expireAbandonedReservations,
  {}
);

// Recover coverStorageId for listings that only stored expired signed cover URLs.
crons.interval(
  "backfill marketplace cover storage ids",
  { minutes: 15 },
  internal.marketplaceCoverBackfill.backfillCoverStorageIds,
  { limit: 200 }
);

export default crons;
