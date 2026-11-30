'use client';
import React from 'react';

import Link from 'next/link';

import { motion, useReducedMotion } from 'framer-motion';

import { useTheme } from '../../context/ThemeContext';
import { useCalendlyModal } from '../CalendlyModal';
import commonStyles from './welcomeCommon.module.css';
import darkStyles from './welcomeDark.module.css';
import styles from './welcomeLight.module.css';

const EASE = [0.22, 1, 0.36, 1] as const;

type FrameProps = {
  children?: React.ReactNode;
};

const Frame = ({ children }: FrameProps) => {
  const { theme } = useTheme();
  const reduceMotion = useReducedMotion();
  const themeStyles = theme === 'dark' ? darkStyles : styles;
  const [openCalendly, calendlyModal] = useCalendlyModal();

  return (
    <div
      className={`${commonStyles.container} ${theme === 'dark' ? darkStyles.darkContainer : styles.container}`}
      aria-label="Megicode — Build, automate and fix without the cost of an in-house engineering team"
    >
      <div className={`${commonStyles.textContainer} ${themeStyles.textContainer}`}>
        <span className={`${commonStyles.kicker} ${themeStyles.kicker}`}>
          <span className={commonStyles.kickerDot} aria-hidden="true" />
          On-demand product &amp; AI engineering
        </span>

        {/* Static main headline — zero animation delay for instant reading & LCP */}
        <h1 id="welcome-heading" className={commonStyles.heroHeading}>
          <span className={`${commonStyles.heroTitle} ${themeStyles.heroHeadline}`}>
            Build, automate and fix <span className={commonStyles.heroTitleMuted}>—</span>{' '}
            <span className={`${commonStyles.heroTitleAccent} ${themeStyles.heroTitleAccent}`}>
              without the cost of an in-house engineering team.
            </span>
          </span>
        </h1>

        {/* Supporting line — enters smoothly right away with zero reading wait */}
        <motion.p
          className={`${commonStyles.supportingLead} ${themeStyles.supportingLead}`}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.05, ease: EASE }}
        >
          You run your business. We handle the tech.
        </motion.p>

        {/* Concrete scope clarifier */}
        <motion.p
          className={`${commonStyles.paragraph} ${themeStyles.paragraph}`}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.1, ease: EASE }}
        >
          SaaS MVPs, AI workflows, and custom internal platforms — shipped in fixed-scope sprints
          directly into your own Git repositories.
        </motion.p>

        {/* Hero CTAs — crisp, immediate, high contrast */}
        <div className={commonStyles.heroActions}>
          <button
            type="button"
            onClick={openCalendly}
            className={`${commonStyles.heroPrimary} ${themeStyles.heroPrimary}`}
          >
            Book a Free Fit Call →
          </button>
          <Link
            href="/projects"
            className={`${commonStyles.heroSecondary} ${themeStyles.heroSecondary}`}
          >
            View Case Studies →
          </Link>
        </div>

        <ul
          className={`${commonStyles.trustStrip} ${themeStyles.trustStrip}`}
          aria-label="Key delivery guarantees"
        >
          <li>136K+ active users on shipped flagship</li>
          <li>100% client-owned code &amp; IP</li>
          <li>Direct founder-led delivery</li>
        </ul>

        {calendlyModal}
      </div>

      {children && <div className={commonStyles.visualContainer}>{children}</div>}
    </div>
  );
};

export default Frame;
