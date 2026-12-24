/**
 * CaseStudy/ProjectOverview.tsx
 * ─────────────────────────────────────────────────────────────
 * Three pointer-lit glass cards: "The Problem" & "Who It's For"
 * side by side, plus "Why It Was Built" spanning full width.
 */

import type { ProjectOverviewData } from '@/types/project.types';
import { CaseSection, GlassCard } from './CaseStudyPrimitives';

export interface ProjectOverviewProps {
  overview: ProjectOverviewData;
  sectionIndex: number;
  totalSections: number;
}

export function ProjectOverview({
  overview,
  sectionIndex,
  totalSections,
}: ProjectOverviewProps) {
  return (
    <CaseSection
      id="overview"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="Project Overview"
    >
      <div className="cs-overview-grid">
        <GlassCard>
          <div className="cs-overview-head">
            <span className="cs-emoji-tile" aria-hidden="true">
              🎯
            </span>
            <h3 className="cs-card-h3">The Problem</h3>
          </div>
          <p className="cs-prose">{overview.problem}</p>
        </GlassCard>

        <GlassCard>
          <div className="cs-overview-head">
            <span className="cs-emoji-tile" aria-hidden="true">
              👥
            </span>
            <h3 className="cs-card-h3">Who It’s For</h3>
          </div>
          <p className="cs-prose">{overview.audience}</p>
        </GlassCard>

        <GlassCard className="cs-overview-full">
          <div className="cs-overview-head">
            <span className="cs-emoji-tile" aria-hidden="true">
              💡
            </span>
            <h3 className="cs-card-h3">Why It Was Built</h3>
          </div>
          <p className="cs-prose">{overview.rationale}</p>
        </GlassCard>
      </div>
    </CaseSection>
  );
}
