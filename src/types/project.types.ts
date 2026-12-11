/**
 * project.types.ts
 * ─────────────────────────────────────────────────────────────
 * Type contracts for portfolio projects.
 * Extended with rich metadata for the Projects section AND
 * full case-study detail pages.
 */

export type ProjectStatus   = 'completed' | 'in-progress' | 'archived';
export type ProjectCategory = 'fullstack' | 'mobile' | 'ml' | 'other';

/** Filter tabs shown in the ProjectFilters bar */
export type FilterKey = 'all' | ProjectCategory | 'in-progress';

export interface FilterOption {
  key: FilterKey;
  label: string;
}

/* ── Case-study rich types ─────────────────────────────────── */

/** Grouped technology stack for the TechnologySection component */
export interface TechStack {
  frontend?:  string[];
  backend?:   string[];
  database?:  string[];
  libraries?: string[];
  tools?:     string[];
  mobile?:    string[];
  ml?:        string[];
}

/** A single technical or process challenge */
export interface Challenge {
  title:       string;
  description: string;
  resolution?: string;
}

/** A single learning / growth point with optional category tag */
export interface LearningItem {
  title:       string;
  description: string;
  category?:   'technical' | 'process' | 'collaboration' | 'design' | 'management';
}

/** A future improvement / roadmap card */
export interface FutureImprovement {
  title:       string;
  description: string;
  priority?:   'high' | 'medium' | 'low';
  icon?:       string; // emoji or icon name hint
}

/** Project overview prose split into three prompts */
export interface ProjectOverviewData {
  problem:    string; // What problem this solves
  audience:   string; // Who it is for
  rationale:  string; // Why it was developed
}

/* ── Core Project interface ─────────────────────────────────── */

export interface Project {
  /** Unique URL slug — used in /projects/:slug route */
  slug: string;
  title: string;
  /** One-liner shown on the card (max ~100 chars) */
  shortDescription: string;
  /** Full description for the detail page */
  longDescription: string;
  /** Display category label (e.g. "Full Stack Web Application") */
  categoryLabel: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: number;
  /** Tech stack rendered as technology badges */
  technologies: string[];
  role: string;
  teamSize?: number;
  duration?: string;
  /** Key features / bullets */
  features: string[];
  /** What I learned from this project */
  learningPoints: string[];
  links: {
    github?:  string | null; // null = TODO placeholder
    live?:    string | null;
    demo?:    string | null;
  };
  /** Path inside /public — null = TODO placeholder */
  thumbnail: string | null;
  images: string[];
  /** Whether to show on the home page featured section */
  featured: boolean;

  /* ── Rich case-study fields (optional for backwards compat) ── */

  /** My specific contribution description (for ContributionCard) */
  myContribution?: string;
  /** Grouped tech stack for TechnologySection */
  techStack?: TechStack;
  /** Three-paragraph overview */
  overview?: ProjectOverviewData;
  /** Technical + process challenges */
  challenges?: Challenge[];
  /** Detailed learning timeline items */
  learnings?: LearningItem[];
  /** Future improvements / roadmap */
  futureImprovements?: FutureImprovement[];
  /** Slugs of related projects for the RelatedProjects section */
  relatedSlugs?: string[];
}
