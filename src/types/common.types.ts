/**
 * common.types.ts
 * Shared utility types used across the entire application.
 */

/** A child-bearing React component */
export interface WithChildren {
  children: React.ReactNode;
}

/** A class-name-extensible component */
export interface WithClassName {
  className?: string;
}

/** Navigation link definition */
export interface NavLink {
  label: string;
  href: string;
  /** For in-page scroll targets (home page sections) */
  sectionId?: string;
}

/** Social media link */
export interface SocialLink {
  platform: 'github' | 'linkedin' | 'twitter' | 'facebook' | 'email' | 'leetcode' | 'devto';
  url: string;
  label: string;
}
