/**
 * CaseStudy/FeatureGrid.tsx
 * ─────────────────────────────────────────────────────────────
 * Animated icon card grid for key project features.
 * Icons are auto-assigned from a curated set based on feature index.
 */

import { motion } from 'framer-motion';
import { staggerContainerSlow, scaleInUp } from '@/lib/motion';

const FEATURE_ICONS = [
  '✦', '⟡', '◈', '⬡', '⊕', '◎', '⌘', '❋',
  '⌀', '◇', '⊗', '✶',
];

const FEATURE_COLORS = [
  { bg: 'rgba(99,102,241,0.10)',  border: 'rgba(99,102,241,0.25)',  text: 'var(--color-primary-400)' },
  { bg: 'rgba(139,92,246,0.10)', border: 'rgba(139,92,246,0.25)', text: '#a78bfa' },
  { bg: 'rgba(14,165,233,0.10)', border: 'rgba(14,165,233,0.25)', text: '#38bdf8' },
  { bg: 'rgba(16,185,129,0.10)', border: 'rgba(16,185,129,0.25)', text: '#34d399' },
  { bg: 'rgba(245,158,11,0.10)', border: 'rgba(245,158,11,0.25)', text: '#fbbf24' },
  { bg: 'rgba(239,68,68,0.10)',  border: 'rgba(239,68,68,0.25)',  text: '#f87171' },
];

interface FeatureCardProps {
  feature: string;
  index: number;
}

function FeatureCard({ feature, index }: FeatureCardProps) {
  const icon = FEATURE_ICONS[index % FEATURE_ICONS.length] ?? '✦';
  const color = FEATURE_COLORS[index % FEATURE_COLORS.length] ?? {
    bg: 'rgba(99,102,241,0.10)',
    border: 'rgba(99,102,241,0.25)',
    text: 'var(--color-primary-400)',
  };

  return (
    <motion.div
      variants={scaleInUp}
      whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2 } }}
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
        transition: 'border-color 0.2s',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = color.border;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
      }}
    >
      {/* Icon */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '42px',
          height: '42px',
          borderRadius: '10px',
          background: color.bg,
          border: `1px solid ${color.border}`,
          color: color.text,
          fontSize: '1.2rem',
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      {/* Label */}
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.9rem',
          fontWeight: 600,
          color: 'var(--text-primary)',
          lineHeight: 1.4,
          margin: 0,
        }}
      >
        {feature}
      </p>
    </motion.div>
  );
}

export interface FeatureGridProps {
  features: string[];
}

export function FeatureGrid({ features }: FeatureGridProps) {
  return (
    <section id="features" style={{ padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
      <motion.div
        variants={staggerContainerSlow}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.div variants={scaleInUp} style={{ marginBottom: '2rem' }}>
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
            Features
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
            Key Features
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '1rem',
          }}
        >
          {features.map((feature, i) => (
            <FeatureCard key={feature} feature={feature} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
