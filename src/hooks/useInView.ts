/**
 * useInView.ts
 * ─────────────────────────────────────────────────────────────
 * Returns a ref and a boolean indicating if the element is in view.
 * Used to trigger scroll-reveal animations only when the user can see them.
 *
 * WHY not just use Framer Motion's `whileInView`?
 * whileInView is great for simple cases, but useInView gives us:
 * - Imperative control (e.g., add a class, start a counter, fetch data)
 * - Re-usability outside of motion components
 * - The `once` option to prevent re-triggering on scroll-up
 *
 * WHY Intersection Observer instead of scroll events?
 * - Zero layout thrashing — no getBoundingClientRect() calls
 * - Browser-native, runs off the main thread
 * - Configurable threshold and rootMargin
 *
 * Usage:
 *   const [ref, inView] = useInView({ threshold: 0.2, once: true });
 *   <div ref={ref} className={inView ? 'visible' : 'hidden'} />
 */

import { useEffect, useRef, useState } from 'react';

interface UseInViewOptions {
  /** 0–1: fraction of the element visible before triggering */
  threshold?: number;
  /** Margin around the root. Can shrink or grow the trigger area. */
  rootMargin?: string;
  /** If true, stops observing after the first intersection */
  once?: boolean;
}

export function useInView<T extends Element = HTMLDivElement>(
  options: UseInViewOptions = {}
): [React.RefObject<T | null>, boolean] {
  const { threshold = 0.1, rootMargin = '0px', once = true } = options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, inView];
}
