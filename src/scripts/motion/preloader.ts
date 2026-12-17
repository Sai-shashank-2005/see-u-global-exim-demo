import { gsap, ScrollTrigger, MOTION_TOKENS, prefersReducedMotion } from './tokens';
import { ProgressController } from './progress';

const SESSION_KEY = 'seeu_intro_seen';
const PRELOADER_FAILSAFE_MS = 1500;
const FONTS_TIMEOUT_MS = 250;

let activeRunId = 0;
let preloaderTl: gsap.core.Timeline | null = null;
let failsafeTimer: number | null = null;
const progress = new ProgressController('[data-preloader-percent]', '[data-preloader-bar-fill]');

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
  progress.destroy();
  const logo = preloader.querySelector<HTMLElement>('[data-preloader-logo]');
  const progressWrap = preloader.querySelector<HTMLElement>('[data-preloader-progress]');
  if (logo) {
    gsap.killTweensOf(logo);
    gsap.set(logo, { clearProps: 'transform,opacity,visibility,clipPath' });
  }
  if (progressWrap) {
    gsap.killTweensOf(progressWrap);
    gsap.set(progressWrap, { clearProps: 'transform,opacity,visibility' });
  }
  gsap.killTweensOf(preloader);
  preloader.style.pointerEvents = 'none';
  preloader.style.display = 'none';
  markSessionSeen();
}

function waitForDomInteractive(): Promise<void> {
  if (document.readyState !== 'loading') return Promise.resolve();
  return new Promise((resolve) => {
    document.addEventListener('DOMContentLoaded', () => resolve(), { once: true });
  });
}

function waitForFontsReady(): Promise<void> {
  if (typeof document.fonts?.ready?.then !== 'function') {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const timer = window.setTimeout(resolve, FONTS_TIMEOUT_MS);
    document.fonts.ready.then(
      () => {
        window.clearTimeout(timer);
        resolve();
      },
      () => {
        window.clearTimeout(timer);
        resolve();
      },
    );
  });
}

export function cleanupPreloader(): void {
  activeRunId += 1;
  clearPreloaderTimers();
  preloaderTl?.kill();
  preloaderTl = null;
  progress.destroy();
  document.documentElement.classList.add('seeu-preloader-ready');

  const preloader = document.getElementById('seeu-preloader');
  if (preloader && window.getComputedStyle(preloader).display !== 'none') {
    markPreloaderComplete(preloader);
  }
}

export function runInitialPreloader(onHeroStart: (delaySeconds: number) => void): void {
  activeRunId += 1;
  const runId = activeRunId;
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
  const progressWrap = preloader.querySelector<HTMLElement>('[data-preloader-progress]');

  const refreshIfNeeded = () => {
    if (ScrollTrigger.getAll().length > 0) {
      ScrollTrigger.refresh();
    }
  };

  failsafeTimer = window.setTimeout(() => {
    if (activeRunId !== runId) return;
    failsafeTimer = null;
    preloaderTl?.kill();
    preloaderTl = null;
    markPreloaderComplete(preloader);
    onHeroStart(0);
    refreshIfNeeded();
  }, PRELOADER_FAILSAFE_MS);

  progress.reset();

  gsap.set(preloader, { y: 0, yPercent: 0, autoAlpha: 1, pointerEvents: 'auto' });
  if (logo) {
    gsap.set(logo, {
      autoAlpha: 0,
      scale: 0.94,
      y: 10,
      clipPath: 'inset(0% 100% 0% 0%)',
      transformOrigin: 'center center',
    });
  }
  if (progressWrap) {
    gsap.set(progressWrap, { autoAlpha: 0, y: 6 });
  }
  document.documentElement.classList.add('seeu-preloader-ready');

  const entrancePromise = new Promise<void>((resolve) => {
    const entranceTl = gsap.timeline({
      onComplete: () => {
        if (logo) gsap.set(logo, { clearProps: 'clipPath' });
        if (activeRunId === runId) {
          preloaderTl = null;
        }
        resolve();
      },
    });
    preloaderTl = entranceTl;

    if (logo) {
      entranceTl
        .to(
          logo,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.44,
            ease: 'power3.inOut',
          },
          0.02,
        )
        .to(
          logo,
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.46,
            ease: 'power3.out',
          },
          0.02,
        );
    }

    if (progressWrap) {
      entranceTl.to(
        progressWrap,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.24,
          ease: 'power2.out',
        },
        0.06,
      );
    }

    progress.setTarget(45, 0.24, 'power2.out');
  });

  const readinessPromise = (async () => {
    await waitForDomInteractive();
    if (activeRunId !== runId) return;
    progress.setTarget(72, 0.2, 'power2.out');

    await waitForFontsReady();
    if (activeRunId !== runId) return;
    progress.setTarget(88, 0.16, 'power2.out');
  })();

  Promise.all([entrancePromise, readinessPromise]).then(async () => {
    if (activeRunId !== runId) return;
    await progress.complete(0.16);
    if (activeRunId !== runId) return;

    const exitTl = gsap.timeline({
      onComplete: () => {
        if (activeRunId !== runId) return;
        clearPreloaderTimers();
        preloaderTl = null;
        markPreloaderComplete(preloader);
        refreshIfNeeded();
      },
    });
    preloaderTl = exitTl;

    if (logo) {
      exitTl.to(
        logo,
        {
          autoAlpha: 0,
          scale: 0.98,
          y: -10,
          duration: 0.24,
          ease: 'power2.inOut',
        },
        0.06,
      );
    }
    if (progressWrap) {
      exitTl.to(
        progressWrap,
        {
          autoAlpha: 0,
          y: -6,
          duration: 0.18,
          ease: 'power2.inOut',
        },
        0.06,
      );
    }

    exitTl
      .set(preloader, { pointerEvents: 'none' }, 0.1)
      .to(
        preloader,
        {
          y: 0,
          yPercent: -100,
          duration: 0.38,
          ease: MOTION_TOKENS.easeInOut,
        },
        0.1,
      )
      .call(
        () => {
          if (activeRunId === runId) {
            onHeroStart(0);
          }
        },
        [],
        0.2,
      );
  });
}
