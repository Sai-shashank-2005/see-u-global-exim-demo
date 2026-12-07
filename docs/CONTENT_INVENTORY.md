# Content Inventory & Verification Register — SEEU Global Exim

> **Policy:** No certifications, registration numbers, export volumes, client testimonials, partner logos, or destination claims are fabricated. All unconfirmed items are isolated in `src/config/site.ts` and `src/data/` for effortless replacement prior to production launch.

## 1. Verified Assets & Brand Facts

| Item | Status | Source | Notes |
|---|---|---|---|
| Brand Name | **Verified** | `Final-SEEU-Global.svg` | "SEEU GLOBAL EXIM" |
| Official Logo Geometry | **Verified** | `Final-SEEU-Global.svg` (`2048x768`) | Isometric 7-rib shipping container forming `S`, perspective `EEU`, `GLOBAL EXIM` with champagne gold Vel spear crossing the `X` |
| Primary Brand Color | **Verified** | `Final-SEEU-Global.svg` (`#002147`) | Midnight Navy / Midnight Indigo (`inkscape:export-filename="last-final-draft-MidnightIndigo-WarmIvoryBG.png"`) |
| Secondary Brand Color | **Verified** | `Final-SEEU-Global.svg` (`#d2b48c` / `#b59a70`) | Champagne Gold / Warm Tan (`Vel spear - champagne gold`) |
| Surface Contrast Direction | **Verified** | `Final-SEEU-Global.svg` filename | Warm Ivory (`WarmIvoryBG`) paired with Midnight Navy |

## 2. Unverified / Pending Business Information (Placeholders Isolated in Config)

| Category | Current Placeholder Handling | Verification Status | File Location |
|---|---|---|---|
| Official Domain & Canonical URL | Configurable `PUBLIC_SITE_URL` (default `https://seeuglobalexim.com`) | **Pending confirmation** | `src/config/site.ts` |
| Official Email Address | Configurable `trade@seeuglobalexim.com` (marked pending verification) | **Pending confirmation** | `src/config/site.ts` |
| Official Phone & WhatsApp Number | Disabled/guarded until valid `PUBLIC_WHATSAPP_NUMBER` & `PUBLIC_CONTACT_PHONE` env/config values are supplied; displays clear "Direct Trade Desk — Configure Phone/WhatsApp" placeholder in non-production state without faking a real number | **Pending confirmation** | `src/config/site.ts` |
| Registered Office / Warehouse Address | Marked `[Registered Export Office Address — Pending Confirmation]` | **Pending confirmation** | `src/config/site.ts` |
| Business Registrations (IEC, GST, RCMC, FSSAI, APEDA, ISO) | Presented as **Compliance & Readiness Standards** (Standard Export Documentation Readiness: Commercial Invoice, Packing List, Certificate of Origin, Bill of Lading, Pre-Shipment Inspection) without fabricating registration IDs | **Pending confirmation** | `src/data/trust.ts` |
| Product Portfolio & Divisions | Structured as **Configurable Export Divisions** (Agro & Spices, Industrial & Engineering Components, Textiles & Apparel, Packaging & Coco/Eco Materials) with clear scope notes indicating buyer-specific sourcing and specification confirmation | **Pending final product catalogue confirmation** | `src/data/products.ts` |
| Target Export Markets & Corridors | Presented as **Global Sea & Air Trade Corridors** (Middle East, Europe, Southeast Asia, North America, Africa — framed as multimodal ocean/air freight capability corridors rather than fabricated past shipment counts) | **Pending confirmed market list** | `src/data/globalReach.ts` |
| Shipment Metrics / Years in Operation / Testimonials | **Omitted intentionally** — zero fabricated KPI counters ("500+ clients", "15 years", "10,000 TEU") or fake reviews | **Not applicable until supplied** | — |
| Backend Form Endpoint / SMTP | Configured via `PUBLIC_ENQUIRY_ENDPOINT` or Astro `/api/enquiry` webhook (`ENQUIRY_WEBHOOK_URL` / Resend/SMTP env vars); defaults to explicit structured enquiry validation + mailto/copy-brief fallback when unconfigured | **Pending deployment credentials** | `src/lib/enquiry.ts`, `src/config/site.ts` |

## 3. Section Content Mapping

1. **Top Contact Bar & Navigation:** Brand logo (`Final-SEEU-Global.svg`), concise trade-desk email/hours indicator, primary links (`Home`, `About`, `Products`, `Capabilities`, `Global Reach`, `Contact`), and `Request Quote` CTA.
2. **Hero Section:** Containerized ocean-freight & international export visual composition with headline communicating end-to-end global sourcing, quality-verified procurement, and export logistics coordination.
3. **Trust & Trade Readiness Strip:** Fact-based trade governance pillars (Containerized Sea & Air Freight, Pre-Shipment Quality Inspection, Customs & Export Documentation, Incoterms® 2020 Compliance — zero fabricated certificate IDs).
4. **About SEEU Global Exim:** Editorial introduction detailing SEEU's role as an international import-export partner bridging vetted manufacturers/producers with global buyers through transparent sourcing and disciplined logistics.
5. **Product & Sourcing Divisions:** Asymmetric showcase of core international trade categories with dedicated `/products/[slug]` specification & enquiry detail routes.
6. **Why Choose SEEU (Capabilities):** Distinctive asymmetric layout covering Supplier Vetting, Quality Assurance, Export Documentation, Multimodal Logistics, Flexible MOQ/Container Consolidation (FCL/LCL), and Dedicated Buyer Communication.
7. **Operational Process Timeline:** 8-stage transparent export workflow from Initial Enquiry through Requirement Analysis, Sourcing & Sampling, Proforma Quotation, Quality Verification, Customs Documentation, Container Dispatch, and Final Delivery Coordination.
8. **Global Reach & Trade Corridors:** Interactive corridor & Incoterms explorer highlighting multimodal port-to-port connectivity without fabricating country shipment numbers.
9. **International Buyer Enquiry:** Comprehensive Zod-validated RFQ form (Buyer Name, Company, Email, Country, Phone/WhatsApp, Product Division, Volume/Container Type, Incoterm/Destination Port, Specifications) with clear submission architecture.
10. **Footer:** Inverted official SVG logo, concise corporate summary, quick links, product divisions, configurable contact block, legal routes (`/privacy`, `/terms`), and copyright.

## 4. Verified Photographic Assets (Stored Locally in `src/assets/images/`)

| File | Subject | Source & License | Usage |
|---|---|---|---|
| `hero-container-port.jpg` | Container ship at terminal crane dusk | Wikimedia Commons (`Containerschiff im Hamburger Hafen.jpg`, CC BY-SA 3.0) | Hero cinematic background (`1920x1302`, optimized WebP) |
| `about-cargo-logistics.jpg` | Intermodal shipping container terminal | Wikimedia Commons (`Port Elizabeth, New Jersey - NOAA`, Public Domain) | About section primary showcase (`1920x1280`, optimized WebP) |
| `about-warehouse-dispatch.jpg` | Export pallet warehouse inspection aisle | Pexels (`pexels-photo-4487383.jpeg`, Pexels License) | About section secondary spread (`1400x933`, optimized WebP) |
| `product-agro-spices.jpg` | Ground spices in matte black spoons | Pexels (`pexels-photo-4198755.jpeg`, Pexels License) | Division 01 showcase & dossier (`1400x2100`, optimized WebP) |
| `product-industrial-parts.jpg` | Precision CNC metal machining | Pexels (`pexels-photo-7480233.jpeg`, Pexels License) | Division 02 showcase & dossier (`1400x2100`, optimized WebP) |
| `product-textiles-linen.jpg` | Stone-washed pure woven linen fabric | Pexels (`pexels-photo-6568638.jpeg`, Pexels License) | Division 03 showcase & dossier (`1400x2100`, optimized WebP) |
| `product-eco-packaging.jpg` | Raw golden coconut coir fiber substrate | Wikimedia Commons (`Coir fibery.jpg`, CC BY-SA 3.0) | Division 04 showcase & dossier (`1024x768`, optimized WebP) |

