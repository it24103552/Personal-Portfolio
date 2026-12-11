/**
 * Projects.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * Featured Projects section rendered on the HomePage.
 *
 * Architecture:
 *   Projects.tsx       — section wrapper + filter state + card grid
 *   ProjectCard        — individual project card molecule
 *   ProjectFilters     — filter tab bar molecule
 *   TechnologyBadge    — tech pill atom
 *
 * Data: src/data/projects.ts  (single source of truth)
 * Types: src/types/project.types.ts
 *
 * Filtering: client-side, data-driven, zero hard-coded categories.
 * Cards animate in/out via AnimatePresence when filter changes.
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from './ProjectCard';
import { ProjectFilters } from './ProjectFilters';
import { projects, filterOptions } from '@/data/projects';
import { SECTION_IDS } from '@/constants';
import { staggerContainer, fadeInUp } from '@/lib/motion';
import type { FilterKey } from '@/types/project.types';

/* ── Mesh background ───────────────────────────────────────── */
function ProjectsMeshBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Top-left glow */}
      <div
        style={{
          position: 'absolute',
          top: '-8%',
          left: '-8%',
          width: '55vw',
          height: '55vw',
          maxWidth: '700px',
          maxHeight: '700px',
          background:
            'radial-gradient(circle, rgba(99,102,241,0.10) 0%, rgba(139,92,246,0.05) 50%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(70px)',
        }}
      />
      {/* Bottom-right glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          right: '-5%',
          width: '45vw',
          height: '45vw',
          maxWidth: '580px',
          maxHeight: '580px',
          background:
            'radial-gradient(circle, rgba(139,92,246,0.09) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
        }}
      />
    </div>
  );
}

/* ── Empty state (no projects match filter) ────────────────── */
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
      style={{
        gridColumn: '1 / -1',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem',
        textAlign: 'center',
        gap: '1rem',
      }}
    >
      <span
        style={{
          fontSize: '2.5rem',
          lineHeight: 1,
          userSelect: 'none',
        }}
      >
        🔍
      </span>
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '1rem',
          color: 'var(--text-secondary)',
          margin: 0,
        }}
      >
        No projects found for this filter.
      </p>
    </motion.div>
  );
}

/* ── Main Projects section ─────────────────────────────────── */
export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all')         return projects.filter((p) => p.featured);
    if (activeFilter === 'in-progress') return projects.filter((p) => p.status === 'in-progress');
    return projects.filter((p) => p.featured && p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id={SECTION_IDS.projects}
      aria-labelledby="projects-heading"
      style={{
        position: 'relative',
        background: 'var(--bg)',
        paddingBlock: 'clamp(4rem, 8vw, 8rem)',
        overflow: 'hidden',
      }}
    >
      <ProjectsMeshBackground />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '80rem',
          marginInline: 'auto',
          paddingInline: 'clamp(1.25rem, 5vw, 6rem)',
        }}
      >
        {/* Section heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeading
              overline="What I've Built"
              title={
                <>
                  Featured{' '}
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Projects
                  </span>
                </>
              }
              description="A collection of academic and personal projects that demonstrate my experience in full-stack development, mobile applications, software engineering, and machine learning."
              id="projects-heading"
            />
          </motion.div>

          {/* Filter bar */}
          <motion.div variants={fadeInUp}>
            <ProjectFilters
              options={filterOptions}
              active={activeFilter}
              onChange={setActiveFilter}
            />
          </motion.div>
        </motion.div>

        {/* Card grid with AnimatePresence for filter transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
            variants={staggerContainer}
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fill, minmax(min(100%, 360px), 1fr))',
              gap: 'clamp(1.25rem, 3vw, 2rem)',
            }}
          >
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, i) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={i}
                />
              ))
            ) : (
              <EmptyState />
            )}
          </motion.div>
        </AnimatePresence>

        {/* "View All Projects" teaser (shown if > 0 projects are hidden by filter) */}
        {activeFilter === 'all' && projects.length > filteredProjects.length && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginTop: 'clamp(2rem, 4vw, 3rem)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.05em',
              }}
            >
              More projects coming soon
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
