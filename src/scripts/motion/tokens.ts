import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const MOTION_TOKENS = {
  easeOut: 'power3.out',
  easeInOut: 'power3.inOut',
  duration: {
    fast: 0.24,
    medium: 0.58,
    reveal: 0.78,
    curtain: 0.9,
  },
  stagger: {
    tight: 0.06,
    standard: 0.1,
  },
  queries: {
    desktop: '(min-width: 1024px)',
    mobile: '(max-width: 1023px)',
    reduceMotion: '(prefers-reduced-motion: reduce)',
    finePointer: '(pointer: fine)',
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(MOTION_TOKENS.queries.reduceMotion).matches;
}

export { gsap, ScrollTrigger };
