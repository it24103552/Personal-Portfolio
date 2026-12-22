import { useEffect } from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Projects } from '@/components/sections/Projects';

export default function ProjectsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const prevTitle = document.title;
    document.title = 'Projects — Kanishka Madushan | Software Developer';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <PageWrapper>
      <div style={{ paddingTop: '4rem' }}>
        <Projects />
      </div>
    </PageWrapper>
  );
}
