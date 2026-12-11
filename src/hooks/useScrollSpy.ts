/**
 * useScrollSpy.ts
 * Tracks which section is currently in view as the user scrolls.
 * Returns the ID of the active section.
 *
 * Used by: Navbar — to highlight the active nav link.
 *
 * WHY Intersection Observer instead of scroll event + getBoundingClientRect?
 * - No layout thrashing (no forced synchronous layout reads)
 * - Browser-native, highly optimized
 * - Configurable threshold
 */

import { useState, useEffect } from 'react';

export function useScrollSpy(sectionIds: string[], threshold = 0.4): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { threshold, rootMargin: '-10% 0px -85% 0px' }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sectionIds, threshold]);

  return activeId;
}
