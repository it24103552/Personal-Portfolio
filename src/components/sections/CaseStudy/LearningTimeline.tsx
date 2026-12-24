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
  sectionIndex?: number;
  totalSections?: number;
  embedded?: boolean;
}

export function LearningTimeline({
  learnings,
  sectionIndex = 1,
  totalSections = 1,
  embedded = false,
}: LearningTimelineProps) {
  const content = (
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
  );

  if (embedded) {
    return (
      <div id="learnings" className="cs-subsection">
        <h3 className="cs-subsection-title">
          <span className="cs-subsection-dot" aria-hidden="true" />
          <span>What I Learned</span>
        </h3>
        {content}
      </div>
    );
  }

  return (
    <CaseSection
      id="learnings"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="What I Learned"
    >
      {content}
    </CaseSection>
  );
}
