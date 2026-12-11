/**
 * src/components/sections/Journey/JourneyNav.tsx
 * ─────────────────────────────────────────────────────────────
 * Sticky subsection navigation bar for recruiter convenience.
 * Allows quick jumping to specific areas within My Journey.
 */

import type React from 'react';

const NAV_ITEMS = [
  { id: 'journey-timeline', label: 'Timeline' },
  { id: 'journey-education', label: 'Education' },
  { id: 'journey-certifications', label: 'Certifications' },
  { id: 'journey-achievements', label: 'Achievements' },
  { id: 'journey-goals', label: 'Roadmap' },
];

export function JourneyNav() {
  const scrollToSubSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="sticky top-20 z-30 mb-12 flex justify-center px-4">
      <nav
        aria-label="Journey section navigation"
        className="flex items-center gap-1 sm:gap-2 p-1.5 rounded-full overflow-x-auto max-w-full no-scrollbar shadow-lg"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => scrollToSubSection(e, item.id)}
            className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap hover:text-primary-400"
            style={{ color: 'var(--text-secondary)' }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
