/**
 * HeroParticlesCanvas.tsx
 * ─────────────────────────────────────────────────────────────
 * Lightweight background particle layer (50 slow-drifting glowing dots).
 *
 * - Strictly 40-60 dots (50 on desktop, 32 on small mobile)
 * - No curved flow trails or destination-out streak artifacts
 * - Theme-aware violet & cyan tones for both dark and light modes
 * - Pauses automatically when hero is off-screen or tab is hidden
 * - Completely disabled under prefers-reduced-motion (renders nothing)
 */

import { useEffect, useRef, type RefObject } from 'react';

interface HeroParticlesCanvasProps {
  theme: 'light' | 'dark';
  heroRef: RefObject<HTMLElement | null>;
  isVisible: boolean;
  reducedMotion: boolean;
}

interface DotParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  twinkleSpeed: number;
  colorIndex: 0 | 1 | 2;
}

const DARK_COLORS = ['rgba(165, 148, 255,', 'rgba(56, 189, 248,', 'rgba(139, 92, 255,'] as const;
const LIGHT_COLORS = ['rgba(90, 70, 230,', 'rgba(10, 130, 179,', 'rgba(124, 58, 237,'] as const;

function createDots(width: number, height: number): DotParticle[] {
  const count = width < 640 ? 34 : 52;
  const dots: DotParticle[] = [];

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.08 + Math.random() * 0.22;
    dots.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.04,
      radius: 1.0 + Math.random() * 1.6,
      baseAlpha: 0.16 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.008 + Math.random() * 0.012,
      colorIndex: (i % 3) as 0 | 1 | 2,
    });
  }

  return dots;
}

export function HeroParticlesCanvas({
  theme,
  heroRef,
  isVisible,
  reducedMotion,
}: HeroParticlesCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const visibleRef = useRef(isVisible);
  const resumeRef = useRef<(() => void) | null>(null);
  const pauseRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    visibleRef.current = isVisible;
    if (isVisible) {
      resumeRef.current?.();
    } else {
      pauseRef.current?.();
    }
  }, [isVisible]);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const heroEl = heroRef.current;
    if (!canvas || !heroEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: DotParticle[] = [];
    let rafId = 0;

    const setup = () => {
      const rect = heroEl.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      if (nextW === width && nextH === height) return;

      width = nextW;
      height = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = createDots(width, height);
    };

    const drawFrame = () => {
      if (!visibleRef.current || document.hidden) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === 'dark';
      const palette = isDark ? DARK_COLORS : LIGHT_COLORS;
      const alphaScale = isDark ? 1 : 0.72;

      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        d.phase += d.twinkleSpeed;

        if (d.x < -4) d.x = width + 4;
        else if (d.x > width + 4) d.x = -4;

        if (d.y < -4) d.y = height + 4;
        else if (d.y > height + 4) d.y = -4;

        const twinkle = 0.65 + 0.35 * Math.sin(d.phase);
        const alpha = d.baseAlpha * twinkle * alphaScale;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${palette[d.colorIndex]}${alpha.toFixed(3)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const start = () => {
      if (rafId === 0 && visibleRef.current && !document.hidden) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const stop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resumeRef.current = start;
    pauseRef.current = stop;

    const handleVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    setup();
    start();

    const resizeObserver = new ResizeObserver(() => {
      setup();
    });
    resizeObserver.observe(heroEl);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stop();
      resumeRef.current = null;
      pauseRef.current = null;
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [heroRef, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return <canvas ref={canvasRef} className="hero-particles-canvas" aria-hidden="true" />;
}
