/**
 * HeroTerminal3D.tsx
 * ─────────────────────────────────────────────────────────────
 * Interactive 3D glass terminal visual for the Hero right column.
 *
 * Features:
 * - Single data-driven HERO_TERMINAL_CONFIG object at top of file
 * - Dark navy glass window (24px radius) with 8s rotating violet->cyan->violet border
 * - Resting 3D tilt (rotateY -12deg, rotateX 4deg) + rAF-lerped mouse parallax
 * - Soft mirror reflection + ambient violet/cyan glows behind the window
 * - Floating glass chips at staggered translateZ depths + "build passing ✓" pill
 * - One-shot ~5.4s typing sequence with zero layout shift and scroll-away skip
 * - Pauses all animations when off-screen or under prefers-reduced-motion
 */

import { useMemo, useRef, type ReactNode } from 'react';
import { SiReact, SiNodedotjs, SiFlutter, SiSpring } from 'react-icons/si';
import { FaJava, FaDatabase } from 'react-icons/fa';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { FloatingChip } from './FloatingChip';
import {
  useHeroTerminalTyping,
  type TerminalTypingCommands,
} from './hooks/useHeroTerminalTyping';
import { useParallaxTilt } from './hooks/useParallaxTilt';
import './HeroTerminal3D.css';

/* ── Single Data-Driven Config (edit content here easily) ──── */
export type StackIconKey = 'react' | 'nodejs' | 'java' | 'flutter' | 'spring' | 'sql';

export interface TerminalStackItem {
  readonly id: StackIconKey;
  readonly label: string;
  readonly color: string;
}

export interface HeroTerminalConfig {
  readonly windowTitle: string;
  readonly liveLabel: string;
  readonly whoami: {
    readonly command: string;
    readonly name: string;
    readonly role: string;
  };
  readonly stack: {
    readonly command: string;
    readonly items: readonly TerminalStackItem[];
  };
  readonly status: {
    readonly command: string;
    readonly badge: string;
  };
  readonly workingOn: {
    readonly command: string;
    readonly items: readonly string[];
  };
  readonly buildPill: string;
}

const HERO_TERMINAL_CONFIG: HeroTerminalConfig = {
  windowTitle: 'kanishka@dev: ~',
  liveLabel: 'Live',
  whoami: {
    command: 'whoami',
    name: 'Kanishka Madushan',
    role: 'Software Developer | Full Stack Developer',
  },
  stack: {
    command: 'stack --list',
    items: [
      { id: 'react', label: 'React', color: '#61dafb' },
      { id: 'nodejs', label: 'Node.js', color: '#68d391' },
      { id: 'java', label: 'Java', color: '#f89820' },
      { id: 'flutter', label: 'Flutter', color: '#38bdf8' },
      { id: 'spring', label: 'Spring', color: '#6db33f' },
      { id: 'sql', label: 'SQL', color: '#a594ff' },
    ],
  },
  status: {
    command: 'status',
    badge: 'Building • Learning • Open to Opportunities',
  },
  workingOn: {
    command: 'currently-working-on',
    items: [
      'Enhancing Rich Apparel (E-Commerce)',
      'Building Flutter & Supabase mobile apps',
      'Exploring database design & backend APIs',
    ],
  },
  buildPill: 'build passing ✓',
};

function renderStackIcon(id: StackIconKey, size: number): ReactNode {
  switch (id) {
    case 'react':
      return <SiReact size={size} aria-hidden="true" />;
    case 'nodejs':
      return <SiNodedotjs size={size} aria-hidden="true" />;
    case 'java':
      return <FaJava size={size} aria-hidden="true" />;
    case 'flutter':
      return <SiFlutter size={size} aria-hidden="true" />;
    case 'spring':
      return <SiSpring size={size} aria-hidden="true" />;
    case 'sql':
      return <FaDatabase size={size} aria-hidden="true" />;
  }
}

/* ── Typing Command Line (reserves exact width/height, zero CLS) ── */
interface CommandLineProps {
  fullCommand: string;
  typedText: string;
  visible: boolean;
  showInlineCaret: boolean;
}

function CommandLine({ fullCommand, typedText, visible, showInlineCaret }: CommandLineProps) {
  return (
    <div className={`ht-cmd-line${visible ? ' is-visible' : ''}`}>
      <span className="ht-prompt" aria-hidden="true">
        &gt;
      </span>
      <span className="sr-only">{fullCommand}</span>
      <span className="ht-cmd-slot" aria-hidden="true">
        {/* Invisible sizer keeps exact line height/width to prevent layout shift */}
        <span className="ht-cmd-sizer">{fullCommand}</span>
        <span className="ht-cmd-typed">
          {typedText}
          {showInlineCaret ? <span className="ht-inline-caret" /> : null}
        </span>
      </span>
    </div>
  );
}

/* ── Main 3D Terminal Component ────────────────────────────── */
export interface HeroTerminal3DProps {
  reducedMotion?: boolean;
  isTouch?: boolean;
  isInView?: boolean;
  config?: HeroTerminalConfig;
}

export function HeroTerminal3D({
  reducedMotion = false,
  isTouch = false,
  isInView = true,
  config = HERO_TERMINAL_CONFIG,
}: HeroTerminal3DProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Responsive capability tiers:
  // Desktop: >=1024px (full 3D + all 4 chips)
  // Tablet:  640px..1023px (scaled terminal, reduced tilt, 1 chip)
  // Mobile:  <640px (flat terminal, no 3D/mouse effects, 0 chips)
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');

  const commands = useMemo<TerminalTypingCommands>(
    () => ({
      whoami: config.whoami.command,
      stack: config.stack.command,
      status: config.status.command,
      workingOn: config.workingOn.command,
      stackCount: config.stack.items.length,
      workingOnCount: config.workingOn.items.length,
    }),
    [config],
  );

  const typing = useHeroTerminalTyping({
    commands,
    reducedMotion,
    isInView,
  });

  useParallaxTilt({
    stageRef,
    enabled: !reducedMotion && !isTouch,
    isTablet,
    isMobile,
    isInView,
    restRotateY: -12,
    restRotateX: 4,
    maxTiltY: 8,
    maxTiltX: 6,
  });

  const isPaused = !isInView || reducedMotion;

  return (
    <div
      ref={stageRef}
      className={`ht-stage${isPaused ? ' ht-paused' : ''}${reducedMotion ? ' ht-reduced' : ''}`}
    >
      {/* Violet & cyan blurred ambient glows behind the terminal */}
      <div className="ht-ambient-glow ht-ambient-glow--violet" aria-hidden="true" />
      <div className="ht-ambient-glow ht-ambient-glow--cyan" aria-hidden="true" />

      {/* 3D Tilted Assembly (terminal + mirror reflection + floating chips) */}
      <div className="ht-assembly">
        {/* Outer rotating gradient border shell (24px radius, 2.5px border) */}
        <article
          className="ht-frame"
          aria-label="Kanishka Madushan developer terminal overview"
        >
          <div className="ht-border-glow" aria-hidden="true" />

          {/* Inner dark navy glass terminal */}
          <div className="ht-window">
            {/* Window Header */}
            <header className="ht-header">
              <div className="ht-dots" aria-hidden="true">
                <span className="ht-dot ht-dot--red" />
                <span className="ht-dot ht-dot--yellow" />
                <span className="ht-dot ht-dot--green" />
              </div>

              <span className="ht-title">{config.windowTitle}</span>

              <div className="ht-live-pill" aria-label={`Status: ${config.liveLabel}`}>
                <span className="ht-live-dot" aria-hidden="true" />
                <span>{config.liveLabel}</span>
              </div>
            </header>

            {/* Terminal Body (real monospace text, reserved layout for zero CLS) */}
            <div className="ht-body">
              {/* 1. whoami */}
              <div className="ht-block">
                <CommandLine
                  fullCommand={config.whoami.command}
                  typedText={typing.whoamiTyped}
                  visible={true}
                  showInlineCaret={
                    !reducedMotion &&
                    typing.activeCommand === 'whoami' &&
                    !typing.showWhoamiOutput
                  }
                />
                <div className={`ht-whoami-output${typing.showWhoamiOutput ? ' is-visible' : ''}`}>
                  <p className="ht-whoami-name">{config.whoami.name}</p>
                  <p className="ht-whoami-role">{config.whoami.role}</p>
                </div>
              </div>

              {/* 2. stack --list */}
              <div className="ht-block">
                <CommandLine
                  fullCommand={config.stack.command}
                  typedText={typing.stackTyped}
                  visible={typing.showStackPrompt}
                  showInlineCaret={
                    !reducedMotion &&
                    typing.activeCommand === 'stack' &&
                    typing.visibleStackCount === 0
                  }
                />
                <ul className="ht-stack-grid" aria-label="Technology stack">
                  {config.stack.items.map((item, idx) => {
                    const isTileVisible = idx < typing.visibleStackCount;
                    return (
                      <li
                        key={item.id}
                        className={`ht-stack-tile${isTileVisible ? ' is-visible' : ''}`}
                      >
                        <span
                          className="ht-stack-icon"
                          style={{ color: item.color }}
                          aria-hidden="true"
                        >
                          {renderStackIcon(item.id, 21)}
                        </span>
                        <span className="ht-stack-label">{item.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* 3. status */}
              <div className="ht-block">
                <CommandLine
                  fullCommand={config.status.command}
                  typedText={typing.statusTyped}
                  visible={typing.showStatusPrompt}
                  showInlineCaret={
                    !reducedMotion &&
                    typing.activeCommand === 'status' &&
                    !typing.showStatusOutput
                  }
                />
                <div className={`ht-status-wrap${typing.showStatusOutput ? ' is-visible' : ''}`}>
                  <span className="ht-status-pill">
                    <span className="ht-status-dot" aria-hidden="true" />
                    <span>{config.status.badge}</span>
                  </span>
                </div>
              </div>

              {/* 4. currently-working-on */}
              <div className="ht-block">
                <CommandLine
                  fullCommand={config.workingOn.command}
                  typedText={typing.workingOnTyped}
                  visible={typing.showWorkingOnPrompt}
                  showInlineCaret={
                    !reducedMotion &&
                    typing.activeCommand === 'workingOn' &&
                    typing.visibleWorkingOnCount === 0
                  }
                />
                <ul className="ht-work-list" aria-label="Currently working on">
                  {config.workingOn.items.map((item, idx) => {
                    const isItemVisible = idx < typing.visibleWorkingOnCount;
                    return (
                      <li
                        key={item}
                        className={`ht-work-item${isItemVisible ? ' is-visible' : ''}`}
                      >
                        <span className="ht-work-bullet" aria-hidden="true">
                          •
                        </span>
                        <span className="ht-work-text">{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* 5. Final blinking cursor prompt */}
              <div
                className={`ht-final-prompt${typing.showFinalPrompt ? ' is-visible' : ''}`}
                aria-hidden="true"
              >
                <span className="ht-prompt">&gt;</span>
                <span className="ht-cursor">_</span>
              </div>
            </div>
          </div>
        </article>

        {/* Soft mirror reflection + glowing shadow ellipse under the terminal */}
        <div className="ht-reflection" aria-hidden="true">
          <div className="ht-reflection-card">
            <div className="ht-reflection-line ht-reflection-line--short" />
            <div className="ht-reflection-line ht-reflection-line--mid" />
            <div className="ht-reflection-line ht-reflection-line--long" />
          </div>
          <div className="ht-reflection-ellipse" />
        </div>

        {/* Floating Chips breaking out of the window in 3D space */}
        <FloatingChip
          variant="circle"
          className="ht-chip--react"
          label="React"
          icon={<SiReact size={25} />}
          accentColor="#61dafb"
          depthZ={54}
          floatDurationSec={5.6}
          floatDelaySec={-0.6}
          floatDistancePx={12}
          parallaxFactorX={-14}
          parallaxFactorY={-10}
        />

        <FloatingChip
          variant="circle"
          className="ht-chip--flutter"
          label="Flutter"
          icon={<SiFlutter size={22} />}
          accentColor="#38bdf8"
          depthZ={68}
          floatDurationSec={6.4}
          floatDelaySec={-2.2}
          floatDistancePx={15}
          parallaxFactorX={18}
          parallaxFactorY={-12}
        />

        <FloatingChip
          variant="circle"
          className="ht-chip--node"
          label="Node.js"
          icon={<SiNodedotjs size={24} />}
          accentColor="#68d391"
          depthZ={48}
          floatDurationSec={5.9}
          floatDelaySec={-3.8}
          floatDistancePx={11}
          parallaxFactorX={14}
          parallaxFactorY={14}
        />

        <FloatingChip
          variant="pill"
          className="ht-chip--build"
          label={config.buildPill}
          depthZ={62}
          floatDurationSec={6.8}
          floatDelaySec={-1.4}
          floatDistancePx={10}
          parallaxFactorX={-16}
          parallaxFactorY={12}
          keepOnTablet={true}
        />
      </div>
    </div>
  );
}
