/**
 * CaseStudy/FutureRoadmap.tsx
 * ─────────────────────────────────────────────────────────────
 * Glassmorphic roadmap cards showing future improvements.
 * Priority-colored with emoji icon support.
 */

import { motion } from 'framer-motion';
import { staggerContainerSlow, scaleInUp, fadeInUp } from '@/lib/motion';
import type { FutureImprovement } from '@/types/project.types';

const PRIORITY_STYLES: Record<string, { label: string; color: string; bg: string }> = {
  high:   { label: 'High Priority',   color: '#f87171', bg: 'rgba(239,68,68,0.10)'  },
  medium: { label: 'Medium Priority', color: '#fbbf24', bg: 'rgba(245,158,11,0.10)' },
  low:    { label: 'Low Priority',    color: '#34d399', bg: 'rgba(16,185,129,0.10)' },
};

interface RoadmapCardProps {
  item: FutureImprovement;
}

function RoadmapCard({ item }: RoadmapCardProps) {
  const priority = item.priority ?? 'medium';
  const pStyle = PRIORITY_STYLES[priority] ?? {
    label: 'Medium Priority',
    color: '#fbbf24',
    bg: 'rgba(245,158,11,0.10)',
  };

  return (
    <motion.div
      variants={scaleInUp}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      style={{
        padding: '1.5rem',
        borderRadius: '16px',
        background: 'var(--glass-bg)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.875rem',
        cursor: 'default',
        transition: 'border-color 0.25s',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = pStyle.color + '50';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
      }}
    >
      {/* Icon + priority badge row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span
          style={{
            fontSize: '1.75rem',
            lineHeight: 1,
          }}
        >
          {item.icon ?? '🔧'}
        </span>
        <span
          style={{
            padding: '3px 10px',
            borderRadius: '999px',
            fontSize: '0.65rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            background: pStyle.bg,
            color: pStyle.color,
            border: `1px solid ${pStyle.color}30`,
          }}
        >
          {pStyle.label}
        </span>
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '0.9375rem',
          color: 'var(--text-primary)',
          margin: 0,
          lineHeight: 1.35,
        }}
      >
        {item.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.875rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
          margin: 0,
          flexGrow: 1,
        }}
      >
        {item.description}
      </p>
    </motion.div>
  );
}

export interface FutureRoadmapProps {
  improvements: FutureImprovement[];
}

export function FutureRoadmap({ improvements }: FutureRoadmapProps) {
  return (
    <section id="roadmap" style={{ padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
      <motion.div
        variants={staggerContainerSlow}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
      >
        <motion.div variants={fadeInUp}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-primary-400)',
              fontWeight: 600,
            }}
          >
            Roadmap
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              margin: '0.5rem 0 0',
            }}
          >
            Future Improvements
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '1rem',
          }}
        >
          {improvements.map((item) => (
            <RoadmapCard key={item.title} item={item} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
