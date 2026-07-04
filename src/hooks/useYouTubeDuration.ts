'use client';

import { useEffect, useRef, useState } from 'react';
import { loadYouTubeIframeAPI, formatDuration } from '@/lib/youtube';

/**
 * Returns the *real* duration of a YouTube video (formatted like "2:16"),
 * fetched live from YouTube itself via the official IFrame Player API —
 * no API key, no manual guessing. Returns null until it has loaded (or if
 * no videoId is given / the video can't be reached), so callers should
 * fall back to a placeholder string while this resolves.
 */
export default function useYouTubeDuration(videoId?: string | null): string | null {
  const [duration, setDuration] = useState<string | null>(null);
  const playerRef = useRef<any>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setDuration(null);
    if (!videoId) return;

    let cancelled = false;
    const host = document.createElement('div');
    host.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;';
    document.body.appendChild(host);
    hostRef.current = host;

    loadYouTubeIframeAPI().then(() => {
      if (cancelled) return;
      playerRef.current = new window.YT.Player(host, {
        videoId,
        playerVars: { autoplay: 0, controls: 0, disablekb: 1, fs: 0 },
        events: {
          onReady: (e: any) => {
            if (cancelled) return;
            const secs = e.target.getDuration?.();
            const formatted = formatDuration(secs);
            if (formatted) setDuration(formatted);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      try { playerRef.current?.destroy?.(); } catch {}
      host.remove();
    };
  }, [videoId]);

  return duration;
}
