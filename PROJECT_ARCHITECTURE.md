# Project Architecture — Madushan A.H.K. Portfolio

This document explains the technical architecture of the portfolio for maintainability, onboarding, and future scalability.

---

## 1. Folder Structure

```
src/
├── App.tsx               ← Root component (providers + AnimatePresence)
├── main.tsx              ← ReactDOM entry (StrictMode + ErrorBoundary)
├── vite-env.d.ts
│
├── components/           ← All UI components (no pages, no data)
│   ├── layout/           ← Chrome: Navbar, Footer, PageWrapper
│   │   ├── Navbar/       ← Sticky nav with scroll spy + theme toggle
│   │   ├── Footer/       ← Footer + BackToTop floating button
│   │   └── PageWrapper/  ← Layout shell (SkipLink, ScrollProgressBar, Navbar, main, Footer, BackToTop)
│   │
│   ├── sections/         ← Full-page section organisms (each maps to one anchor section)
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Skills/
│   │   │   └── SkillCategorySection.tsx
│   │   ├── Projects/
│   │   │   ├── ProjectCard.tsx
│   │   │   └── ProjectFilters.tsx
│   │   ├── Journey/
│   │   │   ├── Timeline.tsx, TimelineCard.tsx
│   │   │   ├── EducationCard.tsx, CertificateCard.tsx
│   │   │   ├── AchievementCard.tsx, GoalCard.tsx
│   │   │   └── JourneyNav.tsx
│   │   ├── Contact/
│   │   │   ├── ContactCard.tsx, ContactForm.tsx
│   │   │   ├── SocialButtons.tsx, ResumeCard.tsx
│   │   │   ├── QuickLinks.tsx, CurrentFocusCard.tsx
│   │   └── CaseStudy/    ← All components for /projects/:slug pages
│   │       ├── ProjectHero.tsx, StickySidebar.tsx
│   │       ├── ProjectOverview.tsx, ContributionCard.tsx
│   │       ├── FeatureGrid.tsx, TechnologySection.tsx
│   │       ├── Gallery.tsx, VideoSection.tsx
│   │       ├── ChallengeTimeline.tsx, LearningTimeline.tsx
│   │       ├── FutureRoadmap.tsx, RelatedProjects.tsx
│   │       └── ArchitecturePlaceholder.tsx, DatabasePlaceholder.tsx
│   │
│   └── ui/               ← Atomic, reusable primitive components
│       ├── Button/        ← Variants: primary, secondary, outline, ghost, danger
│       ├── Card/          ← Variants: default, elevated, glass, gradient, outline
│       ├── Badge/         ← Status and label badges
│       ├── Tag/           ← Small tech/interest tags
│       ├── ErrorBoundary/ ← Class component catching render errors
│       ├── LoadingSpinner/ ← Branded full-screen loading state
│       ├── MeshBackground/ ← Shared ambient radial glow (DRY)
│       ├── ScrollProgressBar/ ← Fixed-top scroll depth bar (Framer useScroll)
│       ├── SectionHeading/  ← Overline + H2 + description block
│       ├── SkipLink/      ← WCAG 2.4.1 keyboard bypass link
│       ├── SkillCard/     ← Tech card with proficiency bar
│       ├── StatsCard/     ← CountUp animated stat
│       ├── TechnologyBadge/ ← Pill badge for tech stack display
│       ├── AnimatedText/  ← Character/word reveal animation
│       └── IconWrapper/   ← Consistent icon container with variants
│
├── constants/
│   └── index.ts          ← SECTION_IDS, BREAKPOINTS, ANIMATION timing, MAX_CONTENT_WIDTH
│
├── context/
│   └── ThemeContext.tsx   ← Dark/light mode (localStorage + OS preference)
│
├── data/                  ← SINGLE SOURCE OF TRUTH for all content
│   ├── personalInfo.ts    ← Name, bio, contact, social links, profile image
│   ├── projects.ts        ← All project entries (typed as Project[])
│   ├── skills.ts          ← Skill categories + individual skills
│   ├── journey.ts         ← Timeline events, education, certs, achievements, goals
│   ├── about.ts           ← Bio paragraphs, quick facts, interests, stat cards
│   ├── navigation.ts      ← Navbar links
│   ├── contactData.ts     ← Contact section cards, social buttons, resume config
│   └── footerData.ts      ← Footer content, links, social
│
├── hooks/
│   ├── useContactForm.ts  ← Form state + validation + submission
│   ├── useInView.ts       ← IntersectionObserver scroll detection
│   ├── useMediaQuery.ts   ← Responsive breakpoint queries
│   ├── useScrollSpy.ts    ← Active nav link tracking
│   └── useTheme.ts        ← Theme context consumer hook
│
├── lib/
│   ├── motion.ts          ← ALL Framer Motion variant definitions (single source)
│   └── design-system.ts  ← Design system constants (TypeScript mirror of CSS tokens)
│
├── pages/
│   ├── HomePage.tsx       ← Composition: Hero→About→Skills→Journey→Projects→Contact
│   ├── ProjectDetailPage.tsx ← Case study + sticky TOC
│   ├── ProjectsPage.tsx   ← (placeholder / redirect)
│   └── NotFoundPage.tsx   ← 404 with PageWrapper
│
├── router/
│   └── index.tsx          ← createBrowserRouter with lazy-loaded pages
│
├── styles/
│   ├── globals.css        ← @import tailwindcss + design-tokens, @layer base + utilities
│   └── design-tokens.css  ← @theme (Tailwind) + :root (light) + .dark (dark overrides)
│
└── types/
    ├── common.types.ts    ← NavLink, SocialLink
    ├── project.types.ts   ← Project, FilterOption, FilterKey, TechStack
    ├── skill.types.ts     ← Skill, SkillCategory
    ├── journey.types.ts   ← TimelineEvent, EducationEntry, Certificate, Achievement
    └── experience.types.ts
```

---

## 2. Component Hierarchy

```
AppRouter (router/index.tsx)
└── App (App.tsx)
    └── ThemeProvider
        └── AnimatePresence
            └── HomePage / ProjectDetailPage / NotFoundPage
                └── PageWrapper
                    ├── SkipLink      ← fixed accessibility link
                    ├── ScrollProgressBar ← fixed top progress bar
                    ├── Navbar         ← sticky header
                    ├── <main id="main-content">
                    │   └── [page sections]
                    ├── Footer
                    └── BackToTop      ← fixed floating button
```

---

## 3. Data Flow

All content is **static** — no API calls, no server state.

```
src/data/*.ts  (static data files)
     │
     ▼
Section components (import and render)
     │
     ▼
UI atoms (Button, Card, Badge...)
```

**Pattern:** Data → Section → UI atom. No data flows upward.  
**Exception:** `useContactForm.ts` manages local form state.

---

## 4. Routing

| URL | Component | Description |
|-----|-----------|-------------|
| `/` | `HomePage` | All sections in one scrollable page |
| `/projects/:slug` | `ProjectDetailPage` | Case study for a given project |
| `*` (catch-all) | `NotFoundPage` | 404 page |

All routes use **lazy loading** via `React.lazy()` wrapped in `<Suspense>`. The `<LoadingSpinner>` fallback is shown during hydration.

---

## 5. Animation Architecture

All animation definitions live exclusively in **`src/lib/motion.ts`**.

```
lib/motion.ts
├── Fade variants:    fadeIn, fadeInUp, fadeInDown, fadeInLeft, fadeInRight, fadeInUpSubtle
├── Scale variants:   scaleIn, scaleInUp, iconPop
├── Stagger containers: staggerContainer, staggerContainerFast, staggerContainerSlow, staggerSection
├── Page transitions: pageTransition, pageFade
├── Slide variants:   slideInFromBottom, slideInFromTop, slideInFromLeft, slideInFromRight
├── Micro interactions: hoverScale, hoverLift, tapPress (object configs for whileHover/whileTap)
└── Viewport presets: viewportOnce (threshold + margin config object)
```

**Key rule:** Scroll-triggered `whileInView` animations must always use `initial="hidden"` / `whileInView="visible"` to match the variant key names in `lib/motion.ts`.  
Route-level `<motion.main>` in `PageWrapper` uses `pageTransition` which has `initial/animate/exit` keys.

**`useReducedMotion()`** is respected in Hero's typewriter — users with vestibular disorders see static text.

---

## 6. Design System

### CSS Architecture
```
globals.css
├── @import tailwindcss          ← Tailwind v4 (CSS-first, no config file)
├── @import ./design-tokens.css  ← All primitive values
├── @layer base                  ← Element resets, typography scale, keyframes
└── @layer utilities             ← .glass, .gradient-text, .section-container, .hover-lift...
```

### Design Tokens (`design-tokens.css`)
1. **`@theme` block** — Generates Tailwind utility classes at compile time (colors, fonts, radii)
2. **`:root` block** — Runtime CSS custom properties (light mode defaults)
3. **`.dark` block** — Dark mode overrides applied by toggling `class="dark"` on `<html>`

### Color Palette
| Role | Variable | Value |
|------|----------|-------|
| Brand primary | `--color-primary-500` | `#6366f1` (Indigo) |
| Brand secondary | `--color-secondary-500` | `#8b5cf6` (Violet) |
| Accent | `--color-accent-500` | `#0ea5e9` (Sky) |

---

## 7. Adding a New Project

1. Open `src/data/projects.ts`
2. Append a new entry following the `Project` type from `src/types/project.types.ts`
3. Set `featured: true` to show it on the home page
4. Set `slug: 'your-project-slug'` — the URL will be `/projects/your-project-slug`
5. Add the slug to `public/sitemap.xml`
6. Zero component changes needed

---

## 8. Future Scalability

| Concern | Current Approach | Upgrade Path |
|---------|-----------------|--------------|
| Contact form | Placeholder simulation | Replace `handleSubmit` body in `useContactForm.ts` with EmailJS/Formspree |
| Blog | Not yet built | Add `src/data/posts.ts` + `BlogSection` + `/blog/:slug` route |
| Analytics | Not connected | Add GA4 script in `index.html` or use Vercel Analytics |
| CMS | Static `.ts` data files | Migrate data to Contentful/Sanity with API fetching in loaders |
| i18n | English only | Add `react-i18next` + translation JSON files |
| Dark mode toggle | OS auto-detection | Add toggle button in Navbar (wire `toggleTheme` from `useTheme`) |
| Testing | Not yet added | Add Vitest + React Testing Library for unit tests |
