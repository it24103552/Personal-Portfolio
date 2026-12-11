/**
 * Badge.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * Small pill/chip used for status indicators, categories, and labels.
 *
 * Examples: "Open to Work", "React", "Completed", "In Progress", "v2.0"
 *
 * WHY badges matter in a portfolio?
 * Badges communicate status at a glance — they're visual shortcuts.
 * "Open to Work" with a green dot is more scannable than a sentence.
 * Consistent badge design builds trust: the user learns to read them.
 *
 * Variants:
 *   default  — neutral muted (general labels, tags, version numbers)
 *   primary  — brand blue/indigo (featured, highlighted items)
 *   success  — emerald green (available, completed, passing tests)
 *   warning  — amber orange (in-progress, needs review, pending)
 *   danger   — rose red (errors, unavailable, failed, deprecated)
 *
 * Sizes:
 *   sm — compact UI, inline within dense lists
 *   md — default, card footers, status bars
 *
 * Options:
 *   dot      — animated pulsing dot indicator (live/available status)
 *   outlined — border-only variant for lighter contexts
 */

import { type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger';
export type BadgeSize    = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?:  BadgeVariant;
  size?:     BadgeSize;
  /** Animated pulsing colored dot indicator */
  dot?:      boolean;
  /** Border-only style for lighter visual weight */
  outlined?: boolean;
  className?: string;
}

export function Badge({
  children,
  variant  = 'default',
  size     = 'md',
  dot      = false,
  outlined = false,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        /* ── Base ─────────────────────────────────────────────── */
        'inline-flex items-center gap-1.5 font-semibold rounded-full',

        /* ── Sizes ───────────────────────────────────────────────
         * sm: compact for table cells and dense lists
         * md: standard for card metadata
         */
        size === 'sm' && 'px-2 py-0.5 text-[0.65rem]',
        size === 'md' && 'px-3 py-1 text-xs',

        /* ── Filled variants (default) ───────────────────────── */
        !outlined && variant === 'default' && [
          'bg-slate-100 text-slate-600',
          'dark:bg-slate-800 dark:text-slate-400',
        ],
        !outlined && variant === 'primary' && [
          'bg-primary-100 text-primary-700',
          'dark:bg-primary-950 dark:text-primary-300',
        ],
        !outlined && variant === 'success' && [
          'bg-success-100 text-success-700',
          'dark:bg-emerald-950 dark:text-emerald-300',
        ],
        !outlined && variant === 'warning' && [
          'bg-warning-100 text-warning-600',
          'dark:bg-amber-950 dark:text-amber-300',
        ],
        !outlined && variant === 'danger' && [
          'bg-danger-100 text-danger-600',
          'dark:bg-rose-950 dark:text-rose-300',
        ],

        /* ── Outlined variants ───────────────────────────────── */
        outlined && variant === 'default' && [
          'border border-slate-300 text-slate-600 bg-transparent',
          'dark:border-slate-600 dark:text-slate-400',
        ],
        outlined && variant === 'primary' && [
          'border border-primary-400 text-primary-600 bg-transparent',
          'dark:border-primary-500 dark:text-primary-300',
        ],
        outlined && variant === 'success' && [
          'border border-success-500 text-success-600 bg-transparent',
          'dark:border-emerald-500 dark:text-emerald-300',
        ],
        outlined && variant === 'warning' && [
          'border border-warning-500 text-warning-600 bg-transparent',
          'dark:border-amber-500 dark:text-amber-300',
        ],
        outlined && variant === 'danger' && [
          'border border-danger-500 text-danger-600 bg-transparent',
          'dark:border-rose-500 dark:text-rose-300',
        ],

        className
      )}
      {...props}
    >
      {/* ── Dot indicator ──────────────────────────────────────
       * Pulsing animation communicates "live" or "active" state.
       * The outer span provides the pulse ring; the inner spans
       * provide the solid dot center.
       * WHY relative/absolute pair? The ping animation must be
       * position:absolute to not affect layout.
       */}
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          <span
            className={cn(
              'absolute inline-flex h-full w-full animate-ping rounded-full opacity-75',
              variant === 'default' && 'bg-slate-400',
              variant === 'primary' && 'bg-primary-500',
              variant === 'success' && 'bg-success-500',
              variant === 'warning' && 'bg-warning-500',
              variant === 'danger'  && 'bg-danger-500',
            )}
          />
          <span
            className={cn(
              'relative inline-flex h-1.5 w-1.5 rounded-full',
              variant === 'default' && 'bg-slate-400',
              variant === 'primary' && 'bg-primary-500',
              variant === 'success' && 'bg-success-500',
              variant === 'warning' && 'bg-warning-500',
              variant === 'danger'  && 'bg-danger-500',
            )}
          />
        </span>
      )}

      {children}
    </span>
  );
}
