/**
 * FlowFieldCanvas.tsx
 * ─────────────────────────────────────────────────────────────
 * Lightweight interactive HTML5 Canvas particle flow field.
 *
 * - Up to 900 particles scaled by canvas area (width * height / 2200)
 * - Smooth pseudo-noise angle field from 3 sine/cosine waves over x, y, time
 * - Destination-out fade (alpha 0.07) for clean trails on transparent backgrounds
 * - 60% accent / 40% accent2, synced live with light & dark CSS tokens
 * - Swirl within 190px of cursor (desktop) + outward click/tap pulse within 260px
 * - DPR capped at 2, IntersectionObserver pause off-screen, single RAF loop
 * - Renders one static frame when prefers-reduced-motion is enabled
 */

import { useEffect, useRef, type RefObject } from 'react';

interface FlowFieldCanvasProps {
  theme: 'light' | 'dark';
  heroRef: RefObject<HTMLElement | null>;
  reducedMotion: boolean;
  isTouch: boolean;
}

interface Particle {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  isAccent2: boolean;
}

const MAX_PARTICLES = 900;
const MIN_PARTICLES = 120;
const BASE_SPEED = 1.1;
const SWIRL_RADIUS = 190;
const PULSE_RADIUS = 260;
const VELOCITY_DECAY = 0.93;
const TRAIL_FADE_ALPHA = 0.07;

function createParticles(width: number, height: number): Particle[] {
  const count = Math.min(
    MAX_PARTICLES,
    Math.max(MIN_PARTICLES, Math.floor((width * height) / 2200)),
  );
  const list: Particle[] = [];

  for (let i = 0; i < count; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    list.push({
      x,
      y,
      prevX: x,
      prevY: y,
      vx: 0,
      vy: 0,
      isAccent2: Math.random() >= 0.6, // 60% accent, 40% accent2
    });
  }
  return list;
}

function getFieldAngle(x: number, y: number, t: number): number {
  return (
    Math.sin(x * 0.0042 + t * 0.35) * 1.45 +
    Math.cos(y * 0.0042 - t * 0.27) * 1.25 +
    Math.sin((x + y) * 0.0028 + t * 0.21) * 0.9
  );
}

function readThemeColors(theme: 'light' | 'dark'): { accent: string; accent2: string } {
  if (typeof window !== 'undefined') {
    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue('--hero-accent').trim();
    const accent2 = styles.getPropertyValue('--hero-accent2').trim();
    if (accent && accent2) {
      return { accent, accent2 };
    }
  }
  return theme === 'dark'
    ? { accent: '#8f7bff', accent2: '#3fe0ff' }
    : { accent: '#5a46e6', accent2: '#0a82b3' };
}

export function FlowFieldCanvas({
  theme,
  heroRef,
  reducedMotion,
  isTouch,
}: FlowFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'light' | 'dark'>(theme);
  const colorsRef = useRef(readThemeColors(theme));
  const needsThemeRefreshRef = useRef(false);

  // Sync theme & computed CSS variables immediately on toggle
  useEffect(() => {
    themeRef.current = theme;
    colorsRef.current = readThemeColors(theme);
    needsThemeRefreshRef.current = true;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const heroEl = heroRef.current;
    if (!canvas || !heroEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let rafId = 0;
    let isVisible = true;
    let simTime = 0;

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };

    const stepParticles = (dtTime: number) => {
      simTime += dtTime;
      const isDark = themeRef.current === 'dark';
      const { accent, accent2 } = colorsRef.current;

      // Fade existing trails cleanly on transparent background
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = 1;
      ctx.fillStyle = `rgba(0, 0, 0, ${TRAIL_FADE_ALPHA})`;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      const accentSegments: Array<[number, number, number, number]> = [];
      const accent2Segments: Array<[number, number, number, number]> = [];

      for (const p of particles) {
        p.prevX = p.x;
        p.prevY = p.y;

        const angle = getFieldAngle(p.x, p.y, simTime);
        let dxMove = Math.cos(angle) * BASE_SPEED;
        let dyMove = Math.sin(angle) * BASE_SPEED;

        // Cursor swirl (desktop fine-pointer only)
        if (!isTouch && pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < SWIRL_RADIUS * SWIRL_RADIUS) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / SWIRL_RADIUS;
            const invDist = 1 / dist;
            // Tangential swirl + gentle outward push
            const tx = -dy * invDist;
            const ty = dx * invDist;
            const ox = dx * invDist;
            const oy = dy * invDist;
            p.vx += (tx * 0.42 + ox * 0.14) * falloff;
            p.vy += (ty * 0.42 + oy * 0.14) * falloff;
          }
        }

        // Decay velocity smoothly
        p.vx *= VELOCITY_DECAY;
        p.vy *= VELOCITY_DECAY;

        dxMove += p.vx;
        dyMove += p.vy;

        p.x += dxMove;
        p.y += dyMove;

        // Wrap around viewport edges without drawing cross-canvas streaks
        let wrapped = false;
        if (p.x < 0) {
          p.x += width;
          wrapped = true;
        } else if (p.x > width) {
          p.x -= width;
          wrapped = true;
        }
        if (p.y < 0) {
          p.y += height;
          wrapped = true;
        } else if (p.y > height) {
          p.y -= height;
          wrapped = true;
        }

        if (wrapped) {
          p.prevX = p.x;
          p.prevY = p.y;
          continue;
        }

        const bucket = p.isAccent2 ? accent2Segments : accentSegments;
        bucket.push([p.prevX, p.prevY, p.x, p.y]);
      }

      ctx.save();
      ctx.lineWidth = 1.2;
      ctx.lineCap = 'round';
      ctx.globalCompositeOperation = isDark ? 'lighter' : 'source-over';
      ctx.globalAlpha = isDark ? 0.5 : 0.38;

      if (accentSegments.length > 0) {
        ctx.strokeStyle = accent;
        ctx.beginPath();
        for (const [x1, y1, x2, y2] of accentSegments) {
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
        }
        ctx.stroke();
      }

      if (accent2Segments.length > 0) {
        ctx.strokeStyle = accent2;
        ctx.beginPath();
        for (const [x1, y1, x2, y2] of accent2Segments) {
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    const paintStaticFrame = (steps = 36) => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < steps; i++) {
        stepParticles(0.016);
      }
    };

    const setupCanvas = () => {
      const rect = heroEl.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));

      if (nextWidth === width && nextHeight === height) return;

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = createParticles(width, height);
      paintStaticFrame(reducedMotion ? 40 : 18);
    };

    let lastFrameTime = 0;
    let slowFrameStreak = 0;
    const MIN_ADAPTIVE_PARTICLES = 80;

    const loop = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        lastFrameTime = 0;
        slowFrameStreak = 0;
        return;
      }

      // Adaptive 60fps guard: reduce particle count automatically if sustained frames drop
      if (lastFrameTime > 0) {
        const dt = now - lastFrameTime;
        if (dt > 28 && dt < 200) {
          slowFrameStreak += 1;
          if (slowFrameStreak >= 20 && particles.length > MIN_ADAPTIVE_PARTICLES) {
            const nextCount = Math.max(
              MIN_ADAPTIVE_PARTICLES,
              Math.floor(particles.length * 0.75),
            );
            particles.length = nextCount;
            slowFrameStreak = 0;
          }
        } else {
          slowFrameStreak = 0;
        }
      }
      lastFrameTime = now;

      if (needsThemeRefreshRef.current) {
        needsThemeRefreshRef.current = false;
        colorsRef.current = readThemeColors(themeRef.current);
        paintStaticFrame(16);
      } else {
        stepParticles(0.016);
      }

      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reducedMotion || rafId !== 0 || !isVisible || document.hidden) return;
      lastFrameTime = 0;
      slowFrameStreak = 0;
      rafId = window.requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastFrameTime = 0;
      slowFrameStreak = 0;
    };

    // Pointer move: swirl particles around cursor (non-touch)
    const handlePointerMove = (e: PointerEvent) => {
      if (isTouch || e.pointerType === 'touch') return;
      const rect = heroEl.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    // Click or tap: outward radial impulse within 260px (desktop + touch)
    const handlePointerDown = (e: PointerEvent) => {
      const rect = heroEl.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;

      for (const p of particles) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const distSq = dx * dx + dy * dy;
        if (distSq > 0.25 && distSq < PULSE_RADIUS * PULSE_RADIUS) {
          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / PULSE_RADIUS;
          const force = falloff * 7.5;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    setupCanvas();

    const resizeObserver = new ResizeObserver(() => {
      setupCanvas();
    });
    resizeObserver.observe(heroEl);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(heroEl);

    heroEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    heroEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    heroEl.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (!reducedMotion) {
      startLoop();
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      heroEl.removeEventListener('pointermove', handlePointerMove);
      heroEl.removeEventListener('pointerleave', handlePointerLeave);
      heroEl.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [heroRef, reducedMotion, isTouch]);

  // Re-render static frame immediately when theme changes under reduced motion
  useEffect(() => {
    if (!reducedMotion) return;
    const canvas = canvasRef.current;
    const heroEl = heroRef.current;
    if (!canvas || !heroEl) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = heroEl.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { accent, accent2 } = readThemeColors(theme);
    const isDark = theme === 'dark';
    const particles = createParticles(width, height);
    let simTime = 0;

    ctx.clearRect(0, 0, width, height);
    for (let step = 0; step < 36; step++) {
      simTime += 0.016;
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0, 0, 0, ${TRAIL_FADE_ALPHA})`;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      ctx.save();
      ctx.lineWidth = 1.2;
      ctx.lineCap = 'round';
      ctx.globalCompositeOperation = isDark ? 'lighter' : 'source-over';
      ctx.globalAlpha = isDark ? 0.5 : 0.38;

      for (let pass = 0; pass < 2; pass++) {
        ctx.strokeStyle = pass === 0 ? accent : accent2;
        ctx.beginPath();
        for (const p of particles) {
          if ((pass === 1) !== p.isAccent2) continue;
          const prevX = p.x;
          const prevY = p.y;
          const angle = getFieldAngle(p.x, p.y, simTime);
          p.x += Math.cos(angle) * BASE_SPEED;
          p.y += Math.sin(angle) * BASE_SPEED;
          if (p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height) {
            ctx.moveTo(prevX, prevY);
            ctx.lineTo(p.x, p.y);
          } else {
            p.x = (p.x + width) % width;
            p.y = (p.y + height) % height;
          }
        }
        ctx.stroke();
      }
      ctx.restore();
    }
  }, [theme, reducedMotion, heroRef]);

  return (
    <canvas
      ref={canvasRef}
      className="hero-flow-canvas"
      aria-hidden="true"
    />
  );
}
