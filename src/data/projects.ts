/**
 * projects.ts
 * ─────────────────────────────────────────────────────────────
 * Single source of truth for all portfolio project entries.
 *
 * To add a new project: append an object to the `projects` array.
 * The UI components derive everything from this file — no component
 * changes are required when adding or editing projects.
 *
 * TODO markers:
 *   - github / live / demo → replace null with real URL
 *   - thumbnail / images   → replace null / [] with /public paths
 */

import type {
  Project,
  FilterOption,
} from '@/types/project.types';

/* ── Filter bar options ────────────────────────────────────── */
export const filterOptions: FilterOption[] = [
  { key: 'all', label: 'All' },
  { key: 'fullstack', label: 'Full Stack' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'ml', label: 'Machine Learning' },
  { key: 'in-progress', label: 'In Progress' },
];

/* ── Project entries ────────────────────────────────────────── */
export const projects: Project[] = [

  /* ──────────────────────────────────────────────────────────
     1. Wildlife Safari Trip Management System
  ────────────────────────────────────────────────────────── */
  {
    slug: 'safari',
    title: 'Web-based Wildlife Safari Trip Management System',
    shortDescription:
      'A full-stack web application that digitizes wildlife safari operations — bookings, guide scheduling, vehicle management, payments, and customer feedback.',
    longDescription: `Developed during the Software Engineering module at SLIIT, this team project tackles a real business problem faced by wildlife safari operators in Sri Lanka. The system replaces manual, paper-based processes with a fully digital workflow covering every touchpoint of the safari experience.

The application implements a layered MVC architecture using Spring Boot on the backend and JSP/Bootstrap on the frontend, connected to a MySQL relational database. AJAX is used for dynamic page updates without full reloads, providing a smoother user experience.

My primary contribution was the Guide Scheduling System, which handles availability tracking, trip assignments, and scheduling conflict resolution.`,
    categoryLabel: 'Full Stack Web Application',
    category: 'fullstack',
    status: 'completed',
    year: 2024,
    technologies: [
      'Spring Boot', 'Spring MVC', 'Spring Data JPA',
      'Hibernate', 'JSP', 'Bootstrap', 'JavaScript', 'AJAX', 'MySQL',
    ],
    role: 'Guide Scheduling System — Module Lead',
    teamSize: 6,
    duration: '3 months',
    features: [
      'Trip Booking & Reservation Management',
      'Guide Scheduling & Availability Tracking',
      'Vehicle Assignment & Fleet Management',
      'Customer Feedback & Rating System',
      'Payment Tracking & Invoicing',
      'Role-based Authentication (Admin / Guide / Customer)',
    ],
    learningPoints: [
      'Agile development methodology with sprints and code reviews',
      'Team collaboration and Git-based version control workflows',
      'MVC architecture and layered application design',
      'Relational database design and JPA/Hibernate ORM mapping',
      'Business logic implementation for scheduling and conflict resolution',
    ],
    links: {
      github: null, // TODO: Add GitHub repository URL
      live: null, // TODO: Add live demo URL
      demo: null, // TODO: Add demo video URL
    },
    thumbnail: null, // TODO: Add /public/images/projects/safari.jpg
    image: null,
    gradientColors: ['#1e1b4b', '#4c1d95'],
    layers: [
      ['Interface', ['JSP', 'Bootstrap', 'JavaScript', 'AJAX']],
      ['Logic', ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate']],
      ['Data', ['MySQL']],
    ],
    architecture: {
      layers: [
        ['Interface', ['JSP', 'Bootstrap', 'JavaScript', 'AJAX']],
        ['Logic', ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate']],
        ['Data', ['MySQL']],
      ],
      image: null,
    },
    database: {
      image: '/images/projects/TripSystemER.png',
      entities: ['Guide', 'Schedule', 'Trip Assignment'],
    },
    recruiterSummary: [
      'Owned the Guide Scheduling subsystem end-to-end across schema, JPA repositories, services, and JSP views.',
      'Built time-window conflict detection to eliminate double-bookings across concurrent safari assignments.',
      'Delivered within a 6-developer Agile sprint workflow using module-level Git branching and weekly integration.',
    ],
    skillsDemonstrated: [
      'Spring Boot MVC',
      'JPA / Hibernate ORM',
      'Conflict Detection Logic',
      'Relational Schema Design',
      'Agile Sprint Delivery',
    ],
    images: [],   // TODO: Add screenshot paths
    featured: true,

    myContribution: `As the Guide Scheduling Module Lead, I designed and built the entire scheduling subsystem from the ground up. This included the guide availability calendar, the assignment algorithm that resolves scheduling conflicts, and the admin dashboard views for managing guide rosters. I was solely responsible for the database schema for guides, schedules, and trip assignments, as well as the corresponding Spring Data JPA repositories and service layer logic.`,

    overview: {
      problem: `Wildlife safari operators in Sri Lanka relied entirely on paper-based records and phone calls to manage guide assignments, vehicle bookings, and customer payments. This led to scheduling conflicts, double-bookings, lost revenue from untracked payments, and poor customer experience due to lack of visibility into booking status.`,
      audience: `The system targets wildlife safari business operators and their teams — specifically administrators who manage day-to-day operations, safari guides who need to view their assigned trips, and customers who want to book, pay for, and track their safari experiences online.`,
      rationale: `This project was developed as part of the Software Engineering module at SLIIT, with the goal of applying real-world software engineering practices — requirements gathering, sprint-based development, and team collaboration — to solve an actual business problem. The project was also an opportunity to practice enterprise Java development with Spring Boot in a structured, production-like codebase.`,
    },

    techStack: {
      backend: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'AJAX'],
      frontend: ['JSP (JavaServer Pages)', 'Bootstrap 5', 'JavaScript', 'CSS3'],
      database: ['MySQL'],
      tools: ['Git', 'GitHub', 'IntelliJ IDEA', 'Maven', 'Postman'],
    },

    challenges: [
      {
        title: 'Scheduling Conflict Resolution',
        description: 'Guides could be double-booked across overlapping trips if concurrent bookings were not handled carefully, leading to data inconsistency.',
        resolution: 'Implemented a conflict-detection service that queries the guide\'s assigned trips within a time window before allowing a new assignment, and surfaces a clear error message to the admin.',
      },
      {
        title: 'Team Codebase Coordination',
        description: 'Six developers working on different modules in the same codebase caused frequent merge conflicts and integration issues, especially around shared database entities.',
        resolution: 'Adopted a strict Git branching strategy (one branch per module), held weekly integration sessions, and defined shared database schema conventions early in the project.',
      },
      {
        title: 'Session Management & Role-based Access',
        description: 'Ensuring that admins, guides, and customers only accessed their respective views without a mature authentication framework was complex.',
        resolution: 'Implemented a lightweight session-based access control mechanism using Spring\'s HandlerInterceptor to redirect unauthorized requests before controllers executed.',
      },
    ],

    learnings: [
      {
        title: 'Agile Sprint Planning',
        description: 'For the first time I experienced structured sprint planning, retrospectives, and story point estimation in a team of six. This changed how I think about breaking work into deliverable units.',
        category: 'process',
      },
      {
        title: 'JPA Entity Relationships',
        description: 'Designing bidirectional @OneToMany / @ManyToOne relationships with Hibernate taught me how the ORM translates Java object graphs to SQL joins, and the performance implications of lazy vs. eager loading.',
        category: 'technical',
      },
      {
        title: 'Conflict-Driven Collaboration',
        description: 'Resolving technical disagreements constructively — particularly around database schema decisions — was a key interpersonal skill I developed during this project.',
        category: 'collaboration',
      },
      {
        title: 'Module Ownership',
        description: 'Taking end-to-end ownership of the scheduling module — from database design through the service layer to the JSP views — built my confidence in delivering a full vertical slice independently.',
        category: 'management',
      },
    ],

    futureImprovements: [
      {
        title: 'Real-time Notifications',
        description: 'Push notifications to guides when they are assigned or reassigned to a trip, using WebSockets or server-sent events.',
        priority: 'high',
        icon: '🔔',
      },
      {
        title: 'Mobile Application',
        description: 'A companion React Native app for guides to view their schedule, mark arrival, and submit trip reports from the field.',
        priority: 'high',
        icon: '📱',
      },
      {
        title: 'Analytics Dashboard',
        description: 'A revenue and trip analytics dashboard for business owners showing peak seasons, popular routes, and guide performance metrics.',
        priority: 'medium',
        icon: '📊',
      },
      {
        title: 'Online Payment Gateway',
        description: 'Integration with a real payment gateway (Stripe or local provider) to replace the manual payment tracking system.',
        priority: 'medium',
        icon: '💳',
      },
    ],

    relatedSlugs: ['apparel-web', 'toxic-comment-classification', 'work-manager'],
  },

  /* ──────────────────────────────────────────────────────────
     2. Online Apparel Selling and Feedback Management System (Web)
  ────────────────────────────────────────────────────────── */
  {
    slug: 'apparel-web',
    title: 'Online Apparel Selling and Feedback Management System',
    shortDescription:
      'A full-stack e-commerce platform for apparel sales with product management, order processing, payment integration, and customer feedback.',
    longDescription: `A comprehensive e-commerce web application built as a team project, supporting the complete customer journey from product browsing to order fulfilment and post-purchase feedback.

The platform includes separate portals for administrators and customers. The admin portal covers inventory management, order processing, and sales reporting. The customer-facing portal offers a clean shopping experience with product search, cart management, and a review system.

My specific contribution was the Orders & Payments module, responsible for the end-to-end transaction flow including order creation, payment processing, and invoice generation.`,
    categoryLabel: 'Full Stack E-Commerce',
    category: 'fullstack',
    status: 'completed',
    year: 2024,
    technologies: [
      'Java', 'JSP', 'Servlet', 'Bootstrap', 'JavaScript', 'MySQL',
    ],
    role: 'Orders & Payments Module',
    teamSize: 5,
    duration: '2 months',
    features: [
      'Product Catalogue with Search & Filtering',
      'Shopping Cart & Wishlist Management',
      'Order Processing & Status Tracking',
      'Payment Integration & Invoice Generation',
      'Customer Reviews & Star Rating System',
      'Admin Dashboard with Sales Analytics',
      'Inventory & Stock Management',
    ],
    learningPoints: [
      'E-commerce workflow design and UX patterns',
      'Session management and secure authentication in Java Servlets',
      'Payment flow implementation and data integrity',
      'Complex SQL queries for reporting and analytics',
      'Component-level responsibility in a team codebase',
    ],
    links: {
      github: null, // TODO: Add GitHub repository URL
      live: null, // TODO: Add live demo URL
      demo: null, // TODO: Add demo video URL
    },
    thumbnail: '/images/projects/rich-apparal-web/rich-apparel-homepage.png',
    image: null,
    gradientColors: ['#0c1a2e', '#0c4a6e'],
    layers: [
      ['Interface', ['JSP', 'Bootstrap', 'JavaScript']],
      ['Logic', ['Java', 'Servlet']],
      ['Data', ['MySQL']],
    ],
    architecture: {
      layers: [
        ['Interface', ['JSP', 'Bootstrap', 'JavaScript']],
        ['Logic', ['Java', 'Servlet']],
        ['Data', ['MySQL']],
      ],
      image: null,
    },
    database: {
      image: null,
      entities: ['Orders', 'Order Items', 'Payments', 'Inventory'],
    },
    recruiterSummary: [
      'Built the Orders & Payments module end-to-end from checkout pipeline to payment tracking and PDF invoices.',
      'Protected multi-table writes with explicit JDBC transactions and conditional SQL stock checks to prevent overselling.',
      'Designed HTTP session cart persistence that merges seamlessly into authenticated user accounts upon login.',
    ],
    skillsDemonstrated: [
      'Java Servlets & JSP',
      'JDBC Transactions',
      'Session Management',
      'SQL Analytics',
      'Cross-module Integration',
    ],
    images: ['/images/projects/rich-apparal-web/Screenshot 1.png',
      '/images/projects/rich-apparal-web/Screenshot 2.png',
      '/images/projects/rich-apparal-web/Screenshot 3.png',
      '/images/projects/rich-apparal-web/Screenshot 4.png'],
    featured: true,

    myContribution: `I owned the Orders & Payments module end-to-end. This covered the shopping cart to checkout pipeline, order creation in the database, payment status tracking, and the invoice PDF generation feature. I also designed the database schema for the orders, order_items, and payments tables, and wrote the SQL queries for the admin's order management dashboard.`,

    overview: {
      problem: `Small apparel businesses in Sri Lanka had no affordable way to sell products online with a complete order and payment management system. Existing solutions were too expensive or too generic, requiring businesses to juggle multiple tools for inventory, orders, and customer communication.`,
      audience: `The platform serves two groups: small-to-medium apparel business owners who need a complete admin portal to manage their catalogue, orders, and payments; and their customers who want a smooth online shopping experience with order tracking and the ability to leave reviews.`,
      rationale: `This project was the semester-long deliverable for the Web Application Development module at SLIIT. The goal was to implement a complete, multi-role web application using core Java web technologies (Servlets, JSP) without a high-level framework, to build a strong understanding of the underlying HTTP request/response model and session-based authentication.`,
    },

    techStack: {
      backend: ['Java Servlet API', 'JSP (JavaServer Pages)', 'Apache Tomcat'],
      frontend: ['Bootstrap 5', 'JavaScript', 'CSS3', 'HTML5'],
      database: ['MySQL', 'JDBC'],
      tools: ['Git', 'GitHub', 'Eclipse IDE', 'Apache Maven', 'DBeaver'],
    },

    challenges: [
      {
        title: 'Transactional Order Creation',
        description: 'Creating an order involves writing to multiple tables (orders, order_items, payment, inventory) atomically. A failure midway would leave the database in an inconsistent state.',
        resolution: 'Wrapped the entire order creation flow in a JDBC transaction with explicit commit/rollback, ensuring all writes succeed or none persist.',
      },
      {
        title: 'Session-based Cart Persistence',
        description: 'The shopping cart needed to survive page navigation and be migrated to an authenticated user account upon login, without losing items.',
        resolution: 'Stored the cart in the HTTP session as a serializable Java object. On login, merged the session cart with any existing saved cart from the database.',
      },
      {
        title: 'Preventing Stock Overselling',
        description: 'Concurrent order submissions for a low-stock item could cause the inventory to go negative if not handled carefully.',
        resolution: 'Used a SQL UPDATE with a WHERE stock > quantity condition and checked affected rows to detect and reject orders that would exceed available stock.',
      },
    ],

    learnings: [
      {
        title: 'HTTP Session Mechanics',
        description: 'Building authentication and cart management without Spring Security forced me to deeply understand how HTTP sessions work — cookies, session IDs, and server-side session storage.',
        category: 'technical',
      },
      {
        title: 'Database Transaction Design',
        description: 'Handling multi-table writes with JDBC transactions taught me the importance of atomicity and how to design rollback strategies for complex business operations.',
        category: 'technical',
      },
      {
        title: 'E-commerce UX Patterns',
        description: 'Researching how successful e-commerce sites (Shopify, Amazon) structure their checkout flows influenced how I designed the order pipeline and status communication.',
        category: 'design',
      },
      {
        title: 'Cross-module Integration',
        description: 'My Orders module depended on the Inventory module (owned by a teammate). Coordinating interface contracts early avoided breaking changes during integration.',
        category: 'collaboration',
      },
    ],

    futureImprovements: [
      {
        title: 'Migrate to Spring Boot',
        description: 'Refactor the application using Spring Boot to leverage dependency injection, Spring Security, and Spring Data JPA for cleaner, more maintainable code.',
        priority: 'high',
        icon: '🔄',
      },
      {
        title: 'Payment Gateway Integration',
        description: 'Replace the mock payment system with a real payment gateway integration (Stripe or PayHere for Sri Lanka).',
        priority: 'high',
        icon: '💳',
      },
      {
        title: 'Email Notifications',
        description: 'Send automated order confirmation, dispatch, and delivery emails to customers using JavaMail or a transactional email API.',
        priority: 'medium',
        icon: '📧',
      },
      {
        title: 'Advanced Search & Filtering',
        description: 'Add full-text search, price range filters, and sorting options to the product catalogue to improve discoverability.',
        priority: 'low',
        icon: '🔍',
      },
    ],

    relatedSlugs: ['apparel-mobile', 'safari', 'work-manager'],
  },

  /* ──────────────────────────────────────────────────────────
     3. Personal Portfolio Website
  ────────────────────────────────────────────────────────── */
  {
    slug: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    shortDescription:
      'A modern and interactive personal portfolio website designed and developed to showcase my professional identity, technical expertise, projects, and software development journey.',
    longDescription: `A self-developed personal web application designed and engineered to present my software engineering background, technical skills, academic journey, certifications, and project case studies in a single cohesive experience.

Built with React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Vite, the application separates all content into strongly typed data modules under src/data/ and pairs reusable UI components with custom HTML5 Canvas visuals and dual dark/light design tokens.

Every project is backed by a dedicated case-study route (/projects/:slug) featuring dynamic SEO metadata, structured engineering breakdowns, interactive architecture diagrams, and responsive layouts tailored across desktop, tablet, and mobile viewports.`,
    categoryLabel: 'Personal Project',
    category: 'other',
    status: 'completed',
    year: 2026,
    technologies: [
      'React', 'TypeScript', 'Tailwind CSS', 'Vite',
      'Framer Motion', 'React Router', 'HTML5 Canvas', 'CSS3',
    ],
    role: 'Frontend Developer & UI/UX Designer (Solo Project)',
    teamSize: 1,
    duration: 'Ongoing',
    features: [
      'Interactive Hero with Character-Decoding Name, Role Typewriter & 3D Glass Terminal',
      'About Section with Holographic 3D ID Card, Degree Progress & Animated Stats',
      'Interactive HTML5 Canvas Skill Constellation Map with Domain & Proficiency Filters',
      'My Journey Section with Segmented Tabs (Timeline, Education, Certifications, Achievements, Roadmap)',
      'Searchable & Category-Filterable Projects Showcase with Dedicated Case-Study Pages',
      'Contact Section with Validated Form, Subject Quick-Picks, Copy Toast & Transmission Canvas',
      'Direct PDF Resume Download Integrated in Both Hero and Contact Sections',
      'OS-Aware Dark & Light Theme Switching with Pre-Paint Persistence',
      'Responsive Sticky Navigation with Active Scroll-Spy, Mobile Drawer & Reduced-Motion Support',
    ],
    learningPoints: [
      'Designing a scalable React 19 + TypeScript component architecture backed by typed data modules',
      'Building lightweight HTML5 Canvas interactions with DPR capping, IntersectionObserver pausing, and reduced-motion fallbacks',
      'Maintaining a dual-theme CSS custom property token system across dark and light modes',
      'Implementing React Router v7 lazy route splitting, Vite vendor chunking, and dynamic per-route SEO/JSON-LD',
      'Configuring Vercel SPA rewrites, immutable asset caching, and HTTP security headers (CSP, HSTS, Permissions-Policy)',
    ],
    links: {
      github: 'https://github.com/it24103552/Personal-Portfolio',
      live: null, // TODO: Add live deployed portfolio URL
      demo: null, // TODO: Add demo video URL (optional)
    },
    thumbnail: '/images/projects/my-portfolio/Portfolio.png',
    image: null,
    gradientColors: ['#0f172a', '#312e81'],
    layers: [
      ['Presentation', ['React', 'Tailwind CSS', 'Framer Motion', 'HTML5 Canvas']],
      ['Application', ['TypeScript', 'React Router', 'ThemeContext', 'Custom Hooks']],
      ['Data & Build', ['Typed Data Modules', 'Design Tokens', 'Vite']],
    ],
    architecture: {
      layers: [
        ['Presentation', ['React', 'Tailwind CSS', 'Framer Motion', 'HTML5 Canvas']],
        ['Application', ['TypeScript', 'React Router', 'ThemeContext', 'Custom Hooks']],
        ['Data & Build', ['Typed Data Modules', 'Design Tokens', 'Vite']],
      ],
      image: null,
    },
    database: {
      image: null,
      entities: [
        'Public Profile',
        'Projects & Case Studies',
        'Skills & Connections',
        'Journey Timeline',
        'Contact Config',
      ],
    },
    recruiterSummary: [
      'Self-designed and developed a responsive React 19 + TypeScript SPA featuring dedicated project case-study routes (/projects/:slug).',
      'Engineered custom HTML5 Canvas interactions (hero particles, 27-node skill map, architecture diagram, contact transmission) with off-screen pausing and reduced-motion support.',
      'Organized all content in strongly typed data modules with dual dark/light CSS tokens, lazy-loaded routes, manual Vite vendor chunking, and Vercel security headers.',
    ],
    skillsDemonstrated: [
      'React 19 & TypeScript',
      'UI/UX & Design Tokens',
      'HTML5 Canvas Visuals',
      'Accessible SPA Routing',
      'Performance & SEO',
    ],
    images: [], // TODO: Add screenshot paths under /public/images/projects/personal-portfolio/
    featured: true,

    myContribution: `This is a self-developed solo personal project that I designed, architected, and implemented end-to-end. My work spans the visual design language and dual-theme CSS token system, reusable UI components, interactive section experiences (Hero 3D terminal, holographic About card, Canvas skill constellation map, tabbed Journey timeline, searchable Projects grid, and validated Contact form), typed data architecture, dynamic case-study routing with per-page SEO metadata, accessibility support, and Vercel deployment configuration.`,

    overview: {
      problem: `Traditional static resumes and brief profile links do not give recruiters or collaborators enough context to evaluate how a developer structures frontend architecture, handles responsive UI/UX, or approaches technical trade-offs across projects.`,
      audience: `Technical recruiters, hiring managers reviewing software engineering internship candidates, fellow developers, and potential project collaborators exploring my skills, projects, academic progress, and resume.`,
      rationale: `I built this self-developed personal project to create a central, maintainable showcase of my engineering work and to apply modern frontend engineering practices — strict TypeScript typing, reusable component architecture, custom design tokens, interactive visuals, accessibility, and production build optimization.`,
    },

    techStack: {
      frontend: [
        'React 19',
        'TypeScript 5.8',
        'Tailwind CSS v4',
        'CSS3 (Custom Properties)',
        'HTML5 Canvas',
      ],
      libraries: [
        'Framer Motion',
        'React Router v7',
        'Lucide React',
        'React Icons',
        'clsx',
        'tailwind-merge',
      ],
      tools: ['Vite 6', 'ESLint 9', 'Prettier', 'Git', 'GitHub', 'Vercel'],
    },

    challenges: [
      {
        title: 'Synchronizing Dark & Light Themes Across CSS and Canvas',
        description:
          'Preventing theme flash on initial load while keeping glassmorphism surfaces, text contrast, and multiple HTML5 Canvas components synchronized when toggling themes or following OS preferences.',
        resolution:
          'Initialized theme attributes prior to first paint, centralized state in ThemeContext with localStorage persistence and prefers-color-scheme listeners, and drove both CSS sections and Canvas renderers from semantic tokens in design-tokens.css.',
      },
      {
        title: 'Interactive Visuals Across Desktop, Tablet & Mobile',
        description:
          'Delivering rich motion (3D parallax glass terminal, particle field, 27-node skill constellation map, and architecture packet flow) without degrading responsiveness on smaller screens or running wasted animation frames off-screen.',
        resolution:
          'Used IntersectionObserver to pause off-screen Canvas loops, capped devicePixelRatio at 2, stepped down 3D tilt and floating chips across tablet/mobile media queries, and honored prefers-reduced-motion throughout.',
      },
      {
        title: 'Keeping Multi-Page Content Maintainable Without Duplication',
        description:
          'Supporting both a multi-section home page and dedicated /projects/:slug case-study routes with consistent metadata, navigation, and filtering without hardcoding copy inside components.',
        resolution:
          'Centralized all portfolio content in typed TypeScript modules under src/data/ and derived cards, filters, search, case-study sections, and dynamic SEO/JSON-LD tags directly from those single sources of truth.',
      },
    ],

    learnings: [
      {
        title: 'Semantic Design Token Architecture',
        description:
          'Organizing global and section-scoped CSS custom properties in design-tokens.css made maintaining cohesive glass surfaces, accents, and high-contrast light/dark themes much cleaner than scattered inline styles.',
        category: 'design',
      },
      {
        title: 'Data-Driven Component Architecture',
        description:
          'Modeling projects, skills, journey entries, and profile data with strict TypeScript contracts caught mismatches at compile time and allowed new entries to render seamlessly across cards, filters, and detail views.',
        category: 'technical',
      },
      {
        title: 'Accessibility & Motion Restraint',
        description:
          'Implementing skip links, semantic landmarks, focus-trapped image lightboxes, keyboard shortcuts, and prefers-reduced-motion fallbacks reinforced that visual polish works best when paired with strong accessibility.',
        category: 'technical',
      },
      {
        title: 'Production Build & Deployment Configuration',
        description:
          'Configuring React Router lazy chunks, Vite manual vendor splitting, SPA rewrites, immutable asset caching, and HTTP security headers in vercel.json gave hands-on experience preparing a frontend app for production.',
        category: 'process',
      },
    ],

    futureImprovements: [
      {
        title: 'Live Contact Form Delivery',
        description:
          'Connect the validated useContactForm hook to Formspree or EmailJS so visitor inquiries deliver directly to email.',
        priority: 'high',
        icon: '📬',
      },
      {
        title: 'Portfolio Screenshots & OG Card',
        description:
          'Capture and optimize WebP screenshots across desktop and mobile viewports and add a 1200×630 Open Graph preview image.',
        priority: 'high',
        icon: '🖼️',
      },
      {
        title: 'Automated Unit & E2E Testing',
        description:
          'Add Vitest and Playwright smoke tests with GitHub Actions CI to verify routing, filters, and form validation on every push.',
        priority: 'medium',
        icon: '🧪',
      },
      {
        title: 'Keyboard Command Palette',
        description:
          'Add a Ctrl+K / Cmd+K quick-navigation palette for jumping directly to sections, skills, and project case studies.',
        priority: 'low',
        icon: '⌨️',
      },
    ],

    relatedSlugs: ['work-manager', 'apparel-web', 'safari'],
  },

  /* ──────────────────────────────────────────────────────────
     4. Online Apparel Mobile Application
  ────────────────────────────────────────────────────────── */
  {
    slug: 'apparel-mobile',
    title: 'Online Apparel Mobile Application',
    shortDescription:
      'A cross-platform mobile companion for the apparel e-commerce system, built with React Native for a seamless shopping experience on iOS and Android.',
    longDescription: `A React Native mobile application that mirrors the core functionality of the Online Apparel Selling System in a mobile-first experience. The app delivers a smooth, native-feeling interface for browsing products, managing orders, and submitting reviews on both iOS and Android devices.

The mobile app communicates with a shared REST API backend, demonstrating a clean separation between client and server. State management is handled locally using React hooks with a planned migration to a global state solution.`,
    categoryLabel: 'Mobile Application',
    category: 'mobile',
    status: 'completed',
    year: 2024,
    technologies: [
      'React Native', 'JavaScript', 'REST API', 'AsyncStorage',
    ],
    role: 'Mobile Application Developer',
    teamSize: 2,
    duration: '6 weeks',
    features: [
      'Product Browsing with Category Filtering',
      'Shopping Cart with Persistent Storage',
      'User Authentication & Profile Management',
      'Order History & Status Tracking',
      'Push Notifications for Order Updates',
      'Cross-platform (iOS & Android)',
    ],
    learningPoints: [
      'React Native component lifecycle and navigation patterns',
      'Mobile UX/UI design principles and touch interactions',
      'REST API integration and error handling on mobile',
      'Cross-platform development considerations',
      'AsyncStorage for local data persistence',
    ],
    links: {
      github: null, // TODO: Add GitHub repository URL
      live: null, // TODO: Add App Store / Play Store link
      demo: null, // TODO: Add demo video URL
    },
    thumbnail: null, // TODO: Add /public/images/projects/mobile.jpg
    image: null,
    gradientColors: ['#1a0533', '#4a1942'],
    layers: [
      ['Interface', ['React Native']],
      ['Logic', ['JavaScript', 'REST API']],
      ['Data', ['AsyncStorage']],
    ],
    architecture: {
      layers: [
        ['Interface', ['React Native']],
        ['Logic', ['JavaScript', 'REST API']],
        ['Data', ['AsyncStorage']],
      ],
      image: null,
    },
    database: {
      image: null,
      entities: ['Local Cart', 'User Session', 'Order History'],
    },
    recruiterSummary: [
      'Delivered the complete cross-platform React Native client for iOS and Android as sole mobile developer.',
      'Connected mobile screens to the shared e-commerce REST API with centralized error handling and retries.',
      'Implemented AsyncStorage cart persistence and login-time reconciliation with server-side carts.',
    ],
    skillsDemonstrated: [
      'React Native',
      'Cross-platform Mobile UI',
      'REST API Integration',
      'Local Persistence',
      'State Synchronization',
    ],
    images: [],   // TODO: Add screenshot paths
    featured: true,

    myContribution: `I was responsible for the complete React Native implementation — from project scaffolding through to all screens, navigation, API integration, and local storage. This included designing the component hierarchy, setting up React Navigation for tab and stack navigation, integrating with the web application's REST API, and implementing AsyncStorage for cart persistence between sessions.`,

    overview: {
      problem: `The web-based apparel platform lacked a mobile experience entirely. Mobile users represented a significant portion of potential customers who found the desktop web interface difficult to use on small screens, resulting in cart abandonment and lost sales.`,
      audience: `Mobile shoppers on Android and iOS devices who want to browse, purchase, and track apparel orders on the go. The app targets customers who prefer a native app experience over a mobile browser.`,
      rationale: `This project was the deliverable for the Mobile Application Development module at SLIIT. It was designed to complement the existing web application, share the same backend API, and demonstrate how a single backend can serve both web and mobile clients — a fundamental cross-platform architecture principle.`,
    },

    techStack: {
      mobile: ['React Native', 'React Navigation', 'JavaScript (ES6+)'],
      libraries: ['AsyncStorage', 'Axios', 'React Native Vector Icons', 'React Native Image Picker'],
      tools: ['Expo CLI', 'Android Studio', 'Git', 'Postman', 'VS Code'],
    },

    challenges: [
      {
        title: 'Cross-platform UI Consistency',
        description: 'Components that looked correct on Android had layout differences on iOS — particularly around shadows, font rendering, and status bar behavior.',
        resolution: 'Used Platform.OS checks for platform-specific styles and StyleSheet.create abstractions to isolate the differences, testing on both physical and emulated devices.',
      },
      {
        title: 'API Error Handling on Unstable Networks',
        description: 'Mobile networks are inherently less reliable than desktop connections. API calls could fail silently, leaving the UI in a broken state.',
        resolution: 'Wrapped all API calls in a centralized error handler that retries transient failures and surfaces user-friendly error states with retry actions.',
      },
      {
        title: 'Cart State Synchronization',
        description: 'Keeping the local cart in AsyncStorage in sync with the server-side cart when the user logged in or out across sessions was error-prone.',
        resolution: 'Implemented a cart reconciliation function that runs on login — comparing local and server carts and merging them, with the server state taking priority.',
      },
    ],

    learnings: [
      {
        title: 'React Native Architecture',
        description: 'Building a full mobile application from scratch deepened my understanding of the React Native bridge, the JavaScript thread, and how to avoid common performance pitfalls like excessive re-renders.',
        category: 'technical',
      },
      {
        title: 'Mobile-first UX Design',
        description: 'Designing for touch interaction is fundamentally different from desktop design. Minimum touch target sizes, bottom navigation for thumb reach, and gesture-based navigation all changed how I think about UI.',
        category: 'design',
      },
      {
        title: 'API Contract Design',
        description: 'Consuming the web team\'s REST API from a mobile client exposed design gaps — missing pagination on list endpoints and inconsistent error response shapes. This taught me to define API contracts before building clients.',
        category: 'technical',
      },
      {
        title: 'Independent Delivery',
        description: 'As the sole mobile developer, I managed the entire delivery lifecycle — planning, building, testing, and demoing — which significantly built my project management self-reliance.',
        category: 'management',
      },
    ],

    futureImprovements: [
      {
        title: 'TypeScript Migration',
        description: 'Migrate the JavaScript codebase to TypeScript for better type safety, IDE support, and long-term maintainability.',
        priority: 'high',
        icon: '🔷',
      },
      {
        title: 'State Management with Zustand',
        description: 'Replace the ad-hoc hook-based state with a global state manager (Zustand or Redux Toolkit) for cleaner data flow across screens.',
        priority: 'high',
        icon: '🗂️',
      },
      {
        title: 'Offline Mode',
        description: 'Allow users to browse their order history and product catalogue while offline, syncing changes when connectivity is restored.',
        priority: 'medium',
        icon: '📡',
      },
      {
        title: 'App Store Publication',
        description: 'Prepare the app for production release — proper signing, App Store / Play Store assets, and privacy policy compliance.',
        priority: 'low',
        icon: '🚀',
      },
    ],

    relatedSlugs: ['apparel-web', 'work-manager', 'safari'],
  },

  /* ──────────────────────────────────────────────────────────
  7. RideLink – Backend Microservices for a Ride-Sharing Platform
  ────────────────────────────────────────────────────────── */
  {
    slug: 'ride-link',
    title: 'RideLink – Backend Microservices for a Ride-Sharing Platform',
    shortDescription:
      'A four-service Spring Boot and MongoDB ride-sharing backend where I built the Ride Management Service for ride lifecycle, driver assignment, and fare integration.',
    longDescription: `RideLink is a collaborative university software engineering project (IT3130) built by a team of four developers to model the backend operations of a ride-sharing platform using independently structured Spring Boot microservices.

The system is decomposed into four services, each running on its own port with a separate MongoDB database and communicating exclusively over synchronous HTTP REST APIs secured with stateless HS256 JWT tokens:
• Account Service (Port 8081, ridelink_account): user registration, login, token-revoked logout, profiles, and JWT/role issuance.
• Driver & Vehicle Service (Port 8082, ridelink_driver_vehicle): driver profiles, vehicle management, and driver availability tracking.
• Ride Management Service (Port 8083, ridelink_ride) — my individual service: ride creation and retrieval, 6-state lifecycle transitions, automatic first-available driver assignment, cancellation with driver-release compensation, and post-completion fare triggering.
• Fare & Payment Service (Port 8084, ridelink_fare_payment): fare calculation, simulated payments with failure/retry handling and duplicate guards, and receipt generation.

All services follow contract-first OpenAPI 3.0.3 specifications, expose Swagger UI, and are verified through unit tests, MockMvc security tests, a shared Postman collection, and a multi-service end-to-end runtime validation script.`,
    categoryLabel: 'Academic Group Project',
    category: 'other',
    status: 'completed',
    year: 2026,
    technologies: [
      'Java 21', 'Spring Boot', 'MongoDB', 'Microservices',
      'Spring Security', 'JWT', 'REST APIs', 'OpenAPI / Swagger',
      'Maven', 'JUnit 5', 'Postman',
    ],
    role: 'Backend Developer – Ride Management Service',
    teamSize: 4,
    duration: 'Academic Term',
    features: [
      'Four Independent Spring Boot 3.3.4 Microservices with Separate MongoDB Databases (Ports 8081–8084)',
      'Account Service: Registration, Login, Token-Revoked Logout, Profiles & HS256 JWT Issuance',
      'Driver & Vehicle Service: Driver Profiles, Vehicle Registration & Availability Tracking (AVAILABLE / ON_TRIP / OFFLINE)',
      'Ride Management Service: Ride Creation, Paginated Role-Scoped Retrieval & 6-State Lifecycle Machine',
      'Automated First-Available Driver Assignment & Availability Sync via Synchronous REST (RestTemplate + JDK HttpClient)',
      'Role- & State-Guarded Ride Cancellation with Best-Effort Driver Release Compensation',
      'Fare & Payment Service: Post-Completion Fare Calculation, Simulated Payments (Failure/Retry & Duplicate Guard) & Receipts',
      'Stateless Spring Security 6 with User JWTs (PASSENGER / DRIVER / ADMIN) & Service-to-Service JWTs (ROLE_SERVICE)',
      'OpenAPI 3.0.3 Contracts, Swagger UI, Shared Postman Collection & Unit/MockMvc Security Tests',
    ],
    learningPoints: [
      'Decomposing a backend domain into four Spring Boot microservices with strict MongoDB database-per-service ownership',
      'Designing and enforcing a 6-state ride lifecycle machine with role-based and principal-derived ownership checks',
      'Coordinating synchronous REST inter-service calls, JDK HttpClient PATCH support, and best-effort compensating logic',
      'Configuring stateless Spring Security 6 JWT authentication for both user roles and internal service tokens',
      'Authoring JUnit 5/Mockito unit tests and full-filter-chain MockMvc security integration tests',
      'Collaborating across a 4-developer Git/GitHub workflow using OpenAPI 3.0.3 contracts and Postman collections',
    ],
    links: {
      github: 'https://github.com/sasha-maree/RideLink',
      live: null, // TODO: Add live deployment URL if hosted
      demo: null, // TODO: Add demo walkthrough video URL (optional)
    },
    thumbnail: '/images/projects/RideLink/RideLink.png',
    image: null,
    gradientColors: ['#06202b', '#134e4a'],
    layers: [
      ['API & Security', ['REST Controllers', 'JWT & RBAC', 'OpenAPI / Swagger']],
      ['Microservices', ['Account (8081)', 'Driver & Vehicle (8082)', 'Ride Mgmt (8083)', 'Fare & Payment (8084)']],
      ['Persistence', ['ridelink_account', 'ridelink_driver_vehicle', 'ridelink_ride', 'ridelink_fare_payment']],
    ],
    architecture: {
      layers: [
        ['API & Security', ['REST Controllers', 'JWT & RBAC', 'OpenAPI / Swagger']],
        ['Microservices', ['Account (8081)', 'Driver & Vehicle (8082)', 'Ride Mgmt (8083)', 'Fare & Payment (8084)']],
        ['Persistence', ['ridelink_account', 'ridelink_driver_vehicle', 'ridelink_ride', 'ridelink_fare_payment']],
      ],
      image: null, // TODO: Add /images/projects/ride-link/architecture-diagram.png
    },
    database: {
      image: null, // TODO: Add /images/projects/ride-link/mongodb-structure.png
      entities: [
        'rides (Ride Service DB)',
        'RideHistoryEntry (Embedded Audit Trail)',
        'accounts & profiles (Account DB)',
        'driver_profiles & vehicles (Driver DB)',
        'fares, payments & receipts (Fare DB)',
      ],
    },
    recruiterSummary: [
      'Owned and implemented the Ride Management Service (Java 21, Spring Boot 3.3.4, MongoDB) inside a 4-developer microservices backend.',
      'Engineered 6 REST endpoints enforcing a 6-state ride lifecycle, JWT principal-derived ownership, driver assignment/release compensation, and post-completion fare triggering.',
      'Verified business rules and authorization with JUnit 5/Mockito unit tests and full Spring Security MockMvc integration tests covering 401/403/409/503 flows.',
    ],
    skillsDemonstrated: [
      'Java 21 & Spring Boot 3',
      'Microservices & REST APIs',
      'Spring Security & JWT',
      'MongoDB Data Ownership',
      'State Machine & Testing',
    ],
    images: [], // TODO: Add screenshot paths under /public/images/projects/ride-link/
    featured: true,

    myContribution: `As one of four developers on the team, I owned and built the Ride Management Service (services/ride-service, port 8083) on branch IT24103552/ride-management-service, while my three teammates independently built the Account, Driver & Vehicle, and Fare & Payment services. My work included implementing all six /api/v1/rides REST endpoints (ride creation, paginated role-scoped listing, single-ride retrieval, driver status updates, cancellation, and status history), request/response DTOs with Bean Validation, and the MongoDB rides collection with embedded RideHistoryEntry audit logs. I engineered the 6-state lifecycle machine (REQUESTED → ASSIGNED → ACCEPTED → IN_PROGRESS → COMPLETED, plus role- and state-guarded CANCELLED), synchronous REST clients for Driver & Vehicle availability (with best-effort release compensation) and post-completion Fare calculation (signed with a RIDE_SERVICE JWT), stateless HS256 JWT + @PreAuthorize security with principal-derived ownership checks, Swagger/OpenAPI configuration, and unit plus MockMvc security integration tests (RideServiceTest, RideServiceHardenedTest, RideControllerTest, RideSecurityIntegrationTest). I also participated in OpenAPI contract alignment, cross-service debugging, and Git/GitHub pull request integration.`,

    overview: {
      problem: `Managing user accounts, driver availability, ride lifecycle state transitions, and fare settlement inside a single tightly coupled backend creates shared-database dependencies and blocks parallel development across multiple engineers.`,
      audience: `Built as a backend-only microservices platform for a university software engineering module (IT3130), consumed via RESTful JSON APIs through Swagger UI, a shared Postman collection, and automated runtime verification scripts representing Passenger, Driver, and Admin actors.`,
      rationale: `Developed collaboratively by four students so each developer could independently own one bounded context with its own MongoDB database while practicing contract-first OpenAPI 3.0.3 design, stateless JWT security, synchronous REST service-to-service communication, and multi-service integration testing.`,
    },

    techStack: {
      backend: [
        'Java 21',
        'Spring Boot 3.3.4',
        'Spring Web (REST APIs)',
        'Spring Security 6',
        'Spring Validation',
        'Spring Actuator',
        'RestTemplate (JDK HttpClient)',
      ],
      database: [
        'MongoDB (Database-per-Service)',
        'Spring Data MongoDB',
      ],
      libraries: [
        'JJWT 0.12.3 (HS256 JWT)',
        'Springdoc OpenAPI 2.3.0 (Swagger UI)',
        'Jackson JSON',
        'JUnit 5',
        'Mockito',
        'Spring MockMvc',
      ],
      tools: [
        'Maven (Maven Wrapper)',
        'OpenAPI 3.0.3 Contracts',
        'Postman',
        'Git',
        'GitHub',
        'GitHub Actions (CI Stub)',
      ],
    },

    challenges: [
      {
        title: 'CreateRideRequest Assignment Failure & Exception Mapping (Open Audit Findings)',
        description:
          'During POST /api/v1/rides, RideService creates a REQUESTED ride, looks up an available driver, sets ASSIGNED, and calls Driver & Vehicle Service (ON_TRIP). Code auditing identified two unresolved state-machine issues: (1) both the Ride constructor and requestRide append a null → REQUESTED history entry, duplicating the initial log; and (2) if ON_TRIP or the post-assignment save fails after ASSIGNED is set in memory, the catch block logs REQUESTED → CANCELLED, leaves driverId/vehicleId populated on the cancelled ride, and returns HTTP 503. Separately, GlobalExceptionHandler lacks explicit handlers for malformed JSON/enum/UUID inputs, causing them to hit the catch-all 500 handler instead of returning 400.',
        resolution:
          'Status: Partially mitigated — best-effort compensation already reverts the driver to AVAILABLE when persistence fails after ON_TRIP, and the no-driver-available path correctly returns HTTP 503 per contract. The duplicate initial history entry, mid-assignment cleanup, CANNOT_CANCEL_RIDE error code, and 400 deserialization handlers remain documented in the ride lifecycle audit as targeted follow-up fixes.',
      },
      {
        title: 'Synchronous HTTP PATCH Support & Ride Completion Persistence Order',
        description:
          'During multi-service end-to-end testing, Spring’s default RestTemplate (HttpURLConnection) failed with ProtocolException ("Invalid HTTP method: PATCH") when updating driver availability, and invoking FareClient.calculateFare() before committing the COMPLETED ride status caused Fare & Payment Service to observe an uncommitted IN_PROGRESS ride and reject fare calculation with HTTP 400.',
        resolution:
          'Status: Resolved — configured RestTemplate with JdkClientHttpRequestFactory in RestTemplateConfig to support HTTP PATCH, and refactored RideService.updateRideStatus to persist COMPLETED before calling FareClient.calculateFare() (verified with Mockito InOrder tests), paired with ROLE_SERVICE authorization on the Fare Service endpoint.',
      },
      {
        title: 'Stateless JWT Authentication, Ownership & Cross-Service Authorization',
        description:
          'Securing six ride endpoints across PASSENGER, DRIVER, ADMIN, and internal FARE_PAYMENT_SERVICE callers without server sessions required preventing client-supplied passengerId spoofing, blocking cross-user ride/history access, and returning contract-compliant 401/403 JSON envelopes instead of 500 errors.',
        resolution:
          'Status: Resolved (with minor future hardening) — implemented JwtAuthenticationFilter supporting HS256 user tokens and dedicated FARE_PAYMENT_SERVICE tokens (ROLE_SERVICE), derived accountId strictly from the verified JWT principal in RideController, added explicit AccessDeniedException/AuthenticationException handlers, and verified all routes in RideSecurityIntegrationTest. (DriverVehicleClient still forwards the caller JWT rather than a dedicated RIDE_SERVICE token.)',
      },
    ],

    learnings: [
      {
        title: 'Microservices Boundaries & Database-per-Service Ownership',
        description:
          'Designing Ride Management Service around its own ridelink_ride MongoDB database and storing only foreign UUID references (passengerId, driverId, vehicleId) made the discipline of avoiding cross-database coupling concrete.',
        category: 'technical',
      },
      {
        title: 'State Machine Design & Compensating Workflows',
        description:
          'Implementing the 6-state ride lifecycle, fixing completion persistence order before fare calls, and writing driver-release compensation showed how partial failures behave across synchronous REST boundaries without distributed transactions.',
        category: 'technical',
      },
      {
        title: 'Stateless Spring Security 6 & Contract-First Testing',
        description:
          'Building HS256 user and service-token filters, @PreAuthorize rules, and full-filter-chain MockMvc integration tests (RideSecurityIntegrationTest) taught me how to verify authentication, authorization, and error envelopes rigorously.',
        category: 'technical',
      },
      {
        title: 'Four-Developer Git Collaboration & Honest Auditing',
        description:
          'Working on an isolated service branch (IT24103552/ride-management-service) against shared OpenAPI 3.0.3 YAML contracts and recording unresolved audit defects honestly improved team integration and engineering discipline.',
        category: 'collaboration',
      },
    ],

    futureImprovements: [
      {
        title: 'Fix Ride Lifecycle & Deserialization Audit Defects',
        description:
          'Remove the duplicate initial REQUESTED history entry, clear driverId/vehicleId with accurate fromStatus on assignment failures, map malformed JSON/enum/UUID requests to HTTP 400, and return CANNOT_CANCEL_RIDE on 409 cancel rejections.',
        priority: 'high',
        icon: '🛠️',
      },
      {
        title: 'Dedicated RIDE_SERVICE JWT & Optimistic Locking',
        description:
          'Authenticate DriverVehicleClient calls with a dedicated RIDE_SERVICE JWT (matching FareClient) and add MongoDB @Version optimistic locking to guard concurrent ACCEPT and cancel requests.',
        priority: 'high',
        icon: '🔐',
      },
      {
        title: 'Activate GitHub Actions CI Pipeline',
        description:
          'Replace the placeholder stub in .github/workflows/ci.yml with automated Maven build and test workflows across all four Spring Boot services on push and pull requests.',
        priority: 'medium',
        icon: '⚙️',
      },
      {
        title: 'Docker Compose & Event-Driven Messaging',
        description:
          'Add Docker Compose orchestration for one-command local startup of all four services and MongoDB, and evaluate asynchronous events for decoupled fare and driver notifications.',
        priority: 'low',
        icon: '🐳',
      },
    ],

    relatedSlugs: ['safari', 'apparel-web', 'personal-portfolio'],
  },

  /* ──────────────────────────────────────────────────────────
     5. Toxic Comment Classification
  ────────────────────────────────────────────────────────── */
  {
    slug: 'toxic-comment-classification',
    title: 'Toxic Comment Classification',
    shortDescription:
      'A machine learning system that classifies online comments as toxic or non-toxic using six different ML models, including NLP-based feature engineering.',
    longDescription: `A comparative machine learning study applying Natural Language Processing (NLP) to the problem of online toxicity detection. The project explores six different classification algorithms applied to a labelled dataset of online comments.

The pipeline begins with text preprocessing (tokenisation, stopword removal, stemming/lemmatisation) followed by feature extraction using TF-IDF and Bag-of-Words. Each model is evaluated against standard classification metrics to compare performance across accuracy, precision, recall, and F1-score.

This project was developed as part of an academic module exploring the intersection of NLP and machine learning in real-world content moderation scenarios.`,
    categoryLabel: 'Machine Learning',
    category: 'ml',
    status: 'completed',
    year: 2025,
    technologies: [
      'Python', 'scikit-learn', 'NLTK', 'Pandas', 'NumPy',
      'Matplotlib', 'Seaborn', 'TF-IDF', 'Jupyter Notebook',
    ],
    role: 'Software Developer — NLP & Model Evaluation',
    teamSize: 4,
    duration: '6 weeks',
    features: [
      'Text Preprocessing Pipeline (tokenisation, stopword removal, stemming)',
      'TF-IDF and Bag-of-Words Feature Extraction',
      'Logistic Regression Classifier',
      'Support Vector Machine (SVM)',
      'Random Forest Ensemble',
      'XGBoost Gradient Boosting',
      'Naïve Bayes Classifier',
      'Multilayer Perceptron (MLP) Neural Network',
      'Comparative Model Evaluation with Confusion Matrices',
    ],
    learningPoints: [
      'Natural Language Processing fundamentals and text feature engineering',
      'Comparative model evaluation methodology',
      'Trade-offs between model complexity, accuracy, and interpretability',
      'Data visualisation for ML results (confusion matrices, ROC curves)',
      'Handling class imbalance in classification datasets',
    ],
    links: {
      github: null, // TODO: Add GitHub repository URL
      live: null,
      demo: null, // TODO: Add project report/presentation link
    },
    thumbnail: null, // TODO: Add /public/images/projects/toxic-comments.jpg
    image: null,
    gradientColors: ['#052e16', '#064e3b'],
    layers: [
      ['Features', ['NLTK', 'TF-IDF', 'Pandas']],
      ['Models', ['Python', 'scikit-learn', 'NumPy']],
      ['Evaluation', ['Matplotlib', 'Seaborn']],
    ],
    architecture: {
      layers: [
        ['Features', ['NLTK', 'TF-IDF', 'Pandas']],
        ['Models', ['Python', 'scikit-learn', 'NumPy']],
        ['Evaluation', ['Matplotlib', 'Seaborn']],
      ],
      image: null,
    },
    database: {
      image: null,
      entities: ['Labelled Comments', 'TF-IDF Feature Matrix', 'Model Metrics'],
    },
    recruiterSummary: [
      'Implemented an end-to-end NLP preprocessing and TF-IDF / Bag-of-Words feature extraction pipeline in Python.',
      'Benchmarked six classification models (Logistic Regression, SVM, Random Forest, XGBoost, Naïve Bayes, MLP).',
      'Addressed 90/10 class imbalance using SMOTE and weighted classes, evaluating on F1-score and ROC-AUC.',
    ],
    skillsDemonstrated: [
      'NLP Preprocessing',
      'Feature Engineering',
      'Comparative Model Evaluation',
      'Class Imbalance Handling',
      'Data Visualisation',
    ],
    images: [],   // TODO: Add screenshot paths
    featured: true,

    myContribution: `I was responsible for the complete machine learning pipeline implementation — from data preprocessing through model training, evaluation, and results visualisation. This included writing the text cleaning and feature extraction code, implementing all six classifiers, designing the evaluation framework, and producing the comparative results analysis including confusion matrices and ROC curves.`,

    overview: {
      problem: `Online platforms face a massive challenge moderating user-generated content at scale. Manual moderation is slow and inconsistent, while naive keyword filters miss context-dependent toxicity. There is a need for intelligent automated systems that can classify comments accurately while being transparent enough for human reviewers to audit.`,
      audience: `This research targets data science teams at social platforms and content moderation tool developers who need to understand which classical ML approaches perform best for toxicity detection before committing to more expensive deep learning solutions.`,
      rationale: `Developed for the Machine Learning module at SLIIT, this project applied academic ML theory to a real-world content moderation problem. The goal was to build a rigorous comparative study — not just one model — to develop the skills to evaluate, compare, and justify model selection decisions.`,
    },

    techStack: {
      ml: ['scikit-learn', 'XGBoost', 'NLTK', 'TF-IDF Vectorizer', 'CountVectorizer'],
      libraries: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Imbalanced-learn'],
      tools: ['Jupyter Notebook', 'Python 3.11', 'Git', 'GitHub', 'VS Code'],
    },

    challenges: [
      {
        title: 'Class Imbalance',
        description: 'The dataset had significantly more non-toxic comments than toxic ones (~90/10 split), causing models to achieve high accuracy by simply predicting "non-toxic" for everything.',
        resolution: 'Applied SMOTE (Synthetic Minority Oversampling Technique) to the training set and used weighted class parameters in scikit-learn classifiers, then evaluated on F1-score and ROC-AUC rather than accuracy.',
      },
      {
        title: 'Feature Engineering Trade-offs',
        description: 'TF-IDF and Bag-of-Words both discard word order and semantic meaning. Choosing between them and tuning vocabulary size significantly affected model performance.',
        resolution: 'Ran a systematic grid search over vocabulary sizes and n-gram ranges for both vectorizers, selecting the configuration that maximised F1-score on the validation set.',
      },
      {
        title: 'Model Interpretability vs. Performance',
        description: 'Tree-based ensemble models (Random Forest, XGBoost) outperformed linear models but were harder to explain, creating tension between performance and interpretability.',
        resolution: 'Used feature importance analysis and SHAP values to explain the predictions of the best-performing models, providing a bridge between accuracy and explainability.',
      },
    ],

    learnings: [
      {
        title: 'NLP Feature Engineering',
        description: 'The representation of text as numerical features (TF-IDF, n-grams) is as important as the choice of model. I learned that preprocessing decisions — stemming vs. lemmatisation, stopword lists — can change results significantly.',
        category: 'technical',
      },
      {
        title: 'Evaluation Beyond Accuracy',
        description: 'Building a system where class imbalance makes accuracy misleading forced me to develop a much deeper understanding of precision, recall, F1-score, and ROC-AUC as complementary metrics.',
        category: 'technical',
      },
      {
        title: 'Structured Experimental Design',
        description: 'Running six models fairly requires strict experimental controls — the same train/test split, the same preprocessing pipeline, and reproducible random seeds. This is a research discipline that I now apply to all data work.',
        category: 'process',
      },
      {
        title: 'Communication of ML Results',
        description: 'Presenting confusion matrices, ROC curves, and model comparisons to a non-technical audience taught me to translate statistical metrics into plain language business insights.',
        category: 'collaboration',
      },
    ],

    futureImprovements: [
      {
        title: 'Deep Learning Models',
        description: 'Extend the comparison to include BERT and DistilBERT fine-tuned for toxicity classification to benchmark classical ML against modern transformer approaches.',
        priority: 'high',
        icon: '🧠',
      },
      {
        title: 'REST API Deployment',
        description: 'Wrap the best-performing model in a FastAPI service so it can be consumed by real applications for live comment moderation.',
        priority: 'high',
        icon: '🌐',
      },
      {
        title: 'Multi-label Classification',
        description: 'Extend the binary toxic/non-toxic classification to multi-label categories (threat, insult, obscenity, identity attack) for more granular moderation signals.',
        priority: 'medium',
        icon: '🏷️',
      },
      {
        title: 'Explainability Dashboard',
        description: 'Build an interactive LIME/SHAP visualisation dashboard that shows which words drove each toxicity prediction, making the model auditable.',
        priority: 'low',
        icon: '📊',
      },
    ],

    relatedSlugs: ['safari', 'work-manager', 'apparel-web'],
  },

  /* ──────────────────────────────────────────────────────────
     6. Construction Work Manager
  ────────────────────────────────────────────────────────── */
  {
    slug: 'work-manager',
    title: 'Construction Work Manager',
    shortDescription:
      'A Flutter mobile application for managing construction sites — employees, customers, quotations, invoices, and payments — backed by Supabase.',
    longDescription: `An ongoing Flutter mobile application designed for small-to-medium construction businesses in Sri Lanka. The app solves the problem of disconnected, paper-based workflows by providing a single digital platform for all business operations.

The application is built with Flutter for cross-platform support (Android & iOS), uses Supabase as the backend-as-a-service for database, authentication, and real-time updates, and Riverpod for reactive state management.

Current development focus: completing the quotation generation module and integrating PDF export for invoices.`,
    categoryLabel: 'Flutter Mobile Application',
    category: 'mobile',
    status: 'in-progress',
    year: 2025,
    technologies: [
      'Flutter', 'Dart', 'Supabase', 'Riverpod', 'PostgreSQL',
    ],
    role: 'Mobile Application Developer (Solo Project)',
    teamSize: 1,
    duration: 'Ongoing',
    features: [
      'Employee & Payroll Management',
      'Customer & Site Management',
      'Quotation Generation & Approval Workflow',
      'Invoice Creation & PDF Export',
      'Payment Tracking & Reporting',
      'Role-based Access (Owner / Supervisor)',
      'Offline-first with Supabase Sync',
    ],
    learningPoints: [
      'Flutter widget architecture and state management with Riverpod',
      'Supabase real-time subscriptions and row-level security',
      'Business workflow design for domain-specific apps',
      'PDF generation and file management on mobile',
      'Offline-first architecture patterns',
    ],
    links: {
      github: null, // TODO: Add GitHub repository URL
      live: null,
      demo: null, // TODO: Add demo video URL
    },
    thumbnail: null, // TODO: Add /public/images/projects/work-manager.jpg
    image: null,
    gradientColors: ['#1c0a00', '#450a0a'],
    layers: [
      ['Interface', ['Flutter']],
      ['Logic', ['Dart', 'Riverpod']],
      ['Data', ['Supabase', 'PostgreSQL']],
    ],
    architecture: {
      layers: [
        ['Interface', ['Flutter']],
        ['Logic', ['Dart', 'Riverpod']],
        ['Data', ['Supabase', 'PostgreSQL']],
      ],
      image: null,
    },
    database: {
      image: null,
      entities: ['Businesses', 'Sites', 'Employees', 'Quotations', 'Invoices', 'Payments'],
    },
    recruiterSummary: [
      'Architecting a full solo Flutter + Supabase mobile platform replacing paper workflows for construction businesses.',
      'Implemented multi-tenant PostgreSQL Row-Level Security policies scoped to authenticated business claims.',
      'Building Riverpod reactive state, mobile PDF invoice/quotation generation, and offline-first sync.',
    ],
    skillsDemonstrated: [
      'Flutter & Dart',
      'Riverpod State Management',
      'Supabase & PostgreSQL RLS',
      'Mobile PDF Generation',
      'Offline-first Architecture',
    ],
    images: [],   // TODO: Add screenshot paths
    featured: true,

    myContribution: `I am the sole developer on this project — responsible for every aspect of the application from architecture decisions through implementation and testing. This includes the Flutter widget tree design, Riverpod state management setup, Supabase schema design with row-level security policies, the PDF generation feature, and the offline-first sync strategy.`,

    overview: {
      problem: `Small construction businesses in Sri Lanka manage their entire operation — employees, materials, customer quotations, and payments — through paper records and WhatsApp messages. This makes it impossible to track project profitability in real time, leads to delayed or missed payments, and creates compliance risks with no audit trail.`,
      audience: `Small-to-medium construction business owners and their site supervisors in Sri Lanka. The app is designed for daily use by business owners who may not be highly tech-savvy, so the UX is prioritized for simplicity and speed over feature density.`,
      rationale: `This is a personal project born from a real need I observed in my network. I chose Flutter and Supabase to build a production-quality cross-platform app faster than native development would allow, while learning a modern BaaS architecture that I could apply professionally.`,
    },

    techStack: {
      mobile: ['Flutter', 'Dart', 'Riverpod', 'Go Router'],
      backend: ['Supabase (Auth, PostgreSQL, Realtime, Storage)'],
      database: ['PostgreSQL', 'Supabase Row-Level Security'],
      libraries: ['pdf (dart)', 'printing', 'flutter_riverpod', 'cached_network_image', 'intl'],
      tools: ['Android Studio', 'Flutter DevTools', 'Supabase Dashboard', 'Git', 'Figma'],
    },

    challenges: [
      {
        title: 'Offline-first Architecture',
        description: 'Construction sites often have poor connectivity. The app needs to function fully offline and sync reliably when connectivity is restored, without data conflicts.',
        resolution: 'Currently implementing a local SQLite cache (using Drift) that acts as the single source of truth, with a background sync service that pushes changes to Supabase when connectivity is available. Conflict resolution uses a last-write-wins strategy with timestamps.',
      },
      {
        title: 'Row-level Security Design',
        description: 'Supabase RLS policies need to enforce that business owners only access their own data, and supervisors only see data for their assigned sites — with no data leakage between tenants.',
        resolution: 'Designed a tenant-based RLS policy structure where every table includes a business_id foreign key, and policies are scoped to the authenticated user\'s business_id from the JWT claims.',
      },
      {
        title: 'PDF Generation on Mobile',
        description: 'Generating professional, print-ready invoices and quotations as PDFs directly on a mobile device — with correct formatting across different paper sizes — proved significantly harder than expected.',
        resolution: 'Used the dart \'pdf\' package with custom page layouts. Built a PDF template system where data is injected into a structured layout, and the final file is shared via the device\'s native share sheet.',
      },
    ],

    learnings: [
      {
        title: 'Flutter Widget Architecture',
        description: 'Building a large-scale Flutter app solo forced me to deeply understand widget lifecycles, const constructors for performance, and how to structure a scalable widget tree using feature-first folder organization.',
        category: 'technical',
      },
      {
        title: 'Riverpod State Management',
        description: 'Riverpod\'s provider graph and its clear separation of UI from business logic significantly improved my understanding of reactive programming and how to design testable state.',
        category: 'technical',
      },
      {
        title: 'Product Thinking',
        description: 'Building something for a real user (not an academic exercise) taught me to prioritize features by business value rather than technical interest — often the "boring" features (like reliable PDF export) matter most.',
        category: 'management',
      },
      {
        title: 'Self-directed Project Management',
        description: 'Managing a solo project without deadlines requires personal discipline. I adopted a lightweight Kanban board (GitHub Projects) to track features and maintain momentum.',
        category: 'process',
      },
    ],

    futureImprovements: [
      {
        title: 'Complete Quotation Module',
        description: 'Finish the quotation generation and approval workflow — the core revenue-critical feature currently in active development.',
        priority: 'high',
        icon: '📋',
      },
      {
        title: 'Analytics & Reporting',
        description: 'A financial dashboard showing monthly revenue, outstanding payments, and project profitability to give business owners real-time insight into their business health.',
        priority: 'high',
        icon: '📊',
      },
      {
        title: 'WhatsApp Integration',
        description: 'Send invoices and payment reminders directly via WhatsApp — the primary communication channel for Sri Lankan construction businesses — using the WhatsApp Business API.',
        priority: 'medium',
        icon: '💬',
      },
      {
        title: 'Play Store & App Store Release',
        description: 'Prepare a production release for the Google Play Store and Apple App Store with proper app signing, store assets, and privacy policy.',
        priority: 'low',
        icon: '🚀',
      },
    ],

    relatedSlugs: ['apparel-mobile', 'safari', 'apparel-web'],
  }
];

/* ── Helpers ───────────────────────────────────────────────── */
export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(slugs: string[]): Project[] {
  return slugs
    .map((s) => getProjectBySlug(s))
    .filter((p): p is Project => p !== undefined);
}
