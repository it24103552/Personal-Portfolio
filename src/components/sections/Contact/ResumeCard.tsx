/**
 * ResumeCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Card displaying resume download status with a "Coming Soon" badge.
 *
 * HOW TO ENABLE RESUME DOWNLOAD:
 * 1. Put your PDF file inside `/public/resume/Madushan_AHK_Resume.pdf`.
 * 2. In `src/data/contactData.ts`, set `resumeFileUrl: '/resume/Madushan_AHK_Resume.pdf'`
 *    and set `disabled: false`.
 * The button below will automatically become active and trigger file download!
 */

import { FileText, Download, Clock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { resumeCardData } from '@/data/contactData';

export function ResumeCard() {
  const { title, description, buttonText, disabled, badgeText, resumeFileUrl } = resumeCardData;

  return (
    <Card
      variant="glass"
      padding="md"
      className="border border-white/20 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl transition-all duration-300 hover:border-brand-primary/30"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-text-primary">{title}</h3>
            <p className="text-xs text-text-muted mt-0.5">{description}</p>
          </div>
        </div>

        {/* Status Badge */}
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400 border border-amber-500/25 shrink-0">
          <Clock className="h-3 w-3" />
          {badgeText}
        </span>
      </div>

      <div className="mt-5">
        {disabled || !resumeFileUrl ? (
          <Button
            variant="secondary"
            size="sm"
            disabled
            leftIcon={<Download className="h-4 w-4" />}
            className="w-full justify-center opacity-60 cursor-not-allowed"
          >
            {buttonText}
          </Button>
        ) : (
          <a
            href={resumeFileUrl}
            download
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            style={{ background: 'var(--gradient-brand)' }}
          >
            <Download className="h-4 w-4" />
            <span>{buttonText}</span>
          </a>
        )}
      </div>
    </Card>
  );
}
