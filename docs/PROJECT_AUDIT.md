# Project Audit — SEEU Global Exim

## 1. Repository & Environment Overview

- **Repository Path:** `/home/shashank/system-designing/see-u-global-exim-demo`
- **Git Branch:** `main` (tracking `origin/main` at `https://github.com/Sai-shashank-2005/see-u-global-exim-demo.git`)
- **Base Commit:** `69015f1` (`Initial commit`)
- **Uncommitted / Untracked User Assets:**
  - `Final-SEEU-Global.svg` (15,077 bytes) — Official company vector logo created in Inkscape (`SEEU_GLOBAL_EXIM_7_organized.svg`, `2048x768` viewBox). **Preserved intact.**
- **Existing Files:**
  - `README.md` (`# see-u-global-exim-demo\nsample website`)
  - `Final-SEEU-Global.svg`
- **System Environment:**
  - Node.js `v24.22.3`
  - pnpm (`~/.config/nvm/versions/node/v24.22.3/bin/pnpm`) & npm `11.19.1`
  - Headless browsers available: `/usr/bin/chromium`, `/usr/bin/firefox`, and Playwright Chromium cache (`~/.cache/ms-playwright/chromium-1255`, `chromium_headless_shell-1255`)

## 2. Initial Architecture & Technical Debt

- **Existing Framework:** None initialized (`package.json`, `astro.config.*`, `tsconfig.json`, and `src/` do not yet exist).
- **Existing Design System / Components / Routes:** None.
- **Technical Debt / Gaps Identified:**
  1. No build pipeline, strict TypeScript setup, or linting/formatting configuration.
  2. No Astro project structure, design tokens, or SEO infrastructure (`sitemap`, `robots.txt`, structured data).
  3. Brand asset (`Final-SEEU-Global.svg`) contains Inkscape editor metadata and `display:none` hidden draft paths (`path8`, `path5-6`, `path1-1`, `path28`), plus relies exclusively on Midnight Navy (`#002147`) and Champagne Gold (`#d2b48c`) — meaning a light/inverted treatment is required for dark `#002147` backgrounds (preloader, dark navbar state, footer) while preserving exact vector geometry.
  4. No verified company catalog, contact endpoints, registrations, or backend enquiry transport exist in the repository yet (must be isolated in centralized configuration/data files with explicit placeholders).

## 3. Target Architecture & Dependencies

- **Mandatory Primary Framework:** **Astro** (static-first output, `.astro` components, Astro asset optimization via `astro:assets` / Sharp, strict TypeScript).
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/vite` or `@astrojs/tailwind`, configured cleanly with centralized CSS design tokens).
- **Motion Engine:** `gsap` (with `ScrollTrigger`) as the primary animation engine, respecting `prefers-reduced-motion` and Astro lifecycle cleanup.
- **Icons & Validation:** `lucide-astro` (or inline optimized Lucide SVGs / `lucide`) and `zod` for strict enquiry schema validation.
- **Selective Interactivity:** Minimal vanilla TypeScript islands / Astro scripts (or selective React island only where stateful interactive UI genuinely benefits — keeping client JS minimal for Core Web Vitals).
- **QA & Auditing Toolchain:** `playwright` (`@playwright/test`), `axe-core` (`@axe-core/playwright`), `lighthouse`, ESLint + Prettier / `astro check` + `tsc --noEmit`.
- **Deployment Target:** Vercel-compatible static/hybrid build (`@astrojs/vercel` or static `dist/` with `vercel.json` security headers).

## 4. Risks & Mitigation Strategy

| Risk | Impact | Mitigation |
|---|---|---|
| Missing verified business details (products, IEC/ISO registrations, address, phone, email) | Risk of publishing fabricated corporate claims | Centralize all business data in `src/data/` and `src/config/site.ts`; label unconfirmed placeholders transparently and avoid fabricating numbers, certifications, or testimonials. |
| No live backend/SMTP credentials for buyer enquiry form | Form could appear broken or falsely confirm email delivery | Implement Zod-validated form + documented `/api/enquiry` or webhook integration abstraction + honest client-side export/mailto/WhatsApp-ready handoff when backend endpoint is unconfigured. |
| Logo contrast on dark `#002147` surfaces | `#002147` paths disappear against `#002147` hero/preloader/footer | Generate a dedicated dark-surface SVG treatment (`#FBF9F5` Warm Ivory replacing `#002147`, preserving `#d2b48c` Vel spear and exact path geometry) while keeping `Final-SEEU-Global.svg` untouched. |
| GSAP + ScrollTrigger layout shifts or invisible content without JS | Content hidden or broken triggers on image load | Default content visible in CSS; progressively enhance via `.gsap-ready` / `gsap.from()` safely, run `ScrollTrigger.refresh()` after fonts/images settle, and disable motion under `prefers-reduced-motion: reduce`. |
| Unoptimized external stock photos | Slow LCP, broken hotlinks, CLS | Download properly licensed commercial-use images locally into `src/assets/images/` and process via Astro `<Image />` / `<Picture />` with explicit dimensions and WebP/AVIF output. |

## 5. Implementation Strategy

1. Inspect design references (`nexphine.com` and `nagaicholaexports.co.in`) for motion cadence, navigation contact strip, and image-led export storytelling.
2. Establish verified content inventory (`docs/CONTENT_INVENTORY.md`) and brand-aligned design system (`docs/DESIGN_SYSTEM.md`).
3. Scaffold Astro + Strict TypeScript + Tailwind CSS + GSAP + Zod + QA tooling.
4. Source and optimize authentic maritime/logistics/export photography into `src/assets/images/`.
5. Implement complete multi-section experience + product/division routes + enquiry experience + SEO + security headers.
6. Run `astro check`, `tsc`, ESLint, `astro build`, Playwright E2E + responsive matrix, `axe-core` accessibility audit, Lighthouse audit, and visual screenshot inspection before finalizing.
