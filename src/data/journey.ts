/**
 * src/data/journey.ts
 * ─────────────────────────────────────────────────────────────
 * Single source of truth for the My Journey section.
 *
 * All timeline entries, education, certifications, achievements,
 * currently learning items, and future roadmap goals live here in
 * one unified `journeyEntries` array. Tab views derive their lists
 * by filtering `journeyEntries` via `type` / tab definitions.
 */

import type {
  JourneyEntry,
  JourneyTabDefinition,
  TimelineEvent,
  EducationData,
  CertificationData,
  AchievementData,
  GoalData,
} from '@/types/journey.types';

export const journeyEntries: JourneyEntry[] = [
  // ── Timeline entries (exact original order preserved) ────────
  {
    id: 'timeline-python-fundamentals-2025',
    type: 'certificate',
    typeLabel: 'Certificate',
    icon: 'award',
    year: '2025',
    title: 'Python Fundamentals Training Course',
    organisation: 'University of Colombo School of Computing',
    description:
      'Successfully completed an 8-week (60-hour) Python Fundamentals training course conducted by the Computing Services Centre at UCSC, covering programming fundamentals, problem-solving and software development concepts.',
    inTimeline: true,
    credentialAction: {
      buttonText: 'View Certificate',
      disabled: false,
      statusText: 'Completed',
      credentialUrl: '/images/certificates/pcert.jpeg',
    },
  },
  {
    id: 'timeline-safari-management-2025',
    type: 'project',
    typeLabel: 'Project',
    icon: 'code',
    year: '2025',
    title: 'Wildlife Safari Trip Management System',
    organisation: 'SLIIT',
    description:
      'Designed and developed a full-stack web application that digitizes safari operations including booking management, guide scheduling, vehicle assignment and payment tracking.',
    technologies: [
      'Spring Boot',
      'Spring MVC',
      'MySQL',
      'Hibernate',
      'Bootstrap',
      'JavaScript',
      'GitHub',
    ],
    inTimeline: true,
  },
  {
    id: 'timeline-advanced-english-2025',
    type: 'certificate',
    typeLabel: 'Certificate',
    icon: 'book',
    year: '2025',
    title: 'Advanced Certificate in English',
    organisation: 'Britishway English Academy',
    description:
      'Completed an advanced English program focused on communication skills, professional writing and workplace English.',
    inTimeline: true,
    credentialAction: {
      buttonText: 'View Certificate',
      disabled: true,
      statusText: 'Coming Soon',
    },
  },
  {
    id: 'timeline-apparel-web-2026',
    type: 'project',
    typeLabel: 'Project',
    icon: 'shopping-bag',
    year: '2026',
    title: 'Online Apparel Selling and Feedback Management System',
    organisation: 'SLIIT',
    description:
      'Developed a modern e-commerce web application with order management, payment processing, customer feedback and administrative features.',
    technologies: [
      'Express',
      'Node',
      'MongoDB',
      'Supabase',
      'Prisma',
      'REST API',
      'JWT',
      'React',
      'GitHub',
    ],
    inTimeline: true,
  },
  {
    id: 'timeline-apparel-mobile-2026',
    type: 'project',
    typeLabel: 'Project',
    icon: 'smartphone',
    year: '2026',
    title: 'Online Apparel Mobile Application',
    organisation: 'SLIIT',
    description:
      'Developed a React Native mobile application extending the apparel management platform for mobile users.',
    inTimeline: true,
  },
  {
    id: 'timeline-toxic-comment-ml-2026',
    type: 'machine-learning',
    typeLabel: 'Machine Learning',
    icon: 'cpu',
    year: '2026',
    title: 'Toxic Comment Classification',
    organisation: 'SLIIT',
    description:
      'Built and evaluated multiple machine learning models for detecting toxic online comments using Natural Language Processing techniques.',
    technologies: ['Python', 'matplotlib', 'Pandas', 'SVM', 'GitHub'],
    inTimeline: true,
  },
  {
    id: 'timeline-construction-manager-2026',
    type: 'project',
    typeLabel: 'Project',
    icon: 'layers',
    year: '2026',
    title: 'Construction Work Manager',
    organisation: 'Personal Project',
    status: 'In Progress',
    inProgress: true,
    description:
      'Developing a Flutter application for managing construction projects, employees, quotations, invoices, customer management and payments using Supabase backend.',
    inTimeline: true,
  },

  // ── Education entry ──────────────────────────────────────────
  {
    id: 'edu-sliit-bsc-it',
    type: 'education',
    typeLabel: 'Education',
    icon: 'graduation-cap',
    year: 'Expected 2028',
    title: 'BSc (Hons) Information Technology',
    organisation: 'Sri Lanka Institute of Information Technology (SLIIT)',
    status: 'Current Undergraduate',
    inProgress: true,
    description:
      'Dedicated undergraduate software developer combining strong computer science foundations with hands-on full-stack web, mobile application, and database development.',
    meta: ['Expected Graduation: 2028', 'Sri Lanka'],
    highlights: [
      'Focus on Object-Oriented Software Engineering & Clean Architecture',
      'Active practical project development across Full-Stack Web & Mobile stacks',
      'Hands-on relational & NoSQL database design alongside academic Machine Learning coursework',
    ],
  },

  // ── Additional Certification entry ───────────────────────────
  {
    id: 'cert-mongodb-data-modeling-2026',
    type: 'certificate',
    typeLabel: 'Certificate',
    icon: 'award',
    year: '2026',
    title: 'MongoDB Data Modeling Path',
    organisation: 'MongoDB',
    description:
      'Successfully completed the MongoDB Data Modeling Path, covering CRUD operations, relational-to-document data modeling, schema design patterns and anti-patterns, advanced schema optimization, data transformation, indexing fundamentals, and performance optimization techniques. Developed practical knowledge of designing efficient, scalable and performance-oriented NoSQL database solutions.',
    credentialAction: {
      buttonText: 'View Certificate',
      disabled: false,
      statusText: 'Completed',
      credentialUrl: '/images/certificates/mcert.png',
    },
  },

  // ── Achievements entries ─────────────────────────────────────
  {
    id: 'ach-projects-completed',
    type: 'achievement',
    typeLabel: 'Achievement',
    icon: 'folder',
    year: '5+',
    title: 'Projects Completed',
    organisation: 'Milestone',
    description: 'Academic & Personal Full-Stack Apps',
    metric: { numericValue: 5, suffix: '+' },
  },
  {
    id: 'ach-technologies-used',
    type: 'achievement',
    typeLabel: 'Achievement',
    icon: 'terminal',
    year: '20+',
    title: 'Technologies Used',
    organisation: 'Milestone',
    description: 'Languages, Frameworks & Tools',
    metric: { numericValue: 20, suffix: '+' },
  },
  {
    id: 'ach-certificates',
    type: 'achievement',
    typeLabel: 'Achievement',
    icon: 'award',
    year: '2',
    title: 'Certificates',
    organisation: 'Milestone',
    description: 'Formal Institutional Training',
    metric: { numericValue: 2, suffix: '' },
  },
  {
    id: 'ach-current-focus',
    type: 'achievement',
    typeLabel: 'Achievement',
    icon: 'compass',
    year: 'Focus',
    title: 'Current Focus',
    organisation: 'Flutter & Full Stack Development',
    description: 'Cross-platform & Scalable Architectures',
    metric: { displayValue: 'Flutter & Full Stack Development' },
  },
  {
    id: 'ach-learning-mindset',
    type: 'achievement',
    typeLabel: 'Achievement',
    icon: 'trending-up',
    year: 'Mindset',
    title: 'Learning Mindset',
    organisation: 'Continuous',
    description: 'Always Exploring Modern Tech',
    metric: { displayValue: 'Continuous' },
  },

  // ── Roadmap: Currently Learning (active) ─────────────────────
  {
    id: 'goal-learn-flutter',
    type: 'learning',
    typeLabel: 'Currently Learning',
    icon: 'smartphone',
    year: 'Active',
    title: 'Flutter',
    organisation: 'Mobile Development',
    description:
      'Building multi-platform native mobile & web applications with declarative UI.',
  },
  {
    id: 'goal-learn-supabase',
    type: 'learning',
    typeLabel: 'Currently Learning',
    icon: 'database',
    year: 'Active',
    title: 'Supabase',
    organisation: 'Backend Architecture',
    description:
      'Open-source Postgres database, authentication, row-level security and real-time APIs.',
  },
  {
    id: 'goal-learn-ai-dev',
    type: 'learning',
    typeLabel: 'Currently Learning',
    icon: 'cpu',
    year: 'Active',
    title: 'AI-assisted Software Development',
    organisation: 'Productivity & Tooling',
    description:
      'Using modern AI-assisted coding tools and assistants responsibly to support debugging, testing, and software development workflows.',
  },
  {
    id: 'goal-learn-clean-arch',
    type: 'learning',
    typeLabel: 'Currently Learning',
    icon: 'layers',
    year: 'Active',
    title: 'Clean Architecture',
    organisation: 'Software Design',
    description:
      'Separation of concerns, domain-driven principles, maintainable and testable code patterns.',
  },
  {
    id: 'goal-learn-advanced-react',
    type: 'learning',
    typeLabel: 'Currently Learning',
    icon: 'code',
    year: 'Active',
    title: 'Advanced React',
    organisation: 'Frontend Engineering',
    description:
      'Performance optimization, concurrent rendering, custom hooks, and state management.',
  },

  // ── Roadmap: What's Next (planned future goals) ──────────────
  {
    id: 'next-goal-internship',
    type: 'roadmap',
    typeLabel: 'Planned',
    icon: 'briefcase',
    year: 'Next',
    title: 'Secure a Software Engineering Internship',
    organisation: 'Career Milestone',
    status: 'High Priority',
    planned: true,
    description:
      'Apply practical engineering skills in an enterprise development environment and collaborate with senior engineers.',
  },
  {
    id: 'next-goal-opensource',
    type: 'roadmap',
    typeLabel: 'Planned',
    icon: 'git-pull-request',
    year: 'Next',
    title: 'Contribute to Open Source',
    organisation: 'Community & Craft',
    planned: true,
    description:
      'Participate in community projects, submit pull requests, and collaborate with global developers.',
  },
  {
    id: 'next-goal-saas',
    type: 'roadmap',
    typeLabel: 'Planned',
    icon: 'cloud',
    year: 'Next',
    title: 'Build Production-ready SaaS Applications',
    organisation: 'Product Engineering',
    planned: true,
    description:
      'Launch real-world applications with robust authentication, billing, automated deployment, and monitoring.',
  },
  {
    id: 'next-goal-database-admin',
    type: 'roadmap',
    typeLabel: 'Planned',
    icon: 'database',
    year: 'Next',
    title: 'Strengthen Database Management & Administration Skills',
    organisation: 'Database Administration',
    planned: true,
    description:
      'Deepen practical skills in PostgreSQL, MySQL, and MongoDB schema optimization, indexing, backup strategies, and query performance tuning.',
  },
  {
    id: 'next-goal-graduate',
    type: 'roadmap',
    typeLabel: 'Planned',
    icon: 'award',
    year: '2028',
    title: 'Graduate with Strong Practical Experience',
    organisation: 'SLIIT',
    planned: true,
    description:
      'Combine academic honors at SLIIT with a rich portfolio of deployed systems and industry experience.',
  },
];

/**
 * Tab definitions derived directly from `journeyEntries`.
 */
export const JOURNEY_TABS: JourneyTabDefinition[] = [
  {
    id: 'timeline',
    label: 'Timeline',
    filter: (entry) => Boolean(entry.inTimeline),
  },
  {
    id: 'education',
    label: 'Education',
    filter: (entry) => entry.type === 'education',
  },
  {
    id: 'certifications',
    label: 'Certifications',
    filter: (entry) => entry.type === 'certificate',
  },
  {
    id: 'achievements',
    label: 'Achievements',
    filter: (entry) => entry.type === 'achievement',
  },
  {
    id: 'roadmap',
    label: 'Roadmap',
    filter: (entry) => entry.type === 'learning' || entry.type === 'roadmap',
  },
];

// ── Derived backward-compatible exports (zero duplicated strings) ──

export const journeyTimelineEvents: TimelineEvent[] = journeyEntries
  .filter((entry) => entry.inTimeline)
  .map((entry) => ({
    id: entry.id,
    year: entry.year ?? '',
    category: entry.typeLabel,
    title: entry.title,
    organization: entry.organisation,
    description: entry.description,
    technologies: entry.technologies,
    status: entry.status,
    iconName: entry.icon,
  }));

const educationEntry = journeyEntries.find((entry) => entry.type === 'education')!;

export const journeyEducationData: EducationData = {
  university: educationEntry.organisation,
  degree: educationEntry.title,
  expectedGraduation: '2028',
  country: 'Sri Lanka',
  badge: educationEntry.status ?? 'Current Undergraduate',
  description: educationEntry.description,
  highlights: educationEntry.highlights,
};

export const journeyCertificationsData: CertificationData[] = journeyEntries
  .filter((entry) => entry.type === 'certificate')
  .map((entry) => ({
    id: entry.id,
    title: entry.title,
    issuer: entry.organisation,
    description: entry.description,
    buttonText: entry.credentialAction?.buttonText ?? 'View Certificate',
    disabled: entry.credentialAction?.disabled ?? true,
    statusText: entry.credentialAction?.statusText ?? 'Coming Soon',
    year: entry.year,
    credentialUrl: entry.credentialAction?.credentialUrl,
  }));

export const journeyAchievementsData: AchievementData[] = journeyEntries
  .filter((entry) => entry.type === 'achievement')
  .map((entry) => ({
    id: entry.id,
    label: entry.title,
    numericValue: entry.metric?.numericValue,
    displayValue: entry.metric?.displayValue,
    suffix: entry.metric?.suffix,
    description: entry.description,
    iconName: entry.icon,
  }));

export const journeyCurrentGoals: GoalData[] = journeyEntries
  .filter((entry) => entry.type === 'learning')
  .map((entry) => ({
    id: entry.id,
    title: entry.title,
    category: entry.organisation,
    description: entry.description,
    iconName: entry.icon,
    status: entry.status,
  }));

export const journeyNextGoals: GoalData[] = journeyEntries
  .filter((entry) => entry.type === 'roadmap')
  .map((entry) => ({
    id: entry.id,
    title: entry.title,
    description: entry.description,
    iconName: entry.icon,
    status: entry.status,
  }));
