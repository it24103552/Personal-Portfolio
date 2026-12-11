/**
 * certificate.types.ts
 * Type contracts for certificates / credentials data.
 */

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  /** ISO date string of issue date */
  issueDate: string;
  /** ISO date string, or null if it does not expire */
  expiryDate?: string | null;
  /** External verification / credential URL */
  credentialUrl?: string;
  /** Path to certificate image or badge */
  image?: string;
  /** Short description of what was covered */
  description?: string;
}
