/**
 * CaseStudy/VideoSection.tsx
 * ─────────────────────────────────────────────────────────────
 * Video Demo section:
 *   - Embeds a lazy-loaded 16:9 YouTube/Vimeo/Loom or direct video
 *     player when `project.links.demo` is configured
 *   - Otherwise renders an intentional gradient + dotted placeholder
 */

import type { Project } from '@/types/project.types';
import { CaseSection, CsPlayIcon, PlaceholderPanel } from './CaseStudyPrimitives';

export interface VideoSectionProps {
  project: Project;
  sectionIndex?: number;
  totalSections?: number;
  embedded?: boolean;
}

function toEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.hostname.includes('youtube.com')) {
      const videoId = parsed.searchParams.get('v');
      if (videoId) return `https://www.youtube-nocookie.com/embed/${videoId}`;
      if (parsed.pathname.startsWith('/embed/')) return rawUrl;
    }
    if (parsed.hostname === 'youtu.be') {
      const videoId = parsed.pathname.slice(1);
      if (videoId) return `https://www.youtube-nocookie.com/embed/${videoId}`;
    }
    if (parsed.hostname.includes('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean).pop();
      if (id) return `https://player.vimeo.com/video/${id}`;
    }
    return rawUrl;
  } catch {
    return null;
  }
}

export function VideoSection({
  project,
  sectionIndex = 1,
  totalSections = 1,
  embedded = false,
}: VideoSectionProps) {
  const demoUrl = project.links.demo ?? null;
  const embedUrl = demoUrl ? toEmbedUrl(demoUrl) : null;

  const content = embedUrl ? (
    <div className="cs-video-frame">
      <iframe
        src={embedUrl}
        title={`${project.title} video walkthrough`}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="cs-video-iframe"
      />
    </div>
  ) : (
    <PlaceholderPanel
      gradientColors={project.gradientColors}
      icon={<CsPlayIcon size={22} />}
      label="VIDEO DEMO / coming soon"
    />
  );

  if (embedded) {
    return (
      <div id="demo" className="cs-subsection">
        <h3 className="cs-subsection-title">
          <span className="cs-subsection-dot" aria-hidden="true" />
          <span>Video Demo</span>
        </h3>
        {content}
      </div>
    );
  }

  return (
    <CaseSection
      id="demo"
      sectionIndex={sectionIndex}
      totalSections={totalSections}
      title="Video Demo"
    >
      {content}
    </CaseSection>
  );
}
