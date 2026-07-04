import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});
const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Shubham Kumkar — Filmmaker & VFX Artist',
  description: "20-year-old filmmaker, video editor, VFX artist, and 3D designer based in Mumbai. Crafting visuals that tell meaningful stories.",
  keywords: ['filmmaker', 'VFX artist', 'video editor', '3D artist', 'Mumbai', 'Shubham Kumkar', 'portfolio'],
  authors: [{ name: 'Shubham Bhushan Kumkar' }],
  openGraph: {
    title: 'Shubham Kumkar — Filmmaker & VFX Artist',
    description: 'Cinematic portfolio of a 20-year-old filmmaker, VFX artist, and 3D designer.',
    type: 'website',
    locale: 'en_IN',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body className="bg-void text-white antialiased overflow-x-hidden">
        <SmoothScrollProvider>
          {/* Navbar is rendered per-page so homepage can have overlay nav */}
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
