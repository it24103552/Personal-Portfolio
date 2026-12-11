/**
 * ProjectDetailPage.tsx
 * ─────────────────────────────────────────────────────────────
 * Full case study detail page served at /projects/:slug.
 *
 * Layout (desktop): sticky sidebar TOC + main content column
 * Layout (mobile):  single column, sidebar hidden
 *
 * Sections (in order):
 *   ProjectHero → Overview → Contribution → Features →
 *   Tech Stack → Architecture → Database → Screenshots →
 *   Video Demo → Challenges → Learnings → Roadmap → Related
 *
 * To add a new project: add an entry to src/data/projects.ts.
 * Zero component changes needed.
 */

import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import { PageWrapper } from '@/components/layout/PageWrapper';
import {
  ProjectHero,
  ProjectOverview,
  ContributionCard,
  FeatureGrid,
  TechnologySection,
  ArchitecturePlaceholder,
  DatabasePlaceholder,
  Gallery,
  VideoSection,
  ChallengeTimeline,
  LearningTimeline,
  FutureRoadmap,
  RelatedProjects,
  StickySidebar,
} from '@/components/sections/CaseStudy';
import { getProjectBySlug, getRelatedProjects } from '@/data/projects';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import type { TocItem } from '@/components/sections/CaseStudy';

/* ── Table of contents definition ──────────────────────────── */
const TOC_ITEMS: TocItem[] = [
  { id: 'overview',       label: 'Overview'         },
  { id: 'contribution',   label: 'My Contribution'  },
  { id: 'features',       label: 'Key Features'     },
  { id: 'tech-stack',     label: 'Tech Stack'       },
  { id: 'architecture',   label: 'Architecture'     },
  { id: 'database',       label: 'Database'         },
  { id: 'screenshots',    label: 'Screenshots'      },
  { id: 'demo',           label: 'Video Demo'       },
  { id: 'challenges',     label: 'Challenges'       },
  { id: 'learnings',      label: 'What I Learned'   },
  { id: 'roadmap',        label: 'Future Plans'     },
  { id: 'related',        label: 'Related Projects' },
];

/* ── 404 for unknown slugs ──────────────────────────────────── */
function ProjectNotFound({ slug }: { slug: string }) {
  return (
    <PageWrapper>
      <div
        style={{
          minHeight: '80vh',
          background: 'var(--bg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(2rem, 8vw, 6rem) clamp(1.25rem, 5vw, 4rem)',
        }}
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          style={{
            maxWidth: '500px',
            width: '100%',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.25rem',
          }}
        >
          <motion.div
            variants={fadeInUp}
            style={{
              fontSize: '3rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '80px',
              height: '80px',
              borderRadius: '20px',
              background: 'rgba(99,102,241,0.08)',
              border: '1px solid rgba(99,102,241,0.20)',
            }}
          >
            🔍
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              color: 'var(--text-primary)',
              margin: 0,
            }}
          >
            Project not found
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.9375rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            No project with slug <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-primary-400)' }}>{slug}</code> was found.
          </motion.p>

          <motion.div variants={fadeInUp}>
            <Link
              to="/#projects"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: 'var(--color-primary-400)',
                textDecoration: 'none',
                padding: '10px 20px',
                borderRadius: '10px',
                background: 'rgba(99,102,241,0.08)',
                border: '1px solid rgba(99,102,241,0.20)',
                transition: 'background 0.2s',
              }}
            >
              <FiArrowLeft size={15} />
              Back to Portfolio
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </PageWrapper>
  );
}

/* ── Main page ──────────────────────────────────────────────── */
export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const prevTitle = document.title;
    if (project) {
      document.title = `${project.title} — Madushan A.H.K.`;
    }
    return () => {
      document.title = prevTitle;
    };
  }, [slug, project]);

  if (!project) {
    return <ProjectNotFound slug={slug ?? 'unknown'} />;
  }

  const relatedProjects = project.relatedSlugs
    ? getRelatedProjects(project.relatedSlugs)
    : [];

  return (
    <PageWrapper>
      {/* Hero — full width above the two-column layout */}
      <ProjectHero project={project} />

      {/* Page content area */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 clamp(1.25rem, 5vw, 4rem)',
        }}
      >
        {/* Divider */}
        <div
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent, var(--border), transparent)',
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
          }}
        />

        {/* Two-column layout: sidebar + content */}
        <div
          style={{
            display: 'flex',
            gap: '3rem',
            alignItems: 'flex-start',
          }}
        >
          {/*
           * Sticky Sidebar — desktop only
           * Hidden via CSS at narrow viewports.
           */}
          <div
            id="toc-sidebar-wrapper"
            style={{ flexShrink: 0 }}
            className="toc-sidebar-wrapper"
          >
            <StickySidebar items={TOC_ITEMS} />
          </div>

          {/* Main content column */}
          <div
            style={{
              flex: 1,
              minWidth: 0,
              paddingBottom: '4rem',
            }}
          >
            {/* Overview */}
            {project.overview && (
              <ProjectOverview overview={project.overview} />
            )}

            {/* My Contribution */}
            {project.myContribution && (
              <ContributionCard project={project} />
            )}

            {/* Features */}
            {project.features.length > 0 && (
              <FeatureGrid features={project.features} />
            )}

            {/* Tech Stack */}
            {project.techStack && (
              <TechnologySection techStack={project.techStack} />
            )}

            {/* Architecture */}
            <ArchitecturePlaceholder />

            {/* Database */}
            <DatabasePlaceholder />

            {/* Screenshots */}
            <Gallery images={project.images} projectTitle={project.title} />

            {/* Video Demo */}
            <VideoSection demoUrl={project.links.demo} projectTitle={project.title} />

            {/* Challenges */}
            {project.challenges && project.challenges.length > 0 && (
              <ChallengeTimeline challenges={project.challenges} />
            )}

            {/* What I Learned */}
            {project.learnings && project.learnings.length > 0 && (
              <LearningTimeline learnings={project.learnings} />
            )}

            {/* Future Improvements */}
            {project.futureImprovements && project.futureImprovements.length > 0 && (
              <FutureRoadmap improvements={project.futureImprovements} />
            )}

            {/* Related Projects */}
            <RelatedProjects projects={relatedProjects} />
          </div>
        </div>
      </div>

      {/* Responsive sidebar CSS */}
      <style>{`
        @media (max-width: 900px) {
          .toc-sidebar-wrapper {
            display: none !important;
          }
        }
      `}</style>
    </PageWrapper>
  );
}
