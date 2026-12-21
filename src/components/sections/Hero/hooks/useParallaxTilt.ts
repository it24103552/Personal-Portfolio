/**
 * useParallaxTilt.ts
 * ─────────────────────────────────────────────────────────────
 * Smooth rAF-lerped 3D mouse parallax for the Hero terminal and
 * its floating chips.
 *
 * Performance:
 * - Updates CSS custom properties directly on DOM refs (zero React re-renders)
 * - Caches bounding rect on pointerenter / resize (no layout thrashing in rAF)
 * - Automatically stops the rAF loop once the lerp settles
 * - Disabled on touch devices, mobile (<640px), reduced-motion, or off-screen
 */

import { useEffect, useRef, type RefObject } from 'react';

interface UseParallaxTiltOptions {
  stageRef: RefObject<HTMLDivElement | null>;
  enabled: boolean;
  isTablet: boolean;
  isMobile: boolean;
  isInView: boolean;
  restRotateY?: number;
  restRotateX?: number;
  maxTiltY?: number;
  maxTiltX?: number;
}

const LERP_FACTOR = 0.085;
const EPSILON = 0.002;

export function useParallaxTilt({
  stageRef,
  enabled,
  isTablet,
  isMobile,
  isInView,
  restRotateY = -12,
  restRotateX = 4,
  maxTiltY = 8,
  maxTiltX = 6,
}: UseParallaxTiltOptions): void {
  const rafIdRef = useRef<number>(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const baseRotY = isMobile ? 0 : isTablet ? restRotateY * 0.5 : restRotateY;
    const baseRotX = isMobile ? 0 : isTablet ? restRotateX * 0.5 : restRotateX;
    const tiltRangeY = isMobile ? 0 : isTablet ? maxTiltY * 0.45 : maxTiltY;
    const tiltRangeX = isMobile ? 0 : isTablet ? maxTiltX * 0.45 : maxTiltX;

    const applyVars = (rotY: number, rotX: number, px: number, py: number) => {
      stage.style.setProperty('--term-rot-y', `${rotY.toFixed(3)}deg`);
      stage.style.setProperty('--term-rot-x', `${rotX.toFixed(3)}deg`);
      stage.style.setProperty('--term-px', px.toFixed(4));
      stage.style.setProperty('--term-py', py.toFixed(4));
    };

    // Always set clean resting pose immediately
    applyVars(baseRotY, baseRotX, 0, 0);

    if (!enabled || isMobile || !isInView) {
      return;
    }

    let currentRotY = baseRotY;
    let currentRotX = baseRotX;
    let currentPx = 0;
    let currentPy = 0;

    let targetRotY = baseRotY;
    let targetRotX = baseRotX;
    let targetPx = 0;
    let targetPy = 0;

    let cachedRect: DOMRect | null = null;

    const stopLoop = () => {
      if (rafIdRef.current !== 0) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };

    const tick = () => {
      currentRotY += (targetRotY - currentRotY) * LERP_FACTOR;
      currentRotX += (targetRotX - currentRotX) * LERP_FACTOR;
      currentPx += (targetPx - currentPx) * LERP_FACTOR;
      currentPy += (targetPy - currentPy) * LERP_FACTOR;

      applyVars(currentRotY, currentRotX, currentPx, currentPy);

      const settled =
        Math.abs(targetRotY - currentRotY) < EPSILON &&
        Math.abs(targetRotX - currentRotX) < EPSILON &&
        Math.abs(targetPx - currentPx) < EPSILON &&
        Math.abs(targetPy - currentPy) < EPSILON;

      if (settled) {
        currentRotY = targetRotY;
        currentRotX = targetRotX;
        currentPx = targetPx;
        currentPy = targetPy;
        applyVars(currentRotY, currentRotX, currentPx, currentPy);
        rafIdRef.current = 0;
        return;
      }

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (rafIdRef.current === 0) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const refreshRect = () => {
      cachedRect = stage.getBoundingClientRect();
    };

    const handlePointerEnter = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      refreshRect();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (!cachedRect || cachedRect.width === 0 || cachedRect.height === 0) {
        refreshRect();
      }
      const rect = cachedRect;
      if (!rect || rect.width === 0 || rect.height === 0) return;

      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));

      targetRotY = baseRotY + nx * tiltRangeY;
      targetRotX = baseRotX - ny * tiltRangeX;
      targetPx = nx;
      targetPy = ny;

      ensureLoop();
    };

    const handlePointerLeave = () => {
      cachedRect = null;
      targetRotY = baseRotY;
      targetRotX = baseRotX;
      targetPx = 0;
      targetPy = 0;
      ensureLoop();
    };

    const handleInvalidateRect = () => {
      cachedRect = null;
    };

    stage.addEventListener('pointerenter', handlePointerEnter, { passive: true });
    stage.addEventListener('pointermove', handlePointerMove, { passive: true });
    stage.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('resize', handleInvalidateRect, { passive: true });
    window.addEventListener('scroll', handleInvalidateRect, { passive: true });

    return () => {
      stopLoop();
      stage.removeEventListener('pointerenter', handlePointerEnter);
      stage.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleInvalidateRect);
      window.removeEventListener('scroll', handleInvalidateRect);
    };
  }, [stageRef, enabled, isTablet, isMobile, isInView, restRotateY, restRotateX, maxTiltY, maxTiltX]);
}
