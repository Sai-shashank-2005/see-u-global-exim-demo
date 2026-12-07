# V2 Signature Page Transitions — SEEU Global Exim

## 1. Astro `ClientRouter` Integration

`BaseLayout.astro` enables Astro's official `<ClientRouter fallback="swap" />` from `astro:transitions`, while `Preloader.astro` and `PageTransition.astro` carry `transition:persist` so brand chrome survives DOM swaps without resetting.

## 2. Lifecycle Orchestration (`src/scripts/motion/index.ts` & `transitions.ts`)

1. **`astro:before-preparation`:**
   - Evaluates `shouldInterceptRoute(from, to)`: intercepts cross-route navigations (`/` -> `/products/agro-commodities`, `/privacy`, `/terms`, browser back/forward) while letting same-page `#hash` anchor jumps scroll natively without flashing the curtain.
   - Wraps `prepEvent.loader` with `playTransitionCover(to)`: slides the Midnight Navy (`#00152E`) overlay into view (`yPercent: 100 -> 0`), displays the inverted official SEEU logo, updates the monospace destination indicator (`Division · agro commodities`), and animates the Champagne Gold progress hairline.
2. **`astro:before-swap`:**
   - Calls `cleanupNavigation()`, `cleanupMicroInteractions()`, and `cleanupSectionAnimations()` (`mm.revert()` + `ScrollTrigger.getAll().forEach(t => t.kill())`) so zero stale triggers or event listeners leak across swaps.
3. **`astro:after-swap`:**
   - Calls `syncScrollChrome()` immediately so the header's transparent-over-hero vs solid-ivory state matches the destination route before paint.
4. **`astro:page-load`:**
   - Rebinds interactive modules, micro-interactions, and ScrollTriggers on the new DOM, completes the gold bar to `100%`, sweeps the Midnight Navy overlay upward (`yPercent: -100`), triggers destination hero entrance, and runs `ScrollTrigger.refresh()`.

## 3. Resilience & Accessibility Guards
- A `1400ms` safety timeout resets `seeu-page-transition` to `yPercent: 100, autoAlpha: 0, pointerEvents: 'none'` if any navigation is aborted or delayed.
- Under `prefers-reduced-motion: reduce`, `playTransitionCover()` resolves immediately so navigation is instantaneous.
- `transition:name` connects Product Division photography and titles cleanly between `/` and `/products/[slug]`.
