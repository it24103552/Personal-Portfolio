/**
 * src/components/sections/Journey/JourneyNav.tsx
 * ─────────────────────────────────────────────────────────────
 * Centered glass segmented control with an animated sliding thumb,
 * live mono item counts, full ARIA tabs keyboard accessibility,
 * and horizontal scrolling on narrow viewports.
 */

import type React from 'react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { JourneyTabId } from '@/types/journey.types';

export interface JourneyNavTab {
  id: JourneyTabId;
  label: string;
  count: number;
}

export interface JourneyNavProps {
  tabs: JourneyNavTab[];
  activeTab: JourneyTabId;
  onSelectTab: (tabId: JourneyTabId) => void;
}

interface ThumbMetrics {
  left: number;
  width: number;
  ready: boolean;
}

export function JourneyNav({ tabs, activeTab, onSelectTab }: JourneyNavProps) {
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumb, setThumb] = useState<ThumbMetrics>({ left: 0, width: 0, ready: false });

  const measureThumb = useCallback(() => {
    const activeButton = tabRefs.current[activeTab];
    if (!activeButton) return;

    const nextLeft = activeButton.offsetLeft;
    const nextWidth = activeButton.offsetWidth;

    setThumb((prev) =>
      prev.left === nextLeft && prev.width === nextWidth && prev.ready
        ? prev
        : { left: nextLeft, width: nextWidth, ready: true }
    );
  }, [activeTab]);

  // Measure synchronously before paint whenever active tab or tab list changes
  useLayoutEffect(() => {
    measureThumb();
  }, [measureThumb, tabs]);

  // Re-measure on resize, container layout changes, and font load
  useEffect(() => {
    const tablist = tablistRef.current;
    if (!tablist) return;

    const handleResize = () => {
      measureThumb();
    };

    window.addEventListener('resize', handleResize, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(tablist);
    }

    if (typeof document !== 'undefined' && 'fonts' in document) {
      void document.fonts.ready.then(handleResize).catch(() => {});
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
    };
  }, [measureThumb]);

  // Keep active tab visible when horizontally scrolled on narrow screens
  useEffect(() => {
    const activeButton = tabRefs.current[activeTab];
    if (!activeButton) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    activeButton.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'nearest',
    });
  }, [activeTab]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      const targetTab = tabs[nextIndex];
      if (!targetTab) return;
      event.preventDefault();
      onSelectTab(targetTab.id);
      tabRefs.current[targetTab.id]?.focus();
    }
  };

  return (
    <div className="journey-tabs-wrapper">
      <div className="journey-tabs-shell">
        <div
          ref={tablistRef}
          role="tablist"
          aria-label="My Journey views"
          className="journey-tablist"
        >
          <span
            aria-hidden="true"
            className="journey-tabs-thumb"
            style={{
              width: `${thumb.width}px`,
              transform: `translate3d(${thumb.left}px, 0, 0)`,
              opacity: thumb.ready ? 1 : 0,
            }}
          />

          {tabs.map((tab, index) => {
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                id={`journey-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`journey-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                className="journey-tab"
                onClick={() => onSelectTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              >
                <span>{tab.label}</span>
                <span className="journey-tab-count" aria-label={`${tab.count} items`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
