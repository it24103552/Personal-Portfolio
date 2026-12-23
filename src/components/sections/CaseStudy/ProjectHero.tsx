/**
 * CaseStudy/ProjectHero.tsx
 * ─────────────────────────────────────────────────────────────
 * Case-study Hero featuring:
 *   - Fixed 3px accent -> accent2 scroll progress bar with cyan glow
 *   - "Back to Portfolio" link -> /#projects
 *   - Two-column layout (7fr main / 5fr Recruiter summary glass card)
 *   - Meta pills, h1 title, description, tech chips, and 3 action buttons
 *     (GitHub, Live Demo primary gradient, Watch Video — aria-disabled with
 *     "Link coming soon" tooltip when no URL, zero "TODO:" text)
 *   - "At a glance" 4-tile glass strip below the hero
 */

import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { shouldShowVideoDemo } from '@/config/projectDisplayConfig';
import type { Project, ProjectStatus } from '@/types/project.types';
import {
  CsArrowLeftIcon,
  CsCalendarIcon,
  CsCheckCircleIcon,
  CsClockIcon,
  CsExternalIcon,
  CsGitIcon,
  CsPlayIcon,
  CsUsersIcon,
  GlassCard,
} from './CaseStudyPrimitives';

const STATUS_LABEL: Record<ProjectStatus, string> = {
  completed: 'Completed',
  'in-progress': 'In Progress',
  archived: 'Archived',
};

function ReadingProgressBar() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const el = document.documentElement;
      const maxScroll = el.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const schedule = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="cs-progress-bar" aria-hidden="true">
      <div ref={fillRef} className="cs-progress-fill" />
    </div>
  );
}

interface HeroLinkButtonProps {
  href: string | null | undefined;
  label: string;
  icon: React.ReactNode;
  variant: 'primary' | 'secondary';
}

function HeroLinkButton({ href, label, icon, variant }: HeroLinkButtonProps) {
  const cls = variant === 'primary' ? 'cs-btn-primary' : 'cs-btn-secondary';

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
      >
        {icon}
        <span>{label}</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-disabled="true"
      title="Link coming soon"
      className={`${cls} cs-btn-disabled`}
      onClick={(e) => e.preventDefault()}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

export interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const statusLabel = STATUS_LABEL[project.status];
  const teamLabel = project.teamSize
    ? project.teamSize === 1
      ? 'Solo project'
      : `Team of ${project.teamSize}`
    : 'Independent';

  const summaryItems =
    project.recruiterSummary && project.recruiterSummary.length > 0
      ? project.recruiterSummary
      : project.features.slice(0, 3);

  const demonstratedSkills =
    project.skillsDemonstrated && project.skillsDemonstrated.length > 0
      ? project.skillsDemonstrated
      : project.technologies.slice(0, 5);

  return (
    <>
      <ReadingProgressBar />

      <header className="cs-hero">
        <div className="cs-container">
          <Link to="/#projects" id="case-study-back-link" className="cs-back-link">
            <CsArrowLeftIcon size={15} />
            <span>Back to Portfolio</span>
          </Link>

          <div className="cs-hero-grid">
            {/* Left column (7fr) */}
            <div className="cs-hero-left">
              <div className="cs-meta-row">
                <span className="cs-pill cs-pill--type">{project.categoryLabel}</span>
                <span className={`cs-pill cs-pill--${project.status}`}>
                  <span className="cs-status-dot" aria-hidden="true" />
                  <span>{statusLabel}</span>
                </span>
                <span className="cs-meta-item">
                  <CsCalendarIcon size={14} />
                  <span>{project.year}</span>
                </span>
                {project.teamSize ? (
                  <span className="cs-meta-item">
                    <CsUsersIcon size={14} />
                    <span>{teamLabel}</span>
                  </span>
                ) : null}
                {project.duration ? (
                  <span className="cs-meta-item">
                    <CsClockIcon size={14} />
                    <span>{project.duration}</span>
                  </span>
                ) : null}
              </div>

              <h1 className="cs-hero-title">{project.title}</h1>

              <p className="cs-hero-desc">{project.shortDescription}</p>

              <div className="cs-chip-list" aria-label="Technologies used">
                {project.technologies.map((tech) => (
                  <span key={tech} className="cs-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="cs-hero-actions">
                <HeroLinkButton
                  href={project.links.github}
                  label="GitHub"
                  icon={<CsGitIcon size={16} />}
                  variant="secondary"
                />
                <HeroLinkButton
                  href={project.links.live}
                  label="Live Demo"
                  icon={<CsExternalIcon size={15} />}
                  variant="primary"
                />
                {shouldShowVideoDemo(project.links.demo) && (
                  <HeroLinkButton
                    href={project.links.demo}
                    label="Watch Video"
                    icon={<CsPlayIcon size={15} />}
                    variant="secondary"
                  />
                )}
              </div>
            </div>

            {/* Right column (5fr): Recruiter Summary glass card */}
            <GlassCard>
              <h2 className="cs-recruiter-title">Recruiter summary</h2>
              <ul className="cs-recruiter-list">
                {summaryItems.map((bullet) => (
                  <li key={bullet} className="cs-recruiter-item">
                    <CsCheckCircleIcon size={16} className="cs-recruiter-check" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <p className="cs-recruiter-skills-label">Skills demonstrated</p>
              <div className="cs-chip-list">
                {demonstratedSkills.map((skill) => (
                  <span key={skill} className="cs-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* "At a glance" 4-tile strip */}
          <div className="cs-glance-grid" aria-label="Project at a glance">
            <GlassCard className="cs-glance-tile">
              <span className="cs-glance-label">My role</span>
              <span className="cs-glance-value">{project.role}</span>
            </GlassCard>

            <GlassCard className="cs-glance-tile">
              <span className="cs-glance-label">Team</span>
              <span className="cs-glance-value">{teamLabel}</span>
            </GlassCard>

            <GlassCard className="cs-glance-tile">
              <span className="cs-glance-label">Duration</span>
              <span className="cs-glance-value">{project.duration ?? '—'}</span>
            </GlassCard>

            <GlassCard className="cs-glance-tile">
              <span className="cs-glance-label">Status &amp; year</span>
              <span className="cs-glance-value">
                {statusLabel} · {project.year}
              </span>
            </GlassCard>
          </div>
        </div>
      </header>
    </>
  );
}
