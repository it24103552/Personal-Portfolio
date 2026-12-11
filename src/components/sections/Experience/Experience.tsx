/**
 * Experience.tsx — Section Organism
 * Planned (Phase 3): Vertical timeline with animated entry reveals,
 * company logos, role titles, duration badges, and bullet achievements.
 */
import { SECTION_IDS } from '@/constants';

export function Experience() {
  return (
    <section id={SECTION_IDS.experience} className="section-container">
      <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
        Experience Section — Phase 3
      </p>
    </section>
  );
}
