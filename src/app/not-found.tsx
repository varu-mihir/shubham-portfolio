'use client';
import Link from 'next/link';
import AmbientBackground from '@/components/ui/AmbientBackground';
import Navbar from '@/components/layout/Navbar';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-void relative">
      <AmbientBackground />
      <Navbar />
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6">
        <div className="font-mono text-[8rem] font-bold text-white/4 leading-none mb-4">404</div>
        <h1 className="font-display font-bold text-3xl text-white/65 mb-4">Page not found</h1>
        <p className="font-body text-white/28 mb-10 max-w-xs leading-relaxed">The page you&apos;re looking for doesn&apos;t exist or was moved.</p>
        <Link href="/" className="glass border border-white/10 hover:border-purple-glow/50 px-8 py-3.5 rounded-full font-display font-medium text-sm text-white/65 hover:text-white transition-all">
          Go Home
        </Link>
      </div>
    </div>
  );
}
