/**
 * Skills.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * Showcases the full technical stack organised by category.
 *
 * Layout (desktop): 2-column category grid
 * Layout (mobile):  single column
 *
 * Architecture:
 *   Skills.tsx          — section wrapper + heading
 *   SkillCategorySection — per-category header + card grid
 *   SkillCard           — individual technology card
 *
 * Data: src/data/skills.ts  (single source of truth)
 */

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SkillCategorySection } from './SkillCategorySection';
import { skillCategories, getSkillsByCategory } from '@/data/skills';
import { SECTION_IDS } from '@/constants';
import { staggerContainer, fadeInUp } from '@/lib/motion';

/* ── Background decoration ─────────────────────────────────── */
function SkillsMeshBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Top-right glow */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '45vw',
          height: '45vw',
          maxWidth: '600px',
          maxHeight: '600px',
          background:
            'radial-gradient(circle, rgba(139,92,246,0.12) 0%, rgba(99,102,241,0.06) 50%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
        }}
      />
      {/* Bottom-left glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '0%',
          left: '-5%',
          width: '40vw',
          height: '40vw',
          maxWidth: '500px',
          maxHeight: '500px',
          background:
            'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
        }}
      />
    </div>
  );
}

/* ── Legend for proficiency badges ────────────────────────── */
function ProficiencyLegend() {
  const items = [
    { label: 'Learning',    color: '#fbbf24', bg: 'rgba(251,191,36,0.10)',   border: 'rgba(251,191,36,0.30)'  },
    { label: 'Comfortable', color: '#818cf8', bg: 'rgba(99,102,241,0.10)',   border: 'rgba(99,102,241,0.30)'  },
    { label: 'Experienced', color: '#34d399', bg: 'rgba(52,211,153,0.10)',   border: 'rgba(52,211,153,0.30)'  },
  ];

  return (
    <motion.div
      variants={fadeInUp}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.625rem',
        justifyContent: 'center',
        marginBottom: '3rem',
      }}
    >
      {items.map((item) => (
        <span
          key={item.label}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            borderRadius: '999px',
            fontSize: '0.72rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            letterSpacing: '0.04em',
            color: item.color,
            background: item.bg,
            border: `1px solid ${item.border}`,
          }}
        >
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: item.color,
              flexShrink: 0,
            }}
          />
          {item.label}
        </span>
      ))}
    </motion.div>
  );
}

/* ── Main Skills section ───────────────────────────────────── */
export function Skills() {
  return (
    <section
      id={SECTION_IDS.skills}
      aria-labelledby="skills-heading"
      style={{
        position: 'relative',
        background: 'var(--bg-secondary)',
        paddingBlock: 'clamp(4rem, 8vw, 8rem)',
        overflow: 'hidden',
      }}
    >
      <SkillsMeshBackground />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={staggerContainer}
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '80rem',
          marginInline: 'auto',
          paddingInline: 'clamp(1.25rem, 5vw, 6rem)',
        }}
      >
        {/* Section heading */}
        <motion.div variants={fadeInUp}>
          <SectionHeading
            overline="What I Work With"
            title={
              <>
                Technical{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Skills
                </span>
              </>
            }
            description="Technologies I enjoy working with — organised by domain."
          />
        </motion.div>

        {/* Proficiency legend */}
        <ProficiencyLegend />

        {/* Category grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 480px), 1fr))',
            gap: 'clamp(2rem, 4vw, 3rem)',
          }}
        >
          {skillCategories.map((cat) => {
            const catSkills = getSkillsByCategory(cat.key);
            if (catSkills.length === 0) return null;
            return (
              <SkillCategorySection
                key={cat.key}
                label={cat.label}
                subtitle={cat.subtitle}
                skills={catSkills}
              />
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
