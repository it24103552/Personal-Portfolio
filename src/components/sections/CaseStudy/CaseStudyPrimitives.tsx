/**
 * CaseStudyPrimitives.tsx
 * ─────────────────────────────────────────────────────────────
 * Shared building blocks for the Project Case-Study page:
 *   - GlassCard: pointer-lit glass card (--mx / --my)
 *   - CaseSection: numbered section with 0.08 IntersectionObserver reveal
 *   - PlaceholderPanel: intentional gradient + dotted dashed panel
 *   - ImageLightbox: native <dialog> focus-trapped image viewer (Esc + arrows)
 *   - Inline stroke SVG icons (all aria-hidden="true")
 */

import type React from 'react';
import { useEffect, useRef } from 'react';

/* ── Pointer-lit GlassCard ─────────────────────────────────── */
export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function GlassCard({ children, className = '', onPointerMove, ...rest }: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      el.style.setProperty('--my', `${event.clientY - rect.top}px`);
    }
    onPointerMove?.(event);
  };

  return (
    <div
      ref={ref}
      className={`cs-card ${className}`.trim()}
      onPointerMove={handleMove}
      {...rest}
    >
      {children}
    </div>
  );
}

/* ── Numbered CaseSection with 0.08 Reveal ─────────────────── */
export interface CaseSectionProps {
  id: string;
  sectionIndex: number;
  totalSections: number;
  title: string;
  children: React.ReactNode;
}

export function CaseSection({
  id,
  sectionIndex,
  totalSections,
  title,
  children,
}: CaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const idxText = `${String(sectionIndex).padStart(2, '0')} / ${String(totalSections).padStart(2, '0')}`;

  return (
    <section ref={sectionRef} id={id} className="cs-section" aria-labelledby={`${id}-heading`}>
      <div className="cs-section-head">
        <span className="cs-section-index">{idxText}</span>
        <h2 id={`${id}-heading`} className="cs-section-title">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

/* ── Intentional Gradient Placeholder Panel ────────────────── */
export interface PlaceholderPanelProps {
  gradientColors?: [string, string];
  icon: React.ReactNode;
  label: string;
  tall?: boolean;
}

export function PlaceholderPanel({
  gradientColors = ['#1e1b4b', '#4c1d95'],
  icon,
  label,
  tall = false,
}: PlaceholderPanelProps) {
  const [fromColor, toColor] = gradientColors;

  return (
    <div
      className={`cs-placeholder${tall ? ' cs-placeholder--tall' : ''}`}
      style={{
        background: `linear-gradient(135deg, ${fromColor} 0%, ${toColor} 100%)`,
      }}
    >
      <div className="cs-placeholder-dots" aria-hidden="true" />
      <div className="cs-placeholder-icon" aria-hidden="true">
        {icon}
      </div>
      <p className="cs-placeholder-label">{label}</p>
    </div>
  );
}

/* ── Accessible Focus-Trapped Lightbox (<dialog>) ──────────── */
export interface LightboxImageItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface ImageLightboxProps {
  items: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || items.length <= 1 || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, items.length, activeIndex, onChangeIndex]);

  return (
    <dialog
      ref={dialogRef}
      className="cs-lightbox"
      aria-label={activeItem?.alt ?? 'Image preview'}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {activeItem && activeIndex !== null && (
        <div className="cs-lightbox-frame">
          <img
            src={activeItem.src}
            alt={activeItem.alt}
            className="cs-lightbox-img"
          />
          <div className="cs-lightbox-bar">
            <p className="cs-lightbox-caption">
              {activeItem.caption || activeItem.alt}
            </p>
            <div className="cs-lightbox-controls">
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    className="cs-lightbox-btn"
                    aria-label="Previous image"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + items.length) % items.length)
                    }
                  >
                    <CsChevronLeftIcon size={16} />
                  </button>
                  <button
                    type="button"
                    className="cs-lightbox-btn"
                    aria-label="Next image"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  >
                    <CsChevronRightIcon size={16} />
                  </button>
                </>
              )}
              <button
                type="button"
                className="cs-lightbox-btn"
                aria-label="Close lightbox"
                onClick={onClose}
              >
                <CsCloseIcon size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

/* ── Inline SVG Stroke Icons (all aria-hidden="true") ──────── */
interface IconProps {
  size?: number;
  className?: string;
}

export function CsArrowLeftIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

export function CsArrowRightIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function CsCalendarIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function CsUsersIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function CsClockIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  );
}

export function CsGitIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <circle cx="18" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M6 9v6" />
      <path d="M18 15V9a3 3 0 0 0-3-3h-2" />
    </svg>
  );
}

export function CsExternalIcon({ size = 15, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export function CsPlayIcon({ size = 15, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <polygon points="6 3 20 12 6 21 6 3" />
    </svg>
  );
}

export function CsCheckCircleIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <polyline points="8.5 12.5 11 15 16 9.5" />
    </svg>
  );
}

export function CsDatabaseIcon({ size = 22, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </svg>
  );
}

export function CsImageIcon({ size = 22, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <polyline points="21 15 16 10 5 20" />
    </svg>
  );
}

export function CsMailIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function CsChevronLeftIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

export function CsChevronRightIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function CsCloseIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
