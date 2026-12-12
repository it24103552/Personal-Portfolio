/**
 * src/types/journey.types.ts
 * ─────────────────────────────────────────────────────────────
 * TypeScript definitions for the Journey section.
 * Covers the unified JourneyEntry model as well as the structured
 * domain interfaces for Timeline, Education, Certifications,
 * Achievements, Currently Learning, and Future Roadmap goals.
 */

export type TimelineCategory =
  | 'Certificate'
  | 'Project'
  | 'Machine Learning'
  | 'Education'
  | 'Experience';

export type JourneyTabId =
  | 'timeline'
  | 'education'
  | 'certifications'
  | 'achievements'
  | 'roadmap';

export type JourneyEntryType =
  | 'education'
  | 'certificate'
  | 'project'
  | 'machine-learning'
  | 'achievement'
  | 'learning'
  | 'roadmap';

export type JourneyIconName =
  | 'graduation-cap'
  | 'award'
  | 'book'
  | 'code'
  | 'shopping-bag'
  | 'smartphone'
  | 'cpu'
  | 'layers'
  | 'folder'
  | 'terminal'
  | 'compass'
  | 'trending-up'
  | 'database'
  | 'briefcase'
  | 'git-pull-request'
  | 'cloud'
  | 'calendar'
  | 'map-pin'
  | 'check-circle'
  | 'clock'
  | 'star'
  | (string & {});

export interface JourneyCredentialAction {
  buttonText: string;
  disabled: boolean;
  statusText: string;
  credentialUrl?: string;
}

export interface JourneyMetric {
  numericValue?: number;
  displayValue?: string;
  suffix?: string;
}

export interface JourneyEntry {
  /** Unique ID for React keys and DOM references */
  id: string;
  /** Canonical entry type used for tab filtering and colour accents */
  type: JourneyEntryType;
  /** Human-readable label shown inside the type pill */
  typeLabel: string;
  /** Icon identifier rendered on the timeline node and type pill */
  icon: JourneyIconName;
  /** Year or timeframe pill text (optional for undated items) */
  year?: string;
  /** Primary card heading */
  title: string;
  /** Institution, issuer, project scope, or category */
  organisation: string;
  /** Body description text */
  description: string;
  /** Optional list of technology chips */
  technologies?: string[];
  /** Optional status pill text (e.g., 'In Progress', 'High Priority') */
  status?: string;
  /** Whether the entry is part of the main Timeline tab */
  inTimeline?: boolean;
  /** Whether the node should display the pulsing amber ring */
  inProgress?: boolean;
  /** Whether the item is a planned future roadmap item (dashed, unlit node) */
  planned?: boolean;
  /** Optional bulleted highlights (Education) */
  highlights?: string[];
  /** Optional supplementary metadata tags (e.g., location, expected graduation) */
  meta?: string[];
  /** Optional certificate action and status shown on the Certifications tab */
  credentialAction?: JourneyCredentialAction;
  /** Optional achievement metric shown on the Achievements tab */
  metric?: JourneyMetric;
}

export interface JourneyTabDefinition {
  id: JourneyTabId;
  label: string;
  filter: (entry: JourneyEntry) => boolean;
}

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
