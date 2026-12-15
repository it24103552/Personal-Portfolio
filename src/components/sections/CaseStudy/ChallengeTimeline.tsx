/**
 * CaseStudy/ChallengeTimeline.tsx
 * ─────────────────────────────────────────────────────────────
 * Vertical timeline (2px spine, 50px numbered nodes) showing
 * CHALLENGE 01..N, title, problem text, and green "Resolution:"
 * box (or dashed muted "Resolution to be added." box if missing).
 */

import type { Challenge } from '@/types/project.types';
import { CaseSection, GlassCard } from './CaseStudyPrimitives';

export interface ChallengeTimelineProps {
  challenges: Challenge[];
  sectionIndex: number;
  totalSections: number;
}

export function ChallengeTimeline({
  challenges,
  sectionIndex,
  totalSections,
}: ChallengeTimelineProps) {
  return (
    <CaseSection
      id="challenges"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="Challenges and Solutions"
    >
      <div className="cs-challenges">
        <div className="cs-challenges-spine" aria-hidden="true" />

        {challenges.map((challenge, idx) => {
          const num = String(idx + 1).padStart(2, '0');
          return (
            <div key={challenge.title} className="cs-challenge-row">
              <div className="cs-challenge-node" aria-hidden="true">
                {num}
              </div>

              <GlassCard>
                <span className="cs-challenge-label">CHALLENGE {num}</span>
                <h3 className="cs-challenge-title">{challenge.title}</h3>
                <p className="cs-prose">{challenge.description}</p>

                {challenge.resolution ? (
                  <div className="cs-resolution">
                    <span className="cs-resolution-prefix">Resolution:</span>
                    <span>{challenge.resolution}</span>
                  </div>
                ) : (
                  <div className="cs-resolution--missing">
                    Resolution to be added.
                  </div>
                )}
              </GlassCard>
            </div>
          );
        })}
      </div>
    </CaseSection>
  );
}
