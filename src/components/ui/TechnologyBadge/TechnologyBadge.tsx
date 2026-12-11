/**
 * TechnologyBadge.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * Compact pill badge for a single technology name.
 * Used in project cards and (future) skill breakdowns.
 *
 * Design: monospace font, subtle indigo tint, animated on hover.
 */

import { motion } from 'framer-motion';

export interface TechnologyBadgeProps {
  name: string;
  /** Extra classNames if needed */
  className?: string;
}

export function TechnologyBadge({ name }: TechnologyBadgeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05, y: -1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 10px',
        borderRadius: '999px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.68rem',
        fontWeight: 600,
        letterSpacing: '0.03em',
        color: 'var(--color-primary-300)',
        background: 'rgba(99,102,241,0.08)',
        border: '1px solid rgba(99,102,241,0.20)',
        whiteSpace: 'nowrap',
        cursor: 'default',
        userSelect: 'none',
      }}
    >
      {name}
    </motion.span>
  );
}
