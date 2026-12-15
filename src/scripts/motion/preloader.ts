import { gsap, ScrollTrigger, MOTION_TOKENS, prefersReducedMotion } from './tokens';

const SESSION_KEY = 'seeu_intro_seen';
const PRELOADER_FAILSAFE_MS = 2800;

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
  const logo = preloader.querySelector<HTMLElement>('[data-preloader-logo]');
  if (logo) {
    gsap.killTweensOf(logo);
    gsap.set(logo, { clearProps: 'transform,opacity,visibility' });
  }
  gsap.killTweensOf(preloader);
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

  const logo = preloader.querySelector<HTMLElement>('[data-preloader-logo]');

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

  // Synchronously lock pre-reveal transform & opacity before lifting CSS FOUC suppression
  gsap.set(preloader, { y: 0, yPercent: 0, autoAlpha: 1, pointerEvents: 'auto' });
  if (logo) {
    gsap.set(logo, {
      autoAlpha: 0,
      scale: 0.94,
      y: 6,
      transformOrigin: 'center center',
    });
  }
  document.documentElement.classList.add('seeu-preloader-ready');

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

  if (logo) {
    // 1. Calm original-logo entrance (0.06s -> 0.72s)
    tl.to(
      logo,
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.66,
        ease: 'power3.out',
      },
      0.06,
    )
      // 2. Brief poised hold (0.72s -> 1.12s), then gentle dim ahead of curtain lift
      .to(
        logo,
        {
          autoAlpha: 0.16,
          scale: 0.982,
          y: -10,
          duration: 0.44,
          ease: 'power2.inOut',
        },
        1.12,
      );
  }

  // 3. Smooth upward curtain exit & synchronized hero handoff (1.18s -> 1.84s)
  tl.set(preloader, { pointerEvents: 'none' }, 1.18).to(
    preloader,
    {
      yPercent: -100,
      duration: 0.66,
      ease: MOTION_TOKENS.easeInOut,
    },
    1.18,
  );

  onHeroStart(1.42);
}
