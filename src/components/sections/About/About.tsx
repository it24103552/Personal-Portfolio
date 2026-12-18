/**
 * About.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * Redesigned About Me section:
 *   - Whole-heading gradient "About Me" (100deg, text -> accent)
 *   - Sticky 5fr left column: 3D Holographic ID card (photo or M monogram)
 *     + Quick Facts glass card
 *   - 7fr right column: Role + location chip, 3 bio paragraphs with
 *     typographic apostrophes, Interests glass chips, and live Degree
 *     progress card derived from existing graduation & status data
 *   - Full-width 4-column Stats row with 1.2s ease-out count-ups and
 *     gradient-stroked 76x38 SVG infinity symbol
 *
 * Single data sources: src/data/about.ts & src/data/publicProfile.ts
 */

import type React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SECTION_IDS } from '@/constants';
import { bio, interests, quickFacts, statCards, type StatCard } from '@/data/about';
import { publicProfile } from '@/data/publicProfile';
import { AboutCheckIcon, AboutIcon, AboutInfinityMark } from './AboutIcons';
import './About.css';

const ID_STATUS_TEXT = 'SLIIT · 2024–Present';

function toTypographicApostrophes(text: string): string {
  return text.replace(/'/g, '’');
}

function parseYear(text: string | undefined): number | null {
  if (!text) return null;
  const match = text.match(/\b(20\d{2})\b/);
  return match?.[1] ? Number.parseInt(match[1], 10) : null;
}

/* ── Shared Reveal Hook (IntersectionObserver, fires once) ─── */
function useRevealOnce<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, visible]);

  return { ref, visible };
}

/* ── Pointer-Lit Glass Card Wrapper ────────────────────────── */
interface AboutGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

function AboutGlassCard({
  children,
  className = '',
  onPointerMove,
  ...rest
}: AboutGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      el.style.setProperty('--my', `${event.clientY - rect.top}px`);
    }
    onPointerMove?.(event);
  };

  return (
    <div
      ref={cardRef}
      className={`about-glass-card ${className}`.trim()}
      onPointerMove={handleMove}
      {...rest}
    >
      {children}
    </div>
  );
}

/* ── Holographic 3D ID Card ────────────────────────────────── */
function HolographicIdCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const photoUrl = publicProfile.profileImage;
  const monogram = publicProfile.firstName.charAt(0).toUpperCase() || 'M';

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || typeof window === 'undefined') return;
    if (
      !window.matchMedia('(hover: hover)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

    const rotateY = (x - 0.5) * 16;
    const rotateX = -(y - 0.5) * 16;

    el.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    el.style.setProperty('--hx', `${(x * 100).toFixed(1)}%`);
    el.style.setProperty('--hy', `${(y * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'rotateX(0deg) rotateY(0deg)';
    el.style.setProperty('--hx', '50%');
    el.style.setProperty('--hy', '50%');
  };

  return (
    <div className="about-id-stage">
      <div
        ref={cardRef}
        className="about-id-card"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Top uppercase name tag */}
        <span className="about-id-top-tag">{publicProfile.name.toUpperCase()}</span>

        {/* Photo or M monogram fallback */}
        {photoUrl ? (
          <img
            src={"/images/about me/linkedin pic.png"}
            alt={`${publicProfile.name} — ${publicProfile.title}`}
            className="about-id-photo"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="about-id-monogram-wrap">
            <span className="about-id-monogram" aria-hidden="true">
              {monogram}
            </span>
            <p className="about-id-caption">Photo coming soon</p>
          </div>
        )}

        {/* Bottom status pill */}
        <div className="about-id-status">
          <AboutCheckIcon size={15} className="about-id-status-icon" />
          <span>{ID_STATUS_TEXT}</span>
        </div>

        {/* Decorative brackets, holographic sheen, and scan line */}
        <span className="about-id-bracket about-id-bracket--tl" aria-hidden="true" />
        <span className="about-id-bracket about-id-bracket--br" aria-hidden="true" />
        <span className="about-id-sheen" aria-hidden="true" />
        <span className="about-id-scan" aria-hidden="true" />
      </div>
    </div>
  );
}

/* ── Quick Facts Card (Left Column) ────────────────────────── */
function QuickFactsCard() {
  return (
    <AboutGlassCard className="about-facts-card">
      <ul className="about-facts-list" aria-label="Quick facts">
        {quickFacts.map((fact) => (
          <li key={fact.label} className="about-fact-row">
            <span className="about-fact-icon" aria-hidden="true">
              <AboutIcon iconKey={fact.iconKey} size={18} />
            </span>
            <div className="about-fact-body">
              <span className="about-fact-label">{fact.label}</span>
              <span className="about-fact-value">{fact.value}</span>
            </div>
          </li>
        ))}
      </ul>
    </AboutGlassCard>
  );
}

/* ── Degree Progress Card (Right Column) ───────────────────── */
function DegreeProgressCard() {
  const { ref, visible } = useRevealOnce<HTMLDivElement>(0.2);

  const degreeInfo = useMemo(() => {
    const startYear = parseYear(ID_STATUS_TEXT);
    const gradFact = quickFacts.find((f) => f.label.toLowerCase() === 'graduating');
    const gradYear = parseYear(gradFact?.value);
    const degree = quickFacts.find((f) => f.label.toLowerCase() === 'degree')?.value;
    const university = quickFacts.find((f) => f.label.toLowerCase() === 'university')?.value;

    if (!startYear || !gradYear || gradYear <= startYear) return null;

    const startMs = new Date(startYear, 0, 1).getTime();
    const endMs = new Date(gradYear, 0, 1).getTime();
    const nowMs = Date.now();
    const ratio = Math.max(0, Math.min(1, (nowMs - startMs) / (endMs - startMs)));
    const percent = Math.round(ratio * 100);

    const years: number[] = [];
    for (let y = startYear; y <= gradYear; y++) {
      years.push(y);
    }

    return {
      degree: degree ?? 'BSc (Hons) in IT',
      university: university ?? 'SLIIT',
      gradYear,
      percent,
      years,
    };
  }, []);

  if (!degreeInfo) return null;

  const fillPct = visible ? degreeInfo.percent : 0;

  return (
    <div ref={ref} className={`about-reveal${visible ? ' is-visible' : ''}`}>
      <AboutGlassCard className="about-degree-card">
        <div className="about-degree-head">
          <h4 className="about-degree-title">Degree progress</h4>
          <span className="about-degree-sub">
            {degreeInfo.degree}, {degreeInfo.university}
          </span>
        </div>

        <div className="about-degree-track" aria-hidden="true">
          <div className="about-degree-fill" style={{ width: `${fillPct}%` }} />
          <div className="about-degree-marker" style={{ left: `${fillPct}%` }} />
        </div>

        <div className="about-degree-years" aria-hidden="true">
          {degreeInfo.years.map((year) => (
            <span key={year} className="about-degree-year">
              {year}
            </span>
          ))}
        </div>

        <p className="about-degree-summary">
          Roughly {degreeInfo.percent}% of the way through, with graduation expected in{' '}
          {degreeInfo.gradYear}.
        </p>
      </AboutGlassCard>
    </div>
  );
}

/* ── Individual Stat Card with 1.2s Ease-Out Count-Up ──────── */
function AboutStatCard({ stat }: { stat: StatCard }) {
  const { ref, visible } = useRevealOnce<HTMLDivElement>(0.2);
  const isInfinity = stat.suffix === '∞';

  const [displayNumber, setDisplayNumber] = useState<number>(() => {
    if (isInfinity) return 0;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return stat.value;
    }
    return 0;
  });

  useEffect(() => {
    if (isInfinity || !visible) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setDisplayNumber(stat.value);
      return;
    }

    const duration = 1200;
    let startTime: number | null = null;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const t = Math.min(1, (timestamp - startTime) / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayNumber(Math.round(eased * stat.value));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInfinity, visible, stat.value]);

  return (
    <div ref={ref} className={`about-reveal${visible ? ' is-visible' : ''}`}>
      <AboutGlassCard
        id={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
        className="about-stat-card"
      >
        <span className="about-stat-icon" aria-hidden="true">
          <AboutIcon iconKey={stat.iconKey} size={22} />
        </span>

        <div className="about-stat-value">
          {isInfinity ? (
            <AboutInfinityMark />
          ) : (
            <span className="about-stat-num">
              {displayNumber}
              {stat.suffix}
            </span>
          )}
        </div>

        <h4 className="about-stat-title">{stat.label}</h4>
        <p className="about-stat-desc">{stat.description}</p>
      </AboutGlassCard>
    </div>
  );
}

/* ── Main About Section ────────────────────────────────────── */
export function About() {
  const leftReveal = useRevealOnce<HTMLDivElement>(0.12);
  const rightReveal = useRevealOnce<HTMLDivElement>(0.12);

  const paragraphs = [
    toTypographicApostrophes(bio.intro),
    toTypographicApostrophes(bio.body),
    toTypographicApostrophes(bio.closing),
  ];

  return (
    <section
      id={SECTION_IDS.about}
      aria-labelledby="about-heading"
      className="about-section"
    >
      {/* Subtle background grid & ambient depth */}
      <div className="about-ambient" aria-hidden="true">
        <div className="about-grid-bg" />
        <div className="about-ambient-orb about-ambient-orb--tl" />
        <div className="about-ambient-orb about-ambient-orb--br" />
      </div>

      <div className="about-container">
        {/* Section Heading (gradient across whole heading, no all-caps eyebrow) */}
        <header className="about-header">
          <h2 id="about-heading" className="about-heading">
            About Me
          </h2>
        </header>

        {/* Balanced Two-Column Grid: 5fr sticky left / 7fr right */}
        <div className="about-grid">
          <div
            ref={leftReveal.ref}
            className={`about-left about-reveal${leftReveal.visible ? ' is-visible' : ''}`}
          >
            <HolographicIdCard />
            <QuickFactsCard />
          </div>

          <div className="about-right">
            <div
              ref={rightReveal.ref}
              className={`about-right about-reveal${rightReveal.visible ? ' is-visible' : ''}`}
            >
              {/* Role + Location Chip */}
              <div className="about-role-block">
                <h3 className="about-role-heading">{publicProfile.title}</h3>
                <span className="about-location-chip">
                  <AboutIcon iconKey="FiMapPin" size={14} />
                  <span>{publicProfile.location}</span>
                </span>
              </div>

              {/* Bio Paragraphs */}
              <div className="about-bio">
                {paragraphs.map((text, idx) => (
                  <p
                    key={idx}
                    className={`about-bio-p${idx === 0 ? ' about-bio-p--lead' : ''}`}
                  >
                    {text}
                  </p>
                ))}
              </div>

              {/* Interests Glass Pill Chips */}
              <div className="about-interests">
                <h4 className="about-interests-heading">Particularly interested in</h4>
                <ul className="about-interests-list">
                  {interests.map((interest) => (
                    <li key={interest} className="about-interest-chip">
                      <span className="about-interest-dot" aria-hidden="true" />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Degree Progress Card */}
            <DegreeProgressCard />
          </div>
        </div>

        {/* Full-Width 4-Column Stats Row */}
        <div className="about-stats-grid">
          {statCards.map((stat) => (
            <AboutStatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
