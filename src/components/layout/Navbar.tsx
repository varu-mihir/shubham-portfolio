'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

/** Event name the home page listens for to reset its hero/capsule state
 *  when the user is already on "/" and clicks Home / the logo again. */
export const HOME_RESET_EVENT = 'sk:home-reset';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // Home / logo click: if already on "/", Next won't remount the page, so the
  // hero + capsule state can get stuck mid-transition. Force a clean reset.
  const handleHomeClick = (e: React.MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.dispatchEvent(new Event(HOME_RESET_EVENT));
    } else {
      router.push('/');
    }
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass border-b border-white/5 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" onClick={handleHomeClick} className="font-display font-bold text-lg tracking-tight">
          <span className="gradient-text">SK</span>
          <span className="text-white/30 text-xs ml-1 font-mono">©2026</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={href === '/' ? handleHomeClick : undefined}
                className={`font-body text-sm tracking-wide relative group transition-colors duration-300 ${
                  pathname === href ? 'text-white' : 'text-white/45 hover:text-white/85'
                }`}
              >
                {label}
                <span className={`absolute -bottom-1 left-0 h-px bg-gradient-to-r from-purple-glow to-cyan-glow transition-all duration-300 ${
                  pathname === href ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA pill */}
        <a
          href="mailto:shubhamkumkar2012@gmail.com"
          className="hidden md:flex items-center gap-2 text-xs font-mono glass border border-white/10 rounded-full px-4 py-2 text-white/55 hover:text-white hover:border-purple-glow/40 transition-all duration-300"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Available for work
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 flex flex-col gap-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-px w-4 bg-white/50 transition-opacity duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden glass border-t border-white/5 overflow-hidden"
          >
            <ul className="px-6 py-5 flex flex-col gap-4">
              {NAV.map(({ href, label }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={href}
                    onClick={href === '/' ? handleHomeClick : () => setMobileOpen(false)}
                    className={`font-display text-lg font-medium ${pathname === href ? 'gradient-text' : 'text-white/55'}`}
                  >
                    {label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
