/**
 * SkipLink.tsx — Atom (Accessibility)
 * ─────────────────────────────────────────────────────────────
 * "Skip to main content" link that is visually hidden until focused.
 *
 * WHY is this needed?
 * Keyboard users who navigate using Tab must otherwise tab through
 * the entire Navbar (7+ links) before reaching any page content.
 * This link lets them jump directly to <main id="main-content">,
 * which is a WCAG 2.1 success criterion (SC 2.4.1 — Bypass Blocks).
 *
 * Placement: rendered as the very first element on the page, before
 * the Navbar, inside PageWrapper.
 */

import { memo } from 'react';

export const SkipLink = memo(function SkipLink() {
  return (
    <a
      href="#main-content"
      style={{
        position: 'fixed',
        top: '-100%',
        left: '1rem',
        zIndex: 9999,
        padding: '0.625rem 1.25rem',
        background: 'var(--color-primary-500, #6366f1)',
        color: '#ffffff',
        fontFamily: 'var(--font-sans, system-ui)',
        fontSize: '0.875rem',
        fontWeight: 600,
        borderRadius: '0 0 8px 8px',
        textDecoration: 'none',
        transition: 'top 0.15s',
        outline: 'none',
      }}
      onFocus={(e) => {
        e.currentTarget.style.top = '0';
      }}
      onBlur={(e) => {
        e.currentTarget.style.top = '-100%';
      }}
    >
      Skip to main content
    </a>
  );
});
