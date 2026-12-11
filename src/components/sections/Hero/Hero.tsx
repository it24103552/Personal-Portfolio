/**
 * Hero.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * Interactive developer portfolio Hero section featuring:
 *   - Animated interactive flow-field canvas background (indigo/cyan streams)
 *   - Character-decoding name entrance animation
 *   - Terminal-style typewriter cycling through 4 core roles
 *   - Enhanced typography contrast, spacing, and technology tags
 *   - Upgraded indigo-to-cyan primary CTA, crisp outline CTA, and resume action
 *   - Non-overlapping 3D tilt & specular-lit glass panel showcase
 *   - Full dark/light theme support, responsive layout, and reduced-motion safety
 */

import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FiGithub,
  FiLinkedin,
  FiFacebook,
  FiMail,
  FiArrowDown,
  FiArrowRight,
  FiDownload,
  FiExternalLink,
} from 'react-icons/fi';
import { publicProfile, publicSocialLinks } from '@/data/publicProfile';
import { SECTION_IDS } from '@/constants';
import { fadeInDown, fadeInUp, staggerContainer, scaleIn } from '@/lib/motion';
import { useTheme } from '@/hooks/useTheme';
import { FlowFieldBackground } from './FlowFieldBackground';
import { HeroDecodeName } from './HeroDecodeName';
import { HeroRoleTypewriter } from './HeroRoleTypewriter';
import { HeroImageComposition } from './HeroImageComposition';

/* ── Interest tags ─────────────────────────────────────────── */
const HERO_TAGS = [
  'Full Stack Development',
  'Mobile Dev',
  'Agentic Engineering',
  'Project Management',
] as const;

/* ── Social icon map ───────────────────────────────────────── */
const SOCIAL_ICON_MAP: Record<string, React.ReactNode> = {
  github: <FiGithub size={19} />,
  linkedin: <FiLinkedin size={19} />,
  facebook: <FiFacebook size={19} />,
  email: <FiMail size={19} />,
};

/* ── Main Hero component ────────────────────────────────────── */
export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { isDark } = useTheme();

  const handleScrollDown = () => {
    const nextSection = document.getElementById(SECTION_IDS.about);
    nextSection?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleViewProjects = () => {
    const section = document.getElementById(SECTION_IDS.projects);
    section?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleContact = () => {
    const section = document.getElementById(SECTION_IDS.contact);
    section?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleResumeClick = () => {
    if (publicProfile.resumeUrl) {
      window.open(publicProfile.resumeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      ref={heroRef}
      id={SECTION_IDS.hero}
      className="hero-section"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: 'var(--bg)',
        overflow: 'hidden',
        transition: 'background-color 300ms ease, color 300ms ease',
      }}
    >
      <style>
        {`
          .hero-inner {
            position: relative;
            z-index: 1;
            width: 100%;
            max-width: 80rem;
            margin-inline: auto;
            padding-inline: clamp(1.25rem, 5vw, 5rem);
            padding-top: clamp(5.5rem, 11vh, 7.5rem);
            padding-bottom: clamp(4.75rem, 9vh, 6.25rem);
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: clamp(2.5rem, 5vw, 4rem);
            align-items: center;
          }

          @media (min-width: 1024px) {
            .hero-inner {
              grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
              gap: clamp(2.5rem, 4.5vw, 4.5rem);
            }
          }

          /* Interest tag hover */
          .hero-tag {
            display: inline-flex;
            align-items: center;
            padding: 6px 13px;
            border-radius: 999px;
            font-family: var(--font-mono);
            font-size: 0.76rem;
            font-weight: 500;
            letter-spacing: 0.02em;
            background: rgba(99, 102, 241, 0.09);
            border: 1px solid rgba(79, 70, 229, 0.28);
            color: #312e81;
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            transition: transform 200ms ease, background-color 200ms ease, border-color 200ms ease, color 200ms ease, box-shadow 200ms ease;
          }
          .dark .hero-tag {
            background: rgba(99, 102, 241, 0.14);
            border-color: rgba(129, 140, 248, 0.34);
            color: #e0e7ff;
          }
          .hero-tag:hover {
            transform: translateY(-2px);
            background: rgba(99, 102, 241, 0.16);
            border-color: rgba(79, 70, 229, 0.5);
            box-shadow: 0 6px 16px -6px rgba(99, 102, 241, 0.25);
          }
          .dark .hero-tag:hover {
            background: rgba(99, 102, 241, 0.24);
            border-color: rgba(56, 189, 248, 0.55);
            color: #ffffff;
            box-shadow: 0 6px 18px -6px rgba(56, 189, 248, 0.35);
          }

          /* Primary CTA: Indigo -> Cyan gradient */
          .hero-btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.55rem;
            padding: 0.85rem 1.65rem;
            border-radius: 0.75rem;
            font-family: var(--font-sans);
            font-size: 0.975rem;
            font-weight: 600;
            color: #ffffff;
            background: linear-gradient(135deg, #4f46e5 0%, #6366f1 48%, #06b6d4 100%);
            background-size: 140% 140%;
            background-position: 0% 50%;
            box-shadow: 0 8px 24px -6px rgba(99, 102, 241, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.12) inset;
            transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 220ms ease, background-position 300ms ease;
            cursor: pointer;
            white-space: nowrap;
          }
          .hero-btn-primary:hover {
            transform: translateY(-2px);
            background-position: 100% 50%;
            box-shadow: 0 14px 32px -6px rgba(99, 102, 241, 0.52), 0 0 22px -2px rgba(6, 182, 212, 0.42), 0 0 0 1px rgba(255, 255, 255, 0.2) inset;
          }
          .hero-btn-primary:active {
            transform: translateY(0) scale(0.98);
          }
          .hero-btn-primary .hero-btn-arrow {
            transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
          }
          .hero-btn-primary:hover .hero-btn-arrow {
            transform: translateX(3px);
          }

          /* Secondary CTA: Outlined */
          .hero-btn-outline {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.55rem;
            padding: 0.82rem 1.55rem;
            border-radius: 0.75rem;
            font-family: var(--font-sans);
            font-size: 0.975rem;
            font-weight: 600;
            border: 1.5px solid #4f46e5;
            background: rgba(255, 255, 255, 0.82);
            color: #3730a3;
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1), background-color 220ms ease, border-color 220ms ease, color 220ms ease, box-shadow 220ms ease;
            cursor: pointer;
            white-space: nowrap;
          }
          .dark .hero-btn-outline {
            border-color: rgba(129, 140, 248, 0.65);
            background: rgba(15, 23, 42, 0.55);
            color: #e0e7ff;
          }
          .hero-btn-outline:hover {
            transform: translateY(-2px);
            background: rgba(99, 102, 241, 0.12);
            border-color: #4338ca;
            box-shadow: 0 10px 24px -8px rgba(99, 102, 241, 0.28);
          }
          .dark .hero-btn-outline:hover {
            background: rgba(99, 102, 241, 0.2);
            border-color: #a5b4fc;
            color: #ffffff;
            box-shadow: 0 10px 26px -8px rgba(99, 102, 241, 0.42);
          }
          .hero-btn-outline:active {
            transform: translateY(0) scale(0.98);
          }

          /* Resume Action Button */
          .hero-btn-resume {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            padding: 0.82rem 1.35rem;
            border-radius: 0.75rem;
            font-family: var(--font-sans);
            font-size: 0.9375rem;
            font-weight: 600;
            border: 1px solid rgba(71, 85, 105, 0.34);
            background: rgba(241, 245, 249, 0.88);
            color: #1e293b;
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1), background-color 220ms ease, border-color 220ms ease, color 220ms ease, box-shadow 220ms ease;
            white-space: nowrap;
          }
          .dark .hero-btn-resume {
            border-color: rgba(148, 163, 184, 0.38);
            background: rgba(30, 41, 59, 0.56);
            color: #e2e8f0;
          }
          .hero-btn-resume:hover {
            transform: translateY(-2px);
            border-color: rgba(6, 182, 212, 0.55);
            background: rgba(224, 242, 254, 0.72);
            color: #0f172a;
          }
          .dark .hero-btn-resume:hover {
            border-color: rgba(56, 189, 248, 0.58);
            background: rgba(30, 41, 59, 0.82);
            color: #ffffff;
            box-shadow: 0 8px 22px -8px rgba(56, 189, 248, 0.3);
          }
          .hero-btn-resume:active {
            transform: translateY(0) scale(0.98);
          }

          /* Social link tile */
          .hero-social-link {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 42px;
            height: 42px;
            border-radius: 10px;
            text-decoration: none;
            background: rgba(99, 102, 241, 0.10);
            border: 1px solid rgba(79, 70, 229, 0.28);
            color: #4338ca;
            transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1), background-color 200ms ease, border-color 200ms ease, color 200ms ease, box-shadow 200ms ease;
          }
          .dark .hero-social-link {
            background: rgba(99, 102, 241, 0.14);
            border-color: rgba(129, 140, 248, 0.34);
            color: #c7d2fe;
          }
          .hero-social-link:hover {
            transform: translateY(-2px) scale(1.06);
            background: rgba(99, 102, 241, 0.18);
            border-color: rgba(79, 70, 229, 0.55);
            box-shadow: 0 6px 18px -4px rgba(99, 102, 241, 0.28);
          }
          .dark .hero-social-link:hover {
            background: rgba(99, 102, 241, 0.26);
            border-color: rgba(56, 189, 248, 0.55);
            color: #ffffff;
            box-shadow: 0 6px 18px -4px rgba(56, 189, 248, 0.35);
          }

          @media (prefers-reduced-motion: reduce) {
            .hero-tag:hover,
            .hero-btn-primary:hover,
            .hero-btn-primary:hover .hero-btn-arrow,
            .hero-btn-outline:hover,
            .hero-btn-resume:hover,
            .hero-social-link:hover {
              transform: none;
            }
          }
        `}
      </style>

      {/* Interactive animated flow-field background (strictly behind foreground) */}
      <FlowFieldBackground containerRef={heroRef} isDark={isDark} />

      {/* Foreground content wrapper */}
      <motion.div
        className="hero-inner"
        variants={staggerContainer}
        initial={prefersReducedMotion ? 'visible' : 'hidden'}
        animate="visible"
      >
        {/* ── LEFT COLUMN: developer identity & CTAs ───────── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.35rem',
            minWidth: 0,
          }}
        >
          {/* Greeting chip */}
          <motion.div variants={fadeInDown} style={{ display: 'flex', alignItems: 'center' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 15px',
                borderRadius: '999px',
                border: isDark
                  ? '1px solid rgba(129, 140, 248, 0.42)'
                  : '1px solid rgba(79, 70, 229, 0.30)',
                background: isDark
                  ? 'rgba(99, 102, 241, 0.14)'
                  : 'rgba(99, 102, 241, 0.08)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                fontWeight: 500,
                color: isDark ? '#c7d2fe' : '#4338ca',
                letterSpacing: '0.05em',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
              }}
            >
              <span aria-hidden="true">👋</span>
              Hello, World! I&apos;m
            </span>
          </motion.div>

          {/* Animated character-decoding Name */}
          <motion.div variants={fadeInUp}>
            <HeroDecodeName
              firstName={publicProfile.firstName}
              lastName={publicProfile.lastName}
              isDark={isDark}
            />
          </motion.div>

          {/* Dynamic Professional Role — Terminal Typewriter */}
          <motion.div variants={fadeInUp}>
            <HeroRoleTypewriter isDark={isDark} />
          </motion.div>

          {/* Introduction paragraph — improved contrast & comfortable reading measure */}
          <motion.p
            variants={fadeInUp}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.975rem, 1.3vw + 0.35rem, 1.075rem)',
              color: isDark ? '#cbd5e1' : '#334155',
              lineHeight: 1.78,
              maxWidth: '52ch',
              margin: 0,
              letterSpacing: '0.005em',
              transition: 'color 300ms ease',
            }}
          >
            {publicProfile.bio}
          </motion.p>

          {/* Technology / Interest tags */}
          <motion.div
            variants={fadeInUp}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              paddingTop: '0.15rem',
            }}
          >
            {HERO_TAGS.map((tag) => (
              <span key={tag} className="hero-tag">
                <span
                  aria-hidden="true"
                  style={{
                    color: isDark ? '#38bdf8' : '#0891b2',
                    marginRight: '5px',
                    fontWeight: 700,
                  }}
                >
                  #
                </span>
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Call-to-Action Buttons */}
          <motion.div
            variants={scaleIn}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.8rem',
              alignItems: 'center',
              paddingTop: '0.35rem',
            }}
          >
            {/* Primary: View Projects (Indigo-to-Cyan Gradient + Directional Arrow) */}
            <button
              type="button"
              id="hero-cta-projects"
              className="hero-btn-primary"
              onClick={handleViewProjects}
            >
              <span>View Projects</span>
              <FiArrowRight size={18} className="hero-btn-arrow" aria-hidden="true" />
            </button>

            {/* Secondary: Contact Me (High-contrast Outlined Button) */}
            <button
              type="button"
              id="hero-cta-contact"
              className="hero-btn-outline"
              onClick={handleContact}
            >
              <span>Contact Me</span>
              <FiMail size={17} aria-hidden="true" />
            </button>

            {/* Secondary Action: Download Resume */}
            <button
              type="button"
              id={publicProfile.resumeUrl ? 'hero-cta-resume' : 'hero-cta-resume-disabled'}
              className="hero-btn-resume"
              onClick={handleResumeClick}
              aria-disabled={!publicProfile.resumeUrl}
              title={
                publicProfile.resumeUrl
                  ? 'Download Resume (PDF)'
                  : 'Resume PDF coming soon'
              }
              style={{
                cursor: publicProfile.resumeUrl ? 'pointer' : 'not-allowed',
                opacity: publicProfile.resumeUrl ? 1 : 0.86,
              }}
            >
              <FiDownload
                size={17}
                aria-hidden="true"
                style={{
                  color: isDark ? '#38bdf8' : '#0891b2',
                  flexShrink: 0,
                }}
              />
              <span>Download Resume</span>
            </button>
          </motion.div>

          {/* Social links row */}
          <motion.div
            variants={staggerContainer}
            initial={prefersReducedMotion ? 'visible' : 'hidden'}
            animate="visible"
            style={{
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
              paddingTop: '0.25rem',
            }}
          >
            {publicSocialLinks.map((link) => (
              <motion.a
                key={link.platform}
                variants={scaleIn}
                href={link.url}
                target={link.platform === 'email' ? '_self' : '_blank'}
                rel="noopener noreferrer"
                aria-label={link.label}
                title={link.label}
                id={`hero-social-${link.platform}`}
                className="hero-social-link"
              >
                {SOCIAL_ICON_MAP[link.platform] ?? <FiExternalLink size={19} />}
              </motion.a>
            ))}

            {/* Placeholder badges for social profiles until URLs are configured */}
            {(['github', 'linkedin', 'facebook'] as const)
              .filter((p) => !publicSocialLinks.some((s) => s.platform === p))
              .map((platform) => {
                const label = `${platform.charAt(0).toUpperCase() + platform.slice(1)} profile coming soon`;
                return (
                  <motion.div
                    key={platform}
                    variants={scaleIn}
                    title={label}
                    aria-label={label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      background: isDark
                        ? 'rgba(30, 41, 59, 0.42)'
                        : 'rgba(226, 232, 240, 0.65)',
                      border: isDark
                        ? '1px dashed rgba(129, 140, 248, 0.25)'
                        : '1px dashed rgba(99, 102, 241, 0.30)',
                      color: isDark
                        ? 'rgba(148, 163, 184, 0.55)'
                        : 'rgba(71, 85, 105, 0.58)',
                      cursor: 'not-allowed',
                    }}
                  >
                    {SOCIAL_ICON_MAP[platform]}
                  </motion.div>
                );
              })}
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN: Interactive 3D Glass Panels ────── */}
        <motion.div
          variants={fadeInUp}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            minWidth: 0,
          }}
        >
          <HeroImageComposition isDark={isDark} />
        </motion.div>
      </motion.div>

      {/* Scroll-down indicator */}
      <motion.button
        type="button"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: prefersReducedMotion ? 0 : 1.1, duration: 0.5 }}
        onClick={handleScrollDown}
        aria-label="Scroll to next section"
        id="hero-scroll-indicator"
        style={{
          position: 'absolute',
          bottom: '1.35rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: isDark ? '#a5b4fc' : '#4f46e5',
          padding: '6px 10px',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            opacity: 0.8,
          }}
        >
          scroll
        </span>
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown size={17} aria-hidden="true" />
        </motion.div>
      </motion.button>
    </section>
  );
}
