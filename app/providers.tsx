'use client';
import { MotionConfig } from 'framer-motion';

import WebMCPProvider from '../components/WebMCP/WebMCPProvider';
import { ThemeProvider } from '../context/ThemeContext';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <WebMCPProvider />
        {children}
      </MotionConfig>
    </ThemeProvider>
  );
}
