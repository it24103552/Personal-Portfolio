/**
 * StatsCard.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * Animated numeric stat card used in the About section.
 * CountUp animation fires when the card enters the viewport.
 *
 * Props:
 *   value       — the final number to count up to
 *   suffix      — appended after the number ('+', '%', '∞' …)
 *   label       — short stat name  ("Projects Completed")
 *   description — one-liner below the label
 *   icon        — ReactNode icon element
 *   delay       — stagger offset in seconds (default 0)
 */

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { scaleIn } from '@/lib/motion';

export interface StatsCardProps {
  value: number;
  suffix: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  delay?: number;
  id?: string;
}

/* ── CountUp hook ──────────────────────────────────────────── */
function useCountUp(target: number, duration = 1800, shouldStart = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart || target === 0) return;

    let startTime: number | null = null;
    let raf: number;

    function step(timestamp: number) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    }

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, shouldStart]);

  return count;
}

export function StatsCard({
  value,
  suffix,
  label,
  description,
  icon,
  delay = 0,
  id,
}: StatsCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const count = useCountUp(value, 1600, isInView);

  // Special case: value=0 with suffix='∞' → just show ∞
  const displayValue = value === 0 ? '' : count;

  return (
    <motion.div
      ref={ref}
      id={id}
      variants={scaleIn}
      whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(99,102,241,0.25)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 22, delay }}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: 'clamp(1.25rem, 3vw, 2rem)',
        borderRadius: '1rem',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        cursor: 'default',
        transition: 'border-color 0.25s ease',
        overflow: 'hidden',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget).style.borderColor = 'rgba(99,102,241,0.45)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget).style.borderColor = 'var(--border)';
      }}
    >
      {/* Corner glow decoration */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '80px',
          height: '80px',
          background:
            'radial-gradient(circle at top right, rgba(99,102,241,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Icon */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: 'rgba(99,102,241,0.10)',
          border: '1px solid rgba(99,102,241,0.20)',
          color: 'var(--color-primary-400)',
          marginBottom: '0.75rem',
          fontSize: '1.25rem',
        }}
      >
        {icon}
      </div>

      {/* Animated number */}
      <p
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: 'clamp(2rem, 4vw, 2.75rem)',
          lineHeight: 1,
          background: 'linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '0.35rem',
          letterSpacing: '-0.02em',
        }}
      >
        {displayValue}
        {suffix}
      </p>

      {/* Label */}
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontWeight: 700,
          fontSize: '0.875rem',
          color: 'var(--text-primary)',
          marginBottom: '0.25rem',
          letterSpacing: '-0.01em',
        }}
      >
        {label}
      </p>

      {/* Description */}
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          lineHeight: 1.4,
          maxWidth: '14ch',
          margin: 0,
        }}
      >
        {description}
      </p>
    </motion.div>
  );
}
