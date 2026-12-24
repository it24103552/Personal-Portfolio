/**
 * Skills.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * Futuristic interactive Technical Skills section:
 *   1. Gradient "Technical Skills" heading & subtitle
 *   2. Two centered rows of combinable toggle filter chips (level + domain)
 *      with live counts — filtering dims non-matching items without removing them
 *   3. Split glass workbench: interactive HTML5 Canvas Skill Map + Detail Panel
 *   4. Five domain card grids below, synced bidirectionally with the map & panel
 *
 * Uses plain React hooks, CSS custom properties, and HTML5 Canvas (no external
 * animation libraries). Data lives solely in src/data/skills.ts.
 */

import { useEffect, useMemo, useState } from 'react';
import {
  skills,
  skillCategories,
  SKILL_LEVELS,
  getSkillsByCategory,
  type ProficiencyLabel,
  type SkillCategoryKey,
  type SkillId,
} from '@/data/skills';
import { useTheme } from '@/hooks/useTheme';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { SECTION_IDS } from '@/constants';
import { SkillMapCanvas } from './SkillMapCanvas';
import { SkillDetailPanel } from './SkillDetailPanel';
import { SkillCategorySection } from './SkillCategorySection';
import './Skills.css';

type LevelFilter = 'all' | ProficiencyLabel;
type DomainFilter = 'all' | SkillCategoryKey;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function Skills() {
  const { theme } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');

  const [selectedId, setSelectedId] = useState<SkillId>('js');
  const [expandedId, setExpandedId] = useState<SkillId | null>(null);
  const [hoveredId, setHoveredId] = useState<SkillId | null>(null);
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');

  const handleSelectSkillCard = (id: SkillId) => {
    setSelectedId(id);
    if (isMobile) {
      setExpandedId((prev) => (prev === id ? null : id));
    }
  };

  // Matching skill IDs combining both level and domain filters
  const matchingIds = useMemo(() => {
    const matched = new Set<SkillId>();
    for (const s of skills) {
      const levelOk = levelFilter === 'all' || s.proficiencyLabel === levelFilter;
      const domainOk = domainFilter === 'all' || s.category === domainFilter;
      if (levelOk && domainOk) matched.add(s.id);
    }
    return matched;
  }, [levelFilter, domainFilter]);

  // Live counts for level chips (scoped by active domain filter)
  const levelCounts = useMemo(() => {
    const scoped =
      domainFilter === 'all' ? skills : skills.filter((s) => s.category === domainFilter);
    return {
      all: scoped.length,
      learning: scoped.filter((s) => s.proficiencyLabel === 'learning').length,
      comfortable: scoped.filter((s) => s.proficiencyLabel === 'comfortable').length,
      experienced: scoped.filter((s) => s.proficiencyLabel === 'experienced').length,
    };
  }, [domainFilter]);

  // Live counts for domain chips (scoped by active level filter)
  const domainCounts = useMemo(() => {
    const scoped =
      levelFilter === 'all'
        ? skills
        : skills.filter((s) => s.proficiencyLabel === levelFilter);
    const counts: Record<DomainFilter, number> = {
      all: scoped.length,
      languages: 0,
      frontend: 0,
      backend: 0,
      database: 0,
      tools: 0,
    };
    for (const s of scoped) {
      counts[s.category] += 1;
    }
    return counts;
  }, [levelFilter]);

  return (
    <section
      id={SECTION_IDS.skills}
      aria-labelledby="skills-heading"
      className="skills-section"
    >
      {/* Subtle indigo/cyan ambient glows */}
      <div className="skills-ambient" aria-hidden="true">
        <div className="skills-ambient-orb skills-ambient-orb--tl" />
        <div className="skills-ambient-orb skills-ambient-orb--bl" />
      </div>

      <div className="skills-container">
        {/* 1. Heading & Subtitle */}
        <header className="skills-header">
          <h2 id="skills-heading" className="skills-heading">
            Technical Skills
          </h2>
          <p className="skills-subtitle">
            Technologies I enjoy working with — organised by domain.
          </p>
        </header>

        {/* 2. Two Centered Filter Rows (Level + Domain) */}
        <div className="skills-filters" role="region" aria-label="Filter skills">
          {/* Row 1: Proficiency Level Filters */}
          <div className="skills-filter-row" role="group" aria-label="Filter by proficiency level">
            <button
              type="button"
              className={`skills-chip ${levelFilter === 'all' ? 'skills-chip--active' : ''}`}
              aria-pressed={levelFilter === 'all'}
              onClick={() => setLevelFilter('all')}
            >
              <span className="skills-chip-dot skills-chip-dot--all" aria-hidden="true" />
              <span>All</span>
              <span className="skills-chip-count">{levelCounts.all}</span>
            </button>

            {SKILL_LEVELS.map((lvl) => {
              const isActive = levelFilter === lvl.key;
              return (
                <button
                  key={lvl.key}
                  type="button"
                  className={`skills-chip ${isActive ? 'skills-chip--active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setLevelFilter(isActive ? 'all' : lvl.key)}
                >
                  <span
                    className="skills-chip-dot"
                    style={{ backgroundColor: `var(${lvl.cssVar})` }}
                    aria-hidden="true"
                  />
                  <span>{lvl.label}</span>
                  <span className="skills-chip-count">{levelCounts[lvl.key]}</span>
                </button>
              );
            })}
          </div>

          {/* Row 2: Domain Filters */}
          <div className="skills-filter-row" role="group" aria-label="Filter by domain">
            <button
              type="button"
              className={`skills-chip ${domainFilter === 'all' ? 'skills-chip--active' : ''}`}
              aria-pressed={domainFilter === 'all'}
              onClick={() => setDomainFilter('all')}
            >
              <span>All domains</span>
              <span className="skills-chip-count">{domainCounts.all}</span>
            </button>

            {skillCategories.map((cat) => {
              const isActive = domainFilter === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  className={`skills-chip ${isActive ? 'skills-chip--active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setDomainFilter(isActive ? 'all' : cat.key)}
                >
                  <span>{cat.label}</span>
                  <span className="skills-chip-count">{domainCounts[cat.key]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Large Split Glass Panel: Interactive Skill Map + Detail Panel */}
        <div className="skills-workbench">
          <SkillMapCanvas
            theme={theme}
            selectedId={selectedId}
            hoveredId={hoveredId}
            matchingIds={matchingIds}
            reducedMotion={reducedMotion}
            onSelectSkill={setSelectedId}
            onHoverSkill={setHoveredId}
          />

          <SkillDetailPanel
            selectedId={selectedId}
            onSelectSkill={setSelectedId}
            onHoverSkill={setHoveredId}
          />
        </div>

        {/* 4. Five Domain Card Sections Below */}
        <div className="skills-domains">
          {skillCategories.map((cat) => {
            const catSkills = getSkillsByCategory(cat.key);
            if (catSkills.length === 0) return null;
            return (
              <SkillCategorySection
                key={cat.key}
                categoryKey={cat.key}
                label={cat.label}
                subtitle={cat.subtitle}
                skills={catSkills}
                selectedId={selectedId}
                expandedId={expandedId}
                isMobile={isMobile}
                matchingIds={matchingIds}
                onSelectSkill={handleSelectSkillCard}
                onHoverSkill={setHoveredId}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
