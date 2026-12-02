'use client';

import React, { useRef, useState } from 'react';

import Image from 'next/image';

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

import styles from './magicShowcase.module.css';
import edStyles from './serviceEditorial.module.css';

interface SafariMockupProps {
  url: string;
  imageSrc?: string;
  imageAlt?: string;
  caption?: string;
  badge?: string;
  children?: React.ReactNode;
}

export function SafariMockup({
  url,
  imageSrc,
  imageAlt = 'Application screenshot',
  caption,
  badge,
  children,
}: SafariMockupProps) {
  return (
    <div className={styles.safariFrame}>
      <div className={styles.safariToolbar}>
        <div className={styles.safariDots} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className={styles.safariAddress}>{url}</div>
        {badge ? (
          <span
            style={{
              fontSize: '0.68rem',
              fontWeight: 700,
              color: 'var(--ed-accent)',
              whiteSpace: 'nowrap',
            }}
          >
            {badge}
          </span>
        ) : null}
      </div>

      <div className={styles.safariViewport}>
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={1100}
            height={680}
            unoptimized
            className={styles.safariImage}
          />
        ) : (
          children
        )}
      </div>

      {caption ? (
        <div className={styles.safariCaption}>
          <span>{caption}</span>
        </div>
      ) : null}
    </div>
  );
}

interface MacBookMockupProps {
  imageSrc: string;
  imageAlt: string;
  caption?: string;
}

export function MacBookMockup({ imageSrc, imageAlt, caption }: MacBookMockupProps) {
  return (
    <div className={styles.macbookOuter}>
      <div className={styles.macbookWrap}>
        <div className={styles.macbookScreen}>
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={1100}
            height={700}
            unoptimized
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/services/devices/macbook-pro-space-black.svg"
          alt=""
          aria-hidden="true"
          className={styles.macbookFrame}
        />
      </div>
      {caption ? <div className={styles.macbookCaption}>{caption}</div> : null}
    </div>
  );
}

interface IPhoneMockupProps {
  children?: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  finish?: 'natural' | 'black';
}

export function IPhoneMockup({
  children,
  imageSrc,
  imageAlt = 'Mobile application screen',
  ariaLabel = 'iPhone 15 Pro mobile application frame',
  finish = 'natural',
}: IPhoneMockupProps) {
  if (imageSrc) {
    const frameSrc =
      finish === 'black'
        ? '/images/services/devices/iphone-15-pro-black.svg'
        : '/images/services/devices/iphone-15-pro-natural.svg';
    return (
      <div className={styles.iphoneHardwareWrap} aria-label={ariaLabel}>
        <div className={styles.iphoneHardwareScreen}>
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={390}
            height={844}
            unoptimized
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={frameSrc} alt="" aria-hidden="true" className={styles.iphoneHardwareFrame} />
      </div>
    );
  }

  return (
    <div className={styles.iphoneOuter} aria-label={ariaLabel}>
      <div className={styles.iphoneScreen}>
        <div className={styles.iphoneIsland} aria-hidden="true" />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>{children}</div>
      </div>
    </div>
  );
}

export interface BeamNodeItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  brandColor?: string;
}

export interface BeamTrace {
  event: string;
  agentAction: string;
  outputIds: string[];
  result: string;
}

interface AnimatedBeamWorkflowProps {
  headerLabel: string;
  statusText: string;
  inputs: BeamNodeItem[];
  hubTitle: string;
  hubSubtitle: string;
  hubIcon?: React.ReactNode;
  outputs: BeamNodeItem[];
  traces?: Record<string, BeamTrace>;
}

export function AnimatedBeamWorkflow({
  headerLabel,
  statusText,
  inputs,
  hubTitle,
  hubSubtitle,
  hubIcon,
  outputs,
  traces,
}: AnimatedBeamWorkflowProps) {
  const [selectedId, setSelectedId] = useState<string>(inputs[0]?.id ?? '');
  const activeIdx = Math.max(
    0,
    inputs.findIndex((item) => item.id === selectedId)
  );
  const activeTrace = traces?.[selectedId];
  const activeOutputIds = activeTrace?.outputIds ?? [];

  const inputPaths = ['M0 24 C24 24, 24 70, 48 70', 'M0 70 L48 70', 'M0 116 C24 116, 24 70, 48 70'];
  const outputPaths = [
    'M0 70 C24 70, 24 24, 48 24',
    'M0 70 L48 70',
    'M0 70 C24 70, 24 116, 48 116',
  ];

  return (
    <div className={styles.beamStage} aria-label={headerLabel}>
      {(headerLabel || statusText) && (
        <div className={styles.beamHeader}>
          {headerLabel && <span className={styles.beamTitle}>{headerLabel}</span>}
          {statusText && (
            <span className={styles.beamStatusPill}>
              <span className={styles.beamStatusDot} aria-hidden="true" />
              {statusText}
            </span>
          )}
        </div>
      )}

      <div className={styles.beamGrid}>
        <div className={styles.beamCol}>
          {inputs.map((item) => {
            const isActive = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isActive}
                className={`${styles.beamNode} ${isActive ? styles.beamNodeActive : ''}`}
                style={{ cursor: 'pointer', textAlign: 'left', width: '100%' }}
              >
                <span
                  className={styles.beamIconWrap}
                  aria-hidden="true"
                  style={
                    item.brandColor
                      ? {
                          color: item.brandColor,
                          borderColor: `${item.brandColor}40`,
                          background: `${item.brandColor}14`,
                        }
                      : undefined
                  }
                >
                  {item.icon}
                </span>
                <span className={styles.beamNodeLabel}>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.beamConnector} aria-hidden="true">
          <svg className={styles.beamSvg} viewBox="0 0 48 140" fill="none">
            {inputPaths.map((d) => (
              <path key={d} d={d} stroke="var(--ed-border-strong)" strokeWidth="1.5" />
            ))}
            {inputPaths[activeIdx] ? (
              <path
                d={inputPaths[activeIdx]}
                stroke={inputs[activeIdx]?.brandColor || 'var(--ed-primary)'}
                strokeWidth="2.2"
                className={styles.beamPulsePath}
              />
            ) : null}
          </svg>
        </div>

        <div className={styles.beamHub}>
          {hubIcon ? (
            <div className={styles.beamHubIcon} aria-hidden="true">
              {hubIcon}
            </div>
          ) : null}
          <strong className={styles.beamHubTitle}>{hubTitle}</strong>
          <span className={styles.beamHubSub}>{hubSubtitle}</span>
        </div>

        <div className={styles.beamConnector} aria-hidden="true">
          <svg className={styles.beamSvg} viewBox="0 0 48 140" fill="none">
            {outputPaths.map((d) => (
              <path key={d} d={d} stroke="var(--ed-border-strong)" strokeWidth="1.5" />
            ))}
            {outputs.map((out, idx) => {
              const isOutActive =
                activeOutputIds.length === 0 ? idx !== 1 : activeOutputIds.includes(out.id);
              if (!isOutActive || !outputPaths[idx]) return null;
              return (
                <path
                  key={out.id}
                  d={outputPaths[idx]}
                  stroke={out.brandColor || 'var(--ed-accent)'}
                  strokeWidth="2.2"
                  className={styles.beamPulsePath}
                />
              );
            })}
          </svg>
        </div>

        <div className={styles.beamCol}>
          {outputs.map((item) => {
            const isOutActive = activeOutputIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`${styles.beamNode} ${isOutActive ? styles.beamNodeOutputActive : ''}`}
              >
                <span
                  className={styles.beamIconWrap}
                  aria-hidden="true"
                  style={
                    item.brandColor
                      ? {
                          color: item.brandColor,
                          borderColor: `${item.brandColor}40`,
                          background: `${item.brandColor}14`,
                        }
                      : undefined
                  }
                >
                  {item.icon}
                </span>
                <span className={styles.beamNodeLabel}>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {activeTrace ? (
        <div className={styles.beamTraceBar} aria-live="polite">
          <div className={styles.beamTraceRow}>
            <span className={styles.beamTraceTag}>EVENT</span>
            <span className={styles.beamTraceText}>{activeTrace.event}</span>
          </div>
          <div className={styles.beamTraceRow}>
            <span className={styles.beamTraceTag}>ACTION</span>
            <span className={styles.beamTraceText}>
              {activeTrace.agentAction} → <strong>{activeTrace.result}</strong>
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

interface CompareSliderProps {
  title: string;
  beforeContent: React.ReactNode;
  afterContent: React.ReactNode;
  fullBleed?: boolean;
}

export function CompareSlider({
  title,
  beforeContent,
  afterContent,
  fullBleed = false,
}: CompareSliderProps) {
  const [percent, setPercent] = useState(56);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
    setPercent(Math.round(next));
  };

  return (
    <div className={styles.compareWrap} aria-label={title}>
      <div className={styles.compareTopBar}>
        <span>{title}</span>
        <span>Drag or use arrow keys ({percent}%)</span>
      </div>

      <div
        ref={containerRef}
        className={styles.compareCanvas}
        onPointerMove={(e) => {
          if (e.buttons === 1) updateFromClientX(e.clientX);
        }}
        onPointerDown={(e) => updateFromClientX(e.clientX)}
      >
        {/* Base Layer: After (Clean Redesigned UI) */}
        <div
          className={`${styles.compareLayer} ${styles.compareAfterLayer}`}
          style={fullBleed ? { padding: 0 } : undefined}
        >
          {afterContent}
        </div>

        {/* Clipped Layer: Before (Legacy / Friction UI) */}
        <div
          className={`${styles.compareLayer} ${styles.compareBeforeLayer}`}
          style={{
            clipPath: `inset(0 ${100 - percent}% 0 0)`,
            ...(fullBleed ? { padding: 0 } : {}),
          }}
        >
          {beforeContent}
        </div>

        <div className={styles.compareDivider} style={{ left: `${percent}%` }} />
        <button
          type="button"
          role="slider"
          aria-label="Compare before and after design"
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={percent}
          className={styles.compareHandle}
          style={{ left: `${percent}%` }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setPercent((p) => Math.max(8, p - 6));
            if (e.key === 'ArrowRight') setPercent((p) => Math.min(92, p + 6));
          }}
        >
          ↔
        </button>
      </div>
    </div>
  );
}

interface CodeComparisonProps {
  beforeLabel: string;
  afterLabel: string;
  beforeCode: string;
  afterCode: string;
}

export function CodeComparison({
  beforeLabel,
  afterLabel,
  beforeCode,
  afterCode,
}: CodeComparisonProps) {
  return (
    <div className={styles.codeCompareGrid}>
      <div className={styles.codePane}>
        <div className={styles.codePaneHeader}>
          <span style={{ color: '#f87171' }}>{beforeLabel}</span>
          <span>Issue</span>
        </div>
        <pre className={styles.codePre}>
          <code>{beforeCode}</code>
        </pre>
      </div>

      <div className={styles.codePane}>
        <div className={styles.codePaneHeader}>
          <span style={{ color: '#34d399' }}>{afterLabel}</span>
          <span>Recommended</span>
        </div>
        <pre className={styles.codePre}>
          <code>{afterCode}</code>
        </pre>
      </div>
    </div>
  );
}

export interface TimelineStepItem {
  num: string;
  title: string;
  desc: string;
}

interface ScrollStepTimelineProps {
  steps: TimelineStepItem[];
  labelPrefix?: string;
}

export function ScrollStepTimeline({ steps, labelPrefix = 'STEP' }: ScrollStepTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className={edStyles.zigZagTimeline} style={{ marginBottom: 56 }}>
      <div className={edStyles.zigZagProgress} aria-hidden="true">
        <motion.div
          className={edStyles.zigZagProgressBar}
          style={{ scaleY: prefersReducedMotion ? 1 : smoothProgress }}
        />
      </div>

      {steps.map((step, idx) => {
        const card = (
          <div className={edStyles.zigZagCard}>
            <span className={edStyles.processNum}>
              {labelPrefix} {step.num}
            </span>
            <h3 className={edStyles.processTitle}>{step.title}</h3>
            <p className={edStyles.processDesc}>{step.desc}</p>
          </div>
        );
        const empty = <div className={edStyles.zigZagEmpty} aria-hidden="true" />;
        return (
          <div key={step.num} className={edStyles.zigZagRow}>
            {idx % 2 === 0 ? card : empty}
            <div className={edStyles.zigZagNode} aria-hidden="true">
              {step.num}
            </div>
            {idx % 2 === 0 ? empty : card}
          </div>
        );
      })}
    </div>
  );
}
