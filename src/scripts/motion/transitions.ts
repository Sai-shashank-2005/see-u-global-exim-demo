import { gsap, MOTION_TOKENS, prefersReducedMotion } from './tokens';

interface TransitionBeforePreparationEvent extends Event {
  from: URL;
  to: URL;
  loader: () => Promise<void>;
  signal?: AbortSignal;
}

type OverlayState = 'idle' | 'covering' | 'covered' | 'revealing';

const COVER_ANIM_FAILSAFE_MS = 1200;
const NAVIGATION_DEADLOCK_MS = 15000;
const REVEAL_FAILSAFE_MS = 1200;

let overlayState: OverlayState = 'idle';
let activeTransitionTl: gsap.core.Timeline | null = null;
let animSafetyTimer: number | null = null;
let deadlockTimer: number | null = null;
let resolvePendingCover: (() => void) | null = null;
let pendingRevealCallback: (() => void) | null = null;
let transitionToken = 0;

function clearAnimSafetyTimer(): void {
  if (animSafetyTimer !== null) {
    window.clearTimeout(animSafetyTimer);
    animSafetyTimer = null;
  }
}

function clearDeadlockTimer(): void {
  if (deadlockTimer !== null) {
    window.clearTimeout(deadlockTimer);
    deadlockTimer = null;
  }
}

function clearAllTimers(): void {
  clearAnimSafetyTimer();
  clearDeadlockTimer();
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
  const logo = overlay?.querySelector<HTMLElement>('[data-transition-logo]') ?? null;
  return { overlay, logo };
}

export function resetTransitionOverlay(): void {
  transitionToken += 1;
  overlayState = 'idle';
  clearAllTimers();
  activeTransitionTl?.kill();
  activeTransitionTl = null;
  settlePendingCover();
  flushPendingReveal();

  const { overlay, logo } = getOverlayParts();
  if (!overlay) return;
  gsap.set(overlay, { y: 0, yPercent: 100, autoAlpha: 0, pointerEvents: 'none' });
  if (logo) {
    gsap.set(logo, {
      y: 0,
      scale: 1,
      autoAlpha: 0,
      clearProps: 'transform,opacity,visibility',
    });
  }
}

function dismissCancelledCover(expectedToken: number): void {
  if (transitionToken !== expectedToken || overlayState === 'idle') return;
  const { overlay, logo } = getOverlayParts();
  if (!overlay) {
    resetTransitionOverlay();
    return;
  }

  transitionToken += 1;
  const myToken = transitionToken;
  overlayState = 'revealing';
  clearAllTimers();
  activeTransitionTl?.kill();
  activeTransitionTl = null;
  settlePendingCover();

  animSafetyTimer = window.setTimeout(() => {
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

  if (logo) {
    tl.to(
      logo,
      { autoAlpha: 0, scale: 0.985, y: -8, duration: 0.18, ease: 'power2.inOut' },
      0,
    );
  }
  tl.set(overlay, { pointerEvents: 'none' }, 0.02).to(
    overlay,
    { y: 0, yPercent: -100, duration: 0.28, ease: MOTION_TOKENS.easeInOut },
    0.02,
  );
}

export function playTransitionCover(_targetUrl?: URL): Promise<void> {
  const { overlay, logo } = getOverlayParts();
  if (!overlay || prefersReducedMotion()) {
    settlePendingCover();
    return Promise.resolve();
  }

  const currentY = Number(gsap.getProperty(overlay, 'yPercent'));
  const currentOpacity = Number(window.getComputedStyle(overlay).opacity);
  const isAlreadyActive =
    overlayState !== 'idle' ||
    (Number.isFinite(currentY) && currentOpacity > 0.02 && currentY > -98 && currentY < 99.5);

  transitionToken += 1;
  const myToken = transitionToken;
  overlayState = 'covering';
  clearAllTimers();
  activeTransitionTl?.kill();
  activeTransitionTl = null;
  pendingRevealCallback = null;
  settlePendingCover();

  // Only resolves the cover animation promise if GSAP stalls; does NOT hide overlay during slow fetches
  animSafetyTimer = window.setTimeout(() => {
    if (transitionToken === myToken) {
      overlayState = 'covered';
      settlePendingCover();
    }
  }, COVER_ANIM_FAILSAFE_MS);

  // Absolute last-resort guard so a dropped navigation can never wedge the page indefinitely
  deadlockTimer = window.setTimeout(() => {
    if (transitionToken === myToken) {
      resetTransitionOverlay();
    }
  }, NAVIGATION_DEADLOCK_MS);

  return new Promise((resolve) => {
    resolvePendingCover = resolve;

    const tl = gsap.timeline({
      onComplete: () => {
        if (transitionToken === myToken) {
          clearAnimSafetyTimer();
          overlayState = 'covered';
          activeTransitionTl = null;
        }
        settlePendingCover();
      },
    });

    activeTransitionTl = tl;

    if (isAlreadyActive) {
      const remainingRatio = Number.isFinite(currentY)
        ? Math.min(1, Math.max(0.25, Math.abs(currentY) / 100))
        : 0.4;
      const coverDuration = Math.max(0.14, 0.34 * remainingRatio);

      tl.set(overlay, { y: 0, autoAlpha: 1, pointerEvents: 'auto' }).to(
        overlay,
        { y: 0, yPercent: 0, duration: coverDuration, ease: MOTION_TOKENS.easeInOut },
        0,
      );

      if (logo) {
        tl.to(
          logo,
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.24,
            ease: 'power3.out',
          },
          0.02,
        );
      }
      tl.to({}, { duration: 0.06 });
    } else {
      tl.set(overlay, { y: 0, yPercent: 100, autoAlpha: 1, pointerEvents: 'auto' });
      if (logo) {
        tl.set(logo, {
          autoAlpha: 0,
          scale: 0.94,
          y: 6,
          transformOrigin: 'center center',
        });
      }

      tl.to(
        overlay,
        { y: 0, yPercent: 0, duration: 0.36, ease: MOTION_TOKENS.easeInOut },
        0,
      );

      if (logo) {
        tl.to(
          logo,
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.32,
            ease: 'power3.out',
          },
          0.08,
        );
      }

      // Brief poised settle at full logo clarity before handoff
      tl.to({}, { duration: 0.06 }, 0.4);
    }
  });
}

export function revealDestinationFromOverlay(onContentReveal?: () => void): void {
  const { overlay, logo } = getOverlayParts();
  pendingRevealCallback = onContentReveal ?? null;

  if (!overlay || prefersReducedMotion()) {
    resetTransitionOverlay();
    return;
  }

  const currentY = Number(gsap.getProperty(overlay, 'yPercent'));
  const currentOpacity = Number(window.getComputedStyle(overlay).opacity);
  const isCovering =
    overlayState === 'covering' ||
    overlayState === 'covered' ||
    (Number.isFinite(currentY) && currentY < 95 && currentY > -95 && currentOpacity > 0.02);

  if (!isCovering) {
    resetTransitionOverlay();
    return;
  }

  transitionToken += 1;
  const myToken = transitionToken;
  overlayState = 'revealing';
  clearAllTimers();
  activeTransitionTl?.kill();
  activeTransitionTl = null;
  settlePendingCover();

  animSafetyTimer = window.setTimeout(() => {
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

  if (logo) {
    tl.to(
      logo,
      {
        autoAlpha: 0.16,
        scale: 0.985,
        y: -8,
        duration: 0.22,
        ease: 'power2.inOut',
      },
      0,
    );
  }

  tl.set(overlay, { pointerEvents: 'none' }, 0.04)
    .to(
      overlay,
      { y: 0, yPercent: -100, duration: 0.34, ease: MOTION_TOKENS.easeInOut },
      0.04,
    )
    .call(() => flushPendingReveal(), [], 0.18);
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
      // Defer one microtask so rapid replacement clicks advance transitionToken first
      queueMicrotask(() => {
        if (transitionToken === tokenAtStart) {
          dismissCancelledCover(tokenAtStart);
        }
      });
    };

    prepEvent.signal?.addEventListener('abort', onAbort, { once: true });

    try {
      await Promise.all([originalLoader(), coverPromise]);
    } catch (error) {
      if (transitionToken === tokenAtStart) {
        dismissCancelledCover(tokenAtStart);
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
