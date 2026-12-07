# V2 Testing, Performance & Stability Report — SEEU Global Exim

## 1. Automated Verification Summary

| Check | Command | Outcome | Notes |
|---|---|---|---|
| Unit Tests | `node --test tests/unit/enquiry.test.ts` | **5 / 5 Passed** | Zod schema validation, honeypot rejection, RFQ formatting, honest unconfigured handoff & WhatsApp builder |
| Type Checking | `pnpm typecheck` (`astro check && tsc --noEmit`) | **0 errors, 0 warnings, 0 hints** | Verified across all 47 `.astro` and `.ts` files |
| ESLint | `pnpm lint` (`eslint .`) | **0 errors, 0 warnings** | Strict TS + Astro template rules |
| Production Build | `pnpm build` | **Passed (`8.01s`)** | 8 static routes, 42 WebP responsive image variants, `sitemap-index.xml` |
| Playwright E2E | `pnpm test:e2e` | **7 / 7 Passed (`23.1s`)** | Preloader, zero console errors, zero broken images, ClientRouter transitions + `goBack()`, division filters, capability selector, process checkpoints, corridor tabs, detail load tabs, `?division=` prefill, Zod validation, mobile drawer, reduced-motion, 7 responsive widths (`360`–`1920px`) |
| Accessibility | `@axe-core/playwright` (WCAG 2.0/2.1 A & AA) | **0 critical/serious violations** | Audited `/` and `/products/textiles-apparel` |
| Lighthouse | `lighthouse http://127.0.0.1:4324/` | **Perf 92 · A11y 100 · BP 100 · SEO 100** | `FCP: 2.5s`, `LCP: 2.8s`, `TBT: 30ms`, `CLS: 0.012`, `SI: 2.5s` |

## 2. Chromium Stability Investigation

- **Issue Observed Earlier:** Invoking Arch Linux system `/usr/bin/chromium` (`155.0.8059.84`) inside the sandbox failed with `chrome_crashpad_handler: --database is required` / `Failed to create headless user data directory container`.
- **Root Cause Confirmed:** `chrome_crashpad_handler` attempts to initialize its database inside `$HOME/.config/chromium` (which is read-only inside the execution sandbox) and ignores `--disable-crash-reporter` in that code path.
- **Verified Resolution:** Setting `XDG_CONFIG_HOME=/tmp/xdg-cfg XDG_CACHE_HOME=/tmp/xdg-cache` allows `/usr/bin/chromium` to exit cleanly with code `0`; additionally, Playwright's bundled `Google Chrome for Testing 159.0.8154.6` (`~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`) and `chrome-headless-shell` operate reliably inside the sandbox without Crashpad failures.

## 3. Dependency Vulnerability Audit (`pnpm audit --prod`)

- Executed `pnpm audit --prod` against the live npm advisory registry: **18 advisories reported** (`4 low`, `7 moderate`, `6 high`, `1 critical`) stemming from the pinned `astro@5.18.2` / `sharp@0.34.5` release line (advisories patched in Astro 7.x / Sharp 0.35.0+).
- **Mitigation Applied in V2:** Retained Astro 5 per project constraint ("The existing stack includes Astro 5... Do not blindly upgrade all dependencies"), removed runtime/build AVIF image generation in favor of Sharp WebP on trusted local repository photography only, and documented the Astro 5 -> 7 upgrade path for future maintenance windows.
