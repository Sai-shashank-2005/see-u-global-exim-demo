import { ScrollTrigger, prefersReducedMotion } from './tokens';
import { runInitialPreloader, cleanupPreloader } from './preloader';
import {
  wrapClientRouterPreparation,
  revealDestinationFromOverlay,
} from './transitions';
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

declare global {
  interface Window {
    __seeuLifecycleBound?: boolean;
  }
}

let isFirstBoot = true;

function ensurePreloaderSynced(isInitialBoot = false): void {
  const root = document.documentElement;
  root.classList.add('seeu-js');

  const preloader = document.getElementById('seeu-preloader');
  let seen = false;
  try {
    seen = sessionStorage.getItem('seeu_intro_seen') === '1';
  } catch {
    seen = false;
  }

  const reduced = prefersReducedMotion();
  if (reduced) {
    root.classList.add('seeu-reduced-motion');
  } else {
    root.classList.remove('seeu-reduced-motion');
  }

  if (!isInitialBoot || seen || reduced) {
    root.classList.add('seeu-skip-preloader', 'seeu-preloader-ready');
    if (preloader) {
      preloader.style.pointerEvents = 'none';
      preloader.style.display = 'none';
    }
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

function handleBeforeSwap(): void {
  document.documentElement.classList.add('seeu-swapping');
  unmountPageFeatures();
}

if (!window.__seeuLifecycleBound) {
  window.__seeuLifecycleBound = true;

  document.addEventListener('astro:before-preparation', wrapClientRouterPreparation);
  document.addEventListener('astro:before-swap', handleBeforeSwap);
  document.addEventListener('astro:after-swap', () => {
    ensurePreloaderSynced(false);
    window.requestAnimationFrame(() => {
      syncScrollChrome();
    });
  });
  document.addEventListener('astro:page-load', mountPageFeatures);
  window.addEventListener('load', () => {
    if (hasScrollTriggerTargets()) {
      ScrollTrigger.refresh();
    }
  });
}
