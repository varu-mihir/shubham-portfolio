/**
 * Minimal client-side helper around the official YouTube IFrame Player API.
 * No API key needed — this just talks to a real (invisible) YT.Player via
 * postMessage, the same way the visible embed does, and asks it for the
 * video's real duration once its metadata has loaded.
 */

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;

/** Loads https://www.youtube.com/iframe_api exactly once, no matter how many
 *  components call this concurrently, and resolves once `window.YT.Player`
 *  is actually usable. */
export function loadYouTubeIframeAPI(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (apiPromise) return apiPromise;

  apiPromise = new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };
    if (!document.getElementById('youtube-iframe-api')) {
      const tag = document.createElement('script');
      tag.id = 'youtube-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
  });
  return apiPromise;
}

/** Formats a duration in seconds as YouTube itself would: `M:SS`, or
 *  `H:MM:SS` once past an hour. Returns null for invalid/zero input. */
export function formatDuration(totalSeconds: number): string | null {
  if (!totalSeconds || !isFinite(totalSeconds) || totalSeconds <= 0) return null;
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = Math.floor(totalSeconds % 60);
  const mm = h > 0 ? String(m).padStart(2, '0') : String(m);
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
