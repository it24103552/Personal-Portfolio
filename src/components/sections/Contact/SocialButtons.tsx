/**
 * SocialButtons.tsx
 * ─────────────────────────────────────────────────────────────
 * Premium animated social buttons for GitHub, LinkedIn, and Facebook.
 * Every icon is animated with Framer Motion.
 */

import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiFacebook, FiExternalLink } from 'react-icons/fi';
import { contactSocialButtons } from '@/data/contactData';

const ICON_MAP = {
  GitHub: FiGithub,
  LinkedIn: FiLinkedin,
  Facebook: FiFacebook,
} as const;

export function SocialButtons() {
  return (
    <div className="space-y-3">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted px-1">
        Connect Online
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {contactSocialButtons.map((social) => {
          const IconComponent = ICON_MAP[social.platform];

          if (!social.url) {
            return (
              <div
                key={social.id}
                aria-disabled="true"
                title={`${social.platform} profile coming soon`}
                className="relative flex items-center justify-between gap-3 p-3.5 rounded-xl border border-dashed border-border/70 bg-surface-raised/40 dark:bg-slate-800/30 opacity-60 cursor-not-allowed"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary/10 text-text-muted">
                    <IconComponent className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-semibold text-text-muted">
                    {social.platform}
                  </span>
                </div>
              </div>
            );
          }

          return (
            <motion.a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.ariaLabel}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group relative flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border/80 bg-surface-raised/80 dark:bg-slate-800/60 backdrop-blur-md shadow-sm hover:shadow-md hover:border-brand-primary/50 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                {/* Animated Icon Wrapper */}
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors"
                >
                  <IconComponent className="h-4 w-4" />
                </motion.div>
                <span className="text-sm font-semibold text-text-primary">
                  {social.platform}
                </span>
              </div>

              <FiExternalLink className="h-3.5 w-3.5 text-text-muted opacity-60 group-hover:opacity-100 group-hover:text-brand-primary transition-all" />
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}
