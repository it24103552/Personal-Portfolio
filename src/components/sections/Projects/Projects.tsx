/**
 * Projects.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * Featured Projects section:
 *   - Whole-heading gradient "Featured Projects" + existing subtitle
 *   - Centered glass filter chips with live search-aware mono counts
 *   - Debounced (120ms) pill glass search bar + live result counter
 *   - Dashed glass empty state with "Reset filters" button
 *   - Responsive glass card grid linking directly to /projects/:slug
 *
 * Single data source: src/data/projects.ts
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { SECTION_IDS } from '@/constants';
import { filterOptions, projects } from '@/data/projects';
import type { FilterKey, Project } from '@/types/project.types';
import { ProjectCard } from './ProjectCard';
import { ProjectFilters } from './ProjectFilters';
import { CloseIcon, SearchIcon } from './ProjectIcons';
import './Projects.css';

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === 'all') return project.featured;
  if (filter === 'in-progress') return project.status === 'in-progress';
  return project.featured && project.category === filter;
}

function matchesSearch(project: Project, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  if (project.title.toLowerCase().includes(q)) return true;
  if (project.role.toLowerCase().includes(q)) return true;
  if (project.categoryLabel.toLowerCase().includes(q)) return true;
  if (project.shortDescription.toLowerCase().includes(q)) return true;
  if (project.longDescription.toLowerCase().includes(q)) return true;
  return project.technologies.some((tech) => tech.toLowerCase().includes(q));
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [searchInput, setSearchInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // 120ms debounce on search input
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 120);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const totalCount = useMemo(
    () => projects.filter((p) => p.featured).length,
    []
  );

  // Live filter counts reflect the current search text as well
  const filterCounts = useMemo(() => {
    const result = {} as Record<FilterKey, number>;
    for (const opt of filterOptions) {
      result[opt.key] = projects.filter(
        (p) => matchesFilter(p, opt.key) && matchesSearch(p, debouncedQuery)
      ).length;
    }
    return result;
  }, [debouncedQuery]);

  // Combined filter + search results preserving exact project order
  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (p) => matchesFilter(p, activeFilter) && matchesSearch(p, debouncedQuery)
      ),
    [activeFilter, debouncedQuery]
  );

  const handleSelectTech = useCallback((tech: string) => {
    setSearchInput(tech);
    setDebouncedQuery(tech);
  }, []);

  const handleResetFilters = useCallback(() => {
    setActiveFilter('all');
    setSearchInput('');
    setDebouncedQuery('');
  }, []);

  return (
    <section
      id={SECTION_IDS.projects}
      aria-labelledby="projects-heading"
      className="proj-section"
    >
      {/* Subtle ambient depth matching Hero, Skills, and Journey */}
      <div className="proj-ambient" aria-hidden="true">
        <div className="proj-ambient-orb proj-ambient-orb--tl" />
        <div className="proj-ambient-orb proj-ambient-orb--br" />
      </div>

      <div className="proj-container">
        {/* ── 1. Section Header ────────────────────────────────── */}
        <header className="proj-header">
          <h2 id="projects-heading" className="proj-heading">
            Featured Projects
          </h2>
          <p className="proj-subtitle">
            A collection of academic and personal projects that demonstrate my
            experience in full-stack development, mobile applications, database
            design, software engineering, and academic machine learning.
          </p>
        </header>

        {/* ── 2. Centered Glass Filter Chips ───────────────────── */}
        <ProjectFilters
          options={filterOptions}
          active={activeFilter}
          counts={filterCounts}
          onChange={setActiveFilter}
        />

        {/* ── 3. Search & Live Result Toolbar ──────────────────── */}
        <div className="proj-toolbar">
          <div className="proj-search-wrap">
            <label htmlFor="projects-search-input" className="sr-only">
              Search projects or technologies
            </label>
            <span className="proj-search-icon">
              <SearchIcon size={17} />
            </span>
            <input
              id="projects-search-input"
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search projects or technologies"
              className="proj-search-input"
              autoComplete="off"
            />
            {searchInput && (
              <button
                type="button"
                className="proj-search-clear"
                aria-label="Clear search"
                onClick={() => {
                  setSearchInput('');
                  setDebouncedQuery('');
                }}
              >
                <CloseIcon size={15} />
              </button>
            )}
          </div>

          <p className="proj-result-count" aria-live="polite">
            Showing {filteredProjects.length} of {totalCount} projects
          </p>
        </div>

        {/* ── 4. Card Grid / Empty State ───────────────────────── */}
        <div className="proj-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                onSelectTech={handleSelectTech}
              />
            ))
          ) : (
            <div className="proj-empty" role="status">
              <p className="proj-empty-text">No projects match your search.</p>
              <button
                type="button"
                className="proj-btn-primary"
                onClick={handleResetFilters}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
