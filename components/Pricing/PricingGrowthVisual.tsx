'use client';

import { useReducedMotion } from 'framer-motion';

import LottiePlayer from '@/components/LottiePlayer/LottiePlayer';

import styles from './PricingGrowthVisual.module.css';

interface PricingGrowthVisualProps {
  isDark: boolean;
}

export default function PricingGrowthVisual({ isDark }: PricingGrowthVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={styles.wrapper}>
      <LottiePlayer
        src={
          isDark
            ? '/lottie/pricing-growth-partner-dark.json'
            : '/lottie/pricing-growth-partner-light.json'
        }
        loop={!prefersReducedMotion}
        autoplay={!prefersReducedMotion}
        className={styles.lottie}
        ariaLabel="Ascending steps from Launch, Connect, Automate to Scale with Megicode assistant"
      />
    </div>
  );
}
