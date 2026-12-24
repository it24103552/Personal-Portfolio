/**
 * CaseStudy/ContributionCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Glass card with a 4px accent left border, mono ROLE label,
 * bold role heading, and scannable bulleted personal contributions.
 */

import type { Project } from '@/types/project.types';
import { CaseSection, CsCheckCircleIcon, GlassCard } from './CaseStudyPrimitives';

export interface ContributionCardProps {
  project: Project;
  sectionIndex: number;
  totalSections: number;
}

function toContributionBullets(raw: string): string[] {
  const byLines = raw
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);

  if (byLines.length > 1) return byLines;

  // Split multi-sentence paragraph cleanly without breaking decimal/abbreviation tokens
  const sentences = raw
    .trim()
    .split(/(?<=[.!?])\s+(?=[A-Z])/)
    .map((s) => s.trim())
    .filter(Boolean);

  return sentences.length > 0 ? sentences : [raw.trim()];
}

export function ContributionCard({
  project,
  sectionIndex,
  totalSections,
}: ContributionCardProps) {
  if (!project.myContribution) return null;

  const bullets = toContributionBullets(project.myContribution);

  return (
    <CaseSection
      id="contribution"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="My Role & Contribution"
    >
      <GlassCard className="cs-contrib-card">
        <span className="cs-contrib-label">ROLE</span>
        <h3 className="cs-contrib-role">{project.role}</h3>

        {bullets.length > 1 ? (
          <ul className="cs-contrib-list">
            {bullets.map((item) => (
              <li key={item} className="cs-contrib-item">
                <CsCheckCircleIcon size={15} className="cs-contrib-check" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="cs-prose">{bullets[0]}</p>
        )}
      </GlassCard>
    </CaseSection>
  );
}
