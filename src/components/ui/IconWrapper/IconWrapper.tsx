/**
 * IconWrapper.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * A styled container for icons. Provides a consistent circle/square
 * background behind any icon element.
 *
 * WHY a wrapper vs inline-styling each icon?
 * Icons used bare (no container) look visually inconsistent — each
 * icon has different optical weight, apparent size, and padding.
 * A wrapper creates a fixed visual bounding box that makes icon grids,
 * feature lists, and skill sections look harmonious.
 *
 * Used in:
 *   - Skills section (technology icon grid)
 *   - Experience cards (company icon)
 *   - Feature/highlight lists
 *   - Contact links
 *
 * Variants:
 *   default  — subtle surface background, standard border
 *   primary  — brand-colored background (main CTA icons)
 *   ghost    — transparent background (inline icons in text)
 *   gradient — gradient-filled (hero/featured icons)
 *
 * Shapes:
 *   circle  — fully round (avatars, social icons)
 *   square  — rounded-xl (skill icons, feature icons)
 *
 * Sizes:
 *   sm  — 32px (compact lists, inline)
 *   md  — 44px (standard feature lists)
 *   lg  — 56px (hero / featured skills)
 *   xl  — 72px (section highlight icons)
 */

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type IconWrapperVariant = 'default' | 'primary' | 'ghost' | 'gradient' | 'success' | 'warning' | 'danger';
export type IconWrapperShape   = 'circle' | 'square';
export type IconWrapperSize    = 'sm' | 'md' | 'lg' | 'xl';

export interface IconWrapperProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?:  IconWrapperVariant;
  shape?:    IconWrapperShape;
  size?:     IconWrapperSize;
  /** Add a subtle glow behind the icon */
  glow?:     boolean;
  className?: string;
}

export const IconWrapper = forwardRef<HTMLDivElement, IconWrapperProps>(
  (
    {
      children,
      variant = 'default',
      shape   = 'square',
      size    = 'md',
      glow    = false,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          /* ── Base ─────────────────────────────────────────────── */
          'flex items-center justify-center flex-shrink-0',
          'transition-all duration-200',

          /* ── Sizes ────────────────────────────────────────────── */
          size === 'sm' && 'w-8  h-8  text-base',
          size === 'md' && 'w-11 h-11 text-xl',
          size === 'lg' && 'w-14 h-14 text-2xl',
          size === 'xl' && 'w-18 h-18 text-3xl',

          /* ── Shapes ───────────────────────────────────────────── */
          shape === 'circle' && 'rounded-full',
          shape === 'square' && 'rounded-xl',

          /* ── Variants ─────────────────────────────────────────── */
          variant === 'default' && [
            'bg-slate-100 dark:bg-slate-800',
            'border border-slate-200 dark:border-slate-700',
            'text-slate-600 dark:text-slate-400',
          ],
          variant === 'primary' && [
            'bg-primary-100 dark:bg-primary-950',
            'border border-primary-200 dark:border-primary-800',
            'text-primary-600 dark:text-primary-400',
          ],
          variant === 'ghost' && [
            'bg-transparent text-text-secondary',
          ],
          variant === 'gradient' && [
            'bg-gradient-to-br from-primary-500 to-secondary-500',
            'text-white shadow-md',
            'shadow-primary-500/30',
          ],
          variant === 'success' && [
            'bg-success-100 dark:bg-emerald-950',
            'border border-success-200 dark:border-emerald-800',
            'text-success-600 dark:text-emerald-400',
          ],
          variant === 'warning' && [
            'bg-warning-100 dark:bg-amber-950',
            'border border-warning-200 dark:border-amber-800',
            'text-warning-600 dark:text-amber-400',
          ],
          variant === 'danger' && [
            'bg-danger-100 dark:bg-rose-950',
            'border border-danger-200 dark:border-rose-800',
            'text-danger-600 dark:text-rose-400',
          ],

          /* ── Glow ─────────────────────────────────────────────── */
          glow && 'shadow-[0_0_20px_rgba(99,102,241,0.30)]',

          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

IconWrapper.displayName = 'IconWrapper';
