/**
 * ContactForm.tsx
 * ─────────────────────────────────────────────────────────────
 * Right-column glass Contact Form card featuring:
 *   - 4px live validity progress bar (0% -> 100%)
 *   - Sentence-case bold labels, 16px rounded inputs, focus glow rings
 *   - Subject quick-pick toggle chips (focuses message box on pick)
 *   - Live mono "0 / 1000" message counter + Ctrl/Cmd+Enter submit
 *   - Custom validation (blur if non-empty, live on invalid, focus first invalid)
 *   - Preserved async submit handler via useContactForm with transmission
 *     animation callback, animated SVG checkmark success state, and inline
 *     error banner with mailto link + Try again action.
 */

import type React from 'react';
import { useCallback, useMemo, useRef } from 'react';
import { contactInfoData, contactSubjectPresets } from '@/data/contactData';
import { useContactForm, type ContactFieldName } from '@/hooks/useContactForm';
import { AlertCircleIcon, SendIcon } from './ContactIcons';

export interface ContactFormProps {
  onTransmit: (sendButtonEl: HTMLElement | null) => Promise<void>;
}

export function ContactForm({ onTransmit }: ContactFormProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const submitBtnRef = useRef<HTMLButtonElement>(null);

  const formOptions = useMemo(
    () => ({
      onBeforeSuccess: () => onTransmit(submitBtnRef.current),
    }),
    [onTransmit]
  );

  const {
    fields,
    errors,
    progressPercent,
    submittedFirstName,
    handleChange,
    handleBlur,
    selectSubjectPreset,
    handleSubmit,
    submitForm,
    reset,
    isSubmitting,
    isSuccess,
    isError,
  } = useContactForm(formOptions);

  const focusField = useCallback((field: ContactFieldName) => {
    const map: Record<ContactFieldName, HTMLInputElement | HTMLTextAreaElement | null> = {
      name: nameRef.current,
      email: emailRef.current,
      subject: subjectRef.current,
      message: messageRef.current,
    };
    map[field]?.focus();
  }, []);

  const onFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    const firstInvalid = await handleSubmit(event);
    if (firstInvalid) {
      focusField(firstInvalid);
    }
  };

  const handleRetry = async () => {
    const firstInvalid = await submitForm();
    if (firstInvalid) {
      focusField(firstInvalid);
    }
  };

  const handlePresetClick = (preset: string) => {
    selectSubjectPreset(preset);
    messageRef.current?.focus();
  };

  const handleMessageKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      if (!isSubmitting) {
        formRef.current?.requestSubmit();
      }
    }
  };

  const handleResetAndFocus = () => {
    reset();
    requestAnimationFrame(() => {
      nameRef.current?.focus();
    });
  };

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
      {isSuccess ? (
        <div className="contact-success" role="status" aria-live="polite">
          <svg
            className="contact-success-icon"
            viewBox="0 0 84 84"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <circle
              className="contact-success-circle"
              cx="42"
              cy="42"
              r="38"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              className="contact-success-check"
              d="M26 43.5 37 54.5 58 31.5"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <h3 className="contact-success-heading">Message sent</h3>
          <p className="contact-success-text">
            Thanks, {submittedFirstName || 'friend'}. Your message is on its way to{' '}
            {contactInfoData.recipientFirstName}.
          </p>

          <button
            type="button"
            className="contact-success-btn"
            onClick={handleResetAndFocus}
          >
            Send another message
          </button>
        </div>
      ) : (
        <>
          <div className="contact-form-head">
            <h3 className="contact-form-title">Send a Message</h3>
            <p className="contact-form-sub">
              Have a project idea, internship inquiry, or question? Fill out the form below.
            </p>
          </div>

          {/* 4px Progress Bar (0%, 25%, 50%, 75%, 100%) */}
          <div className="contact-progress-track" aria-hidden="true">
            <div
              className="contact-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <form
            ref={formRef}
            className="contact-form"
            noValidate
            onSubmit={(e) => {
              void onFormSubmit(e);
            }}
          >
            {/* Full name */}
            <div className="contact-field">
              <label htmlFor="contact-name" className="contact-label">
                Full name
                <span className="contact-req" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={fields.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="John Doe"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className="contact-input"
              />
              {errors.name && (
                <p id="contact-name-error" role="alert" className="contact-field-error">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="contact-field">
              <label htmlFor="contact-email" className="contact-label">
                Email
                <span className="contact-req" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={fields.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className="contact-input"
              />
              {errors.email && (
                <p id="contact-email-error" role="alert" className="contact-field-error">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Subject + Quick-pick chips */}
            <div className="contact-field">
              <label htmlFor="contact-subject" className="contact-label">
                Subject
                <span className="contact-req" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={subjectRef}
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={fields.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Internship Opportunity / Collaboration / Inquiry"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className="contact-input"
              />

              <div className="contact-presets" role="group" aria-label="Subject quick picks">
                {contactSubjectPresets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={fields.subject === preset}
                    className="contact-preset-chip"
                    onClick={() => handlePresetClick(preset)}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              {errors.subject && (
                <p id="contact-subject-error" role="alert" className="contact-field-error">
                  {errors.subject}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="contact-field">
              <div className="contact-label-row">
                <label htmlFor="contact-message" className="contact-label">
                  Message
                  <span className="contact-req" aria-hidden="true">
                    *
                  </span>
                </label>
                <span className="contact-char-count" aria-live="polite">
                  {fields.message.length} / 1000
                </span>
              </div>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                required
                minLength={10}
                maxLength={1000}
                rows={5}
                value={fields.message}
                onChange={handleChange}
                onBlur={handleBlur}
                onKeyDown={handleMessageKeyDown}
                placeholder="Tell me about your project, team, or opportunity..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="contact-textarea"
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="contact-field-error">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Failure state alert above Send button */}
            {isError && (
              <div role="alert" className="contact-submit-error">
                <span className="contact-submit-error-text">
                  <AlertCircleIcon size={17} />
                  <span>
                    Something went wrong. Please try again or email me directly (
                    <a href={`mailto:${contactInfoData.email}`}>{contactInfoData.email}</a>).
                  </span>
                </span>
                <button
                  type="button"
                  className="contact-retry-btn"
                  onClick={() => {
                    void handleRetry();
                  }}
                >
                  Try again
                </button>
              </div>
            )}

            {/* Submit button + Ctrl+Enter tip */}
            <div>
              <button
                ref={submitBtnRef}
                type="submit"
                disabled={isSubmitting}
                className="contact-btn-primary"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                <SendIcon size={17} />
              </button>
              <p className="contact-submit-tip">
                Tip: press Ctrl + Enter in the message box to send.
              </p>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
