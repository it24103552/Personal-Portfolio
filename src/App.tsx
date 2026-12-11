/**
 * App.tsx
 * ─────────────────────────────────────────────────────────────
 * Root component — sole responsibilities:
 *
 * 1. Mount global providers (ThemeProvider)
 * 2. Provide AnimatePresence for page-level exit animations
 * 3. Render <Outlet> — the active route's page component
 *
 * WHY this is intentionally thin:
 * - Providers that need router context (useNavigate, etc.) go in pages/layouts
 * - All layout chrome (Navbar, Footer) will be added inside page components
 *   or a dedicated Layout component in Phase 3 — keeping App pure
 *
 * WHY AnimatePresence here?
 * - AnimatePresence must wrap the keyed element to detect unmount
 * - The key={location.pathname} tells Framer Motion a new page mounted
 */

import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from '@/context/ThemeContext';

export default function App() {
  const location = useLocation();

  return (
    <ThemeProvider>
      <AnimatePresence mode="wait" initial={false}>
        <Outlet key={location.pathname} />
      </AnimatePresence>
    </ThemeProvider>
  );
}
