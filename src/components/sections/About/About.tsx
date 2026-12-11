/**
 * About.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * Recruiter-focused About section with:
 *   Left  — professional image (or monogram fallback)
 *   Right — bio paragraphs, interest tags, quick-facts card
 *   Below — animated stat cards (CountUp on scroll)
 *
 * Data sources:
 *   src/data/about.ts        — bio, quickFacts, interests, statCards
 *   src/data/publicProfile.ts — name, profileImage
 *
 * Animation sequence (whileInView):
 *   Section enters → staggerContainer fires children
 *   Image fades in from left, content fades in from right
 *   Stat cards scale in with stagger delay
 */

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StatsCard } from '@/components/ui/StatsCard';
import { publicProfile } from '@/data/publicProfile';
import { quickFacts, interests, bio, statCards } from '@/data/about';
import { SECTION_IDS } from '@/constants';
import {
  staggerContainer,
  fadeInUp,
  fadeInLeft,
  fadeInRight,
} from '@/lib/motion';

/* ── Icon imports (Quick-facts + Stats) ────────────────────── */
import {
  FiUser, FiBook, FiAward, FiCalendar, FiMapPin,
  FiCode, FiLayers, FiTrendingUp, FiCheckCircle,
} from 'react-icons/fi';

const ICON_MAP: Record<string, React.ReactElement> = {
  FiUser:       <FiUser />,
  FiBook:       <FiBook />,
  FiAward:      <FiAward />,
  FiCalendar:   <FiCalendar />,
  FiMapPin:     <FiMapPin />,
  FiCode:       <FiCode />,
  FiLayers:     <FiLayers />,
  FiTrendingUp: <FiTrendingUp />,
};

/* ── Shared section background decoration ─────────────────── */
function AboutMeshBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Left radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '-10%',
          width: '50vw',
          height: '50vw',
          maxWidth: '600px',
          maxHeight: '600px',
          background:
            'radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 65%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
        }}
      />
      {/* Right mid glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          right: '-5%',
          width: '35vw',
          height: '35vw',
          maxWidth: '450px',
          maxHeight: '450px',
          background:
            'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
        }}
      />
    </div>
  );
}

/* ── Profile image / monogram ──────────────────────────────── */
function AboutAvatar() {
  const hasImage = !!publicProfile.profileImage;

  return (
    <motion.div
      variants={fadeInLeft}
      style={{
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      {/* Outer decoration frame */}
      <div
        style={{
          position: 'relative',
          width: 'clamp(240px, 28vw, 380px)',
          flexShrink: 0,
        }}
      >
        {/* Offset accent box */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            right: '-16px',
            bottom: '-16px',
            borderRadius: '1.25rem',
            background:
              'linear-gradient(135deg, rgba(99,102,241,0.20) 0%, rgba(139,92,246,0.15) 100%)',
            border: '1px solid rgba(99,102,241,0.20)',
            zIndex: 0,
          }}
        />

        {/* Main image container */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            aspectRatio: '4 / 5',
            borderRadius: '1.25rem',
            overflow: 'hidden',
            background: hasImage
              ? 'transparent'
              : 'linear-gradient(145deg, #1e1b4b 0%, #312e81 50%, #1e1b4b 100%)',
            border: '2px solid rgba(99,102,241,0.30)',
            boxShadow:
              '0 24px 60px rgba(0,0,0,0.25), 0 0 0 1px rgba(99,102,241,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {hasImage ? (
            <img
              src={publicProfile.profileImage!}
              alt={`${publicProfile.name} — professional photo`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
              }}
            />
          ) : (
            /* Replace About Image — set publicProfile.profileImage in
               src/data/publicProfile.ts pointing to /public/images/your-photo.jpg */
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(3.5rem, 8vw, 6rem)',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: 1,
                  userSelect: 'none',
                }}
              >
                M
              </div>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6rem',
                  color: 'rgba(139,92,246,0.55)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginTop: '0.75rem',
                }}
              >
                photo coming soon
              </p>
            </div>
          )}
        </div>

        {/* Floating experience tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 300, damping: 20 }}
          style={{
            position: 'absolute',
            bottom: '-12px',
            right: '-12px',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '999px',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            background: 'rgba(15,23,42,0.88)',
            border: '1px solid rgba(99,102,241,0.35)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.35)',
          }}
        >
          <FiCheckCircle
            size={14}
            style={{ color: '#10b981', flexShrink: 0 }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: '#94a3b8',
              letterSpacing: '0.04em',
              whiteSpace: 'nowrap',
            }}
          >
            SLIIT · 2024–Present
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ── Quick-facts card ──────────────────────────────────────── */
function QuickFactsCard() {
  return (
    <motion.div
      variants={fadeInUp}
      style={{
        padding: 'clamp(1rem, 3vw, 1.5rem)',
        borderRadius: '1rem',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    >
      {/* Card title */}
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          color: 'var(--color-primary-400)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '1rem',
        }}
      >
        Quick Facts
      </p>

      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {quickFacts.map((fact) => (
          <li
            key={fact.label}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.75rem',
            }}
          >
            {/* Icon */}
            <span
              aria-hidden="true"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '28px',
                height: '28px',
                borderRadius: '6px',
                background: 'rgba(99,102,241,0.08)',
                color: 'var(--color-primary-400)',
                fontSize: '0.85rem',
                flexShrink: 0,
                marginTop: '1px',
              }}
            >
              {ICON_MAP[fact.iconKey]}
            </span>

            <div>
              <dt
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: '1px',
                }}
              >
                {fact.label}
              </dt>
              <dd
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.88rem',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                {fact.value}
              </dd>
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ── Main About component ──────────────────────────────────── */
export function About() {
  return (
    <section
      id={SECTION_IDS.about}
      aria-labelledby="about-heading"
      style={{
        position: 'relative',
        background: 'var(--bg)',
        paddingBlock: 'clamp(4rem, 8vw, 8rem)',
        overflow: 'hidden',
      }}
    >
      <AboutMeshBackground />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '80rem',
          marginInline: 'auto',
          paddingInline: 'clamp(1.25rem, 5vw, 6rem)',
        }}
      >
        {/* Section heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeading
              overline="Get to Know Me"
              title={
                <>
                  About{' '}
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Me
                  </span>
                </>
              }
              id="about-heading"
            />
          </motion.div>
        </motion.div>

        {/* Two-column layout: Image | Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(2.5rem, 5vw, 5rem)',
            alignItems: 'start',
            marginBottom: 'clamp(3rem, 6vw, 5rem)',
          }}
        >
          {/* LEFT: Profile image */}
          <AboutAvatar />

          {/* RIGHT: Bio + Quick facts */}
          <motion.div
            variants={fadeInRight}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}
          >
            {/* Title */}
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                  color: 'var(--text-primary)',
                  margin: 0,
                  marginBottom: '0.35rem',
                  letterSpacing: '-0.02em',
                }}
              >
                {publicProfile.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: 'var(--color-primary-400)',
                  margin: 0,
                  letterSpacing: '0.04em',
                }}
              >
                @ {publicProfile.location}
              </p>
            </div>

            {/* Bio paragraphs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[bio.intro, bio.body, bio.closing].map((paragraph, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(0.9rem, 1.5vw, 1rem)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    margin: 0,
                    maxWidth: '60ch',
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Interests */}
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '0.75rem',
                }}
              >
                Particularly Interested In
              </p>
              <ul
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                }}
              >
                {interests.map((interest) => (
                  <li
                    key={interest}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
                        flexShrink: 0,
                      }}
                    />
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick facts card */}
            <QuickFactsCard />
          </motion.div>
        </motion.div>

        {/* Stat cards row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer}
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
            gap: 'clamp(0.875rem, 2vw, 1.25rem)',
          }}
        >
          {statCards.map((stat, i) => (
            <StatsCard
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              description={stat.description}
              icon={ICON_MAP[stat.iconKey] ?? <FiCode />}
              delay={i * 0.08}
              id={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
