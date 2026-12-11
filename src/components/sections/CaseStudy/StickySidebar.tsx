/**
 * CaseStudy/StickySidebar.tsx
 * ─────────────────────────────────────────────────────────────
 * Sticky table of contents with scroll-spy active highlighting.
 * Desktop only — hidden on mobile (controlled by parent layout).
 *
 * Uses IntersectionObserver to detect which section is visible
 * and highlights that TOC item.
 */

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { fadeInLeft } from '@/lib/motion';

export interface TocItem {
  id: string;
  label: string;
}

export interface StickySidebarProps {
  items: TocItem[];
}

export function StickySidebar({ items }: StickySidebarProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Clean up previous observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const sectionIds = items.map((i) => i.id);

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Find the topmost visible section
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => {
            const aTop = a.boundingClientRect.top;
            const bTop = b.boundingClientRect.top;
            return aTop - bTop;
          });

        const first = visible[0];
        if (first) {
          const id = first.target.id;
          if (sectionIds.includes(id)) {
            setActiveId(id);
          }
        }
      },
      {
        rootMargin: '-15% 0px -70% 0px',
        threshold: 0,
      },
    );

    // Observe all sections
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [items]);

  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80; // account for sticky navbar
      const top = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  return (
    <motion.aside
      variants={fadeInLeft}
      initial="hidden"
      animate="visible"
      style={{
        position: 'sticky',
        top: '6rem',
        alignSelf: 'flex-start',
        width: '220px',
        flexShrink: 0,
        padding: '1.5rem',
        borderRadius: '16px',
        background: 'var(--glass-bg)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Heading */}
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
          fontWeight: 600,
          margin: '0 0 1rem',
        }}
      >
        On this page
      </p>

      {/* Nav items */}
      <nav aria-label="Table of contents">
        <ul
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
          }}
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    border: 'none',
                    padding: '7px 10px',
                    borderRadius: '8px',
                    fontSize: '0.825rem',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? 'var(--color-primary-400)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: isActive ? 'rgba(99,102,241,0.08)' : 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.background = 'rgba(99,102,241,0.05)';
                      (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.background = 'transparent';
                      (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                    }
                  }}
                >
                  {/* Active indicator dot */}
                  <span
                    style={{
                      width: '5px',
                      height: '5px',
                      borderRadius: '50%',
                      flexShrink: 0,
                      background: isActive ? 'var(--color-primary-500)' : 'var(--border-strong)',
                      transition: 'background 0.2s',
                    }}
                  />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </motion.aside>
  );
}
