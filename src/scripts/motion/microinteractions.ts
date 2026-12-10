import { gsap, MOTION_TOKENS, prefersReducedMotion } from './tokens';

const cleanupHandlers: Array<() => void> = [];

/**
 * Subtle desktop-only magnetic micro-interaction using gsap.quickTo().
 * Automatically skipped on coarse/touch pointers and reduced-motion setups.
 */
export function initMicroInteractions(): void {
  cleanupMicroInteractions();

  if (
    prefersReducedMotion() ||
    !window.matchMedia(MOTION_TOKENS.queries.finePointer).matches
  ) {
    return;
  }

  const magneticElements = document.querySelectorAll<HTMLElement>('[data-magnetic="true"]');
  magneticElements.forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
    let cachedRect: DOMRect | null = null;

    const onEnter = () => {
      cachedRect = el.getBoundingClientRect();
    };

    const onMove = (event: MouseEvent) => {
      const rect = cachedRect ?? el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      xTo(relX * 8);
      yTo(relY * 6);
    };

    const onLeave = () => {
      cachedRect = null;
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    cleanupHandlers.push(() => {
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: 'x,y' });
    });
  });
}

export function cleanupMicroInteractions(): void {
  while (cleanupHandlers.length) {
    const fn = cleanupHandlers.pop();
    fn?.();
  }
}
