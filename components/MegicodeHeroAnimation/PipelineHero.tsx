'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

import Image from 'next/image';

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

import { useTheme } from '../../context/ThemeContext';
import styles from './PipelineHero.module.css';

const EASE = [0.22, 1, 0.36, 1] as const;
const BRIEF_TEXT = 'MVP · AI agents · fixes';
const CYCLE_MS = 5400;
const ENTRANCE_SETTLE_MS = 850;

type WirePaths = {
  width: number;
  height: number;
  inPath: string;
  mvpPath: string;
  autoPath: string;
  scalePath: string;
};

const DEFAULT_WIRES: WirePaths = {
  width: 660,
  height: 440,
  inPath: 'M 192 220 C 234 220, 256 220, 294 220',
  mvpPath: 'M 366 196 C 404 148, 430 92, 464 82',
  autoPath: 'M 366 220 C 406 220, 430 220, 464 220',
  scalePath: 'M 366 244 C 404 292, 430 348, 464 358',
};

type RectBox = {
  left: number;
  right: number;
  top: number;
  bottom: number;
  cx: number;
  cy: number;
  w: number;
  h: number;
};

function getBoxInContainer(el: HTMLElement, container: HTMLElement): RectBox {
  const er = el.getBoundingClientRect();
  const cr = container.getBoundingClientRect();
  const left = er.left - cr.left;
  const top = er.top - cr.top;
  const w = er.width;
  const h = er.height;
  return {
    left,
    right: left + w,
    top,
    bottom: top + h,
    cx: left + w / 2,
    cy: top + h / 2,
    w,
    h,
  };
}

function cubicH(x1: number, y1: number, x2: number, y2: number, pull = 0.52): string {
  const dx = Math.max(24, (x2 - x1) * pull);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

function cubicV(x1: number, y1: number, x2: number, y2: number, pull = 0.54): string {
  const dy = Math.max(18, (y2 - y1) * pull);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${(y1 + dy).toFixed(1)}, ${x2.toFixed(1)} ${(y2 - dy).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

function easeOutCubic(x: number): number {
  const t = Math.min(1, Math.max(0, x));
  return 1 - Math.pow(1 - t, 3);
}

function windowProgress(phase: number, start: number, end: number): number {
  if (phase <= start) return 0;
  if (phase >= end) return 1;
  return (phase - start) / (end - start);
}

function pulseOpacity(phase: number, start: number, end: number): number {
  if (phase < start || phase > end) return 0;
  const fade = Math.min(0.05, (end - start) * 0.16);
  if (phase < start + fade) return (phase - start) / fade;
  if (phase > end - fade) return (end - phase) / fade;
  return 1;
}

type FloatCardProps = {
  delay: number;
  floatDuration: number;
  slotRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
  children: React.ReactNode;
};

/** Stationary slot wrapper (for exact wire measurements) + inner floating card. */
function FloatCard({ delay, floatDuration, slotRef, className, children }: FloatCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div ref={slotRef} className={`${styles.cardSlot} ${className || ''}`}>
      <motion.div
        className={styles.card}
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay, ease: EASE }}
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: floatDuration, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.5 }
          }
          className={styles.cardInner}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

const CheckIcon = () => (
  <svg
    width="9"
    height="9"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/**
 * Hero diagram — "from idea to scale": a client brief flows into the
 * Megicode core and fans out into a launched SaaS MVP, an automated workflow,
 * and measurable growth.
 *
 * Key engineering invariants:
 * 1. SVG wires are computed from the live slot rects via ResizeObserver so
 *    wires attach cleanly to card/core edges across desktop, tablet, and mobile.
 * 2. One unified requestAnimationFrame clock updates SVG pulse positions,
 *    typed brief characters, core surge, chip highlights, and card arrival
 *    feedback in lockstep with zero React re-renders and zero cross-engine drift.
 */
export default function PipelineHero() {
  const reduceMotion = useReducedMotion();
  const { theme } = useTheme();
  const logoSrc = theme === 'dark' ? '/logo-navbar-dark.png' : '/logo-navbar-light.png';
  const barHeights = [14, 22, 18, 28, 38];

  const [wires, setWires] = useState<WirePaths>(DEFAULT_WIRES);

  // Stationary layout & slot refs (unaffected by framer transforms)
  const canvasRef = useRef<HTMLDivElement>(null);
  const ideaSlotRef = useRef<HTMLDivElement>(null);
  const coreWrapRef = useRef<HTMLDivElement>(null);
  const coreBoxSlotRef = useRef<HTMLDivElement>(null);
  const mvpSlotRef = useRef<HTMLDivElement>(null);
  const autoSlotRef = useRef<HTMLDivElement>(null);
  const scaleSlotRef = useRef<HTMLDivElement>(null);

  // Animated DOM refs driven by the single master RAF clock
  const pathInRef = useRef<SVGPathElement>(null);
  const pathMvpRef = useRef<SVGPathElement>(null);
  const pathAutoRef = useRef<SVGPathElement>(null);
  const pathScaleRef = useRef<SVGPathElement>(null);

  const pulseInDotRef = useRef<SVGCircleElement>(null);
  const pulseInHaloRef = useRef<SVGCircleElement>(null);
  const pulseMvpDotRef = useRef<SVGCircleElement>(null);
  const pulseMvpHaloRef = useRef<SVGCircleElement>(null);
  const pulseAutoDotRef = useRef<SVGCircleElement>(null);
  const pulseAutoHaloRef = useRef<SVGCircleElement>(null);
  const pulseScaleDotRef = useRef<SVGCircleElement>(null);
  const pulseScaleHaloRef = useRef<SVGCircleElement>(null);

  const typedTextRef = useRef<HTMLSpanElement>(null);
  const coreGlowRef = useRef<HTMLSpanElement>(null);
  const coreBoxRef = useRef<HTMLSpanElement>(null);
  const chipDesignRef = useRef<HTMLSpanElement>(null);
  const chipBuildRef = useRef<HTMLSpanElement>(null);
  const chipAutomateRef = useRef<HTMLSpanElement>(null);
  const checkMvpRef = useRef<HTMLSpanElement>(null);
  const checkAutoRef = useRef<HTMLSpanElement>(null);
  const barHotInnerRef = useRef<HTMLSpanElement>(null);

  // Subtle unified parallax on the whole diagram (never detaches wires from cards)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 22 });
  const sy = useSpring(my, { stiffness: 55, damping: 22 });
  const diagramX = useTransform(sx, (v) => v * 7);
  const diagramY = useTransform(sy, (v) => v * 5);

  useEffect(() => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduceMotion, mx, my]);

  const measureWires = useCallback(() => {
    const canvas = canvasRef.current;
    const ideaEl = ideaSlotRef.current;
    const coreWrapEl = coreWrapRef.current;
    const coreEl = coreBoxSlotRef.current;
    const mvpEl = mvpSlotRef.current;
    const autoEl = autoSlotRef.current;
    const scaleEl = scaleSlotRef.current;
    if (!canvas || !ideaEl || !coreWrapEl || !coreEl || !mvpEl || !autoEl || !scaleEl) return;

    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    if (cw < 40 || ch < 40) return;

    const idea = getBoxInContainer(ideaEl, canvas);
    const coreWrap = getBoxInContainer(coreWrapEl, canvas);
    const core = getBoxInContainer(coreEl, canvas);
    const mvp = getBoxInContainer(mvpEl, canvas);
    const auto = getBoxInContainer(autoEl, canvas);
    const scale = getBoxInContainer(scaleEl, canvas);

    const isVertical = core.cy > idea.bottom + 4;

    if (isVertical) {
      // Mobile vertical pipeline: top brief -> center core (bottom wires exit below chips) -> 2+1 grid
      const outY = coreWrap.bottom + 2;
      const inPath = cubicV(idea.cx, idea.bottom, core.cx, core.top, 0.5);
      const mvpPath = cubicV(coreWrap.left + coreWrap.w * 0.25, outY, mvp.cx, mvp.top, 0.52);
      const autoPath = cubicV(coreWrap.left + coreWrap.w * 0.75, outY, auto.cx, auto.top, 0.52);
      const scalePath = cubicV(coreWrap.cx, outY, scale.cx, scale.top, 0.45);
      setWires({ width: cw, height: ch, inPath, mvpPath, autoPath, scalePath });
    } else {
      // Desktop / tablet 3-column horizontal pipeline
      const inPath = cubicH(idea.right, idea.cy, core.left, core.cy, 0.5);
      const mvpPath = cubicH(core.right, core.top + core.h * 0.28, mvp.left, mvp.cy, 0.52);
      const autoPath = cubicH(core.right, core.cy, auto.left, auto.cy, 0.5);
      const scalePath = cubicH(core.right, core.top + core.h * 0.72, scale.left, scale.cy, 0.52);
      setWires({ width: cw, height: ch, inPath, mvpPath, autoPath, scalePath });
    }
  }, []);

  useLayoutEffect(() => {
    measureWires();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => measureWires());
    ro.observe(canvas);
    window.addEventListener('resize', measureWires);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measureWires);
    };
  }, [measureWires]);

  // Unified master animation loop (zero React re-renders, paused offscreen or on reduced motion)
  useEffect(() => {
    if (reduceMotion) {
      if (typedTextRef.current) {
        typedTextRef.current.textContent = BRIEF_TEXT;
      }
      return;
    }

    let rafId = 0;
    let isVisible = true;
    const mountTime = performance.now();
    let lastChars = -1;

    const movePulse = (
      pathEl: SVGPathElement | null,
      dotEl: SVGCircleElement | null,
      haloEl: SVGCircleElement | null,
      phase: number,
      start: number,
      end: number
    ) => {
      if (!pathEl || !dotEl || !haloEl) return;
      const op = pulseOpacity(phase, start, end);
      if (op <= 0.005) {
        dotEl.setAttribute('opacity', '0');
        haloEl.setAttribute('opacity', '0');
        return;
      }
      const len = pathEl.getTotalLength();
      if (len <= 0) return;
      const t = easeOutCubic(windowProgress(phase, start, end));
      const pt = pathEl.getPointAtLength(t * len);
      const cx = pt.x.toFixed(1);
      const cy = pt.y.toFixed(1);
      dotEl.setAttribute('cx', cx);
      dotEl.setAttribute('cy', cy);
      dotEl.setAttribute('opacity', op.toFixed(2));
      haloEl.setAttribute('cx', cx);
      haloEl.setAttribute('cy', cy);
      haloEl.setAttribute('opacity', (op * 0.34).toFixed(2));
    };

    const toggleActiveAttr = (el: HTMLElement | null, active: boolean) => {
      if (!el) return;
      if (active) {
        el.setAttribute('data-active', 'true');
      } else {
        el.removeAttribute('data-active');
      }
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const elapsed = now - mountTime - ENTRANCE_SETTLE_MS;
      if (elapsed < 0) {
        if (lastChars !== 0 && typedTextRef.current) {
          typedTextRef.current.textContent = '';
          lastChars = 0;
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      const phase = (elapsed % CYCLE_MS) / CYCLE_MS;

      // 1. Brief typing: 0.00 -> 0.30, holds 0.30 -> 0.90, clears 0.90 -> 0.96
      let targetChars = BRIEF_TEXT.length;
      if (phase < 0.3) {
        targetChars = Math.round((phase / 0.3) * BRIEF_TEXT.length);
      } else if (phase > 0.92) {
        targetChars = Math.max(0, Math.round(((0.98 - phase) / 0.06) * BRIEF_TEXT.length));
      }
      if (targetChars !== lastChars && typedTextRef.current) {
        typedTextRef.current.textContent = BRIEF_TEXT.slice(0, targetChars);
        lastChars = targetChars;
      }

      // 2. Input wire pulse: 0.10 -> 0.48
      movePulse(pathInRef.current, pulseInDotRef.current, pulseInHaloRef.current, phase, 0.1, 0.48);

      // 3. Core energy surge when brief docks: 0.45 -> 0.65
      const coreArrival = pulseOpacity(phase, 0.44, 0.66);
      if (coreGlowRef.current) {
        const gScale = 0.92 + coreArrival * 0.22;
        const gOpacity = 0.42 + coreArrival * 0.58;
        coreGlowRef.current.style.opacity = gOpacity.toFixed(2);
        coreGlowRef.current.style.transform = `translateX(-50%) scale(${gScale.toFixed(3)})`;
      }
      if (coreBoxRef.current) {
        const bScale = 1 + coreArrival * 0.04;
        coreBoxRef.current.style.transform = `scale(${bScale.toFixed(3)})`;
        toggleActiveAttr(coreBoxRef.current, coreArrival > 0.35);
      }

      // 4. Sequential chip work: design -> build -> automate
      toggleActiveAttr(chipDesignRef.current, phase >= 0.46 && phase <= 0.56);
      toggleActiveAttr(chipBuildRef.current, phase >= 0.52 && phase <= 0.62);
      toggleActiveAttr(chipAutomateRef.current, phase >= 0.58 && phase <= 0.68);

      // 5. Three output wire pulses fanning out in lockstep (subtle organic stagger)
      movePulse(
        pathMvpRef.current,
        pulseMvpDotRef.current,
        pulseMvpHaloRef.current,
        phase,
        0.58,
        0.9
      );
      movePulse(
        pathAutoRef.current,
        pulseAutoDotRef.current,
        pulseAutoHaloRef.current,
        phase,
        0.6,
        0.92
      );
      movePulse(
        pathScaleRef.current,
        pulseScaleDotRef.current,
        pulseScaleHaloRef.current,
        phase,
        0.62,
        0.94
      );

      // 6. Destination card dock payoff
      toggleActiveAttr(checkMvpRef.current, phase >= 0.87 && phase <= 0.97);
      toggleActiveAttr(checkAutoRef.current, phase >= 0.89 && phase <= 0.99);

      if (barHotInnerRef.current) {
        const barPulse = pulseOpacity(phase, 0.9, 0.99);
        const sy = 1 + barPulse * 0.14;
        barHotInnerRef.current.style.transform = `scaleY(${sy.toFixed(3)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
      },
      { threshold: 0.05 }
    );
    if (canvasRef.current) io.observe(canvasRef.current);

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduceMotion]);

  const wireList = [
    { key: 'in', d: wires.inPath, ref: pathInRef, delay: 0.55 },
    { key: 'mvp', d: wires.mvpPath, ref: pathMvpRef, delay: 0.67 },
    { key: 'auto', d: wires.autoPath, ref: pathAutoRef, delay: 0.77 },
    { key: 'scale', d: wires.scalePath, ref: pathScaleRef, delay: 0.87 },
  ];

  return (
    <div className={styles.canvasWrap} aria-hidden="true">
      <motion.div className={styles.parallaxLayer} style={{ x: diagramX, y: diagramY }}>
        <div ref={canvasRef} className={styles.canvas}>
          {/* Precision SVG wire & pulse layer */}
          <svg
            className={styles.wires}
            viewBox={`0 0 ${wires.width} ${wires.height}`}
            preserveAspectRatio="none"
          >
            {wireList.map(({ key, d, ref, delay }) => (
              <motion.path
                key={key}
                ref={ref}
                className={styles.wirePath}
                d={d}
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay, ease: EASE }}
              />
            ))}

            {!reduceMotion && (
              <>
                <circle ref={pulseInHaloRef} className={styles.pulseHalo} r={9.5} opacity="0" />
                <circle ref={pulseInDotRef} className={styles.pulseDot} r={4} opacity="0" />

                <circle ref={pulseMvpHaloRef} className={styles.pulseHalo} r={8.5} opacity="0" />
                <circle ref={pulseMvpDotRef} className={styles.pulseDot} r={3.5} opacity="0" />

                <circle ref={pulseAutoHaloRef} className={styles.pulseHalo} r={8.5} opacity="0" />
                <circle ref={pulseAutoDotRef} className={styles.pulseDot} r={3.5} opacity="0" />

                <circle ref={pulseScaleHaloRef} className={styles.pulseHalo} r={8.5} opacity="0" />
                <circle ref={pulseScaleDotRef} className={styles.pulseDot} r={3.5} opacity="0" />
              </>
            )}
          </svg>

          {/* Column 1 / Row 1: Client Idea Brief */}
          <div className={styles.colIdea}>
            <FloatCard
              delay={0.35}
              floatDuration={6.5}
              className={styles.cardIdea}
              slotRef={ideaSlotRef}
            >
              <div className={styles.cardHeader}>
                <span className={styles.dotLive} />
                <span className={styles.cardTitle}>Your backlog</span>
                <span className={styles.cardMeta}>scope</span>
              </div>
              <div className={styles.cardBody}>
                <span className={styles.typedWrap}>
                  <span ref={typedTextRef} className={styles.typedText}>
                    {reduceMotion ? BRIEF_TEXT : ''}
                  </span>
                  {!reduceMotion && <span className={styles.typedCaret} />}
                </span>
              </div>
            </FloatCard>
          </div>

          {/* Column 2 / Row 2: Megicode Core */}
          <div className={styles.colCore}>
            <div ref={coreWrapRef} className={styles.coreWrap}>
              <motion.div
                className={styles.coreInner}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45, ease: EASE }}
              >
                <span ref={coreGlowRef} className={styles.coreGlow} />
                <div ref={coreBoxSlotRef} className={styles.coreBoxSlot}>
                  <span className={styles.coreOrbit} />
                  <span ref={coreBoxRef} className={styles.coreBox}>
                    <Image
                      src={logoSrc}
                      alt=""
                      width={42}
                      height={42}
                      className={styles.coreLogo}
                      priority
                    />
                  </span>
                </div>
                <span className={styles.agentLabel}>Megicode</span>
                <span className={styles.agentChips}>
                  <span ref={chipDesignRef} className={styles.agentChip}>
                    build
                  </span>
                  <span ref={chipBuildRef} className={styles.agentChip}>
                    automate
                  </span>
                  <span ref={chipAutomateRef} className={styles.agentChip}>
                    fix
                  </span>
                </span>
              </motion.div>
            </div>
          </div>

          {/* Column 3 / Row 3: Delivered Outcomes */}
          <div className={styles.colOutcomes}>
            <FloatCard
              delay={0.7}
              floatDuration={7.4}
              className={styles.cardMvp}
              slotRef={mvpSlotRef}
            >
              <div className={styles.cardHeader}>
                <span ref={checkMvpRef} className={styles.checkDot}>
                  <CheckIcon />
                </span>
                <span className={styles.cardTitle}>Product built</span>
              </div>
              <div className={styles.monoLine}>auth · billing · client Git repo</div>
            </FloatCard>

            <FloatCard
              delay={0.8}
              floatDuration={7.9}
              className={styles.cardAutomation}
              slotRef={autoSlotRef}
            >
              <div className={styles.cardHeader}>
                <span ref={checkAutoRef} className={styles.checkDot}>
                  <CheckIcon />
                </span>
                <span className={styles.cardTitle}>Ops automated</span>
              </div>
              <div className={styles.monoLine}>AI agents · WhatsApp · CRM sync</div>
            </FloatCard>

            <FloatCard
              delay={0.9}
              floatDuration={8.4}
              className={styles.cardScale}
              slotRef={scaleSlotRef}
            >
              <div className={styles.cardHeader}>
                <span className={styles.cardTitle}>Backlog cleared</span>
                <span className={styles.cardMeta}>live</span>
              </div>
              <div className={styles.chart}>
                {barHeights.map((h, i) => {
                  const isHot = i === barHeights.length - 1;
                  return (
                    <motion.span
                      key={i}
                      className={styles.barSlot}
                      style={{ height: h }}
                      initial={reduceMotion ? false : { scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.48, delay: 1.0 + i * 0.07, ease: EASE }}
                    >
                      <span
                        ref={isHot ? barHotInnerRef : undefined}
                        className={`${styles.barFill} ${isHot ? styles.barHot : ''}`}
                      />
                    </motion.span>
                  );
                })}
              </div>
              <span className={styles.chartCaption}>Weekly ships · CI green</span>
            </FloatCard>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
