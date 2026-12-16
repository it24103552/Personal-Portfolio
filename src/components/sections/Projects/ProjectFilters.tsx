/**
 * ProjectFilters.tsx
 * ─────────────────────────────────────────────────────────────
 * Centered glass pill filter toggle buttons with live mono counts
 * reflecting the current search query.
 */

import type { FilterKey, FilterOption } from '@/types/project.types';

export interface ProjectFiltersProps {
  options: FilterOption[];
  active: FilterKey;
  counts: Record<FilterKey, number>;
  onChange: (key: FilterKey) => void;
}

export function ProjectFilters({
  options,
  active,
  counts,
  onChange,
}: ProjectFiltersProps) {
  return (
    <div
      className="proj-filters"
      role="group"
      aria-label="Filter projects by category"
    >
      {options.map((opt) => {
        const isActive = opt.key === active;
        const count = counts[opt.key] ?? 0;

        return (
          <button
            key={opt.key}
            id={`filter-${opt.key}`}
            type="button"
            aria-pressed={isActive}
            className="proj-filter-chip"
            onClick={() => onChange(opt.key)}
          >
            <span>{opt.label}</span>
            <span className="proj-filter-count" aria-label={`${count} projects`}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
