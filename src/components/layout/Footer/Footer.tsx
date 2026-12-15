/**
 * Footer.tsx — Layout Organism
 * ─────────────────────────────────────────────────────────────
 * Futuristic portfolio footer with:
 *   - 56px masked grid overlay + animated 2px glowing top edge
 *   - 3-column grid (5fr Brand / 4fr Navigation / 3fr Connect)
 *   - Availability pill with pulsing green dot + live Sri Lanka time
 *   - 2-column numbered Navigation (01–06) wired to useScrollSpy / route
 *   - 48px round glass social links + mailto link
 *   - Bottom copyright bar + mono "Built with" technology chips
 *   - Clipped giant "MADUSHAN" wordmark with pointer-following &
 *     idle-drifting gradient spotlight (rAF active only while visible)
 */

import type React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { footerData, type FooterSocialLink } from '@/data/footerData';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import './Footer.css';

function formatSriLankaTime(): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Colombo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    return `Sri Lanka ${formatted}`;
  } catch {
    return 'Sri Lanka (UTC+5:30)';
  }
}

function SocialStrokeIcon({ platform }: { platform: FooterSocialLink['platform'] }) {
  switch (platform) {
    case 'GitHub':
      return (
        <svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6Z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
        </svg>
      );
  }
}

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const pointerStateRef = useRef<{ over: boolean; clientX: number; clientY: number }>({
    over: false,
    clientX: 0,
    clientY: 0,
  });

  const [localTime, setLocalTime] = useState<string>(formatSriLankaTime);

  const spyIds = useMemo(
    () => footerData.navigation.map((item) => item.sectionId),
    []
  );
  const activeSectionId = useScrollSpy(spyIds);

  const isHomePage = location.pathname === '/';
  const currentYear = new Date().getFullYear();

  // Refresh Sri Lanka local time every 20 seconds
  useEffect(() => {
    const update = () => setLocalTime(formatSriLankaTime());
    update();
    const interval = window.setInterval(update, 20_000);
    return () => window.clearInterval(interval);
  }, []);

  // Giant wordmark spotlight rAF loop — runs ONLY while footer is visible
  useEffect(() => {
    const footerEl = footerRef.current;
    const wordmarkEl = wordmarkRef.current;
    if (!footerEl || !wordmarkEl) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      wordmarkEl.style.setProperty('--sx', '50%');
      wordmarkEl.style.setProperty('--sy', '35%');
      return;
    }

    let isVisible = false;
    let rafId = 0;
    let sx = wordmarkEl.clientWidth * 0.5;
    let sy = wordmarkEl.clientHeight * 0.35;

    const animate = (time: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const rect = wordmarkEl.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);

      let tx: number;
      let ty: number;

      if (pointerStateRef.current.over) {
        tx = pointerStateRef.current.clientX - rect.left;
        ty = Math.max(0, Math.min(h, pointerStateRef.current.clientY - rect.top));
      } else {
        tx = w * (0.5 + 0.38 * Math.sin(time / 2600));
        ty = h * 0.35;
      }

      // Smooth interpolation (lerp 0.12 per frame)
      sx += (tx - sx) * 0.12;
      sy += (ty - sy) * 0.12;

      wordmarkEl.style.setProperty('--sx', `${sx.toFixed(1)}px`);
      wordmarkEl.style.setProperty('--sy', `${sy.toFixed(1)}px`);

      rafId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (!rafId && isVisible) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = Boolean(entry?.isIntersecting);
          if (isVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0 }
      );
      observer.observe(footerEl);

      return () => {
        observer.disconnect();
        stopLoop();
      };
    }

    // Fallback if IntersectionObserver unavailable
    isVisible = true;
    startLoop();
    return () => stopLoop();
  }, []);

  const handlePointerEnter = (event: React.PointerEvent<HTMLElement>) => {
    pointerStateRef.current = {
      over: true,
      clientX: event.clientX,
      clientY: event.clientY,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    pointerStateRef.current = {
      over: true,
      clientX: event.clientX,
      clientY: event.clientY,
    };
  };

  const handlePointerLeave = () => {
    pointerStateRef.current.over = false;
  };

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = reducedMotion ? 'auto' : 'smooth';

    if (!isHomePage) {
      void navigate(sectionId === 'hero' ? '/' : `/#${sectionId}`);
      return;
    }

    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({ behavior, block: 'start' });
  };

  const isNavItemCurrent = (sectionId: string): boolean => {
    if (isHomePage) {
      return activeSectionId === sectionId;
    }
    if (sectionId === 'projects' && location.pathname.startsWith('/projects')) {
      return true;
    }
    return false;
  };

  return (
    <footer
      ref={footerRef}
      className="site-footer"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Decorative 56px masked grid & travelling 2px top edge */}
      <div className="site-footer-grid" aria-hidden="true" />
      <div className="site-footer-edge" aria-hidden="true" />

      <div className="site-footer-inner">
        {/* ── Top 3-Column Grid (5fr | 4fr | 3fr) ──────────────── */}
        <div className="site-footer-top">
          {/* Brand Column */}
          <div className="site-footer-brand">
            <div className="site-footer-brand-row">
              <span className="site-footer-name">{footerData.name}</span>
              <span className="site-footer-role">{footerData.role}</span>
            </div>

            <p className="site-footer-tagline">{footerData.tagline}</p>

            <div className="site-footer-avail">
              <span className="site-footer-avail-lead">
                <span className="site-footer-avail-dot" aria-hidden="true" />
                <span>{footerData.availability}</span>
              </span>
              <span className="site-footer-time">{localTime}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="site-footer-col-title">Navigation</h3>
            <nav aria-label="Footer navigation">
              <ul className="site-footer-nav-list">
                {footerData.navigation.map((item, idx) => {
                  const isCurrent = isNavItemCurrent(item.sectionId);
                  const indexLabel = String(idx + 1).padStart(2, '0');

                  return (
                    <li key={item.sectionId}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.sectionId)}
                        aria-current={isCurrent ? 'page' : undefined}
                        className="site-footer-nav-link"
                      >
                        <span className="site-footer-nav-idx" aria-hidden="true">
                          {indexLabel}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="site-footer-col-title">Connect</h3>
            <div className="site-footer-socials">
              {footerData.socialLinks.map((social) => {
                if (!social.url) {
                  return (
                    <span
                      key={social.platform}
                      aria-disabled="true"
                      title={`${social.platform} profile coming soon`}
                      className="site-footer-social-btn site-footer-social-btn--disabled"
                    >
                      <SocialStrokeIcon platform={social.platform} />
                    </span>
                  );
                }

                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="site-footer-social-btn"
                  >
                    <SocialStrokeIcon platform={social.platform} />
                  </a>
                );
              })}
            </div>

            <a href={`mailto:${footerData.email}`} className="site-footer-email">
              {footerData.email}
            </a>
          </div>
        </div>

        {/* ── Bottom Bar ───────────────────────────────────────── */}
        <div className="site-footer-bottom">
          <p className="site-footer-copy">
            © {currentYear} {footerData.name}
          </p>

          <div className="site-footer-built">
            <span className="site-footer-built-label">Built with</span>
            {footerData.builtWith.map((tech) => (
              <span key={tech} className="site-footer-tech-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Giant Clipped Wordmark with Spotlight ──────────────── */}
      <div ref={wordmarkRef} className="site-footer-wordmark" aria-hidden="true">
        <span className="site-footer-wordmark-text site-footer-wordmark-base">
          {footerData.wordmark}
        </span>
        <div className="site-footer-wordmark-mask">
          <span className="site-footer-wordmark-text site-footer-wordmark-fill">
            {footerData.wordmark}
          </span>
        </div>
      </div>
    </footer>
  );
}
