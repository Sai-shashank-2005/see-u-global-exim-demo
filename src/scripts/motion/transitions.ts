import { gsap, MOTION_TOKENS, prefersReducedMotion } from './tokens';

interface TransitionBeforePreparationEvent extends Event {
  from: URL;
  to: URL;
  loader: () => Promise<void>;
}

let activeTransitionOut: gsap.core.Timeline | null = null;
let safetyTimer: number | null = null;

function getOverlayParts() {
  const overlay = document.getElementById('seeu-page-transition');
  const bar = overlay?.querySelector<HTMLElement>('[data-transition-bar]') ?? null;
  const label = overlay?.querySelector<HTMLElement>('[data-transition-label]') ?? null;
  const logo = overlay?.querySelector<HTMLElement>('[data-transition-logo]') ?? null;
  return { overlay, bar, label, logo };
}

function getRouteLabel(pathname: string): string {
  if (pathname === '/') return 'SEEU Global Exim · Home';
  if (pathname.startsWith('/products/')) {
    const slug = pathname.replace('/products/', '').replace(/\/$/, '');
    return `Division · ${slug.replace(/-/g, ' ')}`;
  }
  if (pathname.includes('privacy')) return 'Governance · Privacy Policy';
  if (pathname.includes('terms')) return 'Commercial · Terms of Trade';
  return 'SEEU Global Exim';
}

export function resetTransitionOverlay(): void {
  if (safetyTimer) {
    window.clearTimeout(safetyTimer);
    safetyTimer = null;
  }
  activeTransitionOut?.kill();
  activeTransitionOut = null;

  const { overlay, bar } = getOverlayParts();
  if (!overlay) return;
  gsap.set(overlay, { yPercent: 100, autoAlpha: 0, pointerEvents: 'none' });
  if (bar) gsap.set(bar, { scaleX: 0 });
}

export function playTransitionCover(targetUrl: URL): Promise<void> {
  const { overlay, bar, label, logo } = getOverlayParts();
  if (!overlay || prefersReducedMotion()) return Promise.resolve();

  if (label) {
    label.textContent = getRouteLabel(targetUrl.pathname);
  }

  activeTransitionOut?.kill();
  if (safetyTimer) window.clearTimeout(safetyTimer);

  // Guarantee the overlay can never get stuck on slow/aborted transitions
  safetyTimer = window.setTimeout(() => {
    resetTransitionOverlay();
  }, 1400);

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      onComplete: () => resolve(),
    });

    activeTransitionOut = tl;
    tl.set(overlay, { yPercent: 100, autoAlpha: 1, pointerEvents: 'auto' })
      .set(bar, { scaleX: 0 })
      .to(overlay, { yPercent: 0, duration: 0.28, ease: MOTION_TOKENS.easeInOut })
      .fromTo(
        logo,
        { y: 12, autoAlpha: 0.5 },
        { y: 0, autoAlpha: 1, duration: 0.22, ease: MOTION_TOKENS.easeOut },
        '<0.08',
      )
      .to(bar, { scaleX: 0.85, duration: 0.22, ease: 'power2.out' }, '<0.04');
  });
}

export function revealDestinationFromOverlay(): void {
  const { overlay, bar } = getOverlayParts();
  if (!overlay) return;

  if (prefersReducedMotion()) {
    resetTransitionOverlay();
    return;
  }

  const isCovering = gsap.getProperty(overlay, 'yPercent') !== 100 && window.getComputedStyle(overlay).opacity !== '0';
  if (!isCovering) {
    resetTransitionOverlay();
    return;
  }

  const tl = gsap.timeline({
    onComplete: () => {
      resetTransitionOverlay();
    },
  });

  if (bar) {
    tl.to(bar, { scaleX: 1, duration: 0.14, ease: 'power2.out' }, 0);
  }
  tl.to(
    overlay,
    { yPercent: -100, duration: 0.38, ease: MOTION_TOKENS.easeInOut },
    0.08,
  );
}

export function shouldInterceptRoute(from: URL, to: URL): boolean {
  if (from.origin !== to.origin) return false;
  // Same-page hash navigation scrolls cleanly without curtain wipe
  if (from.pathname === to.pathname && to.hash) return false;
  return from.pathname !== to.pathname || from.search !== to.search;
}

export function wrapClientRouterPreparation(event: Event): void {
  const prepEvent = event as TransitionBeforePreparationEvent;
  if (!shouldInterceptRoute(prepEvent.from, prepEvent.to) || prefersReducedMotion()) {
    return;
  }

  const originalLoader = prepEvent.loader;
  prepEvent.loader = async () => {
    await Promise.all([originalLoader(), playTransitionCover(prepEvent.to)]);
  };
}
