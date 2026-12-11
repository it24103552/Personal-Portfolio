/**
 * CaseStudy/ContributionCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Highlighted card showing only MY contribution to the project.
 * Distinct from the "what the whole team built" description.
 */

import { motion } from 'framer-motion';
import { FiUser } from 'react-icons/fi';
import { fadeInUp } from '@/lib/motion';
import type { Project } from '@/types/project.types';

export interface ContributionCardProps {
  project: Project;
}

export function ContributionCard({ project }: ContributionCardProps) {
  return (
    <section id="contribution" style={{ padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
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
          My Role
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
            margin: '0.5rem 0 1.5rem',
          }}
        >
          My Contribution
        </h2>

        {/* Contribution card */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            position: 'relative',
            padding: '2rem 2rem 2rem 2.5rem',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.05) 100%)',
            border: '1px solid rgba(99,102,241,0.25)',
            overflow: 'hidden',
          }}
        >
          {/* Left accent bar */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '4px',
              background: 'var(--gradient-brand)',
              borderRadius: '4px 0 0 4px',
            }}
          />

          {/* Decorative glow */}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              top: '-30px',
              right: '-30px',
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse, rgba(99,102,241,0.10) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          {/* Header row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1rem',
              marginBottom: '1.25rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'var(--gradient-brand)',
                color: '#fff',
                fontSize: '1.1rem',
                flexShrink: 0,
                boxShadow: 'var(--shadow-glow)',
              }}
            >
              <FiUser />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-primary-400)',
                  marginBottom: '4px',
                }}
              >
                Role
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: 'var(--text-primary)',
                }}
              >
                {project.role}
              </div>
            </div>
          </div>

          {/* Contribution body */}
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.9375rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              margin: 0,
            }}
          >
            {project.myContribution}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
