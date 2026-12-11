/**
 * FlowFieldBackground.tsx — Hero Visual Layer
 * ─────────────────────────────────────────────────────────────
 * Subtle animated flow-field background using HTML5 Canvas +
 * ambient indigo/violet/cyan lighting and a geometric grid.
 *
 * Features:
 * - Thin wave-like indigo, violet, and cyan particle streams
 * - Soft ambient glow following the pointer (desktop / fine pointer)
 * - Hydrodynamic particle deflection around the pointer
 * - Subtle outward click ripple / pulse on hero clicks
 * - Full dark & light theme adaptation
 * - Respects prefers-reduced-motion, coarse pointers, and viewport visibility
 *
 * Architecture:
 * - pointer-events: none on the background wrapper so foreground CTAs/links
 *   are never blocked; pointer events attach passively to the parent section.
 */

import { memo, useEffect, useRef, type RefObject } from 'react';
import { useReducedMotion } from 'framer-motion';

interface FlowFieldBackgroundProps {
  /** Reference to the Hero <section> used for passive pointer & click tracking */
  containerRef: RefObject<HTMLElement | null>;
  isDark: boolean;
}

interface TrailPoint {
  x: number;
  y: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  width: number;
  maxAlpha: number;
  age: number;
  maxAge: number;
  colorIndex: number;
  trail: TrailPoint[];
  maxTrail: number;
}

interface ClickRipple {
  x: number;
  y: number;
  startTime: number;
  duration: number;
  maxRadius: number;
}

const DARK_PALETTE = [
  '99, 102, 241',  // indigo-500
  '129, 140, 248', // indigo-400
  '56, 189, 248',  // sky-400
  '34, 211, 238',  // cyan-400
  '167, 139, 250', // violet-400
] as const;

const LIGHT_PALETTE = [
  '79, 70, 229',   // indigo-600
  '99, 102, 241',  // indigo-500
  '8, 145, 178',   // cyan-600
  '2, 132, 199',   // sky-600
  '124, 58, 237',  // violet-600
] as const;

function createParticle(width: number, height: number, scatterAge = false): Particle {
  const x = Math.random() * width;
  const y = Math.random() * height;
  const maxAge = 160 + Math.random() * 200;
  return {
    x,
    y,
    vx: 0,
    vy: 0,
    speed: 0.65 + Math.random() * 0.9,
    width: 0.85 + Math.random() * 0.85,
    maxAlpha: 0.28 + Math.random() * 0.36,
    age: scatterAge ? Math.random() * maxAge : 0,
    maxAge,
    colorIndex: Math.floor(Math.random() * DARK_PALETTE.length),
    trail: [{ x, y }],
    maxTrail: 10 + Math.floor(Math.random() * 8),
  };
}

function resetParticle(p: Particle, width: number, height: number) {
  p.x = Math.random() * width;
  p.y = Math.random() * height;
  p.vx = 0;
  p.vy = 0;
  p.age = 0;
  p.maxAge = 160 + Math.random() * 200;
  p.trail.length = 0;
  p.trail.push({ x: p.x, y: p.y });
}

function getFlowAngle(x: number, y: number, time: number): number {
  const scale = 0.0026;
  const wave1 = Math.sin(x * scale + time * 0.42) * Math.cos(y * scale - time * 0.28);
  const wave2 = Math.sin((x - y) * scale * 0.65 + time * 0.22);
  // Subtle gentle rightward-diagonal wave stream with smooth organic curves
  return wave1 * 1.15 + wave2 * 0.48 - 0.18;
}

export const FlowFieldBackground = memo(function FlowFieldBackground({
  containerRef,
  isDark,
}: FlowFieldBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDarkRef = useRef(isDark);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getTargetCount = (w: number) => {
      if (w < 640) return 26;
      if (w < 1024) return 48;
      return 84;
    };

    let particles: Particle[] = [];
    const ripples: ClickRipple[] = [];

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      active: false,
      alpha: 0,
    };

    const syncCanvasSize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getTargetCount(width);
      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () =>
          createParticle(width, height, true),
        );
      } else if (particles.length < targetCount) {
        const diff = targetCount - particles.length;
        for (let i = 0; i < diff; i++) {
          particles.push(createParticle(width, height, true));
        }
      } else if (particles.length > targetCount) {
        particles.length = targetCount;
      }
    };

    syncCanvasSize();

    // Render a single calm static snapshot when reduced motion is enabled
    const drawStaticSnapshot = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkRef.current;
      const palette = dark ? DARK_PALETTE : LIGHT_PALETTE;
      const opacityScale = dark ? 0.55 : 0.35;

      const staticCount = Math.min(36, getTargetCount(width));
      for (let i = 0; i < staticCount; i++) {
        let sx = ((i * 137.5) % 100) * (width / 100);
        let sy = ((i * 73.1) % 100) * (height / 100);
        const rgb = palette[i % palette.length];
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        for (let step = 0; step < 18; step++) {
          const angle = getFlowAngle(sx, sy, 1.2);
          sx += Math.cos(angle) * 6;
          sy += Math.sin(angle) * 6;
          ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = `rgba(${rgb}, ${0.28 * opacityScale})`;
        ctx.lineWidth = 1.1;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    };

    if (prefersReducedMotion) {
      drawStaticSnapshot();
      const resizeObserver = new ResizeObserver(() => {
        syncCanvasSize();
        drawStaticSnapshot();
      });
      resizeObserver.observe(container);
      return () => {
        resizeObserver.disconnect();
      };
    }

    // Pre-warm particle trails slightly so streams look organic on frame 1
    for (let step = 0; step < 10; step++) {
      for (const p of particles) {
        const angle = getFlowAngle(p.x, p.y, step * 0.02);
        p.x += Math.cos(angle) * p.speed * 1.4;
        p.y += Math.sin(angle) * p.speed * 1.4;
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > p.maxTrail) p.trail.shift();
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (localX >= 0 && localX <= rect.width && localY >= 0 && localY <= rect.height) {
        pointer.targetX = localX;
        pointer.targetY = localY;
        if (!pointer.active) {
          pointer.x = localX;
          pointer.y = localY;
        }
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || x > rect.width || y < 0 || y > rect.height) return;

      if (ripples.length >= 5) {
        ripples.shift();
      }
      ripples.push({
        x,
        y,
        startTime: performance.now(),
        duration: 950,
        maxRadius: Math.min(260, Math.max(150, width * 0.18)),
      });
    };

    if (supportsFinePointer) {
      container.addEventListener('mousemove', handleMouseMove, { passive: true });
      container.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    }
    container.addEventListener('click', handleClick, { passive: true });

    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    let lastTimestamp = performance.now();
    let elapsedSeconds = 0;

    const renderFrame = (now: number) => {
      if (!isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }

      const rawDt = (now - lastTimestamp) / 1000;
      const dt = Math.min(rawDt, 0.05); // clamp frame delta to avoid huge jumps
      lastTimestamp = now;
      elapsedSeconds += dt;
      const stepFactor = dt * 60;

      ctx.clearRect(0, 0, width, height);

      const dark = isDarkRef.current;
      const palette = dark ? DARK_PALETTE : LIGHT_PALETTE;
      const opacityScale = dark ? 1.0 : 0.62;

      // Smoothly interpolate pointer position & ambient glow opacity
      if (supportsFinePointer) {
        const lerp = 1 - Math.pow(0.001, dt);
        if (pointer.active) {
          pointer.x += (pointer.targetX - pointer.x) * Math.min(lerp, 0.2);
          pointer.y += (pointer.targetY - pointer.y) * Math.min(lerp, 0.2);
          pointer.alpha = Math.min(1, pointer.alpha + dt * 3.5);
        } else {
          pointer.alpha = Math.max(0, pointer.alpha - dt * 2.5);
        }

        if (pointer.alpha > 0.01) {
          const glowRadius = 230;
          const grad = ctx.createRadialGradient(
            pointer.x,
            pointer.y,
            0,
            pointer.x,
            pointer.y,
            glowRadius,
          );
          if (dark) {
            grad.addColorStop(0, `rgba(99, 102, 241, ${0.14 * pointer.alpha})`);
            grad.addColorStop(0.45, `rgba(56, 189, 248, ${0.07 * pointer.alpha})`);
            grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
          } else {
            grad.addColorStop(0, `rgba(99, 102, 241, ${0.09 * pointer.alpha})`);
            grad.addColorStop(0.5, `rgba(6, 182, 212, ${0.04 * pointer.alpha})`);
            grad.addColorStop(1, 'rgba(248, 250, 252, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pointer.x, pointer.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Active ripples & wavefront metrics
      const activeRipples: Array<{ x: number; y: number; radius: number; fade: number }> = [];
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        if (!r) continue;
        const progress = (now - r.startTime) / r.duration;
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const eased = 1 - Math.pow(1 - progress, 3);
        const radius = 12 + eased * r.maxRadius;
        const fade = (1 - progress) * (1 - progress);
        activeRipples.push({ x: r.x, y: r.y, radius, fade });

        // Outer ripple stroke
        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = dark
          ? `rgba(56, 189, 248, ${0.38 * fade})`
          : `rgba(79, 70, 229, ${0.28 * fade})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner soft secondary ring
        if (radius > 28) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, radius * 0.72, 0, Math.PI * 2);
          ctx.strokeStyle = dark
            ? `rgba(129, 140, 248, ${0.24 * fade})`
            : `rgba(8, 145, 178, ${0.18 * fade})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Update & draw flowing particle streams
      const bendRadius = 165;
      const bendRadiusSq = bendRadius * bendRadius;

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (const p of particles) {
        const angle = getFlowAngle(p.x, p.y, elapsedSeconds);
        let desiredVx = Math.cos(angle) * p.speed;
        let desiredVy = Math.sin(angle) * p.speed;

        // Smooth hydrodynamic deflection around pointer
        if (supportsFinePointer && pointer.alpha > 0.05) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < bendRadiusSq) {
            const dist = Math.sqrt(distSq);
            const influence = (1 - dist / bendRadius) * pointer.alpha;
            const nx = dx / dist;
            const ny = dy / dist;
            // Combine gentle radial repulsion + subtle tangential swirl so lines wrap smoothly
            desiredVx += (nx * 1.65 - ny * 0.75) * influence * 1.45;
            desiredVy += (ny * 1.65 + nx * 0.75) * influence * 1.45;
          }
        }

        // Gentle outward nudge from expanding click ripples
        for (const rip of activeRipples) {
          const dx = p.x - rip.x;
          const dy = p.y - rip.y;
          const dist = Math.hypot(dx, dy);
          const band = Math.abs(dist - rip.radius);
          if (dist > 1 && band < 36) {
            const push = (1 - band / 36) * rip.fade * 2.2;
            desiredVx += (dx / dist) * push;
            desiredVy += (dy / dist) * push;
          }
        }

        // Smooth velocity damping
        p.vx += (desiredVx - p.vx) * 0.14;
        p.vy += (desiredVy - p.vy) * 0.14;

        p.x += p.vx * stepFactor;
        p.y += p.vy * stepFactor;
        p.age += stepFactor;

        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > p.maxTrail) {
          p.trail.shift();
        }

        const outOfBounds =
          p.x < -30 || p.x > width + 30 || p.y < -30 || p.y > height + 30;
        if (outOfBounds || p.age >= p.maxAge) {
          resetParticle(p, width, height);
          continue;
        }

        const len = p.trail.length;
        if (len < 2) continue;

        const lifeAlpha = Math.sin((p.age / p.maxAge) * Math.PI);
        const alpha = p.maxAlpha * lifeAlpha * opacityScale;
        if (alpha < 0.015) continue;

        const rgb = palette[p.colorIndex % palette.length];
        const head = p.trail[len - 1];
        const tail = p.trail[0];
        if (!head || !tail) continue;

        // Gradient along the stream segment for a sleek luminous tail
        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.65, `rgba(${rgb}, ${alpha * 0.75})`);
        grad.addColorStop(1, `rgba(${rgb}, ${alpha})`);

        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        for (let j = 1; j < len; j++) {
          const pt = p.trail[j];
          if (pt) ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = p.width;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!rafId && isVisible && isTabVisible) {
        lastTimestamp = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry ? entry.isIntersecting : true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize();
    });
    resizeObserver.observe(container);

    startLoop();

    return () => {
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (supportsFinePointer) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
      container.removeEventListener('click', handleClick);
    };
  }, [containerRef, prefersReducedMotion]);

  // Re-draw static snapshot on theme change when reduced-motion is enabled
  useEffect(() => {
    if (!prefersReducedMotion) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    ctx.clearRect(0, 0, width, height);
    const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
    const opacityScale = isDark ? 0.55 : 0.35;

    for (let i = 0; i < 32; i++) {
      let sx = ((i * 137.5) % 100) * (width / 100);
      let sy = ((i * 73.1) % 100) * (height / 100);
      const rgb = palette[i % palette.length];
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      for (let step = 0; step < 18; step++) {
        const angle = getFlowAngle(sx, sy, 1.2);
        sx += Math.cos(angle) * 6;
        sy += Math.sin(angle) * 6;
        ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = `rgba(${rgb}, ${0.28 * opacityScale})`;
      ctx.lineWidth = 1.1;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }, [isDark, prefersReducedMotion, containerRef]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        background: isDark
          ? 'radial-gradient(ellipse 90% 70% at 22% 18%, rgba(30, 27, 75, 0.58) 0%, rgba(4, 9, 30, 0.96) 58%, #020617 100%)'
          : 'radial-gradient(ellipse 90% 70% at 22% 18%, rgba(224, 231, 255, 0.72) 0%, rgba(248, 250, 252, 0.96) 62%, #f8fafc 100%)',
        transition: 'background 350ms ease',
      }}
    >
      {/* Subtle geometric grid pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: isDark
            ? 'linear-gradient(to right, rgba(99, 102, 241, 0.075) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.075) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(99, 102, 241, 0.085) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.085) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Ambient radial lighting — top left indigo */}
      <div
        style={{
          position: 'absolute',
          top: '-18%',
          left: '-10%',
          width: '56vw',
          height: '56vw',
          maxWidth: '760px',
          maxHeight: '760px',
          background: isDark
            ? 'radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.08) 48%, transparent 72%)'
            : 'radial-gradient(circle, rgba(99, 102, 241, 0.14) 0%, rgba(139, 92, 246, 0.05) 50%, transparent 72%)',
          borderRadius: '50%',
          filter: 'blur(48px)',
        }}
      />

      {/* Ambient radial lighting — bottom right violet */}
      <div
        style={{
          position: 'absolute',
          bottom: '-18%',
          right: '-8%',
          width: '52vw',
          height: '52vw',
          maxWidth: '720px',
          maxHeight: '720px',
          background: isDark
            ? 'radial-gradient(circle, rgba(139, 92, 246, 0.18) 0%, rgba(99, 102, 241, 0.06) 50%, transparent 72%)'
            : 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, rgba(99, 102, 241, 0.04) 50%, transparent 72%)',
          borderRadius: '50%',
          filter: 'blur(56px)',
        }}
      />

      {/* Ambient accent — upper right cyan glow */}
      <div
        style={{
          position: 'absolute',
          top: '12%',
          right: '8%',
          width: '32vw',
          height: '32vw',
          maxWidth: '460px',
          maxHeight: '460px',
          background: isDark
            ? 'radial-gradient(circle, rgba(6, 182, 212, 0.11) 0%, rgba(56, 189, 248, 0.04) 45%, transparent 70%)'
            : 'radial-gradient(circle, rgba(6, 182, 212, 0.09) 0%, rgba(56, 189, 248, 0.03) 45%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(52px)',
        }}
      />

      {/* Interactive flow-field particle streams canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
    </div>
  );
});
