import { ScrollTrigger, prefersReducedMotion } from './tokens';
import { runInitialPreloader, cleanupPreloader } from './preloader';
import { revealDestinationFromOverlay } from './transitions';
import { initNavigation, cleanupNavigation, syncScrollChrome } from './navigation';
import { initMicroInteractions, cleanupMicroInteractions } from './microinteractions';
import {
  playHeroEntrance,
  playDetailHeroEntrance,
  initSectionAnimations,
  cleanupSectionAnimations,
  hasScrollTriggerTargets,
} from './sections';
import { initInteractiveModules, cleanupInteractiveModules } from './interactive';

interface TransitionBeforeSwapEvent extends Event {
  newDocument?: Document;
  viewTransition?: {
    ready?: Promise<void>;
    finished?: Promise<void>;
    skipTransition?: () => void;
  };
}

declare global {
  interface Window {
    __seeuLifecycleBound?: boolean;
  }
}

let isFirstBoot = true;

function applyRootStateClasses(targetRoot: HTMLElement, skipPreloader: boolean): void {
  targetRoot.classList.add('seeu-js');

  const reduced = prefersReducedMotion();
  if (reduced) {
    targetRoot.classList.add('seeu-reduced-motion');
  } else {
    targetRoot.classList.remove('seeu-reduced-motion');
  }

  if (skipPreloader || reduced) {
    targetRoot.classList.add('seeu-skip-preloader', 'seeu-preloader-ready');
  }
}

function ensurePreloaderSynced(isInitialBoot = false): void {
  const root = document.documentElement;
  let seen = false;
  try {
    seen = sessionStorage.getItem('seeu_intro_seen') === '1';
  } catch {
    seen = false;
  }

  const shouldSkip = !isInitialBoot || seen || prefersReducedMotion();
  applyRootStateClasses(root, shouldSkip);

  const preloader = document.getElementById('seeu-preloader');
  if (shouldSkip && preloader) {
    preloader.style.pointerEvents = 'none';
    preloader.style.display = 'none';
  }
}

function mountPageFeatures(): void {
  const wasFirstBoot = isFirstBoot;
  try {
    isFirstBoot = false;
    document.documentElement.classList.remove('seeu-swapping');
    ensurePreloaderSynced(wasFirstBoot);
    initNavigation();
    initInteractiveModules();
    initMicroInteractions();
    const hasTriggers = initSectionAnimations();

    if (wasFirstBoot) {
      runInitialPreloader((heroDelay) => {
        playHeroEntrance(heroDelay);
        playDetailHeroEntrance(heroDelay);
      });
    } else {
      revealDestinationFromOverlay(() => {
        playHeroEntrance(0);
        playDetailHeroEntrance(0);
      });
      if (hasTriggers) {
        window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      }
    }
  } finally {
    isFirstBoot = false;
    document.documentElement.classList.remove('seeu-swapping');
  }
}

function unmountPageFeatures(): void {
  cleanupPreloader();
  cleanupNavigation();
  cleanupInteractiveModules();
  cleanupMicroInteractions();
  cleanupSectionAnimations();
  document.documentElement.classList.remove('seeu-hero-ready', 'seeu-detail-ready');
}

function handleBeforeSwap(event: Event): void {
  const swapEvent = event as TransitionBeforeSwapEvent;
  swapEvent.viewTransition?.ready?.catch(() => {});
  swapEvent.viewTransition?.finished?.catch(() => {});
  swapEvent.viewTransition?.skipTransition?.();

  // Stamp root classes onto both current and incoming <html> before swapRootAttributes runs,
  // preventing #seeu-preloader or hero FOUC from ever flashing during DOM replacement.
  applyRootStateClasses(document.documentElement, true);
  document.documentElement.classList.add('seeu-swapping');

  if (swapEvent.newDocument?.documentElement) {
    applyRootStateClasses(swapEvent.newDocument.documentElement, true);
    swapEvent.newDocument.documentElement.classList.add('seeu-swapping');
  }

  unmountPageFeatures();
}

if (!window.__seeuLifecycleBound) {
  window.__seeuLifecycleBound = true;

  document.addEventListener('astro:before-swap', handleBeforeSwap);
  document.addEventListener('astro:after-swap', () => {
    ensurePreloaderSynced(false);
    // Sync header transparent/solid state synchronously before paint
    syncScrollChrome();
  });
  document.addEventListener('astro:page-load', mountPageFeatures);
  window.addEventListener('load', () => {
    if (hasScrollTriggerTargets()) {
      ScrollTrigger.refresh();
    }
  });
}
