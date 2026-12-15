import { gsap, ScrollTrigger, MOTION_TOKENS, prefersReducedMotion } from './tokens';
import { ProgressController } from './progress';

const SESSION_KEY = 'seeu_intro_seen';
const PRELOADER_FAILSAFE_MS = 4200;
const OPTIONAL_RESOURCE_TIMEOUT_MS = 2800;

let activeRunId = 0;
let preloaderTl: gsap.core.Timeline | null = null;
let failsafeTimer: number | null = null;
const progress = new ProgressController('[data-preloader-percent]');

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
  const percent = preloader.querySelector<HTMLElement>('[data-preloader-percent]');
  if (logo) {
    gsap.killTweensOf(logo);
    gsap.set(logo, { clearProps: 'transform,opacity,visibility,clipPath' });
  }
  if (percent) {
    gsap.killTweensOf(percent);
    gsap.set(percent, { clearProps: 'transform,opacity,visibility' });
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
    const timer = window.setTimeout(resolve, 1400);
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

async function waitForCriticalMediaAndLoad(): Promise<void> {
  const heroImg = document.querySelector<HTMLImageElement>('#home img');

  const imgPromise = new Promise<void>((resolve) => {
    if (!heroImg || (heroImg.complete && heroImg.naturalWidth > 0)) {
      resolve();
      return;
    }
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      heroImg.removeEventListener('load', done);
      heroImg.removeEventListener('error', done);
      resolve();
    };
    heroImg.addEventListener('load', done, { once: true });
    heroImg.addEventListener('error', done, { once: true });
    window.setTimeout(done, OPTIONAL_RESOURCE_TIMEOUT_MS);
  });

  const loadPromise = new Promise<void>((resolve) => {
    if (document.readyState === 'complete') {
      resolve();
      return;
    }
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      window.removeEventListener('load', done);
      resolve();
    };
    window.addEventListener('load', done, { once: true });
    window.setTimeout(done, OPTIONAL_RESOURCE_TIMEOUT_MS);
  });

  await Promise.all([imgPromise, loadPromise]);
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
  const percent = preloader.querySelector<HTMLElement>('[data-preloader-percent]');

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

  // Synchronously lock pre-reveal transform, clip-path, and opacity before lifting FOUC suppression
  gsap.set(preloader, { y: 0, yPercent: 0, autoAlpha: 1, pointerEvents: 'auto' });
  if (logo) {
    gsap.set(logo, {
      autoAlpha: 0,
      scale: 0.91,
      y: 14,
      clipPath: 'inset(0% 100% 0% 0%)',
      transformOrigin: 'center center',
    });
  }
  if (percent) {
    gsap.set(percent, { autoAlpha: 0, y: 8 });
  }
  document.documentElement.classList.add('seeu-preloader-ready');

  // Stage 1-2: Noticeable, refined original-logo entrance + percentage appearance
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
            duration: 0.86,
            ease: 'power3.inOut',
          },
          0.06,
        )
        .to(
          logo,
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.92,
            ease: 'power3.out',
          },
          0.06,
        );
    }

    if (percent) {
      entranceTl.to(
        percent,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.42,
          ease: 'power2.out',
        },
        0.18,
      );
    }

    // Milestone 1: Entrance & motion system initialized
    progress.setTarget(18, 0.26, 'power2.out');
  });

  // Stage 3: Real application loading milestones
  const readinessPromise = (async () => {
    await waitForDomInteractive();
    if (activeRunId !== runId) return;
    progress.setTarget(42, 0.36, 'power2.out');

    await waitForFontsReady();
    if (activeRunId !== runId) return;
    progress.setTarget(66, 0.42, 'power2.out');

    await waitForCriticalMediaAndLoad();
    if (activeRunId !== runId) return;
    progress.setTarget(86, 0.46, 'power2.out');
  })();

  // Stage 4-5: Hit 100% strictly when BOTH logo entrance and page readiness settle, then exit cleanly
  Promise.all([entrancePromise, readinessPromise]).then(async () => {
    if (activeRunId !== runId) return;
    await progress.complete(0.26);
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

    // Brief poised 100% hold (0.14s), then gentle fade/lift into the page
    if (logo) {
      exitTl.to(
        logo,
        {
          autoAlpha: 0,
          scale: 0.975,
          y: -12,
          duration: 0.4,
          ease: 'power2.inOut',
        },
        0.14,
      );
    }
    if (percent) {
      exitTl.to(
        percent,
        {
          autoAlpha: 0,
          y: -8,
          duration: 0.28,
          ease: 'power2.inOut',
        },
        0.14,
      );
    }

    exitTl
      .set(preloader, { pointerEvents: 'none' }, 0.2)
      .to(
        preloader,
        {
          y: 0,
          yPercent: -100,
          duration: 0.64,
          ease: MOTION_TOKENS.easeInOut,
        },
        0.2,
      )
      .call(
        () => {
          if (activeRunId === runId) {
            onHeroStart(0);
          }
        },
        [],
        0.4,
      );
  });
}
