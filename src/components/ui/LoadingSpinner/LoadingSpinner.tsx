/**
 * LoadingSpinner.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * Branded full-screen loading spinner used during lazy route loading.
 * Replaces the raw inline spinner previously in router/index.tsx.
 */

import { memo } from 'react';

interface LoadingSpinnerProps {
  /** If true, fills the entire viewport. Default: true. */
  fullScreen?: boolean;
  /** Optional accessible label */
  label?: string;
}

export const LoadingSpinner = memo(function LoadingSpinner({
  fullScreen = true,
  label = 'Loading...',
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
        ...(fullScreen
          ? { minHeight: '100vh', background: 'var(--bg, #0f0f1a)' }
          : { padding: '4rem 2rem' }),
      }}
    >
      {/* Branded spinner ring */}
      <div
        aria-hidden="true"
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: '3px solid var(--border, rgba(99,102,241,0.15))',
          borderTopColor: 'var(--color-primary-500, #6366f1)',
          animation: 'spin 0.75s linear infinite',
        }}
      />
      {/* Accessible text */}
      <span
        style={{
          fontFamily: 'var(--font-mono, monospace)',
          fontSize: '0.7rem',
          color: 'var(--text-muted, #64748b)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
    </div>
  );
});
