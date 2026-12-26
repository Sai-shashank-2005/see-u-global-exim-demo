import {
  enquirySchema,
  resolveEnquiryProductValue,
  submitEnquiry,
  type EnquiryPayload,
} from '@/lib/enquiry';
import { gsap, ScrollTrigger, MOTION_TOKENS, prefersReducedMotion } from './tokens';

const interactiveCleanups: Array<() => void> = [];

function initDivisionFilter(): void {
  const buttons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-division-filter]'),
  );
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-division-card]'));
  if (!buttons.length || !cards.length) return;

  let refreshRafId: number | null = null;

  const setActiveFilter = (filter: string) => {
    buttons.forEach((btn) => {
      const active = btn.dataset.divisionFilter === filter;
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.classList.toggle('bg-navy-900', active);
      btn.classList.toggle('border-navy-900', active);
      btn.classList.toggle('text-ivory-50', active);
      btn.classList.toggle('bg-ivory-50', !active);
      btn.classList.toggle('border-navy-900/15', !active);
      btn.classList.toggle('text-navy-900', !active);
    });

    const visibleCards: HTMLElement[] = [];
    cards.forEach((card) => {
      const show = filter === 'all' || card.dataset.divisionCard === filter;
      card.classList.toggle('hidden', !show);
      if (show) visibleCards.push(card);
    });

    if (!prefersReducedMotion() && visibleCards.length) {
      gsap.fromTo(
        visibleCards,
        { y: 10, autoAlpha: 0.6 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.28,
          stagger: 0.04,
          ease: MOTION_TOKENS.easeOut,
          force3D: true,
          overwrite: 'auto',
          clearProps: 'transform,opacity,visibility',
        },
      );
    } else if (visibleCards.length) {
      gsap.set(visibleCards, { clearProps: 'transform,opacity,visibility' });
    }

    if (refreshRafId !== null) {
      window.cancelAnimationFrame(refreshRafId);
    }
    refreshRafId = window.requestAnimationFrame(() => {
      refreshRafId = null;
      ScrollTrigger.refresh();
    });
  };

  const listeners: Array<{ btn: HTMLButtonElement; handler: () => void }> = [];
  buttons.forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';
    const handler = () => {
      const filter = btn.dataset.divisionFilter ?? 'all';
      setActiveFilter(filter);
    };
    btn.addEventListener('click', handler);
    listeners.push({ btn, handler });
  });

  interactiveCleanups.push(() => {
    if (refreshRafId !== null) {
      window.cancelAnimationFrame(refreshRafId);
      refreshRafId = null;
    }
    gsap.killTweensOf(cards);
    listeners.forEach(({ btn, handler }) => {
      btn.removeEventListener('click', handler);
      delete btn.dataset.bound;
    });
  });
}

function parseDeliverables(raw: string | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

function initCapabilityTabs(): void {
  const triggers = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-cap-trigger]'),
  );
  const codeEl = document.querySelector<HTMLElement>('[data-cap-active-code]');
  const titleEl = document.querySelector<HTMLElement>('[data-cap-active-title]');
  const summaryEl = document.querySelector<HTMLElement>('[data-cap-active-summary]');
  const scopeEl = document.querySelector<HTMLElement>('[data-cap-active-scope]');
  const noteEl = document.querySelector<HTMLElement>('[data-cap-active-note]');
  const listEl = document.querySelector<HTMLElement>('[data-cap-active-deliverables]');

  if (!triggers.length || !codeEl || !titleEl || !listEl) return;

  const selectCap = (btn: HTMLButtonElement) => {
    triggers.forEach((t) => {
      const active = t === btn;
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      t.classList.toggle('border-gold-400/75', active);
      t.classList.toggle('bg-navy-900/95', active);
      t.classList.toggle('shadow-[0_20px_44px_-24px_rgba(0,12,28,0.75)]', active);
      t.classList.toggle('border-white/12', !active);
      t.classList.toggle('bg-navy-900/55', !active);

      const badge = t.querySelector<HTMLElement>('.cap-badge');
      if (badge) {
        badge.classList.toggle('border-gold-400', active);
        badge.classList.toggle('bg-gold-400', active);
        badge.classList.toggle('text-navy-950', active);
        badge.classList.toggle('border-white/15', !active);
        badge.classList.toggle('bg-navy-950/75', !active);
        badge.classList.toggle('text-gold-300', !active);
      }

      const titleNode = t.querySelector<HTMLElement>('.cap-title');
      if (titleNode) {
        titleNode.classList.toggle('text-gold-300', active);
        titleNode.classList.toggle('text-ivory-50', !active);
      }
    });

    const code = btn.dataset.capTrigger ?? '01';
    const title = btn.dataset.capTitle ?? '';
    const summary = btn.dataset.capSummary ?? '';
    const scope = btn.dataset.capScope ?? '';
    const note = btn.dataset.capNote ?? '';
    const deliverables = parseDeliverables(btn.dataset.capDeliverables);

    codeEl.textContent = `PILLAR ${code}`;
    titleEl.textContent = title;
    if (summaryEl && summary) summaryEl.textContent = summary;
    if (scopeEl && scope) scopeEl.textContent = scope;
    if (noteEl && note) noteEl.textContent = note;
    listEl.replaceChildren();

    deliverables.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'flex items-center gap-2.5';
      const dot = document.createElement('span');
      dot.className = 'h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-400';
      dot.setAttribute('aria-hidden', 'true');
      const text = document.createElement('span');
      text.textContent = item;
      li.append(dot, text);
      listEl.appendChild(li);
    });
  };

  const listeners: Array<{ btn: HTMLButtonElement; handler: () => void }> = [];
  triggers.forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';
    const handler = () => selectCap(btn);
    btn.addEventListener('click', handler);
    listeners.push({ btn, handler });
  });

  interactiveCleanups.push(() => {
    listeners.forEach(({ btn, handler }) => {
      btn.removeEventListener('click', handler);
      delete btn.dataset.bound;
    });
  });
}

function initProcessSelector(): void {
  const btns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-process-btn]'));
  const stepEl = document.querySelector<HTMLElement>('[data-process-active-step]');
  const detailEl = document.querySelector<HTMLElement>('[data-process-active-detail]');
  const outputEl = document.querySelector<HTMLElement>('[data-process-active-output]');
  const dossierBody = document.querySelector<HTMLElement>('[data-process-dossier-body]');
  const dossierTitle = document.querySelector<HTMLElement>('[data-process-dossier-title]');
  const watermarkEl = document.querySelector<HTMLElement>('[data-process-watermark]');
  const buyerInputEl = document.querySelector<HTMLElement>('[data-process-buyer-input-text]');
  const deskActionEl = document.querySelector<HTMLElement>('[data-process-desk-action-text]');
  const prevBtn = document.querySelector<HTMLButtonElement>('[data-process-prev]');
  const nextBtn = document.querySelector<HTMLButtonElement>('[data-process-next]');

  if (!btns.length || !stepEl || !detailEl || !outputEl) return;

  let activeIndex = 0;

  const selectStage = (activeBtn: HTMLButtonElement, animateBody = true) => {
    const idx = btns.indexOf(activeBtn);
    if (idx >= 0) activeIndex = idx;

    btns.forEach((btn, i) => {
      const active = btn === activeBtn;
      const completed = i < activeIndex;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');

      const card = btn.querySelector<HTMLElement>('.process-card') ?? btn;
      card.classList.toggle('border-navy-900', active);
      card.classList.toggle('bg-white', active);
      card.classList.toggle('shadow-[0_18px_40px_-24px_rgba(0,21,46,0.28)]', active);
      card.classList.toggle('border-navy-900/12', !active);
      card.classList.toggle('bg-white/90', !active);

      const badge = btn.querySelector<HTMLElement>('.process-badge');
      if (badge) {
        badge.classList.toggle('border-navy-900', active);
        badge.classList.toggle('bg-navy-900', active);
        badge.classList.toggle('text-gold-400', active);
        badge.classList.toggle('shadow-sm', active);
        badge.classList.toggle('border-teal-700/40', completed);
        badge.classList.toggle('bg-teal-800', completed);
        badge.classList.toggle('text-ivory-50', completed);
        badge.classList.toggle('border-navy-900/15', !active && !completed);
        badge.classList.toggle('bg-white', !active && !completed);
        badge.classList.toggle('text-navy-900', !active && !completed);
      }

      const chevron = btn.querySelector<HTMLElement>('.process-chevron');
      if (chevron) {
        chevron.classList.toggle('translate-x-0.5', active);
        chevron.classList.toggle('text-navy-900', active);
        chevron.classList.toggle('text-slate-500/60', !active);
      }
    });

    const step = activeBtn.dataset.processBtn ?? '01';
    const title = activeBtn.dataset.processTitle ?? '';
    const summary = activeBtn.dataset.processSummary ?? '';
    const output = activeBtn.dataset.processOutput ?? '';
    const buyerInput = activeBtn.dataset.processBuyerInput ?? '';
    const deskAction = activeBtn.dataset.processDeskAction ?? '';

    stepEl.textContent = step;
    if (dossierTitle) dossierTitle.textContent = title;
    if (watermarkEl) watermarkEl.textContent = step;
    if (buyerInputEl) buyerInputEl.textContent = buyerInput;
    if (deskActionEl) deskActionEl.textContent = deskAction;

    detailEl.textContent = summary;
    outputEl.textContent = `Deliverable: ${output}`;

    if (prevBtn) prevBtn.disabled = activeIndex <= 0;
    if (nextBtn) nextBtn.disabled = activeIndex >= btns.length - 1;

    if (animateBody && dossierBody && !prefersReducedMotion()) {
      gsap.fromTo(
        dossierBody,
        { y: 8, autoAlpha: 0.65 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.28,
          ease: MOTION_TOKENS.easeOut,
          overwrite: 'auto',
          clearProps: 'transform,opacity,visibility',
        },
      );
    }
  };

  const listeners: Array<{ btn: HTMLButtonElement; handler: () => void }> = [];
  btns.forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';
    const handler = () => selectStage(btn, true);
    btn.addEventListener('click', handler);
    listeners.push({ btn, handler });
  });

  const onPrev = () => {
    const prev = btns[activeIndex - 1];
    if (prev) selectStage(prev, true);
  };
  const onNext = () => {
    const next = btns[activeIndex + 1];
    if (next) selectStage(next, true);
  };

  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);

  interactiveCleanups.push(() => {
    if (dossierBody) gsap.killTweensOf(dossierBody);
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
    listeners.forEach(({ btn, handler }) => {
      btn.removeEventListener('click', handler);
      delete btn.dataset.bound;
    });
  });
}

function initProductCatalogueFilter(): void {
  const root = document.querySelector<HTMLElement>('[data-catalogue-root]');
  if (!root) return;

  const buttons = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-catalogue-category]'),
  );
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-catalogue-card]'));
  const searchInput = root.querySelector<HTMLInputElement>('[data-catalogue-search]');
  const clearSearchBtn = root.querySelector<HTMLButtonElement>('[data-catalogue-search-clear]');
  const countEl = root.querySelector<HTMLElement>('[data-catalogue-count]');
  const emptyEl = root.querySelector<HTMLElement>('[data-catalogue-empty]');
  const resetBtn = root.querySelector<HTMLButtonElement>('[data-catalogue-reset]');

  if (!buttons.length || !cards.length) return;

  const totalCount = cards.length;
  let activeCategory = 'all';
  let activeQuery = '';

  const syncCategoryFromUrl = () => {
    const rawCat = new URLSearchParams(window.location.search).get('category')?.trim() ?? '';
    const valid = rawCat && buttons.some((b) => b.dataset.catalogueCategory === rawCat);
    activeCategory = valid ? rawCat : 'all';
  };

  const applyFilters = (syncUrl = false) => {
    const normalizedQuery = activeQuery.trim().toLowerCase();

    buttons.forEach((btn) => {
      const active = btn.dataset.catalogueCategory === activeCategory;
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.classList.toggle('bg-gold-500', active);
      btn.classList.toggle('border-gold-500', active);
      btn.classList.toggle('text-navy-950', active);
      btn.classList.toggle('font-semibold', active);
      btn.classList.toggle('bg-transparent', !active);
      btn.classList.toggle('border-gold-400/28', !active);
      btn.classList.toggle('text-ivory-100/85', !active);
    });

    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle('hidden', normalizedQuery.length === 0);
    }

    let visibleCount = 0;
    cards.forEach((card) => {
      const matchesCat = activeCategory === 'all' || card.dataset.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 || (card.dataset.search ?? '').includes(normalizedQuery);
      const show = matchesCat && matchesQuery;
      card.classList.toggle('hidden', !show);
      if (show) visibleCount += 1;
    });

    if (countEl) {
      countEl.textContent = `Showing ${visibleCount} of ${totalCount} ${totalCount === 1 ? 'product' : 'products'}`;
    }

    if (emptyEl) {
      emptyEl.classList.toggle('hidden', visibleCount > 0);
    }

    if (syncUrl && window.location.pathname.startsWith('/products')) {
      const url = new URL(window.location.href);
      if (activeCategory === 'all') {
        url.searchParams.delete('category');
      } else {
        url.searchParams.set('category', activeCategory);
      }
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }
  };

  syncCategoryFromUrl();
  applyFilters(false);

  const btnListeners: Array<{ btn: HTMLButtonElement; handler: () => void }> = [];
  buttons.forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';
    const handler = () => {
      activeCategory = btn.dataset.catalogueCategory ?? 'all';
      applyFilters(true);
    };
    btn.addEventListener('click', handler);
    btnListeners.push({ btn, handler });
  });

  const onSearchInput = () => {
    activeQuery = searchInput?.value ?? '';
    applyFilters(false);
  };
  searchInput?.addEventListener('input', onSearchInput);

  const onClearSearch = () => {
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    activeQuery = '';
    applyFilters(false);
  };
  clearSearchBtn?.addEventListener('click', onClearSearch);

  const onResetAll = () => {
    activeCategory = 'all';
    activeQuery = '';
    if (searchInput) searchInput.value = '';
    applyFilters(true);
  };
  resetBtn?.addEventListener('click', onResetAll);

  interactiveCleanups.push(() => {
    btnListeners.forEach(({ btn, handler }) => {
      btn.removeEventListener('click', handler);
      delete btn.dataset.bound;
    });
    searchInput?.removeEventListener('input', onSearchInput);
    clearSearchBtn?.removeEventListener('click', onClearSearch);
    resetBtn?.removeEventListener('click', onResetAll);
  });
}

function initEnquiryForm(): void {
  const form = document.getElementById('seeu-enquiry-form') as HTMLFormElement | null;
  if (!form || form.dataset.bound === 'true') return;
  form.dataset.bound = 'true';

  const params = new URLSearchParams(window.location.search);
  const resolvedProduct = resolveEnquiryProductValue(
    params.get('product') ?? params.get('division'),
  );
  if (resolvedProduct) {
    const select = form.elements.namedItem('productDivision') as HTMLSelectElement | null;
    if (select) {
      const match = Array.from(select.options).find((opt) => opt.value === resolvedProduct);
      if (match) select.value = match.value;
    }
  }

  const feedback = document.getElementById('rfq-feedback');
  const handoffBox = document.getElementById('rfq-handoff-actions');
  const mailtoBtn = document.getElementById('rfq-mailto-btn') as HTMLAnchorElement | null;
  const copyBtn = document.getElementById('rfq-copy-btn');
  const waBtn = document.getElementById('rfq-wa-btn') as HTMLAnchorElement | null;
  const submitBtn = document.getElementById('rfq-submit-btn') as HTMLButtonElement | null;

  let latestBrief = '';
  let copyResetTimer: number | null = null;
  let activeSubmitController: AbortController | null = null;
  let isSubmitting = false;

  const clearFieldErrors = () => {
    form.querySelectorAll('[data-field-error]').forEach((el) => el.remove());
    form.querySelectorAll('input, select, textarea').forEach((input) => {
      input.classList.remove('border-red-700');
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    });
  };

  const showFeedback = (variant: 'success' | 'info' | 'error', text: string) => {
    if (!feedback) return;
    feedback.classList.remove('hidden');
    feedback.className = 'mt-5 rounded-lg border p-4 text-sm leading-relaxed';
    if (variant === 'success') {
      feedback.classList.add('border-emerald-700/30', 'bg-emerald-50', 'text-emerald-900');
    } else if (variant === 'info') {
      feedback.classList.add('border-gold-600/40', 'bg-white', 'text-navy-900');
    } else {
      feedback.classList.add('border-red-700/30', 'bg-red-50', 'text-red-900');
    }
    feedback.textContent = text;
  };

  const setSubmittingState = (submitting: boolean) => {
    isSubmitting = submitting;
    if (!submitBtn) return;
    submitBtn.disabled = submitting;
    if (submitting) {
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.classList.add('opacity-70', 'cursor-not-allowed');
    } else {
      submitBtn.removeAttribute('aria-busy');
      submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
    }
  };

  const onCopyClick = async () => {
    if (!latestBrief) return;
    try {
      await navigator.clipboard.writeText(latestBrief);
      if (!form.isConnected) return;
      const label = copyBtn?.querySelector('span');
      if (label) label.textContent = 'Copied RFQ Brief';
      if (copyResetTimer !== null) {
        window.clearTimeout(copyResetTimer);
      }
      copyResetTimer = window.setTimeout(() => {
        copyResetTimer = null;
        if (label?.isConnected) label.textContent = 'Copy RFQ Brief';
      }, 2200);
    } catch {
      if (form.isConnected) {
        showFeedback(
          'info',
          'Clipboard permission unavailable; please select and copy your brief directly.',
        );
      }
    }
  };

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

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
      incoterm: String(fd.get('incoterm') ?? 'CIF') as EnquiryPayload['incoterm'],
      message: String(fd.get('message') ?? ''),
      website: String(fd.get('website') ?? ''),
    };

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      let firstInvalid: HTMLElement | null = null;
      const handledFields = new Set<string>();
      for (const issue of parsed.error.issues) {
        const fieldName = String(issue.path[0] ?? '');
        if (!fieldName || handledFields.has(fieldName)) continue;
        handledFields.add(fieldName);

        const fieldEl = form.elements.namedItem(fieldName) as HTMLElement | null;
        if (fieldEl) {
          if (!firstInvalid) firstInvalid = fieldEl;
          const errorId = `rfq-error-${fieldName}`;
          fieldEl.classList.add('border-red-700');
          fieldEl.setAttribute('aria-invalid', 'true');
          fieldEl.setAttribute('aria-describedby', errorId);
          const msgEl = document.createElement('p');
          msgEl.id = errorId;
          msgEl.setAttribute('data-field-error', fieldName);
          msgEl.className = 'mt-1 text-xs font-medium text-red-700';
          msgEl.textContent = issue.message;
          fieldEl.parentElement?.appendChild(msgEl);
        }
      }
      showFeedback(
        'error',
        parsed.error.issues[0]?.message ?? 'Please check the highlighted fields.',
      );
      firstInvalid?.focus();
      return;
    }

    activeSubmitController?.abort();
    const controller = new AbortController();
    activeSubmitController = controller;
    setSubmittingState(true);

    try {
      const result = await submitEnquiry(parsed.data, {
        endpoint: form.dataset.endpoint?.trim() || null,
        recipientEmail: form.dataset.recipient?.trim() || null,
        whatsappNumber: form.dataset.whatsapp?.trim() || null,
        signal: controller.signal,
      });

      if (controller.signal.aborted || !form.isConnected) return;

      if (result.status === 'delivered') {
        showFeedback('success', `${result.message} Reference ID: ${result.referenceId}`);
        form.reset();
        return;
      }

      const showHandoffActions = (
        brief: string,
        mailtoHref: string | null,
        whatsappHref: string | null,
      ) => {
        latestBrief = brief;
        if (mailtoBtn) {
          if (mailtoHref) {
            mailtoBtn.href = mailtoHref;
            mailtoBtn.classList.remove('hidden');
            mailtoBtn.classList.add('inline-flex');
          } else {
            mailtoBtn.href = '#';
            mailtoBtn.classList.add('hidden');
            mailtoBtn.classList.remove('inline-flex');
          }
        }
        if (waBtn) {
          if (whatsappHref) {
            waBtn.href = whatsappHref;
            waBtn.classList.remove('hidden');
            waBtn.classList.add('inline-flex');
          } else {
            waBtn.classList.add('hidden');
            waBtn.classList.remove('inline-flex');
          }
        }
        handoffBox?.classList.remove('hidden');
        handoffBox?.classList.add('flex');
      };

      if (result.status === 'handoff_required') {
        showFeedback('info', result.message);
        showHandoffActions(result.formattedBrief, result.mailtoHref, result.whatsappHref);
        return;
      }

      showFeedback('error', result.message);
      if (result.formattedBrief) {
        showHandoffActions(
          result.formattedBrief,
          result.mailtoHref ?? null,
          result.whatsappHref ?? null,
        );
      }
    } finally {
      if (activeSubmitController === controller) {
        activeSubmitController = null;
      }
      if (form.isConnected) {
        setSubmittingState(false);
      } else {
        isSubmitting = false;
      }
    }
  };

  copyBtn?.addEventListener('click', onCopyClick);
  form.addEventListener('submit', onSubmit);

  interactiveCleanups.push(() => {
    if (copyResetTimer !== null) {
      window.clearTimeout(copyResetTimer);
      copyResetTimer = null;
    }
    activeSubmitController?.abort();
    activeSubmitController = null;
    isSubmitting = false;
    copyBtn?.removeEventListener('click', onCopyClick);
    form.removeEventListener('submit', onSubmit);
    delete form.dataset.bound;
  });
}

export function cleanupInteractiveModules(): void {
  while (interactiveCleanups.length) {
    const fn = interactiveCleanups.pop();
    fn?.();
  }
}

export function initInteractiveModules(): void {
  cleanupInteractiveModules();
  initDivisionFilter();
  initProductCatalogueFilter();
  initCapabilityTabs();
  initProcessSelector();
  initEnquiryForm();
}
