# SEEU Global Exim

International B2B agricultural and food export website for **SEEU Global Exim**, built with Astro 5, TypeScript, Tailwind CSS v4, GSAP, and Zod.

## Preview

| Desktop Hero | Mobile Hero |
|---|---|
| ![Desktop Hero](docs/screenshots/v2-desktop-hero.png) | ![Mobile Hero](docs/screenshots/v2-mobile-hero.png) |

| Products Showcase | Product Catalogue |
|---|---|
| ![Products Showcase](docs/screenshots/v2-section-products.png) | ![Product Catalogue](docs/screenshots/v2-products-catalogue.png) |

## Overview

- **Categories & Catalogue:** 2 core categories (`Spices`, `Agro Products`) across 6 supplied products — Dried Red Chillies, Turmeric, Black Pepper, Cumin & Coriander, Tamarind, and Coconut Products.
- **Routes:** `/` (homepage), `/about`, `/products`, `/products/[slug]`, `/contact`, `/privacy`, `/terms`, and `/404`.
- **Enquiry Flow:** Zod-validated RFQ form supporting `PUBLIC_ENQUIRY_ENDPOINT` submission or structured brief handoff (`Copy RFQ`, optional `mailto:`, and WhatsApp).
- **Compliance & Assets:** Self-hosted `@fontsource` fonts, Sharp-optimized WebP imagery, direct `@lucide/astro/icons/*` imports, and accessible focus/reduced-motion support.

## Project Structure

```text
├── Final-SEEU-Global.svg     # Official brand vector logo
├── docs/
│   ├── BUSINESS_INFORMATION_REQUIRED.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── PRODUCTION_READINESS.md
│   └── screenshots/          # Verified desktop, tablet, and mobile QA captures
├── public/                   # Static assets (favicon.svg, robots.txt)
├── src/
│   ├── assets/images/products/
│   ├── components/           # Section and UI components (.astro)
│   ├── config/site.ts        # Environment-backed site and contact config
│   ├── data/                 # Structured copy and product catalogue data
│   ├── layouts/BaseLayout.astro
│   ├── lib/                  # RFQ validation and static image mappings
│   ├── pages/                # Static routes (/, /about, /products, /contact, legal)
│   ├── scripts/motion/       # GSAP animations, navigation, and UI interactions
│   └── styles/global.css     # Tailwind v4 theme tokens and base styles
└── tests/                    # Unit tests (node:test) & Playwright + axe-core suite
```

## Commands

```bash
pnpm install --frozen-lockfile
pnpm dev          # Start local dev server (http://localhost:4321)
pnpm typecheck    # Run astro check && tsc --noEmit
pnpm lint         # Run ESLint
pnpm build        # Build static site into dist/
pnpm preview      # Preview production build
pnpm test:e2e     # Run Playwright + axe-core QA suite
node --test tests/unit/enquiry.test.ts
```

## Environment Variables

Copy `.env.example` to `.env` and set verified business details before production deployment (see [docs/BUSINESS_INFORMATION_REQUIRED.md](docs/BUSINESS_INFORMATION_REQUIRED.md)):

- `PUBLIC_SITE_URL`
- `PUBLIC_CONTACT_EMAIL`
- `PUBLIC_CONTACT_PHONE`
- `PUBLIC_WHATSAPP_NUMBER`
- `PUBLIC_OFFICE_ADDRESS`
- `PUBLIC_TRADE_DESK_HOURS`
- `PUBLIC_LINKEDIN_URL`
- `PUBLIC_ENQUIRY_ENDPOINT`

## Deployment

Configured for static hosting via `vercel.json` and `wrangler.jsonc`. See [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) and [docs/PRODUCTION_READINESS.md](docs/PRODUCTION_READINESS.md).
