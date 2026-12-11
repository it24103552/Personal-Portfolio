/**
 * Education.tsx — Section Organism
 * Planned (Phase 3): Education cards with institution logo, degree,
 * GPA, relevant coursework, and achievement highlights.
 */
import { SECTION_IDS } from '@/constants';

export function Education() {
  return (
    <section id={SECTION_IDS.education} className="section-container">
      <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
        Education Section — Phase 3
      </p>
    </section>
  );
}
