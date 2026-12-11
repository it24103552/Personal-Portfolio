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
  { label: 'Name',               value: 'Madushan A.H.K.',        iconKey: 'FiUser'       },
  { label: 'University',         value: 'SLIIT',                  iconKey: 'FiBook'       },
  { label: 'Degree',             value: 'BSc (Hons) in IT',       iconKey: 'FiAward'      },
  { label: 'Graduating',         value: '2028 (Expected)',         iconKey: 'FiCalendar'   },
  { label: 'Location',           value: 'Sri Lanka',              iconKey: 'FiMapPin'     },
];

/* ── Interests list ────────────────────────────────────────── */
export const interests: string[] = [
  'Full Stack Development',
  'Mobile Application Development',
  'Project Management',
  'AI-driven Software Development',
];

/* ── Bio paragraphs ────────────────────────────────────────── */
export const bio = {
  intro: `I chose Information Technology driven by a deep curiosity and a genuine passion for technology.
  Over time, that curiosity evolved into a focus on building meaningful software — from responsive web applications
  to cross-platform mobile experiences.`,

  body: `I thrive at the intersection of design and engineering, crafting solutions that are not only functional but
  intuitive to use. I particularly enjoy tackling real-world problems with clean, maintainable code, and I'm always
  exploring how emerging technologies — especially AI — can be integrated into modern development workflows.`,

  closing: `My long-term goal is to grow into a senior technology specialist, continuously learning and adapting
  as the industry evolves.`,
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
    value: 5,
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
    value: 2,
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
