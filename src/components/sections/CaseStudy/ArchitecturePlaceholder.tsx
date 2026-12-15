/**
 * CaseStudy/ArchitecturePlaceholder.tsx
 * ─────────────────────────────────────────────────────────────
 * Software Architecture section:
 *   - If `project.architecture?.image` is provided, renders it
 *     as a lazy-loaded clickable image opening the full-size lightbox.
 *   - Otherwise renders the interactive 300px ArchitectureDiagram
 *     canvas with screen-reader layer list and caption.
 */

import { useState } from 'react';
import type { Project } from '@/types/project.types';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { CaseSection, ImageLightbox } from './CaseStudyPrimitives';

export interface ArchitectureSectionProps {
  project: Project;
  sectionIndex: number;
  totalSections: number;
}

export function ArchitecturePlaceholder({
  project,
  sectionIndex,
  totalSections,
}: ArchitectureSectionProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const archImage = project.architecture?.image ?? null;

  return (
    <CaseSection
      id="architecture"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="Software Architecture"
    >
      {archImage ? (
        <>
          <button
            type="button"
            className="cs-media-btn"
            aria-label={`View full-size architecture diagram for ${project.title}`}
            onClick={() => setLightboxOpen(true)}
          >
            <img
              src={archImage}
              alt={`${project.title} software architecture diagram`}
              loading="lazy"
              decoding="async"
              className="cs-media-img"
            />
          </button>

          <ImageLightbox
            items={[
              {
                src: archImage,
                alt: `${project.title} software architecture diagram`,
              },
            ]}
            activeIndex={lightboxOpen ? 0 : null}
            onClose={() => setLightboxOpen(false)}
            onChangeIndex={() => {}}
          />
        </>
      ) : (
        <ArchitectureDiagram project={project} />
      )}
    </CaseSection>
  );
}
