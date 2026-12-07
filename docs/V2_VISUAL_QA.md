# V2 Visual QA Log — SEEU Global Exim

Every V2 screenshot in `docs/screenshots/v2-*.png` was inspected directly during testing:

| Screenshot | Verified Elements | Visual Defects Found & Fixed |
|---|---|---|
| `v2-preloader.png` | Midnight Navy `#00152E` preloader, centered Warm Ivory inverted official logo (`Final-SEEU-Global.svg`), Champagne Gold Vel spear, progress hairline | Tightened cold-load sequence to ~760ms and added `ensurePreloaderSynced()` in `astro:after-swap` so `ClientRouter` returns to `/` never leave `#seeu-preloader` covering the page |
| `v2-desktop-hero.png` | Upper ContactBar, transparent-over-hero light-ink header, architectural border frame, serif display headline, Trade Execution Desk panel with 4 direct division quick-links | Replaced AVIF hero `<Picture>` (`105kB` @ 768w) with responsive WebP (`14kB` @ 480w / `30kB` @ 768w) for crisp LCP (`2.8s`) |
| `v2-mobile-hero.png` & `v2-tablet-hero.png` | 390px and 768px stacking, legible typography, zero horizontal overflow | Wrapped desktop `Get a Quote` button in `<div class="hidden sm:block">` so Tailwind `inline-flex` in `PremiumButton` did not override `hidden` on 390px mobile |
| `v2-mobile-nav-open.png` | Full-height Midnight Navy drawer, inverted logo, numbered links `01–06`, `Request Export Quote` CTA | Smooth panel slide + Escape/backdrop close verified |
| `v2-section-about.png` | Dual-photo spread (`about-cargo-logistics.jpg` + `about-warehouse-dispatch.jpg`) with overlapping Trade Governance plaque | Balanced column proportions and curtain reveal confirmed |
| `v2-section-products.png` & `v2-product-detail.png` | Interactive Division Filter Bar, asymmetric lead Division 01 spread + 3-column Divisions 02–04 with authentic Textiles & Coir fiber photos, detail page Shipment Mode tabs | Confirmed all 4 divisions load crisp WebP photography with zero broken crops |
| `v2-section-capabilities.png` | Sticky left Active Execution Protocol card synced to interactive 5-pillar tablist | Confirmed contrast and sticky alignment |
| `v2-section-process.png` | 8-stage timeline with Champagne Gold progress rail and bottom checkpoint summary bar | Confirmed active border/badge styling |
| `v2-section-global-reach.png` | Precision coastal silhouette cartography map, origin beacon, Bezier lane arcs, interactive region tabs | Confirmed interactive port switching |
| `v2-section-contact.png` & `v2-section-footer.png` | Split enquiry form, clean Trade Desk Protocol card, Midnight Navy footer | Updated `.link-editorial::after` default `scaleX(0)` so multi-line footer links show zero partial baseline marks prior to hover |
