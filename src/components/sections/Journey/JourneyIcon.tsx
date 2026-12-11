/**
 * src/components/sections/Journey/JourneyIcon.tsx
 * ─────────────────────────────────────────────────────────────
 * Dynamic icon renderer for Journey cards, timeline events,
 * achievements, and roadmaps.
 */

import type React from 'react';
import {
  FiAward,
  FiCode,
  FiBookOpen,
  FiShoppingBag,
  FiSmartphone,
  FiCpu,
  FiLayers,
  FiFolder,
  FiTerminal,
  FiCompass,
  FiTrendingUp,
  FiDatabase,
  FiBriefcase,
  FiGitPullRequest,
  FiCloud,
  FiCalendar,
  FiMapPin,
  FiCheckCircle,
  FiClock,
  FiStar,
} from 'react-icons/fi';

const JOURNEY_ICON_MAP: Record<string, React.ReactElement> = {
  FiAward: <FiAward />,
  FiCode: <FiCode />,
  FiBookOpen: <FiBookOpen />,
  FiShoppingBag: <FiShoppingBag />,
  FiSmartphone: <FiSmartphone />,
  FiCpu: <FiCpu />,
  FiLayers: <FiLayers />,
  FiFolder: <FiFolder />,
  FiTerminal: <FiTerminal />,
  FiCompass: <FiCompass />,
  FiTrendingUp: <FiTrendingUp />,
  FiDatabase: <FiDatabase />,
  FiBriefcase: <FiBriefcase />,
  FiGitPullRequest: <FiGitPullRequest />,
  FiCloud: <FiCloud />,
  FiCalendar: <FiCalendar />,
  FiMapPin: <FiMapPin />,
  FiCheckCircle: <FiCheckCircle />,
  FiClock: <FiClock />,
  FiStar: <FiStar />,
};

interface JourneyIconProps {
  name?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function JourneyIcon({ name, className, style }: JourneyIconProps) {
  const icon = (name && JOURNEY_ICON_MAP[name]) || <FiStar />;
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...style }}
    >
      {icon}
    </span>
  );
}
