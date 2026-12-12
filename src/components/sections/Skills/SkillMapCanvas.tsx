/**
 * SkillMapCanvas.tsx
 * ─────────────────────────────────────────────────────────────
 * Interactive HTML5 Canvas skill constellation map (zero external libs).
 *
 * - Renders 27 circular skill nodes with proficiency progress rings
 * - Soft domain radial glows (alternating accent/accent2, ~14% opacity) + mono labels
 * - Active node (hovered ?? selected) scales +14%, glows in its level colour,
 *   and highlights incident edges as animated dashed accent->accent2 gradients
 * - Non-matching filter items and unrelated nodes dim cleanly to 30%
 * - Slow sine float + subtle 2% cursor parallax (disabled under prefers-reduced-motion)
 * - DPR capped at 2, IntersectionObserver pause off-screen, single RAF loop
 */

import { useEffect, useRef } from 'react';
import {
  skills,
  skillConnections,
  skillNeighbors,
  type SkillId,
  type SkillLevelNumber,
} from '@/data/skills';
import { SKILL_MAP_LAYOUT } from './skillMapLayout';

export interface SkillMapCanvasProps {
  theme: 'light' | 'dark';
  selectedId: SkillId;
  hoveredId: SkillId | null;
  matchingIds: ReadonlySet<SkillId>;
  reducedMotion: boolean;
  onSelectSkill: (id: SkillId) => void;
  onHoverSkill: (id: SkillId | null) => void;
}

interface Palette {
  nodeFill: string;
  line: string;
  text: string;
  muted: string;
  accent: string;
  accent2: string;
  level1: string;
  level2: string;
  level3: string;
}

function readPalette(theme: 'light' | 'dark'): Palette {
  if (typeof window !== 'undefined') {
    const s = getComputedStyle(document.documentElement);
    const get = (name: string, fallback: string) => s.getPropertyValue(name).trim() || fallback;
    if (theme === 'dark') {
      return {
        nodeFill: get('--skills-nodefill', '#121936'),
        line: get('--skills-line', 'rgba(140, 150, 255, 0.24)'),
        text: get('--skills-text', '#f2f4ff'),
        muted: get('--skills-muted', '#93a0c9'),
        accent: get('--skills-accent', '#8f7bff'),
        accent2: get('--skills-accent2', '#3fe0ff'),
        level1: get('--skills-level1', '#f5b94a'),
        level2: get('--skills-level2', '#9a8cff'),
        level3: get('--skills-level3', '#4fd6a0'),
      };
    }
    return {
      nodeFill: get('--skills-nodefill', '#ffffff'),
      line: get('--skills-line', 'rgba(70, 60, 200, 0.2)'),
      text: get('--skills-text', '#14172b'),
      muted: get('--skills-muted', '#566086'),
      accent: get('--skills-accent', '#5a46e6'),
      accent2: get('--skills-accent2', '#0a82b3'),
      level1: get('--skills-level1', '#a8660a'),
      level2: get('--skills-level2', '#5a46e6'),
      level3: get('--skills-level3', '#0f8a5f'),
    };
  }

  return {
    nodeFill: '#121936',
    line: 'rgba(140, 150, 255, 0.24)',
    text: '#f2f4ff',
    muted: '#93a0c9',
    accent: '#8f7bff',
    accent2: '#3fe0ff',
    level1: '#f5b94a',
    level2: '#9a8cff',
    level3: '#4fd6a0',
  };
}

function hexToRgba(color: string, alpha: number): string {
  const trimmed = color.trim();
  if (trimmed.startsWith('#')) {
    const hex = trimmed.slice(1);
    const full =
      hex.length === 3
        ? hex
            .split('')
            .map((c) => c + c)
            .join('')
        : hex;
    if (full.length === 6) {
      const r = parseInt(full.slice(0, 2), 16);
      const g = parseInt(full.slice(2, 4), 16);
      const b = parseInt(full.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }
  return trimmed;
}

function getLevelColor(level: SkillLevelNumber, palette: Palette): string {
  if (level === 1) return palette.level1;
  if (level === 2) return palette.level2;
  return palette.level3;
}

export function SkillMapCanvas({
  theme,
  selectedId,
  hoveredId,
  matchingIds,
  reducedMotion,
  onSelectSkill,
  onHoverSkill,
}: SkillMapCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Store latest reactive state in refs so a single RAF loop reads fresh values
  const stateRef = useRef({
    theme,
    selectedId,
    hoveredId,
    matchingIds,
    reducedMotion,
    palette: readPalette(theme),
  });

  const callbacksRef = useRef({ onSelectSkill, onHoverSkill });
  callbacksRef.current = { onSelectSkill, onHoverSkill };

  const drawNowRef = useRef<(() => void) | null>(null);

  // Sync reactive props & trigger immediate redraw (especially under reduced motion)
  useEffect(() => {
    stateRef.current = {
      theme,
      selectedId,
      hoveredId,
      matchingIds,
      reducedMotion,
      palette: readPalette(theme),
    };
    drawNowRef.current?.();
  }, [theme, selectedId, hoveredId, matchingIds, reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let startTime = performance.now();

    // Smooth parallax offset (-1..1 target -> smoothed)
    let targetPx = 0;
    let targetPy = 0;
    let currentPx = 0;
    let currentPy = 0;

    // Last rendered node screen coordinates for accurate hit-testing
    const screenCoords = new Map<SkillId, { x: number; y: number; r: number }>();

    const computeNodeRadius = () => {
      const base = Math.min(width, height) * 0.032;
      return Math.max(13, Math.min(21, base));
    };

    const drawFrame = (now: number) => {
      if (width <= 0 || height <= 0) return;

      const {
        selectedId: curSelected,
        hoveredId: curHovered,
        matchingIds: curMatching,
        reducedMotion: curReduced,
        palette,
      } = stateRef.current;

      const elapsedSec = curReduced ? 0 : (now - startTime) * 0.001;
      const activeId: SkillId = curHovered ?? curSelected;
      const activeNeighbors = new Set<SkillId>(skillNeighbors[activeId] ?? []);

      // Smoothly interpolate parallax (2% of canvas dimensions max)
      if (curReduced) {
        currentPx = 0;
        currentPy = 0;
      } else {
        currentPx += (targetPx - currentPx) * 0.08;
        currentPy += (targetPy - currentPy) * 0.08;
      }

      const parallaxX = currentPx * width * 0.02;
      const parallaxY = currentPy * height * 0.02;

      const nodeR = computeNodeRadius();
      const padX = Math.max(36, nodeR * 2.1);
      const padTop = Math.max(40, nodeR * 2.2);
      const padBottom = Math.max(36, nodeR * 2.1);
      const usableW = Math.max(1, width - padX * 2);
      const usableH = Math.max(1, height - padTop - padBottom);

      ctx.clearRect(0, 0, width, height);

      // Compute current screen positions for all nodes
      screenCoords.clear();
      for (const skill of skills) {
        const layout = SKILL_MAP_LAYOUT.nodes[skill.id];
        const driftAmp = curReduced ? 0 : 3.2;
        const driftX = Math.sin(elapsedSec * 0.72 + layout.phase) * driftAmp;
        const driftY = Math.cos(elapsedSec * 0.64 + layout.phase * 1.27) * driftAmp;

        const x = padX + layout.nx * usableW + parallaxX + driftX;
        const y = padTop + layout.ny * usableH + parallaxY + driftY;
        const r = skill.id === activeId ? nodeR * 1.14 : nodeR;

        screenCoords.set(skill.id, { x, y, r });
      }

      // ── 1. Soft domain cluster glows (~14% opacity) & mono labels ──
      const glowRadius = Math.max(90, Math.min(width, height) * 0.25);
      for (const cluster of SKILL_MAP_LAYOUT.clusters) {
        const cx = padX + cluster.cx * usableW + parallaxX * 0.7;
        const cy = padTop + cluster.cy * usableH + parallaxY * 0.7;
        const glowColor = cluster.useAccent2 ? palette.accent2 : palette.accent;

        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, glowRadius);
        grad.addColorStop(0, hexToRgba(glowColor, 0.14));
        grad.addColorStop(0.55, hexToRgba(glowColor, 0.055));
        grad.addColorStop(1, hexToRgba(glowColor, 0));

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Small mono domain label above the cluster
        const labelY = Math.max(16, padTop + cluster.minY * usableH + parallaxY - nodeR - 20);
        const labelX = Math.max(66, Math.min(width - 66, cx));

        ctx.save();
        ctx.font = '600 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = palette.muted;
        ctx.globalAlpha = 0.82;
        ctx.fillText(cluster.label.toUpperCase(), labelX, labelY);
        ctx.restore();
      }

      // ── 2. Default (inactive) edges at ~13% opacity ──
      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = palette.muted;
      for (const [aId, bId] of skillConnections) {
        if (aId === activeId || bId === activeId) continue;
        const a = screenCoords.get(aId);
        const b = screenCoords.get(bId);
        if (!a || !b) continue;

        const bothMatched = curMatching.has(aId) && curMatching.has(bId);
        ctx.globalAlpha = bothMatched ? 0.13 : 0.06;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.restore();

      // ── 3. Active edges: accent -> accent2 gradient, 1.8px, dashed & animated ──
      ctx.save();
      ctx.lineWidth = 1.8;
      ctx.setLineDash([6, 5]);
      ctx.lineDashOffset = curReduced ? 0 : -elapsedSec * 22;
      ctx.lineCap = 'round';
      for (const [aId, bId] of skillConnections) {
        if (aId !== activeId && bId !== activeId) continue;
        const a = screenCoords.get(aId);
        const b = screenCoords.get(bId);
        if (!a || !b) continue;

        const start = aId === activeId ? a : b;
        const end = aId === activeId ? b : a;
        const grad = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
        grad.addColorStop(0, palette.accent);
        grad.addColorStop(1, palette.accent2);

        const peerId = aId === activeId ? bId : aId;
        const peerMatched = curMatching.has(peerId) && curMatching.has(activeId);
        ctx.globalAlpha = peerMatched ? 0.92 : 0.5;
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
      }
      ctx.restore();

      // ── 4. Circular nodes + proficiency rings + monograms + names ──
      const narrowMode = width < 600;
      const orderedSkills = [...skills].sort((a, b) => {
        const rank = (id: SkillId) => (id === activeId ? 2 : activeNeighbors.has(id) ? 1 : 0);
        return rank(a.id) - rank(b.id);
      });

      for (const skill of orderedSkills) {
        const pos = screenCoords.get(skill.id);
        if (!pos) continue;

        const isActive = skill.id === activeId;
        const isNeighbor = activeNeighbors.has(skill.id);
        const isMatched = curMatching.has(skill.id);
        const levelColor = getLevelColor(skill.level, palette);

        let nodeAlpha = 1;
        if (!isMatched) {
          nodeAlpha = 0.3;
        } else if (!isActive && !isNeighbor) {
          nodeAlpha = 0.3;
        }

        const r = pos.r;

        ctx.save();
        ctx.globalAlpha = nodeAlpha;

        // Node fill (ONLY active node uses shadowBlur for performance)
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
        if (isActive) {
          ctx.shadowColor = levelColor;
          ctx.shadowBlur = 18;
        }
        ctx.fillStyle = palette.nodeFill;
        ctx.fill();

        // Clear shadow before stroking rings and text
        ctx.shadowBlur = 0;

        // Track ring in line colour
        const ringR = r + 1.5;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, ringR, 0, Math.PI * 2);
        ctx.lineWidth = isActive ? 2.8 : 2.2;
        ctx.strokeStyle = palette.line;
        ctx.stroke();

        // Proficiency arc starting at top (-PI/2): 1/3, 2/3, or full circle
        const fraction = skill.level / 3;
        const startAngle = -Math.PI / 2;
        const endAngle = startAngle + Math.PI * 2 * fraction;

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, ringR, startAngle, endAngle);
        ctx.lineWidth = isActive ? 3.2 : 2.6;
        ctx.lineCap = 'round';
        ctx.strokeStyle = levelColor;
        ctx.stroke();

        // Node monogram (JetBrains Mono)
        const monoSize = Math.max(9.5, Math.min(12, r * 0.62));
        ctx.font = `700 ${monoSize.toFixed(1)}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = palette.text;
        ctx.fillText(skill.monogram, pos.x, pos.y + 0.5);

        // Skill name below node (12px bold Manrope; on <600px only active + neighbours)
        const showLabel = !narrowMode || isActive || isNeighbor;
        if (showLabel) {
          ctx.font = '700 12px "Manrope", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillStyle = isActive ? palette.text : palette.text;
          ctx.fillText(skill.name, pos.x, pos.y + ringR + 6);
        }

        ctx.restore();
      }
    };

    drawNowRef.current = () => {
      drawFrame(performance.now());
    };

    const setupSize = () => {
      const rect = container.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      if (nextW === width && nextH === height) return;

      width = nextW;
      height = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      drawFrame(performance.now());
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden || stateRef.current.reducedMotion) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (stateRef.current.reducedMotion || rafId !== 0 || !isVisible || document.hidden) return;
      startTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const hitTest = (clientX: number, clientY: number): SkillId | null => {
      const rect = canvas.getBoundingClientRect();
      const mx = clientX - rect.left;
      const my = clientY - rect.top;

      let closestId: SkillId | null = null;
      let closestDist = Infinity;

      for (const [id, pos] of screenCoords.entries()) {
        const hitR = pos.r + 10;
        const dist = Math.hypot(mx - pos.x, my - pos.y);
        if (dist <= hitR && dist < closestDist) {
          closestDist = dist;
          closestId = id;
        }
      }
      return closestId;
    };

    let lastCanvasHover: SkillId | null = null;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!stateRef.current.reducedMotion && e.pointerType !== 'touch') {
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
        targetPx = Math.max(-1, Math.min(1, nx));
        targetPy = Math.max(-1, Math.min(1, ny));
      }

      if (e.pointerType === 'touch') return;
      const hit = hitTest(e.clientX, e.clientY);
      canvas.style.cursor = hit ? 'pointer' : 'default';
      if (hit !== lastCanvasHover) {
        lastCanvasHover = hit;
        callbacksRef.current.onHoverSkill(hit);
      }
    };

    const handlePointerLeave = () => {
      targetPx = 0;
      targetPy = 0;
      canvas.style.cursor = 'default';
      if (lastCanvasHover !== null) {
        lastCanvasHover = null;
        callbacksRef.current.onHoverSkill(null);
      }
    };

    const handleClick = (e: MouseEvent) => {
      const hit = hitTest(e.clientX, e.clientY);
      if (hit) {
        callbacksRef.current.onSelectSkill(hit);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    setupSize();

    const resizeObserver = new ResizeObserver(() => {
      setupSize();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          drawFrame(performance.now());
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(container);

    canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    canvas.addEventListener('click', handleClick);
    document.addEventListener('visibilitychange', handleVisibility);

    if (!stateRef.current.reducedMotion) {
      startLoop();
    } else {
      drawFrame(performance.now());
    }

    return () => {
      drawNowRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('click', handleClick);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="skills-map-stage">
      <canvas ref={canvasRef} className="skills-map-canvas" aria-hidden="true" />
      <span className="skills-map-caption" aria-hidden="true">
        Hover to explore connections · Click a node to inspect
      </span>
    </div>
  );
}
