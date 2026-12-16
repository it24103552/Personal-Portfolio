/**
 * ProjectCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Featured Project glass card linking directly to `/projects/:slug`:
 *   - Whole card navigates to the dedicated case-study page
 *   - "View Details" is a real router <Link> to `/projects/:slug`
 *   - Preserved 16:9 placeholder banner (replaceable by project.image)
 *   - Tech chips filter the grid without navigating (stopPropagation)
 *   - GitHub link opens in a new tab or renders as aria-disabled
 */

import type React from 'react';
import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Project } from '@/types/project.types';
import { ProjectBanner } from './ProjectBanner';
import { ArrowRightIcon, GitIcon, PeopleIcon } from './ProjectIcons';

export interface ProjectCardProps {
  project: Project;
  index: number;
  onSelectTech: (tech: string) => void;
}

const MAX_VISIBLE_TECH = 4;

export function ProjectCard({
  project,
  index,
  onSelectTech,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const detailPath = `/projects/${project.slug}`;
  const visibleTech = project.technologies.slice(0, MAX_VISIBLE_TECH);
  const overflowCount = Math.max(0, project.technologies.length - MAX_VISIBLE_TECH);
  const githubUrl = project.links.github ?? null;

  const handleCardClick = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, a')) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    void navigate(detailPath);
  };

  return (
    <article
      ref={cardRef}
      className="proj-card"
      style={{ '--card-delay': `${index * 70}ms` } as React.CSSProperties}
      aria-label={project.title}
      onClick={handleCardClick}
    >
      {/* Preserved 16:9 placeholder banner (replaceable by optional image) */}
      <ProjectBanner project={project} index={index} />

      {/* Card Body (24px padding) */}
      <div className="proj-card-body">
        <h3 className="proj-card-title">
          <Link to={detailPath} className="proj-card-title-link">
            {project.title}
          </Link>
        </h3>

        {/* Who row: bold accent role in Manrope + muted Team of N */}
        <div className="proj-who-row">
          <span className="proj-role">{project.role}</span>
          {project.teamSize ? (
            <span className="proj-team">
              <PeopleIcon size={15} />
              <span>Team of {project.teamSize}</span>
            </span>
          ) : null}
        </div>

        {/* 3-line clamped description */}
        <p className="proj-card-desc">{project.shortDescription}</p>

        {/* Technology chips: first 4 clickable filter buttons + dashed "+N more" */}
        <div className="proj-tech-list" aria-label="Technologies">
          {visibleTech.map((tech) => (
            <button
              key={tech}
              type="button"
              className="proj-tech-chip"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTech(tech);
              }}
              title={`Filter projects using ${tech}`}
            >
              {tech}
            </button>
          ))}

          {overflowCount > 0 && (
            <Link
              to={`${detailPath}#tech-stack`}
              className="proj-tech-chip proj-tech-chip--more"
              onClick={(e) => e.stopPropagation()}
              aria-label={`View ${overflowCount} more technologies on the case study page`}
            >
              +{overflowCount} more
            </Link>
          )}
        </div>

        {/* Bottom-pinned action row */}
        <div className="proj-card-actions">
          <Link
            to={detailPath}
            id={`project-details-${project.slug}`}
            className="proj-btn-primary"
          >
            <span>View Details</span>
            <ArrowRightIcon size={15} />
          </Link>

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              id={`project-github-${project.slug}`}
              className="proj-btn-secondary"
              aria-label={`GitHub repository for ${project.title}`}
              onClick={(e) => e.stopPropagation()}
            >
              <GitIcon size={15} />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              id={`project-github-${project.slug}`}
              aria-disabled="true"
              title="Repository link coming soon"
              className="proj-btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <GitIcon size={15} />
              <span>GitHub</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
