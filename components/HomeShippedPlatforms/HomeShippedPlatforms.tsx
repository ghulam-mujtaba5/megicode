'use client';

import React from 'react';
import {
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiMagnifyingGlassPlus,
  HiXMark,
} from 'react-icons/hi2';

import Image from 'next/image';
import Link from 'next/link';

import { motion } from 'framer-motion';

import { useTheme } from '../../context/ThemeContext';
import commonStyles from './HomeShippedPlatformsCommon.module.css';
import darkStyles from './HomeShippedPlatformsDark.module.css';
import lightStyles from './HomeShippedPlatformsLight.module.css';

interface PlatformItem {
  category: string;
  name: string;
  nameAccent?: string;
  brandColorLight: string;
  brandColorDark: string;
  accentColorLight?: string;
  accentColorDark?: string;
  logoLight: string;
  logoDark: string;
  logoShape?: 'circle' | 'square' | 'wide';
  title: string;
  result: string;
  href: string;
  tags: string[];
  proofImage?: {
    src: string;
    alt: string;
  };
}

const platforms: PlatformItem[] = [
  {
    category: 'HEALTHCARE · BUSINESS SOFTWARE',
    name: 'Aesthetics Place',
    brandColorLight: '#8E734B',
    brandColorDark: '#D2B78A',
    logoLight: '/images/logos/aesthetics-place-logo.jpg',
    logoDark: '/images/logos/aesthetics-place-logo.jpg',
    logoShape: 'circle',
    title: 'From offline clinic operations to a digital management system.',
    result:
      'A clinic website with WhatsApp booking, patient records, billing and an internal management portal.',
    href: '/projects/aesthetics-clinic-platform',
    tags: ['Online booking', 'Patient management', 'Billing'],
  },
  {
    category: 'EDTECH · IN-HOUSE PRODUCT',
    name: 'Campus',
    nameAccent: 'Axis',
    brandColorLight: '#2563EB',
    brandColorDark: '#60A5FA',
    accentColorLight: '#EA580C',
    accentColorDark: '#FB923C',
    logoLight: '/images/logos/campusaxis-favicon.webp',
    logoDark: '/images/logos/campusaxis-favicon.webp',
    logoShape: 'square',
    title: 'A student platform used by thousands across Pakistan.',
    result: 'Academic resources, calculators, faculty reviews and community tools in one platform.',
    href: '/projects/campusaxis-university-portal',
    tags: ['136K users', '322K views', '1.5M events'],
    proofImage: {
      src: '/projects/campusaxis-analytics-proof.webp',
      alt: 'Google Analytics dashboard for CampusAxis showing 136K total users, 322K views, 173K sessions, and 1.5M events.',
    },
  },
  {
    category: 'DIGITAL AGENCY · WEB DEVELOPMENT',
    name: 'Wajdan Digital Alchemy',
    brandColorLight: '#DC3E26',
    brandColorDark: '#FF7862',
    logoLight: '/images/logos/wajdan-logo-dark.png',
    logoDark: '/images/logos/wajdan-logo-light.png',
    logoShape: 'wide',
    title: 'A website designed to turn visitors into business inquiries.',
    result:
      'An agency website that presents its services, pricing, past work and consultation booking in one place.',
    href: '/projects/wajdan-growth-system-website',
    tags: ['Service presentation', 'Pricing', 'Lead generation'],
  },
];

export default function HomeShippedPlatforms() {
  const { theme } = useTheme();
  const themeStyles = theme === 'dark' ? darkStyles : lightStyles;
  const [activeProof, setActiveProof] = React.useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);

  React.useEffect(() => {
    if (!activeProof) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProof(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProof]);

  return (
    <section
      className={`${commonStyles.section} ${themeStyles.section}`}
      aria-labelledby="home-platform-proof-heading"
    >
      <div className={commonStyles.inner}>
        <header className={commonStyles.header}>
          <h2
            id="home-platform-proof-heading"
            className={`${commonStyles.title} ${themeStyles.title}`}
          >
            See what we&apos;ve built.
          </h2>
        </header>

        <div className={commonStyles.grid}>
          {platforms.map((item, index) => {
            const brandColor = theme === 'dark' ? item.brandColorDark : item.brandColorLight;
            const accentColor = theme === 'dark' ? item.accentColorDark : item.accentColorLight;
            const logoSrc = theme === 'dark' ? item.logoDark : item.logoLight;
            const logoClass =
              item.logoShape === 'circle'
                ? `${commonStyles.brandLogo} ${commonStyles.brandLogoCircle}`
                : item.logoShape === 'wide'
                  ? commonStyles.brandLogoWide
                  : commonStyles.brandLogo;

            return (
              <motion.article
                key={`${item.name}${item.nameAccent || ''}`}
                className={`${commonStyles.card} ${themeStyles.card}`}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
              >
                <div className={commonStyles.cardMeta}>
                  <span className={`${commonStyles.category} ${themeStyles.category}`}>
                    {item.category}
                  </span>
                  <span
                    className={`${commonStyles.projectName} ${themeStyles.projectName}`}
                    style={{ color: brandColor }}
                  >
                    <Image
                      src={logoSrc}
                      alt=""
                      width={item.logoShape === 'wide' ? 56 : 28}
                      height={item.logoShape === 'wide' ? 22 : 28}
                      className={logoClass}
                      unoptimized
                    />
                    <span>
                      {item.name}
                      {item.nameAccent ? (
                        <span style={{ color: accentColor || brandColor }}>{item.nameAccent}</span>
                      ) : null}
                    </span>
                  </span>
                </div>

                <h3 className={`${commonStyles.cardTitle} ${themeStyles.cardTitle}`}>
                  {item.title}
                </h3>
                <p className={`${commonStyles.result} ${themeStyles.result}`}>{item.result}</p>

                {item.proofImage ? (
                  <button
                    type="button"
                    className={`${commonStyles.proofImageWrap} ${themeStyles.proofImageWrap}`}
                    onClick={() =>
                      setActiveProof({
                        src: item.proofImage!.src,
                        alt: item.proofImage!.alt,
                        title: item.title,
                      })
                    }
                    aria-label="Open CampusAxis Google Analytics proof screenshot"
                  >
                    <Image
                      src={item.proofImage.src}
                      alt={item.proofImage.alt}
                      width={640}
                      height={292}
                      className={commonStyles.proofImage}
                      sizes="(max-width: 960px) 100vw, 33vw"
                    />
                    <span className={`${commonStyles.zoomHint} ${themeStyles.zoomHint}`}>
                      <HiMagnifyingGlassPlus size={15} aria-hidden="true" />
                      View proof
                    </span>
                  </button>
                ) : null}

                <div className={commonStyles.stats}>
                  {item.tags.map((tag) => (
                    <span key={tag} className={`${commonStyles.stat} ${themeStyles.stat}`}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className={commonStyles.cardActions}>
                  <Link href={item.href} className={`${commonStyles.cta} ${themeStyles.cta}`}>
                    View Case Study
                    <HiArrowRight size={15} aria-hidden="true" />
                  </Link>
                  {item.proofImage ? (
                    <button
                      type="button"
                      className={`${commonStyles.analyticsLink} ${themeStyles.analyticsLink}`}
                      onClick={() =>
                        setActiveProof({
                          src: item.proofImage!.src,
                          alt: item.proofImage!.alt,
                          title: item.title,
                        })
                      }
                    >
                      View Analytics
                      <HiArrowTopRightOnSquare size={14} aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className={commonStyles.footerAction}>
          <Link
            href="/projects"
            className={`${commonStyles.allProjectsCta} ${themeStyles.allProjectsCta}`}
          >
            Explore All Projects
            <HiArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {activeProof ? (
        <div
          className={`${commonStyles.lightbox} ${themeStyles.lightbox}`}
          role="dialog"
          aria-modal="true"
          aria-label="CampusAxis analytics proof"
          onClick={() => setActiveProof(null)}
        >
          <motion.div
            className={`${commonStyles.lightboxPanel} ${themeStyles.lightboxPanel}`}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={commonStyles.lightboxHeader}>
              <div>
                <span className={`${commonStyles.lightboxEyebrow} ${themeStyles.lightboxEyebrow}`}>
                  CampusAxis Google Analytics
                </span>
                <h3 className={`${commonStyles.lightboxTitle} ${themeStyles.lightboxTitle}`}>
                  136K users, 322K views, and 1.5M tracked events.
                </h3>
              </div>
              <button
                type="button"
                className={`${commonStyles.closeButton} ${themeStyles.closeButton}`}
                onClick={() => setActiveProof(null)}
                aria-label="Close analytics proof screenshot"
              >
                <HiXMark size={20} aria-hidden="true" />
              </button>
            </div>
            <div className={`${commonStyles.lightboxImageWrap} ${themeStyles.lightboxImageWrap}`}>
              <Image
                src={activeProof.src}
                alt={activeProof.alt}
                width={1902}
                height={800}
                className={commonStyles.lightboxImage}
                sizes="96vw"
                priority
              />
            </div>
          </motion.div>
        </div>
      ) : null}
    </section>
  );
}
