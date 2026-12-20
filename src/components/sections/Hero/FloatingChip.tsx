/**
 * FloatingChip.tsx
 * ─────────────────────────────────────────────────────────────
 * Glass floating chips that break out of the 3D terminal window at
 * distinct translateZ depths, with independent float cycles and
 * differential cursor parallax factors.
 *
 * Purely decorative (aria-hidden="true") because the full tech stack
 * and status are rendered as real accessible text inside the terminal.
 */

import type { CSSProperties, ReactNode } from 'react';

export interface FloatingChipProps {
  variant: 'circle' | 'pill';
  className?: string;
  label: string;
  icon?: ReactNode;
  accentColor?: string;
  depthZ: number;
  floatDurationSec: number;
  floatDelaySec: number;
  floatDistancePx: number;
  parallaxFactorX: number;
  parallaxFactorY: number;
  keepOnTablet?: boolean;
}

export function FloatingChip({
  variant,
  className = '',
  label,
  icon,
  accentColor,
  depthZ,
  floatDurationSec,
  floatDelaySec,
  floatDistancePx,
  parallaxFactorX,
  parallaxFactorY,
  keepOnTablet = false,
}: FloatingChipProps) {
  const slotStyle = {
    '--chip-z': `${depthZ}px`,
    '--chip-px': `${parallaxFactorX}px`,
    '--chip-py': `${parallaxFactorY}px`,
  } as CSSProperties;

  const floatStyle = {
    '--chip-float-duration': `${floatDurationSec}s`,
    '--chip-float-delay': `${floatDelaySec}s`,
    '--chip-float-distance': `${floatDistancePx}px`,
    ...(accentColor ? { '--chip-accent': accentColor } : {}),
  } as CSSProperties;

  return (
    <div
      className={`hero-chip-slot ${keepOnTablet ? 'hero-chip-slot--tablet-keep' : 'hero-chip-slot--desktop-only'} ${className}`.trim()}
      style={slotStyle}
      aria-hidden="true"
    >
      <div className="hero-chip-float" style={floatStyle}>
        {variant === 'circle' ? (
          <div className="hero-chip-circle" title={label}>
            <span className="hero-chip-circle-inner">
              <span className="hero-chip-icon">{icon}</span>
            </span>
          </div>
        ) : (
          <div className="hero-chip-pill">
            <span className="hero-chip-pill-inner">
              <span className="hero-chip-pill-dot" />
              <span className="hero-chip-pill-text">{label}</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
