import { gsap, ScrollTrigger, MOTION_TOKENS, prefersReducedMotion } from './tokens';

const SESSION_KEY = 'seeu_intro_seen';

function markPreloaderComplete(preloader: HTMLElement): void {
  preloader.style.display = 'none';
  document.documentElement.classList.add('seeu-skip-preloader');
  try {
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // Ignore restricted sessionStorage environments
  }
}

export function runInitialPreloader(onHeroStart: (delaySeconds: number) => void): void {
  const preloader = document.getElementById('seeu-preloader');
  if (!preloader) {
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

  const failsafe = window.setTimeout(() => {
    markPreloaderComplete(preloader);
    ScrollTrigger.refresh();
  }, 1100);

  const tl = gsap.timeline({
    defaults: { ease: MOTION_TOKENS.easeOut },
    onComplete: () => {
      window.clearTimeout(failsafe);
      markPreloaderComplete(preloader);
      ScrollTrigger.refresh();
    },
  });

  tl.from('[data-preloader-logo] [data-logo-part="rib"]', {
    scaleY: 0,
    transformOrigin: 'bottom center',
    duration: 0.22,
    stagger: 0.02,
  })
    .from(
      '[data-preloader-logo] [data-logo-part="vel-spear"]',
      { x: -14, y: 14, autoAlpha: 0, duration: 0.24 },
      0.08,
    )
    .to(
      '[data-preloader-bar]',
      { scaleX: 1, duration: 0.32, ease: 'power2.inOut' },
      0.05,
    )
    .to(
      preloader,
      { yPercent: -100, duration: 0.38, ease: MOTION_TOKENS.easeInOut },
      0.38,
    );

  onHeroStart(0.4);
}
