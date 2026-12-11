/**
 * CaseStudy/TechnologySection.tsx
 * ─────────────────────────────────────────────────────────────
 * Grouped technology badges organized by layer:
 * Frontend / Backend / Database / Libraries / Tools / Mobile / ML
 */

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import type { TechStack } from '@/types/project.types';

const GROUP_META: Record<string, { label: string; color: string; bg: string }> = {
  frontend:  { label: 'Frontend',  color: '#38bdf8', bg: 'rgba(14,165,233,0.10)'  },
  backend:   { label: 'Backend',   color: '#a78bfa', bg: 'rgba(139,92,246,0.10)'  },
  database:  { label: 'Database',  color: '#34d399', bg: 'rgba(16,185,129,0.10)'  },
  libraries: { label: 'Libraries', color: '#fbbf24', bg: 'rgba(245,158,11,0.10)'  },
  tools:     { label: 'Tools',     color: '#94a3b8', bg: 'rgba(100,116,139,0.10)' },
  mobile:    { label: 'Mobile',    color: '#818cf8', bg: 'rgba(99,102,241,0.10)'  },
  ml:        { label: 'ML / Data', color: '#f87171', bg: 'rgba(239,68,68,0.10)'   },
};

const GROUP_ORDER = ['frontend', 'backend', 'mobile', 'ml', 'database', 'libraries', 'tools'] as const;

interface TechBadgeProps {
  label: string;
  color: string;
  bg: string;
}

function TechBadge({ label, color, bg }: TechBadgeProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '5px 13px',
        borderRadius: '8px',
        fontSize: '0.8rem',
        fontFamily: 'var(--font-mono)',
        fontWeight: 500,
        background: bg,
        color: color,
        border: `1px solid ${color}30`,
        whiteSpace: 'nowrap',
        transition: 'transform 0.15s, box-shadow 0.15s',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget).style.transform = 'translateY(-2px)';
        (e.currentTarget).style.boxShadow = `0 4px 12px ${color}25`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget).style.transform = 'translateY(0)';
        (e.currentTarget).style.boxShadow = 'none';
      }}
    >
      {label}
    </span>
  );
}

interface TechGroupProps {
  groupKey: string;
  items: string[];
}

function TechGroup({ groupKey, items }: TechGroupProps) {
  const meta = GROUP_META[groupKey];
  if (!meta || items.length === 0) return null;

  return (
    <motion.div variants={fadeInUp} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {/* Group label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: meta.color,
            flexShrink: 0,
            boxShadow: `0 0 8px ${meta.color}80`,
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: meta.color,
            fontWeight: 600,
          }}
        >
          {meta.label}
        </span>
      </div>

      {/* Badges */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {items.map((tech) => (
          <TechBadge key={tech} label={tech} color={meta.color} bg={meta.bg} />
        ))}
      </div>
    </motion.div>
  );
}

export interface TechnologySectionProps {
  techStack: TechStack;
}

export function TechnologySection({ techStack }: TechnologySectionProps) {
  return (
    <section
      id="tech-stack"
      style={{
        padding: 'clamp(3rem, 6vw, 5rem) 0',
      }}
    >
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
            Stack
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
            Technology Stack
          </h2>
        </motion.div>

        {/* Glass container */}
        <motion.div
          variants={fadeInUp}
          style={{
            padding: '2rem',
            borderRadius: '20px',
            background: 'var(--glass-bg)',
            border: '1px solid var(--border)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.75rem',
          }}
        >
          {GROUP_ORDER.map((key) => {
            const items = techStack[key];
            if (!items || items.length === 0) return null;
            return <TechGroup key={key} groupKey={key} items={items} />;
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
