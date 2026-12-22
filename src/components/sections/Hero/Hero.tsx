/**
 * Hero.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * Futuristic, interactive developer portfolio Hero section built
 * with plain React hooks, CSS custom properties, and HTML5 Canvas
 * (no external animation libraries).
 *
 * Features:
 *   - Letter-by-letter character-decoding entrance for "Kanishka" & "Madushan"
 *   - Terminal-style role typewriter with blinking cyan caret
 *   - 3D floating glass terminal with rotating gradient border & breakout chips
 *   - Faint 56px grid, eased cursor spotlight, edge vignette & slow-drifting particles
 *   - High-contrast dark & light theme tokens, touch & reduced-motion support
 */

import { useEffect, useRef, useState } from 'react';
import {
  FiGithub,
  FiLinkedin,
  FiFacebook,
  FiMail,
  FiArrowDown,
  FiDownload,
  FiExternalLink,
} from 'react-icons/fi';
import { publicProfile, publicSocialLinks } from '@/data/publicProfile';
import { useTheme } from '@/hooks/useTheme';
import { SECTION_IDS } from '@/constants';
import { HeroParticlesCanvas } from './HeroParticlesCanvas';
import { HeroTerminal3D } from './HeroTerminal3D';
import './Hero.css';

/* ── Constants ─────────────────────────────────────────────── */
const ROLES = [
  'Software Developer',
  'Full Stack Developer',
  'Software Engineer',
  'Mobile Application Developer',
  'Database Enthusiast',
] as const;

const INTEREST_TAGS = [
  'Software Engineering',
  'Full Stack Development',
  'Mobile App Development',
  'Database Management',
] as const;

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

const SOCIAL_ICON_MAP: Record<string, React.ReactNode> = {
  github: <FiGithub size={19} />,
  linkedin: <FiLinkedin size={19} />,
  facebook: <FiFacebook size={19} />,
  email: <FiMail size={19} />,
};

/* ── Environment capability hooks (plain matchMedia) ───────── */
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

function useIsTouchDevice(): boolean {
  const [isTouch, setIsTouch] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(hover: none), (pointer: coarse)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    const onChange = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isTouch;
}

/* ── Character-decoding hook (left-to-right lock-in) ───────── */
function randomScrambleChar(): string {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)] ?? 'A';
}

function isFixedChar(ch: string): boolean {
  return ch === '.' || ch === ' ';
}

function useDecodeText(
  target: string,
  delayMs: number,
  durationMs: number,
  reducedMotion: boolean,
): string {
  const [output, setOutput] = useState<string>(() => (reducedMotion ? target : target));

  useEffect(() => {
    if (reducedMotion) {
      setOutput(target);
      return;
    }

    let rafId = 0;
    let startTimestamp: number | null = null;
    let lastScrambleTimestamp = 0;

    // Show initial scrambled state immediately while respecting fixed dots
    const buildFrame = (lockedCount: number) =>
      target
        .split('')
        .map((ch, idx) => {
          if (isFixedChar(ch) || idx < lockedCount) return ch;
          return randomScrambleChar();
        })
        .join('');

    setOutput(buildFrame(0));

    const tick = (now: number) => {
      if (startTimestamp === null) {
        startTimestamp = now;
      }

      const elapsed = now - startTimestamp;

      if (elapsed < delayMs) {
        if (now - lastScrambleTimestamp >= 55) {
          lastScrambleTimestamp = now;
          setOutput(buildFrame(0));
        }
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min(1, (elapsed - delayMs) / durationMs);
      const lockedCount = Math.floor(progress * target.length);

      if (progress >= 1) {
        setOutput(target);
        return;
      }

      if (now - lastScrambleTimestamp >= 45) {
        lastScrambleTimestamp = now;
        setOutput(buildFrame(lockedCount));
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, delayMs, durationMs, reducedMotion]);

  return reducedMotion ? target : output;
}

/* ── Looping terminal role typewriter hook ─────────────────── */
function useRoleTypewriter(roles: readonly string[], reducedMotion: boolean): string {
  const [text, setText] = useState<string>(() => (reducedMotion ? (roles[0] ?? '') : ''));
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setText(roles[0] ?? '');
      return;
    }

    const currentRole = roles[roleIndex % roles.length] ?? '';
    const isWordComplete = !isDeleting && text.length === currentRole.length;
    const isWordCleared = isDeleting && text.length === 0;

    const delay = isWordComplete ? 1600 : isWordCleared ? 260 : isDeleting ? 35 : 75;

    const timer = window.setTimeout(() => {
      if (isWordComplete) {
        setIsDeleting(true);
      } else if (!isDeleting) {
        setText(currentRole.slice(0, text.length + 1));
      } else if (text.length > 0) {
        setText(currentRole.slice(0, text.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, isDeleting, roleIndex, roles, reducedMotion]);

  return reducedMotion ? (roles[0] ?? '') : text;
}

/* ── Main Hero Component ───────────────────────────────────── */
export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { theme } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();
  const [isHeroInView, setIsHeroInView] = useState(true);

  const decodedFirstName = useDecodeText(publicProfile.firstName, 0, 1000, reducedMotion);
  const decodedLastName = useDecodeText(publicProfile.lastName, 450, 1000, reducedMotion);
  const roleText = useRoleTypewriter(ROLES, reducedMotion);

  // Pause hero animations when scrolled off-screen
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsHeroInView(entry.isIntersecting);
        }
      },
      { threshold: 0.02 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Eased cursor spotlight (rAF-lerped, zero layout thrashing, disabled on touch/reduced-motion)
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    if (reducedMotion || isTouch || !isHeroInView) {
      el.style.setProperty('--cursor-opacity', '0');
      return;
    }

    let rafId = 0;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let initialized = false;
    let cachedRect: DOMRect | null = null;

    const tick = () => {
      currentX += (targetX - currentX) * 0.11;
      currentY += (targetY - currentY) * 0.11;
      el.style.setProperty('--cursor-x', `${currentX.toFixed(1)}px`);
      el.style.setProperty('--cursor-y', `${currentY.toFixed(1)}px`);

      if (Math.abs(targetX - currentX) < 0.35 && Math.abs(targetY - currentY) < 0.35) {
        currentX = targetX;
        currentY = targetY;
        el.style.setProperty('--cursor-x', `${currentX.toFixed(1)}px`);
        el.style.setProperty('--cursor-y', `${currentY.toFixed(1)}px`);
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerEnter = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      cachedRect = el.getBoundingClientRect();
      const x = e.clientX - cachedRect.left;
      const y = e.clientY - cachedRect.top;
      if (!initialized) {
        currentX = x;
        currentY = y;
        initialized = true;
      }
      targetX = x;
      targetY = y;
      el.style.setProperty('--cursor-opacity', '1');
      ensureLoop();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (!cachedRect) {
        cachedRect = el.getBoundingClientRect();
      }
      targetX = e.clientX - cachedRect.left;
      targetY = e.clientY - cachedRect.top;
      if (!initialized) {
        currentX = targetX;
        currentY = targetY;
        initialized = true;
      }
      el.style.setProperty('--cursor-opacity', '1');
      ensureLoop();
    };

    const handlePointerLeave = () => {
      cachedRect = null;
      el.style.setProperty('--cursor-opacity', '0');
    };

    const invalidateRect = () => {
      cachedRect = null;
    };

    el.addEventListener('pointerenter', handlePointerEnter, { passive: true });
    el.addEventListener('pointermove', handlePointerMove, { passive: true });
    el.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('resize', invalidateRect, { passive: true });
    window.addEventListener('scroll', invalidateRect, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointerenter', handlePointerEnter);
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', invalidateRect);
      window.removeEventListener('scroll', invalidateRect);
    };
  }, [reducedMotion, isTouch, isHeroInView]);

  const scrollToSection = (sectionId: string) => {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id={SECTION_IDS.hero}
      className={`hero-section${!isHeroInView ? ' hero-paused' : ''}`}
    >
      {/* Faint 56px grid */}
      <div className="hero-grid" aria-hidden="true" />

      {/* Soft eased cursor spotlight */}
      <div className="hero-cursor-glow" aria-hidden="true" />

      {/* Slow-drifting background particle dots (40-60 max) */}
      <HeroParticlesCanvas
        theme={theme}
        heroRef={heroRef}
        isVisible={isHeroInView}
        reducedMotion={reducedMotion}
      />

      {/* Edge vignette blending into page background */}
      <div className="hero-vignette" aria-hidden="true" />

      {/* Foreground two-column layout */}
      <div className="hero-inner">
        {/* ── LEFT COLUMN: Identity, Role, Bio, Tags, CTAs ───── */}
        <div className="hero-left">
          {/* Greeting badge (JetBrains Mono) */}
          <span className="hero-badge">
            <span aria-hidden="true">👋</span>
            Hello, World! I&apos;m
          </span>

          {/* Decoded Name Heading */}
          <h1 className="hero-name" aria-label={publicProfile.name}>
            <span className="hero-name-first" aria-hidden="true">
              {decodedFirstName}
            </span>
            <span className="hero-name-last" aria-hidden="true">
              {decodedLastName}
            </span>
          </h1>

          {/* Terminal Role Prompt Line (JetBrains Mono) */}
          <div className="hero-role" aria-live="off">
            <span className="hero-role-prompt" aria-hidden="true">
              &gt;_
            </span>
            <span className="hero-role-text">{roleText}</span>
            <span className="hero-role-caret" aria-hidden="true" />
          </div>

          {/* Readable bio paragraph (~58ch, line-height 1.75) */}
          <p className="hero-bio">{publicProfile.bio}</p>

          {/* Pill-shaped glass tags (Manrope) */}
          <div className="hero-tags" aria-label="Core focus areas">
            {INTEREST_TAGS.map((tag) => (
              <span key={tag} className="hero-tag">
                <span className="hero-tag-hash" aria-hidden="true">
                  #
                </span>
                {tag}
              </span>
            ))}
          </div>

          {/* Primary / Secondary CTAs + Download Resume action (uniform height & shape) */}
          <div className="hero-cta-group">
            <div className="hero-cta-row">
              <button
                type="button"
                id="hero-cta-projects"
                className="hero-btn hero-btn-primary"
                onClick={() => scrollToSection(SECTION_IDS.projects)}
              >
                <span>View Projects</span>
                <FiExternalLink size={17} aria-hidden="true" />
              </button>

              <button
                type="button"
                id="hero-cta-contact"
                className="hero-btn hero-btn-secondary"
                onClick={() => scrollToSection(SECTION_IDS.contact)}
              >
                <span>Contact Me</span>
                <FiMail size={17} aria-hidden="true" />
              </button>

              {publicProfile.resumeUrl ? (
                <a
                  id="hero-cta-resume"
                  href={publicProfile.resumeUrl}
                  download={publicProfile.resumeFileName}
                  className="hero-btn hero-btn-secondary hero-btn-resume"
                  aria-label="Download Resume (PDF)"
                  title="Download Resume (PDF)"
                >
                  <FiDownload size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  id="hero-cta-resume"
                  className="hero-btn hero-btn-secondary hero-btn-resume"
                  onClick={() => scrollToSection(SECTION_IDS.contact)}
                  title="Go to Resume section in Contact"
                >
                  <FiDownload size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              )}
            </div>
          </div>

          {/* Social links */}
          <div className="hero-socials" aria-label="Social links">
            {publicSocialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target={link.platform === 'email' ? '_self' : '_blank'}
                rel="noopener noreferrer"
                aria-label={link.label}
                title={link.label}
                id={`hero-social-${link.platform}`}
                className="hero-social-link"
              >
                {SOCIAL_ICON_MAP[link.platform] ?? <FiExternalLink size={19} />}
              </a>
            ))}

            {(['github', 'linkedin', 'facebook'] as const)
              .filter((p) => !publicSocialLinks.some((s) => s.platform === p))
              .map((platform) => {
                const label = `${platform.charAt(0).toUpperCase() + platform.slice(1)} profile coming soon`;
                return (
                  <span
                    key={platform}
                    title={label}
                    aria-label={label}
                    className="hero-social-placeholder"
                  >
                    {SOCIAL_ICON_MAP[platform]}
                  </span>
                );
              })}
          </div>
        </div>

        {/* ── RIGHT COLUMN: 3D Floating Glass Terminal ───────── */}
        <div className="hero-right">
          <HeroTerminal3D
            reducedMotion={reducedMotion}
            isTouch={isTouch}
            isInView={isHeroInView}
          />
        </div>
      </div>

      {/* Scroll-down indicator */}
      <button
        type="button"
        onClick={() => scrollToSection(SECTION_IDS.about)}
        aria-label="Scroll to About section"
        id="hero-scroll-indicator"
        className="hero-scroll-btn"
      >
        <span className="hero-scroll-label">scroll</span>
        <FiArrowDown size={17} className="hero-scroll-arrow" aria-hidden="true" />
      </button>
    </section>
  );
}
