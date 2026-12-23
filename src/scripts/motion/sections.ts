import { gsap, ScrollTrigger, MOTION_TOKENS, prefersReducedMotion } from './tokens';

let mm: gsap.MatchMedia | null = null;
let heroMm: gsap.MatchMedia | null = null;
let detailMm: gsap.MatchMedia | null = null;

const SCROLL_TARGET_SELECTOR = [
  '[data-hero-parallax]',
  '[data-reveal-trust]',
  '[data-reveal-credential]',
  '[data-reveal-curtain]',
  '[data-reveal-about-text]',
  '[data-reveal-about-card]',
  '[data-reveal-product]',
  '[data-reveal-value-strip]',
  '[data-reveal-value-card]',
  '[data-reveal-capability-item]',
  '[data-process-timeline]',
  '[data-reveal-map]',
  '[data-reveal-contact-form]',
].join(', ');

export function hasScrollTriggerTargets(): boolean {
  return document.querySelector(SCROLL_TARGET_SELECTOR) !== null;
}

export function playHeroEntrance(delay = 0): void {
  heroMm?.revert();
  heroMm = null;

  if (!document.getElementById('home')) return;

  if (prefersReducedMotion()) {
    document.documentElement.classList.add('seeu-reduced-motion', 'seeu-hero-ready');
    return;
  }

  heroMm = gsap.matchMedia();
  heroMm.add(
    {
      animate: '(prefers-reduced-motion: no-preference)',
      reduceMotion: MOTION_TOKENS.queries.reduceMotion,
    },
    (context) => {
      if (context.conditions?.reduceMotion) {
        document.documentElement.classList.add('seeu-reduced-motion', 'seeu-hero-ready');
        return;
      }

      const tl = gsap.timeline({
        delay,
        defaults: { ease: MOTION_TOKENS.easeOut },
      });

      tl.fromTo(
        '[data-hero-media] img',
        { scale: 1.06 },
        { scale: 1, duration: 1.25, ease: 'power2.out', clearProps: 'transform' },
        0,
      )
        .fromTo(
          '[data-hero-eyebrow]',
          { y: 14, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            immediateRender: true,
            clearProps: 'opacity,visibility,transform',
          },
          0.04,
        )
        .fromTo(
          '.hero-line',
          { yPercent: 105, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.11,
            immediateRender: true,
            clearProps: 'opacity,visibility,transform',
          },
          0.1,
        )
        .fromTo(
          '[data-hero-rule]',
          { scaleX: 0, autoAlpha: 0 },
          {
            scaleX: 1,
            autoAlpha: 1,
            duration: 0.6,
            immediateRender: true,
            clearProps: 'opacity,visibility,transform',
          },
          0.3,
        )
        .fromTo(
          '[data-hero-copy]',
          { y: 16, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            immediateRender: true,
            clearProps: 'opacity,visibility,transform',
          },
          0.34,
        )
        .fromTo(
          '[data-hero-actions]',
          { y: 14, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.6,
            immediateRender: true,
            clearProps: 'opacity,visibility,transform',
          },
          0.42,
        )
        .fromTo(
          '[data-hero-panel]',
          { x: 20, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.7,
            immediateRender: true,
            clearProps: 'opacity,visibility,transform',
          },
          0.38,
        );

      document.documentElement.classList.add('seeu-hero-ready');
    },
  );
}

export function playDetailHeroEntrance(delay = 0): void {
  detailMm?.revert();
  detailMm = null;

  if (!document.querySelector('[data-detail-hero]')) return;

  if (prefersReducedMotion()) {
    document.documentElement.classList.add('seeu-reduced-motion', 'seeu-detail-ready');
    return;
  }

  detailMm = gsap.matchMedia();
  detailMm.add(
    {
      animate: '(prefers-reduced-motion: no-preference)',
      reduceMotion: MOTION_TOKENS.queries.reduceMotion,
    },
    (context) => {
      if (context.conditions?.reduceMotion) {
        document.documentElement.classList.add('seeu-reduced-motion', 'seeu-detail-ready');
        return;
      }

      gsap.fromTo(
        '[data-detail-hero] > *',
        { y: 6 },
        {
          y: 0,
          delay,
          duration: 0.18,
          stagger: 0.025,
          ease: MOTION_TOKENS.easeOut,
          force3D: true,
          immediateRender: false,
          clearProps: 'transform',
        },
      );

      document.documentElement.classList.add('seeu-detail-ready');
    },
  );
}

function cleanupScrollTriggersOnly(): void {
  mm?.revert();
  mm = null;
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

export function initSectionAnimations(): boolean {
  cleanupScrollTriggersOnly();

  if (prefersReducedMotion()) {
    document.documentElement.classList.add('seeu-reduced-motion');
    return false;
  }

  if (!hasScrollTriggerTargets()) {
    return false;
  }

  mm = gsap.matchMedia();

  // Non-breakpoint scroll reveals (never re-trigger on 1024px resize)
  mm.add(
    {
      animate: '(prefers-reduced-motion: no-preference)',
      reduceMotion: MOTION_TOKENS.queries.reduceMotion,
    },
    (context) => {
      if (context.conditions?.reduceMotion) return;

      // Trust strip & export credential cards sequential reveal
      if (document.querySelector('[data-reveal-trust]')) {
        gsap.fromTo(
          '[data-reveal-trust]',
          { y: 14 },
          {
            y: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: MOTION_TOKENS.easeOut,
            immediateRender: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '#trust-strip',
              start: 'top 90%',
              once: true,
            },
          },
        );
      }

      if (document.querySelector('[data-reveal-credential]')) {
        gsap.fromTo(
          '[data-reveal-credential]',
          { y: 18 },
          {
            y: 0,
            duration: 0.58,
            stagger: 0.07,
            ease: MOTION_TOKENS.easeOut,
            immediateRender: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '[data-reveal-credential]',
              start: 'top 86%',
              once: true,
            },
          },
        );
      }

      // GPU-composited curtain reveals (skip hidden elements such as mobile-hidden images)
      gsap.utils.toArray<HTMLElement>('[data-reveal-curtain]').forEach((curtain) => {
        if (curtain.offsetParent === null) return;
        const overlay = curtain.querySelector<HTMLElement>('[data-reveal-curtain-overlay]');
        const img = curtain.querySelector<HTMLElement>('img');

        if (overlay) {
          const curtainTl = gsap.timeline({
            scrollTrigger: {
              trigger: curtain,
              start: 'top 84%',
              once: true,
            },
          });

          curtainTl.fromTo(
            overlay,
            { scaleX: 1 },
            {
              scaleX: 0,
              transformOrigin: 'right center',
              duration: MOTION_TOKENS.duration.curtain,
              ease: MOTION_TOKENS.easeInOut,
              immediateRender: true,
              onComplete: () => {
                overlay.style.display = 'none';
              },
            },
            0,
          );

          if (img) {
            curtainTl.fromTo(
              img,
              { scale: 1.06 },
              {
                scale: 1,
                duration: MOTION_TOKENS.duration.curtain,
                ease: MOTION_TOKENS.easeOut,
                immediateRender: true,
                clearProps: 'transform',
              },
              0,
            );
          }
        } else {
          gsap.fromTo(
            curtain,
            { y: 16 },
            {
              y: 0,
              duration: MOTION_TOKENS.duration.reveal,
              ease: MOTION_TOKENS.easeOut,
              immediateRender: true,
              clearProps: 'transform',
              scrollTrigger: {
                trigger: curtain,
                start: 'top 84%',
                once: true,
              },
            },
          );
        }
      });

      // Products showcase staggered cards
      if (document.querySelector('[data-reveal-product]')) {
        gsap.fromTo(
          '[data-reveal-product]',
          { y: 20 },
          {
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: MOTION_TOKENS.easeOut,
            immediateRender: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '#products',
              start: 'top 82%',
              once: true,
            },
          },
        );
      }

      // Our Values strip & 4 pillar cards staggered reveal
      if (document.querySelector('[data-reveal-value-strip]')) {
        gsap.fromTo(
          '[data-reveal-value-strip]',
          { y: 16 },
          {
            y: 0,
            duration: 0.55,
            ease: MOTION_TOKENS.easeOut,
            immediateRender: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '#values',
              start: 'top 84%',
              once: true,
            },
          },
        );
      }

      if (document.querySelector('[data-reveal-value-card]')) {
        gsap.fromTo(
          '[data-reveal-value-card]',
          { y: 22 },
          {
            y: 0,
            duration: 0.62,
            stagger: 0.09,
            ease: MOTION_TOKENS.easeOut,
            immediateRender: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '[data-reveal-value-card]',
              start: 'top 84%',
              once: true,
            },
          },
        );
      }

      // Process timeline vertical progress rail & step reveal
      if (document.querySelector('[data-process-timeline]')) {
        if (document.querySelector('[data-process-rail]')) {
          gsap.fromTo(
            '[data-process-rail]',
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: '[data-process-timeline]',
                start: 'top 76%',
                end: 'bottom 58%',
                scrub: 0.45,
              },
            },
          );
        }

        gsap.fromTo(
          '[data-process-step]',
          { y: 18 },
          {
            y: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: MOTION_TOKENS.easeOut,
            immediateRender: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '[data-process-timeline]',
              start: 'top 84%',
              once: true,
            },
          },
        );
      }

      // Global reach map reveal
      if (document.querySelector('[data-reveal-map]')) {
        gsap.fromTo(
          '[data-reveal-map]',
          { y: 20 },
          {
            y: 0,
            duration: 0.7,
            ease: MOTION_TOKENS.easeOut,
            immediateRender: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '#global-reach',
              start: 'top 82%',
              once: true,
            },
          },
        );
      }
    },
  );

  // Responsive breakpoint scroll animations
  mm.add(
    {
      isDesktop: MOTION_TOKENS.queries.desktop,
      isMobile: MOTION_TOKENS.queries.mobile,
      reduceMotion: MOTION_TOKENS.queries.reduceMotion,
    },
    (context) => {
      if (context.conditions?.reduceMotion) return;
      const isDesktop = context.conditions?.isDesktop ?? false;
      const shift = isDesktop ? 24 : 16;

      // Hero subtle scroll parallax (desktop only for clean mobile performance)
      if (isDesktop && document.querySelector('[data-hero-parallax]')) {
        gsap.to('[data-hero-parallax]', {
          yPercent: 7,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }

      // About text & governance plaque
      if (document.querySelector('[data-reveal-about-text]')) {
        gsap.fromTo(
          '[data-reveal-about-text] > *',
          { y: shift },
          {
            y: 0,
            duration: 0.6,
            stagger: 0.07,
            ease: MOTION_TOKENS.easeOut,
            immediateRender: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '#about',
              start: 'top 82%',
              once: true,
            },
          },
        );

        if (document.querySelector('[data-reveal-about-card]')) {
          gsap.fromTo(
            '[data-reveal-about-card]',
            { y: shift },
            {
              y: 0,
              duration: 0.65,
              ease: MOTION_TOKENS.easeOut,
              immediateRender: true,
              clearProps: 'transform',
              scrollTrigger: {
                trigger: '#about',
                start: 'top 68%',
                once: true,
              },
            },
          );
        }
      }

      // Capabilities layered slide-in
      if (document.querySelector('[data-reveal-capability-item]')) {
        gsap.fromTo(
          '[data-reveal-capability-item]',
          {
            x: isDesktop ? 22 : 0,
            y: isDesktop ? 0 : 16,
          },
          {
            x: 0,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: MOTION_TOKENS.easeOut,
            immediateRender: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '#capabilities',
              start: 'top 80%',
              once: true,
            },
          },
        );
      }

      // Contact split reveal
      if (document.querySelector('[data-reveal-contact-form]')) {
        gsap.fromTo(
          '[data-reveal-contact-info]',
          {
            x: isDesktop ? -16 : 0,
            y: isDesktop ? 0 : 16,
          },
          {
            x: 0,
            y: 0,
            duration: 0.65,
            ease: MOTION_TOKENS.easeOut,
            immediateRender: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '#contact',
              start: 'top 84%',
              once: true,
            },
          },
        );

        gsap.fromTo(
          '[data-reveal-contact-form]',
          {
            x: isDesktop ? 16 : 0,
            y: isDesktop ? 0 : 16,
          },
          {
            x: 0,
            y: 0,
            duration: 0.65,
            ease: MOTION_TOKENS.easeOut,
            immediateRender: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '#contact',
              start: 'top 84%',
              once: true,
            },
          },
        );
      }
    },
  );

  return true;
}

export function cleanupSectionAnimations(): void {
  heroMm?.revert();
  heroMm = null;
  detailMm?.revert();
  detailMm = null;
  cleanupScrollTriggersOnly();
}
