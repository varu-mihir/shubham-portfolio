'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VideoPlayer from '@/components/ui/VideoPlayer';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ShowreelSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.showreel-heading', {
      opacity: 0,
      y: 50,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
      },
    });

    gsap.from('.showreel-player', {
      opacity: 0,
      y: 60,
      scale: 0.96,
      duration: 1.1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative z-10 section-padding">
      {/* Glow behind the player */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[60%] h-[40%] rounded-full blur-[100px] opacity-20"
          style={{ background: 'radial-gradient(circle, #7B3FE4, #06B6D4)' }}
        />
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="showreel-heading text-center mb-10">
          <p className="font-mono text-xs text-white/20 tracking-[0.3em] uppercase mb-3">Latest Work</p>
          <h2 className="font-display font-bold text-[clamp(1.8rem,4vw,3rem)] text-white/90">
            Showreel 2024
          </h2>
        </div>

        {/* Video player */}
        <div className="showreel-player">
          <VideoPlayer
            src="/videos/showreel.mp4"
            poster="/images/showreel-poster.jpg"
            title="Shubham Kumkar — Showreel 2024"
            className="w-full aspect-video"
          />
          <p className="text-center font-mono text-xs text-white/20 mt-4">
            Replace <code className="text-cyan-glow/50">/videos/showreel.mp4</code> with your own local file, or pass a <code className="text-cyan-glow/50">youtubeId</code> prop to embed an unlisted YouTube video instead
          </p>
        </div>
      </div>
    </section>
  );
}
