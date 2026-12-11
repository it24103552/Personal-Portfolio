/**
 * Button.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * The single source of truth for every button in the app.
 *
 * Design decisions:
 *
 * VARIANTS
 *   primary   — Gradient-filled CTA. Used for the most important action
 *               on any given screen. Gradient communicates energy.
 *   secondary — Solid surface fill. Lower visual weight than primary.
 *               Used for secondary actions (e.g. "Learn more").
 *   outline   — Bordered, transparent fill. Tertiary actions, paired CTAs.
 *   ghost     — Completely transparent. Nav items, icon buttons, inline actions.
 *   danger    — Red-tinted outline. Destructive actions only.
 *
 * SIZES
 *   sm → compact UI (tags, table rows)
 *   md → default (forms, cards)
 *   lg → hero CTAs, prominent page actions
 *
 * WHY forwardRef?
 *   Allows parent components to hold a ref to the DOM button node.
 *   Required for: Framer Motion `motion()` wrapping, focus management,
 *   and any library that needs imperative DOM access.
 *
 * WHY no inline styles?
 *   All colors, spacing, and hover states come from Tailwind utility
 *   classes that map to CSS tokens in design-tokens.css.
 *   This means the design system controls the look — not each component.
 */

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize    = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?:   ButtonVariant;
  size?:      ButtonSize;
  /** Shows a loading spinner and disables interaction */
  isLoading?: boolean;
  /** Renders as full-width block element */
  fullWidth?: boolean;
  /** Icon rendered before the label */
  leftIcon?:  ReactNode;
  /** Icon rendered after the label */
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant   = 'primary',
      size      = 'md',
      isLoading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled ?? isLoading}
        className={cn(
          /* ── Base styles ─────────────────────────────────────────
           * inline-flex + items-center: icons and text align to the
           * baseline without needing manual line-height adjustments.
           * font-semibold: ensures legibility at all sizes.
           * select-none: prevents accidental text selection on click.
           */
          'inline-flex items-center justify-center gap-2',
          'font-semibold select-none whitespace-nowrap',
          'rounded-lg transition-all',
          'disabled:pointer-events-none disabled:opacity-50',
          /* ── Focus ring ──────────────────────────────────────────
           * focus-visible only — prevents focus ring on mouse clicks,
           * shows it for keyboard users. Accessibility requirement.
           */
          'focus-visible:outline-none focus-visible:ring-2',
          'focus-visible:ring-primary-500 focus-visible:ring-offset-2',

          /* ── Sizes ───────────────────────────────────────────────
           * px/py derived from the 4px base unit: sm=8/16, md=12/24, lg=16/32.
           * Text size scales with the button — sm buttons shouldn't have lg text.
           */
          size === 'sm' && 'px-4 py-2 text-sm',
          size === 'md' && 'px-6 py-3 text-base',
          size === 'lg' && 'px-8 py-4 text-lg',

          /* ── Variants ────────────────────────────────────────────
           * primary: gradient fill. duration-200 fast snap for clicks.
           * secondary: surface bg — adapts to light/dark mode via CSS var.
           * outline: border-2 at full opacity; bg fills on hover.
           * ghost: zero background; bg appears on hover.
           * danger: red-tinted — visually signals destructive intent.
           */
          variant === 'primary' && [
            'bg-gradient-to-r from-primary-500 to-secondary-500 text-white',
            'hover:from-primary-600 hover:to-secondary-600',
            'active:from-primary-700 active:to-secondary-700',
            'shadow-md hover:shadow-lg hover:shadow-primary-500/25',
            'duration-200',
          ],
          variant === 'secondary' && [
            'bg-surface text-text-primary border border-border',
            'hover:bg-surface-raised hover:border-border-strong',
            'active:bg-surface',
            'shadow-sm hover:shadow-md',
            'duration-150',
          ],
          variant === 'outline' && [
            'border-2 border-primary-500 text-primary-500',
            'hover:bg-primary-50 dark:hover:bg-primary-950',
            'active:bg-primary-100 dark:active:bg-primary-900',
            'duration-150',
          ],
          variant === 'ghost' && [
            'text-text-secondary',
            'hover:bg-slate-100 hover:text-text-primary',
            'dark:hover:bg-slate-800',
            'active:bg-slate-200 dark:active:bg-slate-700',
            'duration-150',
          ],
          variant === 'danger' && [
            'border-2 border-danger-500 text-danger-500',
            'hover:bg-danger-100 dark:hover:bg-danger-500/10',
            'active:bg-danger-100',
            'duration-150',
          ],

          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {/* Loading spinner: replaces leftIcon when loading.
            border-t-transparent creates the "gap" in the spinning ring. */}
        {isLoading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : (
          leftIcon
        )}

        {children}

        {/* rightIcon always renders unless loading */}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = 'Button';
