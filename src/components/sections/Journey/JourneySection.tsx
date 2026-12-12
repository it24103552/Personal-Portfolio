/**
 * src/components/sections/Journey/JourneySection.tsx
 * ─────────────────────────────────────────────────────────────
 * Redesigned My Journey section with:
 *   - Whole-heading gradient "My Journey" + existing subtitle
 *   - Centered glass segmented tab bar with sliding highlight thumb
 *     and live mono counts for all 5 tabs (Timeline, Education,
 *     Certifications, Achievements, Roadmap)
 *   - Unified scroll-reactive timeline (spine fill, glowing orb,
 *     lit nodes, pulsing in-progress ring, dashed planned nodes)
 *   - Single data source (`src/data/journey.ts`)
 */

import { useEffect, useMemo, useState } from 'react';
import { SECTION_IDS } from '@/constants';
import { JOURNEY_TABS, journeyEntries } from '@/data/journey';
import type { JourneyTabId } from '@/types/journey.types';
import { JourneyNav } from './JourneyNav';
import { Timeline } from './Timeline';
import './Journey.css';

const HASH_TO_TAB: Record<string, JourneyTabId> = {
  '#journey-timeline': 'timeline',
  '#journey-education': 'education',
  '#education': 'education',
  '#journey-certifications': 'certifications',
  '#journey-achievements': 'achievements',
  '#journey-goals': 'roadmap',
  '#journey-roadmap': 'roadmap',
};

export function JourneySection() {
  const [activeTab, setActiveTab] = useState<JourneyTabId>('timeline');

  // Support deep links like #education or #journey-achievements
  useEffect(() => {
    const syncFromHash = () => {
      const mapped = HASH_TO_TAB[window.location.hash];
      if (mapped) {
        setActiveTab(mapped);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const tabsWithEntries = useMemo(
    () =>
      JOURNEY_TABS.map((tab) => ({
        ...tab,
        entries: journeyEntries.filter(tab.filter),
      })),
    []
  );

  const navTabs = useMemo(
    () =>
      tabsWithEntries.map((tab) => ({
        id: tab.id,
        label: tab.label,
        count: tab.entries.length,
      })),
    [tabsWithEntries]
  );

  const currentTab =
    tabsWithEntries.find((tab) => tab.id === activeTab) ?? tabsWithEntries[0];

  return (
    <section
      id={SECTION_IDS.journey}
      aria-labelledby="journey-section-heading"
      className="journey-section"
    >
      {/* Compatibility anchors for existing navigation links (#experience / #education) */}
      <span id={SECTION_IDS.experience} className="sr-only" />
      <span id={SECTION_IDS.education} className="sr-only" />

      {/* Subtle ambient background glows */}
      <div className="journey-ambient" aria-hidden="true">
        <div className="journey-ambient-orb journey-ambient-orb--top" />
        <div className="journey-ambient-orb journey-ambient-orb--bottom" />
      </div>

      <div className="journey-container">
        {/* ── 1. Section Header ────────────────────────────────── */}
        <header className="journey-header">
          <h2 id="journey-section-heading" className="journey-heading">
            My Journey
          </h2>
          <p className="journey-subtitle">
            A timeline of my education, certifications and software development journey.
          </p>
        </header>

        {/* ── 2. Centered Glass Segmented Control ──────────────── */}
        <JourneyNav
          tabs={navTabs}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        />

        {/* ── 3. Active Tab Panel ──────────────────────────────── */}
        {currentTab && (
          <div
            id={`journey-panel-${currentTab.id}`}
            role="tabpanel"
            aria-labelledby={`journey-tab-${currentTab.id}`}
            className="journey-panel"
          >
            {/* Keyed by tab ID so switching tabs re-renders the list and replays entrance */}
            <Timeline
              key={currentTab.id}
              entries={currentTab.entries}
              tabId={currentTab.id}
            />
          </div>
        )}
      </div>
    </section>
  );
}
