/**
 * HeroImageComposition.tsx
 * ─────────────────────────────────────────────────────────────
 * Three depth-separated floating glass panels inside a 3D stage:
 *   1. Portrait         (mid-front, left)     — portrait photo, soft violet glow,
 *                                               "Available for work" pill, caption overlay
 *   2. Coding Workspace (back, top-right)     — workspace image with thin violet glass frame
 *   3. Project Showcase (front, bottom-right) — auto-rotating project cards with route link
 *
 * Uses plain DOM CSS custom-property updates (zero React re-renders per mousemove)
 * for smooth cursor-parallax tilt (max ~8deg) and per-panel radial pointer sheen.
 * Tilt, sheen, floating motion, and auto-rotation respect touch & prefers-reduced-motion.
 */

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Link } from 'react-router-dom';
import portraitPhoto from '@/assets/images/linkedin-pic.png';

export interface HeroShowcaseProject {
  readonly title: string;
  readonly image: string;
  readonly link: string;
  readonly alt: string;
}

/**
 * Add more projects here to automatically cycle through them every 5 seconds.
 * With a single entry, the card renders that project statically without rotating.
 */
const SHOWCASE_PROJECTS: readonly HeroShowcaseProject[] = [
  {
    title: 'Rich Apparel Web',
    image: '/images/projects/rich-apparal-web/rich-apparel-homepage.png',
    link: '/projects/apparel-web',
    alt: 'Rich Apparel Web e-commerce homepage preview',
  },
];

const WORKSPACE_IMAGE = '/images/Hero/coding-workspace.png';
const ROTATE_INTERVAL_MS = 5000;

interface HeroImageCompositionProps {
  reducedMotion?: boolean;
  isTouch?: boolean;
}

const REST_ROTATE_Y = -6;
const REST_ROTATE_X = 3;
const MAX_TILT_Y = 8;
const MAX_TILT_X = 6;

export function HeroImageComposition({
  reducedMotion = false,
  isTouch = false,
}: HeroImageCompositionProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const stackRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLElement | null>(null);
  const workspaceRef = useRef<HTMLElement | null>(null);
  const projectRef = useRef<HTMLElement | null>(null);

  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [isProjectPaused, setIsProjectPaused] = useState(false);

  const interactive = !reducedMotion && !isTouch;
  const projectCount = SHOWCASE_PROJECTS.length;

  useEffect(() => {
    if (projectCount <= 1 || reducedMotion || isProjectPaused) return;
    const timer = window.setInterval(() => {
      setActiveProjectIdx((prev) => (prev + 1) % projectCount);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [projectCount, reducedMotion, isProjectPaused]);

  const currentProject = SHOWCASE_PROJECTS[activeProjectIdx] ?? SHOWCASE_PROJECTS[0];

  const updatePanelSheen = (panel: HTMLElement | null, clientX: number, clientY: number) => {
    if (!panel) return;
    const rect = panel.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    panel.style.setProperty('--sheen-x', `${x.toFixed(1)}px`);
    panel.style.setProperty('--sheen-y', `${y.toFixed(1)}px`);
    panel.style.setProperty('--sheen-opacity', '1');
  };

  const clearPanelSheen = (panel: HTMLElement | null) => {
    if (!panel) return;
    panel.style.setProperty('--sheen-opacity', '0');
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive || e.pointerType === 'touch') return;
    const stage = stageRef.current;
    const stack = stackRef.current;
    if (!stage || !stack) return;

    const rect = stage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1; // -1..1

    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    const rotY = REST_ROTATE_Y + clampedX * MAX_TILT_Y;
    const rotX = REST_ROTATE_X - clampedY * MAX_TILT_X;

    stack.style.setProperty('--tilt-y', `${rotY.toFixed(2)}deg`);
    stack.style.setProperty('--tilt-x', `${rotX.toFixed(2)}deg`);

    updatePanelSheen(portraitRef.current, e.clientX, e.clientY);
    updatePanelSheen(workspaceRef.current, e.clientX, e.clientY);
    updatePanelSheen(projectRef.current, e.clientX, e.clientY);
  };

  const handlePointerLeave = () => {
    const stack = stackRef.current;
    if (stack) {
      stack.style.setProperty('--tilt-y', `${REST_ROTATE_Y}deg`);
      stack.style.setProperty('--tilt-x', `${REST_ROTATE_X}deg`);
    }
    clearPanelSheen(portraitRef.current);
    clearPanelSheen(workspaceRef.current);
    clearPanelSheen(projectRef.current);
  };

  return (
    <div
      ref={stageRef}
      className="hero-panels-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={stackRef} className="hero-panels-stack">
        {/* Soft violet radial glow behind the portrait card */}
        <div className="hero-portrait-glow" aria-hidden="true" />

        {/* ── Card 2 (back layer, top-right): Coding Workspace ── */}
        <div className="hero-panel-slot hero-panel-workspace-slot">
          <article
            ref={workspaceRef}
            className="hero-glass-panel hero-panel-workspace hero-float-workspace"
            aria-label="Coding Workspace"
          >
            <img
              src={WORKSPACE_IMAGE}
              alt="Coding workspace setup with illuminated code editor"
              width={1920}
              height={1200}
              className="hero-card-img hero-workspace-img"
              decoding="async"
            />
          </article>
        </div>

        {/* ── Card 1 (mid layer, large left): Portrait ── */}
        <div className="hero-panel-slot hero-panel-portrait-slot">
          <article
            ref={portraitRef}
            className="hero-glass-panel hero-panel-portrait hero-float-portrait"
            aria-label="Kanishka Madushan — Full Stack Developer in Sri Lanka"
          >
            <img
              src={portraitPhoto}
              alt="Portrait of Kanishka Madushan, Full Stack Developer"
              width={1086}
              height={1448}
              className="hero-card-img hero-portrait-img"
              decoding="async"
              fetchPriority="high"
            />

            <div className="hero-available-pill">
              <span className="hero-available-dot" aria-hidden="true" />
              <span>Available for work</span>
            </div>

            <div className="hero-portrait-overlay">
              <p className="hero-portrait-caption">Full Stack Developer · Sri Lanka</p>
            </div>
          </article>
        </div>

        {/* ── Card 3 (front layer, bottom-right): Project Showcase ── */}
        {currentProject ? (
          <div className="hero-panel-slot hero-panel-project-slot">
            <article
              ref={projectRef}
              className="hero-glass-panel hero-panel-project hero-float-project"
              aria-label={`Featured Project: ${currentProject.title}`}
              onMouseEnter={() => setIsProjectPaused(true)}
              onMouseLeave={() => setIsProjectPaused(false)}
              onFocus={() => setIsProjectPaused(true)}
              onBlur={() => setIsProjectPaused(false)}
            >
              <div
                key={`${currentProject.link}-${activeProjectIdx}`}
                className="hero-project-slide"
              >
                <img
                  src={currentProject.image}
                  alt={currentProject.alt}
                  width={1024}
                  height={1536}
                  className="hero-card-img hero-project-img"
                  decoding="async"
                />

                {projectCount > 1 && (
                  <div className="hero-project-dots" aria-hidden="true">
                    {SHOWCASE_PROJECTS.map((proj, idx) => (
                      <span
                        key={proj.link}
                        className={`hero-project-dot${
                          idx === activeProjectIdx ? ' hero-project-dot--active' : ''
                        }`}
                      />
                    ))}
                  </div>
                )}

                <div className="hero-project-overlay">
                  <span className="hero-project-title">{currentProject.title}</span>
                  <Link
                    to={currentProject.link}
                    className="hero-project-link"
                    aria-label={`View ${currentProject.title} project details`}
                  >
                    <span>View Project</span>
                    <span className="hero-project-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        ) : null}
      </div>
    </div>
  );
}
