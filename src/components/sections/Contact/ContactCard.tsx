/**
 * ContactCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Glassmorphism contact information card displaying email, phone,
 * location, availability, and an animated "Available" status badge.
 */

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Briefcase, CheckCircle2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { contactInfoData } from '@/data/contactData';

export function ContactCard() {
  return (
    <Card
      variant="glass"
      padding="lg"
      className="group relative overflow-hidden border border-white/20 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:border-brand-primary/40"
    >
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-primary/10 blur-3xl transition-opacity duration-500 group-hover:bg-brand-primary/20"
      />

      {/* Top Header & Status Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-border/60">
        <div>
          <h3 className="text-lg font-bold text-text-primary">
            Contact Information
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            Direct channels to reach me anytime
          </p>
        </div>

        {/* Animated Status Badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 dark:bg-emerald-500/10 px-3.5 py-1.5 border border-emerald-500/30">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {contactInfoData.statusBadge}
          </span>
        </div>
      </div>

      {/* Contact Details List */}
      <address className="not-italic mt-6 space-y-5">
        {/* Email */}
        <motion.a
          href={`mailto:${contactInfoData.email}`}
          whileHover={{ x: 4 }}
          className="flex items-start gap-4 p-3 -mx-3 rounded-xl transition-colors hover:bg-white/50 dark:hover:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-brand-primary"
          aria-label={`Send email to ${contactInfoData.email}`}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary group-hover:scale-105 transition-transform">
            <Mail className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Email
            </div>
            <div className="mt-0.5 text-sm font-semibold text-text-primary break-all">
              {contactInfoData.email}
            </div>
          </div>
        </motion.a>

        {/* Phone (rendered only when explicitly configured via public profile / env) */}
        {contactInfoData.phone && (
          <motion.a
            href={`tel:${contactInfoData.phone}`}
            whileHover={{ x: 4 }}
            className="flex items-start gap-4 p-3 -mx-3 rounded-xl transition-colors hover:bg-white/50 dark:hover:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-brand-primary"
            aria-label={`Call ${contactInfoData.phone}`}
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500 group-hover:scale-105 transition-transform">
              <Phone className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium uppercase tracking-wider text-text-muted">
                Phone
              </div>
              <div className="mt-0.5 text-sm font-semibold text-text-primary">
                {contactInfoData.phone}
              </div>
            </div>
          </motion.a>
        )}

        {/* Location */}
        <div className="flex items-start gap-4 p-3 -mx-3 rounded-xl">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
            <MapPin className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Location
            </div>
            <div className="mt-0.5 text-sm font-semibold text-text-primary">
              {contactInfoData.location}
            </div>
          </div>
        </div>

        {/* Availability */}
        <div className="flex items-start gap-4 p-3 -mx-3 rounded-xl">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
            <Briefcase className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Availability
            </div>
            <div className="mt-0.5 text-sm font-semibold text-text-primary flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>{contactInfoData.availability}</span>
            </div>
          </div>
        </div>
      </address>
    </Card>
  );
}
