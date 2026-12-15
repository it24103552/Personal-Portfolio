/**
 * Contact.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * Redesigned Contact section ("Let’s Build Something Together"):
 *   - Whole-heading gradient header + existing subtitle
 *   - Two-column layout (5fr left stack / 7fr right form card)
 *   - Left stack: Contact Information, Connect online, Resume
 *   - Right column: ContactForm with validation, progress bar,
 *     subject quick picks, Ctrl+Enter submit, and success state
 *   - Signature full-viewport Bezier transmission canvas & toast pill
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { SECTION_IDS } from '@/constants';
import { contactSectionHeader } from '@/data/contactData';
import { ContactCard } from './ContactCard';
import { ContactForm } from './ContactForm';
import { ResumeCard } from './ResumeCard';
import { SocialButtons } from './SocialButtons';
import { TransmissionCanvas, type TransmissionHandle } from './TransmissionCanvas';
import './Contact.css';

export function Contact() {
  const emailTileRef = useRef<HTMLDivElement>(null);
  const txCanvasRef = useRef<TransmissionHandle>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [isEmailHighlighted, setIsEmailHighlighted] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  const triggerEmailHighlight = useCallback(() => {
    setIsEmailHighlighted(true);
    if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = window.setTimeout(() => {
      setIsEmailHighlighted(false);
    }, 1400);
  }, []);

  const handleTransmit = useCallback(
    async (sendButtonEl: HTMLElement | null) => {
      if (!txCanvasRef.current) return;
      await txCanvasRef.current.play({
        startEl: sendButtonEl,
        endEl: emailTileRef.current,
        onArrive: triggerEmailHighlight,
      });
    },
    [triggerEmailHighlight]
  );

  return (
    <section
      id={SECTION_IDS.contact}
      aria-labelledby="contact-heading"
      className="contact-section"
    >
      {/* Subtle ambient indigo/cyan background depth */}
      <div className="contact-ambient" aria-hidden="true">
        <div className="contact-ambient-orb contact-ambient-orb--tl" />
        <div className="contact-ambient-orb contact-ambient-orb--br" />
      </div>

      <div className="contact-container">
        {/* Section Header */}
        <header className="contact-header">
          <h2 id="contact-heading" className="contact-heading">
            {contactSectionHeader.title}
          </h2>
          <p className="contact-subtitle">{contactSectionHeader.subtitle}</p>
        </header>

        {/* Two-Column Grid: 5fr left stack / 7fr right form card */}
        <div className="contact-grid">
          <div className="contact-left-stack">
            <ContactCard
              emailTileRef={emailTileRef}
              isEmailHighlighted={isEmailHighlighted}
              onShowToast={showToast}
            />
            <SocialButtons />
            <ResumeCard />
          </div>

          <ContactForm onTransmit={handleTransmit} />
        </div>
      </div>

      {/* Fixed Full-Viewport Transmission Canvas */}
      <TransmissionCanvas ref={txCanvasRef} />

      {/* Bottom-Center Copy Toast Pill */}
      {toastMessage && (
        <div role="status" aria-live="polite" className="contact-toast">
          {toastMessage}
        </div>
      )}
    </section>
  );
}
