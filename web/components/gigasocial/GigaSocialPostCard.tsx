"use client";

import { GigaSocialPostEditor } from "@/components/gigasocial/editor/GigaSocialPostEditor";
import { GigaRemixBadge, GigaRemixButton } from "@/components/gigasocial/remix/GigaRemixButton";
import { GigaTemplateButton } from "@/components/gigasocial/template/GigaTemplateButton";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { SocialPost } from "@/lib/gigasocial/types";
import { splitPostDisplay } from "@/lib/gigasocial/postDisplay";
import { formatRelativeTime } from "@/lib/datetime";
import { shareGigaSocialPost } from "@/lib/gigasocial/sharePost";
import { stripRemixMarker } from "@/lib/gigasocial/remixMeta";
import { getPostMediaKind, postHasVisualFeedMedia } from "@/lib/gigasocial/postMedia";
import type { SocialPostTypeId } from "@/lib/gigasocial/sections";
import { useFeedVideoPlayback } from "@/components/gigasocial/feed/FeedVideoPlaybackProvider";
import {
  Bookmark,
  Ellipsis,
  Eye,
  Flag,
  Heart,
  Megaphone,
  MessageCircle,
  Pencil,
  Pin,
  Share2,
  Trash2,
} from "lucide-react";
import dynamic from "next/dynamic";
import { memo, useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { GigaSocialCommentThread } from "@/components/gigasocial/GigaSocialCommentThread";
import { GigaSocialFanButton } from "@/components/gigasocial/fans/GigaSocialFanButton";
import { GigaSocialPostCaption } from "@/components/gigasocial/GigaSocialPostCaption";
import { GigaSocialPostMedia } from "@/components/gigasocial/GigaSocialPostMedia";
import { GigaSocialProfileLink } from "@/components/gigasocial/GigaSocialProfileLink";
import { VerifiedBadge } from "@/components/gigasocial/VerifiedBadge";
import { GigaSocialBoostDialog } from "@/components/gigasocial/economy/GigaSocialBoostDialog";
import { GigaSocialTipButton } from "@/components/gigasocial/economy/GigaSocialTipButton";
import { GigaSocialReportDialog } from "@/components/gigasocial/trust/GigaSocialReportDialog";
import { getUserEmail } from "@/lib/auth";
import { useRecordGigaSocialPostView } from "@/hooks/useRecordGigaSocialPostView";
import { useGigaSocialFeatures } from "@/lib/gigasocial/featureFlags";
import { canShowTemplateButton } from "@/lib/gigasocial/templateVisibility";
import { triggerHaptic } from "@/lib/gigasocial/haptics";

const GigaSocialPostAIActions = dynamic(
  () =>
    import("@/components/gigasocial/ai/GigaSocialPostAIActions").then((m) => ({
      default: m.GigaSocialPostAIActions,
    })),
  { ssr: false, loading: () => null }
);

interface GigaSocialPostCardProps {
  post: SocialPost;
  sessionToken: string | null;
  onLike: (postId: string, liked: boolean) => Promise<void>;
  onBookmark: (postId: string, bookmarked: boolean) => Promise<void>;
  onShare: (postId: string) => Promise<void>;
  onHide?: (postId: string) => void;
  onDelete?: (postId: string) => Promise<void>;
  onPin?: (postId: string, pinned: boolean) => Promise<void>;
  onEdit?: (
    postId: string,
    args: {
      body: string;
      postType: SocialPostTypeId;
      templatePolicy?: "off" | "fans" | "public" | "owner";
    }
  ) => Promise<void>;
  onRemix?: (post: SocialPost) => void;
  onUseAsTemplate?: (post: SocialPost) => void;
  onRequireAuth?: () => void;
  canDelete?: boolean;
  enableEdit?: boolean;
  enableRemix?: boolean;
  enableUseAsTemplate?: boolean;
  enablePostAIActions?: boolean;
  enablePostTips?: boolean;
  feedPresentation?: boolean;
  immersive?: boolean;
  feedAutoPlay?: boolean;
  feedPaused?: boolean;
  /** Use IndexedDB-cached blobs when offline. */
  offlinePlayback?: boolean;
}

export const GigaSocialPostCard = memo(function GigaSocialPostCard({
  post,
  sessionToken,
  onLike,
  onBookmark,
  onShare,
  onHide,
  onDelete,
  onPin,
  onEdit,
  onRemix,
  onUseAsTemplate,
  onRequireAuth,
  canDelete = false,
  enableEdit = true,
  enableRemix = false,
  enableUseAsTemplate = false,
  enablePostAIActions = false,
  /** Tips are open on all posts/photos/videos — not gated by monetisation acceptance. */
  enablePostTips = true,
  feedPresentation = false,
  immersive = false,
  feedAutoPlay = false,
  feedPaused = false,
  offlinePlayback = false,
}: GigaSocialPostCardProps) {
  const features = useGigaSocialFeatures();
  const { ref: viewRef, recordedViewCount } =
    useRecordGigaSocialPostView<HTMLElement>(post._id);
  const [liked, setLiked] = useState(Boolean(post.likedByMe));
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [bookmarked, setBookmarked] = useState(Boolean(post.bookmarkedByMe));
  const [shareCount, setShareCount] = useState(post.shareCount);
  const [viewCount, setViewCount] = useState(post.viewCount ?? 0);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [actionsOpen, setActionsOpen] = useState(false);
  const actionsId = useId();
  const commentsRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = commentsRef.current;
    if (commentsOpen && dialog && !dialog.open) dialog.showModal();
    else if (!commentsOpen && dialog?.open) dialog.close();
  }, [commentsOpen]);
  const optionsRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (actionsOpen) optionsRef.current?.showModal();
  }, [actionsOpen]);
  const [editorOpen, setEditorOpen] = useState(false);
  const [boostOpen, setBoostOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [following, setFollowing] = useState(Boolean(post.author.supportingByMe));
  const [heartBurst, setHeartBurst] = useState(false);
  const [pinned, setPinned] = useState(Boolean(post.pinnedAt));
  const lastTapRef = useRef(0);
  const myUserId = useMemo(() => getUserEmail(), []);
  const showTemplateButton = useMemo(
    () => enableUseAsTemplate && Boolean(onUseAsTemplate) && canShowTemplateButton(post, myUserId),
    [enableUseAsTemplate, myUserId, onUseAsTemplate, post]
  );

  useEffect(() => {
    setPinned(Boolean(post.pinnedAt));
  }, [post._id, post.pinnedAt]);

  useEffect(() => {
    setViewCount(post.viewCount ?? 0);
  }, [post._id, post.viewCount]);

  useEffect(() => {
    if (typeof recordedViewCount === "number") {
      setViewCount(recordedViewCount);
    }
  }, [recordedViewCount]);

  // Cache viewed visual posts so offline reopen is near-instant.
  useEffect(() => {
    if (offlinePlayback || typeof navigator === "undefined" || !navigator.onLine) return;
    if (!postHasVisualFeedMedia(post)) return;
    const timer = window.setTimeout(() => {
      void import("@/lib/gigasocial/feedMediaCache").then(({ cacheFeedPostMedia }) =>
        cacheFeedPostMedia(post)
      );
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [offlinePlayback, post]);
  const isOwnPost = Boolean(
    myUserId && post.author.userId && myUserId === post.author.userId
  );
  const canFollow = Boolean(sessionToken && post.author.userId && !isOwnPost);
  const canTip = Boolean(
    enablePostTips && sessionToken && post.author.userId && !isOwnPost
  );
  const canPin = Boolean(sessionToken && isOwnPost && onPin);

  const handlePin = useCallback(async () => {
    if (!canPin || busy || !onPin) return;
    const next = !pinned;
    setPinned(next);
    setBusy(true);
    setError(null);
    try {
      await onPin(post._id, next);
    } catch (e) {
      setPinned(!next);
      setError(e instanceof Error ? e.message : "Could not update pin.");
    } finally {
      setBusy(false);
    }
  }, [busy, canPin, onPin, pinned, post._id]);

  const displayBody = useMemo(() => stripRemixMarker(post.body), [post.body]);
  const display = useMemo(() => splitPostDisplay(displayBody), [displayBody]);
  const isVisualPost = useMemo(() => postHasVisualFeedMedia(post), [post]);
  const visualMediaKind = useMemo(
    () => (isVisualPost ? getPostMediaKind(post) : null),
    [isVisualPost, post]
  );
  const shouldAutoPlayMedia =
    feedAutoPlay &&
    !feedPaused &&
    (visualMediaKind === "video" || visualMediaKind === "photo-music" || visualMediaKind === "gallery");
  const { observeVideo, isActiveVideo } = useFeedVideoPlayback();
  const videoRegionRef = useCallback(
    (element: HTMLDivElement | null) => {
      if (shouldAutoPlayMedia) {
        observeVideo(post._id, element);
      } else {
        observeVideo(post._id, null);
      }
    },
    [observeVideo, post._id, shouldAutoPlayMedia]
  );

  const captionBlock = display.title ? (
    <>
      <h2 className={cn("gigasocial-post-title", isVisualPost ? "line-clamp-1" : "mt-4")}>
        {display.title}
      </h2>
      {(display.description || post.hashtags?.length) ? (
        <GigaSocialPostCaption
          className={isVisualPost ? "mt-1" : "mt-2"}
          description={display.description}
          hashtags={post.hashtags}
        />
      ) : null}
    </>
  ) : (
    <GigaSocialPostCaption
      className={isVisualPost ? undefined : "mt-3"}
      description={display.description}
      hashtags={post.hashtags}
    />
  );

  const promptAuth = useCallback(() => {
    onRequireAuth?.();
    window.dispatchEvent(new CustomEvent("gigasocial:require-auth"));
  }, [onRequireAuth]);

  const handleLike = useCallback(
    async (forceLike = false) => {
      if (!sessionToken) {
        promptAuth();
        return;
      }
      if (busy) return;
      const next = forceLike ? true : !liked;
      if (forceLike && liked) {
        setHeartBurst(true);
        window.setTimeout(() => setHeartBurst(false), 450);
        return;
      }
      setLiked(next);
      setLikeCount((c) => Math.max(0, c + (next ? 1 : -1)));
      if (next) {
        setHeartBurst(true);
        window.setTimeout(() => setHeartBurst(false), 450);
        triggerHaptic("success", features.enableHaptics);
      }
      setBusy(true);
      setError(null);
      try {
        await onLike(post._id, next);
      } catch (e) {
        setLiked(!next);
        setLikeCount((c) => Math.max(0, c + (next ? -1 : 1)));
        setError(e instanceof Error ? e.message : "Could not update like.");
        triggerHaptic("error", features.enableHaptics);
      } finally {
        setBusy(false);
      }
    },
    [busy, features.enableHaptics, liked, onLike, post._id, promptAuth, sessionToken]
  );

  const handleDoubleTapLike = useCallback(() => {
    const now = Date.now();
    if (now - lastTapRef.current < 280) {
      void handleLike(true);
      lastTapRef.current = 0;
      return;
    }
    lastTapRef.current = now;
  }, [handleLike]);

  async function handleBookmark() {
    if (!sessionToken) {
      promptAuth();
      return;
    }
    if (busy) return;
    const next = !bookmarked;
    setBookmarked(next);
    setBusy(true);
    try {
      await onBookmark(post._id, next);
    } catch {
      setBookmarked(!next);
    } finally {
      setBusy(false);
    }
  }

  async function handleShare() {
    if (busy) return;
    setBusy(true);
    try {
      const result = await shareGigaSocialPost(post);
      if (result.ok) {
        setShareCount((c) => c + 1);
        if (sessionToken) {
          await onShare(post._id);
        }
      }
    } catch {
      /* cancelled */
    } finally {
      setBusy(false);
    }
  }

  const authorHeader = (
      <header
        className={cn(
          "flex min-w-0 items-start justify-between gap-2 sm:gap-3",
          isVisualPost && "gigasocial-post-card__chrome px-3 pt-3 sm:px-4"
        )}
      >
        <div className="min-w-0 flex-1">
          <GigaSocialProfileLink
            handle={post.author.handle}
            displayName={post.author.displayName}
            avatarUrl={post.author.avatarUrl}
            avatarSize="md"
            showFollowOnAvatar={canFollow}
            creatorId={post.author.userId}
            sessionToken={sessionToken}
            supporting={following}
            onFollowChange={setFollowing}
          >
            <span className="flex min-w-0 items-center gap-1">
              <span className="truncate text-sm font-semibold text-foreground">
                {post.author.displayName}
              </span>
              <VerifiedBadge verified={post.author.verified} />
            </span>
            <span className="block truncate text-xs text-muted">
              @{post.author.handle} · {formatRelativeTime(post.createdAt)}
              {post.communitySlug ? ` · ${post.communitySlug}` : ""}
            </span>
          </GigaSocialProfileLink>
        </div>
        <div className="flex max-w-[42%] shrink-0 flex-col items-end gap-1.5">
          {canFollow ? (
            <GigaSocialFanButton
              sessionToken={sessionToken!}
              creatorId={post.author.userId!}
              supporting={following}
              useFollowLabels
              compact
              onChange={setFollowing}
            />
          ) : !sessionToken && post.author.userId && !isOwnPost ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="min-h-11"
              onClick={promptAuth}
            >
              Follow
            </Button>
          ) : null}
          <span className="rounded-full bg-muted/10 px-2 py-0.5 text-xs capitalize text-muted">
            {post.postType}
          </span>
          {pinned ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent">
              <Pin className="h-3 w-3" aria-hidden />
              Pinned
            </span>
          ) : null}
        </div>
      </header>
  );

  return (
    <article
      ref={viewRef}
      className={cn(
        "gigasocial-post-card saas-card rounded-2xl border border-border",
        immersive && "social-immersive-post",
        isVisualPost
          ? cn(
              "gigasocial-post-card--visual",
              visualMediaKind === "video"
                ? "gigasocial-post-card--video"
                : visualMediaKind === "gallery" || visualMediaKind === "photo-music"
                  ? "gigasocial-post-card--gallery"
                  : "gigasocial-post-card--photo"
            )
          : "p-4"
      )}
    >
      {(!feedPresentation || !isVisualPost) && authorHeader}
      {post.promotion && (
        <div className="flex items-center justify-between gap-3 border-y border-border px-3 py-2 text-sm">
          <span className="text-muted">Sponsored</span>
          {post.promotion.website && (
            <a className="font-semibold text-accent underline" href={post.promotion.website} target="_blank" rel="noopener noreferrer sponsored">Visit website</a>
          )}
        </div>
      )}

      <GigaRemixBadge
        post={post}
        className={isVisualPost ? "gigasocial-post-card__chrome px-4" : undefined}
      />

      {isVisualPost ? (
        <div className="gigasocial-post-card__content">
          <div
            ref={
              visualMediaKind === "video" || visualMediaKind === "photo-music" || visualMediaKind === "gallery"
                ? videoRegionRef
                : undefined
            }
            className="gigasocial-post-card__media-region relative"
            onDoubleClick={(event) => {
              if ((event.target as Element).closest("button,a,video,.social-stage-caption")) return;
              if (!sessionToken) {
                promptAuth();
                return;
              }
              void handleLike(true);
            }}
            onTouchEnd={(event) => {
              if ((event.target as Element).closest("button,a,video,.social-stage-caption")) return;
              if (!sessionToken) {
                // Single tap on media should not spam auth; only double-tap likes prompt.
                const now = Date.now();
                if (now - lastTapRef.current < 280) {
                  promptAuth();
                  lastTapRef.current = 0;
                  event.preventDefault();
                } else {
                  lastTapRef.current = now;
                }
                return;
              }
              handleDoubleTapLike();
            }}
          >
            <GigaSocialPostMedia
              post={post}
              allowFullView
              immersive={immersive}
              autoPlay={shouldAutoPlayMedia && isActiveVideo(post._id)}
              paused={feedPaused || actionsOpen || commentsOpen}
              offlinePlayback={offlinePlayback}
            />
            {feedPresentation && (
              <div className="social-stage-caption">
                {authorHeader}
                <div className="social-stage-copy">{captionBlock}</div>
              </div>
            )}
            {heartBurst ? (
              <span
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
                aria-hidden
              >
                <Heart className="h-16 w-16 fill-white text-white drop-shadow-lg" />
              </span>
            ) : null}
            {/* Like + Tip on media for thumb reach (photos/videos). */}
            <div
              className="gigasocial-post-card__media-actions"
              onClick={(e) => e.stopPropagation()}
              onDoubleClick={(e) => e.stopPropagation()}
              onTouchEnd={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                disabled={busy}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  if (!sessionToken) {
                    promptAuth();
                    return;
                  }
                  void handleLike();
                }}
                className={cn(
                  "gigasocial-post-card__media-action",
                  "gigasocial-reaction-like",
                  liked && "gigasocial-post-card__media-action--liked"
                )}
                aria-label={liked ? "Unlike" : "Like"}
                aria-pressed={liked}
              >
                <Heart
                  className={cn("h-5 w-5", liked && "fill-current")}
                  aria-hidden
                />
                <span>{likeCount}</span>
              </button>
              <button type="button" aria-label="Open comments" aria-expanded={commentsOpen}
                className="gigasocial-post-card__media-action" onClick={() => setCommentsOpen(open => !open)}>
                <MessageCircle className="h-5 w-5" aria-hidden /><span>{post.commentCount}</span>
              </button>
              <button type="button" aria-label="Share post" disabled={busy} className="gigasocial-post-card__media-action" onClick={() => void handleShare()}>
                <Share2 className="h-5 w-5" aria-hidden /><span>{shareCount}</span>
              </button>
              <button type="button" aria-label={bookmarked ? "Unsave post" : "Save post"}
                aria-pressed={bookmarked} disabled={busy} className="gigasocial-post-card__media-action social-save-action"
                onClick={() => void handleBookmark()}>
                <Bookmark className={cn("h-5 w-5", bookmarked && "fill-current")} aria-hidden />
                <span>{bookmarked ? "Saved" : "Save"}</span>
              </button>
              {canTip ? (
                <GigaSocialTipButton
                  sessionToken={sessionToken!}
                  creatorId={post.author.userId!}
                  postId={post._id}
                  onMedia
                  disabled={busy}
                />
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <>
          {captionBlock}
          <GigaSocialPostMedia post={post} offlinePlayback={offlinePlayback} />
        </>
      )}

      {error ? (
        <p
          className={cn("text-xs text-red-700", isVisualPost ? "px-4 pt-2" : "mt-2")}
          role="alert"
        >
          {error}
        </p>
      ) : null}
      {statusMessage ? (
        <p
          className={cn("text-xs text-emerald-800", isVisualPost ? "px-4 pt-2" : "mt-2")}
          role="status"
        >
          {statusMessage}
        </p>
      ) : null}

      <div
        className={cn(
          "gigasocial-post-card__footer bg-white",
          isVisualPost && "gigasocial-post-card__footer--visual"
        )}
      >
        {isVisualPost && !feedPresentation && (display.title || display.description || post.hashtags?.length) ? (
          <div className="gigasocial-post-card__meta px-4 pt-2">{captionBlock}</div>
        ) : null}

        <div className={cn(
          "gigasocial-post-card__actions flex min-w-0 items-center gap-1 border-t border-border",
          isVisualPost ? "px-3 sm:px-4" : "mt-3"
        )}>
          {!isVisualPost ? <ActionButton
            label={`Comments · ${post.commentCount}`}
            icon={MessageCircle}
            expanded={commentsOpen}
            onClick={() => {
              setActionsOpen(false);
              setCommentsOpen((open) => !open);
            }}
          /> : null}
          <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted" aria-label={`${viewCount} views`}>
            <Eye className="h-3.5 w-3.5" aria-hidden />
            {viewCount}
          </span>
          <button
            type="button"
            className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-full text-muted hover:bg-accent/10 hover:text-accent focus-visible:outline-accent"
            aria-label="More post actions"
            aria-expanded={actionsOpen}
            aria-controls={actionsId}
            onClick={() => {
              setCommentsOpen(false);
              setActionsOpen((open) => !open);
            }}
          >
            <Ellipsis className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <dialog id={actionsId} ref={optionsRef} className="social-options-sheet" aria-label="Post options"
          onClose={() => setActionsOpen(false)} onClick={event => {
            if (event.target === event.currentTarget) optionsRef.current?.close();
          }}>
          {actionsOpen ? (
            <div className="mx-3 mb-2 rounded-xl border border-border bg-accent/5 p-2 sm:mx-4">
              <header className="mb-3 flex items-center justify-between"><h3 className="font-bold">Post options</h3>
                <button type="button" aria-label="Close post options" onClick={() => optionsRef.current?.close()}>✕</button>
              </header>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {/* Like/Tip live on media for visual posts; keep in footer for text posts. */}
                {!isVisualPost ? (
                  <ActionButton
                    active={liked}
                    label={`${liked ? "Unlike" : "Like"} · ${likeCount}`}
                    icon={Heart}
                    onClick={() => { optionsRef.current?.close(); void handleLike(); }}
                    disabled={busy}
                    className="gigasocial-reaction-like"
                  />
                ) : null}
                <ActionButton
                  compact={isVisualPost}
                  label={`Share · ${shareCount}`}
                  icon={Share2}
                  onClick={() => { optionsRef.current?.close(); void handleShare(); }}
                  disabled={busy}
                />
                <ActionButton
                  compact={isVisualPost}
                  active={bookmarked}
                  label={bookmarked ? "Unsave" : "Save"}
                  icon={Bookmark}
                  onClick={() => { optionsRef.current?.close(); void handleBookmark(); }}
                  disabled={busy}
                />
                {!isVisualPost && canTip ? (
                  <GigaSocialTipButton
                    sessionToken={sessionToken!}
                    creatorId={post.author.userId!}
                    postId={post._id}
                    disabled={busy}
                  />
                ) : null}
                {enableRemix && onRemix ? (
                  <GigaRemixButton
                    disabled={busy}
                    onRemix={() => {
                      if (!sessionToken) {
                        optionsRef.current?.close(); promptAuth();
                        return;
                      }
                      optionsRef.current?.close(); onRemix(post);
                    }}
                  />
                ) : null}
                {showTemplateButton ? (
                  <GigaTemplateButton
                    disabled={busy}
                    onUseTemplate={() => {
                      if (!sessionToken) {
                        optionsRef.current?.close(); promptAuth();
                        return;
                      }
                      optionsRef.current?.close(); onUseAsTemplate!(post);
                    }}
                  />
                ) : null}
                {isOwnPost && sessionToken ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="text-accent"
                    onClick={() => { optionsRef.current?.close(); setBoostOpen(true); }}
                    aria-label="Boost post"
                  >
                    <Megaphone className="h-4 w-4" aria-hidden />
                    Boost
                  </Button>
                ) : null}
                {canPin ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className={pinned ? "text-accent" : "text-muted"}
                    onClick={() => void handlePin()}
                    aria-label={pinned ? "Unpin post" : "Pin post"}
                    aria-pressed={pinned}
                  >
                    <Pin className="h-4 w-4" aria-hidden />
                    {pinned ? "Unpin" : "Pin"}
                  </Button>
                ) : null}
                {canDelete && enableEdit && onEdit ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="text-muted"
                    onClick={() => { optionsRef.current?.close(); setEditorOpen(true); }}
                    aria-label="Edit post"
                  >
                    <Pencil className="h-4 w-4" aria-hidden />
                    Edit
                  </Button>
                ) : null}
                {canDelete && onDelete ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="text-red-700"
                    onClick={() => void onDelete(post._id)}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden />
                    Delete
                  </Button>
                ) : null}
                {!isOwnPost ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="text-muted"
                    onClick={() => {
                      if (!sessionToken) {
                        optionsRef.current?.close(); promptAuth();
                        return;
                      }
                      setStatusMessage(null);
                      optionsRef.current?.close(); setReportOpen(true);
                    }}
                    aria-label="Report post"
                  >
                    <Flag className="h-4 w-4" aria-hidden />
                    Report
                  </Button>
                ) : null}
              </div>
              {onHide ? <button type="button" className="px-2 text-sm underline"
                onClick={() => { optionsRef.current?.close(); onHide(post._id); }}>Hide post</button> : null}
              {enablePostAIActions ? <GigaSocialPostAIActions post={post} compact={isVisualPost} /> : null}
            </div>
          ) : null}
        </dialog>

        <dialog ref={commentsRef} className="social-options-sheet social-comments-sheet" aria-label="Post comments"
          onClose={() => setCommentsOpen(false)} onClick={event => {
            if (event.target === event.currentTarget) commentsRef.current?.close();
          }}>
          {commentsOpen ? (
            <div className="px-3">
              <header className="mb-2 flex items-center justify-between gap-2">
                <h3 className="font-semibold">Comments</h3>
                <button type="button" className="min-w-11" aria-label="Close comments" onClick={() => commentsRef.current?.close()}>
                  <span aria-hidden>✕</span>
                </button>
              </header>
              <GigaSocialCommentThread
                postId={post._id}
                sessionToken={sessionToken}
                postAuthorUserId={post.author.userId}
                onRequireAuth={onRequireAuth}
              />
            </div>
          ) : null}
        </dialog>
      </div>

      {editorOpen && onEdit ? (
        <div className="mt-4">
          <GigaSocialPostEditor
            post={{ ...post, body: displayBody }}
            onClose={() => setEditorOpen(false)}
            onSave={async (args) => {
              await onEdit(post._id, args);
              setEditorOpen(false);
            }}
          />
        </div>
      ) : null}

      {isOwnPost && sessionToken ? (
        <GigaSocialBoostDialog
          open={boostOpen}
          onClose={() => setBoostOpen(false)}
          sessionToken={sessionToken}
          postId={post._id}
          postPreview={displayBody.slice(0, 160)}
        />
      ) : null}

      {!isOwnPost ? (
        <GigaSocialReportDialog
          open={reportOpen}
          sessionToken={sessionToken}
          target={{ targetType: "post", postId: post._id }}
          title="Report post"
          onClose={() => setReportOpen(false)}
          onRequireAuth={promptAuth}
          onSubmitted={(message) => setStatusMessage(message)}
        />
      ) : null}
    </article>
  );
});

function ActionButton({
  icon: Icon,
  label,
  onClick,
  active,
  disabled,
  compact = false,
  expanded,
  className,
}: {
  icon: typeof Heart;
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  compact?: boolean;
  expanded?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-expanded={expanded}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center rounded-full font-medium",
        compact
          ? "min-h-8 gap-1 px-2 py-1 text-[11px]"
          : "min-h-9 gap-1.5 px-3 py-1.5 text-xs",
        active ? "bg-red-50 text-red-700" : "text-muted hover:bg-muted/10 hover:text-foreground",
        disabled && "opacity-50",
        className
      )}
    >
      <Icon
        className={cn(compact ? "h-3.5 w-3.5" : "h-4 w-4", active && "fill-current")}
        aria-hidden
      />
      {label}
    </button>
  );
}
