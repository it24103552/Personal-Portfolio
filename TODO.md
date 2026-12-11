# TODO — Madushan A.H.K. Portfolio

Future improvements listed by priority. Check off items as completed.

---

## 🔴 HIGH PRIORITY
*Do these before sharing the portfolio with recruiters.*

- [ ] **Add Resume PDF** — Place `Madushan_AHK_Resume.pdf` in `/public/resume/`. Then in `src/data/contactData.ts`, set `disabled: false` and `resumeFileUrl: '/resume/Madushan_AHK_Resume.pdf'`
- [ ] **Add GitHub URL** — Uncomment and fill in `src/data/personalInfo.ts` → `socialLinks`. Also update `src/data/contactData.ts` and `src/data/footerData.ts`
- [ ] **Add LinkedIn URL** — Same as above
- [ ] **Add Facebook URL** — Same as above
- [ ] **Update JSON-LD social links** — Replace `TODO_GITHUB_URL`, `TODO_LINKEDIN_URL`, `TODO_FACEBOOK_URL` in `index.html`
- [ ] **Add Profile Photo** — Place photo in `/public/images/profile.jpg`. Then set `personalInfo.profileImage` in `src/data/personalInfo.ts`
- [ ] **Add OG Image** — Create a 1200×630 PNG branded card at `/public/og-image.png` for social sharing previews
- [ ] **Add Favicon files** — Generate from https://realfavicongenerator.net and place in `/public/`
  - `favicon.svg`
  - `favicon.ico`
  - `apple-touch-icon.png`
  - `icon-192.png`
  - `icon-512.png`
- [ ] **Connect Contact Form** — Install `@emailjs/browser` and fill in credentials in `.env.local`. Update `src/hooks/useContactForm.ts`
- [ ] **Update canonical URL** — Replace `madushan-ahk.vercel.app` with your real deployed URL in:
  - `index.html`
  - `public/robots.txt`
  - `public/sitemap.xml`
- [ ] **Add Project Screenshots** — For each project in `src/data/projects.ts`, add image paths to the `images` array. Place images in `/public/projects/:slug/`
- [ ] **Add Demo Videos** — For each project, add a YouTube/Vimeo URL to `links.demo`
- [ ] **Add Live Demo URLs** — Add deployed URL to `links.live` in project entries

---

## 🟡 MEDIUM PRIORITY
*Good additions once the portfolio is live.*

- [ ] **Dark/Light Mode Toggle Button** — Add a toggle button in the Navbar. The `toggleTheme` function already exists in `useTheme` — just wire it to a button
- [ ] **GitHub Contribution Graph** — Embed a GitHub contribution heatmap using the GitHub API or a service like `github-readme-stats`
- [ ] **Testimonials Section** — Add a testimonials carousel after the Journey section
- [ ] **Download CV button in Hero** — Enable resume download from the Hero CTA button when PDF is ready
- [ ] **Google Analytics** — Add GA4 tracking. Set `VITE_GA_MEASUREMENT_ID` in `.env.local` and initialize in `main.tsx`
- [ ] **Submit sitemap to Google** — Visit Google Search Console → Sitemaps → Submit `https://YOUR_DOMAIN/sitemap.xml`
- [ ] **Add missing project screenshots** — Fill in `Gallery.tsx` placeholders
- [ ] **Optimize images** — Convert profile photo and project screenshots to WebP format
- [ ] **Blog Section** — Add a minimal blog listing at `/blog` with markdown-based posts
- [ ] **Projects Page** — Currently `/projects` is a redirect. Build a full filterable projects page

---

## 🟢 LOW PRIORITY
*Nice-to-have enhancements.*

- [ ] **3D Hero animation** — Add Three.js or a 3D particle background to the Hero section
- [ ] **Command Palette** — `Cmd+K` / `Ctrl+K` opens a fuzzy search across sections and projects
- [ ] **Blog CMS** — Integrate Contentful or Sanity for headless CMS blog management
- [ ] **Analytics Dashboard** — Private dashboard showing visitor stats, most-viewed projects
- [ ] **Visitor Counter** — Display total visit count using a simple serverless counter
- [ ] **Multi-language support** — Add `react-i18next` for Sinhala/English toggle
- [ ] **Skeleton loaders** — Add shimmer placeholder skeletons while images load
- [ ] **Unit Tests** — Add Vitest + React Testing Library for critical components
- [ ] **E2E Tests** — Add Playwright for navigation and contact form smoke tests
- [ ] **GitHub Actions CI** — Auto-run `lint + type-check + build` on every PR
- [ ] **PWA offline support** — Add a Service Worker via `vite-plugin-pwa` for offline caching

---

*Last updated: 2026-07-19*
