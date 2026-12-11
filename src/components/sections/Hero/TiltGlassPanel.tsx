/**
 * TiltGlassPanel.tsx — Interactive 3D Glassmorphism Container
 * ─────────────────────────────────────────────────────────────
 * Reusable glass panel with:
 * - Subtle pointer-driven 3D perspective tilt (rotateX / rotateY)
 * - Soft specular light reflection tracking the cursor
 * - Smooth spring return when the pointer leaves
 * - Zero React re-renders during pointer movement (MotionValues only)
 * - Automatic disable on touch/coarse-pointer devices & reduced motion
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

export interface TiltGlassPanelProps {
  children: ReactNode;
  ariaLabel: string;
  isDark: boolean;
  className?: string;
  accent?: 'indigo' | 'cyan' | 'violet';
  restingRotateX?: number;
  restingRotateY?: number;
  floatOffset?: number;
  floatDuration?: number;
  onHoverChange?: (hovered: boolean) => void;
}

const TILT_SPRING = { stiffness: 220, damping: 24, mass: 0.6 };
const GLARE_SPRING = { stiffness: 260, damping: 28 };
const MAX_TILT_DEG = 6.5;

const ACCENT_BORDERS = {
  dark: {
    indigo: { rest: 'rgba(129, 140, 248, 0.28)', hover: 'rgba(129, 140, 248, 0.58)' },
    cyan: { rest: 'rgba(56, 189, 248, 0.28)', hover: 'rgba(56, 189, 248, 0.58)' },
    violet: { rest: 'rgba(167, 139, 250, 0.28)', hover: 'rgba(167, 139, 250, 0.58)' },
  },
  light: {
    indigo: { rest: 'rgba(99, 102, 241, 0.24)', hover: 'rgba(79, 70, 229, 0.48)' },
    cyan: { rest: 'rgba(8, 145, 178, 0.24)', hover: 'rgba(6, 182, 212, 0.48)' },
    violet: { rest: 'rgba(124, 58, 237, 0.24)', hover: 'rgba(124, 58, 237, 0.48)' },
  },
} as const;

export function TiltGlassPanel({
  children,
  ariaLabel,
  isDark,
  className,
  accent = 'indigo',
  restingRotateX = 0,
  restingRotateY = 0,
  floatOffset = 4,
  floatDuration = 7,
  onHoverChange,
}: TiltGlassPanelProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanTilt(mq.matches && !prefersReducedMotion);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  const targetRotateX = useMotionValue(canTilt ? restingRotateX : 0);
  const targetRotateY = useMotionValue(canTilt ? restingRotateY : 0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(targetRotateX, TILT_SPRING);
  const rotateY = useSpring(targetRotateY, TILT_SPRING);
  const smoothGlareX = useSpring(glareX, GLARE_SPRING);
  const smoothGlareY = useSpring(glareY, GLARE_SPRING);
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 200, damping: 26 });

  useEffect(() => {
    if (!canTilt) {
      targetRotateX.set(0);
      targetRotateY.set(0);
      glareOpacity.set(0);
    } else if (!isHovered) {
      targetRotateX.set(restingRotateX);
      targetRotateY.set(restingRotateY);
    }
  }, [canTilt, isHovered, restingRotateX, restingRotateY, targetRotateX, targetRotateY, glareOpacity]);

  const glareBackground = useMotionTemplate`radial-gradient(260px circle at ${smoothGlareX}% ${smoothGlareY}%, ${
    isDark
      ? 'rgba(255, 255, 255, 0.16) 0%, rgba(129, 140, 248, 0.11) 34%, transparent 72%'
      : 'rgba(255, 255, 255, 0.58) 0%, rgba(99, 102, 241, 0.12) 38%, transparent 72%'
  })`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

    // Tilt smoothly toward/away from cursor for physical glass depth
    const rx = (0.5 - py) * (MAX_TILT_DEG * 2);
    const ry = (px - 0.5) * (MAX_TILT_DEG * 2);

    targetRotateX.set(rx);
    targetRotateY.set(ry);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseEnter = () => {
    if (!canTilt) return;
    setIsHovered(true);
    glareOpacity.set(1);
    onHoverChange?.(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    targetRotateX.set(canTilt ? restingRotateX : 0);
    targetRotateY.set(canTilt ? restingRotateY : 0);
    glareOpacity.set(0);
    onHoverChange?.(false);
  };

  const borderPalette = isDark ? ACCENT_BORDERS.dark[accent] : ACCENT_BORDERS.light[accent];

  const restShadow = isDark
    ? '0 14px 36px -12px rgba(2, 6, 23, 0.65), 0 0 24px -8px rgba(99, 102, 241, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
    : '0 14px 32px -12px rgba(15, 23, 42, 0.12), 0 0 20px -8px rgba(99, 102, 241, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.9)';

  const hoverShadow = isDark
    ? '0 22px 48px -12px rgba(2, 6, 23, 0.78), 0 0 36px -6px rgba(99, 102, 241, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.14)'
    : '0 22px 42px -12px rgba(79, 70, 229, 0.18), 0 0 28px -6px rgba(6, 182, 212, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.96)';

  return (
    <motion.div
      className={className}
      animate={
        !prefersReducedMotion && !isHovered
          ? { y: [0, -floatOffset, 0] }
          : { y: isHovered && canTilt ? -4 : 0 }
      }
      transition={
        !prefersReducedMotion && !isHovered
          ? { duration: floatDuration, repeat: Infinity, ease: 'easeInOut' }
          : { duration: 0.25, ease: 'easeOut' }
      }
      style={{
        perspective: 1000,
        height: '100%',
        width: '100%',
      }}
    >
      <motion.div
        ref={cardRef}
        role="figure"
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: '1.25rem',
          overflow: 'hidden',
          rotateX: canTilt ? rotateX : 0,
          rotateY: canTilt ? rotateY : 0,
          transformStyle: 'preserve-3d',
          willChange: canTilt ? 'transform' : 'auto',
          background: isDark
            ? 'linear-gradient(145deg, rgba(15, 23, 42, 0.68) 0%, rgba(15, 23, 42, 0.44) 100%)'
            : 'linear-gradient(145deg, rgba(255, 255, 255, 0.84) 0%, rgba(241, 245, 249, 0.72) 100%)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: `1px solid ${isHovered ? borderPalette.hover : borderPalette.rest}`,
          boxShadow: isHovered ? hoverShadow : restShadow,
          transition: 'border-color 250ms ease, box-shadow 250ms ease, background 300ms ease',
        }}
      >
        {/* Inner content */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {children}
        </div>

        {/* Dynamic pointer-following specular light reflection */}
        {canTilt && (
          <motion.div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 2,
              pointerEvents: 'none',
              background: glareBackground,
              opacity: smoothGlareOpacity,
              mixBlendMode: isDark ? 'screen' : 'normal',
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
