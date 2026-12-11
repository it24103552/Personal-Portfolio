/**
 * CaseStudy/ProjectOverview.tsx
 * ─────────────────────────────────────────────────────────────
 * Three-paragraph project overview section:
 *   - What problem it solves
 *   - Who it is for
 *   - Why it was built
 */

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import type { ProjectOverviewData } from '@/types/project.types';

interface OverviewCardProps {
  icon: string;
  heading: string;
  body: string;
  delay?: number;
}

function OverviewCard({ icon, heading, body }: OverviewCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      style={{
        padding: '1.75rem',
        borderRadius: '16px',
        background: 'var(--glass-bg)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span
          style={{
            fontSize: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'rgba(99,102,241,0.10)',
            border: '1px solid rgba(99,102,241,0.20)',
            flexShrink: 0,
          }}
        >
          {icon}
        </span>
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1rem',
            color: 'var(--text-primary)',
            margin: 0,
          }}
        >
          {heading}
        </h3>
      </div>
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.9375rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.75,
          margin: 0,
        }}
      >
        {body}
      </p>
    </motion.div>
  );
}

export interface ProjectOverviewProps {
  overview: ProjectOverviewData;
}

export function ProjectOverview({ overview }: ProjectOverviewProps) {
  return (
    <section
      id="overview"
      style={{
        padding: 'clamp(3rem, 6vw, 5rem) 0',
      }}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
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
            Overview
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
            Project Overview
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem',
          }}
        >
          <OverviewCard
            icon="🎯"
            heading="The Problem"
            body={overview.problem}
          />
          <OverviewCard
            icon="👥"
            heading="Who It's For"
            body={overview.audience}
          />
          <OverviewCard
            icon="💡"
            heading="Why It Was Built"
            body={overview.rationale}
          />
        </div>
      </motion.div>
    </section>
  );
}
