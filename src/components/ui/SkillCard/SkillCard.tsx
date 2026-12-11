/**
 * SkillCard.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * Premium card displaying a single technology skill.
 *
 * Features:
 *   ✓ Tech icon (from react-icons, resolved via iconKey)
 *   ✓ Technology name + short description
 *   ✓ Proficiency badge: Learning | Comfortable | Experienced
 *   ✓ Hover: lift + border glow
 *   ✓ Fade-in on scroll (receives whileInView from parent container)
 *
 * No percentage bars — proficiency is conveyed qualitatively.
 */

import { motion } from 'framer-motion';
import type { ProficiencyLabel } from '@/data/skills';
import { fadeInUp } from '@/lib/motion';

/* ── Icon resolver ─────────────────────────────────────────── */
import {
  FaJava, FaPython, FaHtml5, FaCss3Alt, FaReact, FaBootstrap,
  FaNodeJs, FaGitAlt, FaGithub,
} from 'react-icons/fa';
import {
  SiJavascript, SiTypescript, SiDart, SiTailwindcss, SiSpring,
  SiSpringboot, SiExpress, SiMysql, SiMongodb, SiPostgresql,
  SiSupabase, SiAndroidstudio, SiPostman, SiPrisma,
} from 'react-icons/si';
import { BsDatabase } from 'react-icons/bs';
import { TbBrandReactNative } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';

const ICON_MAP: Record<string, React.ReactElement> = {
  FaJava:              <FaJava />,
  SiJavascript:        <SiJavascript />,
  SiTypescript:        <SiTypescript />,
  SiDart:              <SiDart />,
  FaPython:            <FaPython />,
  BsDatabase:          <BsDatabase />,
  FaHtml5:             <FaHtml5 />,
  FaCss3Alt:           <FaCss3Alt />,
  FaReact:             <FaReact />,
  TbBrandReactNative:  <TbBrandReactNative />,
  SiTailwindcss:       <SiTailwindcss />,
  FaBootstrap:         <FaBootstrap />,
  SiSpring:            <SiSpring />,
  SiSpringboot:        <SiSpringboot />,
  SiExpress:           <SiExpress />,
  FaNodeJs:            <FaNodeJs />,
  SiMysql:             <SiMysql />,
  SiMongodb:           <SiMongodb />,
  SiPostgresql:        <SiPostgresql />,
  SiSupabase:          <SiSupabase />,
  FaGitAlt:            <FaGitAlt />,
  FaGithub:            <FaGithub />,
  VscVscode:           <VscVscode />,
  SiAndroidstudio:     <SiAndroidstudio />,
  SiPostman:           <SiPostman />,
  SiPrisma:            <SiPrisma />,
};

/* ── Proficiency badge config ──────────────────────────────── */
const PROFICIENCY_CONFIG: Record<
  ProficiencyLabel,
  { label: string; color: string; bg: string; border: string }
> = {
  learning: {
    label: 'Learning',
    color: '#fbbf24',
    bg: 'rgba(251,191,36,0.10)',
    border: 'rgba(251,191,36,0.30)',
  },
  comfortable: {
    label: 'Comfortable',
    color: '#818cf8',
    bg: 'rgba(99,102,241,0.10)',
    border: 'rgba(99,102,241,0.30)',
  },
  experienced: {
    label: 'Experienced',
    color: '#34d399',
    bg: 'rgba(52,211,153,0.10)',
    border: 'rgba(52,211,153,0.30)',
  },
};

/* ── Icon color map for branded icons ─────────────────────── */
const ICON_COLOR_MAP: Record<string, string> = {
  SiJavascript: '#F7DF1E',
  SiTypescript: '#3178C6',
  FaJava:       '#ED8B00',
  FaPython:     '#3776AB',
  FaHtml5:      '#E34F26',
  FaCss3Alt:    '#1572B6',
  FaReact:      '#61DAFB',
  SiTailwindcss:'#06B6D4',
  FaBootstrap:  '#7952B3',
  SiSpringboot: '#6DB33F',
  SiSpring:     '#6DB33F',
  FaNodeJs:     '#339933',
  SiMysql:      '#4479A1',
  SiMongodb:    '#47A248',
  SiPostgresql: '#336791',
  SiSupabase:   '#3ECF8E',
  FaGitAlt:     '#F05032',
  FaGithub:     'var(--text-primary)',
  SiAndroidstudio: '#3DDC84',
  SiPostman:    '#FF6C37',
  SiDart:       '#0175C2',
  SiExpress:    'var(--text-secondary)',
  SiPrisma:     'var(--text-primary)',
  TbBrandReactNative: '#61DAFB',
  BsDatabase:   'var(--color-primary-400)',
  VscVscode:    '#007ACC',
};

export interface SkillCardProps {
  name: string;
  description: string;
  iconKey: string;
  proficiencyLabel: ProficiencyLabel;
  id?: string;
}

export function SkillCard({
  name,
  description,
  iconKey,
  proficiencyLabel,
  id,
}: SkillCardProps) {
  const icon = ICON_MAP[iconKey];
  const iconColor = ICON_COLOR_MAP[iconKey] ?? 'var(--color-primary-400)';
  const prof = PROFICIENCY_CONFIG[proficiencyLabel];

  return (
    <motion.article
      id={id}
      variants={fadeInUp}
      whileHover={{ y: -5, boxShadow: '0 16px 48px rgba(99,102,241,0.22)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      aria-label={`${name} — ${prof.label}`}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        padding: 'clamp(1rem, 2.5vw, 1.5rem)',
        borderRadius: '1rem',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        transition: 'border-color 0.25s ease',
        overflow: 'hidden',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget).style.borderColor = 'rgba(99,102,241,0.40)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget).style.borderColor = 'var(--border)';
      }}
    >
      {/* Top-right shimmer corner */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '64px',
          height: '64px',
          background:
            'radial-gradient(circle at top right, rgba(99,102,241,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Header: icon + proficiency badge */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        {/* Icon wrapper */}
        <div
          aria-hidden="true"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            background: 'rgba(99,102,241,0.08)',
            border: '1px solid rgba(99,102,241,0.15)',
            fontSize: '1.35rem',
            color: iconColor,
            flexShrink: 0,
          }}
        >
          {icon ?? <BsDatabase />}
        </div>

        {/* Proficiency badge */}
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '3px 10px',
            borderRadius: '999px',
            fontSize: '0.68rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            letterSpacing: '0.04em',
            color: prof.color,
            background: prof.bg,
            border: `1px solid ${prof.border}`,
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          {prof.label}
        </span>
      </div>

      {/* Tech name */}
      <h4
        style={{
          fontFamily: 'var(--font-sans)',
          fontWeight: 700,
          fontSize: '0.975rem',
          color: 'var(--text-primary)',
          margin: 0,
          letterSpacing: '-0.01em',
          lineHeight: 1.2,
        }}
      >
        {name}
      </h4>

      {/* Description */}
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          lineHeight: 1.55,
          margin: 0,
          flexGrow: 1,
        }}
      >
        {description}
      </p>
    </motion.article>
  );
}
