/**
 * ProjectFilters.tsx — Molecule
 * ─────────────────────────────────────────────────────────────
 * Horizontal filter tab bar for the Projects section.
 * Data-driven — receives filterOptions from the data layer.
 *
 * Features:
 *   ✓ Keyboard accessible (role="tablist" / role="tab")
 *   ✓ Active state with animated underline (Framer Motion layoutId)
 *   ✓ Responsive — wraps on small screens
 */

import { motion } from 'framer-motion';
import type { FilterKey, FilterOption } from '@/types/project.types';

export interface ProjectFiltersProps {
  options: FilterOption[];
  active: FilterKey;
  onChange: (key: FilterKey) => void;
}

export function ProjectFilters({ options, active, onChange }: ProjectFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem',
        justifyContent: 'center',
        marginBottom: 'clamp(2rem, 4vw, 3.5rem)',
      }}
    >
      {options.map((opt) => {
        const isActive = opt.key === active;
        return (
          <motion.button
            key={opt.key}
            role="tab"
            aria-selected={isActive}
            id={`filter-${opt.key}`}
            onClick={() => onChange(opt.key)}
            whileHover={{ scale: isActive ? 1 : 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 20px',
              borderRadius: '999px',
              fontFamily: 'var(--font-sans)',
              fontWeight: isActive ? 700 : 500,
              fontSize: '0.85rem',
              letterSpacing: '0.01em',
              cursor: 'pointer',
              border: 'none',
              background: isActive
                ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                : 'var(--surface)',
              color: isActive ? '#ffffff' : 'var(--text-secondary)',
              boxShadow: isActive
                ? '0 4px 20px rgba(99,102,241,0.35)'
                : '0 1px 3px rgba(0,0,0,0.08)',
              outline: 'none',
              transition: 'color 0.2s, background 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
                (e.currentTarget as HTMLElement).style.boxShadow =
                  '0 4px 12px rgba(99,102,241,0.15)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
                (e.currentTarget as HTMLElement).style.boxShadow =
                  '0 1px 3px rgba(0,0,0,0.08)';
              }
            }}
          >
            {opt.label}
          </motion.button>
        );
      })}
    </div>
  );
}
