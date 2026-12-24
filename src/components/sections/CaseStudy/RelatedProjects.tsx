/**
 * CaseStudy/RelatedProjects.tsx
 * ─────────────────────────────────────────────────────────────
 * "Related Projects" grid of glass cards linking to other
 * project case-study pages.
 */

import { Link } from 'react-router-dom';
import type { Project } from '@/types/project.types';
import { CaseSection, CsArrowRightIcon } from './CaseStudyPrimitives';

export interface RelatedProjectsProps {
  projects: Project[];
  sectionIndex?: number;
  totalSections?: number;
  standalone?: boolean;
}

export function RelatedProjects({
  projects,
  sectionIndex = 1,
  totalSections = 1,
  standalone = false,
}: RelatedProjectsProps) {
  if (projects.length === 0) return null;

  const grid = (
    <div className="cs-related-grid">
      {projects.map((rel) => {
        const [fromColor, toColor] = rel.gradientColors ?? ['#1e1b4b', '#4c1d95'];

        return (
          <Link
            key={rel.slug}
            to={`/projects/${rel.slug}`}
            className="cs-card cs-related-card"
          >
            <div
              className="cs-related-banner"
              style={{
                background: `linear-gradient(135deg, ${fromColor} 0%, ${toColor} 100%)`,
              }}
            >
              <div className="cs-placeholder-dots" aria-hidden="true" />
              <span
                className="cs-pill"
                style={{
                  position: 'relative',
                  zIndex: 1,
                  background: 'rgba(8, 11, 26, 0.68)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  color: '#f2f4ff',
                }}
              >
                {rel.categoryLabel}
              </span>
            </div>

            <div className="cs-related-body">
              <h3 className="cs-card-h3">{rel.title}</h3>
              <p className="cs-related-role">{rel.role}</p>
              <span className="cs-related-cta">
                <span>Read case study</span>
                <CsArrowRightIcon size={14} />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );

  if (standalone) {
    return (
      <section id="related" className="cs-related-block" aria-labelledby="related-heading">
        <h2 id="related-heading" className="cs-related-heading">
          Related Projects
        </h2>
        {grid}
      </section>
    );
  }

  return (
    <CaseSection
      id="related"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="Related Projects"
    >
      {grid}
    </CaseSection>
  );
}
