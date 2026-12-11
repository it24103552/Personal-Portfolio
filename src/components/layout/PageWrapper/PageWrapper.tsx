/**
 * PageWrapper.tsx — Molecule (Layout)
 * ─────────────────────────────────────────────────────────────
 * Wraps every page with:
 * - SkipLink     (accessibility: skip to main content)
 * - ScrollProgressBar (micro-interaction: scroll depth indicator)
 * - Navbar (sticky, at the very top of the stacking context)
 * - Framer Motion page transition animation on <main>
 * - Footer (site footer with nav, social, copyright)
 * - BackToTop (floating smooth-scroll button)
 *
 * WHY a PageWrapper instead of putting layout in App.tsx?
 * - Pages can opt out of the wrapper (e.g., a fullscreen error page)
 * - Navbar and Footer are co-located with the layout decision
 * - Easy to add per-page-type wrappers in the future
 */

import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import { pageTransition } from '@/lib/motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer, BackToTop } from '@/components/layout/Footer';
import { SkipLink } from '@/components/ui/SkipLink';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';

export interface PageWrapperProps {
  children: ReactNode;
  className?: string;
}

export function PageWrapper({ children, className }: PageWrapperProps) {
  return (
    <>
      {/* Accessibility: keyboard users can skip the navbar */}
      <SkipLink />

      {/* Micro-interaction: scroll progress indicator */}
      <ScrollProgressBar />

      <Navbar />

      <motion.main
        id="main-content"
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className={className}
        style={{ minHeight: '100vh' }}
      >
        {children}
      </motion.main>

      <Footer />
      <BackToTop />
    </>
  );
}
