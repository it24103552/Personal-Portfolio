/**
 * NotFoundPage.tsx
 * ─────────────────────────────────────────────────────────────
 * 404 page served for any unknown route.
 * Uses PageWrapper so Navbar, Footer, BackToTop and ScrollProgressBar
 * are consistent with the rest of the site.
 */

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { staggerContainer, fadeInUp } from '@/lib/motion';

export default function NotFoundPage() {
  return (
    <PageWrapper>
      <div className="flex min-h-[80vh] flex-col items-center justify-center gap-6 px-4 py-24 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Large 404 numeral */}
          <motion.div variants={fadeInUp} aria-hidden="true">
            <span
              className="gradient-text"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(6rem, 20vw, 10rem)',
                fontWeight: 900,
                lineHeight: 1,
                display: 'block',
              }}
            >
              404
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeInUp}
            className="text-2xl font-bold text-text-primary md:text-3xl"
          >
            Page Not Found
          </motion.h1>

          {/* Body */}
          <motion.p
            variants={fadeInUp}
            className="max-w-sm text-base text-text-secondary"
          >
            The page you're looking for doesn't exist or may have been moved.
          </motion.p>

          {/* CTA */}
          <motion.div variants={fadeInUp}>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              style={{ background: 'var(--gradient-primary)' }}
            >
              ← Back to Portfolio
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
