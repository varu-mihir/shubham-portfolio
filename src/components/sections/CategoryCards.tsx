'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import projectsData from '@/data/projects.json';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CATEGORIES = [
  {
    slug: '3d',
    label: '3D',
    description: 'Environments, products & characters rendered in Blender',
    color: 'from-violet-600 to-purple-800',
    glow: 'rgba(139, 92, 246, 0.25)',
    border: 'rgba(139, 92, 246, 0.3)',
    icon: '◈',
    accent: '#8B5CF6',
  },
  {
    slug: 'film',
    label: 'Film Credits',
    description: 'Professional film production credits & collaborations',
    color: 'from-rose-600 to-pink-800',
    glow: 'rgba(244, 63, 94, 0.25)',
    border: 'rgba(244, 63, 94, 0.3)',
    icon: '◉',
    accent: '#F43F5E',
  },
  {
    slug: 'editing',
    label: 'Video Editing',
    description: 'Commercial, brand & narrative video editing work',
    color: 'from-blue-600 to-indigo-800',
    glow: 'rgba(59, 130, 246, 0.25)',
    border: 'rgba(59, 130, 246, 0.3)',
    icon: '◧',
    accent: '#3B82F6',
  },
  {
    slug: 'shortfilm',
    label: 'Short Films',
    description: 'Original short films written, directed & edited',
    color: 'from-amber-600 to-orange-800',
    glow: 'rgba(245, 158, 11, 0.25)',
    border: 'rgba(245, 158, 11, 0.3)',
    icon: '▣',
    accent: '#F59E0B',
  },
  {
    slug: 'vfx',
    label: 'VFX',
    description: 'Visual effects, compositing & motion graphics',
    color: 'from-cyan-600 to-teal-800',
    glow: 'rgba(6, 182, 212, 0.25)',
    border: 'rgba(6, 182, 212, 0.3)',
    icon: '◎',
    accent: '#06B6D4',
  },
];

export default function CategoryCards() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  useGSAP(() => {
    gsap.from('.category-card-item', {
      opacity: 0,
      y: 60,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
    });

    gsap.from('.section-heading', {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative z-10 section-padding">
      {/* Heading */}
      <div className="section-heading text-center mb-16">
        <p className="font-mono text-xs text-white/20 tracking-[0.3em] uppercase mb-4">Explore</p>
        <h2 className="font-display font-bold text-[clamp(2rem,5vw,4rem)] text-white/90">
          My Work
        </h2>
      </div>

      {/* Cards grid — asymmetric layout like the sketch */}
      <div className="max-w-7xl mx-auto">
        {/* Top row: 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          {CATEGORIES.slice(0, 3).map((cat) => (
            <CategoryCard
              key={cat.slug}
              category={cat}
              projectCount={projectsData.filter((p) => p.categorySlug === cat.slug).length}
              isHovered={hoveredSlug === cat.slug}
              anyHovered={hoveredSlug !== null}
              onHover={() => setHoveredSlug(cat.slug)}
              onLeave={() => setHoveredSlug(null)}
            />
          ))}
        </div>
        {/* Bottom row: 2 wider cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CATEGORIES.slice(3).map((cat) => (
            <CategoryCard
              key={cat.slug}
              category={cat}
              projectCount={projectsData.filter((p) => p.categorySlug === cat.slug).length}
              isHovered={hoveredSlug === cat.slug}
              anyHovered={hoveredSlug !== null}
              onHover={() => setHoveredSlug(cat.slug)}
              onLeave={() => setHoveredSlug(null)}
              wide
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CategoryCardProps {
  category: (typeof CATEGORIES)[0];
  projectCount: number;
  isHovered: boolean;
  anyHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  wide?: boolean;
}

function CategoryCard({ category, projectCount, isHovered, anyHovered, onHover, onLeave, wide }: CategoryCardProps) {
  return (
    <Link href={`/projects?cat=${category.slug}`} className="category-card-item block group">
      <motion.div
        className="relative rounded-2xl overflow-hidden noise-texture"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: `1px solid ${isHovered ? category.border : 'rgba(255,255,255,0.06)'}`,
          boxShadow: isHovered ? `0 0 40px ${category.glow}, 0 0 80px ${category.glow}` : 'none',
        }}
        animate={{
          scale: isHovered ? 1.02 : anyHovered ? 0.97 : 1,
          opacity: anyHovered && !isHovered ? 0.5 : 1,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onHoverStart={onHover}
        onHoverEnd={onLeave}
      >
        {/* Gradient overlay on hover */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${category.color} pointer-events-none`}
          animate={{ opacity: isHovered ? 0.12 : 0 }}
          transition={{ duration: 0.4 }}
        />

        {/* Card content */}
        <div className={`relative z-10 p-7 ${wide ? 'md:p-10' : ''}`}>
          {/* Icon + count */}
          <div className="flex items-start justify-between mb-6">
            <motion.span
              className="text-3xl font-mono"
              style={{ color: category.accent }}
              animate={{ rotate: isHovered ? 15 : 0, scale: isHovered ? 1.2 : 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {category.icon}
            </motion.span>
            <span className="font-mono text-xs text-white/20 tracking-widest">
              {String(projectCount).padStart(2, '0')} projects
            </span>
          </div>

          {/* Label */}
          <h3
            className="font-display font-bold text-2xl mb-3 text-white/90 group-hover:text-white transition-colors"
            style={{ color: isHovered ? category.accent : undefined }}
          >
            {category.label}
          </h3>

          {/* Description */}
          <p className="font-body text-sm text-white/30 leading-relaxed mb-6">
            {category.description}
          </p>

          {/* CTA arrow */}
          <div className="flex items-center gap-2 text-sm font-mono" style={{ color: category.accent, opacity: isHovered ? 1 : 0.4 }}>
            <span>Explore</span>
            <motion.span
              animate={{ x: isHovered ? 6 : 0 }}
              transition={{ duration: 0.3 }}
            >
              →
            </motion.span>
          </div>
        </div>

        {/* Animated light beam on hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, x: '-100%', rotate: -30 }}
              animate={{ opacity: 1, x: '200%', rotate: -30 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: 'linear' }}
              className="absolute inset-y-0 w-16 pointer-events-none"
              style={{
                background: `linear-gradient(90deg, transparent, ${category.accent}20, transparent)`,
                filter: 'blur(8px)',
              }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </Link>
  );
}
