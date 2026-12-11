/**
 * useTheme.ts
 * ─────────────────────────────────────────────────────────────
 * Re-exports the useTheme hook from ThemeContext.
 *
 * WHY this indirection?
 * Components import from '@/hooks/useTheme', not '@/context/ThemeContext'.
 * If the theme implementation changes (e.g., Zustand, CSS-only, etc.),
 * only this file changes — zero component refactoring.
 */

export { useTheme } from '@/context/ThemeContext';
