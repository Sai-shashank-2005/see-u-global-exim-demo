# V2 Component Architecture — SEEU Global Exim

## 1. Astro-First Component Tree

- **Layout (`src/layouts/BaseLayout.astro`):** Hosts `<ClientRouter fallback="swap" />`, self-hosted fonts, SEO/OpenGraph/JSON-LD, skip link, persistent `<Preloader />`, persistent `<PageTransition />`, `<ScrollProgress />`, `<ContactBar />`, `<Navbar />`, `<MobileNavigation />`, `<Footer />`, and `<BackToTop />`.
- **Reusable Primitives (`src/components/ui/`):**
  - `PremiumButton.astro`: Polymorphic (`<a>` / `<button>`) CTA primitive with `gold`, `navy`, `outline-light`, `outline-dark` variants, sheen sweep, directional icon slide, press state, and optional desktop `data-magnetic="true"` hook.
  - `SectionHeading.astro`: Unified eyebrow rule + `Cormorant Garamond` heading + optional description (`stack` or `split` layout, `light` or `dark` theme).
  - `ImageReveal.astro`: Sharp `<Picture formats={['avif', 'webp']} />` wrapped in GSAP clip-path curtain (`data-reveal-curtain`) and optional `transition:name` prop.
- **Branded Assets (`src/components/`):**
  - `BrandLogo.astro`: Exact paths from `Final-SEEU-Global.svg` (`2048x768`) with `dark-ink` / `light-ink` CSS variable theming and non-duplicate `data-logo-part` hooks.
  - `Preloader.astro`: First-visit Midnight Navy loader (`transition:persist="seeu-preloader"`).
  - `PageTransition.astro`: Internal navigation curtain (`transition:persist="seeu-page-transition"`).
- **Page Sections (`src/components/`):** `Hero.astro`, `TrustStrip.astro`, `AboutSection.astro`, `ProductShowcase.astro`, `Capabilities.astro`, `ProcessTimeline.astro`, `GlobalReach.astro`, `EnquiryForm.astro`, `Footer.astro`.
- **Pages (`src/pages/`):** `index.astro`, `products/[slug].astro` (with interactive Shipment Mode & Load configurator + cross-division links), `privacy.astro`, `terms.astro`, `404.astro`.
