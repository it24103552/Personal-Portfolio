/**
 * src/components/sections/Journey/TimelineCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Individual timeline event card with alternating left/right layout
 * on desktop and responsive single-column layout on mobile.
 */

import { motion } from 'framer-motion';
import type { TimelineEvent } from '@/types/journey.types';
import { JourneyIcon } from './JourneyIcon';
import { TechnologyBadge } from '@/components/ui/TechnologyBadge';

export interface TimelineCardProps {
  event: TimelineEvent;
  side: 'left' | 'right';
  index: number;
}

export function TimelineCard({ event, side, index }: TimelineCardProps) {
  const isLeft = side === 'left';

  // Determine category badge color
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Certificate':
        return {
          bg: 'rgba(16, 185, 129, 0.12)',
          color: '#10b981',
          border: 'rgba(16, 185, 129, 0.25)',
        };
      case 'Machine Learning':
        return {
          bg: 'rgba(139, 92, 246, 0.15)',
          color: '#a78bfa',
          border: 'rgba(139, 92, 246, 0.3)',
        };
      case 'Project':
      default:
        return {
          bg: 'rgba(99, 102, 241, 0.15)',
          color: '#818cf8',
          border: 'rgba(99, 102, 241, 0.3)',
        };
    }
  };

  const categoryStyle = getCategoryColor(event.category);

  return (
    <div
      className="relative flex flex-col md:flex-row items-start md:items-center w-full mb-10 last:mb-0"
      style={{ minHeight: '100px' }}
    >
      {/* ── Desktop Left / Right positioning wrapper ── */}
      <div
        className={`w-full md:w-[45%] flex ${
          isLeft ? 'md:justify-end md:pr-10' : 'md:ml-auto md:pl-10'
        }`}
      >
        <motion.article
          aria-label={`${event.title} - ${event.year}`}
          initial={{ opacity: 0, y: 30, x: isLeft ? -20 : 20 }}
          whileInView={{ opacity: 1, y: 0, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{
            duration: 0.55,
            ease: [0.16, 1, 0.3, 1],
            delay: index * 0.08,
          }}
          whileHover={{
            y: -4,
            boxShadow: '0 20px 45px rgba(99,102,241,0.18)',
          }}
          className="w-full rounded-2xl p-6 transition-all duration-300 relative group"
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
          {/* Top Row: Year badge + Category Badge + Status */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              {/* Year Badge */}
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                style={{
                  background: 'rgba(99, 102, 241, 0.12)',
                  color: 'var(--color-primary-400)',
                  border: '1px solid rgba(99, 102, 241, 0.25)',
                }}
              >
                {event.year}
              </span>

              {/* Category Badge */}
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1.5"
                style={{
                  background: categoryStyle.bg,
                  color: categoryStyle.color,
                  border: `1px solid ${categoryStyle.border}`,
                }}
              >
                <JourneyIcon name={event.iconName} className="w-3.5 h-3.5" />
                {event.category}
              </span>
            </div>

            {/* Status Badge (if applicable) */}
            {event.status && (
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold"
                style={{
                  background: 'rgba(245, 158, 11, 0.12)',
                  color: '#f59e0b',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                {event.status}
              </span>
            )}
          </div>

          {/* Title & Organization */}
          <h4
            className="text-lg md:text-xl font-bold mb-1 group-hover:text-primary-400 transition-colors"
            style={{ color: 'var(--text-primary)' }}
          >
            {event.title}
          </h4>

          <p
            className="text-sm font-medium mb-3"
            style={{ color: 'var(--color-primary-400)' }}
          >
            {event.organization}
          </p>

          {/* Description */}
          <p
            className="text-sm leading-relaxed mb-4"
            style={{ color: 'var(--text-secondary)' }}
          >
            {event.description}
          </p>

          {/* Technologies used (if applicable) */}
          {event.technologies && event.technologies.length > 0 && (
            <div className="pt-3 border-t flex flex-wrap gap-1.5" style={{ borderColor: 'var(--border)' }}>
              {event.technologies.map((tech) => (
                <TechnologyBadge key={tech} name={tech} />
              ))}
            </div>
          )}
        </motion.article>
      </div>

      {/* Center Timeline Node (Desktop & Mobile) */}
      <div
        className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10"
        style={{ top: '1.5rem' }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{
            background: 'var(--bg)',
            border: '2px solid var(--color-primary-500)',
            boxShadow: '0 0 15px rgba(99, 102, 241, 0.35)',
          }}
        >
          <JourneyIcon
            name={event.iconName}
            style={{ color: 'var(--color-primary-400)', fontSize: '1.1rem' }}
          />
        </div>
      </div>
    </div>
  );
}
