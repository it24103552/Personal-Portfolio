/**
 * CaseStudy/RelatedProjects.tsx
 * ─────────────────────────────────────────────────────────────
 * Three related project cards at the bottom of each case study.
 * Links to the related project's /projects/:slug page.
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { staggerContainerSlow, scaleInUp, fadeInUp } from '@/lib/motion';
import type { Project } from '@/types/project.types';

const STATUS_COLORS: Record<string, { color: string; label: string }> = {
  completed:     { color: '#10b981', label: 'Completed'    },
  'in-progress': { color: '#f59e0b', label: 'In Progress'  },
  archived:      { color: '#64748b', label: 'Archived'     },
};

const CATEGORY_COLORS: Record<string, { color: string; bg: string }> = {
  fullstack: { color: '#818cf8', bg: 'rgba(99,102,241,0.10)'  },
  mobile:    { color: '#38bdf8', bg: 'rgba(14,165,233,0.10)'  },
  ml:        { color: '#34d399', bg: 'rgba(16,185,129,0.10)'  },
  other:     { color: '#94a3b8', bg: 'rgba(100,116,139,0.10)' },
};

interface RelatedCardProps {
  project: Project;
}

function RelatedCard({ project }: RelatedCardProps) {
  const statusStyle = STATUS_COLORS[project.status] ?? {
    color: '#64748b',
    label: 'Archived',
  };
  const catStyle = CATEGORY_COLORS[project.category] ?? {
    color: '#94a3b8',
    bg: 'rgba(100,116,139,0.10)',
  };

  return (
    <motion.div
      variants={scaleInUp}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      style={{ height: '100%' }}
    >
      <Link
        to={`/projects/${project.slug}`}
        id={`related-project-${project.slug}`}
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          padding: '1.5rem',
          borderRadius: '20px',
          background: 'var(--glass-bg)',
          border: '1px solid var(--border)',
          backdropFilter: 'blur(12px)',
          textDecoration: 'none',
          cursor: 'pointer',
          transition: 'border-color 0.25s, box-shadow 0.25s',
          gap: '1rem',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.40)';
          (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-glow)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
          (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        }}
      >
        {/* Category + status */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <span
            style={{
              padding: '3px 10px',
              borderRadius: '6px',
              fontSize: '0.65rem',
              fontFamily: 'var(--font-mono)',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              background: catStyle.bg,
              color: catStyle.color,
              border: `1px solid ${catStyle.color}30`,
            }}
          >
            {project.categoryLabel}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.65rem',
              fontFamily: 'var(--font-mono)',
              color: statusStyle.color,
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: statusStyle.color,
                flexShrink: 0,
              }}
            />
            {statusStyle.label}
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
            lineHeight: 1.4,
            flexGrow: 1,
          }}
        >
          {project.title}
        </h3>

        {/* Short description */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.8375rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.65,
            margin: 0,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.shortDescription}
        </p>

        {/* Year + View link */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--border)',
            paddingTop: '0.875rem',
            marginTop: 'auto',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
            }}
          >
            {project.year}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.8rem',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              color: 'var(--color-primary-400)',
            }}
          >
            View case study <FiArrowRight size={13} />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export interface RelatedProjectsProps {
  projects: Project[];
}

export function RelatedProjects({ projects }: RelatedProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <section
      id="related"
      style={{
        padding: 'clamp(3rem, 6vw, 5rem) 0',
        borderTop: '1px solid var(--border)',
      }}
    >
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
            More Projects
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
            Related Projects
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1rem',
            alignItems: 'stretch',
          }}
        >
          {projects.slice(0, 3).map((p) => (
            <RelatedCard key={p.slug} project={p} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
