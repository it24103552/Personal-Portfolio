/**
 * SkillDetailPanel.tsx
 * ─────────────────────────────────────────────────────────────
 * Right-hand (or stacked) inspector panel for the currently selected
 * skill in the Skill Map & card grid.
 *
 * Announces updates politely for assistive technologies (aria-live="polite").
 */

import {
  skillsById,
  categoryByKey,
  skillNeighbors,
  SKILL_LEVEL_BY_KEY,
  type SkillId,
} from '@/data/skills';

export interface SkillDetailPanelProps {
  selectedId: SkillId;
  onSelectSkill: (id: SkillId) => void;
  onHoverSkill: (id: SkillId | null) => void;
}

export function SkillDetailPanel({
  selectedId,
  onSelectSkill,
  onHoverSkill,
}: SkillDetailPanelProps) {
  const skill = skillsById[selectedId];
  const domain = categoryByKey[skill.category];
  const levelMeta = SKILL_LEVEL_BY_KEY[skill.proficiencyLabel];
  const levelColorVar = `var(${levelMeta.cssVar})`;
  const connectedIds = skillNeighbors[selectedId] ?? [];

  return (
    <aside
      className="skills-detail-panel"
      aria-label="Selected skill details"
      aria-live="polite"
      style={{ '--detail-level-color': levelColorVar } as React.CSSProperties}
    >
      {/* Top identity row: monogram tile + skill & domain name */}
      <div className="skills-detail-top">
        <div className="skills-detail-monogram" aria-hidden="true">
          {skill.monogram}
        </div>
        <div className="skills-detail-titles">
          <h3 className="skills-detail-name">{skill.name}</h3>
          <span className="skills-detail-domain">{domain.label}</span>
        </div>
      </div>

      {/* Level badge + 3-segment meter + one-line meaning */}
      <div className="skills-detail-level-box">
        <div className="skills-detail-level-head">
          <span className="skills-level-badge" style={{ color: levelColorVar }}>
            <span
              className="skills-level-badge-dot"
              style={{ backgroundColor: levelColorVar }}
              aria-hidden="true"
            />
            {levelMeta.label}
          </span>
          <span className="skills-detail-level-step">
            Level {skill.level}/3
          </span>
        </div>

        <div className="skills-meter" aria-hidden="true">
          {[1, 2, 3].map((step) => (
            <span
              key={step}
              className="skills-meter-seg"
              style={
                step <= skill.level
                  ? { backgroundColor: levelColorVar }
                  : undefined
              }
            />
          ))}
        </div>

        <p className="skills-detail-meaning">{levelMeta.meaning}</p>
      </div>

      {/* Full skill description */}
      <p className="skills-detail-desc">{skill.description}</p>

      {/* Connected skills ("Works well with") */}
      <div className="skills-detail-connections">
        <span className="skills-detail-conn-label">
          Works well with ({connectedIds.length})
        </span>
        <div className="skills-detail-conn-list">
          {connectedIds.map((connId) => {
            const peer = skillsById[connId];
            return (
              <button
                key={connId}
                type="button"
                className="skills-conn-chip"
                onClick={() => onSelectSkill(connId)}
                onMouseEnter={() => onHoverSkill(connId)}
                onMouseLeave={() => onHoverSkill(null)}
                onFocus={() => onHoverSkill(connId)}
                onBlur={() => onHoverSkill(null)}
              >
                <span className="skills-conn-chip-mono" aria-hidden="true">
                  {peer.monogram}
                </span>
                <span>{peer.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
