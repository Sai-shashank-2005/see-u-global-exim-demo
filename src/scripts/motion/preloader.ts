import { gsap, ScrollTrigger, MOTION_TOKENS, prefersReducedMotion } from './tokens';

const SESSION_KEY = 'seeu_intro_seen';
const PRELOADER_FAILSAFE_MS = 2600;

let preloaderTl: gsap.core.Timeline | null = null;
let failsafeTimer: number | null = null;

function markSessionSeen(): void {
  document.documentElement.classList.add('seeu-skip-preloader', 'seeu-preloader-ready');
  try {
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // Ignore restricted sessionStorage environments
  }
}

function clearPreloaderTimers(): void {
  if (failsafeTimer !== null) {
    window.clearTimeout(failsafeTimer);
    failsafeTimer = null;
  }
}

function markPreloaderComplete(preloader: HTMLElement): void {
  preloader.style.pointerEvents = 'none';
  preloader.style.display = 'none';
  markSessionSeen();
}

export function cleanupPreloader(): void {
  clearPreloaderTimers();
  preloaderTl?.kill();
  preloaderTl = null;
  document.documentElement.classList.add('seeu-preloader-ready');

  const preloader = document.getElementById('seeu-preloader');
  if (preloader && window.getComputedStyle(preloader).display !== 'none') {
    markPreloaderComplete(preloader);
  }
}

export function runInitialPreloader(onHeroStart: (delaySeconds: number) => void): void {
  clearPreloaderTimers();
  preloaderTl?.kill();
  preloaderTl = null;

  const preloader = document.getElementById('seeu-preloader');
  if (!preloader) {
    markSessionSeen();
    onHeroStart(0);
    return;
  }

  const reduced = prefersReducedMotion();
  if (reduced) {
    document.documentElement.classList.add('seeu-reduced-motion');
  }

  const alreadySkipped =
    reduced ||
    document.documentElement.classList.contains('seeu-skip-preloader') ||
    window.getComputedStyle(preloader).display === 'none';

  if (alreadySkipped) {
    markPreloaderComplete(preloader);
    onHeroStart(0);
    return;
  }

  const refreshIfNeeded = () => {
    if (ScrollTrigger.getAll().length > 0) {
      ScrollTrigger.refresh();
    }
  };

  failsafeTimer = window.setTimeout(() => {
    failsafeTimer = null;
    preloaderTl?.kill();
    preloaderTl = null;
    markPreloaderComplete(preloader);
    refreshIfNeeded();
  }, PRELOADER_FAILSAFE_MS);

  const tl = gsap.timeline({
    defaults: { ease: MOTION_TOKENS.easeOut },
    onComplete: () => {
      clearPreloaderTimers();
      preloaderTl = null;
      markPreloaderComplete(preloader);
      refreshIfNeeded();
    },
  });

  preloaderTl = tl;

  // 1. Midnight navy backdrop settle (0.00s -> 0.50s)
  tl.fromTo(
    '[data-preloader-stage]',
    { scale: 0.955, y: 12 },
    { scale: 1, y: 0, duration: 0.5, ease: 'power2.out', immediateRender: true },
    0,
  )
    // 2. Architectural logo reveal: container frame, 7 ribs, SEEU letters, GLOBAL EXIM + rules (0.06s -> 0.78s)
    .fromTo(
      '[data-preloader-logo] [data-logo-part="container-s"]',
      { x: -14, autoAlpha: 0.12 },
      { x: 0, autoAlpha: 1, duration: 0.46, ease: 'power2.out', immediateRender: true },
      0.06,
    )
    .fromTo(
      '[data-preloader-logo] [data-logo-part="rib"]',
      { scaleY: 0, autoAlpha: 1, transformOrigin: 'bottom center' },
      {
        scaleY: 1,
        autoAlpha: 1,
        duration: 0.36,
        stagger: { each: 0.036, from: 'end' },
        ease: 'power2.out',
        immediateRender: true,
      },
      0.14,
    )
    .fromTo(
      '[data-preloader-logo] [data-logo-part="letter-e1"], [data-preloader-logo] [data-logo-part="letter-e2"], [data-preloader-logo] [data-logo-part="letter-u"]',
      { y: 10, autoAlpha: 0.12 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.38,
        stagger: 0.055,
        ease: 'power2.out',
        immediateRender: true,
      },
      0.26,
    )
    .fromTo(
      '[data-preloader-logo] [data-logo-part="rule-top"], [data-preloader-logo] [data-logo-part="rule-right"], [data-preloader-logo] [data-logo-part^="global-"], [data-preloader-logo] [data-logo-part^="exim-"], [data-preloader-logo] [data-logo-part="x-diagonal"]',
      { y: 6, autoAlpha: 0.08 },
      { y: 0, autoAlpha: 1, duration: 0.44, ease: 'power2.out', immediateRender: true },
      0.34,
    )
    // 3. Champagne-gold Vel spear & progress accent unfolding fluidly (0.24s -> 0.94s)
    .fromTo(
      '[data-preloader-bar]',
      { scaleX: 0 },
      { scaleX: 1, duration: 0.68, ease: 'sine.inOut', immediateRender: true },
      0.24,
    )
    .fromTo(
      '[data-preloader-label]',
      { y: 8, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.46, ease: 'power2.out', immediateRender: true },
      0.38,
    )
    .fromTo(
      '[data-preloader-logo] [data-logo-part="vel-spear"]',
      {
        x: -20,
        y: 20,
        scale: 0.9,
        autoAlpha: 0,
        transformOrigin: 'center center',
      },
      {
        x: 0,
        y: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 0.52,
        ease: 'power2.out',
        immediateRender: true,
      },
      0.42,
    )
    // 4. Calm brand hold (0.94s -> 1.18s, 240ms) -> 5. Smooth curtain exit & Hero handoff (1.18s -> 1.80s)
    .set(preloader, { pointerEvents: 'none' }, 1.18)
    .to(
      '[data-preloader-stage]',
      { y: -22, autoAlpha: 0.25, duration: 0.5, ease: 'power2.inOut' },
      1.18,
    )
    .to(
      preloader,
      { yPercent: -100, duration: 0.62, ease: MOTION_TOKENS.easeInOut },
      1.18,
    );

  // Reveal preloader elements only after GSAP has synchronously applied initial from-states
  document.documentElement.classList.add('seeu-preloader-ready');

  onHeroStart(1.4);
}
