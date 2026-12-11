/**
 * src/components/sections/Journey/Timeline.tsx
 * ─────────────────────────────────────────────────────────────
 * Responsive vertical timeline container.
 * Features a glowing central/side vertical rail and orchestrates
 * alternating TimelineCards on desktop and single-column on mobile.
 */

import type { TimelineEvent } from '@/types/journey.types';
import { TimelineCard } from './TimelineCard';

export interface TimelineProps {
  events: TimelineEvent[];
}

export function Timeline({ events }: TimelineProps) {
  return (
    <div className="relative w-full py-6">
      {/* ── Vertical Timeline Rail ────────────────────────────────
       * Mobile: positioned at left-4 (16px)
       * Desktop: positioned at left-1/2 center
       * Styled with glowing vertical gradient from indigo to violet
       */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-4 md:left-1/2 -translate-x-1/2 w-0.5"
        style={{
          background:
            'linear-gradient(to bottom, rgba(99,102,241,0.05) 0%, rgba(99,102,241,0.6) 15%, rgba(139,92,246,0.6) 85%, rgba(99,102,241,0.05) 100%)',
          boxShadow: '0 0 12px rgba(99,102,241,0.35)',
        }}
      />

      {/* ── Events List ────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col pl-12 md:pl-0">
        {events.map((event, index) => {
          const side: 'left' | 'right' = index % 2 === 0 ? 'left' : 'right';
          return (
            <TimelineCard
              key={event.id}
              event={event}
              side={side}
              index={index}
            />
          );
        })}
      </div>
    </div>
  );
}
