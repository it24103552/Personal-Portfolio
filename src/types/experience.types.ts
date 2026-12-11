/**
 * experience.types.ts
 * Type contracts for work experience and education entries.
 */

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  /** ISO date string */
  startDate: string;
  /** ISO date string or null if current */
  endDate: string | null;
  location: string;
  type: 'full-time' | 'part-time' | 'internship' | 'freelance' | 'contract';
  description: string;
  bullets: string[];
  technologies: string[];
  companyUrl?: string;
  logo?: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string | null;
  gpa?: string;
  location: string;
  highlights?: string[];
  institutionUrl?: string;
  logo?: string;
}
