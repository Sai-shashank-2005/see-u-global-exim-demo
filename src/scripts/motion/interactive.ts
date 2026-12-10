import { enquirySchema, submitEnquiry, type EnquiryPayload } from '@/lib/enquiry';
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
        { y: 12, autoAlpha: 0.5 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.35,
          stagger: 0.06,
          ease: MOTION_TOKENS.easeOut,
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
  const listEl = document.querySelector<HTMLElement>('[data-cap-active-deliverables]');

  if (!triggers.length || !codeEl || !titleEl || !listEl) return;

  const selectCap = (btn: HTMLButtonElement) => {
    triggers.forEach((t) => {
      const active = t === btn;
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      t.classList.toggle('border-gold-400/75', active);
      t.classList.toggle('bg-navy-900/85', active);
      t.classList.toggle('border-white/10', !active);
      t.classList.toggle('bg-navy-900/45', !active);
    });

    const code = btn.dataset.capTrigger ?? '01';
    const title = btn.dataset.capTitle ?? '';
    const deliverables = parseDeliverables(btn.dataset.capDeliverables);

    codeEl.textContent = `PILLAR ${code}`;
    titleEl.textContent = title;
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

  if (!btns.length || !stepEl || !detailEl || !outputEl) return;

  const selectStage = (activeBtn: HTMLButtonElement) => {
    btns.forEach((btn) => {
      const active = btn === activeBtn;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('border-navy-900', active);
      btn.classList.toggle('bg-white', active);
      btn.classList.toggle('border-navy-900/10', !active);
      btn.classList.toggle('bg-white/80', !active);

      const badge = btn.querySelector<HTMLElement>('.process-badge');
      if (badge) {
        badge.classList.toggle('bg-navy-900', active);
        badge.classList.toggle('text-gold-400', active);
        badge.classList.toggle('bg-ivory-100', !active);
        badge.classList.toggle('text-navy-900', !active);
      }
    });

    const step = activeBtn.dataset.processBtn ?? '01';
    const title = activeBtn.dataset.processTitle ?? '';
    const summary = activeBtn.dataset.processSummary ?? '';
    const output = activeBtn.dataset.processOutput ?? '';

    stepEl.textContent = step;
    detailEl.replaceChildren();
    const strong = document.createElement('strong');
    strong.className = 'font-semibold text-ivory-50';
    strong.textContent = `${title}: `;
    detailEl.append(strong, document.createTextNode(summary));
    outputEl.textContent = `Deliverable: ${output}`;
  };

  const listeners: Array<{ btn: HTMLButtonElement; handler: () => void }> = [];
  btns.forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';
    const handler = () => selectStage(btn);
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

function initCorridorTabs(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-corridor-tab]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-corridor-panel]'));
  const arcs = Array.from(document.querySelectorAll<SVGGElement>('[data-corridor-arc]'));

  if (!tabs.length) return;

  const selectCorridor = (id: string) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.corridorTab === id;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.classList.toggle('bg-navy-900', active);
      tab.classList.toggle('text-ivory-50', active);
      tab.classList.toggle('border-navy-900', active);
      tab.classList.toggle('bg-white', !active);
      tab.classList.toggle('text-navy-900', !active);
      tab.classList.toggle('border-navy-900/15', !active);
    });

    panels.forEach((panel) => {
      const active = panel.dataset.corridorPanel === id;
      panel.classList.toggle('hidden', !active);
      panel.classList.toggle('block', active);
    });

    arcs.forEach((arcGroup) => {
      const active = arcGroup.dataset.corridorArc === id;
      const arcPath = arcGroup.querySelector<SVGPathElement>('.corridor-arc');
      const node = arcGroup.querySelector<SVGCircleElement>('.corridor-node');
      if (arcPath) {
        arcPath.setAttribute('stroke', active ? '#D2B48C' : 'rgba(210,180,140,0.38)');
        arcPath.setAttribute('stroke-width', active ? '0.75' : '0.38');
      }
      if (node) {
        node.setAttribute('r', active ? '2.1' : '1.4');
        node.setAttribute('fill', active ? '#D2B48C' : '#FBF9F5');
      }
    });
  };

  const tabListeners: Array<{ el: HTMLButtonElement; handler: () => void }> = [];
  tabs.forEach((tab) => {
    if (tab.dataset.bound === 'true') return;
    tab.dataset.bound = 'true';
    const handler = () => {
      const id = tab.dataset.corridorTab;
      if (id) selectCorridor(id);
    };
    tab.addEventListener('click', handler);
    tabListeners.push({ el: tab, handler });
  });

  const arcListeners: Array<{ el: SVGGElement; handler: () => void }> = [];
  arcs.forEach((arcGroup) => {
    if (arcGroup.dataset.bound === 'true') return;
    arcGroup.dataset.bound = 'true';
    const handler = () => {
      const id = arcGroup.dataset.corridorArc;
      if (id) selectCorridor(id);
    };
    arcGroup.addEventListener('click', handler);
    arcListeners.push({ el: arcGroup, handler });
  });

  interactiveCleanups.push(() => {
    tabListeners.forEach(({ el, handler }) => {
      el.removeEventListener('click', handler);
      delete el.dataset.bound;
    });
    arcListeners.forEach(({ el, handler }) => {
      el.removeEventListener('click', handler);
      delete el.dataset.bound;
    });
  });
}

function initDetailFormatTabs(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-format-tab]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-format-panel]'));
  if (!tabs.length) return;

  const listeners: Array<{ tab: HTMLButtonElement; handler: () => void }> = [];
  tabs.forEach((tab) => {
    if (tab.dataset.bound === 'true') return;
    tab.dataset.bound = 'true';
    const handler = () => {
      const id = tab.dataset.formatTab;
      tabs.forEach((t) => {
        const active = t.dataset.formatTab === id;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.classList.toggle('bg-navy-900', active);
        t.classList.toggle('border-navy-900', active);
        t.classList.toggle('text-ivory-50', active);
        t.classList.toggle('bg-ivory-50', !active);
        t.classList.toggle('border-navy-900/15', !active);
        t.classList.toggle('text-navy-900', !active);
      });
      panels.forEach((p) => {
        const active = p.dataset.formatPanel === id;
        p.classList.toggle('hidden', !active);
        p.classList.toggle('block', active);
      });
    };
    tab.addEventListener('click', handler);
    listeners.push({ tab, handler });
  });

  interactiveCleanups.push(() => {
    listeners.forEach(({ tab, handler }) => {
      tab.removeEventListener('click', handler);
      delete tab.dataset.bound;
    });
  });
}

function initEnquiryForm(): void {
  const form = document.getElementById('seeu-enquiry-form') as HTMLFormElement | null;
  if (!form || form.dataset.bound === 'true') return;
  form.dataset.bound = 'true';

  const params = new URLSearchParams(window.location.search);
  const preselectedDivision = params.get('division');
  if (preselectedDivision) {
    const select = form.elements.namedItem('productDivision') as HTMLSelectElement | null;
    if (select) {
      const match = Array.from(select.options).find((opt) => opt.value === preselectedDivision);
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
        showFeedback('info', 'Clipboard permission unavailable; use the email client button above.');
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
        endpoint: form.dataset.endpoint || null,
        recipientEmail: form.dataset.recipient || 'trade@seeuglobalexim.com',
        whatsappNumber: form.dataset.whatsapp || null,
        signal: controller.signal,
      });

      if (controller.signal.aborted || !form.isConnected) return;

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
  initCapabilityTabs();
  initProcessSelector();
  initCorridorTabs();
  initDetailFormatTabs();
  initEnquiryForm();
}
