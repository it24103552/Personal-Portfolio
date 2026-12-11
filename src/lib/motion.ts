/**
 * lib/motion.ts
 * ─────────────────────────────────────────────────────────────
 * Centralized Framer Motion variant definitions and animation presets.
 *
 * WHY centralize variants?
 * - Consistency: every fade-in across the site uses identical timing
 * - DRY: no duplication of animation objects per component
 * - Maintainability: change an animation in one place, updates everywhere
 * - Legibility: import { fadeInUp } reads as intent, not implementation
 *
 * Architecture:
 *   Fade variants       — opacity + Y/X position changes
 *   Scale variants      — opacity + scale changes
 *   Container variants  — stagger orchestration for lists
 *   Page transitions    — route-level enter/exit
 *   Slide variants      — full-distance slides (modals, drawers)
 *   Micro-interactions  — hover/tap helpers (not Variants — just objects)
 *   Viewport presets    — whileInView configuration objects
 *
 * Usage:
 *   import { fadeInUp, staggerContainer } from '@/lib/motion';
 *
 *   <motion.div variants={staggerContainer} initial="hidden" whileInView="visible">
 *     <motion.p variants={fadeInUp}>Hello</motion.p>
 *   </motion.div>
 */

import type { Variants, Transition } from 'framer-motion';

/* ── Spring easing ──────────────────────────────────────────
 * cubic-bezier(0.16, 1, 0.3, 1) — matches Framer Motion's spring feel.
 * Used as the default ease for all reveal animations.
 * WHY spring? It accelerates fast and decelerates slowly, creating the
 * perception of momentum — objects feel like they have physical mass.
 */
const SPRING_EASE = [0.16, 1, 0.3, 1] as const;
const STANDARD_DURATION = 0.6;
const FAST_DURATION = 0.3;

/* ════════════════════════════════════════════════════════════════
   FADE VARIANTS
   The workhorse animation type — used for 80% of section reveals.
   ════════════════════════════════════════════════════════════════ */

/** Simple opacity fade — no movement. Good for text overlays and images. */
export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: STANDARD_DURATION, ease: SPRING_EASE } },
};

/** Fade + rise from below — most common section element animation. */
export const fadeInUp: Variants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: STANDARD_DURATION, ease: SPRING_EASE } },
};

/** Fade + drop from above — for elements that enter from top. */
export const fadeInDown: Variants = {
  hidden:  { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0, transition: { duration: STANDARD_DURATION, ease: SPRING_EASE } },
};

/** Fade + slide in from left — timeline connectors, horizontal lists. */
export const fadeInLeft: Variants = {
  hidden:  { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: STANDARD_DURATION, ease: SPRING_EASE } },
};

/** Fade + slide in from right — alternating content cards. */
export const fadeInRight: Variants = {
  hidden:  { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: STANDARD_DURATION, ease: SPRING_EASE } },
};

/** Subtle upward fade — a gentler version for secondary content. */
export const fadeInUpSubtle: Variants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: FAST_DURATION, ease: SPRING_EASE } },
};

/* ════════════════════════════════════════════════════════════════
   SCALE VARIANTS
   Used for cards, modals, icons — anything that "pops" into view.
   ════════════════════════════════════════════════════════════════ */

/** Scale from 80% opacity 0 — best for card grids and modals. */
export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: SPRING_EASE } },
};

/** Scale from below — combined scale + y translate for dramatic reveals. */
export const scaleInUp: Variants = {
  hidden:  { opacity: 0, scale: 0.85, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: STANDARD_DURATION, ease: SPRING_EASE } },
};

/** Icon pop — bounce effect for skill icons and feature icons. */
export const iconPop: Variants = {
  hidden:  { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 400, damping: 20 },
  },
};

/* ════════════════════════════════════════════════════════════════
   CONTAINER / STAGGER VARIANTS
   Wrap a list of animated children with one of these containers.
   The children receive their own variant (e.g., fadeInUp) and will
   animate sequentially.

   WHY stagger? Sequential animation guides the eye through a list.
   Without stagger, 12 cards animating simultaneously looks like a flash.
   With stagger, each card draws attention as it enters — perceived
   as "polished" and "designed."
   ════════════════════════════════════════════════════════════════ */

/** Standard stagger: 100ms between children, 100ms initial delay. */
export const staggerContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.10, delayChildren: 0.10 } },
};

/** Fast stagger: 50ms gap — tight item lists, tag clouds. */
export const staggerContainerFast: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};

/** Slow stagger: 150ms gap — feature card grids, major section reveals. */
export const staggerContainerSlow: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.20 } },
};

/** Section reveal: delayed children — gives heading time to enter first. */
export const staggerSection: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.10, delayChildren: 0.30 } },
};

/* ════════════════════════════════════════════════════════════════
   PAGE TRANSITION VARIANTS
   Used at the route level by AnimatePresence in App.tsx.
   ════════════════════════════════════════════════════════════════ */

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0,  transition: { duration: 0.5, ease: SPRING_EASE } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

export const pageFade: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
  exit:    { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
};

/* ════════════════════════════════════════════════════════════════
   SLIDE VARIANTS
   Full-distance slides for modals, drawers, and panels.
   WHY "100%"? Slides outside the viewport — no number guessing.
   ════════════════════════════════════════════════════════════════ */

export const slideInFromBottom: Variants = {
  hidden:  { opacity: 0, y: '100%' },
  visible: { opacity: 1, y: 0,     transition: { duration: 0.5, ease: SPRING_EASE } },
  exit:    { opacity: 0, y: '100%', transition: { duration: 0.3, ease: 'easeIn' } },
};

export const slideInFromTop: Variants = {
  hidden:  { opacity: 0, y: '-100%' },
  visible: { opacity: 1, y: 0,      transition: { duration: 0.5, ease: SPRING_EASE } },
  exit:    { opacity: 0, y: '-100%', transition: { duration: 0.3, ease: 'easeIn' } },
};

export const slideInFromLeft: Variants = {
  hidden:  { opacity: 0, x: '-100%' },
  visible: { opacity: 1, x: 0,       transition: { duration: 0.5, ease: SPRING_EASE } },
  exit:    { opacity: 0, x: '-100%',  transition: { duration: 0.3, ease: 'easeIn' } },
};

export const slideInFromRight: Variants = {
  hidden:  { opacity: 0, x: '100%' },
  visible: { opacity: 1, x: 0,      transition: { duration: 0.5, ease: SPRING_EASE } },
  exit:    { opacity: 0, x: '100%', transition: { duration: 0.3, ease: 'easeIn' } },
};

/* ════════════════════════════════════════════════════════════════
   MICRO-INTERACTION HELPERS
   These are NOT Variants — they are objects spread directly
   onto motion components.

   Usage:
     <motion.div {...cardHover}>...</motion.div>
     <motion.button whileTap={tapScale.whileTap}>Click</motion.button>
   ════════════════════════════════════════════════════════════════ */

/**
 * Standard hover animation for cards.
 * Lifts 4px and adds a subtle scale to signal interactivity.
 * WHY initial="rest"? Framer Motion needs an initial state for
 * variants to transition FROM — "rest" gives that named anchor.
 */
export const cardHover = {
  initial: 'rest',
  whileHover: 'hover',
  variants: {
    rest:  { scale: 1, y: 0, transition: { duration: 0.2, ease: 'easeOut' } },
    hover: { scale: 1.02, y: -4, transition: { duration: 0.2, ease: 'easeOut' } },
  },
};

/** Subtle scale for icon buttons and interactive icons. */
export const iconHover = {
  whileHover: { scale: 1.1 },
  whileTap:   { scale: 0.95 },
  transition: { type: 'spring', stiffness: 400, damping: 20 },
};

/** Button tap feedback — slight squeeze to confirm the click registered. */
export const tapScale = {
  whileTap: { scale: 0.97 },
};

/** Link hover — shift right on hover to imply navigation. */
export const linkHover = {
  whileHover: { x: 4 },
  transition: { duration: 0.15, ease: SPRING_EASE },
};

/* ════════════════════════════════════════════════════════════════
   VIEWPORT ANIMATION PRESETS
   Pre-configured whileInView objects — paste these on any
   motion element that should animate when it scrolls into view.

   Usage:
     <motion.div {...viewportPresets.fadeUp}>Content</motion.div>
   ════════════════════════════════════════════════════════════════ */

/** Standard viewport trigger settings — fires once, starts when 20% visible. */
const viewportOnce = { once: true, amount: 0.2 } as const;

export const viewportPresets = {
  /** Fade up on scroll — default for section elements. */
  fadeUp: {
    variants:    fadeInUp,
    initial:     'hidden' as const,
    whileInView: 'visible' as const,
    viewport:    viewportOnce,
  },
  /** Fade in on scroll — for images and full-section fades. */
  fade: {
    variants:    fadeIn,
    initial:     'hidden' as const,
    whileInView: 'visible' as const,
    viewport:    viewportOnce,
  },
  /** Scale in on scroll — for cards and featured elements. */
  scale: {
    variants:    scaleIn,
    initial:     'hidden' as const,
    whileInView: 'visible' as const,
    viewport:    viewportOnce,
  },
  /** Fade left on scroll — for left-side content in split layouts. */
  fadeLeft: {
    variants:    fadeInLeft,
    initial:     'hidden' as const,
    whileInView: 'visible' as const,
    viewport:    viewportOnce,
  },
  /** Fade right on scroll — for right-side content in split layouts. */
  fadeRight: {
    variants:    fadeInRight,
    initial:     'hidden' as const,
    whileInView: 'visible' as const,
    viewport:    viewportOnce,
  },
  /** Stagger container — use on a parent, give children their own variant. */
  stagger: {
    variants:    staggerContainer,
    initial:     'hidden' as const,
    whileInView: 'visible' as const,
    viewport:    viewportOnce,
  },
} as const;

/* ════════════════════════════════════════════════════════════════
   TRANSITION PRESETS
   Pre-built Framer Motion transition objects for the `transition` prop.
   ════════════════════════════════════════════════════════════════ */

export const transitions = {
  /** Fast snappy transition — hover states, button clicks. */
  fast:   { duration: FAST_DURATION, ease: SPRING_EASE } as Transition,
  /** Standard transition — element reveals, state changes. */
  normal: { duration: STANDARD_DURATION, ease: SPRING_EASE } as Transition,
  /** Physical spring — drag handles, floating elements. */
  spring: { type: 'spring', stiffness: 400, damping: 28 } as Transition,
  /** Gentle spring — smoother overshoot for larger elements. */
  springGentle: { type: 'spring', stiffness: 200, damping: 20 } as Transition,
} as const;
