/**
 * projectDisplayConfig.ts
 * ─────────────────────────────────────────────────────────────
 * Centralized visibility flags for project case-study pages.
 *
 * Flip `showVideoDemo` to `true` to restore the Video Demo section
 * (and Hero "Watch Video" button) for every project that defines
 * a valid `links.demo` URL.
 */

export interface ProjectDisplayConfig {
  readonly showVideoDemo: boolean;
}

export const projectDisplayConfig: ProjectDisplayConfig = {
  showVideoDemo: false,
};

/**
 * Returns true only when Video Demos are globally enabled AND the
 * project provides a non-empty `links.demo` URL.
 */
export function shouldShowVideoDemo(demoUrl?: string | null): boolean {
  return projectDisplayConfig.showVideoDemo && Boolean(demoUrl?.trim());
}
