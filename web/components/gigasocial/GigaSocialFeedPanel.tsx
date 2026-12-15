"use client";

import { isSocialBoostCountry, SOCIAL_BOOST_COUNTRIES, type SocialBoostCountry } from "@/lib/gigasocial/boostCountries";

import type { GigaCreateLaunch } from "@/components/gigasocial/create/GigaCreateButton";
import { GigaCreatorHub } from "@/components/gigasocial/create/GigaCreatorHub";
import type { GigaCreateActionId } from "@/components/gigasocial/create/gigaCreateMenu";
import type { GigaSocialComposerInitialMedia } from "@/components/gigasocial/GigaSocialComposer";
import {
  consumePublishHandoffMeta,
  loadPublishHandoffFiles,
  peekPublishHandoff,
} from "@/lib/gigaedit/publishHandoff";
import { consumeCreatorComposeHandoff } from "@/lib/creator-studio/composeHandoff";
import { flushPublishQueueToHandoff } from "@/lib/gigaedit/publishQueue";
import {
  destinationComposerSeed,
  privacyToSocialVisibility,
} from "@/lib/gigaedit/publishTypes";
import { soundAttributionLine, getSound } from "@/lib/gigaedit/soundLibrary";
import { GigaSocialStoriesBarWithLive } from "@/components/gigasocial/stories/GigaSocialStoriesBarWithLive";
import { DataSaverControl } from "@/components/gigasocial/feed/DataSaverControl";
import { FeedCategoryBar } from "@/components/gigasocial/feed/FeedCategoryBar";
import { FeedVideoPlaybackProvider } from "@/components/gigasocial/feed/FeedVideoPlaybackProvider";
import { GigaSocialSearchBar } from "@/components/gigasocial/feed/GigaSocialSearchBar";
import { FeedSkeletonList } from "@/components/gigasocial/feed/FeedPostSkeleton";
import { LazyFeedItem } from "@/components/gigasocial/feed/LazyFeedItem";
import { GigaSocialPanelErrorBoundary } from "@/components/gigasocial/GigaSocialPanelErrorBoundary";
import { withChunkRetryLoader } from "@/lib/pwa/dynamicWithChunkRetry";
import { GigaSocialFeaturedPlayer } from "@/components/gigasocial/GigaSocialFeaturedPlayer";
import { GigaSocialFeedHero } from "@/components/gigasocial/GigaSocialFeedHero";
import { GigaSocialPostCard } from "@/components/gigasocial/GigaSocialPostCard";
import { GigaRemixStudio } from "@/components/gigasocial/remix/GigaRemixStudio";
import type { GigaRemixModeId } from "@/lib/gigasocial/remixMeta";
import { GigaTemplateStudio } from "@/components/gigasocial/template/GigaTemplateStudio";
import type { GigaTemplateModeId } from "@/lib/gigasocial/templateMeta";
import {
  buildTemplateHandoffFromPost,
  buildTemplatePrompt,
  consumeTemplateHandoff,
  persistTemplateHandoff,
  templateStudioHref,
} from "@/lib/gigasocial/templateHandoff";
import type { AIStudioLaunch } from "@/components/gigasocial/studio/GigaSocialAIStudioHub";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SocialEmptyState } from "@/components/gigasocial/ux/SocialEmptyState";
import { useConnectionQuality } from "@/hooks/useConnectionQuality";
import { shouldAllowBackgroundPrefetch } from "@/lib/network/gigaLite";
import { useGigaSocialFeedAutoplay } from "@/hooks/useGigaSocialFeedAutoplay";
import { useEffectiveOnline } from "@/hooks/useEffectiveOnline";
import { useGigaSocialOutbox } from "@/hooks/useGigaSocialOutbox";
import {
  feedCategoryNeedsFollowingFeed,
  feedCategoryNeedsSavedFeed,
  filterPostsByFeedCategory,
  type FeedCategoryId,
} from "@/lib/gigasocial/feedCategories";
import type { FeedRankingContext } from "@/lib/gigasocial/feedRanking";
import { rememberSearch } from "@/lib/gigasocial/searchStorage";
import { resolveGigaCreateRoute } from "@/lib/gigasocial/gigaCreateRoutes";
import { primeCameraStream } from "@/lib/gigasocial/cameraCapture";
import { useGigaSocialFeatures } from "@/lib/gigasocial/featureFlags";
import { handleFromEmail } from "@/lib/gigasocial/handleFromEmail";
import { findFeaturedMediaPost, getPostMediaKind } from "@/lib/gigasocial/postMedia";
import { sortPostsNewestFirst } from "@/lib/gigasocial/postSort";
import { loadFeedSnapshot, saveFeedSnapshot } from "@/lib/gigasocial/feedOfflineSnapshot";
import { prefetchFeedMedia, pruneFeedMediaCache } from "@/lib/gigasocial/feedMediaCache";
import { cn } from "@/lib/utils";
import { api } from "convex/_generated/api";
import type { Id } from "convex/_generated/dataModel";
import type { SocialPostMediaItemInput } from "@/lib/gigasocial/constants";
import { POST_TYPE_OPTIONS, type SocialPostTypeId } from "@/lib/gigasocial/sections";
import type { SocialPost } from "@/lib/gigasocial/types";
import { useMutation, useQuery } from "convex/react";
import { getUserEmail } from "@/lib/auth";
import { GigaSocialAccountSwitcher } from "@/components/gigasocial/accounts/GigaSocialAccountSwitcher";
import {
  resolveActiveSocialAccount,
  type SocialAccountSummary,
} from "@/lib/gigasocial/activeSocialAccount";
import { Bell, Compass, House, MessageCircle, Plus, SquarePen, UserRound, X } from "lucide-react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";

const GigaSocialAIStudioHub = dynamic(
  () =>
    import("@/components/gigasocial/studio/GigaSocialAIStudioHub").then((m) => ({
      default: m.GigaSocialAIStudioHub,
    })),
  { ssr: false }
);

const GigaSocialComposerSheet = dynamic(
  withChunkRetryLoader(() =>
    import("@/components/gigasocial/GigaSocialComposerSheet").then((m) => ({
      default: m.GigaSocialComposerSheet,
    }))
  ),
  { ssr: false }
);

export const GigaSocialFeedPanel = memo(function GigaSocialFeedPanel({
  sessionToken,
  communitySlug,
  highlightPostId,
  onOpenLive,
  onNavigate,
  unread = 0,
  autoOpenStories = false,
  autoOpenStoriesRing,
}: {
  sessionToken: string | null;
  communitySlug?: string;
  highlightPostId?: string;
  onOpenLive?: () => void;
  onNavigate: (tab: "discover" | "notifications" | "profile") => void;
  unread?: number;
  autoOpenStories?: boolean;
  autoOpenStoriesRing?: string;
}) {
  const router = useRouter();
  const features = useGigaSocialFeatures();
  const { effectiveOnline } = useEffectiveOnline();
  const { isSlowNetwork, saveData } = useConnectionQuality();
  const socialOutbox = useGigaSocialOutbox(sessionToken, features.enableSocialOutbox);
  const [offlineSnapshot, setOfflineSnapshot] = useState<SocialPost[] | null>(() =>
    typeof window !== "undefined" ? loadFeedSnapshot() : null
  );
  const [activeProfileId, setActiveProfileId] = useState<string | null>(null);
  const [discoveryCountry, setDiscoveryCountry] = useState<"" | SocialBoostCountry>("");
  const [cursor, setCursor] = useState<number | undefined>(undefined);
  const [extraPosts, setExtraPosts] = useState<SocialPost[]>([]);
  const [hubSignal, setHubSignal] = useState(0);
  const [composerOpen, setComposerOpen] = useState(false);
  const [aiStudioOpen, setAiStudioOpen] = useState(false);
  const [typeFilter, setTypeFilter] = useState<"all" | SocialPostTypeId>("all");
  const [feedCategory, setFeedCategory] = useState<FeedCategoryId>("for-you");
  const [searchQuery, setSearchQuery] = useState("");
  const [immersive, setImmersive] = useState(true);
  const [hiddenPosts, setHiddenPosts] = useState<string[]>([]);
  const [lastHiddenPost, setLastHiddenPost] = useState<string | null>(null);
  const hidePost = useCallback((id: string) => {
    setHiddenPosts(ids => ids.includes(id) ? ids : [...ids, id]);
    setLastHiddenPost(id);
  }, []);
  useEffect(() => {
    const tag = new URLSearchParams(window.location.search).get("hashtag");
    if (tag && /^[\p{L}\p{N}_]{1,64}$/u.test(tag)) setSearchQuery("#" + tag);
  }, []);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [composeAction, setComposeAction] = useState<GigaCreateActionId | undefined>();
  const [composeInitialBody, setComposeInitialBody] = useState<string | undefined>();
  const [composeInitialPostType, setComposeInitialPostType] = useState<
    SocialPostTypeId | undefined
  >();
  const [composeInitialTeleprompter, setComposeInitialTeleprompter] = useState(false);
  const [composeInitialMedia, setComposeInitialMedia] =
    useState<GigaSocialComposerInitialMedia | null>(null);
  const [composeInitialVisibility, setComposeInitialVisibility] = useState<
    "public" | "followers" | undefined
  >();
  const [remixSource, setRemixSource] = useState<SocialPost | null>(null);
  const [remixMode, setRemixMode] = useState<GigaRemixModeId>("classic");
  const [remixStudioPost, setRemixStudioPost] = useState<SocialPost | null>(null);
  const [templateStudioPost, setTemplateStudioPost] = useState<SocialPost | null>(null);
  const [templateBusy, setTemplateBusy] = useState(false);
  const [templateError, setTemplateError] = useState<string | null>(null);
  const [errorToast, setErrorToast] = useState<string | null>(null);
  const gigaEditPublishHandledRef = useRef(false);
  const [activeFeaturedVideoId, setActiveFeaturedVideoId] = useState<string | null>(null);
  const [featuredReplayKey, setFeaturedReplayKey] = useState(0);
  const highlightScrolledRef = useRef<string | null>(null);
  const featuredInitializedRef = useRef(false);
  const userPickedFeaturedRef = useRef(false);

  const followingFeed = feedCategoryNeedsFollowingFeed(feedCategory);
  const savedFeed = feedCategoryNeedsSavedFeed(feedCategory);

  const feed = useQuery(
    api.gigaSocial.listFeed,
    savedFeed || !effectiveOnline
      ? "skip"
      : {
          sessionToken: sessionToken ?? undefined,
          communitySlug,
          discoveryCountry: discoveryCountry || undefined,
          followingOnly: followingFeed || undefined,
          cursor,
          limit: 15,
        }
  );

  const saved = useQuery(
    api.gigaSocial.listBookmarks,
    savedFeed && sessionToken && effectiveOnline ? { sessionToken } : "skip"
  );

  const searchResults = useQuery(
    api.gigaSocial.listDiscover,
    debouncedSearch.trim() && effectiveOnline
      ? {
          sessionToken: sessionToken ?? undefined,
          query: debouncedSearch.trim(),
          filter: "recent",
          limit: 24,
        }
      : "skip"
  );

  const myHandle = useMemo(() => handleFromEmail(getUserEmail()), []);
  const accountsQuery = useQuery(
    api.gigaSocial.listMySocialAccounts,
    sessionToken && effectiveOnline ? { sessionToken } : "skip"
  );
  const accounts = useMemo(
    () => (accountsQuery?.accounts ?? []) as SocialAccountSummary[],
    [accountsQuery?.accounts]
  );

  useEffect(() => {
    if (!accounts.length) return;
    const active = resolveActiveSocialAccount(accounts);
    setActiveProfileId(active?.profileId ?? null);
  }, [accounts]);

  const createPost = useMutation(api.gigaSocial.createPost);
  const updatePost = useMutation(api.gigaSocial.updatePost);
  const toggleLike = useMutation(api.gigaSocial.toggleLike);
  const toggleBookmark = useMutation(api.gigaSocial.toggleBookmark);
  const recordShare = useMutation(api.gigaSocial.recordShare);
  const deletePost = useMutation(api.gigaSocial.deletePost);
  const setPostPinned = useMutation(api.gigaSocial.setPostPinned);
  const recordTemplateUse = useMutation(api.gigaSocialTemplates.recordTemplateUse);

  const templateAnalysis = useQuery(
    api.gigaSocialTemplates.getPostTemplateAnalysis,
    templateStudioPost && sessionToken
      ? {
          sessionToken,
          postId: templateStudioPost._id as Id<"socialPosts">,
        }
      : "skip"
  );

  const searchLoading =
    Boolean(debouncedSearch.trim()) && searchResults === undefined && effectiveOnline;
  const initialFeedLoading =
    !savedFeed && !debouncedSearch.trim() && feed === undefined && effectiveOnline;
  const savedLoading = savedFeed && saved === undefined && effectiveOnline;
  const postsLoading = initialFeedLoading || savedLoading || searchLoading;
  const isSearching = Boolean(searchQuery.trim() || debouncedSearch.trim());

  useEffect(() => {
    if (!effectiveOnline) {
      setOfflineSnapshot(loadFeedSnapshot());
    }
  }, [effectiveOnline]);

  const rankingCtx = useMemo<FeedRankingContext | undefined>(() => {
    if (!features.enableIntelligentFeed) return undefined;
    return {
      isSlowNetwork,
      hourOfDay: new Date().getHours(),
      regionHint: "africa",
      interestKeywords: ["ai", "learn", "creator", "africa"],
    };
  }, [features.enableIntelligentFeed, isSlowNetwork]);

  const posts = useMemo(() => {
    const sourcePosts = savedFeed
      ? ((saved?.posts ?? []) as SocialPost[])
      : debouncedSearch.trim()
        ? searchLoading
          ? []
          : ((searchResults?.posts ?? []) as SocialPost[])
        : effectiveOnline
          ? ([...(cursor ? extraPosts : []), ...(feed?.posts ?? [])] as SocialPost[])
          : (offlineSnapshot ?? []);

    const unique = new Map<string, SocialPost>();
    for (const post of sourcePosts) {
      if (!unique.get(post._id)?.promotion || post.promotion) unique.set(post._id, post);
    }
    const sorted = sortPostsNewestFirst([...unique.values()]);
    const typed =
      typeFilter === "all" ? sorted : sorted.filter((p) => p.postType === typeFilter);
    const ranked = features.enableFeedCategories
      ? filterPostsByFeedCategory(typed, feedCategory, rankingCtx)
      : typed;
    return ranked.sort((a, b) => Number(Boolean(b.promotion)) - Number(Boolean(a.promotion)));
  }, [
    cursor,
    debouncedSearch,
    extraPosts,
    feed?.posts,
    feedCategory,
    features.enableFeedCategories,
    rankingCtx,
    saved?.posts,
    savedFeed,
    searchLoading,
    searchResults?.posts,
    typeFilter,
    effectiveOnline,
    offlineSnapshot,
  ]);

  useEffect(() => {
    if (!effectiveOnline || savedFeed || debouncedSearch.trim()) return;
    const livePosts = [...(cursor ? extraPosts : []), ...(feed?.posts ?? [])] as SocialPost[];
    if (livePosts.length > 0) {
      saveFeedSnapshot(livePosts);
      const publicPosts = livePosts.filter((post) => post.visibility !== "followers");
      prefetchFeedMedia(publicPosts, undefined, {
        allowPrefetch: shouldAllowBackgroundPrefetch({ saveData, isSlowNetwork }),
      });
      void pruneFeedMediaCache(publicPosts.map((post) => post._id));
    }
  }, [cursor, debouncedSearch, effectiveOnline, extraPosts, feed?.posts, savedFeed, isSlowNetwork, saveData]);

  const { autoPlay, paused, pause, toggle, hydrated } = useGigaSocialFeedAutoplay();

  const videoPosts = useMemo(
    () => posts.filter((post) => getPostMediaKind(post) === "video"),
    [posts]
  );

  const featuredPost = useMemo(() => {
    if (activeFeaturedVideoId) {
      const selected = videoPosts.find((post) => post._id === activeFeaturedVideoId);
      if (selected) return selected;
    }
    const fallback = findFeaturedMediaPost(posts, highlightPostId);
    if (fallback && getPostMediaKind(fallback) === "video") return fallback;
    return videoPosts[0] ?? fallback;
  }, [activeFeaturedVideoId, highlightPostId, posts, videoPosts]);

  const featuredVideoIndex = useMemo(() => {
    if (!featuredPost) return -1;
    return videoPosts.findIndex((post) => post._id === featuredPost._id);
  }, [featuredPost, videoPosts]);

  const skipFeaturedVideo = useCallback(
    (direction: 1 | -1) => {
      if (videoPosts.length < 2) return;
      const currentIndex =
        featuredVideoIndex >= 0
          ? featuredVideoIndex
          : videoPosts.findIndex((post) => post._id === featuredPost?._id);
      const baseIndex = currentIndex >= 0 ? currentIndex : 0;
      const nextIndex =
        direction > 0
          ? baseIndex >= videoPosts.length - 1
            ? 0
            : baseIndex + 1
          : baseIndex <= 0
            ? videoPosts.length - 1
            : baseIndex - 1;
      const nextPost = videoPosts[nextIndex];
      if (nextPost) {
        userPickedFeaturedRef.current = true;
        setActiveFeaturedVideoId(nextPost._id);
      }
    },
    [featuredPost?._id, featuredVideoIndex, videoPosts]
  );

  const goToNextFeaturedVideo = useCallback(() => {
    skipFeaturedVideo(1);
  }, [skipFeaturedVideo]);

  const goToPreviousFeaturedVideo = useCallback(() => {
    skipFeaturedVideo(-1);
  }, [skipFeaturedVideo]);

  const handleFeaturedVideoEnded = useCallback(() => {
    if (videoPosts.length < 2) {
      setFeaturedReplayKey((value) => value + 1);
      return;
    }
    if (featuredVideoIndex >= 0 && featuredVideoIndex < videoPosts.length - 1) {
      goToNextFeaturedVideo();
      return;
    }
    setFeaturedReplayKey((value) => value + 1);
  }, [featuredVideoIndex, goToNextFeaturedVideo, videoPosts.length]);

  const feedPosts = useMemo(() => {
    if (!featuredPost || featuredPost.promotion) return posts;
    return posts.filter((post) => post._id !== featuredPost._id);
  }, [featuredPost, posts]);

  const resetFeedPagination = useCallback(() => {
    setCursor(undefined);
    setExtraPosts([]);
  }, []);

  useEffect(() => {
    try {
      const country = localStorage.getItem("gigasocial:discovery-country");
      if (isSocialBoostCountry(country)) setDiscoveryCountry(country);
    } catch { /* The default feed works when browser storage is unavailable. */ }
  }, []);

  const requireAuth = useCallback(() => {
    window.dispatchEvent(new CustomEvent("gigasocial:require-auth"));
  }, []);

  const openComposer = useCallback(
    (
      action?: GigaCreateActionId,
      source?: SocialPost | null,
      options?: {
        body?: string;
        postType?: SocialPostTypeId;
        teleprompter?: boolean;
        remixMode?: GigaRemixModeId;
      }
    ) => {
      if (!sessionToken) {
        requireAuth();
        return;
      }
      setComposeAction(action);
      setComposeInitialBody(options?.body);
      setComposeInitialPostType(options?.postType);
      setComposeInitialTeleprompter(Boolean(options?.teleprompter));
      setRemixSource(source ?? null);
      setRemixMode(source ? options?.remixMode ?? "classic" : "classic");
      setComposerOpen(true);
      setErrorToast(null);
    },
    [requireAuth, sessionToken]
  );

  const closeComposer = useCallback(() => {
    setComposerOpen(false);
    setComposeAction(undefined);
    setComposeInitialBody(undefined);
    setComposeInitialPostType(undefined);
    setComposeInitialTeleprompter(false);
    setComposeInitialMedia(null);
    setComposeInitialVisibility(undefined);
    setRemixSource(null);
    setRemixMode("classic");
    setRemixStudioPost(null);
  }, []);

  const openGigaEditPublishHandoff = useCallback(async (): Promise<boolean> => {
    if (!sessionToken) {
      requireAuth();
      return false;
    }
    let meta = peekPublishHandoff();
    if (!meta) {
      const flushed = await flushPublishQueueToHandoff();
      if (flushed) meta = peekPublishHandoff();
    }
    if (!meta) return false;

    // Load blobs before consuming meta so a failed IDB read can retry later.
    const files = await loadPublishHandoffFiles(meta);
    if (!files.edited) {
      setErrorToast("Could not load your GigaEdit media yet. Tap New post or try again.");
      return false;
    }

    const consumed = consumePublishHandoffMeta() ?? meta;
    const seed = destinationComposerSeed(consumed.destination ?? "feed");
    const visibility = privacyToSocialVisibility(consumed.privacy) ?? "public";
    let attribution: string | undefined;
    if (consumed.soundId) {
      const sound = await getSound(consumed.soundId);
      if (sound) attribution = soundAttributionLine(sound);
      else if (consumed.soundTitle) {
        attribution = `Original Sound · ${consumed.soundTitle}`;
      }
    }
    const caption =
      consumed.caption?.trim() ||
      seed.body ||
      (consumed.kind === "photo" ? "" : seed.body);
    setComposeInitialMedia({
      images: consumed.kind === "photo" ? [files.edited] : undefined,
      video: consumed.kind === "video" ? files.edited : null,
      audio: files.audio,
      soundAttribution: attribution,
    });
    setComposeInitialVisibility(visibility);
    setComposeInitialBody(caption);
    setComposeInitialPostType(
      consumed.kind === "photo" ? "image" : seed.postType === "text" ? "video" : seed.postType
    );
    setComposeAction(seed.action === "story-content" ? "story-content" : "text-post");
    setComposeInitialTeleprompter(false);
    setRemixSource(null);
    setComposerOpen(true);
    setErrorToast("GigaEdit project ready — review and publish.");
    // Strip one-shot query flag so refresh/back doesn't reopen the sheet in a loop.
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("gigaeditPublish")) {
        url.searchParams.delete("gigaeditPublish");
        window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
      }
    } catch {
      /* ignore */
    }
    return true;
  }, [requireAuth, sessionToken]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const wantsPublish = params.get("gigaeditPublish") === "1" || Boolean(peekPublishHandoff());
    if (!wantsPublish) return;
    if (!sessionToken) {
      // Keep handoff; prompt sign-in so the user can finish posting after auth.
      requireAuth();
      return;
    }
    if (gigaEditPublishHandledRef.current) return;

    let cancelled = false;
    void (async () => {
      const ok = await openGigaEditPublishHandoff();
      if (!cancelled && ok) gigaEditPublishHandledRef.current = true;
    })();
    return () => {
      cancelled = true;
    };
  }, [openGigaEditPublishHandoff, requireAuth, sessionToken]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const compose = params.get("compose");
    if (compose === "template") {
      const handoff = consumeTemplateHandoff();
      if (!handoff || handoff.mode !== "sound") return;
      if (!sessionToken) {
        requireAuth();
        return;
      }
      setComposeInitialBody(buildTemplatePrompt(handoff));
      setComposeInitialPostType("creator");
      openComposer("text-post");
      try {
        const url = new URL(window.location.href);
        url.searchParams.delete("compose");
        url.searchParams.delete("templatePost");
        url.searchParams.delete("templateMode");
        window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
      } catch {
        /* ignore */
      }
      return;
    }
    if (compose !== "text" && compose !== "post") return;
    if (!sessionToken) {
      requireAuth();
      return;
    }
    const creatorDraft = consumeCreatorComposeHandoff();
    if (creatorDraft) {
      setComposeInitialBody(creatorDraft.body);
      if (creatorDraft.kind === "blog") setComposeInitialPostType("education");
    }
    openComposer("text-post");
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("compose");
      window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    } catch {
      /* ignore */
    }
  }, [openComposer, requireAuth, sessionToken]);

  useEffect(() => {
    function onOnline() {
      if (gigaEditPublishHandledRef.current && composerOpen) return;
      void flushPublishQueueToHandoff().then((n) => {
        if (n <= 0) return;
        void openGigaEditPublishHandoff().then((ok) => {
          if (ok) gigaEditPublishHandledRef.current = true;
        });
      });
    }
    function onHandoffReady() {
      if (gigaEditPublishHandledRef.current && composerOpen) return;
      if (!sessionToken) {
        requireAuth();
        return;
      }
      void openGigaEditPublishHandoff().then((ok) => {
        if (ok) gigaEditPublishHandledRef.current = true;
      });
    }
    window.addEventListener("online", onOnline);
    window.addEventListener("giga3:gigaedit-publish-ready", onHandoffReady);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("giga3:gigaedit-publish-ready", onHandoffReady);
    };
  }, [composerOpen, openGigaEditPublishHandoff, requireAuth, sessionToken]);

  const handleGigaCreate = useCallback(
    (launch: GigaCreateLaunch) => {
      const route = resolveGigaCreateRoute(launch.action);

      if (route.kind === "navigate") {
        router.push(route.href);
        return;
      }

      if (route.kind === "toast") {
        setErrorToast(route.message);
        if (launch.action === "remix") {
          queueMicrotask(() => {
            const behavior = window.matchMedia("(max-width: 1023px)").matches ? "auto" : "smooth";
            document.getElementById("gigasocial-feed-posts")?.scrollIntoView({
              behavior,
              block: "start",
            });
          });
        }
        return;
      }

      if (route.action === "live-content") {
        if (onOpenLive) {
          onOpenLive();
          return;
        }
        setErrorToast("Open the Live tab to start streaming.");
        return;
      }

      if (route.action === "media-camera") {
        primeCameraStream({ includeAudio: false, facing: "environment" });
      } else if (route.action === "story-content") {
        primeCameraStream({ includeAudio: true, facing: "environment" });
      }

      openComposer(route.action, null, {
        body: route.body,
        postType: route.postType,
      });
    },
    [onOpenLive, openComposer, router]
  );

  const handleAIStudioLaunch = useCallback(
    (launch: AIStudioLaunch) => {
      if (launch.kind === "toast") {
        setErrorToast(launch.message);
        return;
      }
      if (launch.kind === "navigate") {
        router.push(launch.href);
        return;
      }
      primeCameraStream({ includeAudio: true, facing: "user" });
      openComposer("media-camera", null, {
        body: launch.body,
        postType: "video",
        teleprompter: Boolean(launch.teleprompter),
      });
    },
    [openComposer, router]
  );

  useEffect(() => {
    if (!errorToast) return;
    const timer = window.setTimeout(() => setErrorToast(null), 6000);
    return () => window.clearTimeout(timer);
  }, [errorToast]);

  useEffect(() => {
    resetFeedPagination();
    setActiveFeaturedVideoId(null);
    featuredInitializedRef.current = false;
    userPickedFeaturedRef.current = false;
  }, [communitySlug, feedCategory, resetFeedPagination]);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(searchQuery), 280);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (debouncedSearch.trim()) rememberSearch(debouncedSearch.trim());
  }, [debouncedSearch]);

  useEffect(() => {
    if (!posts.length) {
      setActiveFeaturedVideoId(null);
      featuredInitializedRef.current = false;
      userPickedFeaturedRef.current = false;
      return;
    }

    if (highlightPostId) {
      const preferred = findFeaturedMediaPost(posts, highlightPostId);
      if (preferred && getPostMediaKind(preferred) === "video") {
        setActiveFeaturedVideoId(preferred._id);
        featuredInitializedRef.current = true;
        return;
      }
    }

    if (userPickedFeaturedRef.current || featuredInitializedRef.current) {
      setActiveFeaturedVideoId((current) => {
        if (current && videoPosts.some((post) => post._id === current)) {
          return current;
        }
        userPickedFeaturedRef.current = false;
        featuredInitializedRef.current = false;
        return null;
      });
      return;
    }

    const initial =
      videoPosts[0] ?? findFeaturedMediaPost(posts, highlightPostId);
    if (initial && getPostMediaKind(initial) === "video") {
      setActiveFeaturedVideoId(initial._id);
      featuredInitializedRef.current = true;
    }
  }, [highlightPostId, posts, videoPosts]);

  useEffect(() => {
    setFeaturedReplayKey(0);
  }, [featuredPost?._id]);

  useEffect(() => {
    if (!highlightPostId || !posts.length) return;
    if (highlightScrolledRef.current === highlightPostId) return;
    const el = document.getElementById(`gigasocial-post-${highlightPostId}`);
    if (!el) return;
    highlightScrolledRef.current = highlightPostId;
    const behavior = window.matchMedia("(max-width: 1023px)").matches ? "auto" : "smooth";
    el.scrollIntoView({ behavior, block: "center" });
  }, [highlightPostId, posts.length]);

  const handleCreate = useCallback(
    async (args: {
      body: string;
      publishRequestId?: string;
      postType: SocialPostTypeId;
      mediaItems?: SocialPostMediaItemInput[];
      communitySlug?: string;
      visibility?: "public" | "followers";
      profileId?: string;
      templatePolicy?: "off" | "fans" | "public" | "owner";
    }) => {
      if (!sessionToken) throw new Error("Sign in to post.");
      if (!effectiveOnline && features.enableSocialOutbox) {
        if (args.mediaItems?.length) {
          throw new Error("Media posts need a connection. Text-only drafts can sync offline.");
        }
        await socialOutbox.enqueue("create_post", {
          body: args.body,
          postType: args.postType,
          communitySlug: args.communitySlug,
        });
        setErrorToast("Saved offline — will publish when you're back online.");
        resetFeedPagination();
        setComposeAction(undefined);
        setRemixSource(null);
        return;
      }
      await createPost({
        sessionToken,
        ...(args.publishRequestId ? { publishRequestId: args.publishRequestId } : {}),
        body: args.body,
        postType: args.postType,
        mediaItems: args.mediaItems,
        communitySlug: args.communitySlug,
        visibility: args.visibility,
        profileId: (args.profileId ?? activeProfileId ?? undefined) as
          | Id<"socialProfiles">
          | undefined,
        ...(args.templatePolicy ? { templatePolicy: args.templatePolicy } : {}),
      });
      resetFeedPagination();
      setComposeAction(undefined);
      setRemixSource(null);
    },
    [
      activeProfileId,
      createPost,
      effectiveOnline,
      features.enableSocialOutbox,
      resetFeedPagination,
      sessionToken,
      socialOutbox,
    ]
  );

  const handleEditPost = useCallback(
    async (
      postId: string,
      args: {
        body: string;
        postType: SocialPostTypeId;
        templatePolicy?: "off" | "fans" | "public" | "owner";
      }
    ) => {
      if (!sessionToken) throw new Error("Sign in to edit.");
      await updatePost({
        sessionToken,
        postId: postId as Id<"socialPosts">,
        body: args.body,
        postType: args.postType,
        ...(args.templatePolicy !== undefined ? { templatePolicy: args.templatePolicy } : {}),
      });
    },
    [sessionToken, updatePost]
  );

  const handleStartTemplate = useCallback(
    async (mode: GigaTemplateModeId, userIdea: string) => {
      if (!sessionToken || !templateStudioPost) return;
      setTemplateBusy(true);
      setTemplateError(null);
      try {
        const result = await recordTemplateUse({
          sessionToken,
          postId: templateStudioPost._id as Id<"socialPosts">,
          mode,
          userIdea,
        });
        const payload = buildTemplateHandoffFromPost(
          templateStudioPost,
          mode,
          userIdea,
          result.analysis
        );
        payload.attributionLine = result.attributionLine;
        persistTemplateHandoff(payload);
        setTemplateStudioPost(null);
        window.location.assign(templateStudioHref(payload));
      } catch (error) {
        setTemplateError(error instanceof Error ? error.message : "Could not start template.");
      } finally {
        setTemplateBusy(false);
      }
    },
    [recordTemplateUse, sessionToken, templateStudioPost]
  );

  const loadMore = useCallback(() => {
    if (!feed?.nextCursor) return;
    setExtraPosts((prev) => [...prev, ...(feed.posts as SocialPost[])]);
    setCursor(feed.nextCursor ?? undefined);
  }, [feed]);

  // createRequest is passed directly to the hub so navigation cannot race its mount.

  const [hideFeaturedOnMobile, setHideFeaturedOnMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => {
      setHideFeaturedOnMobile(mq.matches && !highlightPostId);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [highlightPostId]);

  const showFeaturedAboveFeed = Boolean(
    featuredPost && !hiddenPosts.includes(featuredPost._id) && !featuredPost.promotion && !isSearching && !savedFeed && !hideFeaturedOnMobile
  );

  const visibleFeedPosts = (
    immersive ? posts : hideFeaturedOnMobile && featuredPost && !featuredPost.promotion ? [featuredPost, ...feedPosts] : feedPosts
  ).filter(post => !hiddenPosts.includes(post._id));

  const composerProps = {
    sessionToken: sessionToken!,
    communitySlug,
    initialAction: composeAction,
    initialBody: composeInitialBody,
    initialPostType: composeInitialPostType,
    initialTeleprompter: composeInitialTeleprompter,
    initialMedia: composeInitialMedia,
    initialVisibility: composeInitialVisibility,
    remixSource: remixSource ?? undefined,
    remixMode,
    enableAIAssistant: features.enableAIEditing,
    enableMediaStudio: features.enableMediaStudio,
    profileId: activeProfileId ?? undefined,
    accounts,
    onActiveProfileChange: setActiveProfileId,
    onSubmit: handleCreate,
    onPosted: closeComposer,
  };

  // Unmount the entire feed playback tree while creating a post; CSS hiding does not release every Android decoder surface.
  if (sessionToken && composerOpen) {
    return <GigaSocialPanelErrorBoundary panelName="Create post"><GigaSocialComposerSheet open={composerOpen} onClose={closeComposer} {...composerProps} /></GigaSocialPanelErrorBoundary>;
  }

  return (
    <FeedVideoPlaybackProvider enabled={autoPlay && !paused}>
    <div className="gigasocial-feed-panel-compact gigasocial-stable min-w-0 max-w-full space-y-1.5 pb-20 sm:space-y-2.5 sm:pb-24">
      {lastHiddenPost ? <div className="flex items-center gap-3 px-3 text-sm" role="status">
        Post hidden for this visit.
        <button type="button" className="min-h-11 underline" onClick={() => {
          setHiddenPosts(ids => ids.filter(id => id !== lastHiddenPost));
          setLastHiddenPost(null);
        }}>Undo</button>
      </div> : null}
      {errorToast ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs text-amber-900" role="status">
          {errorToast}
        </p>
      ) : null}

      <div className="social-feed-tools space-y-2">
      {!isSearching && !savedFeed ? (
        <GigaSocialStoriesBarWithLive
          sessionToken={sessionToken}
          compact
          autoOpen={autoOpenStories}
          autoOpenRingId={autoOpenStoriesRing}
        />
      ) : null}

      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <GigaSocialSearchBar value={searchQuery} onChange={setSearchQuery} sessionToken={sessionToken} />
        </div>
        {features.enableDataSaver ? <DataSaverControl className="shrink-0 pt-0.5" /> : null}
        <label className="shrink-0 text-xs text-muted">
          <span className="sr-only">Discovery location</span>
          <select value={discoveryCountry} className="max-w-28 rounded-xl border border-border bg-background px-2 py-2 text-foreground" onChange={(event) => {
            const country = event.target.value as typeof discoveryCountry;
            setDiscoveryCountry(country);
            resetFeedPagination();
            try { localStorage.setItem("gigasocial:discovery-country", country); } catch { /* Preference still applies for this visit. */ }
          }}>
            <option value="">Location</option>
            {SOCIAL_BOOST_COUNTRIES.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}
          </select>
        </label>
      </div>

      </div>

      {socialOutbox.pendingCount > 0 ? (
        <p className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs text-sky-900" role="status">
          {socialOutbox.pendingCount} offline action{socialOutbox.pendingCount === 1 ? "" : "s"} waiting to sync
        </p>
      ) : null}

      {features.enableFeedCategories ? (
        <div className="social-feed-category-overlay min-w-0 overflow-x-auto">
          <FeedCategoryBar value={feedCategory} onChange={setFeedCategory} />
        </div>
      ) : null}

      <div
        className="hidden flex-wrap items-center gap-1.5 sm:flex sm:gap-2"
        role="tablist"
        aria-label="Filter feed by post type"
      >
        <FilterChip active={typeFilter === "all"} onClick={() => setTypeFilter("all")} label="All" />
        {POST_TYPE_OPTIONS.filter((t) =>
          ["education", "creator", "ai", "image"].includes(t.id)
        ).map((t) => (
          <FilterChip
            key={t.id}
            active={typeFilter === t.id}
            onClick={() => setTypeFilter(t.id)}
            label={t.label}
          />
        ))}
      </div>

      {showFeaturedAboveFeed && !immersive ? (
        hydrated ? (
          <GigaSocialFeaturedPlayer
            post={featuredPost!}
            autoPlay={autoPlay}
            paused={paused}
            sessionToken={sessionToken}
            onPause={pause}
            onTogglePause={toggle}
            enableSwipeSkip={getPostMediaKind(featuredPost) === "video" && videoPosts.length > 1}
            onSkipNext={
              getPostMediaKind(featuredPost) === "video" ? goToNextFeaturedVideo : undefined
            }
            onSkipPrevious={
              getPostMediaKind(featuredPost) === "video" ? goToPreviousFeaturedVideo : undefined
            }
            onVideoEnded={handleFeaturedVideoEnded}
            replayKey={featuredReplayKey}
            compact
            offlinePlayback={!effectiveOnline}
          />
        ) : (
          <div
            className="gigasocial-featured-slot min-h-[10rem] rounded-xl border border-accent/20 bg-card sm:min-h-[12rem]"
            aria-hidden
          />
        )
      ) : !isSearching && !savedFeed && !posts.length && !postsLoading ? (
        <GigaSocialFeedHero postCount={posts.length} compact />
      ) : null}

      {postsLoading ? (
        <FeedSkeletonList count={2} />
      ) : visibleFeedPosts.length === 0 ? (
        <div id="gigasocial-feed-posts">
          {features.enableDelightfulUX && !isSearching && typeFilter === "all" && !featuredPost ? (
            <SocialEmptyState
              icon={MessageCircle}
              title="No posts yet."
              description="Be the first to discover and follow creators in the community."
              secondaryLabel="Invite Friends"
              onSecondary={() => router.push("/gigasocial/?tab=profile")}
            />
          ) : (
            <EmptyState
              icon={MessageCircle}
              title={
                isSearching
                  ? "No matching posts"
                  : typeFilter === "all"
                    ? "No posts yet"
                    : `No ${typeFilter} posts yet`
              }
              description={
                isSearching
                  ? "Try different keywords or browse creators in the search dropdown."
                  : typeFilter === "all"
                    ? featuredPost
                      ? "More posts will appear here as the community shares."
                      : "Be the first to share something with the community."
                    : "Try another filter or be the first to post in this category."
              }
              showVision
            />
          )}
        </div>
      ) : (
        <div>
        <div className="social-display-settings">
          <button type="button" aria-label="Immersive view" aria-pressed={immersive} onClick={() => setImmersive(value => !value)}>
            {immersive ? "Card view" : "Full-screen feed"}
          </button>
        </div>
        <ul id="gigasocial-feed-posts" aria-label="Feed posts" tabIndex={immersive ? 0 : undefined}
          className={immersive ? "social-immersive-feed" : "space-y-3"}>
          {visibleFeedPosts.map((post, index) => (
            <LazyFeedItem
              key={post._id}
              eager={index < 2}
              minHeightClass="min-h-[10rem]"
            >
              <div id={`gigasocial-post-${post._id}`}>
              <GigaSocialPostCard
                post={post}
                sessionToken={sessionToken}
                feedPresentation
                immersive={immersive}
                onHide={hidePost}
                feedAutoPlay={autoPlay}
                feedPaused={paused}
                offlinePlayback={!effectiveOnline}
                canDelete={Boolean(
                  (myHandle && post.author.handle === myHandle) ||
                    (getUserEmail() && post.author.userId === getUserEmail())
                )}
                enableRemix={features.enableGigaRemix}
                enableUseAsTemplate={features.enableUseAsTemplate}
                enableEdit
                enablePostAIActions={features.enablePostAIActions}
                enablePostTips={features.enablePostTips}
                onEdit={handleEditPost}
                onRemix={
                  features.enableGigaRemix
                    ? (source) => {
                        if (!sessionToken) {
                          requireAuth();
                          return;
                        }
                        setRemixStudioPost(source);
                      }
                    : undefined
                }
                onUseAsTemplate={
                  features.enableUseAsTemplate
                    ? (source) => {
                        if (!sessionToken) {
                          requireAuth();
                          return;
                        }
                        setTemplateError(null);
                        setTemplateStudioPost(source);
                      }
                    : undefined
                }
                onRequireAuth={requireAuth}
                onLike={async (postId, liked) => {
                  if (!sessionToken) {
                    requireAuth();
                    return;
                  }
                  if (!effectiveOnline && features.enableSocialOutbox) {
                    await socialOutbox.enqueue(liked ? "like" : "unlike", { postId });
                    return;
                  }
                  await toggleLike({
                    sessionToken,
                    postId: postId as Id<"socialPosts">,
                  });
                }}
                onBookmark={async (postId) => {
                  if (!sessionToken) {
                    requireAuth();
                    return;
                  }
                  await toggleBookmark({
                    sessionToken,
                    postId: postId as Id<"socialPosts">,
                  });
                }}
                onShare={async (postId) => {
                  if (!sessionToken) {
                    requireAuth();
                    return;
                  }
                  await recordShare({
                    sessionToken,
                    postId: postId as Id<"socialPosts">,
                  });
                }}
                onDelete={async (postId) => {
                  if (!sessionToken) return;
                  await deletePost({
                    sessionToken,
                    postId: postId as Id<"socialPosts">,
                  });
                }}
                onPin={async (postId, pinned) => {
                  if (!sessionToken) return;
                  await setPostPinned({
                    sessionToken,
                    postId: postId as Id<"socialPosts">,
                    pinned,
                  });
                }}
              />
              </div>
            </LazyFeedItem>
          ))}
          {immersive && feed?.nextCursor && !savedFeed && !debouncedSearch.trim() ? (
            <li className="social-immersive-more"><Button type="button" variant="outline" onClick={loadMore} className="min-h-11">Load more</Button></li>
          ) : null}
        </ul>
        </div>
      )}

      {(!immersive || visibleFeedPosts.length === 0) && feed?.nextCursor && !savedFeed && !debouncedSearch.trim() ? (
        <div className="flex justify-center">
          <Button type="button" variant="outline" onClick={loadMore} className="min-h-11">
            Load more
          </Button>
        </div>
      ) : null}

      <nav className="social-feed-dock" aria-label="Feed navigation">
        <button type="button" aria-current="page" onClick={() => { const list = document.getElementById("gigasocial-feed-posts"); if (immersive) list?.scrollTo({ top: 0 }); else list?.scrollIntoView({ block: "start" }); }}><House />Feed</button>
        <button type="button" onClick={() => onNavigate("discover")}><Compass />Discover</button>
        <button type="button" className="social-feed-create" onClick={() => sessionToken ? setHubSignal(n => n + 1) : requireAuth()}><Plus />Create</button>
        <button type="button" className="relative" onClick={() => onNavigate("notifications")}
          aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}>
          <Bell />Notifications{unread > 0 ? <span aria-hidden className="social-dock-unread">{unread > 9 ? "9+" : unread}</span> : null}
        </button>
        <button type="button" onClick={() => onNavigate("profile")}><UserRound />Profile</button>
      </nav>
      <GigaSocialPanelErrorBoundary panelName="Create">
        <GigaCreatorHub
          openSignal={hubSignal}
          disabled={!sessionToken || composerOpen}
          onSelect={(action) => handleGigaCreate({ action })}
        />
      </GigaSocialPanelErrorBoundary>

      {features.enableAIStudio ? (
        <GigaSocialAIStudioHub
          open={aiStudioOpen}
          onClose={() => setAiStudioOpen(false)}
          onLaunch={handleAIStudioLaunch}
        />
      ) : null}

      {features.enableGigaRemix && remixStudioPost ? (
        <GigaRemixStudio
          open
          post={remixStudioPost}
          onClose={() => setRemixStudioPost(null)}
          onSelectMode={(mode) => {
            const source = remixStudioPost;
            setRemixStudioPost(null);
            openComposer("remix", source, { remixMode: mode });
          }}
        />
      ) : null}

      {features.enableUseAsTemplate && templateStudioPost ? (
        <GigaTemplateStudio
          open
          post={templateStudioPost}
          availableModes={templateAnalysis?.eligibility.availableModes ?? []}
          attributionLine={
            templateAnalysis?.eligibility.attributionLine ??
            `Inspired by a GigaSocial template by @${templateStudioPost.author.handle}.`
          }
          loading={templateBusy || templateAnalysis === undefined}
          error={
            templateError ??
            (templateAnalysis && !templateAnalysis.eligibility.eligible
              ? templateAnalysis.eligibility.reason ?? "Template use is not allowed."
              : null)
          }
          onClose={() => {
            setTemplateStudioPost(null);
            setTemplateError(null);
          }}
          onStart={handleStartTemplate}
        />
      ) : null}
    </div>
    </FeedVideoPlaybackProvider>
  );
});

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "min-h-8 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors sm:min-h-9 sm:px-3 sm:py-1.5 sm:text-xs",
        active
          ? "border-accent/40 bg-accent/10 text-foreground"
          : "border-border bg-white text-muted hover:border-accent/25 hover:text-foreground"
      )}
    >
      {label}
    </button>
  );
}
