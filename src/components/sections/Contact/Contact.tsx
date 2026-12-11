/**
 * Contact.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * Master Contact section ("Let's Build Something Together") combining:
 * - Left side: ContactCard, SocialButtons, ResumeCard, QuickLinks, CurrentFocusCard
 * - Right side: ContactForm
 *
 * Fully responsive: stacks vertically on mobile, balanced 12-column grid on desktop.
 */

import { motion } from 'framer-motion';
import { SECTION_IDS } from '@/constants';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight } from '@/lib/motion';
import { contactSectionHeader } from '@/data/contactData';
import { ContactCard } from './ContactCard';
import { SocialButtons } from './SocialButtons';
import { ResumeCard } from './ResumeCard';
import { QuickLinks } from './QuickLinks';
import { CurrentFocusCard } from './CurrentFocusCard';
import { ContactForm } from './ContactForm';

export function Contact() {
  return (
    <section
      id={SECTION_IDS.contact}
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Decorative ambient lighting background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/4 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-primary/10 blur-[120px]" />
        <div className="absolute right-1/4 bottom-10 h-80 w-80 translate-x-1/3 rounded-full bg-brand-secondary/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <SectionHeading
            id="contact-heading"
            overline={contactSectionHeader.overline}
            title={contactSectionHeader.title}
            description={contactSectionHeader.subtitle}
          />
        </motion.div>

        {/* Responsive Layout: Left Info & Right Form */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* Left Column: Contact Cards & Quick Navigation (5 cols on lg) */}
          <motion.div
            variants={fadeInLeft}
            className="lg:col-span-5 space-y-6"
          >
            {/* Main Contact Glass Card */}
            <ContactCard />

            {/* Social Buttons */}
            <SocialButtons />

            {/* Resume Card */}
            <ResumeCard />

            {/* Current Focus Card */}
            <CurrentFocusCard />

            {/* Quick Links Card */}
            <QuickLinks />
          </motion.div>

          {/* Right Column: Interactive Contact Form (7 cols on lg) */}
          <motion.div
            variants={fadeInRight}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
