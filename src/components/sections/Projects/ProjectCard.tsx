/**
 * ProjectCard.tsx — Molecule
 * ─────────────────────────────────────────────────────────────
 * Premium project card rendered in the Featured Projects section.
 *
 * Layout:
 *   Top    — project thumbnail (or gradient placeholder)
 *   Body   — category badge, status badge, title, description
 *   Tech   — technology badge strip (max 5, overflow indicator)
 *   Footer — View Details / GitHub / Demo buttons
 *
 * Features:
 *   ✓ Glassmorphism card surface
 *   ✓ Hover lift + glow effect
 *   ✓ Framer Motion fade-in (inherits from parent stagger)
 *   ✓ Animated technology badges
 *   ✓ Keyboard accessible links
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiGithub, FiExternalLink, FiPlay, FiArrowRight } from 'react-icons/fi';
import { TechnologyBadge } from '@/components/ui/TechnologyBadge';
import { fadeInUp } from '@/lib/motion';
import type { Project } from '@/types/project.types';

/* ── Status badge config ───────────────────────────────────── */
const STATUS_CONFIG = {
  completed:   { label: 'Completed',   color: '#34d399', bg: 'rgba(52,211,153,0.10)',  border: 'rgba(52,211,153,0.30)'  },
  'in-progress': { label: 'In Progress', color: '#fbbf24', bg: 'rgba(251,191,36,0.10)',  border: 'rgba(251,191,36,0.30)'  },
  archived:    { label: 'Archived',    color: '#94a3b8', bg: 'rgba(148,163,184,0.10)', border: 'rgba(148,163,184,0.30)' },
} as const;

/* ── Category badge colors ─────────────────────────────────── */
const CATEGORY_COLORS: Record<string, { color: string; bg: string }> = {
  fullstack: { color: '#818cf8', bg: 'rgba(99,102,241,0.12)'  },
  mobile:    { color: '#38bdf8', bg: 'rgba(56,189,248,0.12)'  },
  ml:        { color: '#a78bfa', bg: 'rgba(167,139,250,0.12)' },
  other:     { color: '#94a3b8', bg: 'rgba(148,163,184,0.12)' },
};

/* ── Thumbnail placeholder gradient ─────────────────────────── */
const PLACEHOLDER_GRADIENTS = [
  'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4c1d95 100%)',
  'linear-gradient(135deg, #0c1a2e 0%, #1e3a5f 40%, #0c4a6e 100%)',
  'linear-gradient(135deg, #1a0533 0%, #3b0764 40%, #4a1942 100%)',
  'linear-gradient(135deg, #052e16 0%, #14532d 40%, #064e3b 100%)',
  'linear-gradient(135deg, #1c0a00 0%, #431407 40%, #450a0a 100%)',
];

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const statusCfg = STATUS_CONFIG[project.status];
  const FALLBACK_CAT_COLOR = { color: '#94a3b8', bg: 'rgba(148,163,184,0.12)' };
  const catColor  = CATEGORY_COLORS[project.category] ?? FALLBACK_CAT_COLOR;
  const gradient  = PLACEHOLDER_GRADIENTS[index % PLACEHOLDER_GRADIENTS.length];

  const hasThumbnail = !!project.thumbnail;
  const hasGithub    = !!project.links.github;
  const hasDemo      = !!project.links.demo;
  const hasLive      = !!project.links.live;

  // Show max 6 tech badges; indicate overflow
  const MAX_BADGES = 6;
  const visibleTech = project.technologies.slice(0, MAX_BADGES);
  const overflowCount = project.technologies.length - MAX_BADGES;

  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      aria-label={project.title}
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '1.25rem',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        overflow: 'hidden',
        position: 'relative',
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = 'rgba(99,102,241,0.45)';
        el.style.boxShadow = '0 20px 60px rgba(99,102,241,0.20), 0 4px 16px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = 'var(--border)';
        el.style.boxShadow = 'none';
      }}
    >
      {/* ── Thumbnail ────────────────────────────────────────── */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          background: hasThumbnail ? 'transparent' : gradient,
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {hasThumbnail ? (
          <img
            src={project.thumbnail!}
            alt={`${project.title} screenshot`}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            loading="lazy"
          />
        ) : (
          /* Decorative placeholder */
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '0.5rem',
            }}
          >
            {/* Grid dot pattern */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                  'radial-gradient(circle, rgba(99,102,241,0.18) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
                maskImage:
                  'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
              }}
            />
            {/* Year label */}
            <span
              style={{
                position: 'relative',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'rgba(165,180,252,0.6)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {project.year}
            </span>
            {/* TODO placeholder notice */}
            <span
              style={{
                position: 'relative',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.62rem',
                color: 'rgba(99,102,241,0.45)',
                letterSpacing: '0.08em',
              }}
            >
              {/* TODO: Add project screenshot */}
              screenshot coming soon
            </span>
          </div>
        )}

        {/* Category badge — overlaid on image */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            display: 'inline-flex',
            alignItems: 'center',
            padding: '4px 12px',
            borderRadius: '999px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            color: catColor.color,
            background: catColor.bg,
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: `1px solid ${catColor.color}30`,
          }}
        >
          {project.categoryLabel}
        </div>

        {/* Status badge */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '4px 10px',
            borderRadius: '999px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.63rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            color: statusCfg.color,
            background: statusCfg.bg,
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: `1px solid ${statusCfg.border}`,
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: statusCfg.color,
              flexShrink: 0,
              ...(project.status === 'in-progress'
                ? { animation: 'pulse-glow 2s ease-in-out infinite' }
                : {}),
            }}
          />
          {statusCfg.label}
        </div>
      </div>

      {/* ── Card body ────────────────────────────────────────── */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          padding: 'clamp(1.25rem, 3vw, 1.5rem)',
          flexGrow: 1,
        }}
      >
        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
            margin: 0,
          }}
        >
          {project.title}
        </h3>

        {/* Meta row: role + year */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: 'var(--color-primary-400)',
              letterSpacing: '0.03em',
            }}
          >
            {project.role}
          </span>
          {project.teamSize && (
            <>
              <span style={{ color: 'var(--border-strong)', fontSize: '0.7rem' }}>·</span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--text-muted)',
                }}
              >
                Team of {project.teamSize}
              </span>
            </>
          )}
        </div>

        {/* Description */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            margin: 0,
            flexGrow: 1,
            // Clamp to 3 lines
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.shortDescription}
        </p>

        {/* Technology badges */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.375rem',
          }}
        >
          {visibleTech.map((tech) => (
            <TechnologyBadge key={tech} name={tech} />
          ))}
          {overflowCount > 0 && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '3px 10px',
                borderRadius: '999px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                fontWeight: 600,
                color: 'var(--text-muted)',
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border)',
                whiteSpace: 'nowrap',
              }}
            >
              +{overflowCount} more
            </span>
          )}
        </div>
      </div>

      {/* ── Footer: action buttons ───────────────────────────── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.625rem',
          padding: '1rem clamp(1.25rem, 3vw, 1.5rem)',
          borderTop: '1px solid var(--border)',
          flexWrap: 'wrap',
        }}
      >
        {/* View Details */}
        <Link
          to={`/projects/${project.slug}`}
          id={`project-details-${project.slug}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 16px',
            borderRadius: '8px',
            fontFamily: 'var(--font-sans)',
            fontWeight: 600,
            fontSize: '0.8rem',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            color: '#ffffff',
            textDecoration: 'none',
            transition: 'opacity 0.2s, box-shadow 0.2s',
            boxShadow: '0 2px 12px rgba(99,102,241,0.25)',
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.opacity = '0.90';
            (e.currentTarget as HTMLElement).style.boxShadow =
              '0 4px 20px rgba(99,102,241,0.45)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.opacity = '1';
            (e.currentTarget as HTMLElement).style.boxShadow =
              '0 2px 12px rgba(99,102,241,0.25)';
          }}
        >
          View Details
          <FiArrowRight size={13} />
        </Link>

        {/* GitHub */}
        {hasGithub ? (
          <a
            href={project.links.github!}
            target="_blank"
            rel="noopener noreferrer"
            id={`project-github-${project.slug}`}
            aria-label={`GitHub repository for ${project.title}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '8px 14px',
              borderRadius: '8px',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border)',
              transition: 'border-color 0.2s, color 0.2s',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.4)';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
            }}
          >
            <FiGithub size={13} />
            GitHub
          </a>
        ) : (
          /* TODO placeholder */
          <span
            title="GitHub link coming soon"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '8px 14px',
              borderRadius: '8px',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              background: 'var(--bg-tertiary)',
              border: '1px dashed var(--border)',
              opacity: 0.6,
              cursor: 'not-allowed',
              flexShrink: 0,
            }}
          >
            <FiGithub size={13} />
            GitHub
          </span>
        )}

        {/* Demo / Live */}
        {(hasDemo || hasLive) && (
          <a
            href={(project.links.demo ?? project.links.live)!}
            target="_blank"
            rel="noopener noreferrer"
            id={`project-demo-${project.slug}`}
            aria-label={`Live demo for ${project.title}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '8px 14px',
              borderRadius: '8px',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border)',
              transition: 'border-color 0.2s, color 0.2s',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.4)';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
            }}
          >
            {hasDemo ? <FiPlay size={13} /> : <FiExternalLink size={13} />}
            {hasDemo ? 'Demo' : 'Live'}
          </a>
        )}
      </div>
    </motion.article>
  );
}
