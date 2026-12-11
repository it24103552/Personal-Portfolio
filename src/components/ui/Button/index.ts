/**
 * Barrel export — allows: import { Button } from '@/components/ui/Button'
 * WHY barrel exports? Avoids deep path imports like '../Button/Button'
 * and gives us a stable public API for the component.
 */
export { Button } from './Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './Button';
