/**
 * about.ts
 * ─────────────────────────────────────────────────────────────
 * All data rendered exclusively in the About and Stats sections.
 * Centralised here so copy updates never touch component code.
 */

/* ── Quick-facts panel ─────────────────────────────────────── */
export interface QuickFact {
  label: string;
  value: string;
  iconKey: string;
}

export const quickFacts: QuickFact[] = [
  { label: 'Name', value: 'Madushan A.H.K.', iconKey: 'FiUser' },
  { label: 'University', value: 'SLIIT', iconKey: 'FiBook' },
  { label: 'Degree', value: 'BSc (Hons) in IT', iconKey: 'FiAward' },
  { label: 'Graduating', value: '2028 (Expected)', iconKey: 'FiCalendar' },
  { label: 'Location', value: 'Sri Lanka', iconKey: 'FiMapPin' },
];

/* ── Interests list ────────────────────────────────────────── */
export const interests: string[] = [
  'Software Engineering',
  'Full Stack Development',
  'Mobile Application Development',
  'Database Administration',
];

/* ── Bio paragraphs ────────────────────────────────────────── */
export const bio = {
  intro: `I chose Information Technology driven by curiosity and a genuine passion for building practical software.
  Over time, that curiosity evolved into hands-on development across full-stack web applications, cross-platform
  mobile apps, and relational and NoSQL database systems.`,

  body: `I enjoy designing clean, maintainable application architectures — from responsive React interfaces and
  Flutter mobile experiences to Node.js, Express.js, and Spring Boot REST APIs backed by MySQL, MongoDB,
  PostgreSQL, and Supabase. I also explore modern AI-assisted development tools where they genuinely improve
  code quality and productivity.`,

  closing: `I am aiming to contribute as a Software Developer, Software Engineer, Full Stack Developer, or Mobile
  Application Developer, while continuing to strengthen my skills in database management and administration
  toward future Database Administrator responsibilities.`,
};

/* ── Animated stat cards ───────────────────────────────────── */
export interface StatCard {
  value: number;
  suffix: string;
  label: string;
  iconKey: string;
  description: string;
}

export const statCards: StatCard[] = [
  {
    value: 6,
    suffix: '+',
    label: 'Projects Completed',
    iconKey: 'FiCode',
    description: 'Real-world apps built end-to-end',
  },
  {
    value: 15,
    suffix: '+',
    label: 'Technologies',
    iconKey: 'FiLayers',
    description: 'Languages, frameworks, and tools',
  },
  {
    value: 3,
    suffix: '',
    label: 'Certificates',
    iconKey: 'FiAward',
    description: 'Industry-recognised credentials',
  },
  {
    value: 0,
    suffix: '∞',
    label: 'Learning',
    iconKey: 'FiTrendingUp',
    description: 'Continuous growth, every day',
  },
];
