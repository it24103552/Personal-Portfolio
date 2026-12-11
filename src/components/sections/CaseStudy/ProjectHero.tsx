/**
 * CaseStudy/ProjectHero.tsx
 * ─────────────────────────────────────────────────────────────
 * Full-width hero banner for project case study pages.
 *
 * Features:
 *  - Reading progress indicator bar at top
 *  - Project thumbnail with gradient fallback
 *  - Title, category, status badge, year
 *  - Technology stack pills
 *  - Action buttons (GitHub, Live, Demo, Back)
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiGithub, FiExternalLink, FiPlay,
  FiArrowLeft, FiCalendar, FiUsers, FiClock,
} from 'react-icons/fi';
import type { Project } from '@/types/project.types';
import { fadeInUp, fadeInDown, staggerContainer } from '@/lib/motion';

/* ── Reading progress bar ───────────────────────────────────── */
function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement;
      const scrollTop = el.scrollTop || document.body.scrollTop;
      const scrollHeight = el.scrollHeight - el.clientHeight;
      setProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        zIndex: 9999,
        background: 'var(--border)',
      }}
    >
      <motion.div
        style={{
          height: '100%',
          background: 'var(--gradient-brand)',
          width: `${progress}%`,
          transformOrigin: 'left',
          boxShadow: '0 0 8px rgba(99,102,241,0.6)',
        }}
        transition={{ duration: 0 }}
      />
    </div>
  );
}

/* ── Status badge colors ────────────────────────────────────── */
const STATUS_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  completed:   { bg: 'rgba(16,185,129,0.12)', color: '#10b981', label: 'Completed'    },
  'in-progress': { bg: 'rgba(245,158,11,0.12)',  color: '#f59e0b', label: 'In Progress' },
  archived:    { bg: 'rgba(100,116,139,0.12)', color: '#64748b', label: 'Archived'    },
};

/* ── ActionButton ───────────────────────────────────────────── */
interface ActionButtonProps {
  href: string | null | undefined;
  icon: React.ReactNode;
  label: string;
  todoLabel: string;
  variant?: 'primary' | 'secondary';
}

function ActionButton({ href, icon, label, todoLabel, variant = 'secondary' }: ActionButtonProps) {
  const isPrimary = variant === 'primary';
  const isTodo = !href;

  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 20px',
    borderRadius: '10px',
    fontSize: '0.875rem',
    fontFamily: 'var(--font-sans)',
    fontWeight: 600,
    cursor: isTodo ? 'default' : 'pointer',
    textDecoration: 'none',
    border: '1px solid',
    transition: 'all 0.2s ease',
    opacity: isTodo ? 0.55 : 1,
    ...(isPrimary && !isTodo
      ? {
          background: 'var(--gradient-brand)',
          borderColor: 'transparent',
          color: '#fff',
        }
      : {
          background: 'var(--glass-bg)',
          borderColor: 'var(--border)',
          color: 'var(--text-secondary)',
          backdropFilter: 'blur(8px)',
        }),
  };

  const content = (
    <>
      {icon}
      <span>{isTodo ? todoLabel : label}</span>
    </>
  );

  if (isTodo) {
    return <span style={style}>{content}</span>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={style}
      onMouseEnter={(e) => {
        if (!isTodo) {
          (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
          (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-md)';
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      {content}
    </a>
  );
}

/* ── TechPill ───────────────────────────────────────────────── */
function TechPill({ label }: { label: string }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '4px 12px',
        borderRadius: '999px',
        fontSize: '0.75rem',
        fontFamily: 'var(--font-mono)',
        fontWeight: 500,
        background: 'rgba(99,102,241,0.10)',
        border: '1px solid rgba(99,102,241,0.25)',
        color: 'var(--color-primary-400)',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  );
}

/* ── Meta chip ──────────────────────────────────────────────── */
function MetaChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '0.8rem',
        fontFamily: 'var(--font-sans)',
        color: 'var(--text-muted)',
      }}
    >
      {icon}
      {label}
    </span>
  );
}

/* ── Main component ─────────────────────────────────────────── */
export interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const statusStyle = STATUS_STYLES[project.status] ?? {
    bg: 'rgba(100,116,139,0.12)',
    color: '#64748b',
    label: 'Archived',
  };

  return (
    <>
      <ReadingProgressBar />

      {/* Hero wrapper */}
      <section
        style={{
          position: 'relative',
          paddingTop: 'clamp(5rem, 10vw, 8rem)',
          paddingBottom: 'clamp(3rem, 6vw, 5rem)',
          paddingLeft: 'clamp(1.25rem, 5vw, 4rem)',
          paddingRight: 'clamp(1.25rem, 5vw, 4rem)',
          background: 'var(--bg)',
          overflow: 'hidden',
        }}
      >
        {/* Background decoration */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: '-10%',
            right: '-5%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(99,102,241,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden
          style={{
            position: 'absolute',
            bottom: '0',
            left: '-10%',
            width: '500px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(139,92,246,0.05) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>

          {/* Back link */}
          <motion.div
            variants={fadeInDown}
            initial="hidden"
            animate="visible"
            style={{ marginBottom: '2rem' }}
          >
            <Link
              to="/#projects"
              id="case-study-back-link"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.85rem',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                color: 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = 'var(--color-primary-400)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
              }}
            >
              <FiArrowLeft size={14} />
              Back to Portfolio
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Category + Status + Year row */}
            <motion.div
              variants={fadeInUp}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '1.25rem',
              }}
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
                {project.categoryLabel}
              </span>

              <span style={{ color: 'var(--border-strong)', fontSize: '0.75rem' }}>·</span>

              {/* Status badge */}
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '3px 10px',
                  borderRadius: '999px',
                  fontSize: '0.72rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  background: statusStyle.bg,
                  color: statusStyle.color,
                  border: `1px solid ${statusStyle.color}30`,
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: statusStyle.color,
                    animation: project.status === 'in-progress' ? 'pulse-glow 2s ease-in-out infinite' : 'none',
                  }}
                />
                {statusStyle.label}
              </span>

              <span style={{ color: 'var(--border-strong)', fontSize: '0.75rem' }}>·</span>

              <MetaChip icon={<FiCalendar size={12} />} label={String(project.year)} />

              {project.teamSize && (
                <>
                  <span style={{ color: 'var(--border-strong)', fontSize: '0.75rem' }}>·</span>
                  <MetaChip
                    icon={<FiUsers size={12} />}
                    label={`${project.teamSize} ${project.teamSize === 1 ? 'person' : 'people'}`}
                  />
                </>
              )}

              {project.duration && (
                <>
                  <span style={{ color: 'var(--border-strong)', fontSize: '0.75rem' }}>·</span>
                  <MetaChip icon={<FiClock size={12} />} label={project.duration} />
                </>
              )}
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeInUp}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                color: 'var(--text-primary)',
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                margin: '0 0 1.25rem',
              }}
            >
              {project.title}
            </motion.h1>

            {/* Short description */}
            <motion.p
              variants={fadeInUp}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1rem, 2vw, 1.125rem)',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                margin: '0 0 2rem',
                maxWidth: '700px',
              }}
            >
              {project.shortDescription}
            </motion.p>

            {/* Tech pills */}
            <motion.div
              variants={fadeInUp}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '2rem',
              }}
            >
              {project.technologies.map((tech) => (
                <TechPill key={tech} label={tech} />
              ))}
            </motion.div>

            {/* Action buttons */}
            <motion.div
              variants={fadeInUp}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <ActionButton
                href={project.links.github}
                icon={<FiGithub size={15} />}
                label="GitHub"
                todoLabel="GitHub Coming Soon"
                variant="secondary"
              />
              <ActionButton
                href={project.links.live}
                icon={<FiExternalLink size={15} />}
                label="Live Demo"
                todoLabel="Live Demo Coming Soon"
                variant="secondary"
              />
              <ActionButton
                href={project.links.demo}
                icon={<FiPlay size={15} />}
                label="Watch Demo"
                todoLabel="Demo Video Coming Soon"
                variant="secondary"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
