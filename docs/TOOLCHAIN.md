# Toolchain & Dependencies — SEEU Global Exim

## 1. Core Stack

| Tool / Package | Version | Purpose | Official Reference |
|---|---|---|---|
| `astro` | `^5.7.10` (`5.18.2` installed) | Static-first multi-page site generator & Sharp image optimization | https://docs.astro.build |
| `typescript` | `^5.8.3` (`5.9.3` installed) | Strict static type checking | https://www.typescriptlang.org |
| `@astrojs/check` | `^0.9.4` | `.astro` component template & script type checking | https://docs.astro.build/en/guides/typescript/ |
| `tailwindcss` + `@tailwindcss/vite` | `^4.1.4` | Utility CSS & CSS custom-property design tokens | https://tailwindcss.com |
| `gsap` | `^3.13.0` | Preloader choreography, hero reveal & ScrollTrigger timelines | https://gsap.com/docs/v3/ |
| `zod` | `^3.24.3` | Strict runtime schema validation for buyer RFQs | https://zod.dev |
| `@lucide/astro` | `^0.511.0` | Crisp tree-shaken UI & trade-desk vector icons | https://lucide.dev |
| `@astrojs/sitemap` | `^3.3.0` | Automated XML sitemap generation (`sitemap-index.xml`) | https://docs.astro.build/en/guides/integrations-guide/sitemap/ |
| `@fontsource/*` | `^5.2.5` | Self-hosted Cormorant Garamond, Plus Jakarta Sans & JetBrains Mono | https://fontsource.org |

## 2. Quality Assurance, Accessibility & Auditing

| Tool / Package | Version | Purpose |
|---|---|---|
| `@playwright/test` | `^1.52.0` (`1.57.0` installed) | End-to-end functional, responsive & screenshot testing |
| `@axe-core/playwright` | `^4.10.2` | Automated WCAG 2.2 AA accessibility auditing |
| `lighthouse` | `^12.6.0` | Production Core Web Vitals, SEO, Best Practices & Accessibility audit |
| `eslint` + `eslint-plugin-astro` | `^9.25.1` / `^1.3.1` | Static code quality and Astro template linting |

## 3. Project Commands

```bash
pnpm dev          # Start local Astro development server
pnpm typecheck    # Run astro check + tsc --noEmit
pnpm lint         # Run ESLint across TS & Astro files
pnpm build        # Build optimized static output in dist/
pnpm preview      # Preview production dist/ locally
pnpm test:e2e     # Execute Playwright + axe-core QA suite
```
