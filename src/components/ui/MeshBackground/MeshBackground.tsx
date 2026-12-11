/**
 * MeshBackground.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * Shared ambient radial glow background decoration.
 * Replaces the duplicate AboutMeshBackground, SkillsMeshBackground,
 * ProjectsMeshBackground, and JourneySection inline glow components.
 *
 * Usage:
 *   <div style={{ position: 'relative', overflow: 'hidden' }}>
 *     <MeshBackground variant="primary" />
 *     <div style={{ position: 'relative', zIndex: 1 }}>...content...</div>
 *   </div>
 */

import { memo } from 'react';

type MeshVariant = 'primary' | 'secondary' | 'journey' | 'subtle';

interface MeshBackgroundProps {
  variant?: MeshVariant;
}

const VARIANTS: Record<MeshVariant, { top: { color: string; pos: object }; bottom: { color: string; pos: object } }> = {
  primary: {
    top: {
      color: 'radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 65%)',
      pos: { top: '10%', left: '-10%' },
    },
    bottom: {
      color: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
      pos: { bottom: '5%', right: '-5%' },
    },
  },
  secondary: {
    top: {
      color: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, rgba(99,102,241,0.06) 50%, transparent 70%)',
      pos: { top: '-10%', right: '-5%' },
    },
    bottom: {
      color: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 65%)',
      pos: { bottom: '-5%', left: '-5%' },
    },
  },
  journey: {
    top: {
      color: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)',
      pos: { top: '25%', left: '0' },
    },
    bottom: {
      color: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)',
      pos: { bottom: '25%', right: '0' },
    },
  },
  subtle: {
    top: {
      color: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 65%)',
      pos: { top: '-8%', left: '-8%' },
    },
    bottom: {
      color: 'radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)',
      pos: { bottom: '-5%', right: '-5%' },
    },
  },
};

export const MeshBackground = memo(function MeshBackground({ variant = 'primary' }: MeshBackgroundProps) {
  const config = VARIANTS[variant];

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
      <div
        style={{
          position: 'absolute',
          width: '50vw',
          height: '50vw',
          maxWidth: '600px',
          maxHeight: '600px',
          background: config.top.color,
          borderRadius: '50%',
          filter: 'blur(60px)',
          opacity: 0.9,
          ...config.top.pos,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: '35vw',
          height: '35vw',
          maxWidth: '450px',
          maxHeight: '450px',
          background: config.bottom.color,
          borderRadius: '50%',
          filter: 'blur(50px)',
          opacity: 0.9,
          ...config.bottom.pos,
        }}
      />
    </div>
  );
});
