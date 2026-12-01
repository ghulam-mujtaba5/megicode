'use client';
import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';

import { useRouter } from 'next/navigation';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import { useTheme } from '../../context/ThemeContext';
import styles from './MegicodeHeroAnimation.module.css';

type NodeItem = {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  src: string;
  darkSrc?: string;
  x: number;
  y: number;
  ring: 'inner' | 'outer';
  /** Visual icon size override — different SVG sources have different intrinsic padding */
  iconScale: number;
};

// Hand-tuned constellation. Keep vertical extent balanced inside viewBox (-380 -245 760 510)
// so outer nodes, halos, and always-visible labels never clip.
const NODES: NodeItem[] = [
  {
    id: 'ai',
    label: 'AI / Machine Learning',
    shortLabel: 'AI / ML',
    href: '/services/ai-saas-mvp-development',
    src: '/Ai%20icon.svg',
    x: 0,
    y: -155,
    ring: 'inner',
    iconScale: 0.95,
  },
  {
    id: 'web',
    label: 'Web Applications',
    shortLabel: 'Web Apps',
    href: '/services/custom-web-development',
    src: '/web%20app%20icon.svg',
    x: 175,
    y: -30,
    ring: 'inner',
    iconScale: 1.22,
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    shortLabel: 'Mobile Apps',
    href: '/services/mobile-app-development',
    src: '/mobile%20app%20icon.svg',
    darkSrc: '/Mobile%20App%20Dark.svg',
    x: 92,
    y: 148,
    ring: 'inner',
    iconScale: 1.18,
  },
  {
    id: 'uiux',
    label: 'UI / UX Design',
    shortLabel: 'UI / UX',
    href: '/services/ui-ux-design',
    src: '/Ui&Ux-icon.svg',
    x: -160,
    y: 52,
    ring: 'inner',
    iconScale: 1.22,
  },
  {
    id: 'data',
    label: 'Data Visualization',
    shortLabel: 'Data Viz',
    href: '/services/data-analytics',
    src: '/data%20visualization%20icon.svg',
    x: 262,
    y: 148,
    ring: 'outer',
    iconScale: 1.26,
  },
  {
    id: 'bigdata',
    label: 'Big Data Analytics',
    shortLabel: 'Big Data',
    href: '/services/ai-data-services',
    src: '/Big%20Data%20Analytics.svg',
    x: 248,
    y: -155,
    ring: 'outer',
    iconScale: 1.26,
  },
  {
    id: 'dev',
    label: 'Custom Development',
    shortLabel: 'Custom Dev',
    href: '/services/custom-web-development',
    src: '/devlopment-icon.svg',
    x: -255,
    y: -155,
    ring: 'outer',
    iconScale: 1.22,
  },
  {
    id: 'desktop',
    label: 'Desktop Apps',
    shortLabel: 'Desktop Apps',
    href: '/services/custom-web-development',
    src: '/Desktop-App-icon.svg',
    darkSrc: '/Desktop App Dark.svg',
    x: -255,
    y: 162,
    ring: 'outer',
    iconScale: 1.22,
  },
];

const CORE_RADIUS = 46;
const PACKET_PHASES = NODES.map((_, i) => (i * 0.731) % 1);
const PACKET_PERIOD = 4.2;
const COMET_TAIL_COUNT = 4;

// Precompute spoke geometry once so RAF never allocates
const SPOKES = NODES.map((n) => {
  const dist = Math.hypot(n.x, n.y);
  const ux = n.x / dist;
  const uy = n.y / dist;
  const nodeR = n.ring === 'inner' ? 31 : 26;
  const startX = ux * CORE_RADIUS;
  const startY = uy * CORE_RADIUS;
  const endX = n.x - ux * nodeR;
  const endY = n.y - uy * nodeR;
  const lineLen = Math.hypot(endX - startX, endY - startY);
  return { nodeR, startX, startY, endX, endY, lineLen };
});

// Deterministic ambient particles so SSR and client hydration always match
function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const AMBIENT_PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  baseX: +((seededUnit(i * 6 + 1) - 0.5) * 680).toFixed(2),
  baseY: +((seededUnit(i * 6 + 2) - 0.5) * 440).toFixed(2),
  radius: +(0.8 + seededUnit(i * 6 + 5) * 1.4).toFixed(3),
  opacity: +(0.18 + seededUnit(i * 6 + 3) * 0.24).toFixed(2),
}));

const MegicodeHeroAnimationAdvanced: React.FC = () => {
  const router = useRouter();
  const themeValue = useTheme()?.theme || 'light';
  const isDark = themeValue === 'dark';
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/:/g, '');

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Refs for zero-rerender 60fps imperative DOM updates
  const activeIdRef = useRef<string | null>(null);
  const mouseTargetRef = useRef({ x: 0, y: 0, active: false });
  const mouseCurrentRef = useRef({ x: 0, y: 0 });
  const isVisibleRef = useRef(true);

  const auroraParallaxRef = useRef<SVGGElement>(null);
  const gridParallaxRef = useRef<SVGGElement>(null);
  const particlesParallaxRef = useRef<SVGGElement>(null);
  const spokesParallaxRef = useRef<SVGGElement>(null);
  const nodesParallaxRef = useRef<SVGGElement>(null);
  const cursorLightRef = useRef<SVGCircleElement>(null);

  const cometRefs = useRef<(SVGCircleElement | null)[][]>(
    NODES.map(() => Array(COMET_TAIL_COUNT).fill(null))
  );
  const satRefs = useRef<(SVGCircleElement | null)[]>([null, null, null]);

  const activeId = hoveredId || focusedId;
  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  // Pause RAF when scrolled off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Single lightweight RAF loop mutating SVG attributes directly (0 React re-renders)
  useEffect(() => {
    if (prefersReducedMotion) return;
    let frameId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      frameId = requestAnimationFrame(tick);
      if (!isVisibleRef.current || document.hidden) return;

      const t = (now - start) / 1000;
      const curActive = activeIdRef.current;

      // 1. Smoothly lerp mouse parallax & cursor spotlight
      const mt = mouseTargetRef.current;
      const mc = mouseCurrentRef.current;
      mc.x += (mt.x - mc.x) * 0.12;
      mc.y += (mt.y - mc.y) * 0.12;

      if (auroraParallaxRef.current) {
        auroraParallaxRef.current.style.transform = `translate(${(mc.x * 3).toFixed(2)}px, ${(mc.y * 3).toFixed(2)}px)`;
      }
      if (gridParallaxRef.current) {
        gridParallaxRef.current.style.transform = `translate(${(mc.x * 4).toFixed(2)}px, ${(mc.y * 4).toFixed(2)}px)`;
      }
      if (particlesParallaxRef.current) {
        particlesParallaxRef.current.style.transform = `translate(${(mc.x * 5).toFixed(2)}px, ${(mc.y * 5).toFixed(2)}px)`;
      }
      if (spokesParallaxRef.current) {
        spokesParallaxRef.current.style.transform = `translate(${(mc.x * 7).toFixed(2)}px, ${(mc.y * 7).toFixed(2)}px)`;
      }
      if (nodesParallaxRef.current) {
        nodesParallaxRef.current.style.transform = `translate(${(mc.x * 9).toFixed(2)}px, ${(mc.y * 9).toFixed(2)}px)`;
      }
      if (cursorLightRef.current) {
        cursorLightRef.current.setAttribute('cx', (mc.x * 380).toFixed(2));
        cursorLightRef.current.setAttribute('cy', (mc.y * 255).toFixed(2));
        cursorLightRef.current.setAttribute('opacity', mt.active ? '1' : '0');
      }

      // 2. Comets along spokes (subtle, synchronized data flow)
      for (let i = 0; i < NODES.length; i++) {
        const spoke = SPOKES[i];
        const isNodeActive = curActive === NODES[i].id;
        const period = isNodeActive ? PACKET_PERIOD * 0.55 : PACKET_PERIOD;
        // Ease-in-out progress for organic packet travel
        const rawPhase = (t / period + PACKET_PHASES[i]) % 1;
        const row = cometRefs.current[i];

        for (let j = 0; j < COMET_TAIL_COUNT; j++) {
          const el = row?.[j];
          if (!el) continue;
          const p = rawPhase - j * 0.032;
          if (p <= 0 || p >= 1) {
            el.setAttribute('opacity', '0');
            continue;
          }
          const x = spoke.endX + (spoke.startX - spoke.endX) * p;
          const y = spoke.endY + (spoke.startY - spoke.endY) * p;
          const op = Math.sin(p * Math.PI) * (1 - j * 0.22) * (isNodeActive ? 0.95 : 0.72);
          el.setAttribute('cx', x.toFixed(2));
          el.setAttribute('cy', y.toFixed(2));
          el.setAttribute('opacity', Math.max(0, op).toFixed(3));
        }
      }

      // 3. 3 micro-satellites on depth-aware core orbit
      for (let i = 0; i < 3; i++) {
        const el = satRefs.current[i];
        if (!el) continue;
        const a = t * 0.55 + (i * Math.PI * 2) / 3;
        const sr = CORE_RADIUS + 14;
        const sx = Math.cos(a) * sr;
        const sy = Math.sin(a) * sr * 0.36;
        const z = Math.sin(a);
        el.setAttribute('cx', sx.toFixed(2));
        el.setAttribute('cy', sy.toFixed(2));
        el.setAttribute('r', (2.2 + z * 0.5).toFixed(2));
        el.setAttribute('opacity', (0.55 + z * 0.3).toFixed(2));
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [prefersReducedMotion]);

  // Aurora blobs — brand colors only
  const aurora = useMemo(
    () => [
      { x: -180, y: -90, r: 270, color: '#4573df' },
      { x: 170, y: 100, r: 240, color: '#2d4fa2' },
      { x: 220, y: -130, r: 190, color: '#4573df' },
    ],
    []
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (prefersReducedMotion) return;
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseTargetRef.current = {
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        active: true,
      };
    },
    [prefersReducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    mouseTargetRef.current = { x: 0, y: 0, active: false };
  }, []);

  const handleNodeActivate = useCallback(
    (href: string) => {
      router.push(href);
    },
    [router]
  );

  // Theme palette
  const palette = isDark
    ? {
        accent: '#6ea8ff',
        accentDeep: '#4573df',
        line: 'rgba(110,168,255,0.4)',
        gridDot: 'rgba(148,180,230,0.16)',
        coreInner: '#1e3a8a',
        coreOuter: '#0b1226',
        nodeHalo: 'rgba(110,168,255,0.5)',
        nodeStroke: 'rgba(110,168,255,0.38)',
        labelBg: 'rgba(14,20,36,0.9)',
        labelBorder: 'rgba(110,168,255,0.32)',
        labelText: '#dbeafe',
        tooltipBg: 'rgba(14,20,36,0.96)',
        tooltipText: '#eaf6ff',
        tooltipBorder: 'rgba(110,168,255,0.55)',
        packet: '#dbeafe',
        ringSweep: '#8dbcff',
      }
    : {
        accent: '#4573df',
        accentDeep: '#2d4fa2',
        line: 'rgba(45,79,162,0.35)',
        gridDot: 'rgba(45,79,162,0.16)',
        coreInner: '#2d4fa2',
        coreOuter: '#0f2052',
        nodeHalo: 'rgba(69,115,223,0.45)',
        nodeStroke: 'rgba(69,115,223,0.34)',
        labelBg: 'rgba(255,255,255,0.92)',
        labelBorder: 'rgba(69,115,223,0.26)',
        labelText: '#1e293b',
        tooltipBg: 'rgba(255,255,255,0.98)',
        tooltipText: '#0f2052',
        tooltipBorder: 'rgba(69,115,223,0.5)',
        packet: '#ffffff',
        ringSweep: '#4573df',
      };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 6, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <div
      ref={containerRef}
      className={styles.heroIllustration}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.svg
        ref={svgRef}
        viewBox="-380 -245 760 510"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block', overflow: 'visible' }}
        aria-label="Megicode technology ecosystem with interactive service nodes"
        role="img"
        variants={containerVariants}
        initial={prefersReducedMotion ? 'visible' : 'hidden'}
        animate="visible"
      >
        <defs>
          {aurora.map((b, i) => (
            <radialGradient key={`aur-${i}`} id={`aur-${uid}-${i}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={b.color} stopOpacity={isDark ? 0.3 : 0.16} />
              <stop offset="60%" stopColor={b.color} stopOpacity={isDark ? 0.07 : 0.04} />
              <stop offset="100%" stopColor={b.color} stopOpacity="0" />
            </radialGradient>
          ))}

          <radialGradient id={`coreDisc-${uid}`} cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor={palette.coreInner} stopOpacity="1" />
            <stop offset="100%" stopColor={palette.coreOuter} stopOpacity="1" />
          </radialGradient>

          <radialGradient id={`coreGlow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0.52" />
            <stop offset="55%" stopColor={palette.accentDeep} stopOpacity="0.16" />
            <stop offset="100%" stopColor={palette.accentDeep} stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`sweep-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.ringSweep} stopOpacity="0" />
            <stop offset="50%" stopColor={palette.ringSweep} stopOpacity="0.92" />
            <stop offset="100%" stopColor={palette.ringSweep} stopOpacity="0" />
          </linearGradient>

          <radialGradient id={`nodeHalo-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={palette.nodeHalo} stopOpacity="0.55" />
            <stop offset="100%" stopColor={palette.nodeHalo} stopOpacity="0" />
          </radialGradient>

          <radialGradient id={`cursorLight-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity={isDark ? 0.18 : 0.11} />
            <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
          </radialGradient>

          {/* Precision glass gradient for circular service nodes */}
          <radialGradient id={`nd-${uid}`} cx="32%" cy="24%" r="78%">
            <stop offset="0%" stopColor={isDark ? '#1c3d70' : '#ffffff'} stopOpacity="1" />
            <stop offset="100%" stopColor={isDark ? '#0c1828' : '#e8eeff'} stopOpacity="1" />
          </radialGradient>

          <pattern
            id={`gridDots-${uid}`}
            x="0"
            y="0"
            width="34"
            height="34"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="17" cy="17" r="1" fill={palette.gridDot} />
          </pattern>
        </defs>

        {/* Layer 1 — Aurora */}
        <motion.g variants={fadeUp} ref={auroraParallaxRef}>
          <g className={styles.auroraGroup}>
            {aurora.map((b, i) => (
              <circle
                key={`aurora-${i}`}
                cx={b.x}
                cy={b.y}
                r={b.r}
                fill={`url(#aur-${uid}-${i})`}
                opacity={0.85}
              />
            ))}
          </g>
        </motion.g>

        {/* Layer 2 — Dot grid */}
        <motion.g variants={fadeUp} ref={gridParallaxRef}>
          <rect
            x="-700"
            y="-500"
            width="1400"
            height="1000"
            fill={`url(#gridDots-${uid})`}
            opacity={0.55}
          />
        </motion.g>

        {/* Layer 3 — Cursor follow light (updated smoothly via ref) */}
        {!prefersReducedMotion && (
          <circle
            ref={cursorLightRef}
            cx={0}
            cy={0}
            r={165}
            fill={`url(#cursorLight-${uid})`}
            opacity={0}
            style={{ pointerEvents: 'none' }}
          />
        )}

        {/* Layer 4 — Subtle static ambient stars (no jittery 60fps loop) */}
        <motion.g variants={fadeUp} ref={particlesParallaxRef}>
          {AMBIENT_PARTICLES.map((p, i) => (
            <circle
              key={`p-${i}`}
              cx={p.baseX}
              cy={p.baseY}
              r={p.radius}
              fill={palette.accent}
              opacity={p.opacity}
            />
          ))}
        </motion.g>

        {/* Layer 5 — Core breathing rings (GPU-composited CSS animations) */}
        <motion.g variants={fadeUp}>
          {!prefersReducedMotion &&
            [0, 1, 2].map((i) => (
              <circle
                key={`pulse-${i}`}
                className={styles.breathRing}
                cx={0}
                cy={0}
                r={CORE_RADIUS + 125}
                fill="none"
                stroke={palette.accent}
                strokeWidth={1.1}
                style={{ animationDelay: `${-(i * 1.4)}s` }}
              />
            ))}
          <circle cx={0} cy={0} r={CORE_RADIUS * 2.5} fill={`url(#coreGlow-${uid})`} />
        </motion.g>

        {/* Layer 6 — Connections + synchronized comet packets */}
        <motion.g variants={fadeUp} ref={spokesParallaxRef}>
          {NODES.map((n, i) => {
            const spoke = SPOKES[i];
            const isActive = activeId === n.id;
            const drawDelay = 0.25 + i * 0.06;

            return (
              <g key={`conn-${n.id}`}>
                <motion.line
                  x1={spoke.startX}
                  y1={spoke.startY}
                  x2={spoke.endX}
                  y2={spoke.endY}
                  stroke={isActive ? palette.accent : palette.line}
                  strokeWidth={isActive ? 2.2 : 1.1}
                  opacity={isActive ? 0.95 : activeId ? 0.34 : 0.6}
                  strokeLinecap="round"
                  strokeDasharray={spoke.lineLen}
                  initial={
                    prefersReducedMotion
                      ? { strokeDashoffset: 0 }
                      : { strokeDashoffset: spoke.lineLen }
                  }
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.65, delay: drawDelay, ease: [0.16, 1, 0.3, 1] }}
                />
                {!prefersReducedMotion &&
                  Array.from({ length: COMET_TAIL_COUNT }, (_, j) => (
                    <circle
                      key={`comet-${i}-${j}`}
                      ref={(el) => {
                        if (cometRefs.current[i]) {
                          cometRefs.current[i][j] = el;
                        }
                      }}
                      cx={spoke.endX}
                      cy={spoke.endY}
                      r={Math.max(0.8, 2.5 - j * 0.45)}
                      fill={palette.packet}
                      opacity={0}
                      style={{ pointerEvents: 'none' }}
                    />
                  ))}
              </g>
            );
          })}
        </motion.g>

        {/* Layer 7 — Core: rotating sweep ring + glass disc + crisp vector Megicode logo + satellites */}
        <motion.g variants={fadeUp}>
          {!prefersReducedMotion && (
            <g className={styles.sweepRing}>
              <circle
                cx={0}
                cy={0}
                r={CORE_RADIUS + 14}
                fill="none"
                stroke={`url(#sweep-${uid})`}
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray={`${(CORE_RADIUS + 14) * 1.4} ${(CORE_RADIUS + 14) * 4.85}`}
                opacity={0.85}
              />
            </g>
          )}

          <circle
            cx={0}
            cy={0}
            r={CORE_RADIUS + 14}
            fill="none"
            stroke={palette.accent}
            strokeWidth={0.8}
            opacity={0.22}
          />

          <g className={styles.coreDiscGroup}>
            <circle
              cx={0}
              cy={0}
              r={CORE_RADIUS}
              fill={`url(#coreDisc-${uid})`}
              stroke={palette.accent}
              strokeWidth={1.5}
            />
            <image
              href="/logo-navbar-dark.png"
              x={-CORE_RADIUS * 0.9}
              y={-CORE_RADIUS * 0.5}
              width={CORE_RADIUS * 1.8}
              height={CORE_RADIUS}
              preserveAspectRatio="xMidYMid meet"
              style={{ pointerEvents: 'none' }}
            />
          </g>

          {/* 3 micro-satellites on a depth-aware orbit */}
          {!prefersReducedMotion &&
            [0, 1, 2].map((i) => (
              <circle
                key={`sat-${i}`}
                ref={(el) => {
                  satRefs.current[i] = el;
                }}
                cx={0}
                cy={0}
                r={2.2}
                fill={palette.accent}
                opacity={0.6}
                style={{ pointerEvents: 'none' }}
              />
            ))}
        </motion.g>

        {/* Layer 8 — Service nodes (precision circular glass nodes + always-scannable labels) */}
        <motion.g variants={fadeUp} ref={nodesParallaxRef}>
          {NODES.map((n, i) => {
            const isActive = activeId === n.id;
            const dimmed = !!activeId && !isActive;
            const nodeR = SPOKES[i].nodeR;
            const baseSize = n.ring === 'inner' ? 34 : 28;
            const iconSize = baseSize * n.iconScale;
            const iconSrc = isDark && n.darkSrc ? n.darkSrc : n.src;

            // Always-visible compact label pill width (generous padding to fit proportional text)
            const pillW = Math.max(66, n.shortLabel.length * 6.8 + 20);
            const labelY = nodeR + 14;

            return (
              <motion.g
                key={n.id}
                className={styles.nodeButton}
                variants={fadeUp}
                tabIndex={0}
                role="button"
                aria-label={`${n.label} — click to explore service`}
                onMouseEnter={() => setHoveredId(n.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setFocusedId(n.id)}
                onBlur={() => setFocusedId(null)}
                onClick={() => handleNodeActivate(n.href)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleNodeActivate(n.href);
                  }
                }}
                animate={{ opacity: dimmed ? 0.45 : 1 }}
                transition={{ duration: 0.2 }}
              >
                <g transform={`translate(${n.x},${n.y})`}>
                  <g
                    className={styles.nodeFloatGroup}
                    style={{ animationDelay: `${-(i * 0.65)}s` }}
                  >
                    {/* Generous >=44px equivalent touch hit area */}
                    <circle cx={0} cy={0} r={Math.max(nodeR + 12, 38)} fill="transparent" />

                    {/* Keyboard focus ring (WCAG 2.4.7) */}
                    <circle
                      className={styles.focusRing}
                      cx={0}
                      cy={0}
                      r={nodeR + 6}
                      fill="none"
                      stroke={palette.accent}
                      strokeWidth={2.5}
                    />

                    {/* Hover/focus radial halo (GPU-friendly gradient, no drop-shadow filter) */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.circle
                          cx={0}
                          cy={0}
                          r={nodeR + 22}
                          fill={`url(#nodeHalo-${uid})`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                          style={{ pointerEvents: 'none' }}
                        />
                      )}
                    </AnimatePresence>

                    {/* Precision circular glass node body */}
                    <motion.circle
                      cx={0}
                      cy={0}
                      r={nodeR}
                      fill={`url(#nd-${uid})`}
                      stroke={isActive ? palette.accent : palette.nodeStroke}
                      strokeWidth={isActive ? 2 : 1.2}
                      animate={{ scale: isActive ? 1.12 : 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      style={{ transformOrigin: '0px 0px' }}
                    />

                    {/* Subtle top-left glass specular highlight */}
                    <ellipse
                      cx={nodeR * -0.18}
                      cy={nodeR * -0.3}
                      rx={nodeR * 0.4}
                      ry={nodeR * 0.18}
                      fill={isDark ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.72)'}
                      style={{ pointerEvents: 'none' }}
                    />

                    {/* Service icon */}
                    <image
                      href={iconSrc}
                      x={-iconSize / 2}
                      y={-iconSize / 2}
                      width={iconSize}
                      height={iconSize}
                      style={{
                        pointerEvents: 'none',
                        filter: isDark && !n.darkSrc ? 'brightness(1.18)' : undefined,
                      }}
                      preserveAspectRatio="xMidYMid meet"
                    />

                    {/* Always-visible scannable pill label below node */}
                    <g style={{ pointerEvents: 'none' }}>
                      <rect
                        x={-pillW / 2}
                        y={labelY - 9}
                        width={pillW}
                        height={18}
                        rx={9}
                        fill={isActive ? palette.tooltipBg : palette.labelBg}
                        stroke={isActive ? palette.accent : palette.labelBorder}
                        strokeWidth={isActive ? 1.2 : 0.8}
                      />
                      <text
                        x={0}
                        y={labelY + 3.5}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight={isActive ? 700 : 600}
                        fill={isActive ? palette.tooltipText : palette.labelText}
                        style={{ userSelect: 'none', letterSpacing: 0.1 }}
                      >
                        {n.shortLabel}
                      </text>
                    </g>

                    {/* Active full-title + action tooltip above node */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.g
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          transition={{ duration: 0.16 }}
                          style={{ pointerEvents: 'none' }}
                        >
                          {(() => {
                            const tipText = `${n.label} →`;
                            const tipW = Math.max(120, tipText.length * 6.8 + 26);
                            return (
                              <>
                                <rect
                                  x={-tipW / 2}
                                  y={-nodeR - 36}
                                  width={tipW}
                                  height={24}
                                  rx={12}
                                  fill={palette.tooltipBg}
                                  stroke={palette.tooltipBorder}
                                  strokeWidth={1}
                                />
                                <text
                                  x={0}
                                  y={-nodeR - 20}
                                  textAnchor="middle"
                                  fontSize="11.5"
                                  fontWeight={600}
                                  fill={palette.tooltipText}
                                  style={{ userSelect: 'none', letterSpacing: 0.1 }}
                                >
                                  {tipText}
                                </text>
                              </>
                            );
                          })()}
                        </motion.g>
                      )}
                    </AnimatePresence>
                  </g>
                </g>
              </motion.g>
            );
          })}
        </motion.g>
      </motion.svg>
    </div>
  );
};

export default MegicodeHeroAnimationAdvanced;
