/**
 * Tag.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * Technology/skill tag pill. Used in project cards, skills sections,
 * experience entries, and anywhere a tech stack needs labeling.
 *
 * Examples: React · TypeScript · Node.js · PostgreSQL · Docker
 *
 * WHY separate from Badge?
 * Badge = semantic status (open to work, completed, error).
 * Tag = categorical label (technology names, categories).
 * They share pill shape but different visual weight and color logic:
 * Tags use monospace font (signals "code"), Badges use sans.
 * Tags use a dark surface in dark mode (code-editor aesthetic).
 *
 * Variants:
 *   default  — monochrome (neutral, most common)
 *   brand    — primary color tint (featured/primary technologies)
 *   dark     — dark surface always (for dark-on-dark contexts)
 *
 * Sizes:
 *   sm      — 0.65rem text, 2/0.5 padding (super compact areas)
 *   default — 0.75rem text, 3/1 padding (card footers, project tags)
 *   lg      — 0.875rem text, 4/1.5 padding (skills section grid)
 */

import { type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export type TagVariant = 'default' | 'brand' | 'dark';
export type TagSize    = 'sm' | 'md' | 'lg';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  label: string;
  variant?: TagVariant;
  size?:    TagSize;
  /** Smaller variant for compact areas (alias for size="sm") */
  compact?: boolean;
  className?: string;
}

export function Tag({
  label,
  variant = 'default',
  size    = 'md',
  compact = false,
  className,
  ...props
}: TagProps) {
  /* compact is a convenience alias for size="sm" */
  const resolvedSize = compact ? 'sm' : size;

  return (
    <span
      className={cn(
        /* ── Base ────────────────────────────────────────────────
         * font-mono: signals this is a code/tech label, not prose.
         * This is a deliberate UX choice — developers expect
         * tech names in monospace, and it visually groups tech tags.
         * rounded-md (12px) distinguishes tags from fully-rounded Badge pills.
         */
        'inline-flex items-center rounded-md font-mono font-medium',
        'transition-colors duration-150',

        /* ── Sizes ────────────────────────────────────────────── */
        resolvedSize === 'sm' && 'px-2 py-0.5 text-[0.65rem]',
        resolvedSize === 'md' && 'px-3 py-1 text-xs',
        resolvedSize === 'lg' && 'px-4 py-1.5 text-sm',

        /* ── Variants ─────────────────────────────────────────── */
        variant === 'default' && [
          /* Dark bg with primary-tinted text in light AND dark mode.
           * Mimics the "code badge" aesthetic from GitHub and npm.
           * ring-1 adds a subtle border without affecting layout. */
          'bg-primary-950 text-primary-300',
          'ring-1 ring-primary-800/50',
          'hover:bg-primary-900',
        ],
        variant === 'brand' && [
          'bg-primary-100 text-primary-700',
          'ring-1 ring-primary-200',
          'dark:bg-primary-950 dark:text-primary-300 dark:ring-primary-800/60',
          'hover:bg-primary-200 dark:hover:bg-primary-900',
        ],
        variant === 'dark' && [
          /* Always dark — used when the parent background is light
           * and you want the "terminal" look regardless of theme. */
          'bg-slate-900 text-slate-300',
          'ring-1 ring-slate-700/60',
          'hover:bg-slate-800',
        ],

        className
      )}
      {...props}
    >
      {label}
    </span>
  );
}
