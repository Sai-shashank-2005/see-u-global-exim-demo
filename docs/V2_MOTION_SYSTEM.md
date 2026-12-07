# V2 Motion & Micro-Interaction System — SEEU Global Exim

## 1. Modular Script Architecture (`src/scripts/motion/`)

| Module | Responsibility |
|---|---|
| `tokens.ts` | Registers `ScrollTrigger`, centralizes `MOTION_TOKENS` (easings, durations, staggers, media queries), and `prefersReducedMotion()` |
| `preloader.ts` | First-session Midnight Navy preloader timeline (container rib stagger + Vel spear glide + progress bar + upward wipe) with 1650ms failsafe |
| `transitions.ts` | Coordinates `ClientRouter` route curtain wipes and route-label updates across `astro:before-preparation` / `astro:page-load` |
| `navigation.ts` | Transparent-to-solid scroll header sync, `scroll-progress-bar`, `back-to-top`, IntersectionObserver active link tracking, and mobile drawer |
| `microinteractions.ts` | Desktop-only `gsap.quickTo()` magnetic CTA response (`pointer: fine` guard + reduced-motion skip + full cleanup) |
| `sections.ts` | `gsap.matchMedia()` responsive section entrances, hero desktop parallax, clip-path curtains, scrubbed timeline rail, and `ScrollTrigger` cleanup |
| `interactive.ts` | Division filter tabs, Capability Protocol inspector, Process stage checkpoint selector, Global Reach corridor tabs, Detail load format tabs, and Zod RFQ form |
| `index.ts` | Single global lifecycle guard (`window.__seeuLifecycleBound`) wiring all Astro transition events |

## 2. GSAP Performance & Safety Rules Applied
- Only compositor-friendly `transform` aliases (`x`, `y`, `yPercent`, `scale`, `scaleX`, `scaleY`) and `autoAlpha` are animated.
- Below-the-fold `gsap.from()` tweens use `immediateRender: false` so elements never remain trapped invisible.
- `gsap.matchMedia()` cleanly separates desktop (`>=1024px`) and mobile (`<1024px`) distances and disables hero parallax on mobile.
- `prefers-reduced-motion: reduce` disables GSAP entrances, magnetic pointers, and curtain transitions while keeping all content immediately visible.
