import Link from 'next/link';

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/shubham_kumkar_/' },
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/shubham-kumkar' },
  { label: 'YouTube',   href: 'https://www.youtube.com/@Rajdeepvk/featured' },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
          <span className="font-display font-bold gradient-text text-lg">SK</span>
          <span className="font-mono text-xs text-white/18">© 2026 Shubham Bhushan Kumkar</span>
        </div>
        <div className="flex items-center gap-6">
          {SOCIALS.map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              className="font-mono text-xs text-white/22 hover:text-white/60 transition-colors duration-200">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
