/**
 * SkillCategorySection.tsx — Molecule
 * ─────────────────────────────────────────────────────────────
 * Groups a set of SkillCards under a labelled category header.
 * The card grid is animated as a stagger container so each card
 * fades in sequentially when the section enters the viewport.
 *
 * Props:
 *   label    — category title ("Frontend", "Backend", …)
 *   subtitle — short descriptor beneath the label
 *   skills   — array of Skill objects to render
 *   index    — used for stagger delay between category groups
 */

import { motion } from 'framer-motion';
import { staggerContainer } from '@/lib/motion';
import { SkillCard } from '@/components/ui/SkillCard';
import type { Skill } from '@/data/skills';

export interface SkillCategorySectionProps {
  label: string;
  subtitle: string;
  skills: Skill[];
}

/* Category icon map ─────────────────────────────────────────── */
import {
  FiCode, FiLayout, FiServer, FiDatabase, FiTool,
} from 'react-icons/fi';

const CATEGORY_ICONS: Record<string, React.ReactElement> = {
  languages: <FiCode />,
  frontend:  <FiLayout />,
  backend:   <FiServer />,
  database:  <FiDatabase />,
  tools:     <FiTool />,
};

export function SkillCategorySection({
  label,
  subtitle,
  skills,
}: SkillCategorySectionProps) {
  const categoryKey = skills[0]?.category ?? 'tools';
  const catIcon = CATEGORY_ICONS[categoryKey];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={staggerContainer}
      style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
    >
      {/* Category header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          paddingBottom: '0.75rem',
          borderBottom: '1px solid var(--border)',
        }}
      >
        {/* Icon pill */}
        <div
          aria-hidden="true"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            background: 'rgba(99,102,241,0.10)',
            border: '1px solid rgba(99,102,241,0.20)',
            color: 'var(--color-primary-400)',
            fontSize: '1rem',
            flexShrink: 0,
          }}
        >
          {catIcon}
        </div>

        <div>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'var(--text-primary)',
              margin: 0,
              letterSpacing: '-0.01em',
            }}
          >
            {label}
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.775rem',
              color: 'var(--text-muted)',
              margin: 0,
              lineHeight: 1.3,
            }}
          >
            {subtitle}
          </p>
        </div>
      </div>

      {/* Skills grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))',
          gap: '0.875rem',
        }}
      >
        {skills.map((skill) => (
          <SkillCard
            key={skill.name}
            name={skill.name}
            description={skill.description}
            iconKey={skill.iconKey}
            proficiencyLabel={skill.proficiencyLabel}
            id={`skill-card-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
          />
        ))}
      </div>
    </motion.div>
  );
}
