/**
 * src/components/sections/Journey/AchievementCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Achievement card with animated CountUp effect for numeric stats
 * and gradient styling for text achievements ("Continuous", etc.).
 */

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { AchievementData } from '@/types/journey.types';
import { JourneyIcon } from './JourneyIcon';

export interface AchievementCardProps {
  achievement: AchievementData;
  index?: number;
}

/* ── Custom CountUp hook triggered when element scrolls into view ── */
function useCountUp(target: number | undefined, duration = 1600, shouldStart = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart || typeof target !== 'number' || target === 0) return;
    const finalTarget: number = target;

    let startTime: number | null = null;
    let raf: number;

    function step(timestamp: number) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * finalTarget));
      if (progress < 1) raf = requestAnimationFrame(step);
    }

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, shouldStart]);

  return count;
}

export function AchievementCard({ achievement, index = 0 }: AchievementCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const animatedCount = useCountUp(
    typeof achievement.numericValue === 'number' ? achievement.numericValue : undefined,
    1600,
    isInView
  );

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      whileHover={{
        y: -6,
        boxShadow: '0 20px 45px rgba(99,102,241,0.22)',
      }}
      className="flex flex-col items-center text-center rounded-2xl p-6 relative overflow-hidden transition-all duration-300"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.45)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
      }}
    >
      {/* Top radial glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-16 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)',
        }}
      />

      {/* Icon Badge */}
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300"
        style={{
          background: 'rgba(99, 102, 241, 0.12)',
          border: '1px solid rgba(99, 102, 241, 0.25)',
          color: 'var(--color-primary-400)',
        }}
      >
        <JourneyIcon name={achievement.iconName} className="w-6 h-6" />
      </div>

      {/* Value display (Numeric CountUp OR String text) */}
      <div className="mb-2">
        {typeof achievement.numericValue === 'number' ? (
          <span
            className="text-3xl md:text-4xl font-extrabold tracking-tight"
            style={{
              background: 'var(--gradient-brand)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {animatedCount}
            {achievement.suffix}
          </span>
        ) : (
          <span
            className="text-lg md:text-xl font-bold tracking-tight block px-2"
            style={{
              color: 'var(--text-primary)',
            }}
          >
            {achievement.displayValue}
          </span>
        )}
      </div>

      {/* Label */}
      <h4
        className="text-sm font-semibold uppercase tracking-wider mb-1"
        style={{ color: 'var(--text-secondary)' }}
      >
        {achievement.label}
      </h4>

      {/* Description */}
      {achievement.description && (
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          {achievement.description}
        </p>
      )}
    </motion.div>
  );
}
