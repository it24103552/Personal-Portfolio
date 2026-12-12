/**
 * skills.ts
 * ─────────────────────────────────────────────────────────────
 * Single source of truth for technical skills, proficiency metadata,
 * domain categories, and skill-to-skill connections ("works well together").
 *
 * level / proficiencyLabel:
 *   1 | 'learning'    — Actively learning it through practice.
 *   2 | 'comfortable' — Comfortable building real features with it.
 *   3 | 'experienced' — Strong, hands-on experience.
 */

export type ProficiencyLabel = 'learning' | 'comfortable' | 'experienced';
export type SkillLevelNumber = 1 | 2 | 3;

export type SkillCategoryKey =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'tools';

export type SkillId =
  | 'java'
  | 'js'
  | 'ts'
  | 'dart'
  | 'py'
  | 'sql'
  | 'html'
  | 'css'
  | 'react'
  | 'rn'
  | 'tw'
  | 'bs'
  | 'jsp'
  | 'sboot'
  | 'smvc'
  | 'express'
  | 'node'
  | 'mysql'
  | 'mongo'
  | 'pg'
  | 'supa'
  | 'git'
  | 'gh'
  | 'vsc'
  | 'as'
  | 'pm'
  | 'prisma';

export interface Skill {
  id: SkillId;
  name: string;
  monogram: string;
  description: string;
  iconKey: string;
  level: SkillLevelNumber;
  proficiencyLabel: ProficiencyLabel;
  category: SkillCategoryKey;
}

export interface SkillCategory {
  key: SkillCategoryKey;
  label: string;
  subtitle: string;
  anchor: readonly [number, number];
}

export interface SkillLevelMeta {
  level: SkillLevelNumber;
  key: ProficiencyLabel;
  label: string;
  meaning: string;
  cssVar: string;
}

export const SKILL_LEVELS: readonly SkillLevelMeta[] = [
  {
    level: 1,
    key: 'learning',
    label: 'Learning',
    meaning: 'Actively learning it through practice.',
    cssVar: '--skills-level1',
  },
  {
    level: 2,
    key: 'comfortable',
    label: 'Comfortable',
    meaning: 'Comfortable building real features with it.',
    cssVar: '--skills-level2',
  },
  {
    level: 3,
    key: 'experienced',
    label: 'Experienced',
    meaning: 'Strong, hands-on experience.',
    cssVar: '--skills-level3',
  },
] as const;

export const SKILL_LEVEL_BY_KEY: Record<ProficiencyLabel, SkillLevelMeta> = {
  learning: SKILL_LEVELS[0]!,
  comfortable: SKILL_LEVELS[1]!,
  experienced: SKILL_LEVELS[2]!,
};

/* ── Category metadata & force-layout domain anchors ───────── */
export const skillCategories: SkillCategory[] = [
  {
    key: 'languages',
    label: 'Programming Languages',
    subtitle: 'The core languages I write in',
    anchor: [0.14, 0.5],
  },
  {
    key: 'frontend',
    label: 'Frontend',
    subtitle: 'Building interfaces users love',
    anchor: [0.42, 0.2],
  },
  {
    key: 'backend',
    label: 'Backend',
    subtitle: 'Powering the server-side logic',
    anchor: [0.46, 0.62],
  },
  {
    key: 'database',
    label: 'Database',
    subtitle: 'Storing and querying data',
    anchor: [0.85, 0.42],
  },
  {
    key: 'tools',
    label: 'Tools & DevOps',
    subtitle: 'Workflows that sharpen productivity',
    anchor: [0.72, 0.88],
  },
];

/* ── Skills data (27 skills across 5 domains) ──────────────── */
export const skills: Skill[] = [
  // ── Programming Languages ──────────────────────────────────
  {
    id: 'java',
    name: 'Java',
    monogram: 'Ja',
    description: 'Object-oriented backend development and enterprise applications.',
    iconKey: 'FaJava',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'languages',
  },
  {
    id: 'js',
    name: 'JavaScript',
    monogram: 'JS',
    description: 'Dynamic, event-driven scripting for the web — front to back.',
    iconKey: 'SiJavascript',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'languages',
  },
  {
    id: 'ts',
    name: 'TypeScript',
    monogram: 'TS',
    description: 'Typed superset of JS for safer, more maintainable codebases.',
    iconKey: 'SiTypescript',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'languages',
  },
  {
    id: 'dart',
    name: 'Dart',
    monogram: 'Da',
    description: 'Flutter-powered mobile app development for cross-platform UIs.',
    iconKey: 'SiDart',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'languages',
  },
  {
    id: 'py',
    name: 'Python',
    monogram: 'Py',
    description: 'Scripting, automation, and AI/ML experimentation.',
    iconKey: 'FaPython',
    level: 1,
    proficiencyLabel: 'learning',
    category: 'languages',
  },
  {
    id: 'sql',
    name: 'SQL',
    monogram: 'SQL',
    description: 'Relational data querying, schema design, and data manipulation.',
    iconKey: 'BsDatabase',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'languages',
  },
  {
    id: 'html',
    name: 'HTML',
    monogram: 'HTM',
    description: 'Semantic markup and accessible document structure for the web.',
    iconKey: 'FaHtml5',
    level: 3,
    proficiencyLabel: 'experienced',
    category: 'languages',
  },
  {
    id: 'css',
    name: 'CSS',
    monogram: 'CSS',
    description: 'Responsive layouts, animations, and modern styling techniques.',
    iconKey: 'FaCss3Alt',
    level: 3,
    proficiencyLabel: 'experienced',
    category: 'languages',
  },

  // ── Frontend ───────────────────────────────────────────────
  {
    id: 'react',
    name: 'React',
    monogram: 'Re',
    description: 'Building scalable and responsive modern web applications.',
    iconKey: 'FaReact',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'frontend',
  },
  {
    id: 'rn',
    name: 'React Native',
    monogram: 'RN',
    description: 'Cross-platform mobile apps sharing logic with React web projects.',
    iconKey: 'TbBrandReactNative',
    level: 1,
    proficiencyLabel: 'learning',
    category: 'frontend',
  },
  {
    id: 'tw',
    name: 'Tailwind CSS',
    monogram: 'TW',
    description: 'Utility-first styling for rapid, consistent UI development.',
    iconKey: 'SiTailwindcss',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'frontend',
  },
  {
    id: 'bs',
    name: 'Bootstrap',
    monogram: 'BS',
    description: 'Component-based CSS framework for responsive grid layouts.',
    iconKey: 'FaBootstrap',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'frontend',
  },
  {
    id: 'jsp',
    name: 'JSP',
    monogram: 'JSP',
    description: 'Java Server Pages for server-rendered dynamic web content.',
    iconKey: 'SiSpring',
    level: 1,
    proficiencyLabel: 'learning',
    category: 'frontend',
  },

  // ── Backend ────────────────────────────────────────────────
  {
    id: 'sboot',
    name: 'Spring Boot',
    monogram: 'SB',
    description: 'Production-grade Java REST APIs with minimal configuration.',
    iconKey: 'SiSpringboot',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'backend',
  },
  {
    id: 'smvc',
    name: 'Spring MVC',
    monogram: 'MVC',
    description: 'MVC pattern implementation for structured web Java applications.',
    iconKey: 'SiSpring',
    level: 1,
    proficiencyLabel: 'learning',
    category: 'backend',
  },
  {
    id: 'express',
    name: 'Express.js',
    monogram: 'Ex',
    description: 'Minimal Node.js framework for building fast HTTP servers and APIs.',
    iconKey: 'SiExpress',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'backend',
  },
  {
    id: 'node',
    name: 'Node.js',
    monogram: 'Nd',
    description: 'JavaScript runtime for scalable server-side application development.',
    iconKey: 'FaNodeJs',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'backend',
  },

  // ── Database ───────────────────────────────────────────────
  {
    id: 'mysql',
    name: 'MySQL',
    monogram: 'My',
    description: 'Relational database for structured data and complex joins.',
    iconKey: 'SiMysql',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'database',
  },
  {
    id: 'mongo',
    name: 'MongoDB',
    monogram: 'Mg',
    description: 'Flexible NoSQL document store for rapid iteration and scaling.',
    iconKey: 'SiMongodb',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'database',
  },
  {
    id: 'pg',
    name: 'PostgreSQL',
    monogram: 'PG',
    description: 'Advanced open-source relational database with rich feature set.',
    iconKey: 'SiPostgresql',
    level: 1,
    proficiencyLabel: 'learning',
    category: 'database',
  },
  {
    id: 'supa',
    name: 'Supabase',
    monogram: 'Sup',
    description: 'Open-source Firebase alternative with real-time capabilities.',
    iconKey: 'SiSupabase',
    level: 1,
    proficiencyLabel: 'learning',
    category: 'database',
  },

  // ── Tools & DevOps ─────────────────────────────────────────
  {
    id: 'git',
    name: 'Git',
    monogram: 'Git',
    description: 'Version control for collaborative and solo software projects.',
    iconKey: 'FaGitAlt',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'tools',
  },
  {
    id: 'gh',
    name: 'GitHub',
    monogram: 'GH',
    description: 'Remote repository hosting, pull requests, and team collaboration.',
    iconKey: 'FaGithub',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'tools',
  },
  {
    id: 'vsc',
    name: 'VS Code',
    monogram: 'VS',
    description: 'Primary IDE with extensions for productivity and debugging.',
    iconKey: 'VscVscode',
    level: 3,
    proficiencyLabel: 'experienced',
    category: 'tools',
  },
  {
    id: 'as',
    name: 'Android Studio',
    monogram: 'AS',
    description: 'IDE for Android and Flutter mobile application development.',
    iconKey: 'SiAndroidstudio',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'tools',
  },
  {
    id: 'pm',
    name: 'Postman',
    monogram: 'PM',
    description: 'API testing, documentation, and collaboration workspace.',
    iconKey: 'SiPostman',
    level: 2,
    proficiencyLabel: 'comfortable',
    category: 'tools',
  },
  {
    id: 'prisma',
    name: 'Prisma',
    monogram: 'Pr',
    description: 'Next-generation ORM for type-safe database access in Node.js.',
    iconKey: 'SiPrisma',
    level: 1,
    proficiencyLabel: 'learning',
    category: 'tools',
  },
];

/* ── Editable skill connections ("works well together") ────── */
export const skillConnections: ReadonlyArray<readonly [SkillId, SkillId]> = [
  ['js', 'ts'],
  ['js', 'node'],
  ['js', 'react'],
  ['js', 'express'],
  ['js', 'html'],
  ['js', 'rn'],
  ['ts', 'react'],
  ['ts', 'node'],
  ['ts', 'prisma'],
  ['java', 'sboot'],
  ['java', 'smvc'],
  ['java', 'jsp'],
  ['dart', 'as'],
  ['py', 'sql'],
  ['py', 'vsc'],
  ['sql', 'mysql'],
  ['sql', 'pg'],
  ['html', 'css'],
  ['html', 'jsp'],
  ['html', 'react'],
  ['css', 'tw'],
  ['css', 'bs'],
  ['css', 'react'],
  ['react', 'rn'],
  ['react', 'tw'],
  ['react', 'bs'],
  ['rn', 'as'],
  ['supa', 'react'],
  ['sboot', 'smvc'],
  ['sboot', 'mysql'],
  ['sboot', 'pg'],
  ['sboot', 'mongo'],
  ['sboot', 'pm'],
  ['smvc', 'jsp'],
  ['smvc', 'mysql'],
  ['node', 'express'],
  ['node', 'mongo'],
  ['node', 'pg'],
  ['node', 'supa'],
  ['express', 'mongo'],
  ['express', 'pm'],
  ['prisma', 'pg'],
  ['prisma', 'mysql'],
  ['prisma', 'mongo'],
  ['prisma', 'node'],
  ['supa', 'pg'],
  ['git', 'gh'],
  ['git', 'vsc'],
  ['gh', 'vsc'],
  ['vsc', 'js'],
  ['vsc', 'ts'],
];

/* ── Lookup helpers ────────────────────────────────────────── */
export const skillsById: Record<SkillId, Skill> = skills.reduce(
  (acc, skill) => {
    acc[skill.id] = skill;
    return acc;
  },
  {} as Record<SkillId, Skill>,
);

export const categoryByKey: Record<SkillCategoryKey, SkillCategory> = skillCategories.reduce(
  (acc, cat) => {
    acc[cat.key] = cat;
    return acc;
  },
  {} as Record<SkillCategoryKey, SkillCategory>,
);

/** Adjacency map: skill id -> connected skill ids (deduplicated, stable order) */
export const skillNeighbors: Record<SkillId, SkillId[]> = (() => {
  const map = {} as Record<SkillId, SkillId[]>;
  for (const s of skills) {
    map[s.id] = [];
  }
  for (const [a, b] of skillConnections) {
    if (!map[a].includes(b)) map[a].push(b);
    if (!map[b].includes(a)) map[b].push(a);
  }
  return map;
})();

/** Helper: get all skills for a given category key */
export function getSkillsByCategory(category: SkillCategoryKey): Skill[] {
  return skills.filter((s) => s.category === category);
}
