/**
 * CaseStudy/LearningTimeline.tsx
 * ─────────────────────────────────────────────────────────────
 * "What I Learned" list of pointer-lit glass cards with an icon
 * tile, coloured category tag (Process amber, Technical accent,
 * Collaboration green, Management red, Design cyan), title & text.
 */

import type { LearningItem } from '@/types/project.types';
import { CaseSection, GlassCard } from './CaseStudyPrimitives';

const CATEGORY_META: Record<
  NonNullable<LearningItem['category']>,
  { label: string; emoji: string; className: string }
> = {
  process: { label: 'Process', emoji: '📋', className: 'cs-cat--process' },
  technical: { label: 'Technical', emoji: '⚙️', className: 'cs-cat--technical' },
  collaboration: { label: 'Collaboration', emoji: '🤝', className: 'cs-cat--collaboration' },
  management: { label: 'Management', emoji: '📌', className: 'cs-cat--management' },
  design: { label: 'Design', emoji: '🎨', className: 'cs-cat--design' },
};

export interface LearningTimelineProps {
  learnings: LearningItem[];
  sectionIndex: number;
  totalSections: number;
}

export function LearningTimeline({
  learnings,
  sectionIndex,
  totalSections,
}: LearningTimelineProps) {
  return (
    <CaseSection
      id="learnings"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="What I Learned"
    >
      <div className="cs-learned-list">
        {learnings.map((item) => {
          const meta = item.category
            ? CATEGORY_META[item.category]
            : CATEGORY_META.technical;

          return (
            <GlassCard key={item.title} className={`cs-learned-card ${meta.className}`}>
              <span className="cs-learned-icon" aria-hidden="true">
                {meta.emoji}
              </span>

              <div className="cs-learned-body">
                <span className="cs-cat-tag">{meta.label}</span>
                <h3 className="cs-challenge-title">{item.title}</h3>
                <p className="cs-prose">{item.description}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </CaseSection>
  );
}
