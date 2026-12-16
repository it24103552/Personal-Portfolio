/**
 * ProjectBanner.tsx
 * ─────────────────────────────────────────────────────────────
 * Preserved 16:9 gradient placeholder banner with dotted texture,
 * top-left type pill, top-right status pill, centered mono year
 * and "screenshot coming soon". Automatically renders a real
 * screenshot image whenever `project.image` or `project.thumbnail`
 * is provided.
 */

import type { Project, ProjectStatus } from '@/types/project.types';

const FALLBACK_GRADIENTS: Array<[string, string]> = [
  ['#1e1b4b', '#4c1d95'],
  ['#0c1a2e', '#0c4a6e'],
  ['#1a0533', '#4a1942'],
  ['#052e16', '#064e3b'],
  ['#1c0a00', '#450a0a'],
];

const STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: 'Completed',
  'in-progress': 'In Progress',
  archived: 'Archived',
};

export interface ProjectBannerProps {
  project: Project;
  index?: number;
}

export function ProjectBanner({ project, index = 0 }: ProjectBannerProps) {
  const imageSrc = project.image ?? project.thumbnail;
  const fallback = FALLBACK_GRADIENTS[index % FALLBACK_GRADIENTS.length] ?? [
    '#1e1b4b',
    '#4c1d95',
  ];
  const [fromColor, toColor] = project.gradientColors ?? fallback;
  const statusLabel = STATUS_LABELS[project.status];
  const isInProgress = project.status === 'in-progress';

  return (
    <div
      className="proj-banner"
      style={{
        background: imageSrc
          ? undefined
          : `linear-gradient(135deg, ${fromColor} 0%, ${toColor} 100%)`,
      }}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={`${project.title} screenshot`}
          className="proj-banner-img"
          loading="lazy"
        />
      ) : (
        <>
          <div className="proj-banner-dots" aria-hidden="true" />
          <div className="proj-banner-placeholder">
            <span className="proj-banner-year">{project.year}</span>
            <span className="proj-banner-caption">screenshot coming soon</span>
          </div>
        </>
      )}

      {/* Top row: Type pill (left) + Status pill (right) */}
      <div className="proj-banner-top">
        <span className="proj-banner-pill">{project.categoryLabel}</span>

        <span className={`proj-banner-pill proj-banner-pill--${project.status}`}>
          <span
            className={`proj-banner-dot${isInProgress ? ' proj-banner-dot--blink' : ''}`}
            aria-hidden="true"
          />
          <span>{statusLabel}</span>
        </span>
      </div>
    </div>
  );
}
