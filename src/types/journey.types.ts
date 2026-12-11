/**
 * src/types/journey.types.ts
 * ─────────────────────────────────────────────────────────────
 * TypeScript definitions for the comprehensive Journey section.
 * Covers Timeline events, Education, Certifications, Achievements,
 * Currently Learning goals, and Future Roadmap goals.
 */

export type TimelineCategory = 'Certificate' | 'Project' | 'Machine Learning' | 'Education' | 'Experience';

export interface TimelineEvent {
  /** Unique ID for React keys and tracking */
  id: string;
  /** Year of the event (e.g., '2025', '2026') */
  year: string;
  /** Category badge classification */
  category: TimelineCategory | (string & {});
  /** Title of the event or project/certificate */
  title: string;
  /** Organization or institution */
  organization: string;
  /** Detailed description of accomplishments and scope */
  description: string;
  /** Optional technologies list (for software projects) */
  technologies?: string[];
  /** Optional status badge (e.g., 'In Progress', 'Completed') */
  status?: string;
  /** Name of icon identifier for dynamic icon mapping */
  iconName?: string;
}

export interface EducationData {
  university: string;
  degree: string;
  expectedGraduation: string;
  country: string;
  badge: string;
  description?: string;
  highlights?: string[];
}

export interface CertificationData {
  id: string;
  title: string;
  issuer: string;
  description: string;
  buttonText?: string;
  disabled?: boolean;
  statusText?: string;
  year?: string;
  credentialUrl?: string;
}

export interface AchievementData {
  id: string;
  label: string;
  /** Numeric value if countup animation should run, otherwise null */
  numericValue?: number;
  /** String value displayed directly or as suffix */
  displayValue?: string;
  suffix?: string;
  description?: string;
  iconName: string;
}

export interface GoalData {
  id: string;
  title: string;
  category?: string;
  description?: string;
  iconName: string;
  status?: string;
}
