/**
 * src/components/sections/Journey/SectionHeader.tsx
 * ─────────────────────────────────────────────────────────────
 * Reusable section/subsection header component tailored for the
 * Journey section hierarchy.
 */

import type React from 'react';
import { cn } from '@/utils/cn';

export interface JourneySectionHeaderProps {
  overline?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  id?: string;
}

export function SectionHeader({
  overline,
  title,
  subtitle,
  align = 'center',
  className,
  id,
}: JourneySectionHeaderProps) {
  return (
    <div
      id={id}
      className={cn(
        'flex flex-col gap-3 mb-10 md:mb-14',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className
      )}
    >
      {overline && (
        <span
          className="overline flex items-center gap-2"
          style={{
            color: 'var(--color-primary-500)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            letterSpacing: '0.12em',
          }}
        >
          {overline}
        </span>
      )}
      <h3
        className="font-bold tracking-tight"
        style={{
          fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
          lineHeight: 1.2,
          color: 'var(--text-primary)',
        }}
      >
        {title}
      </h3>
      {subtitle && (
        <p
          className="max-w-2xl text-base md:text-lg"
          style={{
            color: 'var(--text-secondary)',
            lineHeight: 1.65,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
