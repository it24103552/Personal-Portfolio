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
  sectionIndex: number;
  totalSections: number;
}

export function TechnologySection({
  techStack,
  sectionIndex,
  totalSections,
}: TechnologySectionProps) {
  const rows = GROUP_META.map((g) => ({
    label: g.label,
    items: techStack[g.key] ?? [],
  })).filter((row) => row.items.length > 0);

  if (rows.length === 0) return null;

  return (
    <CaseSection
      id="tech-stack"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="Tech Stack"
    >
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
    </CaseSection>
  );
}
