/**
 * CaseStudy/TechnologySection.tsx
 * ─────────────────────────────────────────────────────────────
 * Single glass card with grouped tech-stack rows (group name left,
 * mono technology chips right).
 */

import type { TechStack } from '@/types/project.types';
import { CaseSection, GlassCard } from './CaseStudyPrimitives';

const GROUP_META: Array<{ key: keyof TechStack; label: string }> = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'backend', label: 'Backend' },
  { key: 'ml', label: 'Machine Learning' },
  { key: 'database', label: 'Database' },
  { key: 'libraries', label: 'Libraries' },
  { key: 'tools', label: 'Tools' },
];

export interface TechnologySectionProps {
  techStack: TechStack;
  sectionIndex?: number;
  totalSections?: number;
  embedded?: boolean;
}

export function TechnologySection({
  techStack,
  sectionIndex = 1,
  totalSections = 1,
  embedded = false,
}: TechnologySectionProps) {
  const rows = GROUP_META.map((g) => ({
    label: g.label,
    items: techStack[g.key] ?? [],
  })).filter((row) => row.items.length > 0);

  if (rows.length === 0) return null;

  const content = (
    <GlassCard>
      <div className="cs-stack-rows">
        {rows.map((row) => (
          <div key={row.label} className="cs-stack-row">
            <span className="cs-stack-group">{row.label}</span>
            <div className="cs-chip-list">
              {row.items.map((item) => (
                <span key={item} className="cs-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );

  if (embedded) {
    return (
      <div id="tech-stack" className="cs-subsection">
        <h3 className="cs-subsection-title">
          <span className="cs-subsection-dot" aria-hidden="true" />
          <span>Technology Stack</span>
        </h3>
        {content}
      </div>
    );
  }

  return (
    <CaseSection
      id="tech-stack"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="Tech Stack"
    >
      {content}
    </CaseSection>
  );
}
