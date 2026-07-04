'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import AmbientBackground from '@/components/ui/AmbientBackground';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const SOCIALS = [
  { name:'Instagram', handle:'@shubham_kumkar_', href:'https://www.instagram.com/shubham_kumkar_/', color:'#E1306C',
    icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> },
  { name:'LinkedIn', handle:'Shubham Kumkar', href:'https://www.linkedin.com/in/shubham-kumkar', color:'#0077B5',
    icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
  { name:'YouTube', handle:'@Rajdeepvk', href:'https://www.youtube.com/@Rajdeepvk/featured', color:'#FF0000',
    icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.499 6.203A3.048 3.048 0 0 0 21.47 4.16C19.763 3.67 12 3.67 12 3.67s-7.763 0-9.47.49A3.048 3.048 0 0 0 .501 6.203C0 7.927 0 12 0 12s0 4.073.501 5.797a3.048 3.048 0 0 0 2.029 2.043c1.707.49 9.47.49 9.47.49s7.763 0 9.47-.49a3.048 3.048 0 0 0 2.029-2.043C24 16.073 24 12 24 12s0-4.073-.501-5.797zM9.602 15.397V8.603l6.328 3.397-6.328 3.397z"/></svg> },
];

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText('shubhamkumkar2012@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-void relative">
      <AmbientBackground />
      <Navbar />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center pt-20 px-6">
        <div className="max-w-xl w-full mx-auto text-center">

          {/* Heading */}
          <motion.div initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} transition={{ duration:.9, ease:[.16,1,.3,1] }}>
            <p className="font-mono text-xs text-white/20 tracking-[0.3em] uppercase mb-4">Get In Touch</p>
            <h1 className="font-display font-bold leading-tight mb-5" style={{ fontSize:'clamp(2.5rem,6vw,4.5rem)' }}>
              Let&apos;s Work<br/>
              <span className="gradient-text">Together</span>
            </h1>
            <p className="font-body text-white/38 text-base mb-12 max-w-sm mx-auto leading-relaxed">
              Available for freelance projects, collaborations, and full-time opportunities.
            </p>
          </motion.div>

          {/* Email */}
          <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:.8, delay:.2 }} className="mb-10">
            <button onClick={copyEmail} className="group relative inline-flex items-center gap-3 glass-strong border border-white/10 hover:border-purple-glow/40 rounded-2xl px-8 py-5 transition-all duration-300 w-full justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/35 group-hover:text-cyan-glow transition-colors">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
              <span className="font-mono text-sm text-white/65 group-hover:text-white transition-colors">shubhamkumkar2012@gmail.com</span>
              <motion.span animate={{ opacity: copied ? 1 : 0, scale: copied ? 1 : 0.8 }}
                className="absolute -top-9 left-1/2 -translate-x-1/2 font-mono text-xs text-cyan-glow bg-black/80 px-3 py-1.5 rounded-full whitespace-nowrap">
                ✓ Copied!
              </motion.span>
            </button>
          </motion.div>

          {/* Divider */}
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.35 }} className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px bg-white/5"/><span className="font-mono text-xs text-white/15">or find me on</span><div className="flex-1 h-px bg-white/5"/>
          </motion.div>

          {/* Socials */}
          <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:.4, duration:.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            {SOCIALS.map((s, i) => (
              <motion.a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:.4+i*.08 }}
                className="group flex items-center gap-3 glass border border-white/6 hover:border-white/16 rounded-xl px-5 py-3 transition-all duration-300 w-full sm:w-auto justify-center sm:justify-start">
                <span className="transition-colors" style={{ color: s.color }}>{s.icon}</span>
                <div className="text-left">
                  <div className="font-display font-medium text-sm text-white/62 group-hover:text-white transition-colors">{s.name}</div>
                  <div className="font-mono text-[10px] text-white/22">{s.handle}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.55 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass border border-white/5 rounded-xl p-5 text-left">
              <div className="font-mono text-[10px] text-white/20 uppercase tracking-wider mb-1.5">Phone</div>
              <a href="tel:+919833440489" className="block font-display font-medium text-white/62 hover:text-white transition-colors text-sm">
                +91 98334 40489
              </a>
              <a href="tel:+918928984243" className="block font-display font-medium text-white/62 hover:text-white transition-colors text-sm mt-1">
                +91 89289 84243
              </a>
            </div>
            <div className="glass border border-white/5 rounded-xl p-5 text-left">
              <div className="font-mono text-[10px] text-white/20 uppercase tracking-wider mb-1.5">Location</div>
              <div className="font-display font-medium text-white/62 text-sm">Mumbai, Maharashtra</div>
            </div>
          </motion.div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
