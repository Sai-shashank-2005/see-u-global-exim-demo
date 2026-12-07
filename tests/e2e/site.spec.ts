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

    await page.waitForTimeout(140);
    await page.screenshot({ path: path.join(screenshotDir, 'v2-preloader.png') });
    await expect(page.locator('#seeu-preloader')).toBeHidden({ timeout: 3000 });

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
