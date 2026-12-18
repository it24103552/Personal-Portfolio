/**
 * useContactForm.ts
 * ─────────────────────────────────────────────────────────────
 * Manages contact form state, field validation, completion progress,
 * and submission lifecycle.
 *
 * Preserves the existing async submission mechanism and supports an
 * optional `onSubmitSuccess` callback so the UI can run the signature
 * transmission animation after the real request succeeds before
 * revealing the success state.
 */

import type React from 'react';
import { useCallback, useMemo, useState } from 'react';

export interface ContactFormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFieldName = keyof ContactFormFields;

export type ContactFormErrors = Partial<Record<ContactFieldName, string>>;

export type ContactSubmitStatus = 'idle' | 'submitting' | 'animating' | 'success' | 'error';

const INITIAL_FIELDS: ContactFormFields = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactField(field: ContactFieldName, value: string): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case 'name':
      if (trimmed.length < 2) return 'Please enter your name.';
      return undefined;
    case 'email':
      if (!EMAIL_PATTERN.test(trimmed)) return 'That email address does not look right.';
      return undefined;
    case 'subject':
      if (trimmed.length < 3) return 'Please add a subject.';
      return undefined;
    case 'message':
      if (trimmed.length < 10) return 'Please write at least 10 characters.';
      if (value.length > 1000) return 'Message must be 1000 characters or fewer.';
      return undefined;
  }
}

function validateAllFields(fields: ContactFormFields): ContactFormErrors {
  const errors: ContactFormErrors = {};
  (Object.keys(fields) as ContactFieldName[]).forEach((key) => {
    const err = validateContactField(key, fields[key]);
    if (err) errors[key] = err;
  });
  return errors;
}

export interface UseContactFormOptions {
  /**
   * Optional async hook invoked right after the real submit request succeeds.
   * Resolves when the transmission animation finishes so the card switches
   * into the success state cleanly.
   */
  onBeforeSuccess?: () => Promise<void>;
}

export function useContactForm(options?: UseContactFormOptions) {
  const [fields, setFields] = useState<ContactFormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactSubmitStatus>('idle');
  const [submittedFirstName, setSubmittedFirstName] = useState<string>('');

  // Live completion progress (0%, 25%, 50%, 75%, 100%)
  const progressPercent = useMemo(() => {
    const keys: ContactFieldName[] = ['name', 'email', 'subject', 'message'];
    const validCount = keys.filter((key) => !validateContactField(key, fields[key])).length;
    return Math.round((validCount / keys.length) * 100);
  }, [fields]);

  const setFieldValue = useCallback((name: ContactFieldName, value: string) => {
    const nextValue = name === 'message' ? value.slice(0, 1000) : value;
    setFields((prev) => ({ ...prev, [name]: nextValue }));

    // Re-validate live on input once a field has already been marked invalid
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const nextErr = validateContactField(name, nextValue);
      return { ...prev, [name]: nextErr };
    });

    if (status === 'error') {
      setStatus('idle');
    }
  }, [status]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const name = e.target.name as ContactFieldName;
      setFieldValue(name, e.target.value);
    },
    [setFieldValue]
  );

  // Validate a field on blur ONLY if it has a value
  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const name = e.target.name as ContactFieldName;
      const value = e.target.value;
      if (value.trim().length === 0) return;

      const fieldError = validateContactField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    },
    []
  );

  // Apply subject quick-pick chip and validate immediately
  const selectSubjectPreset = useCallback((preset: string) => {
    setFields((prev) => ({ ...prev, subject: preset }));
    const err = validateContactField('subject', preset);
    setErrors((prev) => ({ ...prev, subject: err }));
    if (status === 'error') {
      setStatus('idle');
    }
  }, [status]);

  const submitForm = useCallback(async (): Promise<ContactFieldName | null> => {
    const validationErrors = validateAllFields(fields);
    const invalidOrder: ContactFieldName[] = ['name', 'email', 'subject', 'message'];
    const firstInvalid = invalidOrder.find((key) => Boolean(validationErrors[key])) ?? null;

    if (firstInvalid) {
      setErrors(validationErrors);
      return firstInvalid;
    }

    setErrors({});
    setStatus('submitting');

    try {
      // Preserved existing submission logic:
      // TODO (Phase 5): Replace with Formspree/EmailJS endpoint
      // const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
      // await fetch(endpoint, { method: 'POST', body: JSON.stringify(fields) });
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const firstName = fields.name.trim().split(/\s+/)[0] || 'friend';
      setSubmittedFirstName(firstName);

      if (options?.onBeforeSuccess) {
        setStatus('animating');
        await options.onBeforeSuccess();
      }

      setStatus('success');
      setFields(INITIAL_FIELDS);
      return null;
    } catch {
      setStatus('error');
      return null;
    }
  }, [fields, options]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>): Promise<ContactFieldName | null> => {
      e.preventDefault();
      return submitForm();
    },
    [submitForm]
  );

  const reset = useCallback(() => {
    setFields(INITIAL_FIELDS);
    setErrors({});
    setStatus('idle');
    setSubmittedFirstName('');
  }, []);

  return {
    fields,
    errors,
    status,
    progressPercent,
    submittedFirstName,
    handleChange,
    handleBlur,
    selectSubjectPreset,
    handleSubmit,
    submitForm,
    reset,
    isSubmitting: status === 'submitting' || status === 'animating',
    isSuccess: status === 'success',
    isError: status === 'error',
  };
}
