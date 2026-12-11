/**
 * HeroRoleTypewriter.tsx — Hero Role Typing Molecule
 * ─────────────────────────────────────────────────────────────
 * Terminal-style typewriter animation cycling through the four
 * primary professional roles with a blinking terminal cursor.
 *
 * Features:
 * - Smooth character-by-character typing, brief pause, smooth deletion
 * - Stable grid-overlay container sizing to prevent layout shifts
 * - Indigo / cyan accent palette adapting to dark & light modes
 * - Respects prefers-reduced-motion and provides accessible sr-only roles
 */

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const HERO_ROLES = [
  'Agentic Engineering',
  'Full Stack Development',
  'Mobile Apps',
  'Project Management',
] as const;

const LONGEST_ROLE = HERO_ROLES.reduce<string>(
  (longest, role) => (role.length > longest.length ? role : longest),
  '',
);

const TYPE_SPEED_MS = 72;
const DELETE_SPEED_MS = 38;
const PAUSE_AFTER_TYPE_MS = 1850;
const PAUSE_BEFORE_NEXT_MS = 320;

interface HeroRoleTypewriterProps {
  isDark: boolean;
}

export function HeroRoleTypewriter({ isDark }: HeroRoleTypewriterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [display, setDisplay] = useState('');
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting' | 'waiting'>('typing');

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(HERO_ROLES[0]);
      setPhase('pausing');
      return;
    }

    const currentRole = HERO_ROLES[roleIndex % HERO_ROLES.length] ?? HERO_ROLES[0];

    if (phase === 'typing') {
      if (display.length < currentRole.length) {
        const timer = setTimeout(() => {
          setDisplay(currentRole.slice(0, display.length + 1));
        }, TYPE_SPEED_MS);
        return () => clearTimeout(timer);
      }
      const timer = setTimeout(() => setPhase('deleting'), PAUSE_AFTER_TYPE_MS);
      return () => clearTimeout(timer);
    }

    if (phase === 'deleting') {
      if (display.length > 0) {
        const timer = setTimeout(() => {
          setDisplay(currentRole.slice(0, display.length - 1));
        }, DELETE_SPEED_MS);
        return () => clearTimeout(timer);
      }
      const timer = setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
        setPhase('typing');
      }, PAUSE_BEFORE_NEXT_MS);
      return () => clearTimeout(timer);
    }

    return undefined;
  }, [display, phase, roleIndex, prefersReducedMotion]);

  const activeText = prefersReducedMotion ? HERO_ROLES[0] : display;
  const promptColor = isDark ? '#38bdf8' : '#0891b2';
  const cursorColor = isDark ? '#22d3ee' : '#4f46e5';
  const roleGradient = isDark
    ? 'linear-gradient(90deg, #e0e7ff 0%, #c7d2fe 55%, #7dd3fc 100%)'
    : 'linear-gradient(90deg, #312e81 0%, #4f46e5 60%, #0284c7 100%)';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        minHeight: '2.25rem',
        maxWidth: '100%',
      }}
    >
      {/* Accessible full role summary for screen readers */}
      <span className="sr-only">
        Specializing in {HERO_ROLES.join(', ')}
      </span>

      <div
        aria-hidden="true"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.55rem',
          padding: '0.35rem 0.85rem 0.35rem 0.7rem',
          borderRadius: '0.625rem',
          background: isDark ? 'rgba(15, 23, 42, 0.62)' : 'rgba(255, 255, 255, 0.78)',
          border: isDark
            ? '1px solid rgba(99, 102, 241, 0.28)'
            : '1px solid rgba(99, 102, 241, 0.24)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(0.95rem, 1.8vw + 0.2rem, 1.25rem)',
          fontWeight: 500,
          lineHeight: 1.4,
          maxWidth: '100%',
          boxShadow: isDark
            ? '0 4px 20px rgba(2, 6, 23, 0.35)'
            : '0 4px 16px rgba(99, 102, 241, 0.08)',
          transition: 'background 300ms ease, border-color 300ms ease',
        }}
      >
        {/* Terminal prompt prefix */}
        <span
          style={{
            color: promptColor,
            fontWeight: 700,
            flexShrink: 0,
            userSelect: 'none',
          }}
        >
          &gt;_
        </span>

        {/* Stable-width grid overlay prevents layout shifts as role length varies */}
        <span
          style={{
            display: 'inline-grid',
            alignItems: 'center',
            minWidth: 0,
          }}
        >
          {/* Invisible width reservation for longest role */}
          <span
            style={{
              gridArea: '1 / 1',
              visibility: 'hidden',
              whiteSpace: 'nowrap',
              fontWeight: 600,
              paddingRight: '0.5rem',
            }}
          >
            {LONGEST_ROLE}
          </span>

          {/* Active typed text + blinking terminal cursor */}
          <span
            style={{
              gridArea: '1 / 1',
              display: 'inline-flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            <span
              style={{
                fontWeight: 600,
                background: roleGradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {activeText}
            </span>

            {!prefersReducedMotion && (
              <motion.span
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  times: [0, 0.48, 0.52, 1],
                  ease: 'linear',
                }}
                style={{
                  display: 'inline-block',
                  width: '2.5px',
                  height: '1.15em',
                  marginLeft: '4px',
                  borderRadius: '1px',
                  backgroundColor: cursorColor,
                  boxShadow: isDark ? `0 0 8px ${cursorColor}` : 'none',
                  flexShrink: 0,
                }}
              />
            )}
          </span>
        </span>
      </div>
    </div>
  );
}
