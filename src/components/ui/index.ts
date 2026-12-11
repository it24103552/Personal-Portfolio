/**
 * components/ui/index.ts
 * ─────────────────────────────────────────────────────────────
 * Central barrel export for all UI atoms.
 *
 * WHY a top-level barrel?
 * Allows clean imports from a single path:
 *   import { Button, Card, Badge, Tag } from '@/components/ui'
 * vs repeated deep imports:
 *   import { Button } from '@/components/ui/Button'
 *   import { Card }   from '@/components/ui/Card'
 *
 * IMPORTANT: each component also has its own barrel (index.ts)
 * which is used when you want to import ONLY that component.
 * Both patterns are supported.
 */

export { Button } from './Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './Button';

export { Card, CardHeader, CardBody, CardFooter } from './Card';
export type { CardProps, CardVariant, CardPadding, CardSectionProps } from './Card';

export { Badge } from './Badge';
export type { BadgeProps, BadgeVariant, BadgeSize } from './Badge';

export { Tag } from './Tag';
export type { TagProps, TagVariant, TagSize } from './Tag';

export { SectionHeading } from './SectionHeading';
export type { SectionHeadingProps } from './SectionHeading';

export { IconWrapper } from './IconWrapper';
export type { IconWrapperProps, IconWrapperVariant, IconWrapperShape, IconWrapperSize } from './IconWrapper';

export { AnimatedText } from './AnimatedText';
export type { AnimatedTextProps } from './AnimatedText';

export { StatsCard } from './StatsCard';
export type { StatsCardProps } from './StatsCard';

export { SkillCard } from './SkillCard';
export type { SkillCardProps } from './SkillCard';

export { TechnologyBadge } from './TechnologyBadge';
export type { TechnologyBadgeProps } from './TechnologyBadge';

export { MeshBackground } from './MeshBackground';
