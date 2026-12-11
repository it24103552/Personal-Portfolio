/**
 * CaseStudy/LearningTimeline.tsx
 * ─────────────────────────────────────────────────────────────
 * Vertical animated timeline of learning / growth points.
 * Each item has a category tag and detailed description.
 */

import { motion } from 'framer-motion';
import { fadeInUp, fadeInRight, staggerContainer } from '@/lib/motion';
import type { LearningItem } from '@/types/project.types';

const CATEGORY_STYLES: Record<string, { label: string; color: string; bg: string }> = {
  technical:     { label: 'Technical',     color: '#818cf8', bg: 'rgba(99,102,241,0.10)'  },
  process:       { label: 'Process',       color: '#fbbf24', bg: 'rgba(245,158,11,0.10)'  },
  collaboration: { label: 'Collaboration', color: '#34d399', bg: 'rgba(16,185,129,0.10)'  },
  design:        { label: 'Design',        color: '#38bdf8', bg: 'rgba(14,165,233,0.10)'  },
  management:    { label: 'Management',    color: '#f87171', bg: 'rgba(239,68,68,0.10)'   },
};

const NODE_ICONS: Record<string, string> = {
  technical:     '⚙',
  process:       '📋',
  collaboration: '🤝',
  design:        '🎨',
  management:    '📌',
};

interface LearningItemCardProps {
  item: LearningItem;
  index: number;
  isLast: boolean;
}

function LearningItemCard({ item, index, isLast }: LearningItemCardProps) {
  const category = item.category ?? 'technical';
  const style = CATEGORY_STYLES[category] ?? {
    label: 'Technical',
    color: '#818cf8',
    bg: 'rgba(99,102,241,0.10)',
  };
  const icon = NODE_ICONS[category] ?? '✦';

  return (
    <motion.div
      variants={fadeInRight}
      style={{
        display: 'flex',
        gap: '1.25rem',
      }}
    >
      {/* Timeline rail */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: style.bg,
            border: `2px solid ${style.color}50`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1rem',
            flexShrink: 0,
            zIndex: 1,
          }}
        >
          {icon}
        </div>
        {!isLast && (
          <div
            style={{
              width: '2px',
              flexGrow: 1,
              minHeight: '24px',
              background: `linear-gradient(to bottom, ${style.color}40, ${style.color}05)`,
              marginTop: '4px',
            }}
          />
        )}
      </div>

      {/* Content */}
      <div style={{ flex: 1, paddingBottom: isLast ? 0 : '2rem' }}>
        {/* Number + Category tag row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              fontWeight: 600,
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <span
            style={{
              padding: '2px 8px',
              borderRadius: '999px',
              fontSize: '0.65rem',
              fontFamily: 'var(--font-mono)',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              background: style.bg,
              color: style.color,
              border: `1px solid ${style.color}30`,
            }}
          >
            {style.label}
          </span>
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1rem',
            color: 'var(--text-primary)',
            margin: '0 0 0.5rem',
          }}
        >
          {item.title}
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.75,
            margin: 0,
          }}
        >
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export interface LearningTimelineProps {
  learnings: LearningItem[];
}

export function LearningTimeline({ learnings }: LearningTimelineProps) {
  return (
    <section id="learnings" style={{ padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
      <motion.div
        variants={staggerContainer}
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
            Growth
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
            What I Learned
          </h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {learnings.map((item, i) => (
            <LearningItemCard
              key={item.title}
              item={item}
              index={i}
              isLast={i === learnings.length - 1}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
