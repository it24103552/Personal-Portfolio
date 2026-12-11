# Madushan A.H.K. — Personal Developer Portfolio

A modern, responsive personal developer portfolio built with **React 19**, **TypeScript 5.8**, **Tailwind CSS v4**, **Framer Motion**, and **Vite 6**.

[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff)](https://vite.dev/)

---

## Portfolio Overview

This portfolio presents the software engineering background, technical stack, academic journey, certifications, and detailed project case studies of **Madushan A.H.K.**, an IT undergraduate at the Sri Lanka Institute of Information Technology (SLIIT) pursuing full-stack software engineering opportunities.

All portfolio content is centralized in strongly typed data modules under `src/data/`, separating presentation from content for clean maintenance.

---

## Main Objectives

- Present full-stack web, mobile, and machine learning projects through structured, recruiter-friendly case study pages (`/projects/:slug`).
- Communicate technical skills, proficiency levels, academic foundation, and career milestones clearly across desktop, tablet, and mobile viewports.
- Maintain strict TypeScript type safety, clean ESLint compliance, accessibility (WCAG landmarks, skip link, keyboard navigation, reduced-motion support), and production-grade HTTP security headers.

---

## Key Features

- **Responsive Multi-Section Landing Page:** Hero (with typewriter animation and mouse-parallax composition), About (bio, quick facts, animated stat cards), Skills (categorized stack with proficiency legend), My Journey (timeline, SLIIT education, certifications, achievements, currently learning), Projects (category filtering), and Contact.
- **Dedicated Project Case Studies (`/projects/:slug`):** Full project breakdown including overview, personal contribution, feature grid, categorized tech stack, challenges, learnings, future roadmap, related projects, reading progress bar, and sticky desktop table of contents.
- **Standalone Projects Route (`/projects`) & Custom 404 Page:** Graceful routing via React Router v7 with lazy-loaded route chunks.
- **Theme Switching:** OS-aware dark and light modes with safe `localStorage` persistence and an animated navbar theme toggle.
- **Accessibility & Resilience:** Skip-to-content link, scroll progress bar, keyboard-accessible mobile drawer (`Escape` close, `aria-controls`), reduced-motion support (`useReducedMotion`), and a root React Error Boundary.
- **Client-Side Contact Form Validation:** Validated fields with inline feedback and error handling, structured for future Formspree or EmailJS integration.
- **SEO & Security Baseline:** Open Graph/Twitter metadata, JSON-LD structured data, SVG favicon, web manifest, `robots.txt`, accurate `sitemap.xml`, and hardened Vercel security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).

---

## Technologies Used

| Category | Technologies |
|----------|--------------|
| **Core Framework** | React 19, TypeScript 5.8 |
| **Build Tool** | Vite 6 (`@vitejs/plugin-react`) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`), CSS custom properties (`design-tokens.css`, `globals.css`), `clsx`, `tailwind-merge` |
| **Routing** | React Router DOM v7 (`createBrowserRouter` + lazy route splitting) |
| **Animations** | Framer Motion 12 |
| **Icons** | Lucide React, React Icons |
| **Code Quality** | ESLint 9 (flat config, type-checked), Prettier 3 (`prettier-plugin-tailwindcss`) |
| **Deployment Config** | Vercel (`vercel.json` SPA rewrites & security headers) |

---

## Project Structure

```text
personal-portfolio/
├── public/
│   ├── favicon.svg                # Branded SVG favicon
│   ├── manifest.json              # Web app manifest
│   ├── robots.txt                 # Search engine crawler directives
│   └── sitemap.xml                # Static XML sitemap matching live routes
├── src/
│   ├── assets/                    # Local asset directories (images, resume)
│   ├── components/
│   │   ├── layout/                # Navbar, MobileMenu, Footer, BackToTop, PageWrapper
│   │   ├── sections/              # Hero, About, Skills, Journey, Projects, Contact, CaseStudy
│   │   └── ui/                    # Button, Card, Badge, ErrorBoundary, SkillCard, StatsCard, etc.
│   ├── constants/                 # Section IDs and shared constants
│   ├── context/                   # ThemeContext (dark/light mode state)
│   ├── data/                      # Public content modules (publicProfile.ts, projects.ts, skills.ts, etc.)
│   ├── hooks/                     # useContactForm, useInView, useMediaQuery, useScrollSpy, useTheme
│   ├── lib/                       # Framer Motion variants and design system helpers
│   ├── pages/                     # HomePage, ProjectsPage, ProjectDetailPage, NotFoundPage
│   ├── router/                    # React Router v7 configuration
│   ├── styles/                    # Global styles and design tokens
│   ├── types/                     # TypeScript domain interfaces
│   ├── utils/                     # Utility functions (`cn`, formatters)
│   ├── App.tsx                    # Root layout wrapper
│   ├── main.tsx                   # Entry point with StrictMode & ErrorBoundary
│   └── vite-env.d.ts              # Typed Vite environment declarations
├── .env.example                   # Environment variable template (placeholders only)
├── .gitignore                     # Git ignore rules
├── eslint.config.js               # ESLint v9 flat configuration
├── index.html                     # HTML entry, metadata, fonts, JSON-LD
├── package.json                   # Scripts and dependencies
├── tsconfig.json                  # Strict TypeScript configuration
├── vercel.json                    # Vercel rewrites, cache headers, security headers
└── vite.config.ts                 # Vite build and manual vendor chunking
```

---

## Installation Instructions

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** 9+

### Setup

```bash
# Clone the repository
git clone https://github.com/<your-username>/personal-portfolio.git
cd personal-portfolio

# Install dependencies cleanly from the lockfile
npm ci
```

---

## Environment Configuration

This project runs locally without any required environment variables. Public identity and social links are centralized in `src/data/publicProfile.ts` (keeping private personal details out of the repository). Optional integrations and public contact overrides (`VITE_SITE_URL`, `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, Formspree, EmailJS, Google Analytics) are documented in `.env.example`.

```bash
# Copy the template if configuring optional integrations
cp .env.example .env.local
```

> **Security Note:** Vite exposes any `VITE_*` environment variable to client-side browser code at build time. Treat `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, and all other `VITE_*` variables as **publicly accessible values**, never secrets. Only place public identifiers or contact details you intend visitors to see in `.env.local` — never private keys, passwords, or backend credentials. `.env.local` is excluded by `.gitignore`.

---

## Local Development

Start the Vite development server (runs at `http://localhost:3000`):

```bash
npm run dev
```

### Available npm Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start local development server with HMR |
| `npm run build` | Run TypeScript project build (`tsc -b`) and Vite production bundle |
| `npm run preview` | Serve the production `dist/` build locally on port `4173` |
| `npm run type-check` | Run TypeScript compiler type checking without emitting files |
| `npm run lint` | Run type-checked ESLint across the codebase |
| `npm run lint:fix` | Automatically fix fixable ESLint issues |
| `npm run format` | Format source files with Prettier |
| `npm run format:check` | Verify formatting with Prettier |
| `npm run analyze` | Inspect production bundle composition with `vite-bundle-visualizer` |

---

## Production Build

Generate and verify the production bundle locally:

```bash
npm run type-check
npm run lint
npm run build
npm run preview
```

The optimized static site is emitted to `dist/` with vendor code splitting (`react-vendor`, `router-vendor`, `motion-vendor`, `lucide-vendor`, `icons-vendor`) and production source maps disabled (`sourcemap: false`).

---

## Deployment

The repository includes `vercel.json` configured for static SPA hosting on **Vercel**:

- **SPA Routing:** Rewrites all routes (`/(.*)`) to `/index.html` so direct navigation to `/projects` and `/projects/:slug` works reliably.
- **Asset Caching:** Long-term immutable caching (`max-age=31536000, immutable`) on hashed `/assets/*` bundles.
- **Security Headers:** Sets `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`.

Before going live on a custom domain, update placeholder domain references (`madushan-ahk.vercel.app`) in `index.html`, `public/robots.txt`, and `public/sitemap.xml`, and add real profile links, project screenshots, and resume PDF as tracked in `TODO.md`.

---

## Screenshots

> Add real screenshots after adding final profile imagery and project media:
>
> - **Desktop Hero & Landing View:** *(Coming soon)*
> - **Projects Grid & Category Filter:** *(Coming soon)*
> - **Project Case Study Page:** *(Coming soon)*
> - **Mobile Responsive Navigation & Layout:** *(Coming soon)*

---

## Author

**Madushan A.H.K.**
IT Undergraduate (SLIIT) — Full Stack Developer, Sri Lanka

- **Email:** [kanishka22@gmail.com](mailto:kanishka22@gmail.com)

---

## License

This project is open for review as a personal portfolio. Add a `LICENSE` file (for example, MIT License) if you wish to grant reuse permissions on GitHub.
