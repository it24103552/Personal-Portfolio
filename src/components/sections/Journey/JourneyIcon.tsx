/**
 * src/components/sections/Journey/JourneyIcon.tsx
 * ─────────────────────────────────────────────────────────────
 * Crisp 24px stroke SVG icon renderer (1.8px stroke, round caps)
 * for the My Journey section. Supports semantic icon keys as well
 * as legacy react-icons Fi* identifiers with aria-hidden="true".
 */

import type React from 'react';

export interface JourneyIconProps {
  name?: string;
  className?: string;
  size?: number;
  style?: React.CSSProperties;
}

const LEGACY_ICON_ALIASES: Record<string, string> = {
  FiAward: 'award',
  FiCode: 'code',
  FiBookOpen: 'book',
  FiShoppingBag: 'shopping-bag',
  FiSmartphone: 'smartphone',
  FiCpu: 'cpu',
  FiLayers: 'layers',
  FiFolder: 'folder',
  FiTerminal: 'terminal',
  FiCompass: 'compass',
  FiTrendingUp: 'trending-up',
  FiDatabase: 'database',
  FiBriefcase: 'briefcase',
  FiGitPullRequest: 'git-pull-request',
  FiCloud: 'cloud',
  FiCalendar: 'calendar',
  FiMapPin: 'map-pin',
  FiCheckCircle: 'check-circle',
  FiClock: 'clock',
  FiStar: 'star',
  FiLock: 'lock',
  FiExternalLink: 'external-link',
};

function renderIconPaths(key: string): React.ReactNode {
  switch (key) {
    case 'graduation-cap':
      return (
        <>
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
          <path d="M22 10v6" />
        </>
      );
    case 'award':
      return (
        <>
          <circle cx="12" cy="8.5" r="5.5" />
          <path d="M8.5 13.2 7 22l5-2.5L17 22l-1.5-8.8" />
        </>
      );
    case 'book':
      return (
        <>
          <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11a2 2 0 0 1 2 2v15a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 0 2 20.5v-15Z" />
          <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13a2 2 0 0 0-2 2v15a2 2 0 0 1 2-2h6.5a2.5 2.5 0 0 1 2.5 2.5v-15Z" />
        </>
      );
    case 'code':
      return (
        <>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </>
      );
    case 'shopping-bag':
      return (
        <>
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </>
      );
    case 'smartphone':
      return (
        <>
          <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </>
      );
    case 'cpu':
      return (
        <>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
          <line x1="9" y1="2" x2="9" y2="6" />
          <line x1="15" y1="2" x2="15" y2="6" />
          <line x1="9" y1="18" x2="9" y2="22" />
          <line x1="15" y1="18" x2="15" y2="22" />
          <line x1="2" y1="9" x2="6" y2="9" />
          <line x1="2" y1="15" x2="6" y2="15" />
          <line x1="18" y1="9" x2="22" y2="9" />
          <line x1="18" y1="15" x2="22" y2="15" />
        </>
      );
    case 'layers':
      return (
        <>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 12 12 17 22 12" />
          <polyline points="2 17 12 22 22 17" />
        </>
      );
    case 'folder':
      return (
        <path d="M3 7a2 2 0 0 1 2-2h4.2l2 2H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
      );
    case 'terminal':
      return (
        <>
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </>
      );
    case 'compass':
      return (
        <>
          <circle cx="12" cy="12" r="9.5" />
          <polygon points="15.8 8.2 13.8 13.8 8.2 15.8 10.2 10.2 15.8 8.2" />
        </>
      );
    case 'trending-up':
      return (
        <>
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </>
      );
    case 'database':
      return (
        <>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </>
      );
    case 'briefcase':
      return (
        <>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          <path d="M2 12h20" />
        </>
      );
    case 'git-pull-request':
      return (
        <>
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <path d="M13 6h3a2 2 0 0 1 2 2v7" />
          <line x1="6" y1="9" x2="6" y2="21" />
        </>
      );
    case 'cloud':
      return (
        <path d="M17.5 19H7a4.5 4.5 0 0 1-.5-8.97A6 6 0 0 1 18.2 8.6 4 4 0 0 1 17.5 19Z" />
      );
    case 'lock':
      return (
        <>
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </>
      );
    case 'external-link':
      return (
        <>
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </>
      );
    case 'check-circle':
      return (
        <>
          <circle cx="12" cy="12" r="9.5" />
          <polyline points="8.5 12.5 11 15 16 9.5" />
        </>
      );
    case 'star':
    default:
      return (
        <polygon points="12 2.5 14.9 8.4 21.5 9.3 16.7 14 17.8 20.5 12 17.4 6.2 20.5 7.3 14 2.5 9.3 9.1 8.4 12 2.5" />
      );
  }
}

export function JourneyIcon({ name, className, size = 24, style }: JourneyIconProps) {
  const normalized = (name && (LEGACY_ICON_ALIASES[name] ?? name)) || 'star';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      {renderIconPaths(normalized)}
    </svg>
  );
}
