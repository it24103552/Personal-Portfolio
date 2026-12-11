import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * cn — Class Name Utility
 * -----------------------
 * Combines clsx (conditional class logic) with tailwind-merge
 * (resolves Tailwind class conflicts, e.g. p-2 + p-4 → p-4).
 *
 * Usage:
 *   cn('base-class', isActive && 'active-class', 'override-p-4')
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
