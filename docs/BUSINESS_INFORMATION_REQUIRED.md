# Business Information Required — SEEU Global Exim

This register tracks all unverified corporate, commercial, operational, and compliance inputs required from the business owner before full production publication. In accordance with strict accuracy standards, **none** of the items below are fabricated or assumed in website copy, metadata, or structured data.

## Gap Register (20 Items)

| # | Required Info | Why Website Needs It | Blocking | Current Status |
|---|---|---|---|---|
| 1 | **Verified Trade Desk Email Address** (`PUBLIC_CONTACT_EMAIL`) | Powers direct `mailto:` links in the header Contact Bar, Enquiry section, Footer, Privacy Policy, RFQ email handoff, and Schema.org `Organization.email`. | **Yes** (for live email enquiries) | Pending business-owner confirmation (`null` by default; no unverified placeholder displayed). |
| 2 | **Official Telephone Number** (`PUBLIC_CONTACT_PHONE`) | Enables direct buyer phone calls from the Contact Bar, Mobile Navigation drawer, and Footer. | **No** (omitted cleanly when unset) | Pending business-owner confirmation (`null`). |
| 3 | **WhatsApp Business / Trade Desk Number** (`PUBLIC_WHATSAPP_NUMBER`) | Enables direct WhatsApp trade-desk links and post-RFQ WhatsApp brief handoff. | **No** (omitted cleanly when unset) | Pending business-owner confirmation (`null`). |
| 4 | **Registered Office & Operational Address** (`PUBLIC_OFFICE_ADDRESS`) | Provides corporate transparency in the Contact section, Footer, Terms/Privacy pages, and Schema.org `PostalAddress`. | **Yes** (for full corporate launch) | Pending business-owner confirmation (`null`). |
| 5 | **Enquiry Form Backend / SMTP Endpoint** (`PUBLIC_ENQUIRY_ENDPOINT`) | Enables automated server-side RFQ submission with confirmation reference IDs instead of client-side brief copying / `mailto:` handoff. | **No** (copyable structured brief fallback active) | Pending backend endpoint setup (`null`). |
| 6 | **Production Domain & Canonical Site URL** (`PUBLIC_SITE_URL`) | Required for `<link rel="canonical">`, `sitemap-index.xml`, `robots.txt`, Open Graph `og:url`, and JSON-LD `Organization.url`. | **Yes** (before final DNS cutover) | Using provisional `https://seeuglobalexim.com` (`siteUrlVerified: false`). |
| 7 | **Legal Entity Type, Registration Number & Import-Export Code (IEC)** | Establishes legal identity in About, Footer, Terms of Trade, and buyer due-diligence requests. | **Yes** (before displaying registration credentials) | Pending legal registration details from owner (none claimed on site). |
| 8 | **Trade Desk Operating Hours & Time Zone** (`PUBLIC_TRADE_DESK_HOURS`) | Sets clear buyer expectations for response windows across international time zones. | **No** (hidden when unset) | Pending business-owner confirmation (`null`). |
| 9 | **Company Narrative, Origin Country/Region & Founding Background** | Grounding the About section in authentic company history, sourcing footprint, and leadership context. | **No** (neutral agri-food trade copy used) | Pending owner-approved company overview. |
| 10 | **Export Authority Registrations & Food Compliance Licenses** | Required before referencing any authority registrations (e.g., agricultural export boards, food safety licenses, or chamber memberships). | **No** (no certificates claimed) | Pending documentary verification from business owner. |
| 11 | **Product-Level Cultivars, Grades, Sizes & HS Codes (27 Items)** | Populates technical specifications on the 27 individual product detail pages (e.g., Basmati/Ponni/Sona Masoori specs, spice grades, Kabuli/Desi chickpeas, egg weight classes). | **No** (pages frame specs as enquiry-confirmed) | Pending owner product specification sheet. |
| 12 | **Standard Packaging Formats & Minimum Order Quantities (MOQ)** | Allows accurate listing of bag/carton/tray weights, bulk vs retail options, and MOQs per product. | **No** (confirmed upon buyer enquiry) | Pending packaging & MOQ schedule from owner. |
| 13 | **Supported Incoterms® & Accepted Payment Terms** | Clarifies exact delivery responsibilities (FOB, CIF, CFR, EXW) and payment terms in Terms of Trade and quotation workflows. | **No** (RFQ form keeps `To Be Discussed` available) | Pending commercial terms policy from owner. |
| 14 | **Perishable Cold-Chain & Freight Mode Capabilities** | Clarifies ocean reefer, air freight, and temperature-controlled handling for Fresh Fruits, Fresh Vegetables, Fresh Onions, Tomato, Green Chilli, and Eggs. | **No** (no unverified freight claims made) | Pending logistics & cold-chain confirmation. |
| 15 | **Target Export Markets & Preferred Loading Ports** | Required before naming any destination countries, regional markets, or origin loading ports in the Global Reach section. | **No** (neutral buyer-nominated port scope used) | Pending market & port confirmation. |
| 16 | **Pre-Shipment Inspection & Testing Procedures** | Required before mentioning third-party inspection agencies, lab testing, or certificate-of-analysis workflows. | **No** (no inspection/lab claims made) | Pending operational confirmation. |
| 17 | **Official Social Media & Trade Directory URLs** (`PUBLIC_LINKEDIN_URL`) | Populates verified external links in Footer and Schema.org `Organization.sameAs`. | **No** (hidden when unset) | Pending official profile URLs (`null`). |
| 18 | **Original Company, Product & Packaging Photography** | Replaces interim watermark-free stock/CC agricultural photography with genuine company and commodity photos. | **No** (verified stock/CC imagery used interim) | Pending original media assets from owner. |
| 19 | **Governing Law Jurisdiction & Legal Review (Privacy & Terms)** | Aligns Privacy Policy and Terms of Trade with the company's actual registered legal jurisdiction and dispute venue. | **Yes** (before live commercial launch) | Provisional baseline copy in place; pending legal review. |
| 20 | **Brand Identity & Social Share Card Approval** | Confirms approved usage of `Final-SEEU-Global.svg`, Open Graph preview imagery, and brand tagline. | **No** (official SVG mark active) | Pending final sign-off from business owner. |

---

## Configuration Reference (`src/config/site.ts`)

When the business owner provides verified details, configure them via environment variables (no code edits required for contact channels):

```bash
PUBLIC_SITE_URL=
PUBLIC_CONTACT_EMAIL=
PUBLIC_CONTACT_PHONE=
PUBLIC_WHATSAPP_NUMBER=
PUBLIC_OFFICE_ADDRESS=
PUBLIC_TRADE_DESK_HOURS=
PUBLIC_ENQUIRY_ENDPOINT=
PUBLIC_LINKEDIN_URL=
```
