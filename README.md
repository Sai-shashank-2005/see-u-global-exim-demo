# SEEU Global Exim — International Import & Export Website

> Repository: `see-u-global-exim-demo` — Premium international trade digital platform engineered with **Astro**, **Strict TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, and **Zod**.

## Overview

SEEU Global Exim is built around the company's official shipping-container vector mark (`Final-SEEU-Global.svg`), combining Midnight Navy (`#002147`), Champagne Gold (`#B59A70` / `#D2B48C`), and Warm Ivory (`#FBF9F5`) across a conversion-focused multi-page international buyer experience.

## Screenshots

| Desktop Hero (`1440x900`) | Mobile Hero (`390x844`) |
|---|---|
| ![SEEU Global Exim Desktop Hero](docs/screenshots/desktop-hero.png) | ![SEEU Global Exim Mobile Hero](docs/screenshots/mobile-hero.png) |

| Products & Trade Divisions | Global Freight Corridors |
|---|---|
| ![Products Showcase](docs/screenshots/section-products.png) | ![Global Freight Corridors](docs/screenshots/section-global-reach.png) |

## Technology Stack

- **Framework:** Astro 5 (`output: 'static'`, Sharp WebP image optimization, `@astrojs/sitemap`)
- **Language:** Strict TypeScript (`astro/tsconfigs/strict`)
- **Styling:** Tailwind CSS v4 + centralized CSS design tokens + self-hosted `@fontsource` fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Motion:** GSAP + ScrollTrigger (session-aware branded preloader, hero reveal, image curtain, scrubbed 8-stage workflow rail, `prefers-reduced-motion` support)
- **Validation & Icons:** Zod + `@lucide/astro`
- **QA & Auditing:** Node Test Runner, Playwright, `@axe-core/playwright`, ESLint, Lighthouse

## Key Features

- Official `Final-SEEU-Global.svg` logo rendered cleanly across light and dark surfaces (`BrandLogo.astro`)
- Slim upper trade-desk contact strip + transparent-to-solid sticky navbar + accessible mobile drawer
- Cinematic image-led maritime hero with directional Midnight Navy gradient scrim
- Trust & governance strip, editorial About section, asymmetric Products Showcase, and dedicated `/products/[slug]` specification dossier routes
- Layered Capabilities section, 8-stage animated Operational Process timeline, and interactive Global Reach freight corridor map
- Zod-validated Buyer RFQ Enquiry Form with honest submission abstraction (`PUBLIC_ENQUIRY_ENDPOINT` + structured `mailto:` / clipboard / optional WhatsApp handoff)
- Centralized placeholder configuration (`src/config/site.ts`, `src/data/`) with zero fabricated claims

## Project Structure

```text
├── Final-SEEU-Global.svg     # Official brand vector asset (preserved)
├── docs/                     # Audit, Content Inventory, Design System, Architecture, QA & Readiness docs
├── public/                   # favicon.svg, robots.txt
├── src/
│   ├── assets/images/        # Local commercial photography optimized via Sharp
│   ├── components/           # Modular Astro UI components
│   ├── config/site.ts        # Environment-backed site & contact configuration
│   ├── data/                 # Trust, Products, Capabilities, Process, Global Reach data
│   ├── layouts/              # BaseLayout.astro (SEO, JSON-LD, fonts, preloader)
│   ├── lib/enquiry.ts        # Zod RFQ schema & submission abstraction
│   ├── pages/                # /, /products/[slug], /privacy, /terms, /404
│   ├── scripts/motion.ts     # GSAP, navigation, corridor tabs, and form logic
│   └── styles/global.css     # Design tokens & base typography
└── tests/                    # Unit & Playwright E2E + axe-core tests
```

## Installation & Commands

```bash
pnpm install
pnpm dev          # Start local dev server
pnpm typecheck    # Run astro check && tsc --noEmit
pnpm lint         # Run ESLint
pnpm build        # Build static output in dist/
pnpm preview      # Preview production build
pnpm test:e2e     # Run Playwright + axe-core QA suite
node --test tests/unit/enquiry.test.ts
```

## Environment Variables

Copy `.env.example` to `.env` and configure verified production values:

- `PUBLIC_SITE_URL` — Canonical site URL
- `PUBLIC_CONTACT_EMAIL` — Verified trade desk email
- `PUBLIC_CONTACT_PHONE` — Verified international phone line (optional)
- `PUBLIC_WHATSAPP_NUMBER` — Verified WhatsApp number for direct buyer chat (optional)
- `PUBLIC_OFFICE_ADDRESS` — Verified corporate/warehouse address
- `PUBLIC_ENQUIRY_ENDPOINT` — Backend RFQ endpoint URL (optional; structured email/brief handoff activates automatically when omitted)

## Deployment

Configured for zero-config Vercel static deployment via `vercel.json` with production security headers. See [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) and [docs/PRODUCTION_READINESS.md](docs/PRODUCTION_READINESS.md).
