/**
 * src/components/sections/Journey/JourneySection.tsx — Section Organism
 * ─────────────────────────────────────────────────────────────
 * Combines Education, Certifications, and Experience into a unified,
 * professional timeline and progression showcase.
 *
 * Architecture:
 *   1. Section Heading (My Journey + Subtitle)
 *   2. Sticky Sub-Navigation (optional recruiter jump bar)
 *   3. Vertical Timeline (Desktop center alternating / Mobile single column)
 *   4. Dedicated Education Section (SLIIT BSc Hons IT card)
 *   5. Certifications Grid (with disabled View Certificate buttons)
 *   6. Achievements Grid (animated CountUp stats)
 *   7. Currently Learning Grid (Flutter, Supabase, AI-assisted Dev, etc.)
 *   8. What's Next Roadmap Grid (Internship, Open source, SaaS, etc.)
 */

import { SECTION_IDS } from '@/constants';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionHeader } from './SectionHeader';
import { JourneyNav } from './JourneyNav';
import { Timeline } from './Timeline';
import { EducationCard } from './EducationCard';
import { CertificateCard } from './CertificateCard';
import { AchievementCard } from './AchievementCard';
import { GoalCard } from './GoalCard';

import {
  journeyTimelineEvents,
  journeyEducationData,
  journeyCertificationsData,
  journeyAchievementsData,
  journeyCurrentGoals,
} from '@/data/journey';

export function JourneySection() {
  return (
    <section
      id={SECTION_IDS.journey}
      aria-label="My Journey and Software Development Timeline"
      className="section-container relative overflow-hidden"
    >
      {/* Compatibility anchors for old navigation links (#experience / #education) */}
      <span id={SECTION_IDS.experience} className="sr-only" />

      {/* Background Decorative Mesh Glows */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-0 w-96 h-96 rounded-full pointer-events-none opacity-20 blur-3xl -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full pointer-events-none opacity-20 blur-3xl -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)',
        }}
      />

      {/* ── 1. Main Section Title ──────────────────────────────── */}
      <SectionHeading
        overline="PROGRESSION & GROWTH"
        title={
          <>
            My <span className="gradient-text">Journey</span>
          </>
        }
        description="A timeline of my education, certifications and software development journey."
      />

      {/* ── 2. Sticky Sub-Navigation ───────────────────────────── */}
      <JourneyNav />

      {/* ── 3. Timeline Subsection ─────────────────────────────── */}
      <div id="journey-timeline" className="mb-20 md:mb-28 scroll-mt-28">
        <Timeline events={journeyTimelineEvents} />
      </div>

      {/* ── 4. Dedicated Education Subsection ──────────────────── */}
      <div id="journey-education" className="mb-20 md:mb-28 scroll-mt-28">
        <span id={SECTION_IDS.education} className="sr-only" />
        <SectionHeader
          overline="ACADEMIC FOUNDATION"
          title="Education"
          subtitle="Building a rigorous theoretical and practical computer science foundation."
        />
        <div className="max-w-4xl mx-auto">
          <EducationCard data={journeyEducationData} />
        </div>
      </div>

      {/* ── 5. Certifications Subsection ───────────────────────── */}
      <div id="journey-certifications" className="mb-20 md:mb-28 scroll-mt-28">
        <SectionHeader
          overline="VERIFIED CREDENTIALS"
          title="Certifications"
          subtitle="Formal institutional training programs and communication credentials."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {journeyCertificationsData.map((cert, idx) => (
            <CertificateCard key={cert.id} certificate={cert} index={idx} />
          ))}
        </div>
      </div>

      {/* ── 6. Achievements Subsection ─────────────────────────── */}
      <div id="journey-achievements" className="mb-20 md:mb-28 scroll-mt-28">
        <SectionHeader
          overline="MILESTONES"
          title="Achievements"
          subtitle="Quantifiable progress across projects, technologies, and mindset."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 max-w-6xl mx-auto">
          {journeyAchievementsData.map((ach, idx) => (
            <AchievementCard key={ach.id} achievement={ach} index={idx} />
          ))}
        </div>
      </div>

      {/* ── 7. Currently Learning Subsection ───────────────────── */}
      <div id="journey-goals" className="mb-20 md:mb-28 scroll-mt-28">
        <SectionHeader
          overline="CONTINUOUS GROWTH"
          title="Currently Learning"
          subtitle="Modern frameworks, backend architectures, and AI development paradigms."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {journeyCurrentGoals.map((goal, idx) => (
            <GoalCard key={goal.id} goal={goal} index={idx} variant="learning" />
          ))}
        </div>
      </div>
    </section>
  );
}
