/**
 * Hero.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * The first thing visitors see. Sets the tone for the entire portfolio.
 *
 * Layout (desktop): two-column split
 *   Left  — greeting, name, title typewriter, bio, CTA buttons, social icons
 *   Right — animated profile image with orbital decoration ring
 *
 * Layout (mobile): single column, image above text
 *
 * Animation sequence (Framer Motion):
 *   0.0s  background mesh fades in
 *   0.1s  greeting chip slides down
 *   0.3s  name headline rises
 *   0.5s  typewriter title cycles
 *   0.7s  bio paragraph fades up
 *   0.9s  CTA buttons scale in
 *   1.1s  social icons pop in (staggered)
 *   0.2s  profile image fades in from right + float loop starts
 */

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FiGithub,
  FiLinkedin,
  FiFacebook,
  FiMail,
  FiArrowDown,
  FiDownload,
  FiExternalLink,
} from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { publicProfile, publicSocialLinks } from '@/data/publicProfile';
import { SECTION_IDS } from '@/constants';
import { fadeInDown, fadeInUp, staggerContainer, scaleIn } from '@/lib/motion';
import { HeroImageComposition } from './HeroImageComposition';

/* ── Typewriter hook ───────────────────────────────────────── */
const TITLES = [
  'Full Stack Developer',
  'Software Engineer',
  'Agentic Engineer',
] as const;

function useTypewriter(words: readonly string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(words[0] ?? '');
      return;
    }

    const current = words[wordIndex % words.length] ?? '';
    const isWordComplete = !isDeleting && display.length === current.length;
    const delay = isWordComplete ? pause : isDeleting ? speed / 2 : speed;

    const timeout = setTimeout(() => {
      if (isWordComplete) {
        setIsDeleting(true);
      } else if (!isDeleting) {
        setDisplay(current.slice(0, display.length + 1));
      } else if (display.length > 0) {
        setDisplay(current.slice(0, display.length - 1));
      } else {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [display, isDeleting, wordIndex, words, speed, pause, prefersReducedMotion]);

  return display;
}

/* ── Social icon map ───────────────────────────────────────── */
const SOCIAL_ICON_MAP: Record<string, React.ReactNode> = {
  github: <FiGithub size={20} />,
  linkedin: <FiLinkedin size={20} />,
  facebook: <FiFacebook size={20} />,
  email: <FiMail size={20} />,
};

/* ── Floating particle background ─────────────────────────── */
function MeshBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Radial glow — top left */}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '60vw',
          height: '60vw',
          maxWidth: '800px',
          maxHeight: '800px',
          background:
            'radial-gradient(circle, rgba(99,102,241,0.18) 0%, rgba(139,92,246,0.08) 50%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          animation: 'pulse-glow 6s ease-in-out infinite',
        }}
      />
      {/* Radial glow — bottom right */}
      <div
        style={{
          position: 'absolute',
          bottom: '-15%',
          right: '-5%',
          width: '50vw',
          height: '50vw',
          maxWidth: '700px',
          maxHeight: '700px',
          background:
            'radial-gradient(circle, rgba(139,92,246,0.15) 0%, rgba(99,102,241,0.06) 50%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
        }}
      />
      {/* Grid dot pattern overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle, rgba(99,102,241,0.12) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage:
            'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
        }}
      />
    </div>
  );
}


/* ── Main Hero component ────────────────────────────────────── */
export function Hero() {
  const typewriterText = useTypewriter(TITLES);
  const prefersReducedMotion = useReducedMotion();

  const handleScrollDown = () => {
    const nextSection = document.getElementById(SECTION_IDS.about);
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewProjects = () => {
    const section = document.getElementById(SECTION_IDS.projects);
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContact = () => {
    const section = document.getElementById(SECTION_IDS.contact);
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id={SECTION_IDS.hero}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--bg)',
        overflow: 'hidden',
      }}
    >
      {/* Animated mesh background */}
      <MeshBackground />

      {/* Content wrapper */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '80rem',
          marginInline: 'auto',
          paddingInline: 'clamp(1.25rem, 5vw, 6rem)',
          paddingBlock: 'clamp(5rem, 10vh, 8rem)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: 'clamp(3rem, 6vw, 5rem)',
          alignItems: 'center',
        }}
      >
        {/* ── LEFT COLUMN: text content ─────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Greeting chip */}
          <motion.div variants={fadeInDown} style={{ display: 'flex', alignItems: 'center' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: '999px',
                border: '1px solid rgba(99,102,241,0.4)',
                background: 'rgba(99,102,241,0.08)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: 'var(--color-primary-400)',
                letterSpacing: '0.06em',
              }}
            >
              <span aria-hidden="true">👋</span>
              Hello, World! I&apos;m
            </span>
          </motion.div>

          {/* Name */}
          <motion.div variants={fadeInUp}>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                margin: 0,
              }}
            >
              <span
                style={{
                  display: 'block',
                  fontSize: 'clamp(2.5rem, 5.5vw + 1rem, 4.75rem)',
                  color: 'var(--text-primary)',
                }}
              >
                {publicProfile.firstName}
              </span>
              {/* Last name with gradient */}
              <span
                style={{
                  display: 'block',
                  fontSize: 'clamp(2.5rem, 5.5vw + 1rem, 4.75rem)',
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a78bfa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {publicProfile.lastName}
              </span>
            </h1>
          </motion.div>

          {/* Typewriter title */}
          <motion.div variants={fadeInUp}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                minHeight: '2rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'clamp(1rem, 2vw + 0.25rem, 1.375rem)',
                  color: 'var(--color-secondary-400)',
                  fontWeight: 500,
                }}
              >
                &gt;_{' '}
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                  {prefersReducedMotion ? publicProfile.title : typewriterText}
                </span>
                {/* Blinking cursor */}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: [0, 0, 1, 1] }}
                  style={{
                    display: 'inline-block',
                    marginLeft: '2px',
                    color: 'var(--color-primary-400)',
                    fontWeight: 400,
                  }}
                >
                  |
                </motion.span>
              </span>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={fadeInUp}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.95rem, 1.5vw + 0.25rem, 1.1rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
              maxWidth: '50ch',
              margin: 0,
            }}
          >
            {publicProfile.bio}
          </motion.p>

          {/* Interest tags */}
          <motion.div
            variants={fadeInUp}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
          >
            {['Full Stack Development', 'Mobile Dev', 'Agentic Engineering', 'Project Management'].map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '4px 12px',
                  borderRadius: '999px',
                  background: 'rgba(99,102,241,0.1)',
                  border: '1px solid rgba(99,102,241,0.25)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--color-primary-300)',
                  letterSpacing: '0.03em',
                }}
              >
                # {tag}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={scaleIn}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center',
            }}
          >
            {/* Primary: View Projects */}
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="primary"
                size="lg"
                rightIcon={<FiExternalLink size={18} />}
                onClick={handleViewProjects}
                id="hero-cta-projects"
              >
                View Projects
              </Button>
            </motion.div>

            {/* Secondary: Contact Me */}
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                size="lg"
                rightIcon={<FiMail size={18} />}
                onClick={handleContact}
                id="hero-cta-contact"
              >
                Contact Me
              </Button>
            </motion.div>

            {/* Tertiary: Download Resume */}
            {publicProfile.resumeUrl ? (
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  variant="ghost"
                  size="lg"
                  leftIcon={<FiDownload size={18} />}
                  onClick={() => {
                    if (publicProfile.resumeUrl) {
                      window.open(publicProfile.resumeUrl, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  id="hero-cta-resume"
                >
                  Download Resume
                </Button>
              </motion.div>
            ) : (
              /* Enable once resume is added to publicProfile.resumeUrl */
              <motion.div
                whileHover={{ scale: 1.01 }}
                title="Resume not yet uploaded"
                style={{ cursor: 'not-allowed' }}
              >
                <Button
                  variant="ghost"
                  size="lg"
                  leftIcon={<FiDownload size={18} />}
                  disabled
                  id="hero-cta-resume-disabled"
                  style={{ opacity: 0.45 }}
                >
                  Download Resume
                </Button>
              </motion.div>
            )}
          </motion.div>

          {/* Social icons */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            style={{ display: 'flex', gap: '12px', alignItems: 'center', paddingTop: '4px' }}
          >
            {/* Always show email */}
            {publicSocialLinks.map((link) => (
              <motion.a
                key={link.platform}
                variants={scaleIn}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.92 }}
                href={link.url}
                target={link.platform === 'email' ? '_self' : '_blank'}
                rel="noopener noreferrer"
                aria-label={link.label}
                title={link.label}
                id={`hero-social-${link.platform}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: 'rgba(99,102,241,0.08)',
                  border: '1px solid rgba(99,102,241,0.2)',
                  color: 'var(--color-primary-400)',
                  transition: 'background 0.2s, border-color 0.2s, color 0.2s',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.background = 'rgba(99,102,241,0.2)';
                  el.style.borderColor = 'rgba(99,102,241,0.5)';
                  el.style.color = 'var(--color-primary-300)';
                  el.style.boxShadow = '0 0 16px rgba(99,102,241,0.25)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.background = 'rgba(99,102,241,0.08)';
                  el.style.borderColor = 'rgba(99,102,241,0.2)';
                  el.style.color = 'var(--color-primary-400)';
                  el.style.boxShadow = 'none';
                }}
              >
                {SOCIAL_ICON_MAP[link.platform] ?? <FiExternalLink size={20} />}
              </motion.a>
            ))}

            {/* Placeholder badges for social profiles until URLs are configured */}
            {(['github', 'linkedin', 'facebook'] as const)
              .filter((p) => !publicSocialLinks.some((s) => s.platform === p))
              .map((platform) => (
                <motion.div
                  key={platform}
                  variants={scaleIn}
                  title={`${platform.charAt(0).toUpperCase() + platform.slice(1)} profile coming soon`}
                  aria-label={`${platform.charAt(0).toUpperCase() + platform.slice(1)} profile coming soon`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: 'rgba(51,65,85,0.3)',
                    border: '1px dashed rgba(99,102,241,0.2)',
                    color: 'rgba(100,116,139,0.5)',
                    cursor: 'not-allowed',
                  }}
                >
                  {SOCIAL_ICON_MAP[platform]}
                </motion.div>
              ))}
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN: profile image ───────────────────── */}
        <motion.div
          variants={staggerContainer}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <HeroImageComposition />
        </motion.div>
      </motion.div>

      {/* Scroll-down indicator */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        onClick={handleScrollDown}
        aria-label="Scroll to next section"
        id="hero-scroll-indicator"
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--color-primary-400)',
          padding: '8px',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            opacity: 0.6,
          }}
        >
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
