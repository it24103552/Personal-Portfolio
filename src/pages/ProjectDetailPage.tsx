/**
 * ProjectDetailPage.tsx
 * ─────────────────────────────────────────────────────────────
 * Dedicated case-study page served at `/projects/:slug`.
 *
 * Features:
 *   - Dynamic per-project SEO (<title>, meta description, canonical,
 *     Open Graph, Twitter tags, JSON-LD SoftwareSourceCode)
 *   - Hero with Recruiter summary + "At a glance" strip
 *   - 230px sticky numbered "On this page" sidebar (swipeable bar < 1000px)
 *   - 12 ordered sections dynamically hiding empty text sections
 *   - Previous & Next project navigation cards (wrapping around)
 *   - Closing CTA card with real mailto + View all projects link
 *   - Friendly 404 view for unknown slugs
 */

import { useEffect, useMemo } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { PageWrapper } from '@/components/layout/PageWrapper';
import {
  ArchitecturePlaceholder,
  CaseSection,
  ChallengeTimeline,
  ContributionCard,
  CsArrowLeftIcon,
  CsArrowRightIcon,
  CsMailIcon,
  DatabasePlaceholder,
  FeatureGrid,
  FutureRoadmap,
  Gallery,
  GlassCard,
  LearningTimeline,
  ProjectHero,
  ProjectOverview,
  RelatedProjects,
  StickySidebar,
  TechnologySection,
  VideoSection,
  type TocItem,
} from '@/components/sections/CaseStudy';
import '@/components/sections/CaseStudy/CaseStudy.css';
import { shouldShowVideoDemo } from '@/config/projectDisplayConfig';
import { getProjectBySlug, getRelatedProjects, projects } from '@/data/projects';
import { publicProfile } from '@/data/publicProfile';
import type { Project } from '@/types/project.types';

const SITE_ORIGIN = 'https://madushan-ahk.vercel.app';

function upsertMeta(attr: 'name' | 'property', key: string, value: string): () => void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  const created = !el;
  const prev = el?.getAttribute('content') ?? null;

  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);

  return () => {
    if (!el) return;
    if (created) {
      el.remove();
    } else if (prev !== null) {
      el.setAttribute('content', prev);
    }
  };
}

function upsertCanonical(href: string): () => void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const created = !link;
  const prev = link?.getAttribute('href') ?? null;

  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);

  return () => {
    if (!link) return;
    if (created) {
      link.remove();
    } else if (prev !== null) {
      link.setAttribute('href', prev);
    }
  };
}

function useProjectSeo(project: Project | undefined, slug: string) {
  useEffect(() => {
    const prevTitle = document.title;
    const cleanups: Array<() => void> = [];

    if (!project) {
      document.title = `Project Not Found | ${publicProfile.name}`;
      return () => {
        document.title = prevTitle;
      };
    }

    const pageTitle = `${project.title} | ${publicProfile.name}`;
    const description = project.shortDescription;
    const canonicalUrl = `${SITE_ORIGIN}/projects/${project.slug}`;
    const firstScreenshot =
      project.screenshots?.[0]?.src ??
      project.images[0] ??
      project.image ??
      project.thumbnail ??
      null;
    const ogImage = firstScreenshot
      ? firstScreenshot.startsWith('http')
        ? firstScreenshot
        : `${SITE_ORIGIN}${firstScreenshot}`
      : `${SITE_ORIGIN}/favicon.svg`;

    document.title = pageTitle;

    cleanups.push(upsertCanonical(canonicalUrl));
    cleanups.push(upsertMeta('name', 'description', description));
    cleanups.push(upsertMeta('property', 'og:type', 'article'));
    cleanups.push(upsertMeta('property', 'og:title', pageTitle));
    cleanups.push(upsertMeta('property', 'og:description', description));
    cleanups.push(upsertMeta('property', 'og:url', canonicalUrl));
    cleanups.push(upsertMeta('property', 'og:image', ogImage));
    cleanups.push(upsertMeta('name', 'twitter:title', pageTitle));
    cleanups.push(upsertMeta('name', 'twitter:description', description));
    cleanups.push(upsertMeta('name', 'twitter:image', ogImage));

    // Structured data (JSON-LD SoftwareSourceCode)
    const scriptId = 'project-case-study-jsonld';
    document.getElementById(scriptId)?.remove();
    const jsonLd = document.createElement('script');
    jsonLd.id = scriptId;
    jsonLd.type = 'application/ld+json';
    jsonLd.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: project.title,
      description,
      url: canonicalUrl,
      dateCreated: String(project.year),
      programmingLanguage: project.technologies,
      author: {
        '@type': 'Person',
        name: publicProfile.name,
        url: `${SITE_ORIGIN}/`,
      },
      ...(project.links.github ? { codeRepository: project.links.github } : {}),
    });
    document.head.appendChild(jsonLd);
    cleanups.push(() => jsonLd.remove());

    return () => {
      document.title = prevTitle;
      cleanups.forEach((fn) => fn());
    };
  }, [project, slug]);
}

function ProjectNotFound({ slug }: { slug: string }) {
  return (
    <PageWrapper>
      <div className="cs-page">
        <div className="cs-ambient" aria-hidden="true">
          <div className="cs-grid-bg" />
          <div className="cs-ambient-orb cs-ambient-orb--tr" />
        </div>

        <div className="cs-notfound">
          <GlassCard className="cs-notfound-card">
            <span className="cs-pill cs-pill--type">404</span>
            <h1 className="cs-section-title">Project not found</h1>
            <p className="cs-prose">
              We couldn’t find a case study matching <code>{slug}</code>. It may
              have been renamed or removed.
            </p>
            <Link to="/#projects" className="cs-btn-primary">
              <CsArrowLeftIcon size={15} />
              <span>Back to Projects</span>
            </Link>
          </GlassCard>
        </div>
      </div>
    </PageWrapper>
  );
}

interface ActiveSectionSpec {
  id: string;
  label: string;
}

export default function ProjectDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const location = useLocation();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useProjectSeo(project, slug);

  // Scroll to top (or matching hash section) on every route change
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const frame = requestAnimationFrame(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.getElementById(targetId)?.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'start',
        });
      });
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [slug, location.hash]);

  const relatedList = useMemo(() => {
    if (!project) return [];
    const explicitlyRelated = project.relatedSlugs
      ? getRelatedProjects(project.relatedSlugs)
      : [];
    if (explicitlyRelated.length > 0) return explicitlyRelated;
    return projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  }, [project]);

  const hasTechGroups = useMemo(
    () =>
      Boolean(project?.techStack) &&
      Object.values(project?.techStack ?? {}).some(
        (arr) => Array.isArray(arr) && arr.length > 0
      ),
    [project]
  );

  const showVideoDemo = Boolean(project && shouldShowVideoDemo(project.links.demo));
  const hasTakeaways = Boolean(
    project &&
      ((project.learnings && project.learnings.length > 0) ||
        (project.futureImprovements && project.futureImprovements.length > 0))
  );

  // Ordered 7-section case-study structure synced with the sticky sidebar
  const activeSections: ActiveSectionSpec[] = useMemo(() => {
    if (!project) return [];

    const list: ActiveSectionSpec[] = [];
    if (project.overview) list.push({ id: 'overview', label: 'Project Overview' });
    if (project.myContribution) list.push({ id: 'contribution', label: 'My Role & Contribution' });
    if (project.features.length > 0) list.push({ id: 'features', label: 'Key Features' });
    list.push({ id: 'technical', label: 'Technical Implementation' });
    if (project.challenges && project.challenges.length > 0) {
      list.push({ id: 'challenges', label: 'Challenges & Solutions' });
    }
    list.push({
      id: 'screenshots',
      label: showVideoDemo ? 'Screenshots & Demo' : 'Screenshots',
    });
    if (hasTakeaways) {
      list.push({ id: 'takeaways', label: 'Takeaways & Roadmap' });
    }
    return list;
  }, [project, showVideoDemo, hasTakeaways]);

  const tocItems: TocItem[] = activeSections;

  if (!project) {
    return <ProjectNotFound slug={slug || 'unknown'} />;
  }

  const totalSections = activeSections.length;
  const indexOf = (id: string) => activeSections.findIndex((s) => s.id === id) + 1;

  // Previous / Next project cards wrapping around `projects`
  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    projects[(currentIdx - 1 + projects.length) % projects.length] ?? project;
  const nextProject = projects[(currentIdx + 1) % projects.length] ?? project;

  return (
    <PageWrapper>
      <div key={project.slug} className="cs-page">
        {/* Background grid + ambient indigo/cyan orbs */}
        <div className="cs-ambient" aria-hidden="true">
          <div className="cs-grid-bg" />
          <div className="cs-ambient-orb cs-ambient-orb--tr" />
          <div className="cs-ambient-orb cs-ambient-orb--bl" />
        </div>

        {/* Hero + Recruiter Summary + At-a-glance strip */}
        <ProjectHero project={project} />

        {/* Two-column Body Shell: Sticky "On this page" sidebar + Case Study sections */}
        <div className="cs-container">
          <div className="cs-body-shell">
            <StickySidebar items={tocItems} />

            <div className="cs-main">
              {project.overview && (
                <ProjectOverview
                  overview={project.overview}
                  sectionIndex={indexOf('overview')}
                  totalSections={totalSections}
                />
              )}

              {project.myContribution && (
                <ContributionCard
                  project={project}
                  sectionIndex={indexOf('contribution')}
                  totalSections={totalSections}
                />
              )}

              {project.features.length > 0 && (
                <FeatureGrid
                  features={project.features}
                  sectionIndex={indexOf('features')}
                  totalSections={totalSections}
                />
              )}

              {/* 04 – Technical Implementation (Technology Stack, Architecture, Database) */}
              <CaseSection
                id="technical"
                sectionIndex={indexOf('technical')}
                totalSections={totalSections}
                title="Technical Implementation"
              >
                <div className="cs-subsection-stack">
                  {project.techStack && hasTechGroups && (
                    <TechnologySection techStack={project.techStack} embedded />
                  )}

                  <ArchitecturePlaceholder project={project} embedded />

                  <DatabasePlaceholder project={project} embedded />
                </div>
              </CaseSection>

              {/* 05 – Challenges & Solutions */}
              {project.challenges && project.challenges.length > 0 && (
                <ChallengeTimeline
                  challenges={project.challenges}
                  sectionIndex={indexOf('challenges')}
                  totalSections={totalSections}
                />
              )}

              {/* 06 – Screenshots & Demonstration */}
              <CaseSection
                id="screenshots"
                sectionIndex={indexOf('screenshots')}
                totalSections={totalSections}
                title={showVideoDemo ? 'Screenshots & Demonstration' : 'Screenshots'}
              >
                <div className="cs-subsection-stack">
                  <Gallery project={project} embedded />

                  {showVideoDemo && <VideoSection project={project} embedded />}
                </div>
              </CaseSection>

              {/* 07 – Key Takeaways & Improvements */}
              {hasTakeaways && (
                <CaseSection
                  id="takeaways"
                  sectionIndex={indexOf('takeaways')}
                  totalSections={totalSections}
                  title="Key Takeaways & Improvements"
                >
                  <div className="cs-subsection-stack">
                    {project.learnings && project.learnings.length > 0 && (
                      <LearningTimeline learnings={project.learnings} embedded />
                    )}

                    {project.futureImprovements && project.futureImprovements.length > 0 && (
                      <FutureRoadmap improvements={project.futureImprovements} embedded />
                    )}
                  </div>
                </CaseSection>
              )}

              {relatedList.length > 0 && (
                <RelatedProjects projects={relatedList} standalone />
              )}

              {/* Previous & Next Project Navigation (wraps around) */}
              <nav
                className="cs-prevnext-grid"
                aria-label="Previous and next project"
              >
                <Link
                  to={`/projects/${prevProject.slug}`}
                  className="cs-card cs-prevnext-card"
                >
                  <span className="cs-prevnext-dir">
                    <CsArrowLeftIcon size={14} />
                    <span>Previous project</span>
                  </span>
                  <span className="cs-prevnext-title">{prevProject.title}</span>
                </Link>

                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="cs-card cs-prevnext-card cs-prevnext-card--next"
                >
                  <span className="cs-prevnext-dir">
                    <span>Next project</span>
                    <CsArrowRightIcon size={14} />
                  </span>
                  <span className="cs-prevnext-title">{nextProject.title}</span>
                </Link>
              </nav>

              {/* Closing Call-to-Action Card */}
              <GlassCard className="cs-cta-card">
                <h2 className="cs-cta-heading">Interested in what I build?</h2>
                <p className="cs-cta-text">
                  I am open to internship opportunities and project collaborations.
                  Let’s talk.
                </p>
                <div className="cs-cta-actions">
                  <a
                    href={`mailto:${publicProfile.email}`}
                    className="cs-btn-primary"
                  >
                    <CsMailIcon size={16} />
                    <span>Contact me</span>
                  </a>
                  <Link to="/#projects" className="cs-btn-secondary">
                    <span>View all projects</span>
                    <CsArrowRightIcon size={15} />
                  </Link>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
