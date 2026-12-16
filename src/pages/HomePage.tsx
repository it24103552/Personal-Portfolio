/**
 * HomePage.tsx
 * ─────────────────────────────────────────────────────────────
 * Orchestrates all home-page sections in order.
 *
 * WHY is this file so thin?
 * It's intentionally a composition layer only.
 * No logic, no data fetching, no state — just ordering sections.
 * Each section component handles its own data and layout.
 *
 * Section order (approved in Phase 1):
 *   Hero → About → Skills → Experience → Education → Projects → Contact
 */

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { JourneySection } from '@/components/sections/Journey';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const id = location.hash.replace('#', '');
    // Wait one frame so lazily mounted sections are in the DOM
    const frameId = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(frameId);
  }, [location.hash]);

  return (
    <PageWrapper>
      <Hero />
      <About />
      <Skills />
      <JourneySection />
      <Projects />
      <Contact />
    </PageWrapper>
  );
}
