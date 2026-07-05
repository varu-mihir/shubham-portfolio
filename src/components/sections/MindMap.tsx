'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import VideoPlayer from '@/components/ui/VideoPlayer';
import { BadgeList } from '@/components/ui/Badge';
import { HOME_RESET_EVENT } from '@/components/layout/Navbar';
import useYouTubeDuration from '@/hooks/useYouTubeDuration';

/* ─── DATA ─────────────────────────────────────────────────────────────
   Each project has a local `id` used to resolve /public/thumbnails/{id}.jpg
   and /public/videos/{id}.mp4. Fill `yt` with an unlisted YouTube video ID
   (the part after v= or youtu.be/) to have that project play from YouTube
   first, with the local file kept as an automatic "backup" option if a
   viewer's region/network blocks the YouTube embed. Leave `yt` empty to
   always play the local file only. ────────────────────────────────────── */
const CATS = [
  { slug:'3d',label:'3D Total',icon:'◈',color:'#c4b5fd',border:'rgba(196,181,253,.55)',bg:'rgba(139,92,246,.14)',glow:'rgba(139,92,246,.6)',
    projects:[
      {id:'film-credits',title:'Film Credits',role:'3D Artist',sw:['Blender','Nuke'],dur:'2:10',res:'HD',desc:'A fully 3D animated end-credit sequence with floating typography and cinematic motion.',yt:'UtCbrFoMIQU'},
      {id:'3d-renders-compilation',title:'3D Renders Compilation',role:'3D Artist',sw:['Blender'],dur:'2:45',res:'HD',desc:'Curated compilation of 3D renders showcasing environments, products and visualizations.',yt:'EIOFRijDw6Q'},
      {id:'doctor-strange-portal',title:'Doctor Strange Portal',role:'3D Artist',sw:['Blender'],dur:'0:08',res:'HD',desc:'A magical sling-ring portal effect with swirling particle sparks and glowing rings.',yt:'Ajj5eHxEvms'},
      {id:'dune-environment',title:'Dune Environment',role:'3D Environment Artist',sw:['Blender','Unreal Engine 5'],dur:'0:20',res:'HD',desc:'Cinematic recreation of Arrakis — sweeping dunes, atmospheric haze and dramatic lighting.',yt:'MzEgWv68MnQ'},
      {id:'smoke-simulation',title:'Smoke Simulation',role:'3D Artist',sw:['Blender'],dur:'0:04',res:'HD',desc:'Volumetric smoke simulation study focused on realistic density, curl and dissipation.',yt:'_ShiOQGRX7U'},
      {id:'vintage-car',title:'Vintage Car',role:'3D Artist',sw:['Blender'],dur:'0:29',res:'HD',desc:'Photorealistic vintage car render focusing on aged chrome and worn leather materials.',yt:'QL0iiRj5JxA'},
      {id:'water-simulation',title:'Water Simulation',role:'3D Artist',sw:['Blender'],dur:'0:13',res:'HD',desc:'Fluid dynamics simulation exploring realistic waves, splashes and caustics.',yt:'nYN88N6D6bo'},
      {id:'wooden-toy-car',title:'Wooden Toy Car',role:'3D Artist',sw:['Blender'],dur:'0:16',res:'HD',desc:'Study in subsurface scattering and wood grain procedural textures.',yt:'zkocUHQZ20Q'},
      {id:'nike-commercial',title:'Nike Commercial',role:'3D Artist',sw:['Blender','After Effects'],dur:'0:10',res:'HD',desc:'Product-focused Nike commercial with dynamic shoe reveals and explosive motion.',yt:'QuJd18laIcw'},
      {id:'fab-decor-3d',title:'Fab Decor',role:'3D Artist',sw:['Blender'],dur:'0:40',res:'HD',desc:'3D promotional renders and animated reels for a furniture and interior design brand.',yt:'JNQQ5yP_aoI'},
      {id:'film-intro',title:'Film Intro',role:'3D Artist',sw:['Blender'],dur:'0:21',res:'HD',desc:'A cinematic 3D production logo animation with dramatic lighting and motion.',yt:'-CXsh_h-XnI'},
      {id:'cloth-simulation',title:'Cloth Simulation',role:'3D Artist',sw:['Blender'],dur:'0:07',res:'HD',desc:'Physics-based cloth simulation with realistic fabric drape and folds.',yt:'jQlgDgjthbc'},
      {id:'iphone-commercial',title:'iPhone Commercial',role:'3D Artist',sw:['Blender'],dur:'0:16',res:'HD',desc:"A fully CGI product commercial inspired by Apple's signature advertising style.",yt:'jc21UeFJUM8'},
      {id:'nature-chair',title:'Nature Chair',role:'3D Artist',sw:['Blender'],dur:'0:10',res:'HD',desc:'A photorealistic 3D render blending studio-quality lighting with organic surroundings.',yt:'BgmnkvzM1VM'},
      {id:'redbull',title:'Redbull',role:'3D Artist',sw:['Blender'],dur:'0:16',res:'HD',desc:'Stylized 3D product renders in surreal, eye-inspired compositions.',yt:'GcpdWjSZhjg'},
    ],
    // Only these first 9 are shown on the home page's floating ring — the
    // remaining projects (Fab Decor 3D, Film Intro, Cloth Simulation,
    // iPhone Commercial, Nature Chair, Redbull) still show up in full under
    // Projects → 3D Total, since that page reads straight from projects.json.
    homeCount: 9,
  },
  { slug:'ultimo',label:'Ultimo',icon:'◆',color:'#fda4af',border:'rgba(253,164,175,.55)',bg:'rgba(244,63,94,.14)',glow:'rgba(244,63,94,.6)',
    projects:[
      {id:'ultimo-ad-1',title:'Ultimo Ad1',role:'VFX Supervisor, VFX Artist',sw:['After Effects','Nuke','Blender'],dur:'1:20',res:'HD',desc:'Seamless VFX integration for Ultimo\'s brand film commercial.',yt:'UUdqxFeOqrY'},
      {id:'ultimo-ad-2',title:'Ultimo Ad2',role:'VFX Supervisor, VFX Artist',sw:['After Effects','Nuke','Blender'],dur:'0:50',res:'HD',desc:"Elevated sequel with dynamic camera work and layered compositing for Ultimo's brand.",yt:'DA5HNq77avg'},
    ]},
  { slug:'editing',label:'Video Editing',icon:'◧',color:'#93c5fd',border:'rgba(147,197,253,.55)',bg:'rgba(59,130,246,.14)',glow:'rgba(59,130,246,.6)',
    projects:[
      {id:'fab-decor',title:'Fab Decor',role:'Video Editor',sw:['Premiere Pro','After Effects'],dur:'0:34',res:'HD',desc:'Brand videos creating warm, aspirational narratives for home décor.',yt:'okyB5CeU15Y'},
      {id:'gameplay-edits',title:'Gameplay Edits',role:'Video Editor',sw:['Premiere Pro','After Effects'],dur:'1:52',res:'HD',desc:'High-energy gaming footage cut into cinematic montage synced to music.',yt:'UAr_7Oxwetg'},
      {id:'talking-head-reels',title:'Talking Head Reels',role:'Video Editor',sw:['Premiere Pro','After Effects'],dur:'1:18',res:'HD',desc:'Professional talking head edits with dynamic B-roll and lower thirds.',yt:'Tj_Tw-zFj7s'},
      {id:'biker-vlog',title:'Biker Vlog',role:'Video Editor',sw:['Premiere Pro','After Effects'],dur:'11:45',res:'HD',desc:'Cinematic motorcycle vlog with warm filmic tone and kinetic energy.',yt:'in6k7S3cwBs'},
      {id:'chhath-vlog',title:'Chhath Vlog',role:'Video Editor',sw:['Premiere Pro','After Effects'],dur:'5:44',res:'HD',desc:'Cultural documentary capturing the spirit of Chhath Puja festival.',yt:'KyiYMJ1vJsY'},
    ]},
  { slug:'shortfilm',label:'Short Films',icon:'▣',color:'#fcd34d',border:'rgba(252,211,77,.55)',bg:'rgba(245,158,11,.14)',glow:'rgba(245,158,11,.6)',
    projects:[
      {id:'sikka',title:'Sikka',role:'Director · Editor',sw:['Blender','After Effects'],dur:'2:16',res:'HD',desc:'A short film exploring themes of identity and value through the metaphor of a coin.',yt:'Q8r-ZK24GMY'},
      {id:'colors',title:'Colors',role:'Director of Photography',sw:['DaVinci Resolve','Premiere Pro'],dur:'3:01',res:'HD',desc:"Each character's emotional journey expressed through a distinct color palette.",yt:'mZ-ebFHuUV4'},
      {id:'glitch',title:'Glitch',role:'Director of Photography',sw:['DaVinci Resolve','Premiere Pro'],dur:'3:35',res:'HD',desc:'A horror short about a student haunted by a malevolent entity emerging from his computer.',yt:'JvQCnapq9iE'},
    ]},
  { slug:'vfx',label:'VFX',icon:'◎',color:'#67e8f9',border:'rgba(103,232,249,.55)',bg:'rgba(6,182,212,.14)',glow:'rgba(6,182,212,.6)',
    projects:[
      {id:'vfx-compilation',title:'VFX Compilation',role:'VFX Artist',sw:['After Effects','Blender','Nuke'],dur:'3:30',res:'HD',desc:'Comprehensive VFX reel spanning explosions, energy effects and compositing.',yt:'bq2MOo06i94'},
      {id:'dopdi-project',title:'Dopdi Project',role:'VFX Artist',sw:['Nuke','After Effects'],dur:'1:54',res:'HD',desc:'Ambitious VFX combining practical photography with CG environments.',yt:'Oai0fhyOLeo'},
      {id:'green-screen',title:'Green Screen',role:'VFX Artist',sw:['Nuke','After Effects'],dur:'0:19',res:'HD',desc:'Advanced chroma key work with fine hair detail preservation.',yt:'gjGRPkbahbI'},
      {id:'simulations',title:'Simulations',role:'VFX Artist',sw:['Blender','Unreal Engine 5'],dur:'2:00',res:'HD',desc:'Physics-based fluid dynamics, particle systems and rigid body destruction.',yt:'4UNIRZEM0Pk'},
    ]},
];

type Cat  = typeof CATS[number];
type Proj = Cat['projects'][number];

/** Projects shown on the home page's floating ring for a category. Most
 *  categories show every project; the 3D category caps it at `homeCount`
 *  (see CATS above) — the rest remain visible on the full /projects page. */
function getHomeProjects(cat: Cat): Proj[] {
  const cap = (cat as { homeCount?: number }).homeCount;
  return cap ? cat.projects.slice(0, cap) : cat.projects;
}

const NAVBAR_H = 72;

/* ─── Perfect-circle layout config (single source of truth) ─────────────
   Every expanded-category radial layout is derived from these constants,
   so radius, spacing and float motion are always mathematically
   consistent — no hardcoded per-capsule positions anywhere. ──────────── */
const CIRCLE_MIN_RADIUS        = 210;   // never smaller than this, even on tiny screens — big
                                          // enough to clear the center capsule once it scales up
                                          // 1.65x on expand, so small categories (VFX, Video
                                          // Editing) never overlap/touch the center pill
const CIRCLE_DESIRED_GAP       = 220;   // ideal chord distance between neighboring capsules
const CIRCLE_EDGE_PAD          = 28;    // min gap from a capsule's edge to the viewport edge
const CIRCLE_HALF_CAP          = 85;    // approx half-width of a capsule (incl. label)
// Mobile equivalents — capsules render smaller there (see project-capsule
// style below), so the ring itself can sit tighter without overlapping.
const CIRCLE_MIN_RADIUS_MOBILE   = 118;
const CIRCLE_DESIRED_GAP_MOBILE  = 108;
const CIRCLE_EDGE_PAD_MOBILE     = 14;
const CIRCLE_HALF_CAP_MOBILE     = 52;
const FLOAT_AMPLITUDE     = 9;     // px of gentle radial drift (kept inside the 5-15px range)
const FLOAT_DURATION      = 6.4;   // seconds per float cycle — identical for every capsule

interface CirclePos { x:number; y:number; ux:number; uy:number; }

/** Mathematically perfect, evenly-spaced circular layout for `n` capsules
 *  around the container center. Radius is derived (not hardcoded) from the
 *  desired spacing so more capsules automatically get more room, and is
 *  clamped so nothing ever escapes the viewport.
 *  angle = (360 / n) × index, offset -90° so index 0 starts at the top. */
function computeCirclePositions(n:number, cw:number, ch:number, isMobile=false): {positions:CirclePos[]; radius:number; cx:number; cy:number} {
  const cx = cw / 2, cy = ch / 2;
  const edgePad  = isMobile ? CIRCLE_EDGE_PAD_MOBILE  : CIRCLE_EDGE_PAD;
  const halfCap  = isMobile ? CIRCLE_HALF_CAP_MOBILE  : CIRCLE_HALF_CAP;
  const minRad   = isMobile ? CIRCLE_MIN_RADIUS_MOBILE  : CIRCLE_MIN_RADIUS;
  const gap      = isMobile ? CIRCLE_DESIRED_GAP_MOBILE : CIRCLE_DESIRED_GAP;
  const availW = cw - 2 * (edgePad + halfCap);
  const availH = ch - 2 * (edgePad + halfCap) - NAVBAR_H;
  const maxRadius = Math.max(60, Math.min(availW, availH) / 2);
  const desiredRadius = n > 1 ? gap / (2 * Math.sin(Math.PI / n)) : (isMobile ? 95 : 170);
  const radius = Math.min(maxRadius, Math.max(minRad, desiredRadius));
  const positions = Array.from({ length: n }, (_, i) => {
    const angleDeg = -90 + (360 / n) * i;
    const angleRad = angleDeg * (Math.PI / 180);
    const ux = Math.cos(angleRad), uy = Math.sin(angleRad);
    return { x: cx + radius * ux, y: cy + radius * uy, ux, uy };
  });
  return { positions, radius, cx, cy };
}

/* ─── Per-capsule Lissajous orbit params (generated once, unique per capsule) ──
   Each capsule follows: x = cx + ax*sin(fx*t + px) + ax2*sin(fx2*t + px2)
                         y = cy + ay*cos(fy*t + py) + ay2*cos(fy2*t + py2)
   This gives natural figure-8s, ovals, diagonals, circular drifts — all unique. */
interface OrbitParams {
  // anchor point (safe zone) — where this capsule "lives"
  anchorXr: number; anchorYr: number;
  // primary oscillation
  ax: number; ay: number;
  fx: number; fy: number;
  px: number; py: number;
  // secondary oscillation (creates complex Lissajous path)
  ax2: number; ay2: number;
  fx2: number; fy2: number;
  px2: number; py2: number;
  // slow orbital drift (long period circular wander)
  driftR: number; driftSpd: number; driftPh: number;
  // depth / scale oscillation
  scaleAmp: number; scaleSpd: number; scalePh: number;
  // rotation oscillation
  rotAmp: number; rotSpd: number; rotPh: number;
}

// Five anchors in safe zones (outside the center hero ellipse)
// Hero ellipse: cx=50%, cy=50%, rx=28%, ry=30%
const ANCHORS = [
  { xr: 0.10, yr: 0.22 }, // top-left
  { xr: 0.90, yr: 0.20 }, // top-right
  { xr: 0.08, yr: 0.80 }, // bottom-left
  { xr: 0.92, yr: 0.82 }, // bottom-right
  { xr: 0.50, yr: 0.90 }, // bottom-center
];

function makeOrbitParams(): OrbitParams[] {
  return ANCHORS.map((a, i) => {
    const seed = i * 137.508; // golden-angle-based spread
    const r = (n: number) => Math.sin(seed * (n + 1) * 0.618) * 0.5 + 0.5; // deterministic "random"
    return {
      anchorXr: a.xr, anchorYr: a.yr,
      // primary: travels 60-100px in X, 50-90px in Y
      ax:  55 + r(1) * 45, ay: 45 + r(2) * 45,
      fx:  0.00022 + r(3) * 0.00018,
      fy:  0.00019 + r(4) * 0.00016,
      px:  r(5) * Math.PI * 2, py: r(6) * Math.PI * 2,
      // secondary: adds organic complexity
      ax2: 25 + r(7) * 30,  ay2: 20 + r(8) * 30,
      fx2: (0.00022 + r(3) * 0.00018) * (1.618 + r(9) * 0.5),
      fy2: (0.00019 + r(4) * 0.00016) * (1.414 + r(10) * 0.5),
      px2: r(11) * Math.PI * 2, py2: r(12) * Math.PI * 2,
      // slow drift circle
      driftR:   18 + r(13) * 22,
      driftSpd: 0.00008 + r(14) * 0.00006,
      driftPh:  r(15) * Math.PI * 2,
      // scale oscillation ±0.03
      scaleAmp: 0.025 + r(16) * 0.015,
      scaleSpd: 0.00045 + r(17) * 0.0003,
      scalePh:  r(18) * Math.PI * 2,
      // rotation ±3°
      rotAmp:   2.5 + r(19) * 2.5,
      rotSpd:   0.0004 + r(20) * 0.0003,
      rotPh:    r(21) * Math.PI * 2,
    };
  });
}

const ORBIT_PARAMS = makeOrbitParams();

/* ─── MAIN ─────────────────────────────────────────────────────────── */
export default function MindMap() {
  const rootRef     = useRef<HTMLDivElement>(null);
  const bgRef       = useRef<HTMLCanvasElement>(null);
  const partRef     = useRef<HTMLCanvasElement>(null);
  const constRef    = useRef<HTMLCanvasElement>(null);
  const capLayerRef = useRef<HTMLDivElement>(null);
  const svgRef      = useRef<SVGSVGElement>(null);
  const capEls      = useRef<(HTMLDivElement|null)[]>([]);
  const projEls     = useRef<HTMLDivElement[]>([]);
  // live positions (for constellation lines)
  const capLivePos  = useRef<{x:number;y:number}[]>(ANCHORS.map(a=>({x:a.xr*900,y:a.yr*580})));
  const floatRaf    = useRef<number>(0);
  const particles   = useRef<{x:number;y:number;vx:number;vy:number;life:number;color:string;r:number}[]>([]);
  const activeCatIdxRef = useRef<number>(-1);

  const [view,       setView]      = useState<'home'|'expanded'|'modal'>('home');
  const [activeCat,  setActiveCat] = useState<Cat|null>(null);
  const [activeProj, setActiveProj]= useState<Proj|null>(null);
  const liveDuration = useYouTubeDuration(activeProj?.yt || null);
  const [projPos,    setProjPos]   = useState<CirclePos[]>([]);
  const [circleCenter, setCircleCenter] = useState<{x:number;y:number}>({x:0,y:0});
  const [tickVals,   setTickVals]  = useState<number[]>(CATS.map(()=>0));
  const [hoveredProjIdx, setHoveredProjIdx] = useState<number|null>(null);
  // On small/touch screens the floating drift is disabled entirely — capsules
  // stay put so they're easy to tap and never overflow a small viewport.
  const [isMobile, setIsMobile] = useState(false);
  useEffect(()=>{
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  },[]);

  const W = useCallback(()=>rootRef.current?.offsetWidth||900,[]);
  const H = useCallback(()=>rootRef.current?.offsetHeight||580,[]);

  /* ── BG aurora + stars canvas ── */
  useEffect(()=>{
    const bg=bgRef.current; if(!bg)return;
    const ctx=bg.getContext('2d')!;
    const BLOBS=[
      {xr:.1,yr:.15,rx:.5,ry:.55,c:'rgba(109,40,217,.13)',spd:.00055,p:0},
      {xr:.9,yr:.1,rx:.45,ry:.5,c:'rgba(59,130,246,.09)',spd:.00075,p:2},
      {xr:.5,yr:.9,rx:.4,ry:.45,c:'rgba(6,182,212,.08)',spd:.0005,p:4},
      {xr:.15,yr:.8,rx:.35,ry:.4,c:'rgba(245,158,11,.06)',spd:.0009,p:1},
      {xr:.85,yr:.6,rx:.38,ry:.42,c:'rgba(244,63,94,.065)',spd:.0007,p:3},
      {xr:.5,yr:.4,rx:.3,ry:.35,c:'rgba(139,92,246,.07)',spd:.0006,p:5},
    ];
    const STARS=Array.from({length:130},()=>({
      x:Math.random(),y:Math.random(),r:Math.random()*1.8+.15,
      a:Math.random()*.55+.04,spd:Math.random()*.006+.001,ph:Math.random()*Math.PI*2
    }));
    let bt=0,raf=0;
    const draw=()=>{
      const cw=W(),ch=H();
      bg.width=cw;bg.height=ch;
      ctx.clearRect(0,0,cw,ch);bt+=.007;
      BLOBS.forEach((b,i)=>{
        const ox=Math.sin(bt*b.spd*900+b.p)*cw*.06;
        const oy=Math.cos(bt*b.spd*700+b.p*1.6)*ch*.06;
        const bx=b.xr*cw+ox,by=b.yr*ch+oy;
        const mx=Math.max(b.rx*cw,b.ry*ch);
        const g=ctx.createRadialGradient(bx,by,0,bx,by,mx);
        g.addColorStop(0,b.c);g.addColorStop(1,'transparent');
        ctx.save();ctx.translate(bx,by);ctx.scale(b.rx*cw/mx,b.ry*ch/mx);
        ctx.beginPath();ctx.arc(0,0,mx,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.restore();
      });
      STARS.forEach(s=>{
        s.ph+=s.spd;
        const a=s.a*(Math.sin(s.ph)*.45+.7);
        ctx.beginPath();ctx.arc(s.x*cw,s.y*ch,s.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.fill();
      });
      raf=requestAnimationFrame(draw);
    };
    draw();
    return ()=>cancelAnimationFrame(raf);
  },[W,H]);

  /* ── Particle canvas ── */
  useEffect(()=>{
    const cv=partRef.current; if(!cv)return;
    const ctx=cv.getContext('2d')!;
    let raf=0;
    const draw=()=>{
      cv.width=W();cv.height=H();
      ctx.clearRect(0,0,cv.width,cv.height);
      particles.current=particles.current.filter(p=>{
        p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.life-=.022;p.vx*=.97;
        if(p.life<=0)return false;
        ctx.beginPath();ctx.arc(p.x,p.y,p.r*p.life,0,Math.PI*2);
        ctx.fillStyle=p.color.replace('rgb','rgba').replace(')',`,${p.life})`);
        ctx.fill();return true;
      });
      raf=requestAnimationFrame(draw);
    };draw();
    return ()=>cancelAnimationFrame(raf);
  },[W,H]);

  /* ── Constellation canvas ── */
  useEffect(()=>{
    const cv=constRef.current; if(!cv)return;
    const ctx=cv.getContext('2d')!;
    let raf=0;
    const draw=()=>{
      cv.width=W();cv.height=H();
      ctx.clearRect(0,0,cv.width,cv.height);
      if(capLivePos.current.length>0){
        const pos=capLivePos.current;
        for(let i=0;i<pos.length;i++){
          for(let j=i+1;j<pos.length;j++){
            const d=Math.hypot(pos[i].x-pos[j].x,pos[i].y-pos[j].y);
            if(d<260){
              const op=(1-d/260)*.13;
              ctx.beginPath();ctx.moveTo(pos[i].x,pos[i].y);ctx.lineTo(pos[j].x,pos[j].y);
              ctx.strokeStyle=`rgba(255,255,255,${op})`;ctx.lineWidth=.6;ctx.stroke();
            }
          }
        }
      }
      raf=requestAnimationFrame(draw);
    };draw();
    return ()=>cancelAnimationFrame(raf);
  },[W,H]);

  /* ── Home-reset: SK©2026 logo / Home nav dispatches this when already on "/" ── */
  useEffect(()=>{
    const onReset = () => goHome();
    window.addEventListener(HOME_RESET_EVENT, onReset);
    return () => window.removeEventListener(HOME_RESET_EVENT, onReset);
  }, []);

  /* ── LISSAJOUS FLOAT LOOP ── */
  const startFloat = useCallback(()=>{
    let t = performance.now();

    const loop = (now: number) => {
      t = now;
      const cw = W(), ch = H();

      // Hero exclusion ellipse (protects heading / name / subtitle / CTAs)
      const eCx = cw * 0.50, eCy = ch * 0.50;
      const eRx = cw * 0.30, eRy = ch * 0.32;
      // Safe bounds — margin from every viewport edge, scaled a little
      // extra on the top to also clear the navbar + status badge. Smaller
      // on mobile since the capsules themselves render smaller there.
      const EDGE_MARGIN = isMobile
        ? Math.min(48, Math.max(28, cw * 0.05))
        : Math.min(120, Math.max(80, cw * 0.06));
      const LEFT_PAD  = EDGE_MARGIN, RIGHT_PAD  = EDGE_MARGIN;
      const TOP_PAD   = NAVBAR_H + EDGE_MARGIN, BOT_PAD = EDGE_MARGIN;
      const HALF_CAP  = isMobile ? 44 : 70; // approx half capsule width/height, kept clear of edges too

      // On mobile, keep the drift gentle and tight so capsules never wander
      // off a small screen — same organic motion, smaller travel distance.
      const AMP_SCALE = isMobile ? 0.38 : 1;

      // Compute ideal Lissajous position for each capsule
      const idealPos: {x:number;y:number}[] = ORBIT_PARAMS.map((op)=>{
        const anchorX = op.anchorXr * cw;
        const anchorY = op.anchorYr * ch;

        // Primary Lissajous terms
        const px1 = op.ax  * AMP_SCALE * Math.sin(op.fx  * t + op.px);
        const py1 = op.ay  * AMP_SCALE * Math.cos(op.fy  * t + op.py);
        // Secondary Lissajous terms (irrational frequency ratio = never repeats)
        const px2 = op.ax2 * AMP_SCALE * Math.sin(op.fx2 * t + op.px2);
        const py2 = op.ay2 * AMP_SCALE * Math.cos(op.fy2 * t + op.py2);
        // Slow orbital drift (long-period circle)
        const dx  = op.driftR * AMP_SCALE * Math.cos(op.driftSpd * t + op.driftPh);
        const dy  = op.driftR * AMP_SCALE * Math.sin(op.driftSpd * t + op.driftPh);

        return {
          x: anchorX + px1 + px2 + dx,
          y: anchorY + py1 + py2 + dy,
        };
      });

      // Collision avoidance: push apart any pair closer than MIN_SEP
      const MIN_SEP = 155;
      for (let iter = 0; iter < 3; iter++) {
        for (let i = 0; i < idealPos.length; i++) {
          for (let j = i + 1; j < idealPos.length; j++) {
            const dx = idealPos[i].x - idealPos[j].x;
            const dy = idealPos[i].y - idealPos[j].y;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist < MIN_SEP) {
              const overlap = (MIN_SEP - dist) * 0.5;
              const nx = dx / dist, ny = dy / dist;
              idealPos[i].x += nx * overlap;
              idealPos[i].y += ny * overlap;
              idealPos[j].x -= nx * overlap;
              idealPos[j].y -= ny * overlap;
            }
          }
        }
      }

      // Apply final positions with hero exclusion + wall clamp
      idealPos.forEach((pos, i) => {
        const el = capEls.current[i]; if (!el) return;

        // Hero ellipse exclusion: if inside ellipse, push outward
        const nx = (pos.x - eCx) / eRx;
        const ny = (pos.y - eCy) / eRy;
        const ed = Math.sqrt(nx * nx + ny * ny);
        if (ed < 1.0) {
          const pushLen = Math.hypot(pos.x - eCx, pos.y - eCy) || 1;
          const pushX = (pos.x - eCx) / pushLen;
          const pushY = (pos.y - eCy) / pushLen;
          const overshoot = (1.0 - ed);
          pos.x += pushX * overshoot * eRx * 1.1;
          pos.y += pushY * overshoot * eRy * 1.1;
        }

        // Wall clamp (smooth steer, never an abrupt bounce — position is
        // low-pass filtered by the spring/Lissajous math above, so clamping
        // here just guarantees the safe margin is never crossed)
        pos.x = Math.max(LEFT_PAD + HALF_CAP, Math.min(cw - RIGHT_PAD - HALF_CAP, pos.x));
        pos.y = Math.max(TOP_PAD + HALF_CAP * 0.5, Math.min(ch - BOT_PAD - HALF_CAP * 0.5, pos.y));

        // Scale + rotation from orbit params
        const op = ORBIT_PARAMS[i];
        const sc = 1 + op.scaleAmp * Math.sin(op.scaleSpd * t + op.scalePh);
        const rot = op.rotAmp * Math.sin(op.rotSpd * t + op.rotPh);

        el.style.left      = pos.x + 'px';
        el.style.top       = pos.y + 'px';
        el.style.transform = `translate(-50%,-50%) scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;

        // Update live pos for constellation lines
        capLivePos.current[i] = { x: pos.x, y: pos.y };

        // Particle trail near other capsules
        for (let j = i + 1; j < idealPos.length; j++) {
          const d = Math.hypot(pos.x - idealPos[j].x, pos.y - idealPos[j].y);
          if (d < 120 && Math.random() < 0.025) {
            const mx = (pos.x + idealPos[j].x) / 2 + (Math.random() - 0.5) * 16;
            const my = (pos.y + idealPos[j].y) / 2 + (Math.random() - 0.5) * 16;
            particles.current.push({ x: mx, y: my, vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6, life: 1, color: 'rgb(255,255,255)', r: 1.1 });
          }
        }
      });

      floatRaf.current = requestAnimationFrame(loop);
    };

    floatRaf.current = requestAnimationFrame(loop);
  }, [W, H, isMobile]);

  useEffect(()=>{
    if (view === 'home') {
      // Set initial left/top to anchor before animation starts
      const cw = W(), ch = H();
      capEls.current.forEach((el, i) => {
        if (!el) return;
        el.style.left      = ANCHORS[i].xr * cw + 'px';
        el.style.top       = ANCHORS[i].yr * ch + 'px';
        el.style.transform = 'translate(-50%,-50%) scale(1) rotate(0deg)';
        el.style.opacity   = '1';
        el.style.pointerEvents = 'all';
      });
      // Float on every screen size — on mobile the loop above scales the
      // drift distance and safe margins down so capsules stay small, stay
      // on-screen, and remain easy to tap.
      const t = setTimeout(() => startFloat(), 120);
      return () => { clearTimeout(t); cancelAnimationFrame(floatRaf.current); };
    } else {
      cancelAnimationFrame(floatRaf.current);
    }
  }, [view, startFloat, W, H, isMobile]);

  /* ── Count ticker ── */
  useEffect(()=>{
    CATS.forEach((_,i)=>{
      let cur=0;
      const tick=()=>{
        cur=Math.min(cur+1,CATS[i].projects.length);
        setTickVals(prev=>{const n=[...prev];n[i]=cur;return n;});
        if(cur<CATS[i].projects.length)setTimeout(tick,60);
      };
      setTimeout(tick,300+i*120);
    });
  },[]);

  /* ── Ripple on click ── */
  const spawnRipple = useCallback((x:number,y:number,color:string)=>{
    const el=rootRef.current; if(!el)return;
    const rip=document.createElement('div');
    rip.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:60px;height:60px;border-radius:50%;transform:translate(-50%,-50%) scale(0);border:2px solid ${color};pointer-events:none;z-index:20;animation:rippleAnim .85s ease-out forwards`;
    el.appendChild(rip);
    for(let i=0;i<18;i++){
      const a=Math.random()*Math.PI*2,spd=Math.random()*3+1;
      particles.current.push({x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,life:1,color:'rgb(200,180,255)',r:Math.random()*2+1});
    }
    setTimeout(()=>rip.remove(),900);
  },[]);

  /* ── Expand category ── */
  const expandCat = useCallback((cat:Cat,idx:number,e:React.MouseEvent)=>{
    if(view!=='home')return;
    cancelAnimationFrame(floatRaf.current);
    const r=rootRef.current!.getBoundingClientRect();
    spawnRipple(e.clientX-r.left,e.clientY-r.top,cat.color);

    const cl=capEls.current[idx];
    if(cl){
      cl.style.transition='left .5s cubic-bezier(.16,1,.3,1),top .5s cubic-bezier(.16,1,.3,1),transform .5s cubic-bezier(.16,1,.3,1),box-shadow .4s';
      cl.style.left=W()/2+'px'; cl.style.top=H()/2+'px';
      cl.style.transform=`translate(-50%,-50%) scale(${isMobile ? 1.25 : 1.65}) rotate(0deg)`;
      cl.style.boxShadow=`0 0 50px ${cat.glow},0 0 100px ${cat.glow}`;
      cl.style.zIndex='15'; cl.style.pointerEvents='none';
    }
    capEls.current.forEach((el,i)=>{ if(i!==idx&&el){el.style.transition='opacity .3s';el.style.opacity='0';el.style.pointerEvents='none';} });

    const cw=rootRef.current?.offsetWidth||900;
    const ch=rootRef.current?.offsetHeight||600;
    const n=getHomeProjects(cat).length;
    // Mathematically perfect circle: equal radius + equal angular spacing for every capsule.
    const {positions,cx,cy}=computeCirclePositions(n,cw,ch,isMobile);
    setProjPos(positions);
    setCircleCenter({x:cx,y:cy});
    activeCatIdxRef.current=idx;
    setTimeout(()=>{setActiveCat(cat);setView('expanded');},520);
  },[view,W,H,spawnRipple,isMobile]);

  /* ── Keep the circle perfectly centered & evenly spaced on resize ── */
  useEffect(()=>{
    if(view!=='expanded'&&view!=='modal')return;
    if(!activeCat)return;
    const recalc=()=>{
      const cw=rootRef.current?.offsetWidth||900;
      const ch=rootRef.current?.offsetHeight||600;
      const {positions,cx,cy}=computeCirclePositions(getHomeProjects(activeCat).length,cw,ch,isMobile);
      setProjPos(positions);
      setCircleCenter({x:cx,y:cy});
      const cl=capEls.current[activeCatIdxRef.current];
      if(cl){ cl.style.left=cx+'px'; cl.style.top=cy+'px'; }
    };
    window.addEventListener('resize',recalc);
    return ()=>window.removeEventListener('resize',recalc);
  },[view,activeCat,isMobile]);

  const goHome = useCallback(()=>{
    setView('home'); setActiveCat(null); setActiveProj(null); setProjPos([]); setHoveredProjIdx(null);
    activeCatIdxRef.current=-1;
    capEls.current.forEach((el,i)=>{
      if(!el)return;
      el.style.transition='opacity .4s ease, box-shadow .3s';
      el.style.opacity='1';
      el.style.pointerEvents='all';
      el.style.zIndex='10';
      el.style.boxShadow=`0 0 20px ${CATS[i].glow}`;
    });
  },[]);

  /* ── Inject ripple keyframe ── */
  useEffect(()=>{
    const s=document.createElement('style');
    s.textContent=`@keyframes rippleAnim{0%{transform:translate(-50%,-50%) scale(0);opacity:.9}100%{transform:translate(-50%,-50%) scale(6);opacity:0}}`;
    document.head.appendChild(s);
    return ()=>s.remove();
  },[]);

  return (
    <div ref={rootRef} className="relative w-full overflow-hidden mm-root" style={{background:'#03030c'}}
      onClick={()=>{ if(view==='expanded') goHome(); }}>
      <canvas ref={bgRef}    className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex:0}}/>
      <canvas ref={constRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex:1}}/>
      <canvas ref={partRef}  className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex:2}}/>

      {/* "Available for work" now lives in the Navbar so it shows consistently
          on every page instead of being duplicated here just for home. */}

      {/* SVG web lines for expanded view — identical thickness/opacity/glow/animation on every line */}
      <svg ref={svgRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex:3}}>
        <defs>
          <filter id="lineGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <AnimatePresence>
          {view==='expanded'&&activeCat&&projPos.map((pos,i)=>{
            const isHovered = hoveredProjIdx===i;
            // Same duration/delay/ease as the capsule's own float so the line
            // tip stays glued to the capsule at every point in the cycle —
            // every line is identical in thickness, opacity, glow and length.
            const floatDelay = (i/projPos.length)*FLOAT_DURATION;
            const amp = isMobile ? 0 : FLOAT_AMPLITUDE;
            return (
              <motion.line key={i}
                x1={circleCenter.x} y1={circleCenter.y}
                stroke={activeCat.color}
                strokeOpacity={isHovered?0.65:0.2}
                strokeWidth={isHovered?2:1.2}
                strokeDasharray="6 5"
                filter={isHovered?'url(#lineGlow)':undefined}
                style={{transition:'stroke-opacity .3s ease, stroke-width .3s ease'}}
                initial={{pathLength:0,opacity:0}}
                animate={{
                  pathLength:1,opacity:1,
                  x2:[pos.x,pos.x+pos.ux*amp,pos.x,pos.x-pos.ux*amp,pos.x],
                  y2:[pos.y,pos.y+pos.uy*amp,pos.y,pos.y-pos.uy*amp,pos.y],
                }}
                exit={{opacity:0}}
                transition={{
                  pathLength:{delay:i*.06,duration:.5},
                  opacity:{delay:i*.06,duration:.5},
                  x2:{duration:FLOAT_DURATION,repeat:Infinity,ease:'easeInOut',delay:floatDelay},
                  y2:{duration:FLOAT_DURATION,repeat:Infinity,ease:'easeInOut',delay:floatDelay},
                }}/>
            );
          })}
        </AnimatePresence>
      </svg>

      {/* Dim overlay */}
      <div className="absolute inset-0 pointer-events-none transition-all duration-500"
        style={{zIndex:7,background:view!=='home'?'rgba(0,0,0,.72)':'transparent'}}/>

      {/* Hero */}
      <motion.div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
        style={{zIndex:5}}
        animate={{opacity:view==='home'?1:.08,y:view==='home'?0:-20}}
        transition={{duration:.6,ease:[.16,1,.3,1]}}>
        <div className="font-display font-extrabold leading-none mb-1 gradient-text"
          style={{fontSize:'clamp(52px,8vw,88px)',letterSpacing:'-3px'}}>
          Shubham
        </div>
        <div className="font-display font-bold text-white/82 mb-3"
          style={{fontSize:'clamp(32px,5vw,60px)',letterSpacing:'-2px'}}>
          Bhushan Kumkar
        </div>
        <TypingRole/>
        <div className="flex gap-4 mt-4 pointer-events-auto">
          <Link
            href="/projects"
            onClick={()=>{
              capEls.current.forEach(el=>{
                if(!el)return;
                const prev=el.style.transition;
                el.style.transition='box-shadow .3s ease, filter .3s ease';
                el.style.filter='brightness(1.5)';
                el.style.boxShadow=`0 0 40px rgba(139,92,246,.9)`;
                setTimeout(()=>{ if(el){el.style.filter='';el.style.boxShadow='';el.style.transition=prev;} },600);
              });
            }}
            className="px-8 py-3 rounded-full font-display font-semibold text-sm text-white cursor-pointer"
            style={{background:'linear-gradient(135deg,#7c3aed,#2563eb)',boxShadow:'0 0 24px rgba(124,58,237,.5)'}}
          >
            View My Work
          </Link>
          <Link href="/contact" className="px-8 py-3 rounded-full font-display font-semibold text-sm text-white/70 hover:text-white glass border border-white/15 transition-all">
            Get In Touch
          </Link>
        </div>
      </motion.div>

      {/* Capsule layer — the wrapper itself must stay click-through
          (pointerEvents:'none'), otherwise this full-viewport div sits
          above the Hero's z-index and swallows every click over the
          "View My Work" / "Get In Touch" buttons even where no capsule is
          visible. Only the individual capsules re-enable pointer events. */}
      <div ref={capLayerRef} className="absolute inset-0"
        style={{zIndex:8,pointerEvents:'none'}}>
        {CATS.map((cat,i)=>(
          <div key={cat.slug}
            ref={el=>{capEls.current[i]=el;}}
            onClick={(e)=>expandCat(cat,i,e)}
            className="absolute flex items-center gap-1.5 md:gap-2.5 rounded-full cursor-pointer select-none"
            style={{
              padding: isMobile ? '8px 14px' : '13px 24px',
              background:cat.bg, border:`1.5px solid ${cat.border}`,
              boxShadow:`0 0 20px ${cat.glow}`, backdropFilter:'blur(16px)',
              left: ANCHORS[i].xr * 100 + '%',
              top:  ANCHORS[i].yr * 100 + '%',
              transform:'translate(-50%,-50%)',
              whiteSpace:'nowrap',
              willChange:'transform, left, top',
              pointerEvents: view==='home' ? 'all' : 'none',
            }}
          >
            <span style={{fontSize: isMobile ? 12 : 16, color:cat.color}}>{cat.icon}</span>
            <span className="font-display font-semibold text-white" style={{fontSize: isMobile ? 11 : 14}}>{cat.label}</span>
            <span className="font-mono" style={{fontSize: isMobile ? 9 : 10.5, color:'rgba(255,255,255,.3)'}}>
              {String(tickVals[i]).padStart(2,'0')}
            </span>
          </div>
        ))}
      </div>

      {/* Project capsules */}
      <AnimatePresence>
        {view==='expanded'&&activeCat&&getHomeProjects(activeCat).map((proj,i)=>{
          const homeProjects=getHomeProjects(activeCat);
          const pos=projPos[i];
          const ux=pos?.ux??0, uy=pos?.uy??0;
          // Every capsule floats with the identical amplitude/duration/ease —
          // only the phase (delay) differs, spaced evenly around the cycle,
          // so the whole ring drifts organically without ever losing symmetry.
          const floatDelay=(i/homeProjects.length)*FLOAT_DURATION;
          const amp = isMobile ? 0 : FLOAT_AMPLITUDE;
          return (
          <motion.div key={proj.id}
            onClick={(e)=>{e.stopPropagation();setActiveProj(proj);setView('modal');}}
            onHoverStart={()=>{
              setHoveredProjIdx(i);
              const centerEl=capEls.current[activeCatIdxRef.current];
              if(centerEl) centerEl.style.boxShadow=`0 0 70px ${activeCat.glow},0 0 130px ${activeCat.glow}`;
            }}
            onHoverEnd={()=>{
              setHoveredProjIdx(null);
              const centerEl=capEls.current[activeCatIdxRef.current];
              if(centerEl) centerEl.style.boxShadow=`0 0 50px ${activeCat.glow},0 0 100px ${activeCat.glow}`;
            }}
            className="absolute flex flex-col items-center justify-center rounded-full cursor-pointer select-none"
            style={{
              padding: isMobile ? '7px 12px' : '11px 18px',
              background:'rgba(255,255,255,.04)',
              border:`1.5px solid ${activeCat.border}`,
              boxShadow: hoveredProjIdx===i
                ? `0 0 28px ${activeCat.glow}`
                : `0 0 16px ${activeCat.glow.replace('.6)','.3)')}`,
              backdropFilter:'blur(12px)',
              left:pos?.x??W()/2, top:pos?.y??H()/2,
              minWidth: isMobile ? 76 : 110, maxWidth: isMobile ? 98 : 150, textAlign:'center',
              zIndex:12,
              transition:'box-shadow .3s ease',
            }}
            transformTemplate={(_,generated)=>`translate(-50%,-50%) ${generated}`}
            initial={{scale:0,opacity:0,x:0,y:0}}
            animate={{
              scale:1,opacity:1,
              x:[0,ux*amp,0,-ux*amp,0],
              y:[0,uy*amp,0,-uy*amp,0],
            }}
            exit={{scale:0,opacity:0}}
            transition={{
              scale:{delay:i*.07+.05,duration:.45,ease:[.16,1,.3,1]},
              opacity:{delay:i*.07+.05,duration:.45,ease:[.16,1,.3,1]},
              x:{duration:FLOAT_DURATION,repeat:Infinity,ease:'easeInOut',delay:floatDelay},
              y:{duration:FLOAT_DURATION,repeat:Infinity,ease:'easeInOut',delay:floatDelay},
            }}
            whileHover={{scale:1.1,y:-3}} whileTap={{scale:.93}}
          >
            <span className="font-display font-semibold text-white"
              style={{whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',maxWidth: isMobile ? 84 : 128, fontSize: isMobile ? 10 : 12}}>
              {proj.title}
            </span>
            <LiveDurationLabel proj={proj} color={activeCat.color} small={isMobile}/>
          </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Back btn — positioned below the fixed Navbar (z-50) and given a
          higher z-index of its own so the navbar's full-width hit area can
          never swallow the click, even while transparent/unscrolled. */}
      {view!=='home'&&(
        <button onClick={goHome} type="button"
          style={{top:NAVBAR_H+16}}
          className="absolute left-5 z-[60] flex items-center gap-2 font-mono text-xs text-white/40 hover:text-white glass border border-white/10 hover:border-white/25 px-4 py-2 rounded-full transition-all cursor-pointer">
          ← All
        </button>
      )}

      {/* Video modal */}
      <AnimatePresence>
        {view==='modal'&&activeProj&&activeCat&&(
          <motion.div className="absolute inset-0 flex items-center justify-center p-3 md:p-5"
            style={{zIndex:40,background:'rgba(0,0,0,.84)',backdropFilter:'blur(18px)'}}
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            onClick={()=>setView('expanded')}>
            <motion.div className="relative rounded-2xl w-full overflow-y-auto"
              style={{maxWidth: isMobile ? 380 : 560,maxHeight:'88%',background:'rgba(5,5,18,.97)',
                border:`1.5px solid ${activeCat.border}`,padding: isMobile ? '16px' : '28px',
                boxShadow:`0 0 60px ${activeCat.glow}`}}
              initial={{scale:.86,y:30,opacity:0}} animate={{scale:1,y:0,opacity:1}} exit={{scale:.86,y:20,opacity:0}}
              transition={{duration:.42,ease:[.16,1,.3,1]}}
              onClick={(e)=>e.stopPropagation()}>
              <button onClick={()=>setView('expanded')}
                className="inline-flex items-center gap-1.5 font-mono text-white/40 hover:text-white glass border border-white/8 rounded-full transition-all"
                style={{fontSize: isMobile ? 10 : 11, padding: isMobile ? '5px 10px' : '6px 12px', marginBottom: isMobile ? 10 : 16}}>
                ← Back to projects
              </button>
              <p className="font-mono tracking-[.22em] uppercase" style={{color:activeCat.color, fontSize: isMobile ? 9 : 10, marginBottom: isMobile ? 4 : 6}}>{activeCat.label}</p>
              <h3 className="font-display font-bold text-white" style={{fontSize: isMobile ? 16 : 20, marginBottom: isMobile ? 2 : 4}}>{activeProj.title}</h3>
              <p className="font-mono text-white/30" style={{fontSize: isMobile ? 10 : 12, marginBottom: isMobile ? 6 : 8}}>{activeProj.role}</p>
              <p className="font-body text-white/48 leading-relaxed" style={{fontSize: isMobile ? 12 : 14, marginBottom: isMobile ? 10 : 16}}>{activeProj.desc}</p>
              <VideoPlayer
                youtubeId={activeProj.yt || undefined}
                src={`/videos/${activeProj.id}.mp4`}
                poster={`/thumbnails/${activeProj.id}.jpg`}
                title={activeProj.title}
                className={`w-full aspect-video ${isMobile ? 'mb-3' : 'mb-4'}`}/>
              <div className="flex gap-2 flex-wrap" style={{marginBottom: isMobile ? 8 : 12}}>
                {[{l:'Duration',v:liveDuration || activeProj.dur},{l:'Resolution',v:activeProj.res}].map(({l,v})=>(
                  <div key={l} className="rounded-full font-mono"
                    style={{background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.08)',color:'rgba(255,255,255,.42)',
                      padding: isMobile ? '4px 10px' : '4px 12px', fontSize: isMobile ? 10 : 12}}>
                    <span className="text-white/25 mr-1">{l}</span>{v}
                  </div>
                ))}
              </div>
              <BadgeList items={activeProj.sw} size="sm"/>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── LIVE DURATION LABEL ──────────────────────────────────────────────
   Some of the hand-typed `dur` values in CATS don't quite match the real
   YouTube video length. Rather than manually re-checking all 15+ values,
   each ring capsule fetches the real duration straight from YouTube (same
   mechanism the modal already uses) and falls back to the typed value only
   while that lookup is in flight. ─────────────────────────────────────── */
function LiveDurationLabel({ proj, color, small }: { proj: Proj; color: string; small?: boolean }) {
  const liveDuration = useYouTubeDuration(proj.yt || null);
  return (
    <span className="font-mono mt-0.5" style={{ color, fontSize: small ? 9 : 10 }}>
      ▶ {liveDuration || proj.dur}
    </span>
  );
}

/* ─── TYPING ROLE ── */
const ROLES = ['Filmmaker','Video Editor','VFX Artist','3D Designer'];
function TypingRole(){
  const [text,setText]   = useState('');
  const [ri,setRi]       = useState(0);
  const [typing,setTyping] = useState(true);
  useEffect(()=>{
    const cur=ROLES[ri];
    if(typing){
      if(text.length<cur.length){const t=setTimeout(()=>setText(cur.slice(0,text.length+1)),72);return()=>clearTimeout(t);}
      else{const t=setTimeout(()=>setTyping(false),1600);return()=>clearTimeout(t);}
    } else {
      if(text.length>0){const t=setTimeout(()=>setText(t2=>t2.slice(0,-1)),38);return()=>clearTimeout(t);}
      else{setRi(r=>(r+1)%ROLES.length);setTyping(true);}
    }
  },[text,typing,ri]);
  return(
    <div className="font-mono text-base h-6 text-center" style={{color:'#67e8f9'}}>
      {text}<span className="inline-block w-px h-4 bg-cyan-300 ml-0.5 align-middle animate-pulse"/>
    </div>
  );
}