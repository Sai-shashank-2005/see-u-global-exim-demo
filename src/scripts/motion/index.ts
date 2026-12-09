import { ScrollTrigger } from './tokens';
import { runInitialPreloader, cleanupPreloader } from './preloader';
import {
  wrapClientRouterPreparation,
  revealDestinationFromOverlay,
} from './transitions';
import { initNavigation, cleanupNavigation, syncScrollChrome } from './navigation';
import { initMicroInteractions, cleanupMicroInteractions } from './microinteractions';
import {
  playHeroEntrance,
  initSectionAnimations,
  cleanupSectionAnimations,
} from './sections';
import { initInteractiveModules } from './interactive';

declare global {
  interface Window {
    __seeuLifecycleBound?: boolean;
  }
}

let isFirstBoot = true;

function ensurePreloaderSynced(): void {
  const preloader = document.getElementById('seeu-preloader');
  let seen = false;
  try {
    seen = sessionStorage.getItem('seeu_intro_seen') === '1';
  } catch {
    seen = false;
  }

  if (!isFirstBoot || seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('seeu-skip-preloader');
    if (preloader) {
      preloader.style.pointerEvents = 'none';
      preloader.style.display = 'none';
    }
  }
}

function mountPageFeatures(): void {
  ensurePreloaderSynced();
  initNavigation();
  initInteractiveModules();
  initMicroInteractions();
  initSectionAnimations();

  if (isFirstBoot) {
    isFirstBoot = false;
    runInitialPreloader((heroDelay) => {
      playHeroEntrance(heroDelay);
    });
  } else {
    revealDestinationFromOverlay();
    playHeroEntrance(0.1);
    ScrollTrigger.refresh();
  }
}

function unmountPageFeatures(): void {
  cleanupPreloader();
  cleanupNavigation();
  cleanupMicroInteractions();
  cleanupSectionAnimations();
}

if (!window.__seeuLifecycleBound) {
  window.__seeuLifecycleBound = true;

  document.addEventListener('astro:before-preparation', wrapClientRouterPreparation);
  document.addEventListener('astro:before-swap', unmountPageFeatures);
  document.addEventListener('astro:after-swap', () => {
    ensurePreloaderSynced();
    syncScrollChrome();
  });
  document.addEventListener('astro:page-load', mountPageFeatures);
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
