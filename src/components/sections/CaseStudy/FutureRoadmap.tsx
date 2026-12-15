/**
 * CaseStudy/FutureRoadmap.tsx
 * ─────────────────────────────────────────────────────────────
 * "Future Plans" 2-column grid of glass cards with an icon tile,
 * title, description, and top-right priority tag (High bad,
 * Medium amber, Low muted).
 */

import type { FutureImprovement } from '@/types/project.types';
import { CaseSection, GlassCard } from './CaseStudyPrimitives';

const PRIORITY_LABEL: Record<NonNullable<FutureImprovement['priority']>, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export interface FutureRoadmapProps {
  improvements: FutureImprovement[];
  sectionIndex: number;
  totalSections: number;
}

export function FutureRoadmap({
  improvements,
  sectionIndex,
  totalSections,
}: FutureRoadmapProps) {
  return (
    <CaseSection
      id="roadmap"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="Future Plans"
    >
      <div className="cs-future-grid">
        {improvements.map((item) => {
          const priority = item.priority ?? 'medium';
          return (
            <GlassCard key={item.title}>
              <div className="cs-future-top">
                <span className="cs-emoji-tile" aria-hidden="true">
                  {item.icon ?? '✨'}
                </span>
                <span className={`cs-priority-tag cs-priority--${priority}`}>
                  {PRIORITY_LABEL[priority]} priority
                </span>
              </div>

              <h3 className="cs-challenge-title">{item.title}</h3>
              <p className="cs-prose">{item.description}</p>
            </GlassCard>
          );
        })}
      </div>
    </CaseSection>
  );
}
