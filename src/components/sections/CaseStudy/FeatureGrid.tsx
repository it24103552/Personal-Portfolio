/**
 * CaseStudy/FeatureGrid.tsx
 * ─────────────────────────────────────────────────────────────
 * Responsive 3-column (2 tablet, 1 mobile) grid of numbered
 * feature cards (01..06+), each number tile in a distinct accent.
 */

import type React from 'react';
import { CaseSection, GlassCard } from './CaseStudyPrimitives';

const NUMBER_ACCENTS = [
  'var(--cs-accent)',
  'var(--cs-accent2)',
  'var(--cs-green)',
  'var(--cs-amber)',
  'var(--cs-bad)',
  'var(--cs-accent)',
];

export interface FeatureGridProps {
  features: string[];
  sectionIndex: number;
  totalSections: number;
}

export function FeatureGrid({
  features,
  sectionIndex,
  totalSections,
}: FeatureGridProps) {
  return (
    <CaseSection
      id="features"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="Key Features"
    >
      <div className="cs-features-grid">
        {features.map((feature, idx) => {
          const color = NUMBER_ACCENTS[idx % NUMBER_ACCENTS.length];
          return (
            <GlassCard key={feature} className="cs-feature-card">
              <span
                className="cs-feature-num"
                style={{ '--feat-color': color } as React.CSSProperties}
                aria-hidden="true"
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="cs-feature-text">{feature}</p>
            </GlassCard>
          );
        })}
      </div>
    </CaseSection>
  );
}
