/**
 * src/components/sections/Journey/CertificateCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Beautiful certification card featuring issuer details, description,
 * and a disabled "View Certificate" button showing "Coming Soon".
 */

import { motion } from 'framer-motion';
import { FiAward, FiExternalLink, FiLock } from 'react-icons/fi';
import type { CertificationData } from '@/types/journey.types';

export interface CertificateCardProps {
  certificate: CertificationData;
  index?: number;
}

export function CertificateCard({ certificate, index = 0 }: CertificateCardProps) {
  return (
    <motion.article
      aria-label={`${certificate.title} by ${certificate.issuer}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      whileHover={{
        y: -5,
        boxShadow: '0 20px 45px rgba(99,102,241,0.18)',
      }}
      className="flex flex-col justify-between rounded-2xl p-6 md:p-7 relative transition-all duration-300"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(99,102,241,0.45)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
    >
      <div>
        {/* Top Header Row */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              background: 'rgba(99, 102, 241, 0.12)',
              color: 'var(--color-primary-400)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
            }}
          >
            {certificate.issuer}
          </span>

          {certificate.year && (
            <span
              className="text-xs font-mono"
              style={{ color: 'var(--text-muted)' }}
            >
              {certificate.year}
            </span>
          )}
        </div>

        {/* Certificate Icon & Title */}
        <div className="flex items-start gap-3.5 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
            style={{
              background: 'rgba(16, 185, 129, 0.12)',
              color: '#10b981',
              border: '1px solid rgba(16, 185, 129, 0.25)',
            }}
          >
            <FiAward className="w-5 h-5" />
          </div>

          <h4
            className="text-lg font-bold leading-snug"
            style={{ color: 'var(--text-primary)' }}
          >
            {certificate.title}
          </h4>
        </div>

        {/* Description */}
        <p
          className="text-sm leading-relaxed mb-6"
          style={{ color: 'var(--text-secondary)' }}
        >
          {certificate.description}
        </p>
      </div>

      {/* Footer / Credential Action & Status Badge */}
      <div className="pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: 'var(--border)' }}>
        {certificate.credentialUrl && certificate.disabled === false ? (
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90"
            style={{
              background: 'rgba(99, 102, 241, 0.12)',
              color: 'var(--color-primary-400)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
            }}
          >
            <FiExternalLink className="w-3.5 h-3.5" />
            {certificate.buttonText || 'View Certificate'}
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-not-allowed transition-all"
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border)',
            }}
          >
            <FiLock className="w-3.5 h-3.5" />
            {certificate.buttonText || 'View Certificate'}
          </button>
        )}

        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
          style={
            certificate.statusText?.toLowerCase() === 'completed'
              ? {
                  background: 'rgba(16, 185, 129, 0.12)',
                  color: '#10b981',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                }
              : {
                  background: 'rgba(245, 158, 11, 0.12)',
                  color: '#f59e0b',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                }
          }
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              certificate.statusText?.toLowerCase() === 'completed'
                ? 'bg-emerald-400'
                : 'bg-amber-400 animate-pulse'
            }`}
          />
          {certificate.statusText || 'Coming Soon'}
        </span>
      </div>
    </motion.article>
  );
}
