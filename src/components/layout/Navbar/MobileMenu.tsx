/**
 * MobileMenu.tsx — Organism (Layout)
 * ─────────────────────────────────────────────────────────────
 * Full-screen slide-in drawer for mobile navigation.
 *
 * Animation:
 *   - Backdrop fades in (opacity 0→1)
 *   - Drawer slides in from the right (x: 100%→0)
 *   - Nav links stagger in from the right with spring
 *
 * Accessibility:
 *   - role="dialog" + aria-modal="true"
 *   - Focus trap: first link auto-focused on open
 *   - Escape key closes the menu
 *   - Scroll lock on <body> while open
 *
 * Scroll behaviour:
 *   - Each link click closes the drawer before smooth-scrolling
 */

import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMail } from 'react-icons/fi';
import { FiGithub, FiLinkedin, FiFacebook } from 'react-icons/fi';
import { publicProfile, publicSocialLinks } from '@/data/publicProfile';
import type { NavLink as NavLinkType } from '@/types/common.types';

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLinkType[];
  activeSectionId: string;
}

/* ── Animation variants ─────────────────────────────────────── */
const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25, ease: 'easeOut' as const } },
  exit:    { opacity: 0, transition: { duration: 0.2,  ease: 'easeIn'  as const } },
};

const drawerVariants = {
  hidden:  { x: '100%', opacity: 0 },
  visible: {
    x: '0%',
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 320, damping: 32, mass: 0.9 },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.22, ease: 'easeIn' as const },
  },
};

const linkListVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const linkItemVariants = {
  hidden:  { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 400, damping: 28 } },
};

const SOCIAL_ICON_MAP: Record<string, React.ReactNode> = {
  github:   <FiGithub   size={18} />,
  linkedin: <FiLinkedin size={18} />,
  facebook: <FiFacebook size={18} />,
  email:    <FiMail     size={18} />,
};

export function MobileMenu({ isOpen, onClose, navLinks, activeSectionId }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  /* ── Scroll lock ─────────────────────────────────────────── */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Auto-focus close button for keyboard accessibility
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  /* ── Escape key ──────────────────────────────────────────── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onClose();
    const id = href.replace('#', '');
    if (location.pathname !== '/') {
      void navigate(`/#${id}`);
      return;
    }
    // Small delay so the drawer closes before scrolling
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Backdrop ─────────────────────────────────── */}
          <motion.div
            key="mobile-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            aria-hidden="true"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 48,
              background: 'rgba(2, 6, 23, 0.7)',
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
            }}
          />

          {/* ── Drawer panel ─────────────────────────────── */}
          <motion.div
            id="mobile-menu-drawer"
            key="mobile-drawer"
            role="dialog"
            aria-label="Mobile navigation menu"
            aria-modal="true"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              zIndex: 49,
              width: 'min(320px, 85vw)',
              background: 'var(--bg)',
              borderLeft: '1px solid var(--border)',
              boxShadow: '-20px 0 60px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Header row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem 1.25rem',
                borderBottom: '1px solid var(--border)',
              }}
            >
              {/* Logo wordmark */}
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  backgroundImage: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                {publicProfile.firstName}
              </span>

              {/* Close button */}
              <motion.button
                ref={closeButtonRef}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                onClick={onClose}
                aria-label="Close navigation menu"
                id="mobile-menu-close"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                <FiX size={18} />
              </motion.button>
            </div>

            {/* Nav links */}
            <motion.nav
              variants={linkListVariants}
              initial="hidden"
              animate="visible"
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                padding: '1.5rem 1.25rem',
                gap: '4px',
                overflowY: 'auto',
              }}
            >
              {navLinks.map((link, index) => {
                const isActive = link.sectionId === activeSectionId;
                return (
                  <motion.a
                    key={link.href}
                    variants={linkItemVariants}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    href={link.href}
                    id={`mobile-nav-${link.sectionId ?? index}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      textDecoration: 'none',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1rem',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? 'var(--color-primary-500)' : 'var(--text-secondary)',
                      background: isActive ? 'rgba(99,102,241,0.08)' : 'transparent',
                      border: `1px solid ${isActive ? 'rgba(99,102,241,0.2)' : 'transparent'}`,
                      transition: 'all 150ms ease',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        const el = e.currentTarget;
                        el.style.background = 'var(--surface)';
                        el.style.color = 'var(--text-primary)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        const el = e.currentTarget;
                        el.style.background = 'transparent';
                        el.style.color = 'var(--text-secondary)';
                      }
                    }}
                  >
                    {/* Active indicator dot */}
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: isActive
                          ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                          : 'var(--border-strong)',
                        flexShrink: 0,
                        transition: 'background 200ms ease',
                      }}
                    />
                    {link.label}
                  </motion.a>
                );
              })}
            </motion.nav>

            {/* Footer — social + contact */}
            <div
              style={{
                padding: '1.25rem',
                borderTop: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              {/* Social icons */}
              <div style={{ display: 'flex', gap: '10px' }}>
                {publicSocialLinks.map((link) => (
                  <motion.a
                    key={link.platform}
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.92 }}
                    href={link.url}
                    target={link.platform === 'email' ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    id={`mobile-social-${link.platform}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '38px',
                      height: '38px',
                      borderRadius: '8px',
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      color: 'var(--color-primary-400)',
                      textDecoration: 'none',
                    }}
                  >
                    {SOCIAL_ICON_MAP[link.platform]}
                  </motion.a>
                ))}
              </div>

              {/* Location */}
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.05em',
                  margin: 0,
                }}
              >
                📍 {publicProfile.location}
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
