/**
 * src/components/sections/Journey/GoalCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Modern card component for displaying current learning goals and
 * future roadmap items.
 */

import { motion } from 'framer-motion';
import type { GoalData } from '@/types/journey.types';
import { JourneyIcon } from './JourneyIcon';

export interface GoalCardProps {
  goal: GoalData;
  index?: number;
  variant?: 'learning' | 'roadmap';
}

export function GoalCard({ goal, index = 0, variant = 'learning' }: GoalCardProps) {
  const isRoadmap = variant === 'roadmap';

  return (
    <motion.article
      aria-label={goal.title}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      whileHover={{
        y: -5,
        boxShadow: '0 18px 40px rgba(99,102,241,0.18)',
      }}
      className="flex items-start gap-4 rounded-2xl p-5 md:p-6 relative transition-all duration-300 h-full"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(99,102,241,0.45)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
    >
      {/* Icon Badge */}
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-300"
        style={{
          background: isRoadmap
            ? 'rgba(139, 92, 246, 0.12)'
            : 'rgba(99, 102, 241, 0.12)',
          border: isRoadmap
            ? '1px solid rgba(139, 92, 246, 0.25)'
            : '1px solid rgba(99, 102, 241, 0.25)',
          color: isRoadmap ? '#a78bfa' : 'var(--color-primary-400)',
        }}
      >
        <JourneyIcon name={goal.iconName} className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0">
        {/* Category or Status Badge */}
        {goal.category && (
          <span
            className="text-[11px] uppercase tracking-wider font-semibold block mb-1"
            style={{ color: 'var(--color-primary-400)' }}
          >
            {goal.category}
          </span>
        )}

        {goal.status && (
          <span
            className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider mb-1.5"
            style={{
              background: 'rgba(99, 102, 241, 0.15)',
              color: 'var(--color-primary-400)',
            }}
          >
            {goal.status}
          </span>
        )}

        {/* Title */}
        <h4
          className="text-base md:text-lg font-bold leading-snug mb-1"
          style={{ color: 'var(--text-primary)' }}
        >
          {goal.title}
        </h4>

        {/* Description */}
        {goal.description && (
          <p
            className="text-xs md:text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {goal.description}
          </p>
        )}
      </div>
    </motion.article>
  );
}
