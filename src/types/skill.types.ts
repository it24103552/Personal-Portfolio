/**
 * skill.types.ts
 * Type contracts for skills data.
 */

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type SkillCategory =
  'languages' | 'frontend' | 'backend' | 'databases' | 'devops' | 'tools' | 'other';

export interface Skill {
  name: string;
  /** Icon identifier — maps to a react-icons component */
  icon?: string;
  level: SkillLevel;
  /** 0–100 proficiency for visual bar */
  proficiency: number;
  category: SkillCategory;
}

export interface SkillGroup {
  category: SkillCategory;
  label: string;
  skills: Skill[];
}
