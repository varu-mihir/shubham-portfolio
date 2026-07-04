'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import projectsData from '@/data/projects.json';
import VideoPlayer from '@/components/ui/VideoPlayer';
import { BadgeList } from '@/components/ui/Badge';
import AmbientBackground from '@/components/ui/AmbientBackground';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import useYouTubeDuration from '@/hooks/useYouTubeDuration';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProjectPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const project = projectsData.find(p => p.id === id);
  if (!project) notFound();

  const pageRef = useRef<HTMLDivElement>(null);
  const liveDuration = useYouTubeDuration(project.youtubeId);

  // adjacent projects in same category
  const siblings = projectsData.filter(p => p.categorySlug === project.categorySlug);
  const ci = siblings.findIndex(p => p.id === id);
  const prev = siblings[(ci - 1 + siblings.length) % siblings.length];
  const next = siblings[(ci + 1) % siblings.length];

  useGSAP(() => {
    gsap.from('.proj-hero-title', { opacity:0, y:60, duration:1, ease:'power4.out' });
    gsap.from('.proj-meta-row', { opacity:0, y:30, duration:.7, ease:'power3.out', delay:.3 });
    gsap.from('.proj-player', { opacity:0, y:40, scale:.97, duration:1, ease:'power4.out', delay:.25 });
    gsap.from('.proj-detail', {
      opacity:0, y:28, duration:.7, stagger:.1, ease:'power3.out',
      scrollTrigger:{ trigger:'.proj-details-section', start:'top 80%' },
    });
  }, { scope: pageRef });

  return (
    <div ref={pageRef} className="min-h-screen bg-void relative">
      <AmbientBackground />
      <Navbar />

      <div className="relative z-10 pt-24 pb-20 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Back */}
          <Link href="/projects" className="inline-flex items-center gap-2 font-mono text-xs text-white/28 hover:text-white/65 transition-colors mb-10 group">
            <motion.span whileHover={{ x:-4 }} transition={{ duration:.2 }}>←</motion.span> All Projects
          </Link>

          {/* Hero */}
          <div className="mb-10">
            <div className="proj-meta-row flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-white/22 tracking-[.2em] uppercase">{project.category}</span>
              <span className="w-1 h-1 rounded-full bg-white/18"/>
              <span className="font-mono text-xs text-white/22">{project.year}</span>
              <span className="w-1 h-1 rounded-full bg-white/18"/>
              <span className="font-mono text-xs text-white/22">{project.role}</span>
            </div>
            <h1 className="proj-hero-title font-display font-bold text-white/90 mb-8" style={{ fontSize:'clamp(2rem,5.5vw,4.5rem)', letterSpacing:'-1px' }}>
              {project.title}
            </h1>
            {/* Video */}
            <div className="proj-player relative">
              <div className="absolute -inset-3 rounded-3xl blur-2xl opacity-18 pointer-events-none"
                style={{ background:'radial-gradient(circle,#7B3FE4,#06B6D4)' }}/>
              <VideoPlayer
                youtubeId={project.youtubeId || undefined}
                src={project.video}
                poster={project.thumbnail}
                title={project.title}
                className="w-full aspect-video relative z-10"
              />
            </div>
          </div>

          {/* Details */}
          <div className="proj-details-section grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main */}
            <div className="lg:col-span-2 space-y-8">
              {[
                { label:'Project Overview', content:project.overview },
                { label:'Challenges', content:project.challenges },
              ].map(({ label, content }) => (
                <div key={label} className="proj-detail">
                  <h2 className="font-mono text-xs text-white/28 uppercase tracking-[.2em] mb-3">{label}</h2>
                  <p className="font-body text-white/58 leading-relaxed text-[15px]">{content}</p>
                </div>
              ))}
              <div className="proj-detail">
                <h2 className="font-mono text-xs text-white/28 uppercase tracking-[.2em] mb-3">Software Used</h2>
                <BadgeList items={project.software}/>
              </div>
              <div className="proj-detail">
                <h2 className="font-mono text-xs text-white/28 uppercase tracking-[.2em] mb-3">Techniques</h2>
                <BadgeList items={project.techniques}/>
              </div>
            </div>

            {/* Sidebar */}
            <div className="proj-detail">
              <div className="glass rounded-2xl border border-white/5 overflow-hidden">
                {[
                  { label:'Role',       value:project.role },
                  { label:'Duration',   value: liveDuration || project.duration },
                  { label:'Resolution', value:project.resolution },
                  { label:'Year',       value:project.year },
                  { label:'Category',   value:project.category },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start justify-between px-5 py-4 border-b border-white/5 last:border-0">
                    <span className="font-mono text-[10px] text-white/22 uppercase tracking-wider">{label}</span>
                    <span className="font-body text-xs text-white/62 text-right max-w-[58%] leading-relaxed">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Next/Prev */}
          {siblings.length > 1 && (
            <div className="mt-16 pt-10 border-t border-white/5">
              <p className="font-mono text-xs text-white/18 tracking-[.2em] uppercase mb-6 text-center">More in {project.category}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {prev && prev.id !== id && (
                  <Link href={`/projects/${prev.id}`} className="group">
                    <div className="glass rounded-2xl border border-white/5 hover:border-white/14 p-5 transition-colors">
                      <span className="font-mono text-[10px] text-white/20 block mb-1.5">← Previous</span>
                      <span className="font-display font-semibold text-sm text-white/62 group-hover:text-white transition-colors">{prev.title}</span>
                    </div>
                  </Link>
                )}
                {next && next.id !== id && (
                  <Link href={`/projects/${next.id}`} className="group sm:text-right">
                    <div className="glass rounded-2xl border border-white/5 hover:border-white/14 p-5 transition-colors">
                      <span className="font-mono text-[10px] text-white/20 block mb-1.5">Next →</span>
                      <span className="font-display font-semibold text-sm text-white/62 group-hover:text-white transition-colors">{next.title}</span>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
      <Footer />
    </div>
  );
}
