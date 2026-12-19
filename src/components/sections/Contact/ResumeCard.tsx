/**
 * ResumeCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Glass Resume card showing an amber file tile, "Resume" title,
 * amber "Coming Soon" badge with clock icon (hidden when a real
 * resume URL is set), description, and a full-width download button.
 */

import type React from 'react';
import { useRef } from 'react';
import { resumeCardData } from '@/data/contactData';
import { ClockIcon, DownloadIcon, FileTextIcon, LockIcon } from './ContactIcons';

export function ResumeCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const {
    title,
    description,
    buttonText,
    disabled,
    badgeText,
    resumeFileUrl,
    resumeFileName,
  } = resumeCardData;

  const isAvailable = !disabled && Boolean(resumeFileUrl);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      className="contact-glass-card"
      onPointerMove={handlePointerMove}
    >
      <div className="contact-resume-top">
        <div className="contact-resume-lead">
          <div className="contact-icon-tile contact-icon-tile--amber" aria-hidden="true">
            <FileTextIcon size={20} />
          </div>
          <div>
            <h3 className="contact-card-title">{title}</h3>
            <p className="contact-resume-desc">{description}</p>
          </div>
        </div>

        {!isAvailable && (
          <span className="contact-badge contact-badge--amber">
            <ClockIcon size={13} />
            <span>{badgeText}</span>
          </span>
        )}
      </div>

      {isAvailable && resumeFileUrl ? (
        <a
          href={resumeFileUrl}
          download={resumeFileName}
          aria-label="Download Resume (PDF)"
          className="contact-btn-primary"
        >
          <DownloadIcon size={17} />
          <span>{buttonText}</span>
        </a>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="contact-resume-disabled"
        >
          <LockIcon size={16} />
          <span>{buttonText}</span>
        </button>
      )}
    </div>
  );
}
