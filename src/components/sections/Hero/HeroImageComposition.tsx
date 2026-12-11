/**
 * HeroImageComposition.tsx
 * ─────────────────────────────────────────────────────────────
 * Three depth-separated futuristic glass panels inside a 3D stage:
 *   1. Portrait Photo   (translateZ: 70px)  — gradient "M" monogram
 *   2. Coding Workspace (translateZ: 0px)   — mini terminal readout
 *   3. Project Showcase (translateZ: 130px) — accent-gradient skeleton bars
 *
 * Uses plain DOM custom-property updates (zero React re-renders per mousemove)
 * for smooth 3D cursor tilt (-14deg ± 13deg Y, 6deg ± 9deg X) and per-panel
 * radial pointer sheen. Tilt and sheen are disabled on touch & reduced motion.
 */

import { useRef, type PointerEvent as ReactPointerEvent } from 'react';

interface HeroImageCompositionProps {
  reducedMotion?: boolean;
  isTouch?: boolean;
}

const REST_ROTATE_Y = -14;
const REST_ROTATE_X = 6;
const RANGE_Y = 13;
const RANGE_X = 9;

export function HeroImageComposition({
  reducedMotion = false,
  isTouch = false,
}: HeroImageCompositionProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const stackRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLElement | null>(null);
  const workspaceRef = useRef<HTMLElement | null>(null);
  const projectRef = useRef<HTMLElement | null>(null);

  const interactive = !reducedMotion && !isTouch;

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

    const rotY = REST_ROTATE_Y + clampedX * RANGE_Y;
    const rotX = REST_ROTATE_X - clampedY * RANGE_X;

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
        {/* ── Panel 2 (back layer, translateZ: 0px): Coding Workspace ── */}
        <article
          ref={workspaceRef}
          className="hero-glass-panel hero-panel-workspace"
          aria-label="Coding Workspace — Coming Soon"
        >
          <div className="hero-panel-content">
            <div className="hero-panel-label">
              <span>Coding Workspace</span>
              <span className="hero-window-dots" aria-hidden="true">
                <span className="hero-window-dot" style={{ background: '#fb7185' }} />
                <span className="hero-window-dot" style={{ background: '#fbbf24' }} />
                <span className="hero-window-dot" style={{ background: '#34d399' }} />
              </span>
            </div>

            <div className="hero-terminal-body" aria-hidden="true">
              <div className="hero-term-line hero-term-cmd">
                <span className="hero-term-prompt">$</span>
                npm run dev
              </div>
              <div className="hero-term-line hero-term-out">ready on localhost:3000</div>
              <div className="hero-term-line hero-term-cmd">
                <span className="hero-term-prompt">$</span>
                agent build --ship
              </div>
              <div className="hero-term-line hero-term-ok">✓ app deployed</div>
            </div>

            <div className="hero-panel-label">
              <span>Coming Soon</span>
            </div>
          </div>
        </article>

        {/* ── Panel 1 (mid layer, translateZ: 70px): Portrait Photo ── */}
        <article
          ref={portraitRef}
          className="hero-glass-panel hero-panel-portrait"
          aria-label="Portrait Photo — Coming Soon"
        >
          <div className="hero-panel-content">
            <div className="hero-panel-label">
              <span className="hero-portrait-meta">
                <span className="hero-status-dot" aria-hidden="true" />
                <span>Portrait</span>
              </span>
            </div>

            <div className="hero-portrait-stage" aria-hidden="true">
              <div className="hero-portrait-ring">
                <span className="hero-portrait-monogram">M</span>
              </div>
            </div>

            <div className="hero-panel-label">
              <span>Portrait Photo — Coming Soon</span>
            </div>
          </div>
        </article>

        {/* ── Panel 3 (front layer, translateZ: 130px): Project Showcase ── */}
        <article
          ref={projectRef}
          className="hero-glass-panel hero-panel-project"
          aria-label="Project Showcase — Coming Soon"
        >
          <div className="hero-panel-content">
            <div className="hero-panel-label">
              <span>Project Showcase</span>
            </div>

            <div className="hero-showcase-body" aria-hidden="true">
              <div className="hero-skeleton-bar hero-skeleton-bar--lg" />
              <div className="hero-skeleton-bar hero-skeleton-bar--md" />
              <div className="hero-skeleton-bar hero-skeleton-bar--sm" />
              <div className="hero-showcase-chips">
                <span className="hero-showcase-chip" />
                <span className="hero-showcase-chip" />
                <span className="hero-showcase-chip" />
              </div>
            </div>

            <div className="hero-panel-label">
              <span>Coming Soon</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
