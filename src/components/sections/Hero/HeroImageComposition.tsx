import { useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';

// --- Constants & Configurations ---
// Extracted to prevent object re-creation on every render and improve performance.
const ANIMATION_CONFIG = {
  HOVER_LIFT: -12,
  HOVER_SCALE: 1.03,
  HOVER_TRANSITION: { duration: 0.3, ease: 'easeOut' as const },
  SVG_OPACITY_DEFAULT: 0.35,
  SVG_OPACITY_HOVER: 0.7,
  GLOW_DEFAULT: '0 10px 40px -10px rgba(0, 0, 0, 0.3), 0 0 20px rgba(168, 85, 247, 0.15)',
  GLOW_HOVER: '0 15px 50px -10px rgba(0, 0, 0, 0.4), 0 0 35px rgba(168, 85, 247, 0.4)',
};

const FLOAT_DURATIONS = {
  PORTRAIT: 7,
  TOP_CARD: 9,
  BOTTOM_CARD: 8,
};

// Generates an infinite floating transition to avoid repeating inline objects
const createFloatTransition = (duration: number) => ({
  x: { duration, repeat: Infinity, ease: 'easeInOut' as const },
  y: { duration, repeat: Infinity, ease: 'easeInOut' as const },
  rotate: { duration, repeat: Infinity, ease: 'easeInOut' as const },
  boxShadow: { duration: 0.3, ease: 'easeOut' as const },
});

// --- Custom Hooks ---
// Extracts parallax mouse logic to keep the component body clean
function useMouseParallax() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to -1 to 1 range
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const springConfig = { damping: 30, stiffness: 100, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  return { smoothX, smoothY, prefersReducedMotion };
}

function useParallaxTransform(
  smoothX: MotionValue<number>,
  smoothY: MotionValue<number>,
  maxOffset: number,
  prefersReducedMotion: boolean | null,
): [MotionValue<number>, MotionValue<number>] {
  const bound = prefersReducedMotion ? 0 : maxOffset;
  const x = useTransform(smoothX, [-1, 1], [-bound, bound]);
  const y = useTransform(smoothY, [-1, 1], [-bound, bound]);
  return [x, y];
}

export function HeroImageComposition() {
  const [isHovered, setIsHovered] = useState(false);
  const { smoothX, smoothY, prefersReducedMotion } = useMouseParallax();

  // Create smooth parallax transform values
  const [portraitX, portraitY] = useParallaxTransform(smoothX, smoothY, 3, prefersReducedMotion);
  const [topCardX, topCardY] = useParallaxTransform(smoothX, smoothY, 6, prefersReducedMotion);
  const [bottomCardX, bottomCardY] = useParallaxTransform(smoothX, smoothY, 5, prefersReducedMotion);
  const [decorX, decorY] = useParallaxTransform(smoothX, smoothY, 8, prefersReducedMotion);
  const [svgX, svgY] = useParallaxTransform(smoothX, smoothY, 2, prefersReducedMotion);

  // Common hover event handlers
  const handleHoverStart = () => setIsHovered(true);
  const handleHoverEnd = () => setIsHovered(false);

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '600px',
        margin: '0 auto',
      }}
      className="hero-composition-wrapper"
    >
      <style>
        {`
          .hero-composition-wrapper {
            display: flex;
            flex-direction: column;
            gap: clamp(1.5rem, 4vw, 3rem); /* Fluid spacing */
            padding: clamp(1rem, 3vw, 2rem);
            position: relative;
          }

          @media (min-width: 768px) {
            .hero-composition-wrapper {
              display: block;
              position: relative;
              /* Fluid aspect ratio constraints to prevent breakage on tablets */
              min-height: 400px;
              aspect-ratio: 1 / 1;
              padding: 0;
            }
          }

          .glass-card {
            background: rgba(255, 255, 255, 0.02);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(168, 85, 247, 0.4);
            border-radius: 24px;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            color: rgba(168, 85, 247, 0.7);
            font-family: var(--font-mono, monospace);
            font-size: 0.85rem;
            text-align: center;
            padding: 1.5rem;
            background-image: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%);
            /* Use a CSS custom property to define the default shadow so initial matches motion */
            box-shadow: ${ANIMATION_CONFIG.GLOW_DEFAULT};
          }

          /* Mobile defaults */
          .card-portrait {
            aspect-ratio: 3/4;
            width: 100%;
          }
          .card-top-right, .card-bottom-right {
            aspect-ratio: 16/9;
            width: 100%;
          }

          /* Desktop layout */
          @media (min-width: 768px) {
            .card-portrait {
              position: absolute;
              left: 0;
              top: 10%;
              width: 55%;
              height: 80%;
              z-index: 2;
              aspect-ratio: auto;
            }

            .card-top-right {
              position: absolute;
              right: 0;
              top: 5%;
              width: 55%;
              height: 42%;
              z-index: 1;
              aspect-ratio: auto;
            }

            .card-bottom-right {
              position: absolute;
              right: 5%;
              bottom: 5%;
              width: 50%;
              height: 38%;
              z-index: 3;
              aspect-ratio: auto;
            }
          }
        `}
      </style>

      {/* Decorative Background Elements */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-10%',
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
          x: decorX,
          y: decorY,
        }}
        aria-hidden="true"
      >
        {/* Blurred purple gradients */}
        <div style={{
          position: 'absolute', top: '10%', left: '20%', width: '40%', height: '40%',
          background: 'rgba(168, 85, 247, 0.15)', filter: 'blur(60px)', borderRadius: '50%'
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', right: '10%', width: '30%', height: '30%',
          background: 'rgba(168, 85, 247, 0.15)', filter: 'blur(50px)', borderRadius: '50%'
        }} />

        {/* Dotted grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(rgba(168, 85, 247, 0.2) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(circle at center, black 35%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 70%)',
        }} />

        {/* Geometric Shapes */}
        <div style={{ position: 'absolute', top: '15%', left: '80%', opacity: 0.15 }}>
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
          </svg>
        </div>
        <div style={{ position: 'absolute', top: '60%', left: '10%', opacity: 0.15 }}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round">
            <line x1="12" y1="2" x2="12" y2="22" /><line x1="2" y1="12" x2="22" y2="12" />
          </svg>
        </div>
        <div style={{ position: 'absolute', bottom: '20%', left: '45%', opacity: 0.15 }}>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.5" strokeLinejoin="round">
            <polygon points="12,2 22,20 2,20" />
          </svg>
        </div>
        <div style={{ position: 'absolute', top: '40%', left: '90%', opacity: 0.15 }}>
          <svg aria-hidden="true" width="8" height="8" viewBox="0 0 24 24" fill="#a855f7">
            <circle cx="12" cy="12" r="10" />
          </svg>
        </div>
        <div style={{ position: 'absolute', bottom: '10%', left: '20%', opacity: 0.15 }}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
          </svg>
        </div>
        <div style={{ position: 'absolute', top: '5%', left: '40%', opacity: 0.15 }}>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round">
            <line x1="12" y1="2" x2="12" y2="22" /><line x1="2" y1="12" x2="22" y2="12" />
          </svg>
        </div>
      </motion.div>

      {/* SVG Background Connections */}
      <motion.svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        initial={false}
        animate={{ opacity: isHovered ? ANIMATION_CONFIG.SVG_OPACITY_HOVER : ANIMATION_CONFIG.SVG_OPACITY_DEFAULT }}
        transition={ANIMATION_CONFIG.HOVER_TRANSITION}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
          x: svgX,
          y: svgY,
        }}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter id="neon-glow-svg" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        <path
          d="M 27.5,50 C 40,30 50,26 72.5,26 C 80,45 80,60 70,76 C 50,85 40,70 27.5,50"
          fill="none"
          stroke="#a855f7"
          strokeWidth="0.4"
          strokeDasharray="2 3"
          vectorEffect="non-scaling-stroke"
        />

        {/* Nodes */}
        <circle cx="27.5" cy="50" r="1.2" fill="#a855f7" filter="url(#neon-glow-svg)" />
        <circle cx="72.5" cy="26" r="1.2" fill="#a855f7" filter="url(#neon-glow-svg)" />
        <circle cx="70" cy="76" r="1.2" fill="#a855f7" filter="url(#neon-glow-svg)" />

        {/* Animated Particle */}
        <circle r="1.5" fill="#fff" filter="url(#neon-glow-svg)">
          <animateMotion
            dur="15s"
            repeatCount="indefinite"
            path="M 27.5,50 C 40,30 50,26 72.5,26 C 80,45 80,60 70,76 C 50,85 40,70 27.5,50"
          />
        </circle>
      </motion.svg>

      <motion.div 
        className="card-portrait"
        onHoverStart={handleHoverStart}
        onHoverEnd={handleHoverEnd}
        whileHover={{ y: ANIMATION_CONFIG.HOVER_LIFT, scale: ANIMATION_CONFIG.HOVER_SCALE }}
        transition={ANIMATION_CONFIG.HOVER_TRANSITION}
        style={{ zIndex: 2, cursor: 'pointer', x: portraitX, y: portraitY }}
      >
        <motion.div
          className="glass-card"
          role="figure"
          aria-label="Portrait of developer"
          style={{ width: '100%', height: '100%' }}
          animate={{ y: [0, -8, 0] }}
          whileHover={{ boxShadow: ANIMATION_CONFIG.GLOW_HOVER }}
          transition={createFloatTransition(FLOAT_DURATIONS.PORTRAIT)}
        >
          Portrait Photo — Coming Soon
        </motion.div>
      </motion.div>
      
      <motion.div 
        className="card-top-right"
        onHoverStart={handleHoverStart}
        onHoverEnd={handleHoverEnd}
        whileHover={{ y: ANIMATION_CONFIG.HOVER_LIFT, scale: ANIMATION_CONFIG.HOVER_SCALE }}
        transition={ANIMATION_CONFIG.HOVER_TRANSITION}
        style={{ zIndex: 1, cursor: 'pointer', x: topCardX, y: topCardY }}
      >
        <motion.div
          className="glass-card"
          role="figure"
          aria-label="Developer coding workspace"
          style={{ width: '100%', height: '100%' }}
          animate={{ x: [0, 8, 0], y: [0, -8, 0], rotate: [-2, 2, -2] }}
          whileHover={{ boxShadow: ANIMATION_CONFIG.GLOW_HOVER }}
          transition={createFloatTransition(FLOAT_DURATIONS.TOP_CARD)}
        >
          Coding Workspace — Coming Soon
        </motion.div>
      </motion.div>
      
      <motion.div 
        className="card-bottom-right"
        onHoverStart={handleHoverStart}
        onHoverEnd={handleHoverEnd}
        whileHover={{ y: ANIMATION_CONFIG.HOVER_LIFT, scale: ANIMATION_CONFIG.HOVER_SCALE }}
        transition={ANIMATION_CONFIG.HOVER_TRANSITION}
        style={{ zIndex: 3, cursor: 'pointer', x: bottomCardX, y: bottomCardY }}
      >
        <motion.div
          className="glass-card"
          role="figure"
          aria-label="Project presentation example"
          style={{ width: '100%', height: '100%' }}
          animate={{ x: [0, -8, 0], y: [0, 8, 0], rotate: [2, -2, 2] }}
          whileHover={{ boxShadow: ANIMATION_CONFIG.GLOW_HOVER }}
          transition={createFloatTransition(FLOAT_DURATIONS.BOTTOM_CARD)}
        >
          Project Showcase — Coming Soon
        </motion.div>
      </motion.div>
    </div>
  );
}
