# V2 Design Research & Creative Direction — SEEU Global Exim

## 1. Reference & Inspiration Synthesis

In addition to Nexphine (upper contact strip, refined loading cadence) and Nagai Chola Exports (cinematic image-led hero, immediate below-hero credibility), V2 research drew from editorial luxury, architecture, and logistics patterns cataloged across **Awwwards**, **SiteInspire**, **Codrops**, and **GSAP ScrollTrigger**:

1. **Editorial Typography & Architectural Restraint (SiteInspire / Frontend-Design Skill):**
   - High-contrast pairing between `Cormorant Garamond` display serifs and `Plus Jakarta Sans` UI copy, disciplined `< 72ch` prose measures, and clean hairline structural dividers instead of repetitive rounded cards.
2. **Curtain & Brand-Mark Page Transitions (Awwwards / Codrops / Astro ClientRouter):**
   - Replacing cold MPA page jumps with a Midnight Navy (`#00152E`) branded curtain overlay bearing the official inverted SEEU logo and Champagne Gold (`#D2B48C`) progress indicator, orchestrated across `astro:before-preparation` -> `astro:after-swap` -> `astro:page-load`.
   - Using `transition:name` visual continuity for Product Division titles & photography between `/` and `/products/[slug]`.
3. **Interactive Catalogue & Load Storytelling:**
   - Division category switcher + live quick-spec highlights on the homepage, plus an interactive Container Load & Incoterms® Selector (`20ft Dry`, `40ft High-Cube`, `LCL / Air`) on `/products/[slug]` detail pages.
4. **Precision Cartographic Global Reach:**
   - Upgrading blocky continent polygons to clean coastal vector silhouettes with animated dashed Bezier maritime arcs (`stroke-dashoffset` draw), origin port beacon pulse, and keyboard-accessible corridor tabs.
5. **Tactile Micro-Interactions (`gsap.quickTo` + CSS):**
   - Desktop-only subtle magnetic pull on primary `PremiumButton` CTAs (disabled on touch/reduced motion), animated directional arrow tracks, active-nav sliding underline, and floating-border form feedback.

## 2. Adopted vs. Rejected Patterns
- **Adopted:** Branded curtain overlay transitions, interactive division tabs, sticky capability index with live detail inspection, horizontal-to-vertical responsive 8-stage workflow timeline, and modular GSAP motion utilities.
- **Rejected:** Scroll-jacking (`Locomotive` / heavy smooth-scroll overrides), blanket WebGL canvas backgrounds on mobile, or synthetic SaaS KPI cards.
