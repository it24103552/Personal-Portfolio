/**
 * ContactForm.tsx
 * ─────────────────────────────────────────────────────────────
 * User-facing Contact Form with rich glassmorphism aesthetics,
 * accessible floating focus rings, and validation feedback.
 *
 * FORM BEHAVIOR:
 * Does not implement backend directly. Displays:
 * "Contact functionality will be connected soon." when submitted.
 *
 * // TODO Connect EmailJS
 * To connect EmailJS later:
 * 1. Install @emailjs/browser
 * 2. In useContactForm.ts handleSubmit(), call emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
 */

import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useContactForm } from '@/hooks/useContactForm';

export function ContactForm() {
  const {
    fields,
    errors,
    isSubmitting,
    isSuccess,
    isError,
    handleChange,
    handleSubmit,
    reset,
  } = useContactForm();

  // TODO Connect EmailJS — integrate service ID & template ID inside useContactForm

  return (
    <Card
      variant="glass"
      padding="lg"
      className="relative overflow-hidden border border-white/20 dark:border-white/10 bg-white/75 dark:bg-slate-900/75 backdrop-blur-2xl shadow-xl"
    >
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-primary">Send a Message</h3>
        <p className="text-xs sm:text-sm text-text-muted mt-1">
          Have a project idea, internship inquiry, or question? Fill out the form below.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success-banner"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h4 className="text-base font-bold text-emerald-700 dark:text-emerald-300">
              Message Received!
            </h4>
            <p className="mt-2 text-sm text-emerald-800 dark:text-emerald-200 font-medium">
              Contact functionality will be connected soon.
            </p>
            <div className="mt-5">
              <Button
                variant="outline"
                size="sm"
                onClick={reset}
                className="border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10"
              >
                Send Another Message
              </Button>
            </div>
          </motion.div>
        ) : (
          <form
            key="contact-form"
            onSubmit={(e) => {
              void handleSubmit(e);
            }}
            noValidate
            className="space-y-5"
          >
            {/* Full Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-1.5"
              >
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={fields.name}
                onChange={handleChange}
                placeholder="John Doe"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={`w-full rounded-xl border px-4 py-3 text-sm text-text-primary bg-surface/60 dark:bg-slate-800/60 placeholder:text-text-muted/60 transition-all focus:outline-none focus:ring-2 ${
                  errors.name
                    ? 'border-red-500 focus:ring-red-500/50'
                    : 'border-border focus:border-brand-primary focus:ring-brand-primary/30'
                }`}
              />
              {errors.name && (
                <p id="name-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-1.5"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={fields.email}
                onChange={handleChange}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`w-full rounded-xl border px-4 py-3 text-sm text-text-primary bg-surface/60 dark:bg-slate-800/60 placeholder:text-text-muted/60 transition-all focus:outline-none focus:ring-2 ${
                  errors.email
                    ? 'border-red-500 focus:ring-red-500/50'
                    : 'border-border focus:border-brand-primary focus:ring-brand-primary/30'
                }`}
              />
              {errors.email && (
                <p id="email-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Subject Field */}
            <div>
              <label
                htmlFor="subject"
                className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-1.5"
              >
                Subject <span className="text-red-500">*</span>
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={fields.subject}
                onChange={handleChange}
                placeholder="Internship Opportunity / Collaboration / Inquiry"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
                className={`w-full rounded-xl border px-4 py-3 text-sm text-text-primary bg-surface/60 dark:bg-slate-800/60 placeholder:text-text-muted/60 transition-all focus:outline-none focus:ring-2 ${
                  errors.subject
                    ? 'border-red-500 focus:ring-red-500/50'
                    : 'border-border focus:border-brand-primary focus:ring-brand-primary/30'
                }`}
              />
              {errors.subject && (
                <p id="subject-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.subject}
                </p>
              )}
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-1.5"
              >
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={fields.message}
                onChange={handleChange}
                placeholder="Tell me about your project, team, or opportunity..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`w-full rounded-xl border px-4 py-3 text-sm text-text-primary bg-surface/60 dark:bg-slate-800/60 placeholder:text-text-muted/60 transition-all focus:outline-none focus:ring-2 resize-y ${
                  errors.message
                    ? 'border-red-500 focus:ring-red-500/50'
                    : 'border-border focus:border-brand-primary focus:ring-brand-primary/30'
                }`}
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submission Error Alert */}
            {isError && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-600 dark:text-red-400"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>Unable to send your message right now. Please try again or reach out via email.</span>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={isSubmitting}
                rightIcon={
                  isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )
                }
              >
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
              </Button>
            </div>
          </form>
        )}
      </AnimatePresence>
    </Card>
  );
}
