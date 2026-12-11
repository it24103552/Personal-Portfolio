/**
 * Footer.tsx — Layout Organism
 * ─────────────────────────────────────────────────────────────
 * Modern developer footer displaying:
 * - Madushan A.H.K. | Full Stack Developer
 * - Mission statement
 * - Quick navigation (Home, About, Projects, Contact)
 * - Animated social icons (GitHub, LinkedIn, Facebook) with TODO placeholders
 * - Copyright & tech stack details
 */

import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiFacebook } from 'react-icons/fi';
import { footerData } from '@/data/footerData';

const FOOTER_ICON_MAP = {
  GitHub: FiGithub,
  LinkedIn: FiLinkedin,
  Facebook: FiFacebook,
} as const;

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      void navigate(sectionId === 'hero' ? '/' : `/#${sectionId}`);
      return;
    }
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative border-t border-border/80 bg-surface/80 dark:bg-slate-900/90 backdrop-blur-md overflow-hidden text-text-secondary">
      {/* Subtle top gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-primary/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-border/60">
          {/* Brand & Bio (md:col-span-6) */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xl font-black tracking-tight text-text-primary">
                {footerData.name}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-primary/15 text-brand-primary border border-brand-primary/30">
                {footerData.role}
              </span>
            </div>
            <p className="text-sm text-text-muted max-w-md leading-relaxed">
              {footerData.tagline}
            </p>
          </div>

          {/* Navigation Links (md:col-span-3) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Navigation
            </h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2.5">
                {footerData.navigation.map((item) => (
                  <li key={item.sectionId}>
                    <a
                      href={item.href}
                      onClick={(e) => handleSmoothScroll(e, item.sectionId)}
                      className="text-sm text-text-muted hover:text-brand-primary transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social Connect (md:col-span-3) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              {footerData.socialLinks.map((social) => {
                const IconComponent = FOOTER_ICON_MAP[social.platform];

                if (!social.url) {
                  return (
                    <span
                      key={social.platform}
                      aria-disabled="true"
                      title={`${social.platform} profile coming soon`}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-raised/50 dark:bg-slate-800/40 border border-dashed border-border/70 text-text-muted/50 cursor-not-allowed"
                    >
                      <IconComponent className="h-4 w-4" />
                    </span>
                  );
                }

                return (
                  <motion.a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-raised dark:bg-slate-800 border border-border text-text-muted hover:text-brand-primary hover:border-brand-primary/40 transition-colors shadow-sm"
                  >
                    <IconComponent className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Built With */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>{footerData.copyright}</p>
          <p className="text-center sm:text-right">{footerData.techStackNote}</p>
        </div>
      </div>
    </footer>
  );
}
