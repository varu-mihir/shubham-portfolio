'use client';

import { useState } from 'react';

interface VideoPlayerProps {
  /** Local video path (public/videos/*.mp4). Required unless youtubeId is given. */
  src?: string;
  /** Unlisted/public YouTube video ID. When present, this plays. */
  youtubeId?: string;
  /** Local poster/thumbnail path — shown before play is clicked. */
  poster?: string;
  title?: string;
  className?: string;
}

/**
 * Video player — always shows a thumbnail first with a play button on top;
 * clicking it loads and plays the video.
 *  - youtubeId set  -> click-to-load YouTube embed (youtube-nocookie.com)
 *  - youtubeId absent -> click-to-play local <video> (native controls)
 */
export default function VideoPlayer({ src, youtubeId, poster, title, className = '' }: VideoPlayerProps) {
  if (youtubeId) {
    return <ClickToPlay className={className} poster={poster} title={title}>
      {(setPlaying) => (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&controls=1&enablejsapi=1&iv_load_policy=3`}
          title={title || 'YouTube video player'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      )}
    </ClickToPlay>;
  }

  if (!src) return null;

  return (
    <ClickToPlay className={className} poster={poster} title={title}>
      {() => (
        <video
          src={src}
          autoPlay
          controls
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
    </ClickToPlay>
  );
}

/* ─────────────────────────────────────────────────────────────
   Shared thumbnail + play-button gate. Shows the poster with a
   play button on top; on click, swaps in whatever player (YouTube
   iframe or local <video>) was passed as children.
   ───────────────────────────────────────────────────────────── */
function ClickToPlay({
  poster,
  title,
  className,
  children,
}: {
  poster?: string;
  title?: string;
  className?: string;
  children: (setPlaying: (v: boolean) => void) => React.ReactNode;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative group rounded-2xl overflow-hidden bg-black ${className}`}>
      {playing ? (
        children(setPlaying)
      ) : (
        <button
          onClick={() => setPlaying(true)}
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

      {!playing && title && (
        <div className="absolute top-4 left-4 font-mono text-xs text-white/40 pointer-events-none">{title}</div>
      )}
    </div>
  );
}
