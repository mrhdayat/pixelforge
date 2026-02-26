import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initialize global GSAP settings for Pixel Forge Codex.
 * Throttled scrub, custom easing defaults, and lagSmoothing.
 */
export function initGSAP(): void {
  gsap.config({
    force3D: true,
  });

  // Prevent jank by enabling lag smoothing
  gsap.ticker.lagSmoothing(500, 33);

  // Default easing for all tweens
  gsap.defaults({
    ease: 'power2.out',
    duration: 0.8,
  });
}

/**
 * Custom easing functions matching the brief's specifications
 */
export const EASINGS = {
  pixelBounce: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
  glitchFlow: 'cubic-bezier(0.455, 0.03, 0.515, 0.955)',
  elasticOut: 'elastic.out(1, 0.3)',
  bounceIn: 'bounce.in',
};

/**
 * Refresh all ScrollTrigger instances. Call on resize or route change.
 */
export function refreshScrollTriggers(): void {
  ScrollTrigger.refresh();
}

export { gsap, ScrollTrigger };
