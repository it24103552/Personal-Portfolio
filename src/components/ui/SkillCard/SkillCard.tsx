/**
 * SkillCard.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * Accessible button card displaying a single technical skill.
 *
 * Features:
 *   - Branded technology icon tile (reuses all existing react-icons)
 *   - Level badge (coloured dot + JetBrains Mono label)
 *   - High-contrast 15px description (var(--skills-body), >= 4.5:1)
 *   - 3-segment proficiency meter at the bottom
 *   - Pointer-following radial hover light + 3px hover lift
 *   - Accent border & glow when selected; 32% opacity when dimmed
 *   - Syncs selection and hover/focus state with the Skill Map
 */

import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import {
  SKILL_LEVEL_BY_KEY,
  type ProficiencyLabel,
  type SkillLevelNumber,
} from '@/data/skills';

/* ── Icon resolver ─────────────────────────────────────────── */
import {
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from 'react-icons/fa';
import {
  SiJavascript,
  SiTypescript,
  SiDart,
  SiTailwindcss,
  SiSpring,
  SiSpringboot,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiSupabase,
  SiAndroidstudio,
  SiPostman,
  SiPrisma,
} from 'react-icons/si';
import { BsDatabase } from 'react-icons/bs';
import { TbBrandReactNative } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';

const ICON_MAP: Record<string, React.ReactElement> = {
  FaJava: <FaJava />,
  SiJavascript: <SiJavascript />,
  SiTypescript: <SiTypescript />,
  SiDart: <SiDart />,
  FaPython: <FaPython />,
  BsDatabase: <BsDatabase />,
  FaHtml5: <FaHtml5 />,
  FaCss3Alt: <FaCss3Alt />,
  FaReact: <FaReact />,
  TbBrandReactNative: <TbBrandReactNative />,
  SiTailwindcss: <SiTailwindcss />,
  FaBootstrap: <FaBootstrap />,
  SiSpring: <SiSpring />,
  SiSpringboot: <SiSpringboot />,
  SiExpress: <SiExpress />,
  FaNodeJs: <FaNodeJs />,
  SiMysql: <SiMysql />,
  SiMongodb: <SiMongodb />,
  SiPostgresql: <SiPostgresql />,
  SiSupabase: <SiSupabase />,
  FaGitAlt: <FaGitAlt />,
  FaGithub: <FaGithub />,
  VscVscode: <VscVscode />,
  SiAndroidstudio: <SiAndroidstudio />,
  SiPostman: <SiPostman />,
  SiPrisma: <SiPrisma />,
};

/* ── Icon brand colors ─────────────────────────────────────── */
const ICON_COLOR_MAP: Record<string, string> = {
  SiJavascript: '#F7DF1E',
  SiTypescript: '#3178C6',
  FaJava: '#ED8B00',
  FaPython: '#3776AB',
  FaHtml5: '#E34F26',
  FaCss3Alt: '#1572B6',
  FaReact: '#61DAFB',
  SiTailwindcss: '#06B6D4',
  FaBootstrap: '#7952B3',
  SiSpringboot: '#6DB33F',
  SiSpring: '#6DB33F',
  FaNodeJs: '#339933',
  SiMysql: '#4479A1',
  SiMongodb: '#47A248',
  SiPostgresql: '#336791',
  SiSupabase: '#3ECF8E',
  FaGitAlt: '#F05032',
  FaGithub: 'var(--skills-text)',
  SiAndroidstudio: '#3DDC84',
  SiPostman: '#FF6C37',
  SiDart: '#0175C2',
  SiExpress: 'var(--skills-body)',
  SiPrisma: 'var(--skills-text)',
  TbBrandReactNative: '#61DAFB',
  BsDatabase: 'var(--skills-accent)',
  VscVscode: '#007ACC',
};

export interface SkillCardProps {
  name: string;
  description: string;
  iconKey: string;
  proficiencyLabel: ProficiencyLabel;
  level?: SkillLevelNumber;
  isSelected?: boolean;
  isExpanded?: boolean;
  isMobile?: boolean;
  isDimmed?: boolean;
  onSelect?: () => void;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
  id?: string;
}

export function SkillCard({
  name,
  description,
  iconKey,
  proficiencyLabel,
  level,
  isSelected = false,
  isExpanded = false,
  isMobile = false,
  isDimmed = false,
  onSelect,
  onHoverStart,
  onHoverEnd,
  id,
}: SkillCardProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const icon = ICON_MAP[iconKey];
  const iconColor = ICON_COLOR_MAP[iconKey] ?? 'var(--skills-accent)';
  const levelMeta = SKILL_LEVEL_BY_KEY[proficiencyLabel];
  const levelNum: SkillLevelNumber = level ?? levelMeta.level;
  const levelColorVar = `var(${levelMeta.cssVar})`;

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch') return;
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--card-mx', `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty('--card-my', `${(e.clientY - rect.top).toFixed(1)}px`);
    el.style.setProperty('--card-light-opacity', '1');
  };

  const handlePointerLeave = () => {
    const el = buttonRef.current;
    if (el) {
      el.style.setProperty('--card-light-opacity', '0');
    }
    onHoverEnd?.();
  };

  const className = [
    'skill-card',
    isSelected ? 'skill-card--selected' : '',
    isExpanded ? 'skill-card--expanded' : '',
    isDimmed ? 'skill-card--dimmed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      ref={buttonRef}
      type="button"
      id={id}
      className={className}
      aria-pressed={isSelected}
      aria-expanded={isMobile ? isExpanded : undefined}
      aria-label={`${name}, ${levelMeta.label}`}
      onClick={onSelect}
      onMouseEnter={onHoverStart}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
    >
      {/* Header: icon tile + level badge */}
      <div className="skill-card-head">
        <span
          className="skill-card-icon"
          style={{ color: iconColor }}
          aria-hidden="true"
        >
          {icon ?? <BsDatabase />}
        </span>

        <span className="skills-level-badge" style={{ color: levelColorVar }}>
          <span
            className="skills-level-badge-dot"
            style={{ backgroundColor: levelColorVar }}
            aria-hidden="true"
          />
          {levelMeta.label}
        </span>
      </div>

      {/* Technology name */}
      <span className="skill-card-name">{name}</span>

      {/* Description (15px, body contrast >= 4.5:1) */}
      <span className="skill-card-desc">{description}</span>

      {/* 3-segment proficiency meter */}
      <div className="skill-card-footer" aria-hidden="true">
        <div className="skills-meter">
          {[1, 2, 3].map((step) => (
            <span
              key={step}
              className="skills-meter-seg"
              style={
                step <= levelNum
                  ? { backgroundColor: levelColorVar }
                  : undefined
              }
            />
          ))}
        </div>
      </div>
    </button>
  );
}
