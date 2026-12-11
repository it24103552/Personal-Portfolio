/**
 * ErrorBoundary.tsx
 * ─────────────────────────────────────────────────────────────
 * React class-based error boundary.
 *
 * WHY a class component?
 * React's error boundaries MUST be class components — there is no
 * functional equivalent because getDerivedStateFromError and
 * componentDidCatch are not available as hooks.
 *
 * Usage:
 *   <ErrorBoundary>
 *     <App />
 *   </ErrorBoundary>
 *
 * Any render error inside children is caught here and a
 * branded fallback UI is rendered instead of a blank screen.
 */

import { Component, type ReactNode, type ErrorInfo } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Log detailed diagnostics only in development to avoid leaking internals in production
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary] Uncaught error:', error);
      console.error('[ErrorBoundary] Component stack:', info.componentStack);
    }
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <main
          id="main-content"
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.5rem',
            background: 'var(--bg, #0f0f1a)',
            padding: '2rem',
            textAlign: 'center',
          }}
        >
          {/* Icon */}
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '20px',
              background: 'rgba(239, 68, 68, 0.10)',
              border: '1px solid rgba(239, 68, 68, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
            }}
            aria-hidden="true"
          >
            ⚠️
          </div>

          {/* Heading */}
          <h1
            style={{
              fontFamily: 'var(--font-display, system-ui)',
              fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
              fontWeight: 800,
              color: 'var(--text-primary, #f1f5f9)',
              margin: 0,
              letterSpacing: '-0.025em',
            }}
          >
            Something went wrong
          </h1>

          {/* Body */}
          <p
            style={{
              fontFamily: 'var(--font-sans, system-ui)',
              fontSize: '1rem',
              color: 'var(--text-secondary, #94a3b8)',
              lineHeight: 1.6,
              maxWidth: '40ch',
              margin: 0,
            }}
          >
            An unexpected error occurred. Try refreshing the page — if the problem persists, please get in touch.
          </p>

          {/* Error details (shown only in development builds) */}
          {import.meta.env.DEV && this.state.error && (
            <pre
              style={{
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '0.75rem',
                color: 'rgba(239, 68, 68, 0.7)',
                background: 'rgba(239, 68, 68, 0.06)',
                border: '1px solid rgba(239, 68, 68, 0.15)',
                borderRadius: '8px',
                padding: '0.75rem 1.25rem',
                maxWidth: '480px',
                overflow: 'auto',
                textAlign: 'left',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {this.state.error.message}
            </pre>
          )}

          {/* Actions */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={this.handleReset}
              style={{
                padding: '0.625rem 1.5rem',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: '#fff',
                fontFamily: 'var(--font-sans, system-ui)',
                fontSize: '0.875rem',
                fontWeight: 600,
                borderRadius: '10px',
                border: 'none',
                cursor: 'pointer',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.85'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
            >
              Refresh Page
            </button>

            <a
              href="/"
              style={{
                padding: '0.625rem 1.5rem',
                background: 'rgba(99,102,241,0.08)',
                color: 'var(--color-primary-400, #818cf8)',
                fontFamily: 'var(--font-sans, system-ui)',
                fontSize: '0.875rem',
                fontWeight: 600,
                borderRadius: '10px',
                border: '1px solid rgba(99,102,241,0.20)',
                cursor: 'pointer',
                textDecoration: 'none',
              }}
            >
              Go Home
            </a>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
