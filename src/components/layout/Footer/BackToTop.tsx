/**
 * BackToTop.tsx
 * ─────────────────────────────────────────────────────────────
 * Floating 56px circular glass Back-to-Top button surrounded by
 * an SVG scroll-progress ring (r=25, circumference=157.08).
 *
 * - Hidden until scrollY > 240px, then fades & slides in
 * - Updates via one passive scroll/resize listener throttled with rAF
 * - Scrolls smoothly to top (instant under prefers-reduced-motion)
 */

import { useEffect, useRef, useState } from 'react';
import './Footer.css';

const RING_CIRCUMFERENCE = 157.08; // 2 * Math.PI * 25

export function BackToTop() {
  const progressCircleRef = useRef<SVGCircleElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.max(0, Math.min(1, scrollY / maxScroll)) : 0;

      if (progressCircleRef.current) {
        progressCircleRef.current.style.strokeDashoffset = `${(
          RING_CIRCUMFERENCE *
          (1 - progress)
        ).toFixed(2)}`;
      }

      const nextVisible = scrollY > 240;
      setIsVisible((prev) => (prev === nextVisible ? prev : nextVisible));
    };

    const scheduleUpdate = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleClick = () => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      data-visible={isVisible ? 'true' : 'false'}
      className="back-to-top"
    >
      <svg
        className="back-to-top-ring"
        viewBox="0 0 56 56"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="28" cy="28" r="25" className="back-to-top-track" />
        <circle
          ref={progressCircleRef}
          cx="28"
          cy="28"
          r="25"
          className="back-to-top-progress"
        />
      </svg>

      <svg
        className="back-to-top-icon"
        width={22}
        height={22}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <line x1="12" y1="19" x2="12" y2="5" />
        <polyline points="5 12 12 5 19 12" />
      </svg>
    </button>
  );
}
