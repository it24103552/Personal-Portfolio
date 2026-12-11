/**
 * src/components/sections/Journey/EducationCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Dedicated premium Education card displaying academic details,
 * expected graduation, and "Current Undergraduate" status badge.
 */

import { motion } from 'framer-motion';
import { FiBookOpen, FiMapPin, FiCalendar, FiCheckCircle } from 'react-icons/fi';
import type { EducationData } from '@/types/journey.types';

export interface EducationCardProps {
  data: EducationData;
}

export function EducationCard({ data }: EducationCardProps) {
  return (
    <motion.article
      aria-label={`${data.degree} at ${data.university}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        y: -6,
        boxShadow: '0 25px 60px rgba(99,102,241,0.22)',
      }}
      className="w-full rounded-3xl p-6 md:p-10 relative overflow-hidden transition-all duration-300"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
    >
      {/* Subtle corner gradient decorative glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(99,102,241,0.18) 0%, rgba(139,92,246,0.05) 50%, transparent 70%)',
        }}
      />

      {/* Top row: University & Status badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
            style={{
              background: 'rgba(99, 102, 241, 0.12)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              color: 'var(--color-primary-400)',
            }}
          >
            <FiBookOpen className="w-6 h-6" />
          </div>

          <div>
            <span
              className="text-xs uppercase tracking-wider font-semibold block mb-0.5"
              style={{ color: 'var(--text-muted)' }}
            >
              University
            </span>
            <h4
              className="text-lg md:text-xl font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              {data.university}
            </h4>
          </div>
        </div>

        {/* Current Undergraduate Badge */}
        <div className="self-start sm:self-center">
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold"
            style={{
              background: 'rgba(99, 102, 241, 0.15)',
              color: 'var(--color-primary-400)',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              boxShadow: '0 0 15px rgba(99, 102, 241, 0.15)',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            {data.badge}
          </span>
        </div>
      </div>

      {/* Degree & Metadata */}
      <div className="mb-6">
        <h3
          className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3"
          style={{ color: 'var(--text-primary)' }}
        >
          {data.degree}
        </h3>

        <div className="flex flex-wrap items-center gap-4 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          <span className="inline-flex items-center gap-1.5">
            <FiCalendar className="w-4 h-4 text-primary-400" />
            Expected Graduation: <strong style={{ color: 'var(--text-primary)' }}>{data.expectedGraduation}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FiMapPin className="w-4 h-4 text-primary-400" />
            {data.country}
          </span>
        </div>
      </div>

      {/* Description */}
      {data.description && (
        <p
          className="text-base leading-relaxed mb-6"
          style={{ color: 'var(--text-secondary)' }}
        >
          {data.description}
        </p>
      )}

      {/* Highlight Points */}
      {data.highlights && data.highlights.length > 0 && (
        <div
          className="pt-6 border-t grid grid-cols-1 md:grid-cols-3 gap-4"
          style={{ borderColor: 'var(--border)' }}
        >
          {data.highlights.map((highlight, index) => (
            <div key={index} className="flex items-start gap-2.5">
              <FiCheckCircle
                className="w-4 h-4 shrink-0 mt-1"
                style={{ color: 'var(--color-primary-400)' }}
              />
              <span className="text-sm leading-snug" style={{ color: 'var(--text-secondary)' }}>
                {highlight}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.article>
  );
}
