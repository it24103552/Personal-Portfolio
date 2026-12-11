/**
 * Card.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * The foundational container component for all card-shaped UI.
 * Project cards, experience cards, blog cards — all use this base.
 *
 * WHY a base Card component?
 * Without a base, every card-shaped component independently invents
 * its own border-radius, shadow, padding, and hover logic. That leads
 * to subtle inconsistencies that erode the "premium" feel.
 * One base Card = consistent physical properties across the entire app.
 *
 * Variants:
 *   default  — surface bg + border (standard information card)
 *   elevated — surface bg + box-shadow (floating / featured card)
 *   glass    — glassmorphism (hero sections, dark overlays)
 *   gradient — brand gradient border + subtle bg tint
 *   outline  — border only, transparent bg (minimal, grid layouts)
 *
 * Sub-components (exported from index.ts):
 *   Card.Header  — consistent header padding + border-bottom
 *   Card.Body    — consistent body padding
 *   Card.Footer  — consistent footer padding + border-top
 *
 * Hover behavior:
 *   By default, hoverable=false. Set hoverable=true on interactive
 *   cards (project cards, clickable items) — adds lift + shadow.
 */

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type CardVariant = 'default' | 'elevated' | 'glass' | 'gradient' | 'outline';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?:   CardVariant;
  padding?:   CardPadding;
  /** Adds hover lift + shadow on interactive cards */
  hoverable?: boolean;
  /** Adds glowing brand shadow on hover (use for featured/hero cards) */
  glowOnHover?: boolean;
  className?: string;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      variant     = 'default',
      padding     = 'md',
      hoverable   = false,
      glowOnHover = false,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          /* ── Base ────────────────────────────────────────────────
           * rounded-xl (16px) — the standard card radius from our
           * design system. overflow-hidden clips any child content
           * (images, colored headers) to the rounded corners.
           */
          'relative overflow-hidden rounded-xl',

          /* ── Padding scale ───────────────────────────────────────
           * Applied to the card container itself, not sub-components.
           * Sub-components (Card.Header/Body/Footer) override padding
           * if used — hence 'none' is available for composed layouts.
           */
          padding === 'none' && 'p-0',
          padding === 'sm'   && 'p-4',
          padding === 'md'   && 'p-6',
          padding === 'lg'   && 'p-8',

          /* ── Variants ────────────────────────────────────────────*/
          variant === 'default' && [
            'bg-surface-raised border border-border',
            'dark:bg-slate-800/50 dark:border-slate-700/50',
          ],
          variant === 'elevated' && [
            'bg-surface-raised border border-border shadow-md',
            'dark:bg-slate-800/60 dark:border-slate-700/40',
          ],
          variant === 'glass' && [
            /* Glass: backdrop-filter must be on the element itself.
             * Cannot use @apply here since glass is a multi-property class.
             * We replicate the .glass utility inline so the card radius
             * and other classes don't conflict. */
            'backdrop-blur-md border',
            'bg-white/60 dark:bg-slate-900/70',
            'border-white/50 dark:border-white/8',
            'shadow-[0_8px_32px_rgba(99,102,241,0.08),inset_0_1px_0_rgba(255,255,255,0.60)]',
            'dark:shadow-[0_8px_32px_rgba(0,0,0,0.40),inset_0_1px_0_rgba(255,255,255,0.06)]',
          ],
          variant === 'gradient' && [
            /* Gradient border technique: background gradient + 1px padding
             * reveals the gradient as a border. Inner content has a solid bg. */
            'border border-transparent',
            'bg-gradient-to-br from-primary-500/20 to-secondary-500/20',
            'dark:from-primary-500/10 dark:to-secondary-500/10',
            '[background-clip:padding-box]',
          ],
          variant === 'outline' && [
            'border border-border bg-transparent',
            'dark:border-slate-700',
          ],

          /* ── Hover behavior ──────────────────────────────────────
           * Lift = translateY(-4px) + heavier shadow.
           * transition-all ensures all CSS properties animate together.
           * WHY not Framer Motion here? CSS transitions are sufficient
           * for simple lifts — Framer Motion is reserved for complex
           * keyframe animations or spring physics.
           */
          hoverable && [
            'cursor-pointer transition-all duration-300',
            'hover:-translate-y-1 hover:shadow-xl',
            'dark:hover:shadow-xl dark:hover:shadow-black/30',
          ],

          glowOnHover && [
            'transition-shadow duration-300',
            'hover:shadow-[0_0_40px_rgba(99,102,241,0.25)]',
            'dark:hover:shadow-[0_0_40px_rgba(99,102,241,0.40)]',
          ],

          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

/* ── Sub-components ──────────────────────────────────────────
 * WHY sub-components on Card instead of separate files?
 * They are tightly coupled to Card semantically.
 * Card.Header expresses "this is a card header" — which is a
 * clearer API than <CardHeader> imported from a different module.
 */

export interface CardSectionProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className, ...props }: CardSectionProps) {
  return (
    <div
      className={cn(
        'px-6 py-4 border-b border-border',
        'dark:border-slate-700/60',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
CardHeader.displayName = 'Card.Header';

export function CardBody({ children, className, ...props }: CardSectionProps) {
  return (
    <div className={cn('px-6 py-4', className)} {...props}>
      {children}
    </div>
  );
}
CardBody.displayName = 'Card.Body';

export function CardFooter({ children, className, ...props }: CardSectionProps) {
  return (
    <div
      className={cn(
        'px-6 py-4 border-t border-border',
        'dark:border-slate-700/60',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
CardFooter.displayName = 'Card.Footer';

// Attach sub-components to Card for dot-notation access: <Card.Header>
(Card as typeof Card & {
  Header: typeof CardHeader;
  Body: typeof CardBody;
  Footer: typeof CardFooter;
}).Header = CardHeader;
(Card as typeof Card & {
  Header: typeof CardHeader;
  Body: typeof CardBody;
  Footer: typeof CardFooter;
}).Body = CardBody;
(Card as typeof Card & {
  Header: typeof CardHeader;
  Body: typeof CardBody;
  Footer: typeof CardFooter;
}).Footer = CardFooter;
