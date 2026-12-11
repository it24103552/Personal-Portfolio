/**
 * useContactForm.ts
 * Manages contact form state, validation, and submission.
 * Isolated in a hook so ContactForm.tsx stays as a pure presentational component.
 */

import { useState } from 'react';

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const INITIAL_FIELDS: FormFields = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validate(fields: FormFields): FormErrors {
  const errors: FormErrors = {};

  if (!fields.name.trim()) errors.name = 'Name is required.';
  if (!fields.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!fields.subject.trim()) errors.subject = 'Subject is required.';
  if (!fields.message.trim()) {
    errors.message = 'Message is required.';
  } else if (fields.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.';
  }

  return errors;
}

export function useContactForm() {
  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');

    try {
      // TODO (Phase 5): Replace with Formspree/EmailJS endpoint
      // const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
      // await fetch(endpoint, { method: 'POST', body: JSON.stringify(fields) });

      // Simulate network delay for now
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus('success');
      setFields(INITIAL_FIELDS);
    } catch {
      setStatus('error');
    }
  }

  function reset() {
    setFields(INITIAL_FIELDS);
    setErrors({});
    setStatus('idle');
  }

  return {
    fields,
    errors,
    status,
    handleChange,
    handleSubmit,
    reset,
    isSubmitting: status === 'submitting',
    isSuccess: status === 'success',
    isError: status === 'error',
  };
}
