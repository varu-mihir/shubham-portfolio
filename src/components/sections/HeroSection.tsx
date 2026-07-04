'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const roles = ['Filmmaker', 'Video Editor', 'VFX Artist', '3D Designer'];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger reveal the title letters
      const tl = gsap.timeline({ delay: 0.8 });

      tl.from('.hero-eyebrow', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power3.out',
      })
      .from('.hero-name-first', {
        opacity: 0,
        y: 80,
        duration: 1,
        ease: 'power4.out',
      }, '-=0.4')
      .from('.hero-name-last', {
        opacity: 0,
        y: 80,
        duration: 1,
        ease: 'power4.out',
      }, '-=0.7')
      .from('.hero-roles-wrap', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.5')
      .from('.hero-desc', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: 'power3.out',
      }, '-=0.4')
      .from('.hero-cta', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: 'power3.out',
      }, '-=0.3');

      // Parallax on scroll
      gsap.to('.hero-name-first', {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-name-last', {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-desc', {
        y: -20,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: '40% top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
    >
      {/* Eyebrow */}
      <div className="hero-eyebrow mb-6">
        <span className="font-mono text-xs text-white/30 tracking-[0.3em] uppercase">
          Portfolio — 2024
        </span>
      </div>

      {/* Name */}
      <h1 ref={titleRef} className="font-display font-bold leading-none mb-4">
        <div className="hero-name-first text-[clamp(4rem,12vw,10rem)] gradient-text will-change-transform">
          Shubham
        </div>
        <div className="hero-name-last text-[clamp(2.5rem,7vw,6rem)] text-white/80 tracking-tight will-change-transform">
          Bhushan Kumkar
        </div>
      </h1>

      {/* Roles — animated ticker */}
      <div ref={roleRef} className="hero-roles-wrap mb-8 h-8 overflow-hidden">
        <RoleTicker roles={roles} />
      </div>

      {/* Description */}
      <p className="hero-desc max-w-xl font-body text-white/40 text-base leading-relaxed mb-10">
        20-year-old filmmaker and visual storyteller specializing in video editing,
        VFX, and 3D design. Based in Mumbai.
      </p>

      {/* CTAs */}
      <div className="hero-cta flex items-center gap-4 flex-wrap justify-center">
        <a
          href="/projects"
          className="group relative px-8 py-3.5 rounded-full font-display font-medium text-sm overflow-hidden"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-purple-glow via-blue-glow to-cyan-glow opacity-90 group-hover:opacity-100 transition-opacity" />
          <span className="relative z-10">View My Work</span>
        </a>
        <a
          href="/contact"
          className="glass border border-white/10 hover:border-purple-glow/50 px-8 py-3.5 rounded-full font-display font-medium text-sm text-white/70 hover:text-white transition-all duration-300"
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
}

function RoleTicker({ roles }: { roles: string[] }) {
  return (
    <motion.div
      animate={{ y: roles.map((_, i) => -i * 32) }}
      transition={{
        duration: roles.length * 2,
        ease: 'linear',
        repeat: Infinity,
        repeatType: 'loop',
        times: roles.map((_, i) => i / roles.length),
      }}
    >
      {[...roles, roles[0]].map((role, i) => (
        <div
          key={i}
          className="h-8 flex items-center justify-center font-display text-lg font-medium text-cyan-glow text-glow-cyan"
        >
          {role}
        </div>
      ))}
    </motion.div>
  );
}
