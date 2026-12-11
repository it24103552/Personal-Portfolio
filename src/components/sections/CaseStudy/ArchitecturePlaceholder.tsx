/**
 * CaseStudy/ArchitecturePlaceholder.tsx
 * ─────────────────────────────────────────────────────────────
 * Placeholder card for the software architecture diagram.
 * Displays a TODO indicator until the diagram is added.
 */

import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/motion';

export function ArchitecturePlaceholder() {
  return (
    <section id="architecture" style={{ padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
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
          Architecture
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
          Software Architecture
        </h2>

        {/* Placeholder area */}
        <div
          style={{
            width: '100%',
            minHeight: '280px',
            borderRadius: '20px',
            border: '2px dashed var(--border-strong)',
            background: 'var(--bg-secondary)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            padding: '3rem',
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '16px',
              background: 'rgba(99,102,241,0.08)',
              border: '1px solid rgba(99,102,241,0.20)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.75rem',
            }}
          >
            🏗️
          </div>
          <div style={{ textAlign: 'center' }}>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: 'var(--color-primary-400)',
                fontWeight: 600,
                letterSpacing: '0.05em',
                margin: '0 0 4px',
              }}
            >
              COMING SOON
            </p>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                margin: 0,
              }}
            >
              Architecture Diagram — coming soon
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
