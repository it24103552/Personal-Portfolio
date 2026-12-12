/**
 * src/components/sections/Journey/Timeline.tsx
 * ─────────────────────────────────────────────────────────────
 * Scroll-reactive alternating timeline with:
 *   - 2px spine + gradient fill + 14px double-glow orb tracking 55% vh
 *   - Single passive scroll handler throttled via requestAnimationFrame
 *   - Batched layout reads before DOM writes (zero layout thrash)
 *   - 56px circular nodes lighting up as the orb passes their centre
 *   - Pulsing amber ring for in-progress entries, dashed unlit nodes for planned items
 *   - IntersectionObserver (threshold 0.12, unobserve once visible) entrance
 *   - Centered "The journey continues" end cap under the spine
 */

import { useEffect, useRef, useState } from 'react';
import type { JourneyEntry, JourneyTabId } from '@/types/journey.types';
import { JourneyIcon } from './JourneyIcon';
import { TimelineCard } from './TimelineCard';

export interface TimelineProps {
  entries: JourneyEntry[];
  tabId: JourneyTabId;
}

export function Timeline({ entries, tabId }: TimelineProps) {
  const spineTrackRef = useRef<HTMLDivElement>(null);
  const spineFillRef = useRef<HTMLDivElement>(null);
  const spineOrbRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Track revealed IDs for achievement CountUp animations
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  // ── 1. Entrance IntersectionObserver (threshold 0.12, unobserve after) ──
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      const allVisible: Record<string, boolean> = {};
      entries.forEach((entry, index) => {
        itemRefs.current[index]?.classList.add('is-visible');
        allVisible[entry.id] = true;
      });
      setRevealedIds(allVisible);
      return;
    }

    const observer = new IntersectionObserver(
      (observed) => {
        const newlyVisible: string[] = [];
        for (const item of observed) {
          if (item.isIntersecting) {
            const target = item.target as HTMLElement;
            target.classList.add('is-visible');
            observer.unobserve(target);
            const entryId = target.dataset.entryId;
            if (entryId) newlyVisible.push(entryId);
          }
        }
        if (newlyVisible.length > 0) {
          setRevealedIds((prev) => {
            const next = { ...prev };
            for (const id of newlyVisible) next[id] = true;
            return next;
          });
        }
      },
      { threshold: 0.12 }
    );

    entries.forEach((_, index) => {
      const el = itemRefs.current[index];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [entries]);

  // ── 2. Scroll-driven spine fill, glowing orb, and lit node state ──
  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    const updateSpine = () => {
      ticking = false;
      const trackEl = spineTrackRef.current;
      const fillEl = spineFillRef.current;
      const orbEl = spineOrbRef.current;
      if (!trackEl || !fillEl || !orbEl) return;

      // Batch all layout reads first
      const readingLineY = window.innerHeight * 0.55;
      const trackRect = trackEl.getBoundingClientRect();
      const spineHeight = trackRect.height;
      const nodeCenters: Array<number | null> = entries.map((entry, idx) => {
        if (entry.planned) return null;
        const nodeEl = nodeRefs.current[idx];
        if (!nodeEl) return null;
        const rect = nodeEl.getBoundingClientRect();
        return rect.top + rect.height / 2;
      });

      // Compute fill clamped to [0, spineHeight]
      const rawFill = readingLineY - trackRect.top;
      const fillPx = Math.max(0, Math.min(spineHeight, rawFill));
      const showOrb = fillPx > 1 && fillPx < spineHeight - 1;

      // Batch all DOM writes after reads
      fillEl.style.height = `${fillPx}px`;
      orbEl.style.top = `${fillPx}px`;
      orbEl.dataset.visible = showOrb ? 'true' : 'false';

      entries.forEach((entry, idx) => {
        const itemEl = itemRefs.current[idx];
        if (!itemEl) return;

        if (entry.planned) {
          itemEl.classList.remove('is-lit');
          return;
        }

        const centerY = nodeCenters[idx];
        const isLit = fillPx > 0 && typeof centerY === 'number' && centerY <= readingLineY;
        itemEl.classList.toggle('is-lit', isLit);
      });
    };

    const scheduleUpdate = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(updateSpine);
    };

    // Initial paint sync + follow-up once entrance slide settles
    scheduleUpdate();
    const settleTimer = window.setTimeout(scheduleUpdate, 650);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined' && spineTrackRef.current) {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(spineTrackRef.current);
    }

    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [entries]);

  return (
    <div className="journey-timeline-wrap">
      <div className="journey-timeline">
        {/* Scroll-driven vertical spine */}
        <div ref={spineTrackRef} className="journey-spine-track" aria-hidden="true">
          <div ref={spineFillRef} className="journey-spine-fill" />
          <div ref={spineOrbRef} className="journey-spine-orb" data-visible="false" />
        </div>

        {/* Alternating left / right entries */}
        <ol className="journey-list">
          {entries.map((entry, index) => {
            const side = index % 2 === 0 ? 'left' : 'right';
            const nodeClasses = [
              'journey-node',
              entry.planned ? 'journey-node--planned' : '',
              entry.inProgress ? 'journey-node--in-progress' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <li
                key={entry.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                data-entry-id={entry.id}
                className={`journey-item journey-item--${side}`}
              >
                <div className="journey-slot-card">
                  <TimelineCard
                    entry={entry}
                    tabId={tabId}
                    isVisible={Boolean(revealedIds[entry.id])}
                  />
                </div>

                <div className="journey-slot-node">
                  <div
                    ref={(el) => {
                      nodeRefs.current[index] = el;
                    }}
                    className={nodeClasses}
                    aria-hidden="true"
                  >
                    <JourneyIcon name={entry.icon} size={24} />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* End Cap centered under the spine */}
      <div className="journey-endcap-wrap">
        <div className="journey-endcap">
          <span className="journey-endcap-dot" aria-hidden="true" />
          <span>The journey continues</span>
        </div>
      </div>
    </div>
  );
}
