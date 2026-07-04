'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface VideoPlayerProps {
  /** Local fallback video path (public/videos/*.mp4). Required unless youtubeId is given. */
  src?: string;
  /** Unlisted/public YouTube video ID. When present, this plays first; src becomes the "local backup" option. */
  youtubeId?: string;
  /** Local poster/thumbnail path — always served from /public, never a third-party host. */
  poster?: string;
  title?: string;
  className?: string;
  autoplayOnView?: boolean;
}

/**
 * Video player with two source modes:
 *  - youtubeId set  -> plays an unlisted YouTube embed (click-to-load, using the
 *    privacy-enhanced youtube-nocookie.com domain). If a local `src` is also given,
 *    a small "Play local backup" toggle appears in case the YouTube video is
 *    region-blocked, taken down, or otherwise unavailable.
 *  - youtubeId absent -> falls back to the local custom <video> player (src required).
 */
export default function VideoPlayer({ src, youtubeId, poster, title, className = '', autoplayOnView = false }: VideoPlayerProps) {
  const [useLocalBackup, setUseLocalBackup] = useState(false);

  const showYouTube = Boolean(youtubeId) && !useLocalBackup;

  if (showYouTube) {
    return (
      <YouTubeEmbed
        youtubeId={youtubeId as string}
        poster={poster}
        title={title}
        className={className}
        hasLocalBackup={Boolean(src)}
        onUseLocalBackup={() => setUseLocalBackup(true)}
      />
    );
  }

  if (!src) return null;

  return (
    <LocalVideoPlayer
      src={src}
      poster={poster}
      title={title}
      className={className}
      autoplayOnView={autoplayOnView}
      showBackToYouTube={Boolean(youtubeId)}
      onBackToYouTube={() => setUseLocalBackup(false)}
    />
  );
}

/* ─────────────────────────────────────────────────────────────
   YouTube embed — click-to-load poster, unlisted-video friendly
   ───────────────────────────────────────────────────────────── */
function YouTubeEmbed({
  youtubeId,
  poster,
  title,
  className,
  hasLocalBackup,
  onUseLocalBackup,
}: {
  youtubeId: string;
  poster?: string;
  title?: string;
  className?: string;
  hasLocalBackup: boolean;
  onUseLocalBackup: () => void;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative group rounded-2xl overflow-hidden bg-black ${className}`}>
      {loaded ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&controls=1&enablejsapi=1&iv_load_policy=3`}
          title={title || 'YouTube video player'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          onClick={() => setLoaded(true)}
          className="absolute inset-0 w-full h-full flex items-center justify-center group/play"
          aria-label="Play video"
        >
          {poster && (
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${poster})` }} />
          )}
          <div className="absolute inset-0 bg-black/25" />
          <div className="relative w-20 h-20 rounded-full glass-strong border border-white/20 flex items-center justify-center group-hover/play:scale-110 transition-transform duration-300">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="white" className="ml-1">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </button>
      )}

      {title && (
        <div className="absolute top-4 left-4 font-mono text-xs text-white/40 pointer-events-none">{title}</div>
      )}

      <a
        href={`https://www.youtube.com/watch?v=${youtubeId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-4 right-4 font-mono text-[11px] text-white/50 hover:text-white glass border border-white/10 hover:border-white/25 px-3 py-1.5 rounded-full transition-all"
      >
        ▸ Watch on YouTube
      </a>

      {hasLocalBackup && (
        <button
          onClick={onUseLocalBackup}
          className="absolute bottom-3 right-3 font-mono text-[11px] text-white/50 hover:text-white glass border border-white/10 hover:border-white/25 px-3 py-1.5 rounded-full transition-all"
        >
          Video not loading? Play local backup
        </button>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Local custom <video> player (original full-featured controls)
   ───────────────────────────────────────────────────────────── */
function LocalVideoPlayer({
  src,
  poster,
  title,
  className = '',
  autoplayOnView = false,
  showBackToYouTube = false,
  onBackToYouTube,
}: {
  src: string;
  poster?: string;
  title?: string;
  className?: string;
  autoplayOnView?: boolean;
  showBackToYouTube?: boolean;
  onBackToYouTube?: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  // Intersection Observer for lazy load + autopause
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && isPlaying) {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, [isPlaying]);

  // Keyboard shortcuts
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleKey = (e: KeyboardEvent) => {
      if (!containerRef.current?.contains(document.activeElement) && document.activeElement !== containerRef.current) return;

      switch (e.key) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'm':
          setIsMuted((m) => {
            video.muted = !m;
            return !m;
          });
          break;
        case 'f':
          toggleFullscreen();
          break;
        case 'ArrowRight':
          video.currentTime = Math.min(video.currentTime + 5, video.duration);
          break;
        case 'ArrowLeft':
          video.currentTime = Math.max(video.currentTime - 5, 0);
          break;
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current;
    if (!container) return;

    if (!document.fullscreenElement) {
      await container.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  const handleProgress = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const pct = (video.currentTime / video.duration) * 100;
    setProgress(isNaN(pct) ? 0 : pct);
    setCurrentTime(video.currentTime);
  }, []);

  const handleSeek = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    video.currentTime = pct * video.duration;
  }, []);

  const handleMouseMove = useCallback(() => {
    setShowControls(true);
    clearTimeout(controlsTimeoutRef.current);
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 2500);
    }
  }, [isPlaying]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div
      ref={containerRef}
      className={`relative group rounded-2xl overflow-hidden bg-black ${className}`}
      tabIndex={0}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      {/* Video element */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="metadata"
        playsInline
        muted={isMuted}
        className="w-full h-full object-cover"
        onLoadedData={() => {
          setIsLoaded(true);
          setDuration(videoRef.current?.duration || 0);
        }}
        onTimeUpdate={handleProgress}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Poster overlay (before play) */}
      {!isPlaying && !isLoaded && poster && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${poster})` }}
        />
      )}

      {/* Play button overlay */}
      {!isPlaying && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center group/play"
          aria-label="Play video"
        >
          <div className="w-20 h-20 rounded-full glass-strong border border-white/20 flex items-center justify-center group-hover/play:scale-110 transition-transform duration-300">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="white" className="ml-1">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </button>
      )}

      {/* Controls bar */}
      <div
        className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ${
          showControls || !isPlaying ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)' }}
      >
        {/* Progress bar */}
        <div
          className="w-full h-1 bg-white/20 rounded-full mb-3 cursor-pointer group/prog"
          onClick={handleSeek}
        >
          <div
            className="h-full bg-gradient-to-r from-purple-glow to-cyan-glow rounded-full relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-lg opacity-0 group-hover/prog:opacity-100 transition-opacity" />
          </div>
        </div>

        {/* Controls row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Play/pause */}
            <button onClick={togglePlay} className="text-white hover:text-white/80 transition-colors" aria-label={isPlaying ? 'Pause' : 'Play'}>
              {isPlaying ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            {/* Mute */}
            <button onClick={() => setIsMuted(!isMuted)} className="text-white/60 hover:text-white transition-colors">
              {isMuted ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
                </svg>
              )}
            </button>

            {/* Time */}
            <span className="font-mono text-xs text-white/40">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* PiP */}
            <button
              onClick={() => videoRef.current?.requestPictureInPicture?.()}
              className="text-white/40 hover:text-white transition-colors"
              aria-label="Picture in picture"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 7h-8v6h8V7zm2-4H3c-1.1 0-2 .9-2 2v14c0 1.1.9 1.98 2 1.98h18c1.1 0 2-.88 2-1.98V5c0-1.1-.9-2-2-2zm0 16.01H3V4.98h18v14.03z" />
              </svg>
            </button>

            {/* Fullscreen */}
            <button onClick={toggleFullscreen} className="text-white/40 hover:text-white transition-colors" aria-label="Fullscreen">
              {isFullscreen ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Title label */}
      {title && (
        <div className="absolute top-4 left-4 font-mono text-xs text-white/40">
          {title}
        </div>
      )}

      {/* Back to YouTube toggle */}
      {showBackToYouTube && (
        <button
          onClick={onBackToYouTube}
          className="absolute top-4 right-4 font-mono text-[11px] text-white/50 hover:text-white glass border border-white/10 hover:border-white/25 px-3 py-1.5 rounded-full transition-all"
        >
          ▸ Watch on YouTube
        </button>
      )}
    </div>
  );
}
