/**
 * src/data/journey.ts
 * ─────────────────────────────────────────────────────────────
 * Single source of truth for the Journey section.
 * Contains Timeline events, Education, Certifications, Achievements,
 * Currently Learning goals, and Future Roadmap goals.
 *
 * NO HARDCODED CONTENT inside UI components — all text, badges,
 * icons, and metadata live here so the section scales effortlessly
 * as new projects, certificates, or roles are added.
 */

import type {
  TimelineEvent,
  EducationData,
  CertificationData,
  AchievementData,
  GoalData,
} from '@/types/journey.types';

export const journeyTimelineEvents: TimelineEvent[] = [
  {
    id: 'timeline-python-fundamentals-2025',
    year: '2025',
    category: 'Certificate',
    title: 'Python Fundamentals Training Course',
    organization: 'University of Colombo',
    description:
      'Successfully completed a Python fundamentals training program covering programming fundamentals, problem-solving and software development concepts.',
    iconName: 'FiAward',
  },
  {
    id: 'timeline-safari-management-2025',
    year: '2025',
    category: 'Project',
    title: 'Wildlife Safari Trip Management System',
    organization: 'SLIIT',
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
    iconName: 'FiCode',
  },
  {
    id: 'timeline-advanced-english-2025',
    year: '2025',
    category: 'Certificate',
    title: 'Advanced Certificate in English',
    organization: 'Britishway English Academy',
    description:
      'Completed an advanced English program focused on communication skills, professional writing and workplace English.',
    iconName: 'FiBookOpen',
  },
  {
    id: 'timeline-apparel-web-2026',
    year: '2026',
    category: 'Project',
    title: 'Online Apparel Selling and Feedback Management System',
    organization: 'SLIIT',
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
    iconName: 'FiShoppingBag',
  },
  {
    id: 'timeline-apparel-mobile-2026',
    year: '2026',
    category: 'Project',
    title: 'Online Apparel Mobile Application',
    organization: 'SLIIT',
    description:
      'Developed a React Native mobile application extending the apparel management platform for mobile users.',
    iconName: 'FiSmartphone',
  },
  {
    id: 'timeline-toxic-comment-ml-2026',
    year: '2026',
    category: 'Machine Learning',
    title: 'Toxic Comment Classification',
    organization: 'SLIIT',
    description:
      'Built and evaluated multiple machine learning models for detecting toxic online comments using Natural Language Processing techniques.',
    technologies: [
      'Python',
      'matplotlib',
      'Pandas',
      'SVM',
      'GitHub',
    ],
    iconName: 'FiCpu',
  },
  {
    id: 'timeline-construction-manager-2026',
    year: '2026',
    category: 'Project',
    title: 'Construction Work Manager',
    organization: 'Personal Project',
    status: 'In Progress',
    description:
      'Developing a Flutter application for managing construction projects, employees, quotations, invoices, customer management and payments using Supabase backend.',
    iconName: 'FiLayers',
  },
];

export const journeyEducationData: EducationData = {
  university: 'Sri Lanka Institute of Information Technology (SLIIT)',
  degree: 'BSc (Hons) Information Technology',
  expectedGraduation: '2028',
  country: 'Sri Lanka',
  badge: 'Current Undergraduate',
  description:
    'Dedicated undergraduate software developer combining strong theoretical computer science foundations with hands-on full-stack engineering and mobile application development.',
  highlights: [
    'Focus on Object-Oriented Software Engineering & Clean Architecture',
    'Active practical project development across Full-Stack Web & Mobile stacks',
    'Continuous exploration of Machine Learning and AI-assisted development tools',
  ],
};


export const journeyCertificationsData: CertificationData[] = [
  {
    id: 'cert-python-colombo-2025',
    title: 'Python Fundamentals Training Course',
    issuer: 'University of Colombo',
    description:
      'Successfully completed a Python fundamentals training program covering programming fundamentals, problem-solving and software development concepts.',
    buttonText: 'View Certificate',
    disabled: true,
    statusText: 'Coming Soon',
    year: '2025',
  },
  {
    id: 'cert-english-britishway-2025',
    title: 'Advanced Certificate in English',
    issuer: 'Britishway English Academy',
    description:
      'Completed an advanced English program focused on communication skills, professional writing and workplace English.',
    buttonText: 'View Certificate',
    disabled: true,
    statusText: 'Coming Soon',
    year: '2025',
  },
  {
    id: 'cert-mongodb-data-modeling-2026',
    title: 'MongoDB Data Modeling Path',
    issuer: 'MongoDB',
    description:
      'Successfully completed the MongoDB Data Modeling Path, covering CRUD operations, relational-to-document data modeling, schema design patterns and anti-patterns, advanced schema optimization, data transformation, indexing fundamentals, and performance optimization techniques. Developed practical knowledge of designing efficient, scalable and performance-oriented NoSQL database solutions.',
    buttonText: 'View Certificate',
    disabled: false,
    statusText: 'Completed',
    year: '2026',
  },
];

export const journeyAchievementsData: AchievementData[] = [
  {
    id: 'ach-projects-completed',
    label: 'Projects Completed',
    numericValue: 5,
    suffix: '+',
    description: 'Academic & Personal Full-Stack Apps',
    iconName: 'FiFolder',
  },
  {
    id: 'ach-technologies-used',
    label: 'Technologies Used',
    numericValue: 20,
    suffix: '+',
    description: 'Languages, Frameworks & Tools',
    iconName: 'FiTerminal',
  },
  {
    id: 'ach-certificates',
    label: 'Certificates',
    numericValue: 2,
    suffix: '',
    description: 'Formal Institutional Training',
    iconName: 'FiAward',
  },
  {
    id: 'ach-current-focus',
    label: 'Current Focus',
    displayValue: 'Flutter & Full Stack Development',
    description: 'Cross-platform & Scalable Architectures',
    iconName: 'FiCompass',
  },
  {
    id: 'ach-learning-mindset',
    label: 'Learning Mindset',
    displayValue: 'Continuous',
    description: 'Always Exploring Modern Tech',
    iconName: 'FiTrendingUp',
  },
];

export const journeyCurrentGoals: GoalData[] = [
  {
    id: 'goal-learn-flutter',
    title: 'Flutter',
    category: 'Mobile Development',
    description: 'Building multi-platform native mobile & web applications with declarative UI.',
    iconName: 'FiSmartphone',
  },
  {
    id: 'goal-learn-supabase',
    title: 'Supabase',
    category: 'Backend Architecture',
    description: 'Open-source Postgres database, authentication, row-level security and real-time APIs.',
    iconName: 'FiDatabase',
  },
  {
    id: 'goal-learn-ai-dev',
    title: 'AI-assisted Software Development',
    category: 'Productivity & Tooling',
    description: 'Integrating LLMs, agentic workflows, and AI assistants to accelerate engineering speed.',
    iconName: 'FiCpu',
  },
  {
    id: 'goal-learn-clean-arch',
    title: 'Clean Architecture',
    category: 'Software Design',
    description: 'Separation of concerns, domain-driven principles, maintainable and testable code patterns.',
    iconName: 'FiLayers',
  },
  {
    id: 'goal-learn-advanced-react',
    title: 'Advanced React',
    category: 'Frontend Engineering',
    description: 'Performance optimization, concurrent rendering, custom hooks, and state management.',
    iconName: 'FiCode',
  },
];

export const journeyNextGoals: GoalData[] = [
  {
    id: 'next-goal-internship',
    title: 'Secure a Software Engineering Internship',
    description:
      'Apply practical engineering skills in an enterprise development environment and collaborate with senior engineers.',
    iconName: 'FiBriefcase',
    status: 'High Priority',
  },
  {
    id: 'next-goal-opensource',
    title: 'Contribute to Open Source',
    description:
      'Participate in community projects, submit pull requests, and collaborate with global developers.',
    iconName: 'FiGitPullRequest',
  },
  {
    id: 'next-goal-saas',
    title: 'Build Production-ready SaaS Applications',
    description:
      'Launch real-world applications with robust authentication, billing, automated deployment, and monitoring.',
    iconName: 'FiCloud',
  },
  {
    id: 'next-goal-ai-deepen',
    title: 'Deepen AI-driven Software Development Skills',
    description:
      'Master prompt engineering, model integration, and custom AI tools for modern engineering workflows.',
    iconName: 'FiCpu',
  },
  {
    id: 'next-goal-graduate',
    title: 'Graduate with Strong Practical Experience',
    description:
      'Combine academic honors at SLIIT with a rich portfolio of deployed systems and industry experience.',
    iconName: 'FiAward',
  },
];
