import { enquirySchema, submitEnquiry, type EnquiryPayload } from '@/lib/enquiry';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from './tokens';

function initDivisionFilter(): void {
  const buttons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-division-filter]'),
  );
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-division-card]'));
  if (!buttons.length || !cards.length) return;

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
        },
      );
    }
  };

  buttons.forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';
    btn.addEventListener('click', () => {
      const filter = btn.dataset.divisionFilter ?? 'all';
      setActiveFilter(filter);
    });
  });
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
    const deliverables = JSON.parse(btn.dataset.capDeliverables ?? '[]') as string[];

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

  triggers.forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';
    btn.addEventListener('click', () => selectCap(btn));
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

  btns.forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';
    btn.addEventListener('click', () => selectStage(btn));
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

  tabs.forEach((tab) => {
    if (tab.dataset.bound === 'true') return;
    tab.dataset.bound = 'true';
    tab.addEventListener('click', () => {
      const id = tab.dataset.corridorTab;
      if (id) selectCorridor(id);
    });
  });

  arcs.forEach((arcGroup) => {
    if (arcGroup.dataset.bound === 'true') return;
    arcGroup.dataset.bound = 'true';
    arcGroup.addEventListener('click', () => {
      const id = arcGroup.dataset.corridorArc;
      if (id) selectCorridor(id);
    });
  });
}

function initDetailFormatTabs(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-format-tab]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-format-panel]'));
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    if (tab.dataset.bound === 'true') return;
    tab.dataset.bound = 'true';
    tab.addEventListener('click', () => {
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
      const label = copyBtn.querySelector('span');
      if (label) label.textContent = 'Copied RFQ Brief';
      if (copyResetTimer !== null) {
        window.clearTimeout(copyResetTimer);
      }
      copyResetTimer = window.setTimeout(() => {
        copyResetTimer = null;
        if (label) label.textContent = 'Copy RFQ Brief';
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
      incoterm: String(fd.get('incoterm') ?? 'CIF') as EnquiryPayload['incoterm'],
      message: String(fd.get('message') ?? ''),
      website: String(fd.get('website') ?? ''),
    };

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      let firstInvalid: HTMLElement | null = null;
      for (const issue of parsed.error.issues) {
        const fieldName = String(issue.path[0] ?? '');
        const fieldEl = form.elements.namedItem(fieldName) as HTMLElement | null;
        if (fieldEl) {
          if (!firstInvalid) firstInvalid = fieldEl;
          fieldEl.classList.add('border-red-700');
          fieldEl.setAttribute('aria-invalid', 'true');
          const msgEl = document.createElement('p');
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

export function initInteractiveModules(): void {
  initDivisionFilter();
  initCapabilityTabs();
  initProcessSelector();
  initCorridorTabs();
  initDetailFormatTabs();
  initEnquiryForm();
}
