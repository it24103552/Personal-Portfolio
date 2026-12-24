/**
 * CaseStudy/Gallery.tsx
 * ─────────────────────────────────────────────────────────────
 * Screenshots section:
 *   - 2-column grid of lazy-loaded 16:9 screenshots opening a
 *     focus-trapped accessible lightbox (Esc + arrow keys)
 *   - Falls back to 4 intentional gradient + dotted placeholder
 *     panels ("SCREENSHOT 1 / coming soon" .. 4) when none exist
 */

import { useMemo, useState } from 'react';
import type { Project } from '@/types/project.types';
import {
  CaseSection,
  CsImageIcon,
  ImageLightbox,
  PlaceholderPanel,
  type LightboxImageItem,
} from './CaseStudyPrimitives';

export interface GalleryProps {
  project: Project;
  sectionIndex?: number;
  totalSections?: number;
  embedded?: boolean;
}

const PLACEHOLDER_COUNT = 2;

export function Gallery({
  project,
  sectionIndex = 1,
  totalSections = 1,
  embedded = false,
}: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items: LightboxImageItem[] = useMemo(() => {
    if (project.screenshots && project.screenshots.length > 0) {
      return project.screenshots;
    }
    return project.images.map((src, idx) => ({
      src,
      alt: `${project.title} screenshot ${idx + 1}`,
    }));
  }, [project.images, project.screenshots, project.title]);

  const content = (
    <>
      <div className="cs-gallery-grid">
        {items.length > 0
          ? items.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                className="cs-media-btn cs-gallery-item"
                aria-label={`Enlarge ${item.alt}`}
                onClick={() => setActiveIndex(idx)}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="cs-media-img"
                />
              </button>
            ))
          : Array.from({ length: PLACEHOLDER_COUNT }, (_, idx) => (
              <PlaceholderPanel
                key={idx}
                gradientColors={project.gradientColors}
                icon={<CsImageIcon size={22} />}
                label={`SCREENSHOT ${idx + 1} / coming soon`}
              />
            ))}
      </div>

      <ImageLightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );

  if (embedded) {
    return content;
  }

  return (
    <CaseSection
      id="screenshots"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="Screenshots"
    >
      {content}
    </CaseSection>
  );
}
