/**
 * CaseStudy/Gallery.tsx
 * ─────────────────────────────────────────────────────────────
 * Responsive screenshot gallery.
 * Shows actual images when provided; placeholder cards when empty.
 */

import { motion } from 'framer-motion';
import { staggerContainerSlow, scaleInUp } from '@/lib/motion';

interface PlaceholderCardProps {
  index: number;
}

function PlaceholderCard({ index }: PlaceholderCardProps) {
  return (
    <motion.div
      variants={scaleInUp}
      style={{
        aspectRatio: '16 / 9',
        borderRadius: '16px',
        border: '2px dashed var(--border-strong)',
        background: 'var(--bg-secondary)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        cursor: 'default',
      }}
    >
      <span style={{ fontSize: '2rem', opacity: 0.4 }}>🖼️</span>
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          color: 'var(--color-primary-400)',
          fontWeight: 600,
          letterSpacing: '0.05em',
          margin: 0,
          opacity: 0.6,
        }}
      >
        Preview {index + 1} — Coming Soon
      </p>
    </motion.div>
  );
}

interface ScreenshotCardProps {
  src: string;
  alt: string;
  index: number;
}

function ScreenshotCard({ src, alt, index }: ScreenshotCardProps) {
  return (
    <motion.div
      variants={scaleInUp}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      style={{
        aspectRatio: '16 / 9',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid var(--border)',
        cursor: 'zoom-in',
        position: 'relative',
      }}
    >
      <img
        src={src}
        alt={`${alt} — Screenshot ${index + 1}`}
        loading="lazy"
        decoding="async"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          transition: 'transform 0.4s ease',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget).style.transform = 'scale(1.04)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget).style.transform = 'scale(1)';
        }}
      />
    </motion.div>
  );
}

const PLACEHOLDER_COUNT = 4;

export interface GalleryProps {
  images: string[];
  projectTitle: string;
}

export function Gallery({ images, projectTitle }: GalleryProps) {
  const hasImages = images.length > 0;

  return (
    <section id="screenshots" style={{ padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
      <motion.div
        variants={staggerContainerSlow}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
      >
        <motion.div variants={scaleInUp}>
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
            Screenshots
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
            Application Screenshots
          </h2>
          {!hasImages && (
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.875rem',
                color: 'var(--text-muted)',
                marginTop: '0.5rem',
              }}
            >
              Screenshots will be added here soon.
            </p>
          )}
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem',
          }}
        >
          {hasImages
            ? images.map((src, i) => (
                <ScreenshotCard key={src} src={src} alt={projectTitle} index={i} />
              ))
            : Array.from({ length: PLACEHOLDER_COUNT }, (_, i) => (
                <PlaceholderCard key={i} index={i} />
              ))}
        </div>
      </motion.div>
    </section>
  );
}
