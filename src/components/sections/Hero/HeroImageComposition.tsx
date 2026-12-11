/**
 * HeroImageComposition.tsx — Hero 3D Glass Panel Showcase
 * ─────────────────────────────────────────────────────────────
 * Three non-overlapping interactive glass panels arranged with
 * clear spatial hierarchy, 3D depth, tilt, and specular lighting:
 *
 *   Panel 1 (Left, tall)      — Portrait ("M" monogram + photo placeholder)
 *   Panel 2 (Top right)       — Workspace (terminal/code editor interface)
 *   Panel 3 (Bottom right)    — Project Showcase (miniature preview cards)
 *
 * Desktop (>= 768px): structured 2-column 3D composition with breathing gaps.
 * Mobile (< 768px): clean vertical stack with zero clipping or overflow.
 */

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiCode, FiLayers, FiUser } from 'react-icons/fi';
import { publicProfile } from '@/data/publicProfile';
import { TiltGlassPanel } from './TiltGlassPanel';

interface HeroImageCompositionProps {
  isDark: boolean;
}

export function HeroImageComposition({ isDark }: HeroImageCompositionProps) {
  const [activeHoverCount, setActiveHoverCount] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const isAnyHovered = activeHoverCount > 0;

  const handlePanelHover = (hovered: boolean) => {
    setActiveHoverCount((prev) => Math.max(0, prev + (hovered ? 1 : -1)));
  };

  const labelTextColor = isDark ? 'rgba(203, 213, 225, 0.85)' : 'rgba(51, 65, 85, 0.88)';
  const subtlePillBg = isDark ? 'rgba(99, 102, 241, 0.14)' : 'rgba(99, 102, 241, 0.10)';
  const subtlePillBorder = isDark ? 'rgba(129, 140, 248, 0.30)' : 'rgba(99, 102, 241, 0.25)';

  return (
    <div className="hero-panels-shell">
      <style>
        {`
          .hero-panels-shell {
            position: relative;
            width: 100%;
            max-width: 560px;
            margin-inline: auto;
            padding: 0.25rem;
          }

          .hero-panels-grid {
            position: relative;
            z-index: 1;
            display: grid;
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .hero-panel-portrait {
            min-height: 290px;
          }

          .hero-panel-workspace,
          .hero-panel-showcase {
            min-height: 196px;
          }

          @media (min-width: 640px) {
            .hero-panels-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              grid-template-rows: auto auto;
              gap: 1rem;
              align-items: stretch;
            }

            .hero-panel-portrait {
              grid-column: 1 / 2;
              grid-row: 1 / 3;
              min-height: 416px;
            }

            .hero-panel-workspace {
              grid-column: 2 / 3;
              grid-row: 1 / 2;
              min-height: 200px;
            }

            .hero-panel-showcase {
              grid-column: 2 / 3;
              grid-row: 2 / 3;
              min-height: 200px;
            }
          }

          @media (min-width: 1024px) {
            .hero-panels-grid {
              grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.04fr);
              gap: 1.125rem;
            }

            .hero-panel-portrait {
              min-height: 444px;
            }

            .hero-panel-workspace,
            .hero-panel-showcase {
              min-height: 212px;
            }
          }
        `}
      </style>

      {/* Ambient decorative glow & subtle connector geometry behind panels */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-6%',
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '8%',
            left: '12%',
            width: '48%',
            height: '48%',
            borderRadius: '50%',
            background: isDark
              ? 'radial-gradient(circle, rgba(99, 102, 241, 0.22) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(99, 102, 241, 0.14) 0%, transparent 70%)',
            filter: 'blur(42px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '6%',
            right: '8%',
            width: '45%',
            height: '45%',
            borderRadius: '50%',
            background: isDark
              ? 'radial-gradient(circle, rgba(6, 182, 212, 0.16) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(6, 182, 212, 0.11) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />

        {/* Subtle SVG node connector bridging the three panels */}
        <motion.svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          initial={false}
          animate={{ opacity: isAnyHovered ? 0.65 : 0.3 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
          }}
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M 44,48 C 52,32 56,28 66,26 M 44,54 C 52,68 56,72 66,74 M 74,46 L 74,56"
            fill="none"
            stroke={isDark ? '#818cf8' : '#6366f1'}
            strokeWidth="0.55"
            strokeDasharray="2 2.5"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="44" cy="51" r="1.2" fill={isDark ? '#38bdf8' : '#0891b2'} />
          <circle cx="66" cy="26" r="1.1" fill={isDark ? '#a78bfa' : '#7c3aed'} />
          <circle cx="66" cy="74" r="1.1" fill={isDark ? '#38bdf8' : '#0891b2'} />
        </motion.svg>
      </div>

      {/* Three non-overlapping 3D Glass Panels */}
      <div className="hero-panels-grid">
        {/* ══ PANEL 1 — PORTRAIT ═══════════════════════════════ */}
        <motion.div
          className="hero-panel-portrait"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltGlassPanel
            ariaLabel="Developer portrait placeholder panel"
            isDark={isDark}
            accent="indigo"
            restingRotateX={0.8}
            restingRotateY={2.5}
            floatOffset={4}
            floatDuration={7.5}
            onHoverChange={handlePanelHover}
          >
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '1.125rem',
                background: isDark
                  ? 'radial-gradient(circle at 50% 35%, rgba(99, 102, 241, 0.20) 0%, rgba(139, 92, 246, 0.08) 45%, transparent 78%)'
                  : 'radial-gradient(circle at 50% 35%, rgba(99, 102, 241, 0.14) 0%, rgba(56, 189, 248, 0.07) 50%, transparent 80%)',
              }}
            >
              {/* Top header badge */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: isDark ? '#c7d2fe' : '#4338ca',
                  }}
                >
                  <FiUser size={12} />
                  Portrait
                </span>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#10b981',
                    boxShadow: '0 0 8px rgba(16, 185, 129, 0.7)',
                  }}
                  title="Available for opportunities"
                />
              </div>

              {/* Center portrait frame + large gradient initial "M" */}
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingBlock: '1rem',
                }}
              >
                {publicProfile.profileImage ? (
                  <img
                    src={publicProfile.profileImage}
                    alt={publicProfile.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      maxHeight: '260px',
                      objectFit: 'cover',
                      borderRadius: '1rem',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      position: 'relative',
                      width: 'min(170px, 78%)',
                      aspectRatio: '4 / 5',
                      borderRadius: '1.125rem',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      background: isDark
                        ? 'linear-gradient(155deg, rgba(30, 27, 75, 0.85) 0%, rgba(15, 23, 42, 0.9) 60%, rgba(14, 116, 144, 0.25) 100%)'
                        : 'linear-gradient(155deg, rgba(238, 242, 255, 0.95) 0%, rgba(224, 231, 255, 0.75) 55%, rgba(207, 250, 254, 0.65) 100%)',
                      border: isDark
                        ? '1px dashed rgba(129, 140, 248, 0.42)'
                        : '1px dashed rgba(79, 70, 229, 0.35)',
                      boxShadow: isDark
                        ? 'inset 0 0 32px rgba(99, 102, 241, 0.14)'
                        : 'inset 0 0 24px rgba(99, 102, 241, 0.08)',
                    }}
                  >
                    {/* Subtle orbital ring accent behind monogram */}
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        width: '78%',
                        aspectRatio: '1 / 1',
                        borderRadius: '50%',
                        border: isDark
                          ? '1px solid rgba(56, 189, 248, 0.20)'
                          : '1px solid rgba(79, 70, 229, 0.16)',
                      }}
                    />

                    {/* Large gradient initial letter "M" */}
                    <span
                      style={{
                        position: 'relative',
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(4rem, 7vw, 5.25rem)',
                        fontWeight: 800,
                        lineHeight: 1,
                        letterSpacing: '-0.04em',
                        background: isDark
                          ? 'linear-gradient(135deg, #818cf8 0%, #c084fc 50%, #38bdf8 100%)'
                          : 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #0284c7 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        userSelect: 'none',
                      }}
                    >
                      M
                    </span>

                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.65rem',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: isDark ? 'rgba(165, 180, 252, 0.72)' : 'rgba(67, 56, 202, 0.72)',
                      }}
                    >
                      Photo Frame
                    </span>
                  </div>
                )}
              </div>

              {/* Footer coming soon label */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: subtlePillBg,
                    border: `1px solid ${subtlePillBorder}`,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: 500,
                    color: labelTextColor,
                    letterSpacing: '0.03em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Portrait Coming Soon
                </span>
              </div>
            </div>
          </TiltGlassPanel>
        </motion.div>

        {/* ══ PANEL 2 — WORKSPACE (TERMINAL / CODE UI) ═════════ */}
        <motion.div
          className="hero-panel-workspace"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltGlassPanel
            ariaLabel="Developer workspace terminal interface preview"
            isDark={isDark}
            accent="cyan"
            restingRotateX={1.4}
            restingRotateY={-2.4}
            floatOffset={3.5}
            floatDuration={8.5}
            onHoverChange={handlePanelHover}
          >
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '0.95rem 1.05rem',
                gap: '0.65rem',
              }}
            >
              {/* Unclipped Terminal Window Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  paddingBottom: '0.5rem',
                  borderBottom: isDark
                    ? '1px solid rgba(148, 163, 184, 0.14)'
                    : '1px solid rgba(99, 102, 241, 0.14)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', minWidth: 0 }}>
                  <div aria-hidden="true" style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#fb7185' }} />
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#fbbf24' }} />
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#34d399' }} />
                  </div>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: isDark ? '#e0e7ff' : '#312e81',
                      letterSpacing: '0.02em',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <FiCode size={12} style={{ color: isDark ? '#38bdf8' : '#0891b2' }} />
                    Workspace
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.62rem',
                    color: isDark ? '#7dd3fc' : '#0284c7',
                    opacity: 0.9,
                  }}
                >
                  dev.ts
                </span>
              </div>

              {/* Code lines mockup */}
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: '0.32rem',
                  padding: '0.55rem 0.65rem',
                  borderRadius: '0.625rem',
                  background: isDark ? 'rgba(2, 6, 23, 0.58)' : 'rgba(241, 245, 249, 0.85)',
                  border: isDark
                    ? '1px solid rgba(99, 102, 241, 0.16)'
                    : '1px solid rgba(99, 102, 241, 0.15)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  lineHeight: 1.45,
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', gap: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                  <span style={{ color: isDark ? '#475569' : '#94a3b8', userSelect: 'none' }}>01</span>
                  <span>
                    <span style={{ color: isDark ? '#c084fc' : '#7c3aed' }}>const</span>{' '}
                    <span style={{ color: isDark ? '#e2e8f0' : '#0f172a' }}>role</span>{' '}
                    <span style={{ color: isDark ? '#38bdf8' : '#0284c7' }}>=</span>{' '}
                    <span style={{ color: isDark ? '#34d399' : '#059669' }}>&quot;Agentic&quot;</span>;
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                  <span style={{ color: isDark ? '#475569' : '#94a3b8', userSelect: 'none' }}>02</span>
                  <span>
                    <span style={{ color: isDark ? '#c084fc' : '#7c3aed' }}>stack</span>
                    <span style={{ color: isDark ? '#94a3b8' : '#64748b' }}>: [</span>
                    <span style={{ color: isDark ? '#7dd3fc' : '#0891b2' }}>&quot;Web&quot;</span>
                    <span style={{ color: isDark ? '#94a3b8' : '#64748b' }}>, </span>
                    <span style={{ color: isDark ? '#a5b4fc' : '#4f46e5' }}>&quot;Mobile&quot;</span>
                    <span style={{ color: isDark ? '#94a3b8' : '#64748b' }}>]</span>
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                  <span style={{ color: isDark ? '#475569' : '#94a3b8', userSelect: 'none' }}>03</span>
                  <span>
                    <span style={{ color: isDark ? '#38bdf8' : '#0284c7' }}>&gt;</span>{' '}
                    <span style={{ color: isDark ? '#cbd5e1' : '#334155' }}>status:</span>{' '}
                    <span style={{ color: isDark ? '#fbbf24' : '#d97706' }}>shipping</span>
                  </span>
                </div>
              </div>

              {/* Footer label */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    fontWeight: 500,
                    color: labelTextColor,
                    letterSpacing: '0.02em',
                  }}
                >
                  Workspace Coming Soon
                </span>
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: isDark ? '#38bdf8' : '#0891b2',
                  }}
                />
              </div>
            </div>
          </TiltGlassPanel>
        </motion.div>

        {/* ══ PANEL 3 — PROJECT SHOWCASE ═══════════════════════ */}
        <motion.div
          className="hero-panel-showcase"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltGlassPanel
            ariaLabel="Project showcase preview placeholders"
            isDark={isDark}
            accent="violet"
            restingRotateX={-1.4}
            restingRotateY={-2.2}
            floatOffset={3.5}
            floatDuration={8}
            onHoverChange={handlePanelHover}
          >
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '0.95rem 1.05rem',
                gap: '0.65rem',
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: isDark ? '#e0e7ff' : '#312e81',
                    letterSpacing: '0.02em',
                  }}
                >
                  <FiLayers size={12} style={{ color: isDark ? '#a78bfa' : '#7c3aed' }} />
                  Project Showcase
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    padding: '2px 7px',
                    borderRadius: '999px',
                    background: isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(6, 182, 212, 0.12)',
                    color: isDark ? '#7dd3fc' : '#0891b2',
                    border: isDark
                      ? '1px solid rgba(56, 189, 248, 0.25)'
                      : '1px solid rgba(6, 182, 212, 0.25)',
                  }}
                >
                  Preview
                </span>
              </div>

              {/* Miniature skeleton project cards grid */}
              <div
                style={{
                  flex: 1,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.55rem',
                  alignItems: 'stretch',
                }}
              >
                {[
                  {
                    barGradient: 'linear-gradient(90deg, #6366f1, #38bdf8)',
                    w1: '78%',
                    w2: '56%',
                  },
                  {
                    barGradient: 'linear-gradient(90deg, #8b5cf6, #6366f1)',
                    w1: '84%',
                    w2: '62%',
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      padding: '0.55rem',
                      borderRadius: '0.625rem',
                      background: isDark ? 'rgba(2, 6, 23, 0.52)' : 'rgba(241, 245, 249, 0.9)',
                      border: isDark
                        ? '1px solid rgba(129, 140, 248, 0.18)'
                        : '1px solid rgba(99, 102, 241, 0.16)',
                      gap: '0.45rem',
                    }}
                  >
                    {/* Miniature thumbnail preview bar */}
                    <div
                      style={{
                        height: '28px',
                        borderRadius: '0.4rem',
                        background: item.barGradient,
                        opacity: isDark ? 0.72 : 0.8,
                      }}
                    />
                    {/* Skeleton text lines */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <div
                        style={{
                          height: '6px',
                          width: item.w1,
                          borderRadius: '999px',
                          background: isDark ? 'rgba(203, 213, 225, 0.35)' : 'rgba(71, 85, 105, 0.30)',
                        }}
                      />
                      <div
                        style={{
                          height: '5px',
                          width: item.w2,
                          borderRadius: '999px',
                          background: isDark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(100, 116, 139, 0.22)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer label */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    fontWeight: 500,
                    color: labelTextColor,
                    letterSpacing: '0.02em',
                  }}
                >
                  Project Showcase Coming Soon
                </span>
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: isDark ? '#a78bfa' : '#7c3aed',
                  }}
                />
              </div>
            </div>
          </TiltGlassPanel>
        </motion.div>
      </div>
    </div>
  );
}
