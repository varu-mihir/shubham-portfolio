'use client';

const BADGE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  'After Effects': { bg: 'rgba(153, 0, 255, 0.1)', text: '#9900FF', border: 'rgba(153, 0, 255, 0.3)' },
  'Blender': { bg: 'rgba(234, 118, 0, 0.1)', text: '#EA7600', border: 'rgba(234, 118, 0, 0.3)' },
  'Premiere Pro': { bg: 'rgba(63, 94, 251, 0.1)', text: '#3F5EFB', border: 'rgba(63, 94, 251, 0.3)' },
  'Adobe Premiere Pro': { bg: 'rgba(63, 94, 251, 0.1)', text: '#3F5EFB', border: 'rgba(63, 94, 251, 0.3)' },
  'Photoshop': { bg: 'rgba(49, 168, 255, 0.1)', text: '#31A8FF', border: 'rgba(49, 168, 255, 0.3)' },
  'DaVinci Resolve': { bg: 'rgba(255, 203, 51, 0.1)', text: '#FFCB33', border: 'rgba(255, 203, 51, 0.3)' },
  'Nuke': { bg: 'rgba(255, 107, 53, 0.1)', text: '#FF6B35', border: 'rgba(255, 107, 53, 0.3)' },
  'Unreal Engine 5': { bg: 'rgba(0, 229, 255, 0.1)', text: '#00E5FF', border: 'rgba(0, 229, 255, 0.3)' },
  'Compositing': { bg: 'rgba(6, 182, 212, 0.1)', text: '#06B6D4', border: 'rgba(6, 182, 212, 0.3)' },
  'Particle Systems': { bg: 'rgba(168, 85, 247, 0.1)', text: '#A855F7', border: 'rgba(168, 85, 247, 0.3)' },
  'Motion Tracking': { bg: 'rgba(34, 197, 94, 0.1)', text: '#22C55E', border: 'rgba(34, 197, 94, 0.3)' },
  'Color Grading': { bg: 'rgba(249, 115, 22, 0.1)', text: '#F97316', border: 'rgba(249, 115, 22, 0.3)' },
  'CGI': { bg: 'rgba(239, 68, 68, 0.1)', text: '#EF4444', border: 'rgba(239, 68, 68, 0.3)' },
  '3D Modeling': { bg: 'rgba(139, 92, 246, 0.1)', text: '#8B5CF6', border: 'rgba(139, 92, 246, 0.3)' },
  'Lighting': { bg: 'rgba(250, 204, 21, 0.1)', text: '#FACC15', border: 'rgba(250, 204, 21, 0.3)' },
  'Rendering': { bg: 'rgba(52, 211, 153, 0.1)', text: '#34D399', border: 'rgba(52, 211, 153, 0.3)' },
  'Animation': { bg: 'rgba(251, 146, 60, 0.1)', text: '#FB923C', border: 'rgba(251, 146, 60, 0.3)' },
  'Rotoscoping': { bg: 'rgba(244, 114, 182, 0.1)', text: '#F472B6', border: 'rgba(244, 114, 182, 0.3)' },
  'Green Screen': { bg: 'rgba(74, 222, 128, 0.1)', text: '#4ADE80', border: 'rgba(74, 222, 128, 0.3)' },
  'Motion Graphics': { bg: 'rgba(99, 102, 241, 0.1)', text: '#6366F1', border: 'rgba(99, 102, 241, 0.3)' },
  'Simulation': { bg: 'rgba(20, 184, 166, 0.1)', text: '#14B8A6', border: 'rgba(20, 184, 166, 0.3)' },
  'Audio Design': { bg: 'rgba(217, 70, 239, 0.1)', text: '#D946EF', border: 'rgba(217, 70, 239, 0.3)' },
};

// Vibrant fallback palette — any label not in BADGE_COLORS above gets a
// stable, colourful pick from here (same label always maps to the same
// colour), so nothing ever falls back to plain grey.
const FALLBACK_PALETTE: string[] = [
  '#F72585', '#7209B7', '#3A0CA3', '#4361EE', '#4CC9F0',
  '#06D6A0', '#FFD60A', '#FB5607', '#FF006E', '#8338EC',
  '#3A86FF', '#38B000', '#FFBE0B', '#EF476F', '#118AB2',
  '#FF9F1C', '#2EC4B6', '#E71D36', '#B5179E', '#00F5D4',
  '#FF5400', '#7AE582', '#9B5DE5', '#00BBF9', '#F15BB5',
];

function hashLabel(label: string): number {
  let hash = 0;
  for (let i = 0; i < label.length; i++) {
    hash = (hash * 31 + label.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getFallbackColor(label: string) {
  const hex = FALLBACK_PALETTE[hashLabel(label) % FALLBACK_PALETTE.length];
  return { bg: hexToRgba(hex, 0.1), text: hex, border: hexToRgba(hex, 0.3) };
}

interface BadgeProps {
  label: string;
  size?: 'sm' | 'md';
}

export function Badge({ label, size = 'md' }: BadgeProps) {
  const colors = BADGE_COLORS[label] || getFallbackColor(label);
  const padding = size === 'sm' ? 'px-3 py-1 text-xs' : 'px-4 py-1.5 text-sm';

  return (
    <span
      className={`badge-shimmer inline-flex items-center ${padding} rounded-full font-mono font-medium transition-all duration-300 hover:scale-105`}
      style={{
        background: colors.bg,
        color: colors.text,
        border: `1px solid ${colors.border}`,
        backdropFilter: 'blur(8px)',
      }}
    >
      {label}
    </span>
  );
}

export function BadgeList({ items, size = 'md' }: { items: string[]; size?: 'sm' | 'md' }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Badge key={item} label={item} size={size} />
      ))}
    </div>
  );
}
