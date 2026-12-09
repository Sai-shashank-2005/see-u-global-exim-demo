import { gsap, ScrollTrigger, MOTION_TOKENS, prefersReducedMotion } from './tokens';

const SESSION_KEY = 'seeu_intro_seen';
const PRELOADER_FAILSAFE_MS = 1600;

let preloaderTl: gsap.core.Timeline | null = null;
let failsafeTimer: number | null = null;

function markSessionSeen(): void {
  document.documentElement.classList.add('seeu-skip-preloader');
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

  const alreadySkipped =
    prefersReducedMotion() ||
    document.documentElement.classList.contains('seeu-skip-preloader') ||
    window.getComputedStyle(preloader).display === 'none';

  if (alreadySkipped) {
    markPreloaderComplete(preloader);
    onHeroStart(0);
    return;
  }

  failsafeTimer = window.setTimeout(() => {
    failsafeTimer = null;
    preloaderTl?.kill();
    preloaderTl = null;
    markPreloaderComplete(preloader);
    ScrollTrigger.refresh();
  }, PRELOADER_FAILSAFE_MS);

  const tl = gsap.timeline({
    defaults: { ease: MOTION_TOKENS.easeOut },
    onComplete: () => {
      clearPreloaderTimers();
      preloaderTl = null;
      markPreloaderComplete(preloader);
      ScrollTrigger.refresh();
    },
  });

  preloaderTl = tl;

  // 1. Midnight navy backdrop settle (0.00s -> 0.24s)
  tl.from(
    '[data-preloader-stage]',
    { scale: 0.97, y: 6, duration: 0.24, ease: 'power2.out' },
    0,
  )
    // 2. Architectural logo reveal: container frame, 7 ribs, SEEU letters, GLOBAL EXIM + rules (0.02s -> 0.40s)
    .from(
      '[data-preloader-logo] [data-logo-part="container-s"]',
      { x: -10, autoAlpha: 0.15, duration: 0.24, ease: 'power3.out' },
      0.02,
    )
    .from(
      '[data-preloader-logo] [data-logo-part="rib"]',
      {
        scaleY: 0,
        transformOrigin: 'bottom center',
        duration: 0.2,
        stagger: { each: 0.018, from: 'end' },
        ease: 'power3.out',
      },
      0.06,
    )
    .from(
      '[data-preloader-logo] [data-logo-part="letter-e1"], [data-preloader-logo] [data-logo-part="letter-e2"], [data-preloader-logo] [data-logo-part="letter-u"]',
      { y: 8, autoAlpha: 0.15, duration: 0.2, stagger: 0.03, ease: 'power3.out' },
      0.12,
    )
    .from(
      '[data-preloader-logo] [data-logo-part="rule-top"], [data-preloader-logo] [data-logo-part="rule-right"], [data-preloader-logo] [data-logo-part^="global-"], [data-preloader-logo] [data-logo-part^="exim-"], [data-preloader-logo] [data-logo-part="x-diagonal"]',
      { y: 5, autoAlpha: 0.1, duration: 0.24, ease: 'power2.out' },
      0.16,
    )
    // 3. Champagne-gold Vel spear & progress accent unfolding cleanly (0.12s -> 0.44s)
    .to(
      '[data-preloader-bar]',
      { scaleX: 1, duration: 0.32, ease: 'power2.inOut' },
      0.12,
    )
    .from(
      '[data-preloader-label]',
      { y: 6, autoAlpha: 0, duration: 0.24, ease: 'power3.out' },
      0.18,
    )
    .from(
      '[data-preloader-logo] [data-logo-part="vel-spear"]',
      {
        x: -16,
        y: 16,
        scale: 0.92,
        autoAlpha: 0,
        transformOrigin: 'center center',
        duration: 0.26,
        ease: 'power3.out',
      },
      0.18,
    )
    // 4. Deliberate brand hold (0.44s -> 0.58s, 140ms) -> 5. Loader exit & Hero handoff (0.58s -> 0.98s)
    .set(preloader, { pointerEvents: 'none' }, 0.58)
    .to(
      '[data-preloader-stage]',
      { y: -18, autoAlpha: 0.35, duration: 0.32, ease: 'power2.in' },
      0.58,
    )
    .to(
      preloader,
      { yPercent: -100, duration: 0.4, ease: MOTION_TOKENS.easeInOut },
      0.58,
    );

  onHeroStart(0.76);
}
