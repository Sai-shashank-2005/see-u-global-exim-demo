import { prefersReducedMotion } from './tokens';

let listenersBound = false;
let scrollRafId: number | null = null;
let cachedDocHeight = 0;
let lastProgress = -1;
let lastBackToTopVisible: boolean | null = null;

let activeObserver: IntersectionObserver | null = null;
let bodyResizeObserver: ResizeObserver | null = null;
let drawerCleanup: (() => void) | null = null;
let backToTopCleanup: (() => void) | null = null;

function updateCachedDocHeight(): void {
  cachedDocHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

function applyScrollChrome(): void {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const backToTop = document.getElementById('back-to-top');

  const scrollY = window.scrollY;
  const progress = cachedDocHeight > 0 ? Math.min(1, Math.max(0, scrollY / cachedDocHeight)) : 0;

  if (header) {
    const nextScrolled = scrollY > 48 ? 'true' : 'false';
    if (header.getAttribute('data-scrolled') !== nextScrolled) {
      header.setAttribute('data-scrolled', nextScrolled);
    }
  }

  if (progressBar && lastProgress !== progress) {
    lastProgress = progress;
    progressBar.style.transform = `scaleX(${progress})`;
  }

  if (backToTop) {
    const shouldShow = scrollY > 520;
    if (lastBackToTopVisible !== shouldShow) {
      lastBackToTopVisible = shouldShow;
      backToTop.classList.toggle('pointer-events-none', !shouldShow);
      backToTop.classList.toggle('opacity-0', !shouldShow);
      backToTop.classList.toggle('translate-y-4', !shouldShow);
      backToTop.classList.toggle('opacity-100', shouldShow);
      backToTop.classList.toggle('translate-y-0', shouldShow);
    }
  }
}

export function syncScrollChrome(): void {
  updateCachedDocHeight();
  applyScrollChrome();
}

function onWindowScroll(): void {
  if (scrollRafId !== null) return;
  scrollRafId = window.requestAnimationFrame(() => {
    scrollRafId = null;
    applyScrollChrome();
  });
}

function onWindowResize(): void {
  updateCachedDocHeight();
  onWindowScroll();
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const candidates = container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  );
  return Array.from(candidates).filter(
    (el) => el.tabIndex >= 0 && el.getClientRects().length > 0,
  );
}

export function initNavigation(): void {
  cleanupNavigation();

  updateCachedDocHeight();
  applyScrollChrome();

  if (!listenersBound) {
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('resize', onWindowResize, { passive: true });
    listenersBound = true;
  }

  if (typeof ResizeObserver !== 'undefined' && document.body) {
    bodyResizeObserver = new ResizeObserver(() => {
      updateCachedDocHeight();
      onWindowScroll();
    });
    bodyResizeObserver.observe(document.body);
  }

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    const onBackToTopClick = () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    };
    backToTop.addEventListener('click', onBackToTopClick);
    backToTopCleanup = () => {
      backToTop.removeEventListener('click', onBackToTopClick);
    };
  }

  // Active section tracking on homepage
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  if (navLinks.length) {
    const sections = navLinks
      .map((link) => {
        const id = link.dataset.navLink;
        return id ? document.getElementById(id) : null;
      })
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length) {
      activeObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const activeId = entry.target.id;
              for (const link of navLinks) {
                const nextActive = link.dataset.navLink === activeId ? 'true' : 'false';
                if (link.getAttribute('data-active') !== nextActive) {
                  link.setAttribute('data-active', nextActive);
                }
              }
            }
          }
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 },
      );

      for (const section of sections) {
        activeObserver.observe(section);
      }
    }
  }

  // Mobile navigation drawer (clean rebind per swap)
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const panel = document.getElementById('mobile-nav-panel');
  const mobileLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('[data-mobile-nav-link]'),
  );

  if (!openBtn || !drawer) return;

  let closeTimer: number | null = null;
  let previouslyFocused: HTMLElement | null = null;

  const clearCloseTimer = () => {
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
  };

  const openDrawer = () => {
    clearCloseTimer();
    previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : openBtn;
    drawer.classList.remove('hidden');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(() => {
      backdrop?.classList.remove('opacity-0');
      panel?.classList.remove('translate-x-full');
    });
    if (closeBtn) {
      closeBtn.focus();
    } else {
      const firstFocusable = getFocusableElements(panel ?? drawer)[0];
      firstFocusable?.focus();
    }
  };

  const closeDrawer = (restoreFocus = true) => {
    clearCloseTimer();
    backdrop?.classList.add('opacity-0');
    panel?.classList.add('translate-x-full');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (prefersReducedMotion()) {
      drawer.classList.add('hidden');
    } else {
      closeTimer = window.setTimeout(() => {
        closeTimer = null;
        drawer.classList.add('hidden');
      }, 260);
    }
    if (restoreFocus) {
      const target =
        previouslyFocused && previouslyFocused.isConnected ? previouslyFocused : openBtn;
      target.focus();
    }
    previouslyFocused = null;
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (drawer.classList.contains('hidden')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeDrawer(true);
      return;
    }

    if (e.key === 'Tab') {
      const container = panel ?? drawer;
      const focusables = getFocusableElements(container);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) {
        e.preventDefault();
        return;
      }

      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !container.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !container.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const onBackdropClick = () => closeDrawer(true);
  const onCloseClick = () => closeDrawer(true);
  const onLinkClick = () => {
    clearCloseTimer();
    drawer.classList.add('hidden');
    backdrop?.classList.add('opacity-0');
    panel?.classList.add('translate-x-full');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    previouslyFocused = null;
  };

  openBtn.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', onCloseClick);
  backdrop?.addEventListener('click', onBackdropClick);
  mobileLinks.forEach((link) => link.addEventListener('click', onLinkClick));
  document.addEventListener('keydown', onKeyDown);

  drawerCleanup = () => {
    clearCloseTimer();
    previouslyFocused = null;
    document.body.style.overflow = '';
    openBtn.removeEventListener('click', openDrawer);
    closeBtn?.removeEventListener('click', onCloseClick);
    backdrop?.removeEventListener('click', onBackdropClick);
    mobileLinks.forEach((link) => link.removeEventListener('click', onLinkClick));
    document.removeEventListener('keydown', onKeyDown);
  };
}

export function cleanupNavigation(): void {
  if (scrollRafId !== null) {
    window.cancelAnimationFrame(scrollRafId);
    scrollRafId = null;
  }

  if (listenersBound) {
    window.removeEventListener('scroll', onWindowScroll);
    window.removeEventListener('resize', onWindowResize);
    listenersBound = false;
  }

  bodyResizeObserver?.disconnect();
  bodyResizeObserver = null;

  activeObserver?.disconnect();
  activeObserver = null;

  backToTopCleanup?.();
  backToTopCleanup = null;

  drawerCleanup?.();
  drawerCleanup = null;

  lastProgress = -1;
  lastBackToTopVisible = null;
  cachedDocHeight = 0;
}
