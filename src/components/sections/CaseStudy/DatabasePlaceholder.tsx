/**
 * CaseStudy/DatabasePlaceholder.tsx
 * ─────────────────────────────────────────────────────────────
 * Database Design section:
 *   - Renders `project.database?.image` (clickable lightbox) when set
 *   - Otherwise renders an intentional gradient + dotted placeholder
 *   - Displays "Core entities in my module" pills when entities exist
 */

import { useState } from 'react';
import type { Project } from '@/types/project.types';
import {
  CaseSection,
  CsDatabaseIcon,
  ImageLightbox,
  PlaceholderPanel,
} from './CaseStudyPrimitives';

export interface DatabaseSectionProps {
  project: Project;
  sectionIndex?: number;
  totalSections?: number;
  embedded?: boolean;
}

export function DatabasePlaceholder({
  project,
  sectionIndex = 1,
  totalSections = 1,
  embedded = false,
}: DatabaseSectionProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dbImage = project.database?.image ?? null;
  const entities = project.database?.entities ?? [];

  const content = (
    <>
      {dbImage ? (
        <>
          <button
            type="button"
            className="cs-media-btn"
            aria-label={`View full-size ER diagram for ${project.title}`}
            onClick={() => setLightboxOpen(true)}
          >
            <img
              src={dbImage}
              alt={`${project.title} database ER diagram`}
              loading="lazy"
              decoding="async"
              className="cs-media-img"
            />
          </button>
          <ImageLightbox
            items={[
              {
                src: dbImage,
                alt: `${project.title} database ER diagram`,
              },
            ]}
            activeIndex={lightboxOpen ? 0 : null}
            onClose={() => setLightboxOpen(false)}
            onChangeIndex={() => {}}
          />
        </>
      ) : (
        <PlaceholderPanel
          gradientColors={project.gradientColors}
          icon={<CsDatabaseIcon size={22} />}
          label="ER DIAGRAM / coming soon"
          tall
        />
      )}

      {entities.length > 0 && (
        <div className="cs-db-entities">
          <p className="cs-db-entities-label">Core entities</p>
          <div className="cs-chip-list">
            {entities.map((entity) => (
              <span key={entity} className="cs-chip">
                {entity}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );

  if (embedded) {
    return (
      <div id="database" className="cs-subsection">
        <h3 className="cs-subsection-title">
          <span className="cs-subsection-dot" aria-hidden="true" />
          <span>Database Design</span>
        </h3>
        {content}
      </div>
    );
  }

  return (
    <CaseSection
      id="database"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="Database Design"
    >
      {content}
    </CaseSection>
  );
}
