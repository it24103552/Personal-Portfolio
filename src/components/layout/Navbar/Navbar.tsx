/**
 * Navbar.tsx — Organism (Layout)
 * ─────────────────────────────────────────────────────────────
 * Sticky top navigation bar.
 *
 * Behaviour:
 *   Transparent at top of page → glass on scroll (useScrolled)
 *   Active section highlighted via useScrollSpy + layoutId slide bar
 *   Desktop: horizontal link row + theme toggle
 *   Mobile (< 768px): hamburger → MobileMenu drawer
 *
 * Animation:
 *   Bar slides down from top on mount (initial: y -100%, animate: y 0)
 *   Background interpolates opacity on scroll (CSS var)
 *   Logo word-mark gradient pulse on hover
 *
 * Accessibility:
 *   <header> landmark, skip-link target via id="navbar"
 *   aria-label on mobile menu trigger
 *   All interactive items keyboard-reachable
 */

import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { NavLink } from './NavLink';
import { MobileMenu } from './MobileMenu';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { useTheme } from '@/hooks/useTheme';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { navLinks } from '@/data/navigation';
import { publicProfile } from '@/data/publicProfile';
import { SECTION_IDS } from '@/constants';

/* ── Scroll position hook ───────────────────────────────────── */
function useScrolled(threshold = 20): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    // Passive listener — no layout thrashing
    window.addEventListener('scroll', handler, { passive: true });
    handler(); // run once on mount
    return () => window.removeEventListener('scroll', handler);
  }, [threshold]);

  return scrolled;
}

/* ── Hamburger icon — animated to X ────────────────────────── */
function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <motion.line
        x1="3" y1="6"  x2="19" y2="6"
        animate={isOpen ? { rotate: 45,  y: 5,  x1: 3, y1: 6, x2: 19, y2: 6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        style={{ transformOrigin: 'center' }}
      />
      <motion.line
        x1="3" y1="11" x2="19" y2="11"
        animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.15 }}
        style={{ transformOrigin: 'center' }}
      />
      <motion.line
        x1="3" y1="16" x2="19" y2="16"
        animate={isOpen ? { rotate: -45, y: -5, x1: 3, y1: 16, x2: 19, y2: 16 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        style={{ transformOrigin: 'center' }}
      />
    </svg>
  );
}

/* ── Section IDs for scroll spy ────────────────────────────── */
const SPY_IDS = [
  SECTION_IDS.hero,
  SECTION_IDS.about,
  SECTION_IDS.skills,
  SECTION_IDS.journey,
  SECTION_IDS.projects,
  SECTION_IDS.contact,
];

/* ── Main Navbar ────────────────────────────────────────────── */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';
  const activeSectionId = useScrollSpy(SPY_IDS);
  const { isDark, toggleTheme } = useTheme();
  const isMobile = useMediaQuery('(max-width: 767px)');

  /* Close mobile menu on resize to desktop */
  useEffect(() => {
    if (!isMobile && menuOpen) setMenuOpen(false);
  }, [isMobile, menuOpen]);

  const handleNavLinkClick = useCallback(
    (href: string) => {
      const id = href.replace('#', '');
      if (!isHomePage) {
        void navigate(`/#${id}`);
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    },
    [isHomePage, navigate],
  );

  const handleLogoClick = useCallback(() => {
    if (!isHomePage) {
      void navigate('/');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isHomePage, navigate]);

  return (
    <>
      {/* ── Navbar bar ─────────────────────────────────────── */}
      <motion.header
        id="navbar"
        role="banner"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: '4rem',
          /* ── Transparency / glass transition on scroll ── */
          background: scrolled
            ? 'var(--navbar-bg)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled
            ? '1px solid var(--navbar-border)'
            : '1px solid transparent',
          boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
          transition:
            'background 300ms ease, backdrop-filter 300ms ease, border-color 300ms ease, box-shadow 300ms ease',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '80rem',
            marginInline: 'auto',
            paddingInline: 'clamp(1rem, 4vw, 2.5rem)',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          {/* ── Logo ─────────────────────────────────────── */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleLogoClick}
            aria-label="Scroll to top"
            id="navbar-logo"
            style={{
              background: 'none',
              border: 'none',
              padding: '4px 0',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'baseline',
              gap: '2px',
            }}
          >
            {/* First name */}
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.125rem',
                fontWeight: 800,
                letterSpacing: '-0.025em',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {publicProfile.firstName}
            </span>
            {/* Last name initial */}
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--text-muted)',
                letterSpacing: '0.02em',
              }}
            >
              .{publicProfile.lastName.charAt(0)}
            </span>
          </motion.button>

          {/* ── Desktop nav ──────────────────────────────── */}
          {!isMobile && (
            <nav
              role="navigation"
              aria-label="Primary navigation"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  label={link.label}
                  href={link.href}
                  isActive={link.sectionId === activeSectionId}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavLinkClick(link.href);
                  }}
                  id={`nav-link-${link.sectionId}`}
                  style={{ padding: '6px 10px' }}
                />
              ))}
            </nav>
          )}

          {/* ── Right controls ───────────────────────────── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Theme toggle */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={!isDark}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              id="navbar-theme-toggle"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: scrolled
                  ? 'var(--surface)'
                  : isDark
                    ? 'rgba(99,102,241,0.12)'
                    : 'rgba(99,102,241,0.10)',
                border: `1px solid ${
                  scrolled
                    ? 'var(--border)'
                    : isDark
                      ? 'rgba(129,140,248,0.3)'
                      : 'rgba(99,102,241,0.28)'
                }`,
                color: isDark ? '#fbbf24' : '#4f46e5',
                cursor: 'pointer',
                transition: 'background 200ms, border-color 200ms, color 200ms',
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    style={{ display: 'flex' }}
                  >
                    <FiSun size={17} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    style={{ display: 'flex' }}
                  >
                    <FiMoon size={17} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile hamburger */}
            {isMobile && (
              <motion.button
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.93 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu-drawer"
                id="navbar-hamburger"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: menuOpen ? 'rgba(99,102,241,0.12)' : 'var(--surface)',
                  border: `1px solid ${menuOpen ? 'rgba(99,102,241,0.3)' : 'var(--border)'}`,
                  color: menuOpen ? 'var(--color-primary-400)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'background 200ms, border-color 200ms, color 200ms',
                }}
              >
                <HamburgerIcon isOpen={menuOpen} />
              </motion.button>
            )}
          </div>
        </div>
      </motion.header>

      {/* ── Mobile drawer ──────────────────────────────────── */}
      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        navLinks={navLinks}
        activeSectionId={activeSectionId}
      />
    </>
  );
}
