/**
 * CaseStudy/ContributionCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Glass card with a 4px accent left border, mono ROLE label,
 * bold role heading, and personal contribution details.
 */

import type { Project } from '@/types/project.types';
import { CaseSection, GlassCard } from './CaseStudyPrimitives';

export interface ContributionCardProps {
  project: Project;
  sectionIndex: number;
  totalSections: number;
}

export function ContributionCard({
  project,
  sectionIndex,
  totalSections,
}: ContributionCardProps) {
  if (!project.myContribution) return null;

  return (
    <CaseSection
      id="contribution"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="My Contribution"
    >
      <GlassCard className="cs-contrib-card">
        <span className="cs-contrib-label">ROLE</span>
        <h3 className="cs-contrib-role">{project.role}</h3>
        <p className="cs-prose">{project.myContribution}</p>
      </GlassCard>
    </CaseSection>
  );
}
