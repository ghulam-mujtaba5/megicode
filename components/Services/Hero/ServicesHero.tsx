'use client';
import React from 'react';

import { useTheme } from '../../../context/ThemeContext';
import MegicodeHeroAnimationAdvanced from '../../MegicodeHeroAnimation/MegicodeHeroAnimationAdvanced';
import commonStyles from './ServicesHeroCommon.module.css';
import darkStyles from './ServicesHeroDark.module.css';
import lightStyles from './ServicesHeroLight.module.css';

const ServicesHero = () => {
  const { theme } = useTheme();
  const themeStyles = theme === 'dark' ? darkStyles : lightStyles;

  return (
    <section className={`${commonStyles.heroSection} ${themeStyles.heroSection}`}>
      <div className={`${commonStyles.gradientBg} ${themeStyles.gradientBg}`} />

      <div className={commonStyles.container}>
        <div className={commonStyles.heroGrid}>
          <div className={commonStyles.content}>
            <h1 className={`${commonStyles.title} ${themeStyles.title}`}>
              The technical expertise{' '}
              <span className={`${commonStyles.highlight} ${themeStyles.highlight}`}>
                your business needs.
              </span>
            </h1>

            <p className={`${commonStyles.subtitle} ${themeStyles.subtitle}`}>
              From building new software to automating workflows and fixing existing systems,
              we&apos;re here to handle the technical side of your business.
            </p>
          </div>

          {/* Every service, orbiting one core — the full-capability map */}
          <div className={commonStyles.visualWrap}>
            <MegicodeHeroAnimationAdvanced />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;
