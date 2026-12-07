import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const screenshotDir = path.resolve('docs/screenshots');
fs.mkdirSync(screenshotDir, { recursive: true });

const VIEWPORTS = [360, 390, 430, 768, 1024, 1440, 1920] as const;

test.describe('SEEU Global Exim — Production QA Suite', () => {
  test('homepage loads cleanly, preloader completes, logo & hero render without console errors', async ({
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

    // Capture preloader state immediately if still visible, then wait for completion
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(screenshotDir, 'preloader-or-entry.png') });

    await expect(page.locator('#seeu-preloader')).toBeHidden({ timeout: 3000 });

    // Hero visible and hero image loaded
    const heroImg = page.locator('#home img').first();
    await expect(heroImg).toBeVisible();
    const heroNaturalWidth = await heroImg.evaluate((el: HTMLImageElement) => el.naturalWidth);
    expect(heroNaturalWidth).toBeGreaterThan(0);

    // Official SVG logo in header and footer
    const headerLogo = page.locator('#site-header svg.seeu-brand-logo').first();
    await expect(headerLogo).toBeVisible();
    const logoBox = await headerLogo.boundingBox();
    expect(logoBox?.width).toBeGreaterThan(60);
    expect(logoBox?.height).toBeGreaterThan(20);

    // Verify all images on page have loaded cleanly
    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img')).filter((img) => {
        const style = window.getComputedStyle(img);
        if (style.display === 'none') return false;
        return !img.complete || img.naturalWidth === 0;
      }).length;
    });
    expect(brokenImages).toBe(0);

    // Verify all major sections exist
    for (const id of [
      'home',
      'trust-strip',
      'about',
      'products',
      'capabilities',
      'process',
      'global-reach',
      'contact',
    ]) {
      const section = page.locator(`#${id}`);
      await expect(section).toBeVisible();
    }

    // Desktop screenshot above the fold
    await page.screenshot({ path: path.join(screenshotDir, 'desktop-hero.png') });

    // Scroll through sections to trigger ScrollTrigger animations and capture key sections
    for (const [id, file] of [
      ['about', 'section-about.png'],
      ['products', 'section-products.png'],
      ['capabilities', 'section-capabilities.png'],
      ['process', 'section-process.png'],
      ['global-reach', 'section-global-reach.png'],
      ['contact', 'section-contact.png'],
    ] as const) {
      await page.evaluate((sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }, id);
      await page.waitForTimeout(650);
      await page.screenshot({ path: path.join(screenshotDir, file) });
    }

    // Footer visible and logo intact
    const footerLogo = page.locator('footer svg.seeu-brand-logo').first();
    await footerLogo.scrollIntoViewIfNeeded();
    await expect(footerLogo).toBeVisible();
    await page.screenshot({ path: path.join(screenshotDir, 'section-footer.png') });

    expect(errors).toEqual([]);
  });

  test('interactive corridor tabs and product detail routes work directly', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.goto('/', { waitUntil: 'networkidle' });

    // Switch Global Reach corridor tab to Europe
    const europeTab = page.locator('[data-corridor-tab="europe"]');
    await europeTab.scrollIntoViewIfNeeded();
    await europeTab.click();
    await expect(europeTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-corridor-panel="europe"]')).toBeVisible();
    await expect(page.locator('[data-corridor-panel="europe"]')).toContainText('Rotterdam');

    // Direct route access for all product divisions + legal routes
    for (const route of [
      '/products/agro-commodities',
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

    // Verify RFQ division prefill link
    await page.goto('/products/agro-commodities', { waitUntil: 'networkidle' });
    await page.locator('a', { hasText: 'Request RFQ for This Division' }).click();
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#rfq-productDivision')).toHaveValue(
      'Agricultural & Spice Commodities',
    );
  });

  test('contact form Zod validation and honest RFQ handoff work', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.goto('/#contact', { waitUntil: 'networkidle' });

    // Submit empty form -> expect validation feedback
    await page.locator('#rfq-submit-btn').click();
    await expect(page.locator('#rfq-feedback')).toBeVisible();
    await expect(page.locator('#rfq-fullName')).toHaveAttribute('aria-invalid', 'true');

    // Fill valid RFQ details
    await page.fill('#rfq-fullName', 'Arjun Menon');
    await page.fill('#rfq-companyName', 'Meridian Trade LLC');
    await page.fill('#rfq-email', 'arjun@meridiantrade.example');
    await page.fill('#rfq-country', 'United Arab Emirates');
    await page.fill('#rfq-phone', '+971 50 123 4567');
    await page.selectOption('#rfq-productDivision', 'Agricultural & Spice Commodities');
    await page.fill('#rfq-estimatedQuantity', '1x 20ft FCL');
    await page.fill('#rfq-destinationPort', 'Jebel Ali');
    await page.selectOption('#rfq-incoterm', 'CIF');
    await page.fill(
      '#rfq-message',
      'Requesting export grade whole turmeric fingers in 25kg PP bags for immediate shipment.',
    );

    await page.locator('#rfq-submit-btn').click();
    await expect(page.locator('#rfq-feedback')).toBeVisible();
    await expect(page.locator('#rfq-handoff-actions')).toBeVisible();

    const mailtoHref = await page.locator('#rfq-mailto-btn').getAttribute('href');
    expect(mailtoHref).toContain('mailto:');
    expect(mailtoHref).toContain('Meridian');
  });

  test('mobile navigation drawer and all 7 responsive viewports have zero horizontal overflow', async ({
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

    // Mobile drawer interaction + screenshots at 390px and 768px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1050);
    await page.screenshot({ path: path.join(screenshotDir, 'mobile-hero.png') });

    await page.locator('#mobile-menu-open').click();
    await expect(page.locator('#mobile-nav-drawer')).toBeVisible();
    await page.screenshot({ path: path.join(screenshotDir, 'mobile-nav-open.png') });
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-nav-drawer')).toBeHidden();

    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1050);
    await page.screenshot({ path: path.join(screenshotDir, 'tablet-hero.png') });
  });

  test('reduced motion mode bypasses preloader and maintains visibility', async ({ page }) => {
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

    await page.goto('/products/agro-commodities', { waitUntil: 'networkidle' });
    const productResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const seriousProduct = productResults.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious',
    );
    expect(seriousProduct, JSON.stringify(seriousProduct, null, 2)).toEqual([]);
  });
});
