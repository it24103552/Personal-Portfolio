/**
 * ArchitectureDiagram.tsx
 * ─────────────────────────────────────────────────────────────
 * Interactive 300px canvas architecture diagram inside a glass card:
 *   - Evenly spaced columns with mono layer names at top
 *   - Nodes (radius 6, nodefill fill, accent2 stroke) + 12px mono labels
 *   - Every-to-every adjacent connections (accent -> accent2, 50% opacity, 1.3px)
 *   - Glowing accent2 packets (r=3, blur=10, ~10% spawn/frame, +0.018/frame)
 *   - DPR capped at 2, ResizeObserver, theme MutationObserver
 *   - Single rAF loop running ONLY while canvas is visible (IntersectionObserver)
 *   - Reduced motion: single static draw without packets
 *   - Visually hidden `sr-only` list mirrors layers for screen readers
 */

import { useEffect, useMemo, useRef } from 'react';
import type { Project } from '@/types/project.types';
import { GlassCard } from './CaseStudyPrimitives';

const TOOL_EXCLUSIONS = new Set([
  'github',
  'git',
  'vs code',
  'intellij idea',
  'eclipse ide',
  'android studio',
  'postman',
  'figma',
  'jupyter notebook',
  'dbeaver',
  'maven',
  'apache maven',
]);

const INTERFACE_KEYWORDS = [
  'jsp',
  'bootstrap',
  'react native',
  'react',
  'flutter',
  'html',
  'css',
  'ajax',
  'matplotlib',
  'seaborn',
];

const DATA_KEYWORDS = [
  'mysql',
  'postgresql',
  'postgres',
  'mongodb',
  'supabase',
  'asyncstorage',
  'sqlite',
  'jdbc',
  'hibernate',
  'jpa',
  'pandas',
  'numpy',
];

function deriveLayers(technologies: string[]): Array<[string, string[]]> {
  const ui: string[] = [];
  const logic: string[] = [];
  const data: string[] = [];

  for (const tech of technologies) {
    const lower = tech.trim().toLowerCase();
    if (!lower || TOOL_EXCLUSIONS.has(lower)) continue;
    if (DATA_KEYWORDS.some((kw) => lower.includes(kw))) {
      data.push(tech);
    } else if (INTERFACE_KEYWORDS.some((kw) => lower.includes(kw))) {
      ui.push(tech);
    } else {
      logic.push(tech);
    }
  }

  const out: Array<[string, string[]]> = [];
  if (ui.length > 0) out.push(['Interface', ui]);
  if (logic.length > 0) out.push(['Logic', logic]);
  if (data.length > 0) out.push(['Data', data]);
  if (out.length === 0 && technologies.length > 0) out.push(['Stack', technologies]);
  return out;
}

interface NodePos {
  x: number;
  y: number;
  label: string;
}

interface Edge {
  from: NodePos;
  to: NodePos;
}

interface Packet {
  edge: Edge;
  t: number;
}

function readPalette(el: HTMLElement) {
  const style = getComputedStyle(el);
  return {
    nodefill: style.getPropertyValue('--cs-nodefill').trim() || '#121936',
    accent: style.getPropertyValue('--cs-accent').trim() || '#8f7bff',
    accent2: style.getPropertyValue('--cs-accent2').trim() || '#3fe0ff',
    muted: style.getPropertyValue('--cs-muted').trim() || '#93a0c9',
    text: style.getPropertyValue('--cs-body').trim() || '#bdc5e6',
  };
}

export interface ArchitectureDiagramProps {
  project: Project;
}

export function ArchitectureDiagram({ project }: ArchitectureDiagramProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const layers = useMemo(() => {
    if (project.architecture?.layers && project.architecture.layers.length > 0) {
      return project.architecture.layers;
    }
    if (project.layers && project.layers.length > 0) {
      return project.layers;
    }
    return deriveLayers(project.technologies);
  }, [project.architecture, project.layers, project.technologies]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let palette = readPalette(wrap);
    let columns: Array<{ title: string; x: number; nodes: NodePos[] }> = [];
    let edges: Edge[] = [];
    let packets: Packet[] = [];
    let rafId = 0;
    let isVisible = false;

    const computeLayout = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const colCount = layers.length;
      const padX = Math.min(100, Math.max(60, width * 0.15));
      const usableW = Math.max(1, width - padX * 2);
      const topHeaderY = 28;
      const topNodeY = 66;
      const bottomPadY = 34;
      const usableH = Math.max(40, height - topNodeY - bottomPadY);

      columns = layers.map(([layerName, items], colIdx) => {
        const x =
          colCount === 1
            ? width / 2
            : padX + (colIdx / (colCount - 1)) * usableW;

        const count = items.length;
        const nodes: NodePos[] = items.map((label, nodeIdx) => {
          const y =
            count === 1
              ? topNodeY + usableH / 2
              : topNodeY + (nodeIdx / (count - 1)) * usableH;
          return { x, y, label };
        });

        return { title: layerName, x, nodes };
      });

      edges = [];
      for (let c = 0; c < columns.length - 1; c++) {
        const cur = columns[c];
        const next = columns[c + 1];
        if (!cur || !next) continue;
        for (const from of cur.nodes) {
          for (const to of next.nodes) {
            edges.push({ from, to });
          }
        }
      }
      packets = [];
      return topHeaderY;
    };

    const drawFrame = (topHeaderY: number, animatePackets: boolean) => {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Edges: accent -> accent2, 50% opacity, 1.3px
      ctx.lineWidth = 1.3;
      ctx.globalAlpha = 0.5;
      for (const edge of edges) {
        const grad = ctx.createLinearGradient(
          edge.from.x,
          edge.from.y,
          edge.to.x,
          edge.to.y
        );
        grad.addColorStop(0, palette.accent);
        grad.addColorStop(1, palette.accent2);
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(edge.from.x, edge.from.y);
        ctx.lineTo(edge.to.x, edge.to.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Packets: r=3, shadowBlur=10, ~10% spawn, +0.018/frame
      if (animatePackets && edges.length > 0) {
        if (Math.random() < 0.1 && packets.length < 24) {
          const picked = edges[Math.floor(Math.random() * edges.length)];
          if (picked) packets.push({ edge: picked, t: 0 });
        }

        ctx.save();
        ctx.fillStyle = palette.accent2;
        ctx.shadowColor = palette.accent2;
        ctx.shadowBlur = 10;

        const nextPackets: Packet[] = [];
        for (const pkt of packets) {
          pkt.t += 0.018;
          if (pkt.t >= 1) continue;
          const px = pkt.edge.from.x + (pkt.edge.to.x - pkt.edge.from.x) * pkt.t;
          const py = pkt.edge.from.y + (pkt.edge.to.y - pkt.edge.from.y) * pkt.t;
          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fill();
          nextPackets.push(pkt);
        }
        packets = nextPackets;
        ctx.restore();
      }

      // Layer headers, nodes (r=6), and 12px mono labels
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const col of columns) {
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillStyle = palette.muted;
        ctx.fillText(col.title.toUpperCase(), col.x, topHeaderY);

        for (const node of col.nodes) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 6, 0, Math.PI * 2);
          ctx.fillStyle = palette.nodefill;
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = palette.accent2;
          ctx.stroke();

          ctx.font = '500 12px "JetBrains Mono", monospace';
          ctx.fillStyle = palette.text;
          const half = ctx.measureText(node.label).width / 2;
          const labelX = Math.max(half + 10, Math.min(width - half - 10, node.x));
          ctx.fillText(node.label, labelX, node.y + 19);
        }
      }

      ctx.restore();
    };

    let topHeaderY = computeLayout();
    drawFrame(topHeaderY, false);

    const tick = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      drawFrame(topHeaderY, true);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!reducedMotion && isVisible && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0]?.isIntersecting);
          if (isVisible) {
            if (reducedMotion) {
              drawFrame(topHeaderY, false);
            } else {
              startLoop();
            }
          } else {
            stopLoop();
          }
        },
        { threshold: 0 }
      );
      io.observe(wrap);
    } else {
      isVisible = true;
      startLoop();
    }

    const handleResize = () => {
      palette = readPalette(wrap);
      topHeaderY = computeLayout();
      if (reducedMotion || !isVisible) {
        drawFrame(topHeaderY, false);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(handleResize);
      ro.observe(wrap);
    }

    const themeObs = new MutationObserver(() => {
      palette = readPalette(wrap);
      if (reducedMotion || !isVisible) {
        drawFrame(topHeaderY, false);
      }
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });

    if (typeof document !== 'undefined' && 'fonts' in document) {
      void document.fonts.ready.then(handleResize).catch(() => {});
    }

    return () => {
      stopLoop();
      io?.disconnect();
      ro?.disconnect();
      themeObs.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [layers]);

  return (
    <>
      <GlassCard className="cs-arch-card">
        <div ref={wrapRef} className="cs-arch-canvas-wrap">
          <canvas ref={canvasRef} className="cs-arch-canvas" aria-hidden="true" />
        </div>
        {/* Screen-reader equivalent of the visual architecture layers */}
        <ul className="sr-only">
          {layers.map(([layerName, techs]) => (
            <li key={layerName}>
              {layerName}: {techs.join(', ')}
            </li>
          ))}
        </ul>
      </GlassCard>
      <p className="cs-arch-caption">
        Interactive overview generated from the tech stack.
      </p>
    </>
  );
}
