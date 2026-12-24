/**
 * SkillCategorySection.tsx — Molecule
 * ─────────────────────────────────────────────────────────────
 * Renders a single domain block (existing icon tile, domain title
 * and subtitle, thin divider, and responsive card grid).
 */

import { FiCode, FiLayout, FiServer, FiDatabase, FiTool } from 'react-icons/fi';
import { SkillCard } from '@/components/ui/SkillCard';
import type { Skill, SkillCategoryKey, SkillId } from '@/data/skills';

export interface SkillCategorySectionProps {
  categoryKey: SkillCategoryKey;
  label: string;
  subtitle: string;
  skills: Skill[];
  selectedId: SkillId;
  expandedId?: SkillId | null;
  isMobile?: boolean;
  matchingIds: ReadonlySet<SkillId>;
  onSelectSkill: (id: SkillId) => void;
  onHoverSkill: (id: SkillId | null) => void;
}

const CATEGORY_ICONS: Record<SkillCategoryKey, React.ReactElement> = {
  languages: <FiCode />,
  frontend: <FiLayout />,
  backend: <FiServer />,
  database: <FiDatabase />,
  tools: <FiTool />,
};

export function SkillCategorySection({
  categoryKey,
  label,
  subtitle,
  skills,
  selectedId,
  expandedId = null,
  isMobile = false,
  matchingIds,
  onSelectSkill,
  onHoverSkill,
}: SkillCategorySectionProps) {
  const catIcon = CATEGORY_ICONS[categoryKey];

  return (
    <div className="skills-domain-block">
      <div className="skills-domain-header">
        <div className="skills-domain-icon" aria-hidden="true">
          {catIcon}
        </div>

        <div>
          <h3 className="skills-domain-title">{label}</h3>
          <p className="skills-domain-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="skills-card-grid">
        {skills.map((skill) => (
          <SkillCard
            key={skill.id}
            id={`skill-card-${skill.id}`}
            name={skill.name}
            description={skill.description}
            iconKey={skill.iconKey}
            proficiencyLabel={skill.proficiencyLabel}
            level={skill.level}
            isSelected={selectedId === skill.id}
            isExpanded={isMobile && expandedId === skill.id}
            isMobile={isMobile}
            isDimmed={!matchingIds.has(skill.id)}
            onSelect={() => onSelectSkill(skill.id)}
            onHoverStart={() => onHoverSkill(skill.id)}
            onHoverEnd={() => onHoverSkill(null)}
          />
        ))}
      </div>
    </div>
  );
}
