'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import projectsData from '@/data/projects.json';
import { BadgeList } from '@/components/ui/Badge';
import AmbientBackground from '@/components/ui/AmbientBackground';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const TABS = [
  { slug:'all',       label:'All Work' },
  { slug:'3d',        label:'3D Total' },
  { slug:'ultimo',    label:'Ultimo' },
  { slug:'editing',   label:'Video Editing' },
  { slug:'shortfilm', label:'Short Films' },
  { slug:'vfx',       label:'VFX' },
];

function ProjectCard({ project }: { project: typeof projectsData[number] }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link href={`/projects/${project.id}`} className="block group">
      <motion.div
        className="relative rounded-2xl overflow-hidden glass border border-white/5 hover:border-white/14 transition-colors duration-300"
        animate={{ y: hovered ? -4 : 0 }}
        transition={{ duration:.3, ease:[.16,1,.3,1] }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
      >
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden"
          style={{ background:`linear-gradient(135deg,rgba(123,63,228,.25) 0%,rgba(6,182,212,.08) 100%)` }}>
          {project.thumbnail && (
            <motion.div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage:`url(${project.thumbnail})` }}
              animate={{ scale: hovered ? 1.05 : 1 }}
              transition={{ duration:.4, ease:[.16,1,.3,1] }}
            />
          )}
          {/* darken slightly so play icon + category chip stay readable */}
          <div className="absolute inset-0 bg-black/15" />
          {/* Play icon: always visible (mobile has no hover), brighter + scaled up on hover */}
          <motion.div className="absolute inset-0 flex items-center justify-center"
            animate={{ backgroundColor: hovered ? 'rgba(0,0,0,.25)' : 'rgba(0,0,0,0)' }} transition={{ duration:.22 }}>
            <motion.div className="w-14 h-14 rounded-full glass border border-white/30 flex items-center justify-center"
              animate={{ scale: hovered ? 1.1 : 1, opacity: hovered ? 1 : .85 }} transition={{ duration:.22 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
            </motion.div>
          </motion.div>
          <div className="absolute top-3 left-3">
            <span className="font-mono text-xs text-white/55 glass px-3 py-1 rounded-full border border-white/10">{project.category}</span>
          </div>
        </div>
        {/* Info */}
        <div className="p-5">
          <h3 className="font-display font-semibold text-sm text-white/85 group-hover:text-white mb-2 transition-colors">{project.title}</h3>
          <p className="font-body text-xs text-white/28 mb-3 line-clamp-2 leading-relaxed">{project.overview}</p>
          <BadgeList items={project.software.slice(0,3)} size="sm"/>
        </div>
      </motion.div>
    </Link>
  );
}

function ProjectsContent() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get('cat') || 'all';
  const [active, setActive] = useState(catParam);

  const filtered = active === 'all'
    ? projectsData
    : projectsData.filter(p => p.categorySlug === active);

  return (
    <>
      {/* Tabs */}
      <div className="flex gap-2 flex-wrap justify-center mb-14">
        {TABS.map(tab => (
          <button key={tab.slug} onClick={() => setActive(tab.slug)}
            className={`relative px-5 py-2 rounded-full font-mono text-xs tracking-wide transition-all duration-250 ${active===tab.slug ? 'text-white' : 'text-white/30 hover:text-white/60'}`}>
            {active === tab.slug && (
              <motion.span layoutId="active-tab"
                className="absolute inset-0 rounded-full border border-purple-glow/40"
                style={{ background:'rgba(123,63,228,.12)' }}
                transition={{ type:'spring', stiffness:320, damping:28 }}/>
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div key={project.id} layout
              initial={{ opacity:0, scale:.95, y:16 }}
              animate={{ opacity:1, scale:1,  y:0 }}
              exit={{ opacity:0, scale:.95, y:-8 }}
              transition={{ duration:.38, delay:i*.04, ease:[.16,1,.3,1] }}>
              <ProjectCard project={project}/>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {filtered.length === 0 && (
        <div className="text-center py-20 text-white/20 font-mono text-sm">No projects in this category yet.</div>
      )}
    </>
  );
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-void relative">
      <AmbientBackground />
      <Navbar />
      <div className="relative z-10 pt-28 pb-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-mono text-xs text-white/20 tracking-[0.3em] uppercase mb-3">All Work</p>
            <h1 className="font-display font-bold gradient-text" style={{ fontSize:'clamp(2.5rem,6vw,5rem)' }}>Projects</h1>
          </div>
          <Suspense fallback={<div className="text-center text-white/20 font-mono py-20">Loading...</div>}>
            <ProjectsContent/>
          </Suspense>
        </div>
      </div>
      <Footer />
    </div>
  );
}
