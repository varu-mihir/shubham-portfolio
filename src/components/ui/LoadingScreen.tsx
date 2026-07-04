'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const MIN_DURATION = 900;   // always visible at least this long — feels intentional, not a flash
    const MAX_DURATION = 6000;  // hard ceiling so it can never get stuck if 'load' never fires
    const startTime = performance.now();
    let rafId = 0;
    let finished = false;
    let pageReady = typeof document !== 'undefined' && document.readyState === 'complete';

    const markReady = () => { pageReady = true; };
    if (!pageReady) window.addEventListener('load', markReady, { once: true });

    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      if (progressRef.current) progressRef.current.style.width = '100%';
      if (percentRef.current) percentRef.current.textContent = '100';
      const tl = gsap.timeline({ onComplete });
      tl.to('.loading-overlay', { opacity: 0, duration: 0.4, delay: 0.25, ease: 'power2.inOut' });
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      // Cosmetic progress eases up toward ~92% while we wait for the real
      // page to be ready — it only completes to 100% once the page has
      // actually finished loading, so a slow load keeps this on screen
      // longer instead of hiding early behind a fake fixed timer.
      const t = Math.min(elapsed / MIN_DURATION, 1) * 0.92;
      const eased = 1 - Math.pow(1 - t, 2);
      const current = Math.floor(eased * 100);
      setProgress(prev => (current > prev ? current : prev));
      if (progressRef.current) progressRef.current.style.width = `${current}%`;
      if (percentRef.current) percentRef.current.textContent = `${current}`;

      const minElapsed = elapsed >= MIN_DURATION;
      if ((pageReady && minElapsed) || elapsed >= MAX_DURATION) {
        finish();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('load', markReady);
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="loading-overlay fixed inset-0 z-[100] bg-void flex flex-col items-center justify-center"
    >
      {/* Ambient loading glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(123,63,228,0.08) 0%, transparent 70%)',
            transform: `translate(-50%, -50%) scale(${0.8 + progress * 0.005})`,
            transition: 'transform 0.1s ease-out',
          }}
        />
      </div>

      {/* Logo / Monogram */}
      <div className="relative mb-12 z-10">
        <div className="font-display font-bold text-7xl tracking-tighter text-white/10">
          SK
        </div>
        <div
          className="absolute inset-0 font-display font-bold text-7xl tracking-tighter gradient-text overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - progress}% 0 0)`,
            transition: 'clip-path 0.1s ease-out',
          }}
        >
          SK
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative z-10 w-48 mb-6">
        <div className="w-full h-px bg-white/5 overflow-hidden rounded-full">
          <div
            ref={progressRef}
            className="h-full bg-gradient-to-r from-purple-glow via-blue-glow to-cyan-glow transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Percentage */}
      <div className="relative z-10 font-mono text-sm text-white/30 tabular-nums">
        <span ref={percentRef}>0</span>
        <span>%</span>
      </div>

      {/* Bottom label */}
      <div className="absolute bottom-10 font-mono text-xs text-white/15 tracking-widest uppercase">
        Shubham Bhushan Kumkar
      </div>
    </div>
  );
}
