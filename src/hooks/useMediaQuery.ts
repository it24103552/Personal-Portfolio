/**
 * useMediaQuery.ts
 * Returns true when the viewport matches the given CSS media query.
 * Used to drive responsive behavior imperatively (e.g., show/hide mobile menu).
 *
 * Usage:
 *   const isMobile = useMediaQuery('(max-width: 767px)');
 */

import { useState, useEffect } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);

    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Modern API
    mediaQueryList.addEventListener('change', handler);
    setMatches(mediaQueryList.matches);

    return () => {
      mediaQueryList.removeEventListener('change', handler);
    };
  }, [query]);

  return matches;
}
