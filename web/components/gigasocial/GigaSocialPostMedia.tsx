"use client";

import { getCameraFilterCss } from "@/lib/gigasocial/cameraFilters";
import {
  getPostAudioUrl,
  getPostImageFilterId,
  getPostMediaKind,
  getPostMediaUrls,
} from "@/lib/gigasocial/postMedia";
import type { SocialPost } from "@/lib/gigasocial/types";
import { cn } from "@/lib/utils";
import { usePhotoSequence } from "@/hooks/usePhotoSequence";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Music2, Pause, Play, Sun, Volume2, VolumeX } from "lucide-react";
import { type CSSProperties, memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GigaSocialMediaLightbox } from "@/components/gigasocial/GigaSocialMediaLightbox";
import {
  StoriesOfflineBadge,
  StoriesOfflineUnavailable,
} from "@/components/gigasocial/stories/StoriesOfflineIndicator";
import { useStoryOfflineMedia } from "@/hooks/useStoryOfflineMedia";
import {
  persistVideoMutedPreference,
  readVideoMutedPreference,
} from "@/lib/gigasocial/videoMutePreference";
import { useConnectionQuality } from "@/hooks/useConnectionQuality";
import { useGigaSocialFeatures } from "@/lib/gigasocial/featureFlags";
import {
  readDataSaverMode,
  readVideoQualityPreference,
  resolveAutoVideoQuality,
  resolveEffectiveDataSaver,
  shouldDeferMediaLoad,
  shouldUseUltraDataSaver,
  videoPreloadForQuality,
} from "@/lib/gigasocial/dataSaver";
import { pickAdaptiveStreamUrl } from "@/lib/gigasocial/adaptiveVideo";

interface GigaSocialPostMediaProps {
  post: SocialPost;
  autoPlay?: boolean;
  paused?: boolean;
  featured?: boolean;
  allowFullView?: boolean;
  immersive?: boolean;
  /** Stories viewer: resolve cached media for offline replay. */
  offlinePlayback?: boolean;
  className?: string;
  onUserPaused?: () => void;
  onVideoEnded?: () => void;
}

const SINGLE_IMAGE_MS = 4500;

export const GigaSocialPostMedia = memo(function GigaSocialPostMedia({
  post,
  autoPlay = false,
  paused = false,
  featured = false,
  allowFullView = false,
  immersive = false,
  offlinePlayback = false,
  className,
  onUserPaused,
  onVideoEnded,
}: GigaSocialPostMediaProps) {
  const features = useGigaSocialFeatures();
  const { saveData, isSlowNetwork } = useConnectionQuality();
  const mediaUrls = useMemo(() => getPostMediaUrls(post), [post]);
  const mediaKind = useMemo(() => getPostMediaKind(post), [post]);
  const offlineMedia = useStoryOfflineMedia(post, { enabled: offlinePlayback });
  const imageFilterStyle = useMemo(
    () => ({ filter: getCameraFilterCss(getPostImageFilterId(post)) }),
    [post]
  );
  const dataSaverMode = useMemo(() => {
    if (!features.enableDataSaver) return "off" as const;
    return resolveEffectiveDataSaver(readDataSaverMode(), { saveData, isSlowNetwork });
  }, [features.enableDataSaver, isSlowNetwork, saveData]);
  const videoQuality = useMemo(() => {
    if (!features.enableDataSaver) return "auto" as const;
    return resolveAutoVideoQuality(dataSaverMode, readVideoQualityPreference(), {
      isSlowNetwork,
      saveData,
    });
  }, [dataSaverMode, features.enableDataSaver, isSlowNetwork, saveData]);
  const primaryMediaUrl = offlinePlayback && offlineMedia.mediaUrl
    ? offlineMedia.mediaUrl
    : mediaUrls[0];
  const adaptive = useMemo(
    () => pickAdaptiveStreamUrl(primaryMediaUrl, undefined, videoQuality),
    [primaryMediaUrl, videoQuality]
  );
  const videoPosterUrl = offlinePlayback
    ? offlineMedia.posterUrl ?? post.videoThumbnailUrl
    : post.videoThumbnailUrl;
  const [activeImage, setActiveImage] = useState(0);
  const [galleryInteracting, setGalleryInteracting] = useState(false);
  const galleryTouchStart = useRef<{ x: number; y: number } | null>(null);
  const [muted, setMuted] = useState(false);
  const [browserMuted, setBrowserMuted] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [mediaUnlocked, setMediaUnlocked] = useState(false);
  const [forceFullVideo, setForceFullVideo] = useState(false);
  const videoStageRef = useRef<HTMLDivElement>(null);
  const [videoRatio, setVideoRatio] = useState<number>();
  const [fitMode, setFitMode] = useState<"fit" | "fill">("fit");
  const [enhanced, setEnhanced] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoTime, setVideoTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const userPausedVideo = useRef(false);
  const toggleVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedVideo.current = false;
      void video.play().catch(() => { video.muted = true; setBrowserMuted(true); void video.play().catch(() => undefined); });
    } else {
      userPausedVideo.current = true;
      video.pause();
    }
  }, []);
  const formatVideoTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
  useEffect(() => { setVideoTime(0); setVideoDuration(0); setVideoPlaying(false); userPausedVideo.current = false; }, [post._id, videoSrc]);
  const audioRef = useRef<HTMLAudioElement>(null);
  const effectiveMuted = muted || browserMuted;
  const shouldPlay = autoPlay && !paused && !lightboxUrl;
  const deferMedia =
    features.enableDataSaver &&
    shouldDeferMediaLoad(dataSaverMode) &&
    !mediaUnlocked &&
    !featured &&
    !shouldPlay;
  const ultraSaver = features.enableDataSaver && shouldUseUltraDataSaver(dataSaverMode);
  // An explicit user request to load the video must bypass audio-only and
  // adaptive data-saver variants, including Android's ultra-saver mode.
  const videoSrc = forceFullVideo ? primaryMediaUrl : adaptive.url;
  const audioOnlyPlayback =
    !forceFullVideo && (adaptive.audioOnly || (ultraSaver && mediaKind === "video"));
  const videoPreload = videoPreloadForQuality(
    forceFullVideo ? "720p" : videoQuality,
    shouldPlay
  );
  const frameClass = featured
    ? mediaKind === "video"
      ? "w-full bg-black object-contain aspect-[9/16]"
      : "w-full bg-black object-contain aspect-[4/5]"
    : "gigasocial-feed-media-frame w-full bg-black";

  const feedMediaWrapperClass = featured
    ? cn("relative overflow-hidden", className)
    : cn(
        "gigasocial-feed-media relative mt-3 overflow-hidden rounded-xl border border-border",
        allowFullView && "gigasocial-feed-media--expandable",
        mediaKind === "video" && "gigasocial-feed-media--video",
        mediaKind === "gallery" && "gigasocial-feed-media--gallery",
        mediaKind === "photo-music" && "gigasocial-feed-media--photo-music gigasocial-feed-media--gallery",
        className
      );

  const openLightbox = useCallback(
    (url: string) => {
      if (!allowFullView || featured) return;
      setLightboxUrl(url);
    },
    [allowFullView, featured]
  );

  const [stageFullscreen, setStageFullscreen] = useState(false);
  const fallbackVideoState = useRef<{ time: number; muted: boolean; playing: boolean } | undefined>(undefined);

  useEffect(() => {
    if (mediaKind !== "video") return;
    const sync = () => {
      const stage = videoStageRef.current;
      setStageFullscreen(Boolean(stage && stage === document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, [mediaKind]);

  const openVideoLightbox = useCallback(async () => {
    const stage = videoStageRef.current;
    const video = videoRef.current;
    if (!allowFullView || featured || !stage || !video) return;
    if (document.fullscreenElement === stage) {
      await document.exitFullscreen().catch(() => undefined);
      return;
    }
    if (stage.requestFullscreen) {
      try {
        await stage.requestFullscreen();
        return;
      } catch { /* Native fullscreen may be unavailable in an embedded view. */ }
    }
    const safari = video as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (safari.webkitEnterFullscreen) {
      try {
        safari.webkitEnterFullscreen();
        return;
      } catch { /* The video may not be ready for native fullscreen. */ }
    }
    const url = videoSrc ?? primaryMediaUrl;
    if (url) {
      fallbackVideoState.current = { time: video.currentTime, muted: video.muted, playing: !video.paused };
      video.pause();
      setLightboxUrl(url);
    }
  }, [allowFullView, featured, videoSrc, primaryMediaUrl]);

  const renderExpandableImage = (
    url: string,
    alt: string,
    imageClass: string,
    eager = false
  ) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt}
      className={cn("gigasocial-post-image", imageClass, allowFullView && !featured && "cursor-zoom-in")}
      style={imageFilterStyle.filter && imageFilterStyle.filter !== "none" ? imageFilterStyle : undefined}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager || featured ? "high" : "auto"}
      onClick={allowFullView && !featured ? () => { if (!suppressGalleryClick.current) openLightbox(url); } : undefined}
    />
  );

  const lightboxItems = useMemo(() => {
    if (!lightboxUrl || !allowFullView || featured) return null;
    if (mediaKind === "video") {
      return [{ url: lightboxUrl, kind: "video" as const, alt: "Full screen video", videoState: fallbackVideoState.current, enhanced }];
    }
    if (mediaKind === "gallery" || mediaKind === "photo-music") {
      return mediaUrls.map((url, i) => ({
        url,
        kind: "image" as const,
        alt: `Post photo ${i + 1}`,
      }));
    }
    return [{ url: lightboxUrl, kind: "image" as const, alt: "Full size post photo" }];
  }, [allowFullView, enhanced, featured, lightboxUrl, mediaKind, mediaUrls]);

  const lightboxInitialIndex = useMemo(() => {
    if (!lightboxUrl || !lightboxItems) return 0;
    const idx = lightboxItems.findIndex((item) => item.url === lightboxUrl);
    return idx >= 0 ? idx : 0;
  }, [lightboxItems, lightboxUrl]);

  const closeLightbox = useCallback((time?: number) => {
    const video = videoRef.current;
    if (video && time !== undefined && Number.isFinite(time) && video.readyState) {
      video.currentTime = time;
      if (fallbackVideoState.current?.playing && !paused) void video.play().catch(() => undefined);
    }
    setLightboxUrl(null);
  }, [paused]);

  const lightbox =
    lightboxItems && lightboxUrl && allowFullView && !featured ? (
      <GigaSocialMediaLightbox
        items={lightboxItems}
        initialIndex={lightboxInitialIndex}
        alt="Full size post media"
        onClose={closeLightbox}
      />
    ) : null;

  useEffect(() => { setVideoRatio(undefined); }, [videoSrc]);

  useEffect(() => {
    const pauseWhenHidden = () => {
      if (!document.hidden) return;
      videoRef.current?.pause();
      audioRef.current?.pause();
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => document.removeEventListener("visibilitychange", pauseWhenHidden);
  }, []);

  const notifyUserPaused = useCallback(() => {
    onUserPaused?.();
  }, [onUserPaused]);

  useEffect(() => {
    setActiveImage(0);
    setGalleryInteracting(false);
    setBrowserMuted(false);
    setMuted(readVideoMutedPreference());
    setMediaUnlocked(false);
    setForceFullVideo(false);
  }, [post._id]);

  useEffect(() => {
    if (!shouldPlay || mediaKind !== "image") return;
    const timer = window.setTimeout(() => {
      onVideoEnded?.();
    }, SINGLE_IMAGE_MS);
    return () => window.clearTimeout(timer);
  }, [mediaKind, onVideoEnded, post._id, shouldPlay]);

  const nextPhoto = useCallback(() => setActiveImage(i => (i + 1) % mediaUrls.length), [mediaUrls.length]);
  const previousPhoto = () => setActiveImage(i => (i + mediaUrls.length - 1) % mediaUrls.length);
  const sequence = usePhotoSequence(activeImage, mediaUrls.length,
    shouldPlay && !galleryInteracting && !lightboxUrl && (mediaKind === "gallery" || mediaKind === "photo-music"), nextPhoto);
  const suppressGalleryClick = useRef(false);
  const galleryControls = mediaUrls.length > 1 ? (
    <div className="social-photo-controls" role="group" aria-label="Photo controls"
      onTouchStart={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()}
      onDoubleClick={event => event.stopPropagation()}>
      <button type="button" aria-label="Previous photo" onClick={previousPhoto}><ChevronLeft /></button>
      <span>{activeImage + 1} / {mediaUrls.length}</span>
      {autoPlay && <button type="button" aria-label={sequence.playing ? "Pause slideshow" : "Play slideshow"}
        onClick={sequence.toggle}>{sequence.playing ? <Pause /> : <Play />}</button>}
      <button type="button" aria-label="Next photo" onClick={nextPhoto}><ChevronRight /></button>
    </div>
  ) : null;

  const gallerySwipeHandlers = {
    onTouchStart: (event: import("react").TouchEvent<HTMLDivElement>) => {
      suppressGalleryClick.current = false;
      const touch = event.touches[0];
      if (touch) galleryTouchStart.current = { x: touch.clientX, y: touch.clientY };
      setGalleryInteracting(true);
    },
    onTouchEnd: (event: import("react").TouchEvent<HTMLDivElement>) => {
      const start = galleryTouchStart.current;
      const touch = event.changedTouches[0];
      galleryTouchStart.current = null;
      if (start && touch) {
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          suppressGalleryClick.current = true;
          event.stopPropagation();
          setActiveImage((index) => (index + (dx < 0 ? 1 : mediaUrls.length - 1)) % mediaUrls.length);
        }
      }
      setGalleryInteracting(false);
    },
    onTouchCancel: () => {
      galleryTouchStart.current = null;
      setGalleryInteracting(false);
    },
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video || mediaKind !== "video") return;
    if (document.fullscreenElement && document.fullscreenElement === videoStageRef.current) return;

    if (!shouldPlay) {
      video.pause();
      return;
    }
    if (immersive && userPausedVideo.current) return;

    video.muted = effectiveMuted;
    void video.play().catch(() => {
      if (!muted) {
        video.muted = true;
        setBrowserMuted(true);
        void video.play().catch(() => {
          /* Browser may block autoplay until interaction */
        });
      }
    });
  }, [effectiveMuted, mediaKind, muted, shouldPlay, primaryMediaUrl, videoSrc, immersive]);

  useEffect(() => {
    if (!immersive || mediaKind !== "video" || typeof IntersectionObserver === "undefined") return;
    const stage = videoStageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry && entry.intersectionRatio < 0.5 && document.fullscreenElement !== stage) videoRef.current?.pause();
    }, { threshold: [0, 0.5] });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [immersive, mediaKind, videoSrc, deferMedia, audioOnlyPlayback]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || (mediaKind !== "audio" && mediaKind !== "photo-music")) return;

    if (!shouldPlay) {
      audio.pause();
      return;
    }

    void audio.play().catch(() => {
      // Unmuted autoplay is often blocked; start muted so the track still runs.
      audio.muted = true;
      void audio.play().catch(() => {
        /* Browser may block until interaction */
      });
    });
  }, [mediaKind, shouldPlay, post._id]);

  if (mediaKind === "none") return null;
  if (!mediaUrls.length && mediaKind !== "audio") return null;

  if (deferMedia) {
    return (
      <div className={feedMediaWrapperClass}>
        <button
          type="button"
          onClick={() => {
            setMediaUnlocked(true);
            if (mediaKind === "video") setForceFullVideo(true);
          }}
          className={cn(
            "flex w-full flex-col items-center justify-center gap-2 bg-zinc-900 text-white",
            featured ? frameClass : "gigasocial-feed-media-frame min-h-[12rem]"
          )}
          style={
            videoPosterUrl
              ? {
                  backgroundImage: `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.55)), url(${videoPosterUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        >
          <Play className="h-8 w-8" aria-hidden />
          <span className="text-xs font-medium">
            {ultraSaver ? "Ultra Data Saver — tap to load" : "Data Saver — tap to load media"}
          </span>
        </button>
      </div>
    );
  }

  if (mediaKind === "photo-music") {
    const audioUrl = getPostAudioUrl(post);
    const imageClass = featured ? frameClass : "gigasocial-feed-media-frame";
    const audioBar = audioUrl ? (
      <div className="flex items-center gap-3 border-t border-border bg-violet-50/80 px-3 py-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
          <Music2 className="h-5 w-5" aria-hidden />
        </div>
        <audio
          ref={audioRef}
          src={audioUrl}
          controls
          preload="metadata"
          className="min-w-0 flex-1"
          aria-label="Post music"
        />
      </div>
    ) : null;

    if (mediaUrls.length === 1) {
      return (
        <>
          <div className={feedMediaWrapperClass}>
            {renderExpandableImage(
              mediaUrls[0],
              "Photo with music",
              imageClass,
              featured && shouldPlay
            )}
            {audioBar}
          </div>
          {lightbox}
        </>
      );
    }

    return (
      <>
      <div className={cn(featured ? "space-y-2" : "mt-3 space-y-2")}>
        <div className={feedMediaWrapperClass} {...gallerySwipeHandlers}>
          {renderExpandableImage(
            mediaUrls[activeImage],
            `Photo with music ${activeImage + 1} of ${mediaUrls.length}`,
            cn(imageClass, "gigasocial-slideshow-frame"),
            featured && shouldPlay
          )}
          {galleryControls}
          {audioBar}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1" role="list" aria-label="Photo gallery">
          {mediaUrls.map((url, index) => (
            <button
              key={`${url}-${index}`}
              type="button"
              role="listitem"
              aria-label={`Show photo ${index + 1}`}
              aria-current={index === activeImage}
              onClick={() => setActiveImage(index)}
              className={cn(
                "relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border sm:h-16 sm:w-16",
                index === activeImage ? "border-accent ring-2 ring-accent/30" : "border-border"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt=""
                className="h-full w-full object-cover"
                style={imageFilterStyle}
                loading="lazy"
              />
              {index === 0 ? (
                <span className="absolute bottom-0 right-0 rounded-tl bg-black/60 px-1 text-[10px] text-white">
                  {mediaUrls.length}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>
      {lightbox}
      </>
    );
  }

  if (mediaKind === "video") {
    if (offlinePlayback && offlineMedia.unavailable && !offlineMedia.checkingCache) {
      return (
        <div className={feedMediaWrapperClass}>
          <StoriesOfflineUnavailable />
        </div>
      );
    }

    if (offlinePlayback && offlineMedia.checkingCache && !primaryMediaUrl) {
      return (
        <div className={cn(feedMediaWrapperClass, "flex min-h-[12rem] items-center justify-center")}>
          <p className="text-xs text-white/60">Loading cached story…</p>
        </div>
      );
    }

    if (audioOnlyPlayback) {
      return (
        <div className={feedMediaWrapperClass}>
          <div
            className={cn(
              "flex flex-col items-center justify-center gap-3 bg-zinc-950 text-white",
              featured ? frameClass : "gigasocial-feed-media-frame min-h-[12rem]"
            )}
            style={
              videoPosterUrl
                ? {
                    backgroundImage: `linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,.65)), url(${videoPosterUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : undefined
            }
          >
            <Music2 className="h-8 w-8" aria-hidden />
            <p className="text-xs font-medium">Audio only · Data Saver</p>
            {videoSrc ? (
              <audio
                ref={audioRef}
                src={videoSrc}
                controls
                preload="metadata"
                className="w-[90%]"
                aria-label="Post audio"
              />
            ) : null}
            <button
              type="button"
              onClick={() => {
                setForceFullVideo(true);
                setMediaUnlocked(true);
              }}
              className="rounded-full border border-white/30 px-3 py-1 text-[11px]"
            >
              Load video
            </button>
          </div>
        </div>
      );
    }

    return (
      <>
      <div
        ref={videoStageRef}
        data-media-fit={fitMode}
        className={cn(feedMediaWrapperClass, !featured && "gigasocial-adaptive-video")}
        style={videoRatio ? { "--social-video-ratio": videoRatio } as CSSProperties : undefined}
      >
        {offlineMedia.offlineAvailable ? (
          <div className="absolute left-3 top-3 z-10">
            <StoriesOfflineBadge />
          </div>
        ) : null}
        <video
          ref={videoRef}
          src={videoSrc ?? primaryMediaUrl}
          controls={!featured && !immersive}
          onClick={immersive ? toggleVideo : undefined}
          onPlay={() => setVideoPlaying(true)}
          onTimeUpdate={({ currentTarget }) => setVideoTime(currentTarget.currentTime)}
          onDurationChange={({ currentTarget }) => setVideoDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0)}
          controlsList={allowFullView ? "nofullscreen" : undefined}
          onLoadedMetadata={({ currentTarget }) => {
            const { videoWidth, videoHeight } = currentTarget;
            if (videoWidth && videoHeight) setVideoRatio(videoWidth / videoHeight);
          }}
          playsInline
          autoPlay={shouldPlay}
          preload={videoPreload}
          poster={videoPosterUrl}
          muted={effectiveMuted}
          className={cn(featured ? frameClass : "gigasocial-feed-media-frame", enhanced && "gigasocial-media-enhanced")}
          aria-label="Post video"
          onPause={(event) => {
            setVideoPlaying(false);
            if (!event.currentTarget.ended && shouldPlay) notifyUserPaused();
          }}
          onEnded={() => {
            setVideoPlaying(false);
            if (shouldPlay) onVideoEnded?.();
          }}
        />
        {shouldPlay && featured ? (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setMuted((value) => {
                const next = !value;
                persistVideoMutedPreference(next);
                if (!next) setBrowserMuted(false);
                return next;
              });
            }}
            onTouchStart={(event) => event.stopPropagation()}
            onTouchEnd={(event) => event.stopPropagation()}
            className={cn(
              "gigasocial-video-mute-btn absolute z-10 inline-flex items-center justify-center rounded-full text-white",
              featured
                ? "gigasocial-video-mute-btn--featured bottom-4 right-4 min-h-12 gap-1.5 px-3.5 py-2"
                : "bottom-3 right-3 h-9 w-9 bg-black/55"
            )}
            aria-label={effectiveMuted ? "Unmute video" : "Mute video"}
          >
            {effectiveMuted ? (
              <VolumeX className={featured ? "h-5 w-5 shrink-0" : "h-4 w-4"} aria-hidden />
            ) : (
              <Volume2 className={featured ? "h-5 w-5 shrink-0" : "h-4 w-4"} aria-hidden />
            )}
            {featured && effectiveMuted ? (
              <span className="text-xs font-semibold leading-none">Sound</span>
            ) : null}
          </button>
        ) : null}
        {allowFullView && !featured ? (
          <div className="gigasocial-video-toolbar" role="group" aria-label="Video display controls">
            {immersive && <>
              <button type="button" aria-label={videoPlaying ? "Pause video" : "Play video"} onClick={toggleVideo}>{videoPlaying ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}</button>
              <input type="range" className="social-video-progress" aria-label="Video progress" min={0} max={videoDuration || 1} step={0.1} value={Math.min(videoTime, videoDuration || 1)} disabled={!videoDuration} onChange={event => { const next = Number(event.target.value); if (videoRef.current) videoRef.current.currentTime = next; setVideoTime(next); }} />
              <span className="social-video-time">{formatVideoTime(videoTime)} / {formatVideoTime(videoDuration)}</span>
            </>}
            <button type="button" className="gigasocial-enhance-toggle" aria-pressed={enhanced} onClick={() => setEnhanced(value => !value)}>
              <Sun aria-hidden size={17} /> Enhance
            </button>
            <select aria-label="Video framing" value={fitMode}
              onChange={event => setFitMode(event.target.value as typeof fitMode)}>
              <option value="fit">Fit</option>
              <option value="fill">Fill</option>
            </select>
            <button type="button" aria-label={effectiveMuted ? "Unmute video" : "Mute video"}
              onClick={() => {
                const next = !effectiveMuted;
                if (videoRef.current) videoRef.current.muted = next;
                setMuted(next);
                setBrowserMuted(false);
                persistVideoMutedPreference(next);
              }}>
              {effectiveMuted ? <VolumeX size={17} aria-hidden /> : <Volume2 size={17} aria-hidden />}
            </button>
            <button type="button" onClick={() => void openVideoLightbox()}>
              {stageFullscreen ? <Minimize2 aria-hidden size={17} /> : <Maximize2 aria-hidden size={17} />}
              <span className={immersive ? "sr-only" : undefined}>{stageFullscreen ? "Exit full screen" : "Full screen"}</span>
            </button>
          </div>
        ) : null}
      </div>
      {lightbox}
      </>
    );
  }

  if (mediaKind === "audio") {
    const audioUrl = getPostAudioUrl(post);
    if (!audioUrl) return null;
    return (
      <div
        className={cn(
          "relative overflow-hidden bg-gradient-to-br from-violet-950 via-indigo-950 to-violet-900 text-white",
          featured ? "px-4 py-8" : "mt-3 rounded-xl border border-border px-4 py-6"
        )}
      >
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10">
            <Music2 className="h-8 w-8" aria-hidden />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">Audio post</p>
            <p className="truncate text-xs text-violet-200">{post.author.displayName}</p>
            <audio
              ref={audioRef}
              src={audioUrl}
              controls
              preload={shouldPlay ? "auto" : "metadata"}
              className="mt-3 w-full"
              onPause={(event) => {
                if (!event.currentTarget.ended && shouldPlay) notifyUserPaused();
              }}
            />
          </div>
          {shouldPlay ? (
            <button
              type="button"
              onClick={notifyUserPaused}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10"
              aria-label="Pause audio"
            >
              <Pause className="h-4 w-4" aria-hidden />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void audioRef.current?.play()}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10"
              aria-label="Play audio"
            >
              <Play className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      </div>
    );
  }

  if (mediaKind === "image") {
    return (
      <>
        <div className={feedMediaWrapperClass}>
          {renderExpandableImage(
            mediaUrls[0],
            "Post image",
            featured ? frameClass : "gigasocial-feed-media-frame",
            featured && shouldPlay
          )}
        </div>
        {lightbox}
      </>
    );
  }

  return (
    <>
    <div className={cn(featured ? "space-y-2" : "mt-3 space-y-2")}>
      <div className={feedMediaWrapperClass} {...gallerySwipeHandlers}>
        {renderExpandableImage(
          mediaUrls[activeImage],
          `Post image ${activeImage + 1} of ${mediaUrls.length}`,
          featured ? frameClass : "gigasocial-feed-media-frame",
          featured && shouldPlay
        )}
        {galleryControls}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1" role="list" aria-label="Image gallery">
        {mediaUrls.map((url, index) => (
          <button
            key={`${url}-${index}`}
            type="button"
            role="listitem"
            aria-label={`Show image ${index + 1}`}
            aria-current={index === activeImage}
            onClick={() => setActiveImage(index)}
            className={cn(
              "relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border sm:h-16 sm:w-16",
              index === activeImage ? "border-accent ring-2 ring-accent/30" : "border-border"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={url}
              alt=""
              className="h-full w-full object-cover"
              style={imageFilterStyle}
              loading="lazy"
            />
            {index === 0 && post.mediaType === "gallery" ? (
              <span className="absolute bottom-0 right-0 rounded-tl bg-black/60 px-1 text-[10px] text-white">
                {mediaUrls.length}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </div>
    {lightbox}
    </>
  );
});

interface PendingMediaPreviewProps {
  images: Array<{ id: string; previewUrl: string; name: string }>;
  video?: { previewUrl: string; name: string; durationSec: number; thumbnailUrl?: string };
  audio?: { name: string; durationSec: number };
  imageFilterId?: string;
  onRemoveImage: (id: string) => void;
  onRemoveVideo: () => void;
  onRemoveAudio?: () => void;
  compact?: boolean;
  locked?: boolean;
}

export const GigaSocialPendingMediaPreview = memo(function GigaSocialPendingMediaPreview({
  images,
  video,
  audio,
  imageFilterId = "none",
  onRemoveImage,
  onRemoveVideo,
  onRemoveAudio,
  compact = false,
  locked = false,
}: PendingMediaPreviewProps) {
  const imageFilterStyle = { filter: getCameraFilterCss(imageFilterId) };
  const [videoPreviewOpen, setVideoPreviewOpen] = useState(false);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const releaseLocalPreview = useCallback(() => {
    const video = localVideoRef.current;
    if (video) { video.pause(); video.removeAttribute("src"); try { video.load(); } catch { /* already released */ } }
  }, []);
  const bindLocalVideo = useCallback((node: HTMLVideoElement | null) => {
    if (localVideoRef.current && localVideoRef.current !== node) releaseLocalPreview();
    localVideoRef.current = node;
  }, [releaseLocalPreview]);
  const closeLocalPreview = () => { releaseLocalPreview(); setVideoPreviewOpen(false); };
  useEffect(() => {
    releaseLocalPreview(); setVideoPreviewOpen(false);
  }, [video?.previewUrl, locked, releaseLocalPreview]);
  if (!images.length && !video && !audio) return null;

  const imageMax = compact ? "aspect-square max-h-28" : "aspect-[4/5] max-h-44";

  return (
    <>
    <div className={cn(compact ? "mt-2 space-y-1.5" : "mt-3 space-y-2")}>
      {video ? (
        <div className="relative overflow-hidden rounded-xl border border-border bg-black">
          <button
            type="button"
            disabled={locked}
            onClick={() => setVideoPreviewOpen(true)}
            className="relative flex min-h-40 w-full items-center justify-center bg-black text-white"
            aria-label={`Play preview of ${video.name}`}
          >
            {video.thumbnailUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={video.thumbnailUrl}
                alt=""
                className="max-h-52 w-full object-contain"
                decoding="async"
              />
            ) : (
              <span className="flex h-40 w-full items-end justify-center bg-zinc-900 pb-4 text-xs text-zinc-300">Tap to preview video</span>
            )}
            <span className="absolute inset-0 flex items-center justify-center bg-black/10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black shadow-lg">
                <Play className="h-7 w-7 fill-current" aria-hidden />
              </span>
            </span>
          </button>
          <div className="flex items-center justify-between gap-2 px-3 py-2 text-xs text-zinc-200">
            <span className="truncate">{video.name}</span>
            <span>{Math.round(video.durationSec)}s</span>
          </div>
          <button
            type="button"
            disabled={locked}
            onClick={onRemoveVideo}
            className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-1 text-xs text-white"
            aria-label="Remove video"
          >
            Remove
          </button>
        </div>
      ) : null}

      {audio ? (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-violet-50/80 px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-2 truncate text-foreground">
            <Music2 className="h-4 w-4 shrink-0 text-violet-700" aria-hidden />
            {audio.name}
          </span>
          <span className="shrink-0 text-muted">{Math.round(audio.durationSec)}s</span>
          {onRemoveAudio ? (
            <button
              type="button"
              disabled={locked}
              onClick={onRemoveAudio}
              className="shrink-0 rounded-full bg-black/60 px-2 py-1 text-xs text-white"
              aria-label="Remove music"
            >
              Remove
            </button>
          ) : null}
        </div>
      ) : null}

      {images.length > 0 ? (
        <div className={cn("grid gap-2", compact ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-3")}>
          {images.map((image) => (
            <div key={image.id} className="relative overflow-hidden rounded-xl border border-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.previewUrl}
                alt={image.name}
                className={cn("w-full object-cover", imageMax)}
                style={imageFilterStyle}
              />
              <button
                type="button"
                disabled={locked}
                onClick={() => onRemoveImage(image.id)}
                className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-1 text-xs text-white"
                aria-label={`Remove ${image.name}`}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      ) : null}
    </div>
    {video && videoPreviewOpen && !locked && typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3"
            role="dialog"
            aria-modal="true"
            aria-label={`Video preview: ${video.name}`}
            onClick={closeLocalPreview}
          >
            <div className="relative flex max-h-full w-full max-w-3xl flex-col items-center gap-3">
              <button
                type="button"
                onClick={closeLocalPreview}
                className="self-end rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white"
                aria-label="Close video preview"
              >
                Close
              </button>
              <video
                key={video.previewUrl}
                ref={bindLocalVideo}
                src={video.previewUrl}
                controls
                playsInline
                preload="metadata"
                muted
                className="max-h-[78dvh] w-full rounded-lg bg-black object-contain"
                aria-label={`Preview ${video.name}`}
                onClick={(event) => event.stopPropagation()}
                onError={closeLocalPreview}
              />
              <p className="max-w-full truncate text-xs text-white/70">{video.name}</p>
            </div>
          </div>,
          document.body
        )
      : null}
    </>
  );
});
