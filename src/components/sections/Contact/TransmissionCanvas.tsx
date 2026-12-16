/**
 * TransmissionCanvas.tsx
 * ─────────────────────────────────────────────────────────────
 * Signature full-viewport transmission animation triggered when
 * the contact form submit succeeds:
 *   - Glowing accent2 packet (r=7, shadowBlur=24) flies along a
 *     quadratic Bezier arc (control point 170px above the higher
 *     endpoint) over 1000ms with smoothstep easing
 *   - Leaves a fading trail of the last 38 positions alternating
 *     accent and accent2, radius growing toward the head
 *   - On arrival at the email icon tile, draws 3 expanding accent2
 *     rings (10px -> 100px, 2px stroke, staggered by 0.25 of 700ms)
 *     and triggers the 1.4s email-row highlight
 *   - Skipped completely under prefers-reduced-motion
 */

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface TransmissionParams {
  startEl: HTMLElement | null;
  endEl: HTMLElement | null;
  onArrive?: () => void;
}

export interface TransmissionHandle {
  play: (params: TransmissionParams) => Promise<void>;
}

const FLIGHT_DURATION_MS = 1000;
const RING_DURATION_MS = 700;
const MAX_TRAIL_POINTS = 38;

export const TransmissionCanvas = forwardRef<TransmissionHandle>(
  function TransmissionCanvas(_, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const activeRafRef = useRef<number>(0);

    useEffect(() => {
      return () => {
        if (activeRafRef.current) {
          cancelAnimationFrame(activeRafRef.current);
        }
      };
    }, []);

    useImperativeHandle(ref, () => ({
      play({ startEl, endEl, onArrive }: TransmissionParams): Promise<void> {
        const reducedMotion =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reducedMotion || !startEl || !endEl) {
          return Promise.resolve();
        }

        const canvas = canvasRef.current;
        if (!canvas) return Promise.resolve();
        const ctx = canvas.getContext('2d');
        if (!ctx) return Promise.resolve();

        // Cancel any previous running animation
        if (activeRafRef.current) {
          cancelAnimationFrame(activeRafRef.current);
          activeRafRef.current = 0;
        }

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(vw * dpr);
        canvas.height = Math.floor(vh * dpr);

        // Recompute live start & end centres at animation start
        const startRect = startEl.getBoundingClientRect();
        const endRect = endEl.getBoundingClientRect();

        const start = {
          x: startRect.left + startRect.width / 2,
          y: startRect.top + startRect.height / 2,
        };
        const end = {
          x: endRect.left + endRect.width / 2,
          y: endRect.top + endRect.height / 2,
        };

        const control = {
          x: (start.x + end.x) / 2,
          y: Math.min(start.y, end.y) - 170,
        };

        // Read active theme palette
        const rootStyle = getComputedStyle(document.documentElement);
        const accent = rootStyle.getPropertyValue('--contact-accent').trim() || '#8f7bff';
        const accent2 = rootStyle.getPropertyValue('--contact-accent2').trim() || '#3fe0ff';

        const trail: Array<{ x: number; y: number }> = [];
        const startTime = performance.now();
        let arrived = false;

        return new Promise<void>((resolve) => {
          const step = (now: number) => {
            const elapsed = now - startTime;
            ctx.save();
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, vw, vh);

            if (elapsed <= FLIGHT_DURATION_MS) {
              const t = Math.min(1, elapsed / FLIGHT_DURATION_MS);
              // Smoothstep easing
              const s = t * t * (3 - 2 * t);
              const inv = 1 - s;

              const px =
                inv * inv * start.x + 2 * inv * s * control.x + s * s * end.x;
              const py =
                inv * inv * start.y + 2 * inv * s * control.y + s * s * end.y;

              trail.push({ x: px, y: py });
              if (trail.length > MAX_TRAIL_POINTS) {
                trail.shift();
              }

              // Draw fading trail (alternating accent & accent2, radius growing toward head)
              for (let i = 0; i < trail.length; i++) {
                const pt = trail[i];
                if (!pt) continue;
                const frac = (i + 1) / trail.length;
                const radius = 1.4 + frac * 5.0;
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
                ctx.fillStyle = i % 2 === 0 ? accent : accent2;
                ctx.globalAlpha = frac * 0.78;
                ctx.fill();
              }

              // Draw glowing packet head (radius 7, shadowBlur 24)
              ctx.globalAlpha = 1;
              ctx.fillStyle = accent2;
              ctx.shadowColor = accent2;
              ctx.shadowBlur = 24;
              ctx.beginPath();
              ctx.arc(px, py, 7, 0, Math.PI * 2);
              ctx.fill();

              ctx.restore();
              activeRafRef.current = requestAnimationFrame(step);
              return;
            }

            // Arrival phase: trigger email-row highlight once and draw 3 staggered rings
            if (!arrived) {
              arrived = true;
              onArrive?.();
            }

            const ringElapsed = elapsed - FLIGHT_DURATION_MS;
            const ringProgress = Math.min(1, ringElapsed / RING_DURATION_MS);

            // Softly fade residual trail over the first 35% of ring duration
            if (ringProgress < 0.35 && trail.length > 0) {
              const fade = 1 - ringProgress / 0.35;
              for (let i = 0; i < trail.length; i++) {
                const pt = trail[i];
                if (!pt) continue;
                const frac = (i + 1) / trail.length;
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 1.4 + frac * 4.5, 0, Math.PI * 2);
                ctx.fillStyle = i % 2 === 0 ? accent : accent2;
                ctx.globalAlpha = frac * 0.55 * fade;
                ctx.fill();
              }
            }

            // 3 expanding rings (10px -> 100px, 2px stroke, staggered by 0.25 of duration)
            ctx.strokeStyle = accent2;
            ctx.lineWidth = 2;
            ctx.shadowColor = accent2;
            ctx.shadowBlur = 12;

            for (let ringIdx = 0; ringIdx < 3; ringIdx++) {
              const startOffset = ringIdx * 0.25;
              const localT = (ringProgress - startOffset) / 0.5;
              if (localT < 0 || localT > 1) continue;

              const eased = 1 - Math.pow(1 - localT, 2);
              const radius = 10 + eased * 90;
              ctx.globalAlpha = (1 - localT) * 0.92;
              ctx.beginPath();
              ctx.arc(end.x, end.y, radius, 0, Math.PI * 2);
              ctx.stroke();
            }

            ctx.restore();

            if (ringElapsed < RING_DURATION_MS) {
              activeRafRef.current = requestAnimationFrame(step);
            } else {
              // Clear canvas cleanly and complete
              ctx.save();
              ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
              ctx.clearRect(0, 0, vw, vh);
              ctx.restore();
              activeRafRef.current = 0;
              resolve();
            }
          };

          activeRafRef.current = requestAnimationFrame(step);
        });
      },
    }));

    return <canvas ref={canvasRef} className="contact-tx-canvas" aria-hidden="true" />;
  }
);
