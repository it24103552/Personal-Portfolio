/**
 * ScrollProgressBar.tsx — Atom (Micro Interaction)
 * ─────────────────────────────────────────────────────────────
 * A thin brand-gradient progress bar fixed at the very top of the
 * viewport that tracks how far the user has scrolled down the page.
 *
 * Implementation: Uses Framer Motion's `useScroll` + `useSpring`
 * for silky-smooth updates without layout thrashing.
 * `scaleX` is used instead of `width` — transforms don't trigger
 * reflow (composited on the GPU layer), making this 60fps-safe.
 */

import { memo } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgressBar = memo(function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  // Spring-smoothed so it doesn't feel jerky on slow scroll
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #a78bfa)',
        transformOrigin: 'left center',
        scaleX,
        zIndex: 9998, // below SkipLink (9999) but above everything else
      }}
    />
  );
});
