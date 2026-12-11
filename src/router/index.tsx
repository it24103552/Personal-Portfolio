/**
 * router/index.tsx
 * ─────────────────────────────────────────────────────────────
 * Centralized route definitions using React Router v7 Data API.
 *
 * WHY createBrowserRouter over <Routes>?
 * - Supports data loaders/actions (future-proof for server data)
 * - Better error boundary integration
 * - Enables route-level code splitting with lazy()
 */

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

// Eagerly loaded — always needed
import App from '@/App';

// Lazy loaded — reduces initial bundle size
const HomePage = lazy(() => import('@/pages/HomePage'));
const ProjectsPage = lazy(() => import('@/pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('@/pages/ProjectDetailPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

/** Full-screen branded loading fallback while lazy pages hydrate */
function PageSuspenseFallback() {
  return <LoadingSpinner fullScreen label="Loading page..." />;
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PageSuspenseFallback />}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: 'projects',
        element: (
          <Suspense fallback={<PageSuspenseFallback />}>
            <ProjectsPage />
          </Suspense>
        ),
      },
      {
        path: 'projects/:slug',
        element: (
          <Suspense fallback={<PageSuspenseFallback />}>
            <ProjectDetailPage />
          </Suspense>
        ),
      },
    ],
    // Any unmatched sub-path
    errorElement: (
      <Suspense fallback={<PageSuspenseFallback />}>
        <NotFoundPage />
      </Suspense>
    ),
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
