import { gsap, ScrollTrigger, MOTION_TOKENS, prefersReducedMotion } from './tokens';

let mm: gsap.MatchMedia | null = null;
let heroTl: gsap.core.Timeline | null = null;

export function playHeroEntrance(delay = 0): void {
  heroTl?.kill();
  heroTl = null;

  if (prefersReducedMotion() || !document.getElementById('home')) return;

  heroTl = gsap.timeline({
    delay,
    defaults: { ease: MOTION_TOKENS.easeOut },
    onComplete: () => {
      heroTl = null;
    },
  });

  heroTl
    .from(
      '[data-hero-media] picture, [data-hero-media] img',
      {
        scale: 1.06,
        duration: 1.25,
        ease: 'power2.out',
      },
      0,
    )
    .from('[data-hero-eyebrow]', { y: 14, autoAlpha: 0, duration: 0.55 }, 0.04)
    .from('.hero-line', { yPercent: 105, duration: 0.8, stagger: 0.11 }, 0.1)
    .from('[data-hero-rule]', { scaleX: 0, duration: 0.6 }, 0.3)
    .from('[data-hero-copy]', { y: 16, autoAlpha: 0, duration: 0.65 }, 0.34)
    .from('[data-hero-actions]', { y: 14, autoAlpha: 0, duration: 0.6 }, 0.42)
    .from('[data-hero-panel]', { x: 20, autoAlpha: 0, duration: 0.7 }, 0.38);
}

export function initSectionAnimations(): void {
  cleanupSectionAnimations();

  if (prefersReducedMotion()) return;

  mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: MOTION_TOKENS.queries.desktop,
      isMobile: MOTION_TOKENS.queries.mobile,
      reduceMotion: MOTION_TOKENS.queries.reduceMotion,
    },
    (context) => {
      if (context.conditions?.reduceMotion) return;
      const isDesktop = context.conditions?.isDesktop ?? false;
      const shift = isDesktop ? 26 : 16;

      // Hero subtle scroll parallax (desktop only for clean mobile performance)
      if (isDesktop && document.querySelector('[data-hero-parallax]')) {
        gsap.to('[data-hero-parallax]', {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Trust strip sequential reveal
      if (document.querySelector('[data-reveal-trust]')) {
        gsap.from('[data-reveal-trust]', {
          y: 18,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: MOTION_TOKENS.easeOut,
          immediateRender: false,
          scrollTrigger: {
            trigger: '#trust-strip',
            start: 'top 88%',
            once: true,
          },
        });
      }

      // Reusable clip-path image curtain reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal-curtain]').forEach((curtain) => {
        gsap.from(curtain, {
          clipPath: 'inset(0 100% 0 0)',
          duration: MOTION_TOKENS.duration.curtain,
          ease: MOTION_TOKENS.easeInOut,
          immediateRender: false,
          scrollTrigger: {
            trigger: curtain,
            start: 'top 84%',
            once: true,
          },
        });
      });

      // About text & governance plaque
      if (document.querySelector('[data-reveal-about-text]')) {
        gsap.from('[data-reveal-about-text] > *', {
          y: shift,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: MOTION_TOKENS.easeOut,
          immediateRender: false,
          scrollTrigger: {
            trigger: '#about',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('[data-reveal-about-card]', {
          y: shift,
          autoAlpha: 0,
          duration: 0.65,
          ease: MOTION_TOKENS.easeOut,
          immediateRender: false,
          scrollTrigger: {
            trigger: '#about',
            start: 'top 68%',
            once: true,
          },
        });
      }

      // Products showcase staggered cards
      if (document.querySelector('[data-reveal-product]')) {
        gsap.from('[data-reveal-product]', {
          y: shift,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: MOTION_TOKENS.easeOut,
          immediateRender: false,
          scrollTrigger: {
            trigger: '#products',
            start: 'top 82%',
            once: true,
          },
        });
      }

      // Capabilities layered slide-in
      if (document.querySelector('[data-reveal-capability-item]')) {
        gsap.from('[data-reveal-capability-item]', {
          x: isDesktop ? 24 : 0,
          y: isDesktop ? 0 : 18,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: MOTION_TOKENS.easeOut,
          immediateRender: false,
          scrollTrigger: {
            trigger: '#capabilities',
            start: 'top 80%',
            once: true,
          },
        });
      }

      // Process timeline progress rail & step reveal
      if (document.querySelector('[data-process-timeline]')) {
        if (document.querySelector('[data-process-rail]')) {
          gsap.to('[data-process-rail]', {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-process-timeline]',
              start: 'top 76%',
              end: 'bottom 58%',
              scrub: true,
            },
          });
        }

        gsap.from('[data-process-step]', {
          y: 20,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: MOTION_TOKENS.easeOut,
          immediateRender: false,
          scrollTrigger: {
            trigger: '[data-process-timeline]',
            start: 'top 84%',
            once: true,
          },
        });
      }

      // Global reach map reveal
      if (document.querySelector('[data-reveal-map]')) {
        gsap.from('[data-reveal-map]', {
          y: 22,
          autoAlpha: 0,
          duration: 0.7,
          ease: MOTION_TOKENS.easeOut,
          immediateRender: false,
          scrollTrigger: {
            trigger: '#global-reach',
            start: 'top 82%',
            once: true,
          },
        });
      }

      // Contact split reveal
      if (document.querySelector('[data-reveal-contact-form]')) {
        gsap.from('[data-reveal-contact-info]', {
          x: isDesktop ? -18 : 0,
          y: isDesktop ? 0 : 18,
          autoAlpha: 0,
          duration: 0.65,
          ease: MOTION_TOKENS.easeOut,
          immediateRender: false,
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('[data-reveal-contact-form]', {
          x: isDesktop ? 18 : 0,
          y: isDesktop ? 0 : 18,
          autoAlpha: 0,
          duration: 0.65,
          ease: MOTION_TOKENS.easeOut,
          immediateRender: false,
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 84%',
            once: true,
          },
        });
      }

      // Product detail hero entrance
      if (document.querySelector('[data-detail-hero]')) {
        gsap.from('[data-detail-hero] > *', {
          y: 16,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: MOTION_TOKENS.easeOut,
        });
      }
    },
  );
}

export function cleanupSectionAnimations(): void {
  heroTl?.kill();
  heroTl = null;
  mm?.revert();
  mm = null;
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}
