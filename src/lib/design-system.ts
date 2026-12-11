/**
 * lib/design-system.ts
 * ─────────────────────────────────────────────────────────────
 * TypeScript mirror of the CSS design tokens.
 *
 * WHY a TS mirror?
 * - Framer Motion needs numeric values (not CSS strings) for spring physics
 * - useMediaQuery hooks need numeric breakpoints for JS-driven layout
 * - Consistent autocomplete when passing animation durations as props
 * - Single source of truth: if you change a breakpoint in design-tokens.css,
 *   update the matching constant here.
 *
 * Exported namespaces:
 *   COLORS      — brand color values for JS-controlled gradients
 *   TYPOGRAPHY  — font stacks and size scale
 *   SPACING     — numeric pixel values matching the CSS spacing scale
 *   BREAKPOINTS — viewport breakpoints in px (for window.innerWidth comparisons)
 *   RADIUS      — border radius values in rem
 *   ANIMATION   — durations (ms) and cubic-bezier easing strings
 *   SHADOWS     — shadow strings for use in Framer Motion style props
 *   Z_INDEX     — z-index layer map (prevents magic numbers)
 */

/* ── Colors ────────────────────────────────────────────────── */
export const COLORS = {
  primary: {
    50:  '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#6366f1',  // default action color
    600: '#4f46e5',  // hover
    700: '#4338ca',  // active
    800: '#3730a3',
    900: '#312e81',
    950: '#1e1b4b',
  },
  secondary: {
    300: '#c4b5fd',
    400: '#a78bfa',
    500: '#8b5cf6',  // accent
    600: '#7c3aed',
    700: '#6d28d9',
    800: '#5b21b6',
  },
  accent: {
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
  },
  success: {
    100: '#d1fae5',
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
  },
  warning: {
    100: '#fef3c7',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
  },
  danger: {
    100: '#ffe4e6',
    400: '#fb7185',
    500: '#f43f5e',
    600: '#e11d48',
  },
  slate: {
    50:  '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },
} as const;

export const GRADIENTS = {
  brand:    'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  brandAlt: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 100%)',
  hero:     'linear-gradient(135deg, #020617 0%, #1e1b4b 50%, #020617 100%)',
  card:     'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.08) 100%)',
} as const;

/* ── Typography ────────────────────────────────────────────── */
export const TYPOGRAPHY = {
  fontSans:    "'Inter', system-ui, -apple-system, sans-serif",
  fontMono:    "'JetBrains Mono', 'Fira Code', monospace",
  fontDisplay: "'Inter', system-ui, sans-serif",

  /** Named type scale in rem — matches CSS --text-* vars */
  size: {
    xs:   '0.75rem',    // 12px
    sm:   '0.875rem',   // 14px
    base: '1rem',       // 16px
    lg:   '1.125rem',   // 18px
    xl:   '1.25rem',    // 20px
    '2xl': '1.5rem',    // 24px
    '3xl': '1.875rem',  // 30px
    '4xl': '2.25rem',   // 36px
    '5xl': '3rem',      // 48px
    '6xl': '3.75rem',   // 60px
    '7xl': '4.5rem',    // 72px
  },

  weight: {
    normal:    400,
    medium:    500,
    semibold:  600,
    bold:      700,
    extrabold: 800,
  },

  leading: {
    none:    1,
    tight:   1.2,
    snug:    1.375,
    normal:  1.5,
    relaxed: 1.625,
    loose:   1.75,
    body:    1.7,
  },

  tracking: {
    tighter: '-0.05em',
    tight:   '-0.025em',
    normal:   '0em',
    wide:     '0.025em',
    wider:    '0.05em',
    widest:   '0.1em',
  },
} as const;

/* ── Spacing (px values) ───────────────────────────────────── */
export const SPACING = {
  1:  4,    // 0.25rem
  2:  8,    // 0.5rem
  3:  12,   // 0.75rem
  4:  16,   // 1rem
  5:  20,   // 1.25rem
  6:  24,   // 1.5rem
  8:  32,   // 2rem
  10: 40,   // 2.5rem
  12: 48,   // 3rem
  16: 64,   // 4rem
  20: 80,   // 5rem
  24: 96,   // 6rem
  32: 128,  // 8rem
} as const;

/* ── Breakpoints (px values for window.innerWidth comparisons) */
export const BREAKPOINTS = {
  xs:  320,
  sm:  576,
  md:  768,
  lg:  1024,
  xl:  1280,
  '2xl': 1536,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

/* ── Border Radius ─────────────────────────────────────────── */
export const RADIUS = {
  sm:   '0.375rem',   // 6px  — chips, tight badges
  md:   '0.75rem',    // 12px — inputs, small cards
  lg:   '1rem',       // 16px — standard cards
  xl:   '1.5rem',     // 24px — large cards
  '2xl': '2rem',      // 32px — hero containers
  '3xl': '2.5rem',    // 40px — pill containers
  full: '9999px',     // circles, pills
} as const;

/* ── Animation ─────────────────────────────────────────────── */

/**
 * Duration in milliseconds — use these when passing `duration`
 * to Framer Motion's `transition` prop.
 */
export const DURATION = {
  instant: 0,
  fast:    0.15,  // seconds (Framer Motion uses seconds)
  normal:  0.30,
  slow:    0.60,
  slower:  0.90,
} as const;

/**
 * Easing functions as cubic-bezier arrays for Framer Motion.
 * WHY arrays not strings? Framer Motion accepts both, but the
 * array form enables mathematical interpolation for physics sims.
 */
export const EASE = {
  linear:  [0, 0, 1, 1]             as [number, number, number, number],
  in:      [0.4, 0, 1, 1]           as [number, number, number, number],
  out:     [0, 0, 0.2, 1]           as [number, number, number, number],
  inOut:   [0.4, 0, 0.2, 1]         as [number, number, number, number],
  spring:  [0.16, 1, 0.3, 1]        as [number, number, number, number],  // primary
  bounce:  [0.34, 1.56, 0.64, 1]    as [number, number, number, number],  // playful
  smooth:  [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
} as const;

/**
 * Pre-built Framer Motion transition objects.
 * Use these directly: <motion.div transition={TRANSITIONS.snappy}>
 */
export const TRANSITIONS = {
  /** Fast micro-interaction: hover, click feedback */
  instant: { duration: DURATION.fast, ease: EASE.spring },
  /** Standard state change: tab switch, toggle */
  normal:  { duration: DURATION.normal, ease: EASE.spring },
  /** Page/section entry animation */
  reveal:  { duration: DURATION.slow, ease: EASE.spring },
  /** Stagger container: wraps a list of animated children */
  stagger: { staggerChildren: 0.08, delayChildren: 0.1 },
  staggerFast: { staggerChildren: 0.05, delayChildren: 0.05 },
  staggerSlow: { staggerChildren: 0.12, delayChildren: 0.2 },
  /** Spring physics — use for drag/gesture elements */
  spring: {
    type: 'spring' as const,
    stiffness: 400,
    damping: 28,
  },
  springGentle: {
    type: 'spring' as const,
    stiffness: 200,
    damping: 20,
  },
} as const;

/* ── Z-Index Layer Map ─────────────────────────────────────── */
/**
 * Prevents z-index magic numbers. Every z-index in the app must
 * reference this map. Layers increase by 10 to allow insertion
 * of new layers without reshuffling.
 *
 * WHY not just use Tailwind z-10, z-20, etc.?
 * Named layers communicate semantic intent. "navbar" is clearer
 * than "z-40" — especially when debugging stacking context issues.
 */
export const Z_INDEX = {
  behind:   -1,
  base:      0,
  raised:   10,   // elevated cards
  dropdown: 20,   // dropdown menus
  sticky:   30,   // sticky section headers
  navbar:   40,   // fixed nav
  overlay:  50,   // modal backdrops
  modal:    60,   // modals, drawers
  toast:    70,   // toast notifications
  tooltip:  80,   // tooltips (highest)
} as const;

export type ZIndexLayer = keyof typeof Z_INDEX;

/* ── Shadow Presets ────────────────────────────────────────── */
/**
 * For use in Framer Motion `style` props or inline styles where
 * CSS vars cannot be used directly.
 */
export const SHADOWS = {
  sm:    '0 1px 2px 0 rgba(0,0,0,0.05)',
  md:    '0 4px 6px -1px rgba(0,0,0,0.10), 0 2px 4px -2px rgba(0,0,0,0.10)',
  lg:    '0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10)',
  xl:    '0 20px 25px -5px rgba(0,0,0,0.10), 0 8px 10px -6px rgba(0,0,0,0.10)',
  glow:  '0 0 40px rgba(99,102,241,0.25)',
  glowStrong: '0 0 60px rgba(99,102,241,0.45)',
} as const;
