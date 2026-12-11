/**
 * constants/index.ts
 * Application-wide constants — eliminates magic numbers/strings.
 */

/** Tailwind breakpoint values in px — mirrors tailwind.config defaults */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

/** Section IDs used for scroll navigation — single source of truth */
export const SECTION_IDS = {
  hero: 'hero',
  about: 'about',
  skills: 'skills',
  journey: 'journey',
  experience: 'experience',
  education: 'education',
  projects: 'projects',
  contact: 'contact',
} as const;

/** Animation timing constants */
export const ANIMATION = {
  duration: {
    fast: 0.15,
    normal: 0.3,
    slow: 0.6,
    verySlow: 0.9,
  },
  stagger: {
    fast: 0.05,
    normal: 0.1,
    slow: 0.15,
  },
} as const;

/** Intersection Observer threshold for scroll animations */
export const SCROLL_TRIGGER_THRESHOLD = 0.15;

/** Max width of the main content container (matches CSS --max-width) */
export const MAX_CONTENT_WIDTH = 1200;
