/**
 * CaseStudy/StickySidebar.tsx
 * ─────────────────────────────────────────────────────────────
 * "On this page" navigation with mono index numbers (01, 02, ...),
 * IntersectionObserver scroll-spy (rootMargin -30% 0px -60% 0px),
 * smooth click scrolling (instant under prefers-reduced-motion),
 * and automatic sticky horizontal swipeable bar below 1000px.
 */

import { useEffect, useState } from 'react';
import { GlassCard } from './CaseStudyPrimitives';

export interface TocItem {
  id: string;
  label: string;
}

export interface StickySidebarProps {
  items: TocItem[];
}

export function StickySidebar({ items }: StickySidebarProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  useEffect(() => {
    setActiveId(items[0]?.id ?? '');

    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  const handleClick = (id: string) => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      setActiveId(id);
    }
  };

  return (
    <aside className="cs-sidebar">
      <GlassCard className="cs-sidebar-card">
        <p className="cs-sidebar-heading">On this page</p>
        <nav aria-label="On this page">
          <ol className="cs-toc-list">
            {items.map((item, idx) => {
              const isCurrent = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className="cs-toc-link"
                    aria-current={isCurrent ? 'location' : undefined}
                    onClick={() => handleClick(item.id)}
                  >
                    <span className="cs-toc-num" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </GlassCard>
    </aside>
  );
}
