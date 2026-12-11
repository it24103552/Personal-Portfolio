/**
 * CaseStudy/ChallengeTimeline.tsx
 * ─────────────────────────────────────────────────────────────
 * Vertical animated timeline of technical challenges.
 * Each item shows challenge title, description, and resolution.
 */

import { motion } from 'framer-motion';
import { FiAlertTriangle, FiCheckCircle } from 'react-icons/fi';
import { fadeInUp, fadeInLeft, staggerContainer } from '@/lib/motion';
import type { Challenge } from '@/types/project.types';

interface ChallengeItemProps {
  challenge: Challenge;
  index: number;
  isLast: boolean;
}

function ChallengeItem({ challenge, index, isLast }: ChallengeItemProps) {
  return (
    <motion.div
      variants={fadeInLeft}
      style={{
        display: 'flex',
        gap: '1.25rem',
        position: 'relative',
      }}
    >
      {/* Timeline rail */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        {/* Node */}
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(99,102,241,0.12)',
            border: '2px solid rgba(99,102,241,0.40)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-primary-400)',
            fontSize: '0.9rem',
            flexShrink: 0,
            zIndex: 1,
          }}
        >
          <FiAlertTriangle />
        </div>
        {/* Connector */}
        {!isLast && (
          <div
            style={{
              width: '2px',
              flexGrow: 1,
              minHeight: '24px',
              background: 'linear-gradient(to bottom, rgba(99,102,241,0.30), rgba(99,102,241,0.05))',
              marginTop: '4px',
            }}
          />
        )}
      </div>

      {/* Content card */}
      <div
        style={{
          flex: 1,
          paddingBottom: isLast ? 0 : '2rem',
        }}
      >
        {/* Number label */}
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-primary-400)',
            marginBottom: '4px',
            fontWeight: 600,
          }}
        >
          Challenge {String(index + 1).padStart(2, '0')}
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1rem',
            color: 'var(--text-primary)',
            margin: '0 0 0.75rem',
          }}
        >
          {challenge.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.75,
            margin: '0 0 0.875rem',
          }}
        >
          {challenge.description}
        </p>

        {/* Resolution */}
        {challenge.resolution && (
          <div
            style={{
              padding: '0.875rem 1rem',
              borderRadius: '10px',
              background: 'rgba(16,185,129,0.06)',
              border: '1px solid rgba(16,185,129,0.20)',
              display: 'flex',
              gap: '10px',
              alignItems: 'flex-start',
            }}
          >
            <FiCheckCircle
              size={16}
              style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }}
            />
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.875rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              <strong style={{ color: '#10b981', fontWeight: 600 }}>Resolution: </strong>
              {challenge.resolution}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export interface ChallengeTimelineProps {
  challenges: Challenge[];
}

export function ChallengeTimeline({ challenges }: ChallengeTimelineProps) {
  return (
    <section id="challenges" style={{ padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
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
            Challenges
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
            Challenges & Solutions
          </h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {challenges.map((challenge, i) => (
            <ChallengeItem
              key={challenge.title}
              challenge={challenge}
              index={i}
              isLast={i === challenges.length - 1}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
