/**
 * AnimatedText.tsx — Atom
 * ─────────────────────────────────────────────────────────────
 * Splits text into words or characters and animates them in
 * sequentially for a typewriter/reveal effect.
 *
 * WHY a dedicated component?
 * - Reusable across Hero, section headings, and anywhere text needs drama
 * - Centralizes the split logic and animation variant usage
 * - Respects prefers-reduced-motion via Framer Motion's useReducedMotion
 *
 * Usage:
 *   <AnimatedText text="Hello World" el="h1" splitBy="word" />
 */

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { type ElementType, type HTMLAttributes } from 'react';
import { staggerContainerFast, fadeInUp } from '@/lib/motion';

export interface AnimatedTextProps extends HTMLAttributes<HTMLElement> {
  text: string;
  /** Which HTML element to render as */
  el?: ElementType;
  /** Split text into words or individual characters */
  splitBy?: 'word' | 'character';
  /** Delay before animation starts (seconds) */
  delay?: number;
  /** Additional class applied to the wrapper element */
  className?: string;
}

export function AnimatedText({
  text,
  el: Element = 'p',
  splitBy = 'word',
  delay = 0,
  className,
  ...props
}: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const units = splitBy === 'word' ? text.split(' ') : text.split('');

  // Respect user's motion preference
  if (prefersReducedMotion) {
    return (
      <Element className={className} {...(props as HTMLAttributes<HTMLElement>)}>
        {text}
      </Element>
    );
  }

  return (
    <motion.div
      className={className}
      variants={staggerContainerFast}
      initial="hidden"
      animate="visible"
      style={{ display: 'flex', flexWrap: 'wrap', gap: splitBy === 'word' ? '0.3em' : '0' }}
    >
      {units.map((unit, index) => (
        <motion.span
          key={`${unit}-${index}`}
          variants={fadeInUp}
          transition={{ delay: delay + index * 0.05 }}
          style={{ display: 'inline-block' }}
        >
          {unit}
          {/* Preserve spacing for word split */}
          {splitBy === 'word' && index < units.length - 1 ? '' : ''}
        </motion.span>
      ))}
    </motion.div>
  );
}
