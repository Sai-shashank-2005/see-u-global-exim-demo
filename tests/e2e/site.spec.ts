import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';
import { productCategories, products } from '../../src/data/products';

const screenshotDir = path.resolve('docs/screenshots');
fs.mkdirSync(screenshotDir, { recursive: true });

const VIEWPORTS = [360, 390, 430, 768, 1024, 1440, 1920] as const;

test.describe('SEEU Global Exim — Full Agricultural Catalogue E2E & Visual QA Suite', () => {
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
    await expect(page.locator('#seeu-preloader')).toBeHidden({ timeout: 4500 });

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
      ['trust-strip', 'v2-section-trust.png'],
      ['about', 'v2-section-about.png'],
      ['products', 'v2-section-products.png'],
      ['values', 'v2-section-values.png'],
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

    // Verify all visible images loaded properly across the entire homepage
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

  test('/products directory covers all 7 categories, 27 items, search, URL sync, and images', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    const res = await page.goto('/products', { waitUntil: 'networkidle' });
    expect(res?.status()).toBe(200);

    await expect(page.locator('[data-catalogue-card]')).toHaveCount(27);
    await expect(page.locator('[data-catalogue-count]')).toContainText('Showing 27 of 27 products');
    await page.screenshot({ path: path.join(screenshotDir, 'v2-products-catalogue.png') });

    // Scroll through catalogue so lazy images load, then verify all 27 product images rendered
    await page.evaluate(async () => {
      const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-catalogue-card]'));
      for (const card of cards) {
        card.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);
    const brokenCatalogueImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img')).filter((img) => {
        return !img.complete || img.naturalWidth === 0;
      }).length;
    });
    expect(brokenCatalogueImages).toBe(0);

    // Test every category filter tab and URL query synchronization
    for (const cat of productCategories) {
      await page.locator(`[data-catalogue-category="${cat.slug}"]`).click();
      await expect(page).toHaveURL(new RegExp(`category=${cat.slug}`));
      await expect(page.locator('[data-catalogue-count]')).toContainText(
        `Showing ${cat.productCount} of 27`,
      );
      const visibleCards = await page.evaluate(
        () =>
          Array.from(document.querySelectorAll<HTMLElement>('[data-catalogue-card]')).filter(
            (el) => !el.classList.contains('hidden'),
          ).length,
      );
      expect(visibleCards).toBe(cat.productCount);
    }

    // Reset back to All
    await page.locator('[data-catalogue-category="all"]').click();
    await expect(page).toHaveURL(/\/products$/);
    await expect(page.locator('[data-catalogue-count]')).toContainText('Showing 27 of 27');

    // Keyword search across botanical note and product name
    const searchInput = page.locator('[data-catalogue-search]');
    await searchInput.fill('Cardamom');
    await expect(page.locator('[data-catalogue-count]')).toContainText('Showing 1 of 27');
    await expect(page.locator('a[href="/products/cardamom"]').first()).toBeVisible();

    await searchInput.fill('Cicer arietinum');
    await expect(page.locator('[data-catalogue-count]')).toContainText('Showing 1 of 27');
    await expect(page.locator('a[href="/products/chickpeas"]').first()).toBeVisible();

    // Empty search state and reset button
    await searchInput.fill('nonexistent-commodity-xyz');
    await expect(page.locator('[data-catalogue-empty]')).toBeVisible();
    await expect(page.locator('[data-catalogue-count]')).toContainText('Showing 0 of 27');
    await page.locator('[data-catalogue-reset]').click();
    await expect(page.locator('[data-catalogue-empty]')).toBeHidden();
    await expect(page.locator('[data-catalogue-count]')).toContainText('Showing 27 of 27');

    // Direct URL entry with ?category= query parameter
    await page.goto('/products?category=spices', { waitUntil: 'networkidle' });
    await expect(page.locator('[data-catalogue-category="spices"]')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.locator('[data-catalogue-count]')).toContainText('Showing 10 of 27');

    expect(errors).toEqual([]);
  });

  test('all 27 product detail routes return 200, load imagery, and link to prefilled RFQ', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));

    for (const product of products) {
      const res = await page.goto(`/products/${product.slug}`, { waitUntil: 'domcontentloaded' });
      expect(res?.status(), `Route /products/${product.slug} failed`).toBe(200);
      await expect(page.locator('h1')).toContainText(product.name);

      const heroImg = page.locator('section img').first();
      await expect(heroImg).toBeVisible();
      await page.waitForFunction((img) => (img as HTMLImageElement).complete, await heroImg.elementHandle());
      const naturalWidth = await heroImg.evaluate((el: HTMLImageElement) => el.naturalWidth);
      expect(naturalWidth, `Broken image on /products/${product.slug}`).toBeGreaterThan(0);

      const enquireLink = page.locator(`a[href="/?product=${product.slug}#contact"]`).first();
      await expect(enquireLink).toBeVisible();

      if (product.slug === 'basmati-rice') {
        await page.waitForTimeout(450);
        await page.screenshot({ path: path.join(screenshotDir, 'v2-product-detail.png') });
      }
    }

    expect(errors).toEqual([]);
  });

  test('ClientRouter branded transitions, browser back/forward, footer, and legal routes work cleanly', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.goto('/', { waitUntil: 'networkidle' });

    // Navigate internally via ClientRouter to /products
    await page.locator('#site-header a[href="/products"]').click();
    await expect(page).toHaveURL(/\/products$/);
    await expect(page.locator('h1')).toContainText('Agricultural & Food Product Catalogue');
    await page.waitForTimeout(550);

    // Ensure transition overlay clears cleanly
    const overlayOpacity = await page
      .locator('#seeu-page-transition')
      .evaluate((el) => window.getComputedStyle(el).opacity);
    expect(Number(overlayOpacity)).toBe(0);

    // Navigate to a product detail page from /products
    await page.locator('a[href="/products/turmeric"]').first().click();
    await expect(page).toHaveURL(/\/products\/turmeric/);
    await expect(page.locator('h1')).toContainText('Turmeric');
    await page.waitForTimeout(550);

    // Browser back button returns to /products, then homepage
    await page.goBack();
    await expect(page).toHaveURL(/\/products$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('h1')).toContainText('From Indian Soil to Global Markets');

    // Footer internal navigation links (legal + catalogue)
    await page.locator('footer a[href="/privacy"]').click();
    await expect(page).toHaveURL(/\/privacy/);
    await expect(page.locator('h1')).toContainText('Privacy Policy');
    await page.waitForTimeout(450);

    await page.locator('footer a[href="/terms"]').click();
    await expect(page).toHaveURL(/\/terms/);
    await expect(page.locator('h1')).toContainText('Terms of Trade');

    expect(errors).toEqual([]);
  });

  test('404 page and unknown routes render 404 fallback with noindex metadata', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    const direct404 = await page.goto('/404', { waitUntil: 'domcontentloaded' });
    expect(direct404?.status()).toBe(200);
    await expect(page.locator('h1')).toContainText('Destination unavailable.');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');

    const missingRoute = await page.goto('/nonexistent-export-commodity', {
      waitUntil: 'domcontentloaded',
    });
    expect(missingRoute?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('Destination unavailable.');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  });

  test('homepage interactive category filter, capability tabs, process selector, and global reach render properly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.goto('/', { waitUntil: 'networkidle' });

    // Licenses & Registrations (4 credentials from uploaded screenshot) + About + Our Values (4 cards)
    await expect(page.locator('#trust-strip [data-reveal-credential]')).toHaveCount(4);
    await expect(page.locator('#trust-strip')).toContainText('Govt. Registered');
    await expect(page.locator('#trust-strip')).toContainText('ICEGATE Authorised');
    await expect(page.locator('#trust-strip')).toContainText('FSSAI');
    await expect(page.locator('#trust-strip')).toContainText('APEDA');
    await expect(page.locator('#about')).toContainText('A Focused Exporter You Can Talk To Directly');
    await expect(page.locator('#values')).toContainText('The Pillars of Our Promise');
    await expect(page.locator('#values [data-reveal-value-card]')).toHaveCount(4);

    // Dedicated Contact page navigation & form verification
    await page.locator('#site-header a[href="/contact"]').first().click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.locator('h1')).toContainText('Start a Conversation');
    await expect(page.locator('#seeu-enquiry-form')).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await page.waitForTimeout(450);

    // 7 categories on homepage
    await expect(page.locator('[data-division-card]')).toHaveCount(7);
    await page.locator('[data-division-filter="spices"]').click();
    await expect(page.locator('[data-division-card="spices"]')).toBeVisible();
    await expect(page.locator('[data-division-card="fruits"]')).toBeHidden();
    await page.locator('[data-division-filter="all"]').click();
    await expect(page.locator('[data-division-card="fruits"]')).toBeVisible();

    // Capability selector (5 pillars)
    await page.locator('[data-cap-trigger="03"]').click();
    await expect(page.locator('[data-cap-active-code]')).toContainText('PILLAR 03');
    await expect(page.locator('[data-cap-active-title]')).toContainText(
      'Packaging & Order Volume Configuration',
    );

    // Process stage selector (6 stages) + Prev/Next dossier controls
    await expect(page.locator('[data-process-btn]')).toHaveCount(6);
    await page.locator('[data-process-btn="05"]').click();
    await expect(page.locator('[data-process-active-step]')).toContainText('05');
    await expect(page.locator('[data-process-active-output]')).toContainText('Docs Aligned');
    await page.locator('[data-process-next]').click();
    await expect(page.locator('[data-process-active-step]')).toContainText('06');
    await expect(page.locator('[data-process-active-output]')).toContainText('Dispatch Ready');
    await page.locator('[data-process-prev]').click();
    await expect(page.locator('[data-process-active-step]')).toContainText('05');

    // Global reach renders buyer-nominated destinations framing cleanly
    await expect(page.locator('#global-reach')).toContainText('Buyer-Nominated Destinations');
    await expect(page.locator('#global-reach')).toContainText('Buyer-Specified Destination Ports');
  });

  test('contact form Zod validation, product prefill, and honest unconfigured handoff work', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));

    // Verify ?product= prefill from a product detail page
    await page.goto('/products/basmati-rice', { waitUntil: 'networkidle' });
    await page.locator('a', { hasText: 'Enquire About This Product' }).first().click();
    await expect(page).toHaveURL(/product=basmati-rice/);
    await expect(page.locator('#rfq-productDivision')).toHaveValue('Basmati Rice');

    // Also verify category prefill via query string
    await page.goto('/?product=spices#contact', { waitUntil: 'networkidle' });
    await expect(page.locator('#rfq-productDivision')).toHaveValue('Spices');

    // Empty submit shows validation feedback
    await page.locator('#rfq-submit-btn').click();
    await expect(page.locator('#rfq-feedback')).toBeVisible();
    await expect(page.locator('#rfq-fullName')).toHaveAttribute('aria-invalid', 'true');

    // Valid submit triggers honest handoff (email & endpoint unconfigured by default)
    await page.fill('#rfq-fullName', 'Arjun Menon');
    await page.fill('#rfq-companyName', 'Meridian Foods Trading LLC');
    await page.fill('#rfq-email', 'arjun@meridiantrade.example');
    await page.fill('#rfq-country', 'United Arab Emirates');
    await page.fill('#rfq-estimatedQuantity', '10 MT');
    await page.fill('#rfq-destinationPort', 'Jebel Ali');
    await page.selectOption('#rfq-incoterm', 'FOB');
    await page.fill(
      '#rfq-message',
      'Requesting whole dried turmeric fingers and cumin seed specification notes with bulk bag options.',
    );

    await page.locator('#rfq-submit-btn').click();
    await expect(page.locator('#rfq-handoff-actions')).toBeVisible();
    await expect(page.locator('#rfq-copy-btn')).toBeVisible();
    await expect(page.locator('#rfq-mailto-btn')).toBeHidden();
    await expect(page.locator('#rfq-feedback')).toContainText(
      'Direct email and backend transport are awaiting final business-owner configuration',
    );
  });

  test('mobile drawer and all 7 responsive viewports have zero horizontal overflow', async ({
    page,
  }) => {
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));

    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/', { waitUntil: 'networkidle' });
      const homeOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(homeOverflow, `Horizontal overflow on / at ${width}px`).toBeLessThanOrEqual(0);

      await page.goto('/products', { waitUntil: 'networkidle' });
      const productsOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(productsOverflow, `Horizontal overflow on /products at ${width}px`).toBeLessThanOrEqual(
        0,
      );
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
    await page.locator('#site-header a[href="/products"]').click();
    await expect(page).toHaveURL(/\/products/);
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

    await page.waitForTimeout(750);
    await expect(preloader).toBeVisible();

    await expect(preloader).toBeHidden({ timeout: 4500 });
    await expect(preloader).toHaveCSS('pointer-events', 'none');
    await expect(page.locator('html')).toHaveClass(/seeu-skip-preloader/);

    const seenFlag = await page.evaluate(() => sessionStorage.getItem('seeu_intro_seen'));
    expect(seenFlag).toBe('1');

    await expect(page.locator('#home h1')).toBeVisible();
    await page.waitForTimeout(1000);
    const h1Opacity = await page.locator('#home h1').evaluate((el) => window.getComputedStyle(el).opacity);
    expect(Number(h1Opacity)).toBe(1);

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

    await page.locator('#site-header a[href="/products"]').click();
    await page.waitForTimeout(90);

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

  test('hash, external, and download links bypass page transition overlay cleanly', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.goto('/', { waitUntil: 'networkidle' });

    const overlay = page.locator('#seeu-page-transition');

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
    await page.locator('a[href="#contact"]').first().click();
    await page.waitForTimeout(250);
    await expect(page).toHaveURL(/#contact$/);
    await expect(overlay).toHaveCSS('opacity', '0');

    // 2. External target="_blank" link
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

    // 3. Download link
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

    // 4. Cross-page hash navigation from product detail back to /#contact clears overlay cleanly
    await page.goto('/products/cardamom', { waitUntil: 'networkidle' });
    await page.locator('a[href="/#contact"]').first().click();
    await expect(page).toHaveURL(/\/#contact/);
    await page.waitForTimeout(550);
    await expect(overlay).toHaveCSS('opacity', '0');
    await expect(overlay).toHaveCSS('pointer-events', 'none');
    expect(errors).toEqual([]);
  });

  test('repeated ClientRouter swaps do not duplicate listeners or break mobile drawer and filters', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.goto('/', { waitUntil: 'networkidle' });

    await page.locator('#mobile-menu-open').click();
    await page.locator('#mobile-nav-drawer a[href="/products"]').click();
    await expect(page).toHaveURL(/\/products$/);
    await page.waitForTimeout(450);

    await page.locator('a[href="/products/black-pepper"]').first().click();
    await expect(page).toHaveURL(/\/products\/black-pepper/);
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

    // Homepage category filter still toggles cleanly after multiple swaps
    await page.locator('[data-division-filter="spices"]').click();
    await expect(page.locator('[data-division-card="spices"]')).toBeVisible();
    await expect(page.locator('[data-division-card="fruits"]')).toBeHidden();
    await page.locator('[data-division-filter="all"]').click();
    await expect(page.locator('[data-division-card="fruits"]')).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('accessibility audit (axe-core WCAG 2.1 AA) passes with zero serious/critical issues across key pages', async ({
    page,
  }) => {
    await page.addInitScript(() => sessionStorage.setItem('seeu_intro_seen', '1'));
    await page.setViewportSize({ width: 1440, height: 900 });

    for (const route of ['/', '/products', '/products/chickpeas', '/contact', '/privacy', '/terms']) {
      await page.goto(route, { waitUntil: 'networkidle' });
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const serious = results.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious',
      );
      expect(serious, `Axe violations on ${route}: ${JSON.stringify(serious, null, 2)}`).toEqual(
        [],
      );
    }
  });
});
