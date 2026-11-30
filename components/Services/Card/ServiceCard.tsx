'use client';
import React from 'react';
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi2';

import { easeOut, motion } from 'framer-motion';

import { useTheme } from '../../../context/ThemeContext';
import commonStyles from './ServiceCardCommon.module.css';
import darkStyles from './ServiceCardDark.module.css';
import lightStyles from './ServiceCardLight.module.css';
import ServiceIcon from './ServiceIcon';

interface ServiceCardProps {
  /** Service slug used to resolve the animated, theme-adaptive icon. */
  slug?: string;
  title: string;
  description: string;
  features: string[];
  techs: string[];
  ctaText?: string;
  delay?: number;
  index?: number;
  href?: string;
  featured?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  slug,
  title,
  description,
  features,
  techs,
  ctaText = 'Explore service',
  delay = 0,
  index = 0,
  href,
  featured = false,
}) => {
  const { theme } = useTheme();
  const themeStyles = theme === 'dark' ? darkStyles : lightStyles;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        delay,
        ease: easeOut,
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: delay + 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 6 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: easeOut,
      },
    },
  };

  return (
    <motion.div
      className={`${commonStyles.card} ${featured ? commonStyles.featuredCard : ''} ${themeStyles.card} ${featured ? themeStyles.featuredCard : ''}`}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -7 }}
    >
      <div className={commonStyles.accentBar} />
      <span className={`${commonStyles.revealGlow} ${themeStyles.revealGlow}`} aria-hidden="true" />

      <a href={href} className={commonStyles.cardLink} aria-label={`Learn more about ${title}`}>
        <div className={commonStyles.cardContent}>
          <div className={commonStyles.headerRow}>
            <ServiceIcon slug={slug} index={index} />

            <div className={commonStyles.titleBlock}>
              <motion.h3
                className={`${commonStyles.title} ${themeStyles.title}`}
                variants={itemVariants}
              >
                {title}
              </motion.h3>
            </div>
          </div>

          <motion.div
            className={commonStyles.cardBody}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              className={`${commonStyles.description} ${themeStyles.description}`}
              variants={itemVariants}
            >
              {description}
            </motion.p>

            <motion.div
              className={`${commonStyles.featuresContainer} ${themeStyles.featuresContainer}`}
              variants={contentVariants}
            >
              <motion.div className={commonStyles.featuresList}>
                {features.slice(0, 4).map((feature, featureIndex) => (
                  <motion.div
                    key={featureIndex}
                    className={`${commonStyles.feature} ${themeStyles.feature}`}
                    variants={itemVariants}
                  >
                    <span className={`${commonStyles.featureIcon} ${themeStyles.featureIcon}`}>
                      <HiCheckCircle size={14} aria-hidden="true" />
                    </span>
                    {feature}
                  </motion.div>
                ))}
              </motion.div>

              <motion.div className={commonStyles.techsList} variants={contentVariants}>
                {techs.slice(0, 4).map((tech, techIndex) => (
                  <motion.span
                    key={techIndex}
                    className={`${commonStyles.techBadge} ${themeStyles.techBadge}`}
                    variants={itemVariants}
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>

              <motion.div
                className={`${commonStyles.ctaRow} ${themeStyles.ctaRow}`}
                variants={itemVariants}
              >
                {ctaText}
                <span className={commonStyles.ctaIcon}>
                  <HiArrowRight size={15} aria-hidden="true" />
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </a>
    </motion.div>
  );
};

export default ServiceCard;
