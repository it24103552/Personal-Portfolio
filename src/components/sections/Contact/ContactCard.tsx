/**
 * ContactCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Left-column Contact Information glass card featuring:
 *   - Pulsing green "Available" mono badge
 *   - Email row with Copy (Clipboard API + selection fallback) & Write buttons
 *   - Location row with live Asia/Colombo local time refreshed every 20s
 *   - Availability row with green icon tile and check icon
 *   - Pointer-following radial glow and packet-arrival row highlight
 */

import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { contactInfoData } from '@/data/contactData';
import {
  BriefcaseIcon,
  CheckCircleIcon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
  WriteMailIcon,
} from './ContactIcons';

export interface ContactCardProps {
  emailTileRef: React.RefObject<HTMLDivElement | null>;
  isEmailHighlighted: boolean;
  onShowToast: (message: string) => void;
}

function formatColomboTime(): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Colombo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    return `Local time ${formatted} (UTC+5:30)`;
  } catch {
    return 'Local time (UTC+5:30)';
  }
}

export function ContactCard({
  emailTileRef,
  isEmailHighlighted,
  onShowToast,
}: ContactCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const emailValueRef = useRef<HTMLSpanElement>(null);
  const [localTimeLabel, setLocalTimeLabel] = useState<string>(formatColomboTime);
  const [copiedRecently, setCopiedRecently] = useState(false);

  // Refresh Sri Lanka local time every 20 seconds
  useEffect(() => {
    const update = () => setLocalTimeLabel(formatColomboTime());
    update();
    const interval = window.setInterval(update, 20_000);
    return () => window.clearInterval(interval);
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const selectEmailFallback = () => {
    const target = emailValueRef.current;
    if (target && typeof window !== 'undefined' && window.getSelection) {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    onShowToast('Press Ctrl + C to copy');
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(contactInfoData.email);
        setCopiedRecently(true);
        onShowToast('Email copied to clipboard');
        window.setTimeout(() => setCopiedRecently(false), 1800);
        return;
      }
      selectEmailFallback();
    } catch {
      selectEmailFallback();
    }
  };

  return (
    <div
      ref={cardRef}
      className="contact-glass-card"
      onPointerMove={handlePointerMove}
    >
      {/* Top Header & Pulsing Available Badge */}
      <div className="contact-card-head">
        <div>
          <h3 className="contact-card-title">Contact Information</h3>
          <p className="contact-card-sub">Direct channels to reach me anytime</p>
        </div>

        <span className="contact-badge contact-badge--green">
          <span className="contact-pulse-dot" aria-hidden="true" />
          <span>{contactInfoData.statusBadge}</span>
        </span>
      </div>

      {/* Contact Rows */}
      <address className="contact-info-list">
        {/* Email Row */}
        <div
          className={`contact-info-row${
            isEmailHighlighted ? ' contact-info-row--highlight' : ''
          }`}
        >
          <div ref={emailTileRef} className="contact-icon-tile" aria-hidden="true">
            <MailIcon size={20} />
          </div>

          <div className="contact-info-body">
            <span className="contact-info-label">Email</span>
            <span ref={emailValueRef} className="contact-info-value">
              {contactInfoData.email}
            </span>
          </div>

          <div className="contact-row-actions">
            <button
              type="button"
              className="contact-icon-btn"
              aria-label="Copy email address"
              title="Copy email address"
              onClick={() => {
                void handleCopyEmail();
              }}
            >
              {copiedRecently ? <CheckIcon size={17} /> : <CopyIcon size={17} />}
            </button>

            <a
              href={`mailto:${contactInfoData.email}`}
              className="contact-icon-btn"
              aria-label="Write an email"
              title="Write an email"
            >
              <WriteMailIcon size={17} />
            </a>
          </div>
        </div>

        {/* Location Row with Live Local Time */}
        <div className="contact-info-row">
          <div className="contact-icon-tile" aria-hidden="true">
            <MapPinIcon size={20} />
          </div>

          <div className="contact-info-body">
            <span className="contact-info-label">Location</span>
            <span className="contact-info-value">{contactInfoData.location}</span>
            <span className="contact-local-time">{localTimeLabel}</span>
          </div>
        </div>

        {/* Availability Row */}
        <div className="contact-info-row">
          <div className="contact-icon-tile contact-icon-tile--green" aria-hidden="true">
            <BriefcaseIcon size={20} />
          </div>

          <div className="contact-info-body">
            <span className="contact-info-label">Availability</span>
            <span className="contact-info-value contact-info-avail">
              <CheckCircleIcon size={16} className="contact-avail-check" />
              <span>{contactInfoData.availability}</span>
            </span>
          </div>
        </div>
      </address>
    </div>
  );
}
