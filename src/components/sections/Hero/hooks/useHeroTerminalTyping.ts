/**
 * useHeroTerminalTyping.ts
 * ─────────────────────────────────────────────────────────────
 * Plays the 5-step terminal typing sequence once on initial load
 * (~5.4s total), with zero replay on scroll-away/return and instant
 * static completion under prefers-reduced-motion.
 */

import { useEffect, useRef, useState } from 'react';

export interface TerminalTypingCommands {
  readonly whoami: string;
  readonly stack: string;
  readonly status: string;
  readonly workingOn: string;
  readonly stackCount: number;
  readonly workingOnCount: number;
}

export interface HeroTerminalTypingState {
  readonly whoamiTyped: string;
  readonly showWhoamiOutput: boolean;
  readonly showStackPrompt: boolean;
  readonly stackTyped: string;
  readonly visibleStackCount: number;
  readonly showStatusPrompt: boolean;
  readonly statusTyped: string;
  readonly showStatusOutput: boolean;
  readonly showWorkingOnPrompt: boolean;
  readonly workingOnTyped: string;
  readonly visibleWorkingOnCount: number;
  readonly showFinalPrompt: boolean;
  readonly activeCommand: 'whoami' | 'stack' | 'status' | 'workingOn' | 'final';
  readonly isComplete: boolean;
}

/**
 * Module-scoped guard so navigating away or remounting the Hero
 * never replays the intro typing sequence.
 */
let hasCompletedHeroTerminalIntro = false;

function buildCompletedState(commands: TerminalTypingCommands): HeroTerminalTypingState {
  return {
    whoamiTyped: commands.whoami,
    showWhoamiOutput: true,
    showStackPrompt: true,
    stackTyped: commands.stack,
    visibleStackCount: commands.stackCount,
    showStatusPrompt: true,
    statusTyped: commands.status,
    showStatusOutput: true,
    showWorkingOnPrompt: true,
    workingOnTyped: commands.workingOn,
    visibleWorkingOnCount: commands.workingOnCount,
    showFinalPrompt: true,
    activeCommand: 'final',
    isComplete: true,
  };
}

function buildInitialState(): HeroTerminalTypingState {
  return {
    whoamiTyped: '',
    showWhoamiOutput: false,
    showStackPrompt: false,
    stackTyped: '',
    visibleStackCount: 0,
    showStatusPrompt: false,
    statusTyped: '',
    showStatusOutput: false,
    showWorkingOnPrompt: false,
    workingOnTyped: '',
    visibleWorkingOnCount: 0,
    showFinalPrompt: false,
    activeCommand: 'whoami',
    isComplete: false,
  };
}

interface UseHeroTerminalTypingOptions {
  commands: TerminalTypingCommands;
  reducedMotion: boolean;
  isInView: boolean;
}

export function useHeroTerminalTyping({
  commands,
  reducedMotion,
  isInView,
}: UseHeroTerminalTypingOptions): HeroTerminalTypingState {
  const shouldSkipImmediately = reducedMotion || hasCompletedHeroTerminalIntro;
  const [state, setState] = useState<HeroTerminalTypingState>(() =>
    shouldSkipImmediately ? buildCompletedState(commands) : buildInitialState(),
  );

  const hasStartedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  // Immediately finish if reducedMotion becomes true
  useEffect(() => {
    if (reducedMotion) {
      clearAllTimers();
      hasCompletedHeroTerminalIntro = true;
      setState(buildCompletedState(commands));
    }
  }, [reducedMotion, commands]);

  // Skip behavior: if the user scrolls away mid-sequence, lock to final state so it never replays
  useEffect(() => {
    if (!isInView && hasStartedRef.current && !hasCompletedHeroTerminalIntro) {
      clearAllTimers();
      hasCompletedHeroTerminalIntro = true;
      setState(buildCompletedState(commands));
    }
  }, [isInView, commands]);

  // Main one-shot timeline (~5.4s total)
  useEffect(() => {
    if (reducedMotion || hasCompletedHeroTerminalIntro || !isInView || hasStartedRef.current) {
      return;
    }

    hasStartedRef.current = true;
    const schedule = (delayMs: number, fn: () => void) => {
      const id = window.setTimeout(fn, delayMs);
      timersRef.current.push(id);
    };

    let t = 260;

    // 1. Type "whoami"
    const whoamiCharMs = 58;
    for (let i = 1; i <= commands.whoami.length; i++) {
      const slice = commands.whoami.slice(0, i);
      schedule(t, () => {
        setState((prev) => ({ ...prev, whoamiTyped: slice, activeCommand: 'whoami' }));
      });
      t += whoamiCharMs;
    }

    // Reveal whoami output lines
    t += 160;
    schedule(t, () => {
      setState((prev) => ({ ...prev, showWhoamiOutput: true }));
    });

    // 2. Type "stack --list"
    t += 380;
    schedule(t, () => {
      setState((prev) => ({ ...prev, showStackPrompt: true, activeCommand: 'stack' }));
    });
    t += 120;

    const stackCharMs = 46;
    for (let i = 1; i <= commands.stack.length; i++) {
      const slice = commands.stack.slice(0, i);
      schedule(t, () => {
        setState((prev) => ({ ...prev, stackTyped: slice, activeCommand: 'stack' }));
      });
      t += stackCharMs;
    }

    // Pop in the 6 stack tiles staggered by 80ms
    t += 140;
    for (let i = 1; i <= commands.stackCount; i++) {
      const count = i;
      schedule(t, () => {
        setState((prev) => ({ ...prev, visibleStackCount: count }));
      });
      t += 80;
    }

    // 3. Type "status"
    t += 260;
    schedule(t, () => {
      setState((prev) => ({ ...prev, showStatusPrompt: true, activeCommand: 'status' }));
    });
    t += 110;

    const statusCharMs = 54;
    for (let i = 1; i <= commands.status.length; i++) {
      const slice = commands.status.slice(0, i);
      schedule(t, () => {
        setState((prev) => ({ ...prev, statusTyped: slice, activeCommand: 'status' }));
      });
      t += statusCharMs;
    }

    // Fade in status pill
    t += 160;
    schedule(t, () => {
      setState((prev) => ({ ...prev, showStatusOutput: true }));
    });

    // 4. Type "currently-working-on"
    t += 320;
    schedule(t, () => {
      setState((prev) => ({ ...prev, showWorkingOnPrompt: true, activeCommand: 'workingOn' }));
    });
    t += 110;

    const workCharMs = 42;
    for (let i = 1; i <= commands.workingOn.length; i++) {
      const slice = commands.workingOn.slice(0, i);
      schedule(t, () => {
        setState((prev) => ({ ...prev, workingOnTyped: slice, activeCommand: 'workingOn' }));
      });
      t += workCharMs;
    }

    // Reveal the 3 bullets one by one
    t += 150;
    for (let i = 1; i <= commands.workingOnCount; i++) {
      const count = i;
      schedule(t, () => {
        setState((prev) => ({ ...prev, visibleWorkingOnCount: count }));
      });
      t += 210;
    }

    // 5. Final blinking cursor prompt
    t += 140;
    schedule(t, () => {
      hasCompletedHeroTerminalIntro = true;
      setState(buildCompletedState(commands));
    });

    return () => {
      clearAllTimers();
      if (!hasCompletedHeroTerminalIntro) {
        hasStartedRef.current = false;
      }
    };
  }, [commands, reducedMotion, isInView]);

  return state;
}
