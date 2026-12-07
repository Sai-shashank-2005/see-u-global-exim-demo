import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { enquirySchema, submitEnquiry, type EnquiryPayload } from '@/lib/enquiry';

gsap.registerPlugin(ScrollTrigger);

let activeCtx: gsap.Context | null = null;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function initScrollChrome(): void {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const backToTop = document.getElementById('back-to-top');

  const updateScrollState = () => {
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
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });
}

function initActiveSectionLinks(): void {
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  if (!navLinks.length) return;

  const sections = navLinks
    .map((link) => {
      const id = link.dataset.navLink;
      return id ? document.getElementById(id) : null;
    })
    .filter((el): el is HTMLElement => el !== null);

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const activeId = entry.target.id;
          for (const link of navLinks) {
            link.setAttribute('data-active', link.dataset.navLink === activeId ? 'true' : 'false');
          }
        }
      }
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 },
  );

  for (const section of sections) {
    observer.observe(section);
  }
}

function initMobileDrawer(): void {
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-mobile-nav-link]');

  if (!openBtn || !drawer) return;

  const openDrawer = () => {
    drawer.classList.remove('hidden');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeDrawer = () => {
    drawer.classList.add('hidden');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    openBtn.focus();
  };

  openBtn.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
  links.forEach((link) => link.addEventListener('click', () => {
    drawer.classList.add('hidden');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.classList.contains('hidden')) {
      closeDrawer();
    }
  });
}

function initCorridorTabs(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-corridor-tab]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-corridor-panel]'));
  const arcs = Array.from(document.querySelectorAll<SVGGElement>('[data-corridor-arc]'));

  if (!tabs.length) return;

  const selectCorridor = (id: string) => {
    for (const tab of tabs) {
      const active = tab.dataset.corridorTab === id;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.classList.toggle('bg-navy-900', active);
      tab.classList.toggle('text-ivory-50', active);
      tab.classList.toggle('border-navy-900', active);
      tab.classList.toggle('bg-white', !active);
      tab.classList.toggle('text-navy-900', !active);
      tab.classList.toggle('border-navy-900/15', !active);
    }

    for (const panel of panels) {
      const active = panel.dataset.corridorPanel === id;
      panel.classList.toggle('hidden', !active);
      panel.classList.toggle('block', active);
    }

    for (const arcGroup of arcs) {
      const active = arcGroup.dataset.corridorArc === id;
      const arcPath = arcGroup.querySelector<SVGPathElement>('.corridor-arc');
      const node = arcGroup.querySelector<SVGCircleElement>('.corridor-node');
      if (arcPath) {
        arcPath.setAttribute('stroke', active ? '#D2B48C' : 'rgba(210,180,140,0.4)');
        arcPath.setAttribute('stroke-width', active ? '0.75' : '0.4');
      }
      if (node) {
        node.setAttribute('r', active ? '2.1' : '1.4');
        node.setAttribute('fill', active ? '#D2B48C' : '#FBF9F5');
      }
    }
  };

  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      const id = tab.dataset.corridorTab;
      if (id) selectCorridor(id);
    });
  }

  for (const arcGroup of arcs) {
    arcGroup.addEventListener('click', () => {
      const id = arcGroup.dataset.corridorArc;
      if (id) selectCorridor(id);
    });
  }
}

function initEnquiryForm(): void {
  const form = document.getElementById('seeu-enquiry-form') as HTMLFormElement | null;
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const preselectedDivision = params.get('division');
  if (preselectedDivision) {
    const select = form.elements.namedItem('productDivision') as HTMLSelectElement | null;
    if (select) {
      const match = Array.from(select.options).find((opt) => opt.value === preselectedDivision);
      if (match) {
        select.value = match.value;
      }
    }
  }

  const feedback = document.getElementById('rfq-feedback');
  const handoffBox = document.getElementById('rfq-handoff-actions');
  const mailtoBtn = document.getElementById('rfq-mailto-btn') as HTMLAnchorElement | null;
  const copyBtn = document.getElementById('rfq-copy-btn');
  const waBtn = document.getElementById('rfq-wa-btn') as HTMLAnchorElement | null;
  const submitBtn = document.getElementById('rfq-submit-btn') as HTMLButtonElement | null;

  let latestBrief = '';

  const clearFieldErrors = () => {
    form.querySelectorAll('[data-field-error]').forEach((el) => el.remove());
    form.querySelectorAll('input, select, textarea').forEach((input) => {
      input.classList.remove('border-red-700');
      input.removeAttribute('aria-invalid');
    });
  };

  const showFeedback = (variant: 'success' | 'info' | 'error', text: string) => {
    if (!feedback) return;
    feedback.classList.remove('hidden');
    feedback.className = 'mt-5 border p-4 text-sm leading-relaxed';
    if (variant === 'success') {
      feedback.classList.add('border-emerald-700/30', 'bg-emerald-50', 'text-emerald-900');
    } else if (variant === 'info') {
      feedback.classList.add('border-gold-600/40', 'bg-white', 'text-navy-900');
    } else {
      feedback.classList.add('border-red-700/30', 'bg-red-50', 'text-red-900');
    }
    feedback.textContent = text;
  };

  copyBtn?.addEventListener('click', async () => {
    if (!latestBrief) return;
    try {
      await navigator.clipboard.writeText(latestBrief);
      copyBtn.textContent = 'Copied RFQ Brief';
      window.setTimeout(() => {
        copyBtn.textContent = 'Copy RFQ Brief';
      }, 2200);
    } catch {
      showFeedback('info', 'Clipboard permission unavailable; use the email client button above.');
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFieldErrors();
    handoffBox?.classList.add('hidden');
    handoffBox?.classList.remove('flex');

    const fd = new FormData(form);
    const payload: EnquiryPayload = {
      fullName: String(fd.get('fullName') ?? ''),
      companyName: String(fd.get('companyName') ?? ''),
      email: String(fd.get('email') ?? ''),
      country: String(fd.get('country') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      productDivision: String(fd.get('productDivision') ?? ''),
      estimatedQuantity: String(fd.get('estimatedQuantity') ?? ''),
      destinationPort: String(fd.get('destinationPort') ?? ''),
      incoterm: (String(fd.get('incoterm') ?? 'CIF') as EnquiryPayload['incoterm']),
      message: String(fd.get('message') ?? ''),
      website: String(fd.get('website') ?? ''),
    };

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const fieldName = String(issue.path[0] ?? '');
        const fieldEl = form.elements.namedItem(fieldName) as HTMLElement | null;
        if (fieldEl) {
          fieldEl.classList.add('border-red-700');
          fieldEl.setAttribute('aria-invalid', 'true');
          const msgEl = document.createElement('p');
          msgEl.setAttribute('data-field-error', fieldName);
          msgEl.className = 'mt-1 text-xs font-medium text-red-700';
          msgEl.textContent = issue.message;
          fieldEl.parentElement?.appendChild(msgEl);
        }
      }
      showFeedback('error', parsed.error.issues[0]?.message ?? 'Please check the highlighted fields.');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;

    const result = await submitEnquiry(parsed.data, {
      endpoint: form.dataset.endpoint || null,
      recipientEmail: form.dataset.recipient || 'trade@seeuglobalexim.com',
      whatsappNumber: form.dataset.whatsapp || null,
    });

    if (submitBtn) submitBtn.disabled = false;

    if (result.status === 'delivered') {
      showFeedback('success', `${result.message} Reference ID: ${result.referenceId}`);
      form.reset();
      return;
    }

    if (result.status === 'handoff_required') {
      latestBrief = result.formattedBrief;
      showFeedback('info', result.message);
      if (mailtoBtn) mailtoBtn.href = result.mailtoHref;
      if (waBtn) {
        if (result.whatsappHref) {
          waBtn.href = result.whatsappHref;
          waBtn.classList.remove('hidden');
          waBtn.classList.add('inline-flex');
        } else {
          waBtn.classList.add('hidden');
          waBtn.classList.remove('inline-flex');
        }
      }
      handoffBox?.classList.remove('hidden');
      handoffBox?.classList.add('flex');
      return;
    }

    showFeedback('error', result.message);
  });
}

function initGsapMotion(): void {
  if (activeCtx) {
    activeCtx.revert();
    activeCtx = null;
  }

  const preloader = document.getElementById('seeu-preloader');
  const reduced = prefersReducedMotion();

  if (reduced) {
    if (preloader) preloader.style.display = 'none';
    document.documentElement.classList.add('seeu-skip-preloader');
    return;
  }

  activeCtx = gsap.context(() => {
    const skipPreloader = document.documentElement.classList.contains('seeu-skip-preloader');

    const playHeroEntrance = (delay = 0) => {
      const heroTl = gsap.timeline({ delay, defaults: { ease: 'power3.out' } });
      heroTl
        .from('[data-hero-media] img', { scale: 1.07, duration: 1.3, ease: 'power2.out' }, 0)
        .from('[data-hero-eyebrow]', { y: 16, opacity: 0, duration: 0.6 }, 0.05)
        .from('.hero-line', { yPercent: 105, duration: 0.85, stagger: 0.12 }, 0.12)
        .from('[data-hero-rule]', { scaleX: 0, duration: 0.65 }, 0.35)
        .from('[data-hero-copy]', { y: 18, opacity: 0, duration: 0.7 }, 0.38)
        .from('[data-hero-actions]', { y: 16, opacity: 0, duration: 0.65 }, 0.48)
        .from('[data-hero-panel]', { x: 24, opacity: 0, duration: 0.75 }, 0.42);
    };

    if (preloader && !skipPreloader && window.getComputedStyle(preloader).display !== 'none') {
      const failsafe = window.setTimeout(() => {
        preloader.style.display = 'none';
        document.documentElement.classList.add('seeu-skip-preloader');
        try {
          sessionStorage.setItem('seeu_intro_seen', '1');
        } catch {
          // Ignore storage restrictions
        }
      }, 1700);

      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(failsafe);
          preloader.style.display = 'none';
          document.documentElement.classList.add('seeu-skip-preloader');
          try {
            sessionStorage.setItem('seeu_intro_seen', '1');
          } catch {
            // Ignore storage restrictions
          }
          ScrollTrigger.refresh();
        },
      });

      tl.from('[data-preloader-logo] [data-logo-part="rib"]', {
        scaleY: 0,
        transformOrigin: 'bottom center',
        duration: 0.35,
        stagger: 0.035,
        ease: 'power2.out',
      })
        .from(
          '[data-preloader-logo] [data-logo-part="vel-spear"]',
          { x: -18, y: 18, opacity: 0, duration: 0.4, ease: 'power3.out' },
          0.15,
        )
        .to('[data-preloader-bar]', { scaleX: 1, duration: 0.55, ease: 'power2.inOut' }, 0.1)
        .to(preloader, { yPercent: -100, duration: 0.55, ease: 'power3.inOut' }, 0.72);

      playHeroEntrance(0.75);
    } else {
      playHeroEntrance(0);
    }

    // Trust strip sequential reveal
    if (document.querySelector('[data-reveal-trust]')) {
      gsap.from('[data-reveal-trust]', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#trust-strip',
          start: 'top 88%',
          once: true,
        },
      });
    }

    // About section image curtain & editorial block
    if (document.querySelector('[data-reveal-curtain]')) {
      gsap.from('[data-reveal-curtain]', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.95,
        ease: 'power3.inOut',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#about',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('[data-reveal-about-text] > *', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#about',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('[data-reveal-about-card]', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#about',
          start: 'top 65%',
          once: true,
        },
      });
    }

    // Products showcase staggered cards
    if (document.querySelector('[data-reveal-product]')) {
      gsap.from('[data-reveal-product]', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#products',
          start: 'top 80%',
          once: true,
        },
      });
    }

    // Capabilities layered slide-in
    if (document.querySelector('[data-reveal-capability-item]')) {
      gsap.from('[data-reveal-capability-item]', {
        x: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#capabilities',
          start: 'top 78%',
          once: true,
        },
      });
    }

    // Process timeline progress rail & step reveal
    if (document.querySelector('[data-process-timeline]')) {
      gsap.to('[data-process-rail]', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-process-timeline]',
          start: 'top 75%',
          end: 'bottom 55%',
          scrub: true,
        },
      });

      gsap.from('[data-process-step]', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '[data-process-timeline]',
          start: 'top 82%',
          once: true,
        },
      });
    }

    // Global reach map reveal
    if (document.querySelector('[data-reveal-map]')) {
      gsap.from('[data-reveal-map]', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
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
        x: -20,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-reveal-contact-form]', {
        x: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 82%',
          once: true,
        },
      });
    }
  });

  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
}

function boot(): void {
  initScrollChrome();
  initActiveSectionLinks();
  initMobileDrawer();
  initCorridorTabs();
  initEnquiryForm();
  initGsapMotion();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
