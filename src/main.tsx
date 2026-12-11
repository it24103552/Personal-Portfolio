/**
 * main.tsx
 * React DOM entry point.
 *
 * WHY StrictMode?
 * Detects deprecated patterns and double-invokes effects in dev
 * to surface bugs with impure render functions.
 *
 * WHY ErrorBoundary at the root?
 * Any unhandled render error anywhere in the component tree will be
 * caught here and display a branded error UI instead of a blank page.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/globals.css';
import { AppRouter } from '@/router';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found. Check index.html for <div id="root">.');

createRoot(rootElement).render(
  <StrictMode>
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  </StrictMode>
);
