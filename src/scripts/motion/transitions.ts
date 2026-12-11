import { gsap, MOTION_TOKENS, prefersReducedMotion } from './tokens';

interface TransitionBeforePreparationEvent extends Event {
  from: URL;
  to: URL;
  loader: () => Promise<void>;
  signal?: AbortSignal;
}

const COVER_FAILSAFE_MS = 1400;
const REVEAL_FAILSAFE_MS = 1200;

let activeTransitionTl: gsap.core.Timeline | null = null;
let safetyTimer: number | null = null;
let resolvePendingCover: (() => void) | null = null;
let pendingRevealCallback: (() => void) | null = null;
let transitionToken = 0;

function clearSafetyTimer(): void {
  if (safetyTimer !== null) {
    window.clearTimeout(safetyTimer);
    safetyTimer = null;
  }
}

function settlePendingCover(): void {
  const resolve = resolvePendingCover;
  resolvePendingCover = null;
  resolve?.();
}

function flushPendingReveal(): void {
  const cb = pendingRevealCallback;
  pendingRevealCallback = null;
  cb?.();
}

function getOverlayParts() {
  const overlay = document.getElementById('seeu-page-transition');
  const bar = overlay?.querySelector<HTMLElement>('[data-transition-bar]') ?? null;
  const label = overlay?.querySelector<HTMLElement>('[data-transition-label]') ?? null;
  const logo = overlay?.querySelector<HTMLElement>('[data-transition-logo]') ?? null;
  return { overlay, bar, label, logo };
}

function getRouteLabel(pathname: string): string {
  if (pathname === '/') return 'SEEU Global Exim · Home';
  if (pathname === '/products' || pathname === '/products/') {
    return 'SEEU Global Exim · Product Catalogue';
  }
  if (pathname.startsWith('/products/')) {
    const slug = pathname.replace('/products/', '').replace(/\/$/, '');
    return `Product · ${slug.replace(/-/g, ' ')}`;
  }
  if (pathname.includes('privacy')) return 'Governance · Privacy Policy';
  if (pathname.includes('terms')) return 'Commercial · Terms of Trade';
  return 'SEEU Global Exim';
}

export function resetTransitionOverlay(): void {
  transitionToken += 1;
  clearSafetyTimer();
  activeTransitionTl?.kill();
  activeTransitionTl = null;
  settlePendingCover();
  flushPendingReveal();

  const { overlay, bar, logo } = getOverlayParts();
  if (!overlay) return;
  gsap.set(overlay, { yPercent: 100, autoAlpha: 0, pointerEvents: 'none' });
  if (bar) gsap.set(bar, { scaleX: 0 });
  if (logo) gsap.set(logo, { y: 0, autoAlpha: 1 });
}

export function playTransitionCover(targetUrl: URL): Promise<void> {
  const { overlay, bar, label, logo } = getOverlayParts();
  if (!overlay || prefersReducedMotion()) {
    settlePendingCover();
    return Promise.resolve();
  }

  if (label) {
    label.textContent = getRouteLabel(targetUrl.pathname);
  }

  const currentY = Number(gsap.getProperty(overlay, 'yPercent'));
  const currentOpacity = Number(window.getComputedStyle(overlay).opacity);
  const isMidFlight =
    Number.isFinite(currentY) &&
    currentOpacity > 0.05 &&
    currentY > -95 &&
    currentY < 95;

  transitionToken += 1;
  const myToken = transitionToken;
  clearSafetyTimer();
  activeTransitionTl?.kill();
  activeTransitionTl = null;
  pendingRevealCallback = null;
  settlePendingCover();

  // Guarantee the overlay can never get stuck if preparation fails or stalls before reveal
  safetyTimer = window.setTimeout(() => {
    if (transitionToken === myToken) {
      resetTransitionOverlay();
    }
  }, COVER_FAILSAFE_MS);

  return new Promise((resolve) => {
    resolvePendingCover = resolve;

    const tl = gsap.timeline({
      onComplete: () => {
        if (transitionToken === myToken) {
          clearSafetyTimer();
          activeTransitionTl = null;
        }
        settlePendingCover();
      },
    });

    activeTransitionTl = tl;

    if (isMidFlight) {
      const coverDuration = Math.max(0.1, 0.24 * (Math.abs(currentY) / 100));
      tl.set(overlay, { autoAlpha: 1, pointerEvents: 'auto' })
        .to(overlay, { yPercent: 0, duration: coverDuration, ease: MOTION_TOKENS.easeInOut })
        .to(logo, { y: 0, autoAlpha: 1, duration: 0.14, ease: MOTION_TOKENS.easeOut }, '<0.02')
        .to(bar, { scaleX: 0.85, duration: 0.16, ease: 'power2.out' }, '<');
    } else {
      tl.set(overlay, { yPercent: 100, autoAlpha: 1, pointerEvents: 'auto' })
        .set(bar, { scaleX: 0 })
        .to(overlay, { yPercent: 0, duration: 0.24, ease: MOTION_TOKENS.easeInOut })
        .fromTo(
          logo,
          { y: 10, autoAlpha: 0.5 },
          { y: 0, autoAlpha: 1, duration: 0.18, ease: MOTION_TOKENS.easeOut },
          '<0.06',
        )
        .to(bar, { scaleX: 0.85, duration: 0.18, ease: 'power2.out' }, '<0.04');
    }
  });
}

export function revealDestinationFromOverlay(onContentReveal?: () => void): void {
  const { overlay, bar } = getOverlayParts();
  pendingRevealCallback = onContentReveal ?? null;

  if (!overlay) {
    flushPendingReveal();
    return;
  }

  if (prefersReducedMotion()) {
    resetTransitionOverlay();
    return;
  }

  const currentY = Number(gsap.getProperty(overlay, 'yPercent'));
  const isCovering =
    Number.isFinite(currentY) &&
    currentY < 95 &&
    currentY > -95 &&
    window.getComputedStyle(overlay).opacity !== '0';
  if (!isCovering) {
    resetTransitionOverlay();
    return;
  }

  transitionToken += 1;
  const myToken = transitionToken;
  clearSafetyTimer();
  activeTransitionTl?.kill();
  activeTransitionTl = null;
  settlePendingCover();

  safetyTimer = window.setTimeout(() => {
    if (transitionToken === myToken) {
      resetTransitionOverlay();
    }
  }, REVEAL_FAILSAFE_MS);

  const tl = gsap.timeline({
    onComplete: () => {
      if (transitionToken === myToken) {
        resetTransitionOverlay();
      }
    },
  });

  activeTransitionTl = tl;
  if (bar) {
    tl.to(bar, { scaleX: 1, duration: 0.12, ease: 'power2.out' }, 0);
  }
  tl.set(overlay, { pointerEvents: 'none' }, 0.06)
    .to(
      overlay,
      { yPercent: -100, duration: 0.34, ease: MOTION_TOKENS.easeInOut },
      0.06,
    )
    .call(() => flushPendingReveal(), [], 0.14);
}

export function shouldInterceptRoute(from: URL, to: URL): boolean {
  if (from.origin !== to.origin) return false;
  // Same-page hash navigation without query change scrolls cleanly without curtain wipe
  if (from.pathname === to.pathname && from.search === to.search && to.hash) return false;
  return from.pathname !== to.pathname || from.search !== to.search;
}

export function wrapClientRouterPreparation(event: Event): void {
  const prepEvent = event as TransitionBeforePreparationEvent;
  if (
    prepEvent.defaultPrevented ||
    !shouldInterceptRoute(prepEvent.from, prepEvent.to) ||
    prefersReducedMotion()
  ) {
    return;
  }

  const originalLoader = prepEvent.loader;
  prepEvent.loader = async () => {
    const coverPromise = playTransitionCover(prepEvent.to);
    const tokenAtStart = transitionToken;

    const onAbort = () => {
      if (transitionToken === tokenAtStart) {
        resetTransitionOverlay();
      }
    };

    prepEvent.signal?.addEventListener('abort', onAbort, { once: true });

    try {
      await Promise.all([originalLoader(), coverPromise]);
    } catch (error) {
      if (transitionToken === tokenAtStart) {
        resetTransitionOverlay();
      }
      throw error;
    } finally {
      prepEvent.signal?.removeEventListener('abort', onAbort);
      if (prepEvent.defaultPrevented && transitionToken === tokenAtStart) {
        resetTransitionOverlay();
      }
    }
  };
}
