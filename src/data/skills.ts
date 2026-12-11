/**
 * skills.ts
 * ─────────────────────────────────────────────────────────────
 * Complete technical skills for Madushan A.H.K.
 *
 * proficiencyLabel:
 *   'learning'    — actively picking up, limited hands-on exposure
 *   'comfortable' — can build real things independently
 *   'experienced' — used on multiple projects, confident & fluent
 *
 * iconKey: maps to react-icons identifiers used in SkillCard.
 */

export type ProficiencyLabel = 'learning' | 'comfortable' | 'experienced';

export interface Skill {
  name: string;
  description: string;
  iconKey: string;
  proficiencyLabel: ProficiencyLabel;
  category: SkillCategoryKey;
}

export type SkillCategoryKey =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'tools';

export interface SkillCategory {
  key: SkillCategoryKey;
  label: string;
  subtitle: string;
}

/* ── Category metadata ─────────────────────────────────────── */
export const skillCategories: SkillCategory[] = [
  {
    key: 'languages',
    label: 'Programming Languages',
    subtitle: 'The core languages I write in',
  },
  {
    key: 'frontend',
    label: 'Frontend',
    subtitle: 'Building interfaces users love',
  },
  {
    key: 'backend',
    label: 'Backend',
    subtitle: 'Powering the server-side logic',
  },
  {
    key: 'database',
    label: 'Database',
    subtitle: 'Storing and querying data',
  },
  {
    key: 'tools',
    label: 'Tools & DevOps',
    subtitle: 'Workflows that sharpen productivity',
  },
];

/* ── Skills data ───────────────────────────────────────────── */
export const skills: Skill[] = [
  // ── Programming Languages ──────────────────────────────────
  {
    name: 'Java',
    description: 'Object-oriented backend development and enterprise applications.',
    iconKey: 'FaJava',
    proficiencyLabel: 'comfortable',
    category: 'languages',
  },
  {
    name: 'JavaScript',
    description: 'Dynamic, event-driven scripting for the web — front to back.',
    iconKey: 'SiJavascript',
    proficiencyLabel: 'comfortable',
    category: 'languages',
  },
  {
    name: 'TypeScript',
    description: 'Typed superset of JS for safer, more maintainable codebases.',
    iconKey: 'SiTypescript',
    proficiencyLabel: 'comfortable',
    category: 'languages',
  },
  {
    name: 'Dart',
    description: 'Flutter-powered mobile app development for cross-platform UIs.',
    iconKey: 'SiDart',
    proficiencyLabel: 'comfortable',
    category: 'languages',
  },
  {
    name: 'Python',
    description: 'Scripting, automation, and AI/ML experimentation.',
    iconKey: 'FaPython',
    proficiencyLabel: 'learning',
    category: 'languages',
  },
  {
    name: 'SQL',
    description: 'Relational data querying, schema design, and data manipulation.',
    iconKey: 'BsDatabase',
    proficiencyLabel: 'comfortable',
    category: 'languages',
  },
  {
    name: 'HTML',
    description: 'Semantic markup and accessible document structure for the web.',
    iconKey: 'FaHtml5',
    proficiencyLabel: 'experienced',
    category: 'languages',
  },
  {
    name: 'CSS',
    description: 'Responsive layouts, animations, and modern styling techniques.',
    iconKey: 'FaCss3Alt',
    proficiencyLabel: 'experienced',
    category: 'languages',
  },

  // ── Frontend ───────────────────────────────────────────────
  {
    name: 'React',
    description: 'Building scalable and responsive modern web applications.',
    iconKey: 'FaReact',
    proficiencyLabel: 'comfortable',
    category: 'frontend',
  },
  {
    name: 'React Native',
    description: 'Cross-platform mobile apps sharing logic with React web projects.',
    iconKey: 'TbBrandReactNative',
    proficiencyLabel: 'learning',
    category: 'frontend',
  },
  {
    name: 'Tailwind CSS',
    description: 'Utility-first styling for rapid, consistent UI development.',
    iconKey: 'SiTailwindcss',
    proficiencyLabel: 'comfortable',
    category: 'frontend',
  },
  {
    name: 'Bootstrap',
    description: 'Component-based CSS framework for responsive grid layouts.',
    iconKey: 'FaBootstrap',
    proficiencyLabel: 'comfortable',
    category: 'frontend',
  },
  {
    name: 'JSP',
    description: 'Java Server Pages for server-rendered dynamic web content.',
    iconKey: 'SiSpring',
    proficiencyLabel: 'learning',
    category: 'frontend',
  },

  // ── Backend ────────────────────────────────────────────────
  {
    name: 'Spring Boot',
    description: 'Production-grade Java REST APIs with minimal configuration.',
    iconKey: 'SiSpringboot',
    proficiencyLabel: 'comfortable',
    category: 'backend',
  },
  {
    name: 'Spring MVC',
    description: 'MVC pattern implementation for structured web Java applications.',
    iconKey: 'SiSpring',
    proficiencyLabel: 'learning',
    category: 'backend',
  },
  {
    name: 'Express.js',
    description: 'Minimal Node.js framework for building fast HTTP servers and APIs.',
    iconKey: 'SiExpress',
    proficiencyLabel: 'comfortable',
    category: 'backend',
  },
  {
    name: 'Node.js',
    description: 'JavaScript runtime for scalable server-side application development.',
    iconKey: 'FaNodeJs',
    proficiencyLabel: 'comfortable',
    category: 'backend',
  },

  // ── Database ───────────────────────────────────────────────
  {
    name: 'MySQL',
    description: 'Relational database for structured data and complex joins.',
    iconKey: 'SiMysql',
    proficiencyLabel: 'comfortable',
    category: 'database',
  },
  {
    name: 'MongoDB',
    description: 'Flexible NoSQL document store for rapid iteration and scaling.',
    iconKey: 'SiMongodb',
    proficiencyLabel: 'comfortable',
    category: 'database',
  },
  {
    name: 'PostgreSQL',
    description: 'Advanced open-source relational database with rich feature set.',
    iconKey: 'SiPostgresql',
    proficiencyLabel: 'learning',
    category: 'database',
  },
  {
    name: 'Supabase',
    description: 'Open-source Firebase alternative with real-time capabilities.',
    iconKey: 'SiSupabase',
    proficiencyLabel: 'learning',
    category: 'database',
  },

  // ── Tools ──────────────────────────────────────────────────
  {
    name: 'Git',
    description: 'Version control for collaborative and solo software projects.',
    iconKey: 'FaGitAlt',
    proficiencyLabel: 'comfortable',
    category: 'tools',
  },
  {
    name: 'GitHub',
    description: 'Remote repository hosting, pull requests, and team collaboration.',
    iconKey: 'FaGithub',
    proficiencyLabel: 'comfortable',
    category: 'tools',
  },
  {
    name: 'VS Code',
    description: 'Primary IDE with extensions for productivity and debugging.',
    iconKey: 'VscVscode',
    proficiencyLabel: 'experienced',
    category: 'tools',
  },
  {
    name: 'Android Studio',
    description: 'IDE for Android and Flutter mobile application development.',
    iconKey: 'SiAndroidstudio',
    proficiencyLabel: 'comfortable',
    category: 'tools',
  },
  {
    name: 'Postman',
    description: 'API testing, documentation, and collaboration workspace.',
    iconKey: 'SiPostman',
    proficiencyLabel: 'comfortable',
    category: 'tools',
  },
  {
    name: 'Prisma',
    description: 'Next-generation ORM for type-safe database access in Node.js.',
    iconKey: 'SiPrisma',
    proficiencyLabel: 'learning',
    category: 'tools',
  },
];

/** Helper: get all skills for a given category key */
export function getSkillsByCategory(category: SkillCategoryKey): Skill[] {
  return skills.filter((s) => s.category === category);
}
