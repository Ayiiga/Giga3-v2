"use client";

import { useInterfaceLanguage } from "@/components/providers/InterfaceLanguageProvider";
import { GigaSocialPanelErrorBoundary } from "@/components/gigasocial/GigaSocialPanelErrorBoundary";
import { GigaSocialUnreadLoader } from "@/components/gigasocial/GigaSocialUnreadLoader";
import { SurfaceRecommendations } from "@/components/recommendations/SurfaceRecommendations";
import { GigaSocialAuthPrompt } from "@/components/gigasocial/ux/GigaSocialAuthPrompt";
import { GigaSocialContextNav } from "@/components/gigasocial/ux/GigaSocialContextNav";
import { GigaSocialGuestBanner } from "@/components/gigasocial/ux/GigaSocialGuestBanner";
import { GigaSocialOfflineBanner } from "@/components/gigasocial/ux/GigaSocialOfflineBanner";
import { ConvexAppShell } from "@/components/providers/ConvexAppShell";
import { ButtonLink } from "@/components/ui/Button";
import { LoadingState } from "@/components/ui/LoadingState";
import { useRenderDiagnostic } from "@/hooks/useRenderDiagnostic";
import { withChunkRetryLoader } from "@/lib/pwa/dynamicWithChunkRetry";
import { getSessionToken } from "@/lib/auth";
import { getGigaSocialFeatures } from "@/lib/gigasocial/featureFlags";
import {
  FRENCH_SOCIAL_SECTION_LABELS,
  GIGASOCIAL_SECTIONS,
  type GigaSocialSection,
} from "@/lib/gigasocial/sections";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { api } from "convex/_generated/api";
import { useMutation } from "convex/react";
import dynamic from "next/dynamic";
import { ArrowLeft, UsersRound } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";

const AUTH_REQUIRED_SECTIONS = new Set<GigaSocialSection>([
  "live",
  "creator",
  "profile",
  "notifications",
  "messages",
]);

const panelLoading = (label: string) => (
  <LoadingState label={label} className="py-8" />
);

const GigaSocialFeedPanel = dynamic(
  withChunkRetryLoader(() =>
    import("@/components/gigasocial/GigaSocialFeedPanel").then((m) => ({
      default: m.GigaSocialFeedPanel,
    }))
  ),
  { ssr: false, loading: () => panelLoading("Loading feed…") }
);

const GigaSocialDiscoverPanel = dynamic(
  withChunkRetryLoader(() =>
    import("@/components/gigasocial/GigaSocialDiscoverPanel").then((m) => ({
      default: m.GigaSocialDiscoverPanel,
    }))
  ),
  { ssr: false, loading: () => panelLoading("Loading discover…") }
);

const GigaSocialCommunitiesPanel = dynamic(
  withChunkRetryLoader(() =>
    import("@/components/gigasocial/GigaSocialCommunitiesPanel").then((m) => ({
      default: m.GigaSocialCommunitiesPanel,
    }))
  ),
  { ssr: false, loading: () => panelLoading("Loading communities…") }
);

const GigaSocialLivePanel = dynamic(
  withChunkRetryLoader(() =>
    import("@/components/gigasocial/live/GigaSocialLivePanel").then((m) => ({
      default: m.GigaSocialLivePanel,
    }))
  ),
  { ssr: false, loading: () => panelLoading("Loading live…") }
);

const GigaSocialCreatorPanel = dynamic(
  withChunkRetryLoader(() =>
    import("@/components/gigasocial/economy/GigaSocialCreatorPanel").then((m) => ({
      default: m.GigaSocialCreatorPanel,
    }))
  ),
  { ssr: false, loading: () => panelLoading("Loading creator tools…") }
);

const GigaSocialProfilePanel = dynamic(
  withChunkRetryLoader(() =>
    import("@/components/gigasocial/GigaSocialProfilePanel").then((m) => ({
      default: m.GigaSocialProfilePanel,
    }))
  ),
  { ssr: false, loading: () => panelLoading("Loading profile…") }
);

const GigaSocialNotificationsPanel = dynamic(
  withChunkRetryLoader(() =>
    import("@/components/gigasocial/GigaSocialNotificationsPanel").then((m) => ({
      default: m.GigaSocialNotificationsPanel,
    }))
  ),
  { ssr: false, loading: () => panelLoading("Loading notifications…") }
);

const GigaSocialMessagesPanel = dynamic(
  withChunkRetryLoader(() =>
    import("@/components/gigasocial/dm/GigaSocialMessagesPanel").then((m) => ({
      default: m.GigaSocialMessagesPanel,
    }))
  ),
  { ssr: false, loading: () => panelLoading("Loading messages…") }
);

function GigaSocialContent() {
  const { language } = useInterfaceLanguage();
  const french = language === "fr";
  useRenderDiagnostic("GigaSocialContent");

  const router = useRouter();
  const params = useSearchParams();
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const initialTab = (params.get("tab") as GigaSocialSection) || "feed";
  const [feedToolsOpen, setFeedToolsOpen] = useState(() => params.get("stories") === "1");
  const [section, setSection] = useState<GigaSocialSection>(
    GIGASOCIAL_SECTIONS.some((s) => s.id === initialTab) ? initialTab : "feed"
  );
  const [communitySlug, setCommunitySlug] = useState<string | undefined>(
    params.get("community") ?? undefined
  );
  const highlightPostId = params.get("highlight")?.trim() || undefined;
  const [unread, setUnread] = useState(0);
  const [authPromptOpen, setAuthPromptOpen] = useState(false);
  const handleUnread = useCallback((count: number) => setUnread(count), []);

  const ensureMyProfile = useMutation(api.gigaSocial.ensureMyProfile);

  useEffect(() => {
    setMounted(true);
    setSessionToken(getSessionToken());
  }, []);

  useEffect(() => {
    if (!sessionToken) return;
    void ensureMyProfile({ sessionToken }).catch(() => {
      /* Profile bootstrap is best-effort; feed must still load if this fails. */
    });
  }, [ensureMyProfile, sessionToken]);

  useEffect(() => {
    const featuresNow = getGigaSocialFeatures();
    const tab = (params.get("tab") ?? "feed") as GigaSocialSection;
    if (tab && GIGASOCIAL_SECTIONS.some((s) => s.id === tab)) {
      if (tab === "messages" && !featuresNow.enableDirectMessages) {
        setSection("feed");
      } else {
        setSection(tab);
      }
    }
    const community = params.get("community");
    setCommunitySlug(community ?? undefined);
    const highlight = params.get("highlight");
    if (highlight) setSection("feed");
  }, [params]);

  useEffect(() => {
    function onRequireAuth() {
      setAuthPromptOpen(true);
    }
    window.addEventListener("gigasocial:require-auth", onRequireAuth);
    return () => window.removeEventListener("gigasocial:require-auth", onRequireAuth);
  }, []);

  if (!mounted) {
    return <p className="text-center text-base text-muted">Loading GigaSocial…</p>;
  }

  const features = getGigaSocialFeatures();
  const isGuest = !sessionToken;

  const openSection = (id: GigaSocialSection) => {
    setAuthPromptOpen(false);
    setSection(id);
    const nextParams = new URLSearchParams(window.location.search);
    if (id === "feed") nextParams.delete("tab");
    else nextParams.set("tab", id);
    nextParams.delete("highlight");
    nextParams.delete("community");
    setCommunitySlug(undefined);
    if (id === section && !params.get("community") && !params.get("highlight")) return;
    const query = nextParams.toString();
    router.push(query ? `/gigasocial/?${query}` : "/gigasocial/", { scroll: false });
  };

  const isFeedSection = section === "feed";
  const showAuthGate = isGuest && AUTH_REQUIRED_SECTIONS.has(section);

  return (
    <div
      data-feed-tools={feedToolsOpen}
      className={cn(
        isFeedSection && "social-watch-feed",
        "gigasocial-stable gigasocial-pro gigasocial-premium gigasocial-client-main mx-auto w-full min-w-0 max-w-6xl",
        isFeedSection ? "space-y-2" : "space-y-3 sm:space-y-4"
      )}
    >
      {sessionToken ? (
        <GigaSocialUnreadLoader sessionToken={sessionToken} onUnread={handleUnread} />
      ) : null}
      <GigaSocialOfflineBanner />
      {isGuest ? <GigaSocialGuestBanner /> : null}
      {authPromptOpen && !showAuthGate ? (
        <GigaSocialAuthPrompt variant="modal" onDismiss={() => setAuthPromptOpen(false)} />
      ) : null}
      <header
        className={cn(
          "gigasocial-shell-header flex flex-wrap items-center justify-between gap-2",
          isFeedSection && "gap-1.5"
        )}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Link
            href={isFeedSection ? siteConfig.links.dashboard : "/gigasocial/"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted hover:border-accent/30 hover:text-foreground sm:h-9 sm:w-auto sm:gap-1.5 sm:px-2.5 sm:py-1"
            aria-label={isFeedSection ? "Back to chat" : "Back to GigaSocial feed"}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            <span className="hidden text-sm sm:inline">{isFeedSection ? "Chat" : "Feed"}</span>
          </Link>
          <div className="flex min-w-0 items-center gap-2">
            <div className="gigasocial-brand-mark flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white sm:h-9 sm:w-9 sm:rounded-xl">
              <UsersRound className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
            </div>
            <h1 className="truncate text-base font-bold tracking-tight text-foreground sm:text-xl">
              GigaSocial
            </h1>
          </div>
          <p className="sr-only">
            Connect, share, learn, and collaborate across the Giga3 AI community.
          </p>
        </div>
        {isFeedSection && (
          <button type="button" className="social-tools-toggle" aria-expanded={feedToolsOpen}
            onClick={() => setFeedToolsOpen(open => !open)}>
            {french ? "Recherche et outils" : "Search & more"}
          </button>
        )}
        {communitySlug ? (
          <div className="rounded-full border border-border px-2.5 py-1 text-xs sm:rounded-2xl sm:px-4 sm:py-2 sm:text-sm">
            <span className="font-medium capitalize">{communitySlug}</span>
            <button
              type="button"
              className="ml-1.5 text-accent hover:underline"
              onClick={() => openSection("feed")}
            >
              Clear
            </button>
          </div>
        ) : null}
      </header>

      <GigaSocialContextNav
        activeSection={section}
        unread={unread}
        showMessages={features.enableDirectMessages}
        showLive={features.enableGigaLive}
        onNavigate={openSection}
        onOpenGigaEdits={() => router.push("/gigaedit/?continue=1")}
      />

      <nav
        className="gigasocial-section-nav hidden gap-1 overflow-x-auto overscroll-x-contain lg:flex lg:gap-1.5"
        lang={language}
        aria-label={french ? "Sections de GigaSocial" : "GigaSocial sections"}
      >
        {GIGASOCIAL_SECTIONS.filter((item) => {
          if (item.id === "live") return features.enableGigaLive;
          if (item.id === "messages") return features.enableDirectMessages;
          return true;
        }).map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => openSection(item.id)}
              aria-current={active ? "true" : undefined}
              className={cn(
                "relative inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium",
                active && "gigasocial-section-active",
                active
                  ? item.id === "live"
                    ? "border-red-500/50 bg-red-50 text-red-800"
                    : "border-accent/40 bg-accent/10 text-foreground"
                  : item.id === "live"
                    ? "border-red-200 bg-white text-red-700 hover:border-red-400/40"
                    : "border-border bg-white text-muted hover:border-accent/25"
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {french ? FRENCH_SOCIAL_SECTION_LABELS[item.id] : item.label}
              {item.id === "notifications" && unread > 0 && (
                <span className="ml-1 rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {unread > 9 ? "9+" : unread}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <section
        className={cn(
          "gigasocial-feed-shell rounded-xl border border-border sm:rounded-2xl",
          isFeedSection ? "p-2 sm:p-4" : "p-3 sm:p-4"
        )}
      >
        {section === "feed" && (
          <GigaSocialPanelErrorBoundary panelName="Feed">
            <GigaSocialFeedPanel
                sessionToken={sessionToken}
                communitySlug={communitySlug}
                highlightPostId={highlightPostId}
                onNavigate={openSection}
                unread={unread}
                autoOpenStories={params.get("stories") === "1"}
                autoOpenStoriesRing={params.get("ring")?.trim() || undefined}
                onOpenLive={features.enableGigaLive ? () => openSection("live") : undefined}
            />
          </GigaSocialPanelErrorBoundary>
        )}

        {section === "discover" && (
          <>
            <header className="discover-banner"><h2>Discover</h2><p>Explore posts, topics and creators.</p></header>
            <SurfaceRecommendations
              surface="social"
              title="Suggested community actions"
              limit={4}
              variant="chips"
            />
            <GigaSocialPanelErrorBoundary panelName="Discover">
              <GigaSocialDiscoverPanel
                sessionToken={sessionToken}
                initialView={params.get("view") === "templates" ? "templates" : "posts"}
              />
            </GigaSocialPanelErrorBoundary>
          </>
        )}

        {section === "communities" && (
          <>
            <SectionIntro
              title="Communities"
              description="Browse and join topic groups — education, tech, business, AI, and more."
            />
            <GigaSocialPanelErrorBoundary panelName="Communities">
              <GigaSocialCommunitiesPanel
                sessionToken={sessionToken}
                onSelectCommunity={(slug) => {
                  setCommunitySlug(slug);
                  setSection("feed");
                  router.push(`/gigasocial/?community=${encodeURIComponent(slug)}`, { scroll: false });
                }}
              />
            </GigaSocialPanelErrorBoundary>
          </>
        )}

        {section === "live" && features.enableGigaLive && (
          <>
            <SectionIntro
              title="Live"
              description="Open a room for chat and reactions, or preview your camera, microphone, or screen."
            />
            {sessionToken ? (
              <GigaSocialPanelErrorBoundary panelName="Live">
                <GigaSocialLivePanel sessionToken={sessionToken} />
              </GigaSocialPanelErrorBoundary>
            ) : (
              <GigaSocialAuthPrompt title="Sign in to go live" />
            )}
          </>
        )}

        {section === "creator" && (
          <>
            <SectionIntro
              title="Creator economy"
              description="Earnings Centre with transparent GH₵ figures. Tips and boosts use Paystack. Creator monetisation eligibility starts at 15 genuine fans (accept rules + application); withdrawals require at least 50 genuine fans, accepted rules and balance/payment checks. Affiliate is open to everyone."
            />
            {sessionToken ? (
              <GigaSocialPanelErrorBoundary panelName="Creator">
                <GigaSocialCreatorPanel
                  sessionToken={sessionToken}
                  initialTab={resolveCreatorTab(params.get("creatorTab"))}
                />
              </GigaSocialPanelErrorBoundary>
            ) : (
              <GigaSocialAuthPrompt title="Sign in for creator tools" />
            )}
          </>
        )}

        {section === "profile" && (
          <>
            <SectionIntro
              title="Your profile"
              description="Bio, skills, interests, achievements, XP, and shared posts."
            />
            {sessionToken ? (
              <GigaSocialPanelErrorBoundary panelName="Profile">
                <GigaSocialProfilePanel sessionToken={sessionToken} />
              </GigaSocialPanelErrorBoundary>
            ) : (
              <GigaSocialAuthPrompt title="Sign in to view your profile" />
            )}
          </>
        )}

        {section === "notifications" && (
          <>
            <SectionIntro
              title="Notifications"
              description="Likes, comments, replies, and community activity."
            />
            {sessionToken ? (
              <GigaSocialPanelErrorBoundary panelName="Notifications">
                <GigaSocialNotificationsPanel sessionToken={sessionToken} />
              </GigaSocialPanelErrorBoundary>
            ) : (
              <GigaSocialAuthPrompt title="Sign in to open your inbox" />
            )}
          </>
        )}

        {section === "messages" && features.enableDirectMessages && (
          <>
            <SectionIntro
              title="Messages"
              description="Direct messages and message requests — separate from activity notifications."
            />
            {sessionToken ? (
              <GigaSocialPanelErrorBoundary panelName="Messages">
                <GigaSocialMessagesPanel
                  sessionToken={sessionToken}
                  initialRecipient={params.get("to")?.trim() || undefined}
                  initialThreadId={params.get("thread")?.trim() || undefined}
                />
              </GigaSocialPanelErrorBoundary>
            ) : (
              <GigaSocialAuthPrompt title="Sign in to open messages" />
            )}
          </>
        )}
      </section>

      <div className="hidden flex-wrap gap-3 lg:flex">
        <ButtonLink href={siteConfig.links.creatorStudio} variant="outline" className="min-h-11">
          Creator Studio
        </ButtonLink>
        <ButtonLink href={siteConfig.links.dashboard} variant="outline" className="min-h-11">
          Open chat
        </ButtonLink>
      </div>

    </div>
  );
}

function resolveCreatorTab(
  raw: string | null
): "earnings" | "awards" | "dashboard" | "wallet" | "gifts" | "affiliate" | "boost" {
  const allowed = [
    "earnings",
    "awards",
    "dashboard",
    "wallet",
    "gifts",
    "affiliate",
    "boost",
  ] as const;
  if (raw && (allowed as readonly string[]).includes(raw)) {
    return raw as (typeof allowed)[number];
  }
  return "earnings";
}

function SectionIntro({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <p className="mt-1 text-sm text-muted">{description}</p>
    </div>
  );
}

function GigaSocialClientInner() {
  return (
    <Suspense fallback={<p className="text-center text-muted">Loading GigaSocial…</p>}>
      <GigaSocialContent />
    </Suspense>
  );
}

export function GigaSocialClient() {
  return (
    <ConvexAppShell>
      <GigaSocialClientInner />
    </ConvexAppShell>
  );
}
