/// <reference types="vite/client" />

/**
 * vite-env.d.ts
 * ─────────────────────────────────────────────────────────────
 * Extends Vite's built-in ImportMetaEnv with our custom
 * environment variables. Every VITE_ prefixed env var must
 * be declared here to get TypeScript type safety.
 *
 * WHY: Without this, `import.meta.env.VITE_*` is typed as `any`.
 * With it, TypeScript catches typos in env var names at compile time.
 */
interface ImportMetaEnv {
  // Public site URL (no trailing slash)
  readonly VITE_SITE_URL?: string;

  // Optional public contact overrides (bundled into client code if set)
  readonly VITE_CONTACT_EMAIL?: string;
  readonly VITE_CONTACT_PHONE?: string;

  // Contact form (Formspree — public endpoint URL, never place private secrets here)
  readonly VITE_FORMSPREE_ENDPOINT?: string;

  // Contact form (EmailJS — public client identifiers only, never private keys)
  readonly VITE_EMAILJS_SERVICE_ID?: string;
  readonly VITE_EMAILJS_TEMPLATE_ID?: string;
  readonly VITE_EMAILJS_PUBLIC_KEY?: string;

  // Optional Google Analytics 4 measurement ID
  readonly VITE_GA_MEASUREMENT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
