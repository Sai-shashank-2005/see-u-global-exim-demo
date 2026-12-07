# V2 Deep Project Audit — SEEU Global Exim

**Branch:** `feat/seeu-premium-experience-v2` (base commit `370e79f`)  
**Audited Baseline:** V1 Astro 5 static build (`pnpm typecheck`, `pnpm lint`, `pnpm build`, `pnpm test:e2e`, Lighthouse `91/100/100/100`).

## 1. Existing Architecture Strengths (Preserved)
- Clean Astro 5 + strict TypeScript + Tailwind CSS v4 + GSAP + Zod + Sharp stack.
- Preserved official vector logo (`Final-SEEU-Global.svg`) wrapped in `BrandLogo.astro` with valid non-duplicate attributes and accessible contrast treatments (`dark-ink` / `light-ink`).
- Honest centralized content model (`src/config/site.ts`, `src/data/*.ts`) with zero fabricated certificates, stats, or testimonials.
- Verified `axe-core` WCAG 2.2 AA compliance (`0` serious/critical issues) and zero horizontal overflow (`360px`–`1920px`).

## 2. Visual, Interactive & Architectural Gaps Identified for V2

| Area | V1 Limitation | V2 Upgrade Target |
|---|---|---|
| **Page Navigation** | Standard MPA full-page reloads; `motion.ts` binds only `DOMContentLoaded` | Adopt Astro `ClientRouter` (`astro:transitions`) + branded Midnight Navy/SEEU logo overlay transition orchestrated with GSAP lifecycle (`astro:before-preparation` -> `astro:page-load`) |
| **Component Primitives** | Inline button/heading markup duplicated across sections; monolithic 450-line `motion.ts` | Extract `PremiumButton.astro`, `SectionHeading.astro`, `ImageReveal.astro`, `PageTransition.astro`, and modular `src/scripts/motion/*` utilities |
| **Product Imagery** | Divisions 03 & 04 lacked real photography due to earlier DNS outage | Source & optimize real commercial photography for Textiles & Eco-Substrates via Sharp (AVIF + WebP); eliminate text-only fallback cards |
| **Products & Detail Pages** | Static 2+2 layout; static detail pages | Add interactive category filtering / spotlight preview, `transition:name` visual continuity, and interactive container/load spec tabs on `/products/[slug]` |
| **Global Reach Map** | Coarse boxy geometric continent polygons | Upgrade to refined cartographic silhouette & animated Bezier maritime arc paths with interactive hover/click state feedback |
| **Capabilities & Process** | Passive stacked cards and static 4x2 grid | Interactive capability spotlight + progressive animated 8-stage timeline with active step inspector and mobile vertical spine |
| **Micro-Interactions** | Minimal button hover & basic card borders | Unified micro-interaction system: directional arrow tracks, subtle desktop-only magnetic button response, animated nav underlines, form floating-focus borders & validation polish |
| **Chromium Stability** | System `/usr/bin/chromium` crashed under sandbox with `chrome_crashpad_handler: --database is required` | Confirmed root cause: read-only `$HOME/.config/chromium` inside sandbox; resolved via `XDG_CONFIG_HOME=/tmp/...` or Playwright's bundled `Google Chrome for Testing` |
