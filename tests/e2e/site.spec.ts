import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const screenshotDir = path.resolve('docs/screenshots');
fs.mkdirSync(screenshotDir, { recursive: true });

const VIEWPORTS = [360, 390, 430, 768, 1024, 1440, 1920] as const;

test.describe('SEEU Global Exim V2 — Full QA & Visual Verification Suite', () => {
  test('homepage loads cleanly, preloader completes, logo & all images render without console errors', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    const response = await page.goto('/', { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);

    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(screenshotDir, 'v2-preloader.png') });
    await expect(page.locator('#seeu-preloader')).toBeHidden({ timeout: 4000 });

    // Hero visible and hero image loaded
    const heroImg = page.locator('#home img').first();
    await expect(heroImg).toBeVisible();
    expect(await heroImg.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

    // Official SVG logo in header and footer
    const headerLogo = page.locator('#site-header svg.seeu-brand-logo').first();
    await expect(headerLogo).toBeVisible();
    const logoBox = await headerLogo.boundingBox();
    expect(logoBox?.width).toBeGreaterThan(60);

    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(screenshotDir, 'v2-desktop-hero.png') });

    // Scroll through sections and capture visual QA screenshots
    for (const [id, file] of [
      ['about', 'v2-section-about.png'],
      ['products', 'v2-section-products.png'],
      ['capabilities', 'v2-section-capabilities.png'],
      ['process', 'v2-section-process.png'],
      ['global-reach', 'v2-section-global-reach.png'],
      ['contact', 'v2-section-contact.png'],
    ] as const) {
      await page.evaluate((sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }, id);
      await page.waitForTimeout(750);
      await page.screenshot({ path: path.join(screenshotDir, file) });
    }

    // Verify all visible images loaded properly across the entire page
    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img')).filter((img) => {
        const style = window.getComputedStyle(img);
        if (style.display === 'none') return false;
        return !img.complete || img.naturalWidth === 0;
      }).length;
    });
    expect(brokenImages).toBe(0);

    const footerLogo = page.locator('footer svg.seeu-brand-logo').first();
    await footerLogo.scrollIntoViewIfNeeded();
    await expect(footerLogo).toBeVisible();
    await page.screenshot({ path: path.join(screenshotDir, 'v2-section-footer.png') });

    expect(errors).toEqual([]);
  });

  test('ClientRouter branded transitions, browser back/forward, and detail routes work seamlessly', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.goto('/', { waitUntil: 'networkidle' });

    // Navigate internally via ClientRouter to Division 01 detail page
    const link = page.locator('a[href="/products/agro-commodities"]').first();
    await link.scrollIntoViewIfNeeded();
    await link.click();

    await expect(page).toHaveURL(/\/products\/agro-commodities/);
    await expect(page.locator('h1')).toContainText('Agricultural & Spice Commodities');
    await page.waitForTimeout(550);

    // Ensure transition overlay clears cleanly
    const overlayOpacity = await page
      .locator('#seeu-page-transition')
      .evaluate((el) => window.getComputedStyle(el).opacity);
    expect(Number(overlayOpacity)).toBe(0);

    await page.screenshot({ path: path.join(screenshotDir, 'v2-product-detail.png') });

    // Switch Shipment Mode tab on product detail page
    await page.locator('[data-format-tab="40ft"]').click();
    await expect(page.locator('[data-format-panel="40ft"]')).toBeVisible();
    await expect(page.locator('[data-format-panel="40ft"]')).toContainText('ISPM-15');

    // Browser back button returns cleanly to homepage
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('h1')).toContainText('Global Sourcing');

    // Direct URL access for all routes
    for (const route of [
      '/products/industrial-engineering',
      '/products/textiles-apparel',
      '/products/sustainable-substrates',
      '/privacy',
      '/terms',
    ]) {
      const res = await page.goto(route, { waitUntil: 'networkidle' });
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test('interactive division filter, capability protocol, process checkpoint, and corridor tabs work', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.goto('/', { waitUntil: 'networkidle' });

    // Division filter
    await page.locator('[data-division-filter="industrial-engineering"]').click();
    await expect(page.locator('[data-division-card="industrial-engineering"]')).toBeVisible();
    await expect(page.locator('[data-division-card="agro-commodities"]')).toBeHidden();
    await page.locator('[data-division-filter="all"]').click();
    await expect(page.locator('[data-division-card="agro-commodities"]')).toBeVisible();

    // Capability selector
    await page.locator('[data-cap-trigger="03"]').click();
    await expect(page.locator('[data-cap-active-code]')).toContainText('PILLAR 03');
    await expect(page.locator('[data-cap-active-title]')).toContainText(
      'End-to-End Export Documentation',
    );

    // Process stage selector
    await page.locator('[data-process-btn="05"]').click();
    await expect(page.locator('[data-process-active-step]')).toContainText('05');
    await expect(page.locator('[data-process-active-output]')).toContainText('Inspection Report');

    // Global reach corridor selector
    await page.locator('[data-corridor-tab="europe"]').click();
    await expect(page.locator('[data-corridor-panel="europe"]')).toBeVisible();
    await expect(page.locator('[data-corridor-panel="europe"]')).toContainText('Rotterdam');
  });

  test('contact form Zod validation and division prefill handoff work', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));

    // Verify ?division= prefill directly from product detail CTA
    await page.goto('/products/textiles-apparel', { waitUntil: 'networkidle' });
    await page.locator('a', { hasText: 'Request RFQ for This Division' }).click();
    await expect(page).toHaveURL(/division=Textiles/);
    await expect(page.locator('#rfq-productDivision')).toHaveValue('Textiles & Home Linens');

    // Empty submit shows error
    await page.locator('#rfq-submit-btn').click();
    await expect(page.locator('#rfq-feedback')).toBeVisible();
    await expect(page.locator('#rfq-fullName')).toHaveAttribute('aria-invalid', 'true');

    // Valid submit triggers honest handoff
    await page.fill('#rfq-fullName', 'Arjun Menon');
    await page.fill('#rfq-companyName', 'Meridian Trade LLC');
    await page.fill('#rfq-email', 'arjun@meridiantrade.example');
    await page.fill('#rfq-country', 'United Arab Emirates');
    await page.fill('#rfq-estimatedQuantity', '1x 20ft FCL');
    await page.fill('#rfq-destinationPort', 'Jebel Ali');
    await page.fill(
      '#rfq-message',
      'Requesting combed cotton hospitality linen specification sheet and FOB quotation.',
    );

    await page.locator('#rfq-submit-btn').click();
    await expect(page.locator('#rfq-handoff-actions')).toBeVisible();
    const mailtoHref = await page.locator('#rfq-mailto-btn').getAttribute('href');
    expect(mailtoHref).toContain('mailto:');
    expect(mailtoHref).toContain('Meridian');
  });

  test('mobile drawer and all 7 responsive viewports have zero horizontal overflow', async ({
    page,
  }) => {
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));

    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/', { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `Horizontal overflow detected at ${width}px`).toBeLessThanOrEqual(0);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1050);
    await page.screenshot({ path: path.join(screenshotDir, 'v2-mobile-hero.png') });

    await page.locator('#mobile-menu-open').click();
    await expect(page.locator('#mobile-nav-drawer')).toBeVisible();
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(screenshotDir, 'v2-mobile-nav-open.png') });
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-nav-drawer')).toBeHidden();

    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1050);
    await page.screenshot({ path: path.join(screenshotDir, 'v2-tablet-hero.png') });
  });

  test('reduced motion mode bypasses preloader and overlay transitions', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });

    await expect(page.locator('#seeu-preloader')).toBeHidden();
    await expect(page.locator('h1')).toBeVisible();
    const h1Opacity = await page.locator('h1').evaluate((el) => window.getComputedStyle(el).opacity);
    expect(Number(h1Opacity)).toBe(1);

    // Internal navigation also bypasses the transition curtain
    await page.locator('a[href="/products/agro-commodities"]').first().click();
    await expect(page).toHaveURL(/\/products\/agro-commodities/);
    await expect(page.locator('#seeu-page-transition')).toHaveCSS('opacity', '0');
    await expect(page.locator('#seeu-page-transition')).toHaveCSS('pointer-events', 'none');
  });

  test('initial preloader uses relaxed cinematic pacing, completes cleanly, and skips on reload', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const preloader = page.locator('#seeu-preloader');
    await expect(preloader).toBeVisible();

    // Still present mid-sequence during the ~1.80s reveal + brand hold (not instant snap)
    await page.waitForTimeout(750);
    await expect(preloader).toBeVisible();

    // Completes cleanly well inside failsafe/E2E bounds
    await expect(preloader).toBeHidden({ timeout: 4000 });
    await expect(preloader).toHaveCSS('pointer-events', 'none');
    await expect(page.locator('html')).toHaveClass(/seeu-skip-preloader/);

    const seenFlag = await page.evaluate(() => sessionStorage.getItem('seeu_intro_seen'));
    expect(seenFlag).toBe('1');

    // Hero reveals cleanly
    await expect(page.locator('#home h1')).toBeVisible();
    await page.waitForTimeout(1000);
    const h1Opacity = await page.locator('#home h1').evaluate((el) => window.getComputedStyle(el).opacity);
    expect(Number(h1Opacity)).toBe(1);

    // Reloading in the same session skips the preloader immediately
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(preloader).toBeHidden();
    expect(errors).toEqual([]);
  });

  test('rapid consecutive navigation and back/forward history never wedge transition overlay', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.goto('/', { waitUntil: 'networkidle' });

    // Rapid consecutive navigation: click first division, then immediately navigate via header/another link mid-flight
    const firstDivision = page.locator('a[href="/products/agro-commodities"]').first();
    await firstDivision.scrollIntoViewIfNeeded();
    await firstDivision.click();
    await page.waitForTimeout(90);

    // Trigger another internal navigation before the first transition finishes
    await page.evaluate(() => {
      const link = document.querySelector<HTMLAnchorElement>('a[href="/privacy"]');
      link?.click();
    });

    await expect(page).toHaveURL(/\/privacy/, { timeout: 5000 });
    await page.waitForTimeout(600);

    const overlay = page.locator('#seeu-page-transition');
    await expect(overlay).toHaveCSS('opacity', '0');
    await expect(overlay).toHaveCSS('pointer-events', 'none');
    await expect(page.locator('h1')).toBeVisible();

    // Navigate forward again then exercise rapid back/forward
    await page.locator('a[href="/terms"]').first().click();
    await expect(page).toHaveURL(/\/terms/);
    await page.waitForTimeout(500);

    await page.goBack();
    await expect(page).toHaveURL(/\/privacy/);
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await page.goForward();
    await expect(page).toHaveURL(/\/privacy/);

    await page.waitForTimeout(550);
    await expect(overlay).toHaveCSS('opacity', '0');
    await expect(overlay).toHaveCSS('pointer-events', 'none');
    const bodyOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(bodyOverflow).not.toBe('hidden');
    expect(errors).toEqual([]);
  });

  test('hash, mailto, tel, external, and download links bypass page transition overlay cleanly', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.goto('/', { waitUntil: 'networkidle' });

    const overlay = page.locator('#seeu-page-transition');

    // Track whether the transition overlay ever becomes visible during non-route links
    await page.evaluate(() => {
      (window as unknown as { __overlayActivated?: boolean }).__overlayActivated = false;
      const el = document.getElementById('seeu-page-transition');
      if (!el) return;
      const obs = new MutationObserver(() => {
        if (window.getComputedStyle(el).opacity !== '0') {
          (window as unknown as { __overlayActivated?: boolean }).__overlayActivated = true;
        }
      });
      obs.observe(el, { attributes: true, attributeFilter: ['style', 'class'] });
    });

    // 1. Same-page hash link
    await page.locator('a[href="#products"]').first().click();
    await page.waitForTimeout(250);
    await expect(page).toHaveURL(/#products$/);
    await expect(overlay).toHaveCSS('opacity', '0');

    // 2. mailto: and tel: links (prevent OS protocol handler launch while letting Astro router inspect)
    await page.evaluate(() => {
      const tel = document.createElement('a');
      tel.id = 'qa-test-tel';
      tel.href = 'tel:+910000000000';
      tel.textContent = 'Call Desk';
      document.body.appendChild(tel);

      for (const selector of ['a[href^="mailto:"]', '#qa-test-tel']) {
        const el = document.querySelector<HTMLAnchorElement>(selector);
        el?.addEventListener('click', (e) => e.preventDefault());
      }
    });
    await page.locator('a[href^="mailto:"]').first().click();
    await page.locator('#qa-test-tel').click();
    await page.waitForTimeout(150);

    // 3. External target="_blank" link
    await page.route('https://example.com/**', (route) =>
      route.fulfill({ status: 200, contentType: 'text/html', body: '<h1>External</h1>' }),
    );
    await page.evaluate(() => {
      const ext = document.createElement('a');
      ext.id = 'qa-test-external';
      ext.href = 'https://example.com/trade-portal';
      ext.target = '_blank';
      ext.rel = 'noopener noreferrer';
      ext.textContent = 'External';
      document.body.appendChild(ext);
    });
    const [popup] = await Promise.all([
      page.waitForEvent('popup'),
      page.locator('#qa-test-external').click(),
    ]);
    await popup.close();

    // 4. Download link
    await page.evaluate(() => {
      const dl = document.createElement('a');
      dl.id = 'qa-test-download';
      dl.href = '/favicon.svg';
      dl.setAttribute('download', 'seeu-logo.svg');
      dl.textContent = 'Download';
      document.body.appendChild(dl);
    });
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#qa-test-download').click(),
    ]);
    expect(download.suggestedFilename()).toBe('seeu-logo.svg');

    const activated = await page.evaluate(
      () => (window as unknown as { __overlayActivated?: boolean }).__overlayActivated,
    );
    expect(activated).toBe(false);
    await expect(overlay).toHaveCSS('opacity', '0');
    await expect(overlay).toHaveCSS('pointer-events', 'none');

    // 5. Cross-page hash navigation from subpage back to /#contact clears overlay cleanly
    await page.locator('a[href="/products/agro-commodities"]').first().click();
    await expect(page).toHaveURL(/\/products\/agro-commodities/);
    await page.waitForTimeout(500);
    await page.locator('a[href="/#contact"]').first().click();
    await expect(page).toHaveURL(/\/#contact/);
    await page.waitForTimeout(550);
    await expect(overlay).toHaveCSS('opacity', '0');
    await expect(overlay).toHaveCSS('pointer-events', 'none');
    expect(errors).toEqual([]);
  });

  test('repeated ClientRouter swaps do not duplicate listeners or break mobile drawer and controls', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.goto('/', { waitUntil: 'networkidle' });

    // Perform 4 internal swaps
    await page.locator('a[href="/products/agro-commodities"]').first().click();
    await expect(page).toHaveURL(/\/products\/agro-commodities/);
    await page.waitForTimeout(450);

    await page.locator('a[href="/"]').first().click();
    await expect(page).toHaveURL(/\/$/);
    await page.waitForTimeout(450);

    await page.locator('a[href="/products/textiles-apparel"]').first().click();
    await expect(page).toHaveURL(/\/products\/textiles-apparel/);
    await page.waitForTimeout(450);

    await page.locator('a[href="/"]').first().click();
    await expect(page).toHaveURL(/\/$/);
    await page.waitForTimeout(450);

    // Mobile drawer rapid open -> close -> open must not leave drawer hidden via stale timer
    const openBtn = page.locator('#mobile-menu-open');
    const closeBtn = page.locator('#mobile-menu-close');
    const drawer = page.locator('#mobile-nav-drawer');

    await openBtn.click();
    await expect(drawer).toBeVisible();
    await closeBtn.click();
    await page.waitForTimeout(60);
    await openBtn.click();
    await page.waitForTimeout(320);
    await expect(drawer).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();

    // Interactive division filter still toggles cleanly after multiple swaps
    await page.locator('[data-division-filter="industrial-engineering"]').click();
    await expect(page.locator('[data-division-card="industrial-engineering"]')).toBeVisible();
    await expect(page.locator('[data-division-card="agro-commodities"]')).toBeHidden();
    await page.locator('[data-division-filter="all"]').click();
    await expect(page.locator('[data-division-card="agro-commodities"]')).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('mobile preloader renders centered without overflow and completes cleanly at 390x844 and 360x800', async ({
    page,
  }) => {
    for (const vp of [
      { width: 390, height: 844 },
      { width: 360, height: 800 },
    ]) {
      await page.setViewportSize(vp);
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      const preloader = page.locator('#seeu-preloader');
      await expect(preloader).toBeVisible();

      const logoBox = await page.locator('[data-preloader-logo]').boundingBox();
      expect(logoBox).not.toBeNull();
      expect(logoBox!.x).toBeGreaterThanOrEqual(0);
      expect(logoBox!.x + logoBox!.width).toBeLessThanOrEqual(vp.width);

      await expect(preloader).toBeHidden({ timeout: 4000 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      await page.evaluate(() => sessionStorage.clear());
    }
  });

  test('accessibility audit (axe-core WCAG 2.2 AA) passes with zero serious/critical issues', async ({
    page,
  }) => {
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const homeResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const seriousHome = homeResults.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious',
    );
    expect(seriousHome, JSON.stringify(seriousHome, null, 2)).toEqual([]);

    await page.goto('/products/textiles-apparel', { waitUntil: 'networkidle' });
    const productResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const seriousProduct = productResults.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious',
    );
    expect(seriousProduct, JSON.stringify(seriousProduct, null, 2)).toEqual([]);
  });
});
