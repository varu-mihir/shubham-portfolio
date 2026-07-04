'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { BadgeList } from '@/components/ui/Badge';
import AmbientBackground from '@/components/ui/AmbientBackground';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ALL_SKILLS = [
  'After Effects','Premiere Pro','Blender','Nuke','Unreal Engine 5',
  'Compositing','Particle Systems','Motion Tracking','Color Grading',
  'CGI','3D Modeling','Lighting','Rendering','Animation',
  'Rotoscoping','Green Screen','Motion Graphics','DaVinci Resolve',
];

const TIMELINE = [
  { year: '2020', label: 'Started on YouTube', desc: 'Self-taught video editing — began building style through content creation.' },
  { year: '2022', label: 'VFX & Motion Graphics', desc: 'Expanded into After Effects, compositing, and first client work.' },
  { year: '2023', label: '3D & Professional Work', desc: 'Mastered Blender for 3D — first commercial 3D projects.' },
  { year: '2024', label: 'Formal Film Education', desc: 'Enrolled in filmmaking program while growing portfolio across all disciplines.' },
];

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.about-reveal', {
      opacity: 0, y: 40, duration: 0.85, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.about-story', start: 'top 78%' },
    });
    gsap.from('.skill-wrap', {
      opacity: 0, y: 24, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: '.skill-wrap', start: 'top 82%' },
    });
    gsap.from('.tl-item', {
      opacity: 0, x: -20, duration: 0.65, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.tl-section', start: 'top 80%' },
    });
  }, { scope: pageRef });

  return (
    <div ref={pageRef} className="min-h-screen bg-void relative">
      <AmbientBackground />
      <Navbar />

      <div className="relative z-10 pt-28 pb-24 px-6">
        <div className="max-w-5xl mx-auto">

          {/* Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative w-full max-w-sm mx-auto">
                <div className="absolute -inset-4 rounded-3xl blur-2xl opacity-25 pointer-events-none"
                  style={{ background: 'radial-gradient(circle, #7B3FE4 0%, #06B6D4 100%)' }} />
                <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[3/4]"
                  style={{ background: 'linear-gradient(135deg, rgba(123,63,228,.25) 0%, rgba(6,182,212,.12) 100%)' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/shubham.jpg" alt="Shubham Bhushan Kumkar" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-4 -right-4 glass border border-white/10 rounded-2xl px-4 py-3">
                  <div className="font-mono text-xs text-white/35">Based in</div>
                  <div className="font-display font-semibold text-sm text-white">Mumbai, India</div>
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="order-1 lg:order-2"
            >
              <p className="font-mono text-xs text-white/20 tracking-[0.3em] uppercase mb-4">About Me</p>
              <h1 className="font-display font-bold leading-tight mb-6" style={{ fontSize: 'clamp(2rem,5vw,3.8rem)' }}>
                Shubham<br />
                <span className="gradient-text">Bhushan Kumkar</span>
              </h1>
              <div className="flex gap-3 mb-6 flex-wrap">
                {[
                  { label: 'Age', value: '20' },
                  { label: 'Focus', value: 'Film & VFX' },
                  { label: 'City', value: 'Mumbai' },
                ].map(({ label, value }) => (
                  <div key={label} className="glass border border-white/8 rounded-xl px-4 py-2.5">
                    <div className="font-mono text-[10px] text-white/22 mb-0.5">{label}</div>
                    <div className="font-display font-semibold text-sm text-white/80">{value}</div>
                  </div>
                ))}
                <div className="glass border border-green-500/25 rounded-xl px-4 py-2.5">
                  <div className="font-mono text-[10px] text-white/22 mb-0.5">Status</div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="font-mono text-xs text-green-400">Available</span>
                  </div>
                </div>
              </div>
              <p className="font-body text-white/50 text-base leading-relaxed">
                Filmmaker, video editor, VFX artist, and 3D designer driven by a passion for visual storytelling.
                Currently pursuing formal filmmaking education while working with clients globally.
              </p>
            </motion.div>
          </div>

          {/* Story */}
          <div className="about-story max-w-3xl mx-auto mb-20">
            <h2 className="font-display font-bold text-2xl text-white/80 mb-8">My Story</h2>
            <div className="space-y-5">
              {[
                "I'm a 20-year-old filmmaker, video editor, VFX artist, and 3D designer driven by a passion for visual storytelling. My creative journey began through YouTube, where I developed my editing skills by creating engaging content and experimenting with cinematic techniques.",
                "As my passion grew, I expanded into visual effects, motion graphics, CGI, and 3D environments, working with clients to transform ideas into visually compelling experiences. Every project has helped me refine my creativity, technical skills, and attention to detail.",
                "Currently, I'm pursuing formal filmmaking education while continuously exploring new tools, workflows, and emerging technologies in VFX, 3D, and post-production. My goal is to craft visuals that not only look impressive but also tell meaningful stories.",
              ].map((para, i) => (
                <p key={i} className="about-reveal font-body text-white/52 leading-relaxed text-[15px]">{para}</p>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="max-w-3xl mx-auto mb-20">
            <h2 className="font-display font-bold text-2xl text-white/80 mb-6">Skills & Tools</h2>
            <div className="skill-wrap"><BadgeList items={ALL_SKILLS} /></div>
          </div>

          {/* Timeline */}
          <div className="tl-section max-w-3xl mx-auto">
            <h2 className="font-display font-bold text-2xl text-white/80 mb-10">Journey</h2>
            <div className="space-y-0">
              {TIMELINE.map((item, i) => (
                <div key={i} className="tl-item relative flex gap-8 pb-10 last:pb-0">
                  {i < TIMELINE.length - 1 && (
                    <div className="absolute left-[2.35rem] top-7 bottom-0 w-px bg-gradient-to-b from-white/10 to-transparent" />
                  )}
                  <div className="flex-shrink-0 w-[4.7rem] flex flex-col items-center gap-2 pt-1">
                    <div className="w-2.5 h-2.5 rounded-full border border-purple-glow/60 bg-purple-glow/20" />
                    <span className="font-mono text-[10px] text-white/22">{item.year}</span>
                  </div>
                  <div className="pt-0.5">
                    <div className="font-display font-semibold text-white/72 mb-1">{item.label}</div>
                    <div className="font-body text-sm text-white/32">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
