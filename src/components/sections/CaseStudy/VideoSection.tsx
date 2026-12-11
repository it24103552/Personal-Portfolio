/**
 * CaseStudy/VideoSection.tsx
 * ─────────────────────────────────────────────────────────────
 * Embedded video demo section.
 * Shows an embedded player when demo URL exists,
 * or a styled TODO placeholder when it is null.
 */

import { motion } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';
import { fadeInUp } from '@/lib/motion';

export interface VideoSectionProps {
  demoUrl: string | null | undefined;
  projectTitle: string;
}

const ALLOWED_EMBED_HOSTS = new Set([
  'www.youtube.com',
  'youtube.com',
  'www.youtube-nocookie.com',
  'player.vimeo.com',
  'www.loom.com',
]);

function getSafeEmbedUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    if (!ALLOWED_EMBED_HOSTS.has(parsed.hostname)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function VideoSection({ demoUrl, projectTitle }: VideoSectionProps) {
  const safeDemoUrl = getSafeEmbedUrl(demoUrl);

  return (
    <section id="demo" style={{ padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
      >
        <div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-primary-400)',
              fontWeight: 600,
            }}
          >
            Demo
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              margin: '0.5rem 0 0',
            }}
          >
            Video Demo
          </h2>
        </div>

        {safeDemoUrl ? (
          /* Embedded video */
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 9',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-xl)',
            }}
          >
            <iframe
              src={safeDemoUrl}
              title={`${projectTitle} — Demo Video`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-presentation"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 'none',
              }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          /* TODO placeholder */
          <div
            style={{
              width: '100%',
              minHeight: '320px',
              borderRadius: '20px',
              border: '2px dashed var(--border-strong)',
              background: 'var(--bg-secondary)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              padding: '3rem',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Decorative rings */}
            <div
              aria-hidden
              style={{
                position: 'absolute',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                border: '1px solid rgba(99,102,241,0.08)',
              }}
            />
            <div
              aria-hidden
              style={{
                position: 'absolute',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                border: '1px solid rgba(99,102,241,0.05)',
              }}
            />

            {/* Play button */}
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'rgba(99,102,241,0.10)',
                border: '1px solid rgba(99,102,241,0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-primary-400)',
                fontSize: '1.5rem',
                position: 'relative',
              }}
            >
              <FiPlay />
            </div>

            <div style={{ textAlign: 'center', position: 'relative' }}>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: 'var(--color-primary-400)',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  margin: '0 0 4px',
                }}
              >
                COMING SOON
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                  color: 'var(--text-muted)',
                  margin: 0,
                }}
              >
                Demonstration video coming soon
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
