import { prefersReducedMotion } from './tokens';

let scrollListenerBound = false;
let activeObserver: IntersectionObserver | null = null;
let drawerCleanup: (() => void) | null = null;

export function syncScrollChrome(): void {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const backToTop = document.getElementById('back-to-top');

  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

  if (header) {
    header.setAttribute('data-scrolled', scrollY > 48 ? 'true' : 'false');
  }

  if (progressBar) {
    progressBar.style.transform = `scaleX(${progress})`;
  }

  if (backToTop) {
    if (scrollY > 520) {
      backToTop.classList.remove('pointer-events-none', 'opacity-0', 'translate-y-4');
      backToTop.classList.add('opacity-100', 'translate-y-0');
    } else {
      backToTop.classList.add('pointer-events-none', 'opacity-0', 'translate-y-4');
      backToTop.classList.remove('opacity-100', 'translate-y-0');
    }
  }
}

export function initNavigation(): void {
  if (!scrollListenerBound) {
    window.addEventListener('scroll', syncScrollChrome, { passive: true });
    scrollListenerBound = true;
  }
  syncScrollChrome();

  const backToTop = document.getElementById('back-to-top');
  if (backToTop && !backToTop.dataset.bound) {
    backToTop.dataset.bound = 'true';
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  // Active section tracking on homepage
  activeObserver?.disconnect();
  activeObserver = null;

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
                link.setAttribute(
                  'data-active',
                  link.dataset.navLink === activeId ? 'true' : 'false',
                );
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
  drawerCleanup?.();
  drawerCleanup = null;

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

  const clearCloseTimer = () => {
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
  };

  const openDrawer = () => {
    clearCloseTimer();
    drawer.classList.remove('hidden');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(() => {
      backdrop?.classList.remove('opacity-0');
      panel?.classList.remove('translate-x-full');
    });
    closeBtn?.focus();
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
    if (restoreFocus) openBtn.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && !drawer.classList.contains('hidden')) {
      closeDrawer(true);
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
  };

  openBtn.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', onCloseClick);
  backdrop?.addEventListener('click', onBackdropClick);
  mobileLinks.forEach((link) => link.addEventListener('click', onLinkClick));
  document.addEventListener('keydown', onKeyDown);

  drawerCleanup = () => {
    clearCloseTimer();
    document.body.style.overflow = '';
    openBtn.removeEventListener('click', openDrawer);
    closeBtn?.removeEventListener('click', onCloseClick);
    backdrop?.removeEventListener('click', onBackdropClick);
    mobileLinks.forEach((link) => link.removeEventListener('click', onLinkClick));
    document.removeEventListener('keydown', onKeyDown);
  };
}

export function cleanupNavigation(): void {
  activeObserver?.disconnect();
  activeObserver = null;
  drawerCleanup?.();
  drawerCleanup = null;
}
