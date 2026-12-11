/**
 * SectionHeading.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * The standard section title block at the top of every section.
 * Enforces consistent visual rhythm across the portfolio.
 *
 * Structure:
 *   [overline]      — small all-caps label with decorative lines
 *   [Main Heading]  — h2, supports gradient-highlighted spans via JSX
 *   [description]   — supporting body text (optional)
 *
 * WHY a dedicated component?
 * Every section (About, Experience, Projects, Skills, Contact)
 * uses an identical structure. Without a shared component, each
 * section would drift in spacing, overline style, or typography.
 *
 * Design decisions:
 * - Overline has horizontal rule lines flanking it — a classic
 *   editorial technique to draw the eye to the label.
 * - The h2 accepts ReactNode (not just string) so callers can wrap
 *   words in <span className="gradient-text"> for brand color accents.
 * - Center alignment is the default — suits most portfolio sections.
 *   Left alignment is available for two-column or article layouts.
 */

import { type ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface SectionHeadingProps {
  /** Small all-caps overline label (e.g., "What I Do", "My Work") */
  overline?: string;
  /** Main heading — accepts ReactNode so gradient spans can be nested */
  title: ReactNode;
  /** Supporting description paragraph */
  description?: string;
  /** Text alignment — center for hero/feature sections, left for prose */
  align?: 'left' | 'center';
  /** HTML element to render the heading as */
  as?: 'h1' | 'h2' | 'h3';
  /** id placed on the heading element — used for aria-labelledby on the parent section */
  id?: string;
  className?: string;
}

export function SectionHeading({
  overline,
  title,
  description,
  align = 'center',
  as: Heading = 'h2',
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        /* Bottom margin creates visual breathing room between the
         * heading block and the section content below it. */
        'mb-12 md:mb-16',
        align === 'center' && 'items-center text-center',
        align === 'left'   && 'items-start text-left',
        className
      )}
    >
      {/* ── Overline label ──────────────────────────────────────
       * The two <span> lines flanking the text are decorative
       * horizontal rules. They use bg-primary-500 (not border)
       * because border adds height — the span with h-px + w-8
       * is pixel-precise at any font size.
       */}
      {overline && (
        <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-primary-500">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-primary-500" />
          {overline}
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-primary-500" />
        </span>
      )}

      {/* ── Main heading ─────────────────────────────────────────
       * font-bold + tight line-height from @layer base.
       * Callers can pass: title={<>Build <span className="gradient-text">fast</span></>}
       */}
      <Heading id={id} className="font-bold text-text-primary">
        {title}
      </Heading>

      {/* ── Description ──────────────────────────────────────────
       * max-w-2xl prevents the description from spanning too wide —
       * long lines are harder to read (optimal is 45–75 chars).
       * Only applied when center-aligned to avoid constraining
       * left-aligned content unexpectedly.
       */}
      {description && (
        <p
          className={cn(
            'text-lg leading-relaxed text-text-secondary',
            align === 'center' && 'max-w-2xl',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
