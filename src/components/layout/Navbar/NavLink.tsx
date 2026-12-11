/**
 * NavLink.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * A single navigation item in the desktop nav bar.
 *
 * Active state:
 *   - Primary brand colour text
 *   - Animated gradient underline bar (layoutId-shared — slides between links)
 *
 * Hover state:
 *   - Text shifts to primary colour
 *   - Subtle lift micro-interaction via Framer Motion
 *
 * Accessibility:
 *   - aria-current="page" when active
 *   - Focus ring from globals.css :focus-visible rule
 *
 * WHY not motion.a spreading AnchorHTMLAttributes?
 *   motion.a has its own onDrag/Pointer prop types that conflict with
 *   React's synthetic DragEventHandler. We extract only safe DOM props.
 */

import { motion } from 'framer-motion';

export interface NavLinkProps {
  label: string;
  href: string;
  isActive?: boolean;
  id?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  style?: React.CSSProperties;
  className?: string;
}

export function NavLink({ label, href, isActive = false, id, onClick, style, className }: NavLinkProps) {
  return (
    <motion.a
      href={href}
      id={id}
      className={className}
      whileHover={{ y: -1 }}
      whileTap={{ y: 0, scale: 0.97 }}
      transition={{ type: 'spring' as const, stiffness: 500, damping: 30 }}
      aria-current={isActive ? 'page' : undefined}
      onClick={onClick}
      style={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '3px',
        padding: '6px 10px',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.875rem',
        fontWeight: isActive ? 600 : 500,
        color: isActive ? 'var(--color-primary-500)' : 'var(--text-secondary)',
        textDecoration: 'none',
        cursor: 'pointer',
        transition: 'color 200ms ease',
        whiteSpace: 'nowrap',
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!isActive) (e.currentTarget).style.color = 'var(--text-primary)';
      }}
      onMouseLeave={(e) => {
        if (!isActive)
          (e.currentTarget).style.color = 'var(--text-secondary)';
      }}
    >
      {label}

      {/* Active indicator bar — shared layoutId so it slides between active links */}
      {isActive && (
        <motion.span
          layoutId="nav-active-bar"
          style={{
            position: 'absolute',
            bottom: '-2px',
            left: 0,
            right: 0,
            height: '2px',
            borderRadius: '999px',
            background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
          }}
          transition={{ type: 'spring' as const, stiffness: 400, damping: 30 }}
        />
      )}
    </motion.a>
  );
}
