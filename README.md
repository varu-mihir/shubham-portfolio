# Shubham Kumkar — Portfolio

A world-class cinematic portfolio built with Next.js 14, GSAP, Framer Motion, Lenis, and Tailwind CSS.

---

## 🚀 Quick Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎬 Video & Thumbnail Setup Guide

No Firebase, no Cloudinary, no third-party media host or API key required.
Everything is either **local files in `/public`** or an **unlisted YouTube embed**.

### Thumbnails — always local
Put your poster images in `public/thumbnails/`:
```
public/
  thumbnails/
    3d-render-compilation.jpg
    dune-environment.jpg
    ...
```
In `src/data/projects.json` (and the capsule data in `src/components/sections/MindMap.tsx`),
the thumbnail path is auto-derived from the project `id` as `/thumbnails/{id}.jpg`.

### Videos — YouTube first, local backup second
For each project, set an **unlisted YouTube video ID** (the part of the URL after
`v=` or `youtu.be/`) in the `youtubeId` field of `src/data/projects.json`
(or the `yt` field for home-page capsules in `MindMap.tsx`):
```json
{
  "id": "dune-environment",
  "youtubeId": "dQw4w9WgXcQ",
  "video": "/videos/dune-environment.mp4"
}
```
- If `youtubeId` is set, the player embeds that YouTube video first (via the
  privacy-enhanced `youtube-nocookie.com` domain, click-to-load).
- A small **"Video not loading? Play local backup"** button always appears
  underneath, so if YouTube ever blocks/removes/region-locks a specific
  video, viewers can instantly switch to the local file in `public/videos/`
  instead — no code change needed on your end, it's automatic.
- Leave `youtubeId` empty (`""`) to always play the local file only.

**Getting an unlisted YouTube ID:** upload the video on YouTube, set its
visibility to **Unlisted**, then copy the ID from the share link
(`https://youtu.be/`**`dQw4w9WgXcQ`**) or the watch URL
(`https://www.youtube.com/watch?v=`**`dQw4w9WgXcQ`**).

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          — Root layout (fonts, SEO, providers)
│   ├── globals.css         — Global styles, animations, film grain
│   ├── page.tsx            — Home page
│   ├── about/page.tsx      — About page
│   ├── contact/page.tsx    — Contact page
│   └── projects/
│       ├── page.tsx        — Projects listing with filter
│       └── [id]/page.tsx   — Individual project page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      — Glass navbar with GSAP reveal
│   │   └── Footer.tsx      — Minimal footer
│   ├── providers/
│   │   └── SmoothScrollProvider.tsx  — Lenis + GSAP ScrollTrigger
│   ├── sections/
│   │   ├── HeroSection.tsx     — Animated name + role ticker
│   │   ├── CategoryCards.tsx   — 5 big interactive cards
│   │   ├── ShowreelSection.tsx — Featured video player
│   │   └── StatsSection.tsx    — Animated counters
│   └── ui/
│       ├── AmbientBackground.tsx  — Stars canvas + aurora blobs
│       ├── Badge.tsx              — Glowing software/technique badges
│       ├── LoadingScreen.tsx      — Cinematic loading screen
│       └── VideoPlayer.tsx        — Custom HTML5 player (PiP, fullscreen, KB shortcuts)
├── data/
│   └── projects.json       — ALL project data (edit this!)
└── types/
    └── index.ts            — TypeScript types
```

---

## ✏️ Customizing Projects

Edit `src/data/projects.json` — this is the only file you need to update for content.

Each project needs:
```json
{
  "id": "unique-slug",           ← URL: /projects/unique-slug
  "title": "Project Name",
  "category": "3D",             ← Display name
  "categorySlug": "3d",         ← Must be: 3d | film | editing | shortfilm | vfx
  "video": "/videos/filename.mp4", ← Local backup file — always /videos/{id}.mp4
  "thumbnail": "/thumbnails/filename.jpg", ← Local poster image — always /thumbnails/{id}.jpg
  "youtubeId": "dQw4w9WgXcQ",    ← Unlisted YouTube ID; leave "" to use local video only
  "software": ["Blender"],      ← Badge list
  "techniques": ["3D Modeling"],← Badge list
  "overview": "Description",
  "challenges": "What was hard",
  "duration": "2:30",
  "resolution": "4K",
  "role": "3D Artist",
  "year": "2024"
}
```

---

## 🎨 Customization

### Colors
Edit `tailwind.config.js` → `theme.extend.colors`

### Fonts
Change in `src/app/layout.tsx` → import from `next/font/google`

### About photo
Place your photo at `public/images/shubham.jpg`

### Showreel video
Place at `public/videos/showreel.mp4` or update URL in `ShowreelSection.tsx`

---

## 🚢 Deploy on Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variable in Vercel dashboard:
# NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME = your_cloud_name
```

Or connect your GitHub repo to Vercel for automatic deployments.

---

## 🛠 Tech Stack

| Tool | Use |
|------|-----|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| GSAP + ScrollTrigger | Complex animations, scroll-driven |
| Framer Motion | React component transitions, layout animations |
| Lenis | Butter-smooth scroll |

---

## 📱 Features

- ✅ Cinematic loading screen with progress
- ✅ Glass navbar (transparent → blur on scroll)
- ✅ Aurora + starfield ambient background
- ✅ Film grain overlay
- ✅ Animated hero with role ticker
- ✅ 5 interactive category cards with hover glow
- ✅ Projects grid with animated filter tabs
- ✅ Individual project pages with full specs
- ✅ Custom HTML5 video player (PiP, fullscreen, keyboard shortcuts, autopause)
- ✅ Glowing software/technique badges
- ✅ About page with timeline
- ✅ Contact page with copy-email
- ✅ Lenis smooth scrolling + GSAP ScrollTrigger
- ✅ Fully responsive (mobile/tablet/desktop)
- ✅ No database, no backend — pure static
- ✅ Vercel-ready
- ✅ prefers-reduced-motion support
