'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';

const LoadingScreen = dynamic(() => import('@/components/ui/LoadingScreen'), { ssr: false });
const MindMap       = dynamic(() => import('@/components/sections/MindMap'),  { ssr: false });

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-void" />;

  return (
    <>
      {loading && (
        <LoadingScreen onComplete={() => setLoading(false)} />
      )}
      {/* Navbar floats over the full-screen MindMap */}
      <Navbar />
      {/* MindMap = entire page: hero + floating capsules + project web + modal */}
      <MindMap />
    </>
  );
}
