# Architecture — SEEU Global Exim

## 1. Framework & Rendering Model

- **Primary Framework:** Astro (`output: 'static'`) — renders every page into clean semantic HTML at build time with zero framework runtime overhead.
- **TypeScript:** Strict mode (`astro/tsconfigs/strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`).
- **Styling:** Tailwind CSS v4 via `@tailwindcss/vite`, layered with centralized CSS tokens (`src/styles/global.css`) and locally bundled `@fontsource` typography (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`).
- **Client Interactivity:** Isolated inside `src/scripts/motion.ts` (GSAP + ScrollTrigger choreography, IntersectionObserver active nav highlighting, mobile drawer focus management, corridor tab switching, and Zod-validated buyer RFQ submission).

## 2. Directory Structure

```text
see-u-global-exim-demo/
├── Final-SEEU-Global.svg          # Untouched official repository brand vector
├── astro.config.mjs               # Astro + Sharp + Tailwind + Sitemap config
├── eslint.config.mjs              # ESLint 9 + Astro + TypeScript rules
├── playwright.config.ts           # Playwright E2E & axe-core runner
├── vercel.json                    # Vercel deployment & security headers
├── public/
│   ├── favicon.svg                # Derived container-S brand icon
│   └── robots.txt                 # Crawler directives & sitemap reference
├── src/
│   ├── assets/images/             # Local commercial-licensed imagery (Astro Sharp -> WebP)
│   ├── components/                # Modular .astro UI sections
│   ├── config/site.ts             # Centralized business & env configuration
│   ├── data/                      # Typed business content modules
│   ├── layouts/BaseLayout.astro   # Shared SEO, fonts, JSON-LD, chrome, preloader
│   ├── lib/enquiry.ts             # Zod schema & honest RFQ submission abstraction
│   ├── pages/                     # Home, /products/[slug], /privacy, /terms, /404
│   ├── scripts/motion.ts          # GSAP + ScrollTrigger + interactive controllers
│   └── styles/global.css          # Tailwind v4 theme tokens & base rules
└── tests/e2e/site.spec.ts         # Playwright E2E, responsive, visual & axe-core tests
```

## 3. Brand Logo & Asset Strategy

- `src/components/BrandLogo.astro` embeds the exact vector geometry from `Final-SEEU-Global.svg` (`viewBox="0 0 2048 768"`), parameterizing only ink colors (`#002147` on light surfaces, `#FBF9F5` on Midnight Navy surfaces) while preserving the Champagne Gold Vel spear (`#D2B48C`) and replacing duplicate SVG IDs with `data-logo-part` attributes so multiple instances on a single document remain 100% WCAG/HTML valid.
- All local photographs in `src/assets/images/` are processed at build time via `astro:assets` (`sharp`) into responsive WebP variants with explicit dimensions, `fetchpriority="high"` on the hero image, and `loading="lazy"` below the fold.

## 4. Enquiry Submission Architecture

1. Client inputs are validated strictly against `enquirySchema` (`zod`), including a hidden honeypot field (`website`).
2. `submitEnquiry()` checks `PUBLIC_ENQUIRY_ENDPOINT`.
   - **When configured:** Sends a structured JSON `POST` payload to the production backend/serverless endpoint and renders the returned reference ID.
   - **When unconfigured:** Explicitly informs the user that automated SMTP/API transport awaits backend configuration, and generates a structured RFQ brief with one-click `mailto:` handoff, clipboard copy, and optional WhatsApp handoff (`PUBLIC_WHATSAPP_NUMBER`).
