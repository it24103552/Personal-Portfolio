/**
 * HeroDecodeName.tsx — Hero Typography Molecule
 * ─────────────────────────────────────────────────────────────
 * Digital terminal character-decoding entrance animation for
 * the portfolio owner's name.
 *
 * Design:
 * - Reveals characters progressively left-to-right on initial load.
 * - Only a tight 2-character frontier ahead of locked letters shows
 *   subtle terminal decode glyphs to avoid distracting flashing.
 * - Pending letters reserve exact layout space (opacity: 0) to
 *   prevent layout shift during decoding.
 * - Respects prefers-reduced-motion and provides clean sr-only text.
 */

import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const DECODE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_/<>#';
const START_DELAY_MS = 140;
const CHAR_LOCK_INTERVAL_MS = 68;
const SCRAMBLE_TICK_MS = 44;
const FRONTIER_WIDTH = 2;

interface HeroDecodeNameProps {
  firstName: string;
  lastName: string;
  isDark: boolean;
}

function getDeterministicGlyph(index: number, tick: number): string {
  const code = (index * 17 + tick * 7 + 13) % DECODE_GLYPHS.length;
  return DECODE_GLYPHS.charAt(code);
}

export function HeroDecodeName({ firstName, lastName, isDark }: HeroDecodeNameProps) {
  const prefersReducedMotion = useReducedMotion();
  const totalChars = firstName.length + lastName.length;

  const [revealedCount, setRevealedCount] = useState<number>(() =>
    prefersReducedMotion ? totalChars : 0,
  );
  const [scrambleTick, setScrambleTick] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealedCount(totalChars);
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;
    let lastTickTime = 0;

    const animate = (now: number) => {
      if (startTime === null) {
        startTime = now;
        lastTickTime = now;
      }

      const elapsed = now - startTime - START_DELAY_MS;

      if (elapsed >= 0) {
        const nextRevealed = Math.min(
          totalChars,
          Math.floor(elapsed / CHAR_LOCK_INTERVAL_MS),
        );
        setRevealedCount((prev) => (prev === nextRevealed ? prev : nextRevealed));

        if (now - lastTickTime >= SCRAMBLE_TICK_MS) {
          lastTickTime = now;
          setScrambleTick((t) => t + 1);
        }

        if (nextRevealed >= totalChars) {
          return;
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, totalChars]);

  const firstChars = useMemo(() => firstName.split(''), [firstName]);
  const lastChars = useMemo(() => lastName.split(''), [lastName]);

  const frontierColor = isDark ? '#38bdf8' : '#0891b2';
  const lastNameGradient = isDark
    ? 'linear-gradient(135deg, #818cf8 0%, #a78bfa 52%, #38bdf8 100%)'
    : 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #0284c7 100%)';

  const isComplete = revealedCount >= totalChars;

  return (
    <h1
      style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        lineHeight: 1.05,
        letterSpacing: '-0.03em',
        margin: 0,
      }}
    >
      {/* Screen readers always receive the clean full name immediately */}
      <span className="sr-only">
        {firstName} {lastName}
      </span>

      {/* Line 1 — First Name */}
      <span
        aria-hidden="true"
        style={{
          display: 'block',
          fontSize: 'clamp(2.5rem, 5.5vw + 1rem, 4.75rem)',
          color: 'var(--text-primary)',
        }}
      >
        {isComplete
          ? firstName
          : firstChars.map((char, idx) => {
              const isLocked = idx < revealedCount;
              const isFrontier =
                idx >= revealedCount && idx < revealedCount + FRONTIER_WIDTH;
              const isPunctuation = char === ' ' || char === '.';

              if (isLocked) {
                return <span key={`fn-${idx}`}>{char}</span>;
              }

              if (isFrontier && !isPunctuation) {
                return (
                  <span
                    key={`fn-${idx}`}
                    style={{
                      color: frontierColor,
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      opacity: 0.85,
                    }}
                  >
                    {getDeterministicGlyph(idx, scrambleTick)}
                  </span>
                );
              }

              return (
                <span key={`fn-${idx}`} style={{ opacity: 0 }}>
                  {char}
                </span>
              );
            })}
      </span>

      {/* Line 2 — Last Name with brand gradient */}
      <span
        aria-hidden="true"
        style={{
          display: 'block',
          fontSize: 'clamp(2.5rem, 5.5vw + 1rem, 4.75rem)',
        }}
      >
        {isComplete ? (
          <span
            style={{
              background: lastNameGradient,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {lastName}
          </span>
        ) : (
          lastChars.map((char, idx) => {
            const globalIdx = firstName.length + idx;
            const isLocked = globalIdx < revealedCount;
            const isFrontier =
              globalIdx >= revealedCount && globalIdx < revealedCount + FRONTIER_WIDTH;
            const isPunctuation = char === ' ' || char === '.';

            if (isLocked) {
              return (
                <span
                  key={`ln-${idx}`}
                  style={{
                    background: lastNameGradient,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {char}
                </span>
              );
            }

            if (isFrontier && !isPunctuation) {
              return (
                <span
                  key={`ln-${idx}`}
                  style={{
                    color: frontierColor,
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    opacity: 0.85,
                  }}
                >
                  {getDeterministicGlyph(globalIdx, scrambleTick)}
                </span>
              );
            }

            return (
              <span key={`ln-${idx}`} style={{ opacity: 0 }}>
                {char}
              </span>
            );
          })
        )}
      </span>
    </h1>
  );
}
