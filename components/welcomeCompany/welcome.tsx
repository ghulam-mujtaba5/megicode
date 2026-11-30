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
        {/* Static main headline — zero animation delay for instant reading & LCP */}
        <h1 id="welcome-heading" className={commonStyles.heroHeading}>
          <span className={`${commonStyles.heroTitle} ${themeStyles.heroHeadline}`}>
            <span className={commonStyles.headlineLine}>
              Build, automate and fix&nbsp;
              <span className={commonStyles.heroTitleMuted}>—</span>
            </span>
            <span className={`${commonStyles.heroTitleAccent} ${themeStyles.heroTitleAccent}`}>
              without the cost of an <span className={commonStyles.noBreak}>in-house</span>{' '}
              engineering team.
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

        {/* Hero CTAs — crisp, immediate, high contrast */}
        <div className={commonStyles.heroActions}>
          <button
            type="button"
            onClick={openCalendly}
            className={`${commonStyles.heroPrimary} ${themeStyles.heroPrimary}`}
          >
            Book a Free Consultation →
          </button>
          <Link
            href="/projects"
            className={`${commonStyles.heroSecondary} ${themeStyles.heroSecondary}`}
          >
            See Our Work →
          </Link>
        </div>

        {calendlyModal}
      </div>

      {children && <div className={commonStyles.visualContainer}>{children}</div>}
    </div>
  );
};

export default Frame;
