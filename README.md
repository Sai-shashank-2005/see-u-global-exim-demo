# SEEU Global Exim — Agricultural & Food Export Trade Website

> Repository: `see-u-global-exim-demo` — International B2B agricultural and food export trade website engineered with **Astro 5**, **Strict TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, and **Zod**.

## Overview

SEEU Global Exim is built around the company's official shipping-container vector mark (`Final-SEEU-Global.svg`), combining Midnight Navy (`#002147`), Champagne Gold (`#B59A70` / `#D2B48C`), and Warm Ivory (`#FBF9F5`) across a multi-page B2B agricultural trade directory and enquiry workflow.

All unverified business particulars (email, phone, WhatsApp, office address, trade-desk hours, registration numbers, product grades, and export ports) are intentionally omitted or isolated behind environment configuration until confirmed by the business owner (see [docs/BUSINESS_INFORMATION_REQUIRED.md](docs/BUSINESS_INFORMATION_REQUIRED.md)).

## Screenshots

| Desktop Hero (`1440x900`) | Mobile Hero (`390x844`) |
|---|---|
| ![SEEU Global Exim Desktop Hero](docs/screenshots/v2-desktop-hero.png) | ![SEEU Global Exim Mobile Hero](docs/screenshots/v2-mobile-hero.png) |

| 7-Category Product Showcase | 27-Item Product Catalogue |
|---|---|
| ![Products Showcase](docs/screenshots/v2-section-products.png) | ![Full Product Catalogue](docs/screenshots/v2-products-catalogue.png) |

## Technology Stack

- **Framework:** Astro 5 (`output: 'static'`, `ClientRouter` transitions, Sharp WebP image optimization, `@astrojs/sitemap`)
- **Language:** Strict TypeScript (`astro/tsconfigs/strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`)
- **Styling:** Tailwind CSS v4 + centralized CSS design tokens + self-hosted `@fontsource` fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Motion:** Modular GSAP + ScrollTrigger (`src/scripts/motion/`) with session-aware preloader, hero reveal, image curtain, scrubbed 6-stage workflow rail, and `prefers-reduced-motion` support
- **Validation & Icons:** Zod + `@lucide/astro`
- **QA & Auditing:** Node Test Runner, Playwright, `@axe-core/playwright`, ESLint, Lighthouse

## Key Features

- Official `Final-SEEU-Global.svg` logo rendered across light and dark surfaces (`BrandLogo.astro`)
- Slim upper trade-desk bar + sticky transparent-to-solid navbar + accessible focus-trapped mobile drawer
- Cinematic maritime hero with trade-scope panel linking directly into the 7 product categories
- **7 Agricultural & Food Categories / 27 Supplied Products:** Fruits (2), Onions (1), Vegetables (5), Spices (10), Coconut (1), Rice and Pulses (7, noting Chickpeas as a legume/pulse), and Other Products (1 — Eggs)
- Interactive `/products` catalogue with live keyword search, category tabs, and `?category=` URL synchronization
- Dedicated `/products/[slug]` enquiry guide pages for all 27 items with `/?product=<slug>#contact` RFQ prefill
- 5 Trade Coordination Pillars, 6-stage Proposed Enquiry Workflow, and Buyer-Nominated Destination Trade Readiness
- Zod-validated Buyer RFQ Enquiry Form supporting `PUBLIC_ENQUIRY_ENDPOINT` delivery or honest structured RFQ brief copy / optional `mailto:` and WhatsApp handoff when unconfigured

## Project Structure

```text
├── Final-SEEU-Global.svg         # Official brand vector asset (preserved)
├── docs/                         # Architecture, business gap register, QA & implementation reports
├── public/                       # favicon.svg, robots.txt
├── src/
│   ├── assets/images/products/   # 30 Sharp-optimized WebP agricultural & trade assets
│   ├── components/               # Modular .astro UI sections and primitives
│   ├── config/site.ts            # Environment-backed site & contact configuration
│   ├── data/                     # Products (27 items / 7 categories), trust, capabilities, process, global reach
│   ├── layouts/BaseLayout.astro  # Shared SEO, fonts, JSON-LD, chrome, preloader, ClientRouter
│   ├── lib/
│   │   ├── enquiry.ts            # Zod RFQ schema, product prefill resolver & submission handler
│   │   └── productImages.ts      # Static WebP asset mappings for all 27 products & categories
│   ├── pages/                    # /, /products, /products/[slug] (x27), /privacy, /terms, /404
│   ├── scripts/motion/           # Modular GSAP, navigation, interactive filters, transitions
│   └── styles/global.css         # Design tokens & base typography
└── tests/                        # Unit tests (node:test) & Playwright E2E + axe-core suite
```

## Installation & Commands

```bash
pnpm install --frozen-lockfile
pnpm dev          # Start local dev server
pnpm typecheck    # Run astro check && tsc --noEmit
pnpm lint         # Run ESLint
pnpm build        # Build 32 static routes & optimized WebP assets in dist/
pnpm preview      # Preview production build
pnpm test:e2e     # Run Playwright + axe-core QA suite
node --test tests/unit/enquiry.test.ts
```

## Environment Variables

Copy `.env.example` to `.env` and populate only verified business details:

- `PUBLIC_SITE_URL` — Verified canonical production URL (defaults provisionally to `https://seeuglobalexim.com` when unset)
- `PUBLIC_CONTACT_EMAIL` — Verified trade-desk email address (`null` / hidden when unset)
- `PUBLIC_CONTACT_PHONE` — Verified international phone line (`null` / hidden when unset)
- `PUBLIC_WHATSAPP_NUMBER` — Verified WhatsApp business number (`null` / hidden when unset)
- `PUBLIC_OFFICE_ADDRESS` — Verified registered office address (`null` / marked pending when unset)
- `PUBLIC_TRADE_DESK_HOURS` — Verified trade-desk hours & time zone (`null` / hidden when unset)
- `PUBLIC_LINKEDIN_URL` — Verified official LinkedIn profile URL (`null` / omitted when unset)
- `PUBLIC_ENQUIRY_ENDPOINT` — Backend RFQ POST endpoint URL (activates structured brief handoff when unset)

## Deployment

Configured for static deployment via `vercel.json` (with security headers) and `wrangler.jsonc`. See [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) and [docs/PRODUCTION_READINESS.md](docs/PRODUCTION_READINESS.md).
