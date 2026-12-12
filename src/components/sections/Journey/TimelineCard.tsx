/**
 * src/components/sections/Journey/TimelineCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Glass timeline card with pointer-following radial light,
 * colour-coded type pills, optional status pill, mono technology
 * chips, education highlights, certificate actions, and animated
 * achievement metrics.
 */

import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import type { JourneyEntry, JourneyTabId } from '@/types/journey.types';
import { JourneyIcon } from './JourneyIcon';

export interface TimelineCardProps {
  entry: JourneyEntry;
  tabId: JourneyTabId;
  isVisible: boolean;
}

function useMetricCountUp(
  target: number | undefined,
  shouldStart: boolean,
  duration = 1200
): number {
  const [value, setValue] = useState<number>(() => {
    if (typeof target !== 'number') return 0;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    if (typeof target !== 'number') return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setValue(target);
      return;
    }

    if (!shouldStart) return;

    let startTime: number | null = null;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, shouldStart, duration]);

  return value;
}

export function TimelineCard({ entry, tabId, isVisible }: TimelineCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const animatedCount = useMetricCountUp(
    entry.metric?.numericValue,
    isVisible
  );

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  };

  // Determine which status pill (if any) to display for the active tab
  const statusText =
    tabId === 'certifications'
      ? entry.credentialAction?.statusText
      : entry.status;

  const isCompletedStatus = statusText?.toLowerCase() === 'completed';

  // Show year pill (for numeric achievements, avoid duplicating the large headline number)
  const yearPillText =
    entry.type === 'achievement' && typeof entry.metric?.numericValue === 'number'
      ? 'Milestone'
      : entry.year;

  return (
    <article
      ref={cardRef}
      className="journey-card"
      onPointerMove={handlePointerMove}
      aria-label={`${entry.title} — ${entry.organisation}`}
    >
      {/* Top Row: Year pill, Type pill (icon + label), optional Status pill */}
      <div className="journey-card-pills">
        {yearPillText && (
          <span className="journey-pill journey-pill--year">{yearPillText}</span>
        )}

        <span className={`journey-pill journey-pill--type journey-pill--${entry.type}`}>
          <JourneyIcon name={entry.icon} size={14} />
          <span>{entry.typeLabel}</span>
        </span>

        {statusText && (
          <span
            className={`journey-pill journey-pill--status${
              isCompletedStatus ? ' journey-pill--status-completed' : ''
            }`}
          >
            <span className="journey-status-dot" aria-hidden="true" />
            <span>{statusText}</span>
          </span>
        )}
      </div>

      {/* Achievement Metric (Achievements tab) */}
      {entry.metric && (
        <div className="journey-metric">
          {typeof entry.metric.numericValue === 'number' ? (
            <span className="journey-metric-number">
              {animatedCount}
              {entry.metric.suffix ?? ''}
            </span>
          ) : (
            <span className="journey-metric-display">{entry.metric.displayValue}</span>
          )}
        </div>
      )}

      {/* Card Title */}
      <h3 className="journey-card-title">{entry.title}</h3>

      {/* Organisation */}
      {entry.organisation &&
        !(entry.type === 'achievement' && entry.organisation === entry.metric?.displayValue) &&
        !(entry.type === 'achievement' && entry.organisation === 'Milestone') && (
          <p className="journey-card-org">{entry.organisation}</p>
        )}

      {/* Description */}
      <p className="journey-card-desc">{entry.description}</p>

      {/* Education metadata tags */}
      {entry.meta && entry.meta.length > 0 && (
        <div className="journey-meta-row">
          {entry.meta.map((item) => (
            <span key={item} className="journey-chip">
              {item}
            </span>
          ))}
        </div>
      )}

      {/* Education highlights */}
      {entry.highlights && entry.highlights.length > 0 && (
        <ul className="journey-highlights">
          {entry.highlights.map((highlight) => (
            <li key={highlight} className="journey-highlight-item">
              <JourneyIcon
                name="check-circle"
                size={16}
                className="journey-highlight-icon"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Technology chips */}
      {entry.technologies && entry.technologies.length > 0 && (
        <div className="journey-tech-row" aria-label="Technologies used">
          {entry.technologies.map((tech) => (
            <span key={tech} className="journey-chip">
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* Certificate Action Footer (Certifications tab) */}
      {tabId === 'certifications' && entry.credentialAction && (
        <div className="journey-cert-footer">
          {entry.credentialAction.credentialUrl && !entry.credentialAction.disabled ? (
            <a
              href={entry.credentialAction.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="journey-cert-btn"
            >
              <JourneyIcon name="external-link" size={14} />
              <span>{entry.credentialAction.buttonText}</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="journey-cert-btn"
            >
              <JourneyIcon name="lock" size={14} />
              <span>{entry.credentialAction.buttonText}</span>
            </button>
          )}
        </div>
      )}
    </article>
  );
}
