'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import Link from 'next/link';

import { useTheme } from '../context/ThemeContext';

interface CalendlyModalProps {
  url?: string;
  isOpen: boolean;
  onClose: () => void;
}

const DEFAULT_URL = 'https://calendly.com/megicode';

export const CalendlyModal: React.FC<CalendlyModalProps> = ({
  url = DEFAULT_URL,
  isOpen,
  onClose,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const handleClose = useCallback(() => {
    setLoadedSrc(null);
    onClose();
  }, [onClose]);

  // Close on Escape key & lock body + html scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', handleKey);
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isOpen, handleClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const separator = url.includes('?') ? '&' : '?';
  const host = typeof window !== 'undefined' ? window.location.hostname : '';
  const iframeSrc =
    `${url}${separator}embed_domain=${encodeURIComponent(host)}` +
    '&embed_type=Inline&hide_gdpr_banner=1&primary_color=4573df';
  const iframeLoaded = loadedSrc === iframeSrc;

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a Free Consultation"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100dvh',
        background: 'rgba(15, 23, 42, 0.76)',
        zIndex: 2147483000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
        boxSizing: 'border-box',
        overscrollBehavior: 'contain',
      }}
      onClick={handleClose}
    >
      <div
        style={{
          background: isDark ? '#0f172a' : '#ffffff',
          color: isDark ? '#f8fafc' : '#0f172a',
          border: isDark ? '1px solid rgba(148, 163, 184, 0.2)' : '1px solid #e2e8f0',
          borderRadius: 16,
          width: 'min(960px, calc(100vw - 24px))',
          height: 'min(720px, calc(100dvh - 24px))',
          boxShadow: '0 24px 64px rgba(2, 6, 23, 0.45)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Branded header with quick alternatives & close button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            padding: '12px 16px',
            flexShrink: 0,
            background: isDark ? '#0f172a' : '#ffffff',
            borderBottom: isDark ? '1px solid rgba(148, 163, 184, 0.16)' : '1px solid #e2e8f0',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
            <span
              style={{
                fontFamily: 'var(--font-display), sans-serif',
                fontSize: '0.95rem',
                fontWeight: 700,
                lineHeight: 1.25,
              }}
            >
              Book a Free Consultation
            </span>
            <span
              style={{
                fontSize: '0.78rem',
                color: isDark ? '#94a3b8' : '#64748b',
                lineHeight: 1.25,
              }}
            >
              Pick a slot below — or open in a new tab if it loads slowly.
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                color: isDark ? '#93c5fd' : '#2d4fa2',
                background: isDark ? 'rgba(69, 115, 223, 0.16)' : '#eff6ff',
                border: isDark ? '1px solid rgba(147, 197, 253, 0.25)' : '1px solid #bfdbfe',
                borderRadius: 8,
                padding: '6px 10px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Open in new tab ↗
            </a>
            <Link
              href="/contact"
              onClick={handleClose}
              style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                color: isDark ? '#cbd5e1' : '#334155',
                background: isDark ? 'rgba(255, 255, 255, 0.06)' : '#f8fafc',
                border: isDark ? '1px solid rgba(148, 163, 184, 0.22)' : '1px solid #e2e8f0',
                borderRadius: 8,
                padding: '6px 10px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Contact form
            </Link>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close scheduling modal"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 34,
                height: 34,
                borderRadius: 8,
                border: isDark ? '1px solid rgba(148, 163, 184, 0.22)' : '1px solid #e2e8f0',
                background: isDark ? 'rgba(255, 255, 255, 0.06)' : '#f8fafc',
                color: isDark ? '#e2e8f0' : '#0f172a',
                fontSize: 20,
                lineHeight: 1,
                cursor: 'pointer',
              }}
            >
              ×
            </button>
          </div>
        </div>

        {/* Scheduling iframe container + instant loading state */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            minHeight: 0,
            background: '#ffffff',
          }}
        >
          {!iframeLoaded && (
            <div
              aria-live="polite"
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                padding: 24,
                background: isDark ? '#0f172a' : '#f8fafc',
                color: isDark ? '#cbd5e1' : '#334155',
                zIndex: 1,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  border: '3px solid rgba(69, 115, 223, 0.2)',
                  borderTopColor: '#4573df',
                  animation: 'calendlySpin 0.75s linear infinite',
                }}
              />
              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Loading available times…</span>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: '0.82rem',
                  color: '#4573df',
                  fontWeight: 600,
                  textDecoration: 'underline',
                }}
              >
                Taking too long? Open Calendly directly ↗
              </a>
              <style>{`@keyframes calendlySpin { to { transform: rotate(360deg); } }`}</style>
            </div>
          )}

          <iframe
            src={iframeSrc}
            width="100%"
            height="100%"
            onLoad={() => setLoadedSrc(iframeSrc)}
            style={{
              border: 'none',
              width: '100%',
              height: '100%',
              display: 'block',
            }}
            allow="camera; microphone; fullscreen"
            title="Schedule a meeting with Megicode"
          />
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export function useCalendlyModal(url?: string): [() => void, React.JSX.Element] {
  const [open, setOpen] = useState(false);
  const modal = <CalendlyModal url={url} isOpen={open} onClose={() => setOpen(false)} />;
  return [() => setOpen(true), modal];
}
