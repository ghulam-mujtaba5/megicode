'use client';

import React, { useState } from 'react';
import { FaAws, FaChevronDown } from 'react-icons/fa';
import {
  SiDocker,
  SiFigma,
  SiGoogleanalytics,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPython,
  SiReact,
  SiStripe,
  SiTerraform,
  SiTypescript,
  SiZapier,
} from 'react-icons/si';

import dynamic from 'next/dynamic';

import styles from './serviceEditorial.module.css';

const LottiePlayer = dynamic(() => import('@/components/LottiePlayer/LottiePlayer'), {
  ssr: false,
});

const TECH_ICON_MAP: Record<string, { icon: React.ReactNode }> = {
  react: { icon: <SiReact size={20} color="#61DAFB" aria-hidden="true" /> },
  'react native': { icon: <SiReact size={20} color="#61DAFB" aria-hidden="true" /> },
  'next.js': { icon: <SiNextdotjs size={20} aria-hidden="true" /> },
  typescript: { icon: <SiTypescript size={20} color="#3178C6" aria-hidden="true" /> },
  'node.js': { icon: <SiNodedotjs size={20} color="#339933" aria-hidden="true" /> },
  postgresql: { icon: <SiPostgresql size={20} color="#336791" aria-hidden="true" /> },
  python: { icon: <SiPython size={20} color="#3776AB" aria-hidden="true" /> },
  openai: { icon: <SiOpenai size={20} aria-hidden="true" /> },
  docker: { icon: <SiDocker size={20} color="#2496ED" aria-hidden="true" /> },
  aws: { icon: <FaAws size={20} color="#FF9900" aria-hidden="true" /> },
  figma: { icon: <SiFigma size={20} color="#F24E1E" aria-hidden="true" /> },
  stripe: { icon: <SiStripe size={20} color="#635BFF" aria-hidden="true" /> },
  terraform: { icon: <SiTerraform size={20} color="#7B42BC" aria-hidden="true" /> },
  zapier: { icon: <SiZapier size={20} color="#FF4A00" aria-hidden="true" /> },
  'google analytics': { icon: <SiGoogleanalytics size={20} color="#E37400" aria-hidden="true" /> },
};

export function TechLogoStrip({
  techs,
  label = 'Built With',
}: {
  techs: string[];
  label?: string;
}) {
  if (!techs.length) return null;
  return (
    <div className={styles.techStrip} aria-label="Technologies used">
      <span className={styles.techStripLabel}>{label}</span>
      {techs.map((tech) => {
        const entry = TECH_ICON_MAP[tech.toLowerCase()];
        return (
          <span key={tech} className={styles.techLogoItem}>
            {entry?.icon}
            <span>{tech}</span>
          </span>
        );
      })}
    </div>
  );
}

export interface FaqEntry {
  q: string;
  a: string;
}

export function EditorialFaqAccordion({
  eyebrow = 'QUESTIONS',
  heading = 'Commercial & operational details.',
  faqs,
  lottieSrc,
  lottieLabel,
  illustrationSrc,
  illustrationAlt,
}: {
  eyebrow?: string;
  heading?: string;
  faqs: FaqEntry[];
  lottieSrc?: string;
  lottieLabel?: string;
  illustrationSrc?: string;
  illustrationAlt?: string;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className={styles.bandOpen} aria-labelledby="editorial-faq-heading">
      <div className={styles.inner}>
        <div className={styles.faqSplit}>
          <div>
            <span className={styles.kicker}>{eyebrow}</span>
            <h2 id="editorial-faq-heading" className={styles.sectionH2}>
              {heading}
            </h2>
            {illustrationSrc ? (
              <div className={styles.faqLottieWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={illustrationSrc}
                  alt={illustrationAlt || ''}
                  style={{ width: '100%', height: 'auto', maxHeight: 180, display: 'block' }}
                />
              </div>
            ) : lottieSrc ? (
              <div className={styles.faqLottieWrap} aria-hidden="true">
                <LottiePlayer
                  src={lottieSrc}
                  loop
                  style={{ width: '100%', height: 170 }}
                  ariaLabel={lottieLabel || 'Service illustration animation'}
                />
              </div>
            ) : null}
          </div>

          <div className={styles.faqList}>
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.q} className={styles.faqItem}>
                  <button
                    type="button"
                    className={styles.faqBtn}
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                  >
                    <span>{faq.q}</span>
                    <FaChevronDown
                      size={15}
                      style={{
                        color: 'var(--ed-accent)',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && <div className={styles.faqBody}>{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
