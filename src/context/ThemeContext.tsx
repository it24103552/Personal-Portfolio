/**
 * ThemeContext.tsx
 * ─────────────────────────────────────────────────────────────
 * Provides dark/light mode state globally.
 *
 * WHY context (not Zustand/Redux)?
 * Theme is the only cross-cutting state in this app.
 * A single context is the right tool — no need for a state manager.
 *
 * Strategy:
 * 1. Read saved preference from localStorage
 * 2. Fall back to OS preference (prefers-color-scheme)
 * 3. Toggle adds/removes 'dark' class on <html> — CSS variables handle the rest
 *
 * WHY eslint-disable react-refresh?
 * This is a context module, not a pure component file.
 * It intentionally exports both a Provider and a hook together.
 * Components should import the hook from @/hooks/useTheme instead.
 */
/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = 'portfolio-theme';

function getInitialTheme(): Theme {
  // 1. Check persisted preference safely (handles restricted storage environments)
  try {
    const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // Ignore storage access errors (e.g. private mode or sandboxed iframe)
  }

  // 2. Check OS preference
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }

  return 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;

    root.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e: MediaQueryListEvent) => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === 'dark' || stored === 'light') return;
      } catch {
        // Ignore storage read errors
      }
      setTheme(e.matches ? 'dark' : 'light');
    };

    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  function toggleTheme() {
    setTheme((prev) => {
      const next: Theme = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors in restricted browsing contexts
      }
      return next;
    });
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * useTheme — hook for consuming the theme context.
 * Throws if used outside <ThemeProvider>.
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
