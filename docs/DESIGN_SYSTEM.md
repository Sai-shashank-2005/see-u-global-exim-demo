# Design System — SEEU Global Exim

## 1. Brand Foundation & Color Tokens

Derived directly from `Final-SEEU-Global.svg` (`last-final-draft-MidnightIndigo-WarmIvoryBG.png`):

| Token | Value | Role | Contrast / Usage |
|---|---|---|---|
| `--color-navy-950` | `#00152E` | Deepest Midnight Navy | Preloader backdrop, dark footer base, deep overlays |
| `--color-navy-900` | `#002147` | **Primary Brand Midnight Navy** | Official logo ink, dark section surfaces, primary headings on ivory/white |
| `--color-navy-800` | `#0A2E5C` | Elevated Navy Surface | Cards/panels on dark navy backgrounds, subtle gradients |
| `--color-navy-700` | `#163F73` | Interactive Navy Hover | Secondary borders/highlights on dark surfaces |
| `--color-gold-500` | `#B59A70` | **Secondary Brand Champagne Gold** | Accent lines, eyebrow rules, luxury UI markers, CTA accents |
| `--color-gold-400` | `#D2B48C` | Logo Vel Spear Champagne | Official Vel spear ink in `Final-SEEU-Global.svg`, dark-surface gold text/accents |
| `--color-gold-300` | `#E4CFAF` | Soft Champagne Tint | Subtle dark-surface highlights |
| `--color-gold-600` | `#8F754B` | Accessible Gold on Light | Text accents/borders on ivory/white needing >= 4.5:1 / >= 3:1 contrast |
| `--color-ivory-50` | `#FBF9F5` | **Warm Ivory Canvas** | Primary editorial page background, inverted logo ink on navy |
| `--color-ivory-100` | `#F4EFE6` | Soft Ivory Surface | Alternating section bands, subtle editorial blocks |
| `--color-ivory-200` | `#E8E0D2` | Warm Sand Border | Hairline dividers on light sections |
| `--color-white` | `#FFFFFF` | Pure Soft White | Form fields, elevated product cards, light navbar solid state |
| `--color-slate-700` | `#2E3A4B` | Body Text Ink | High-contrast body copy on light surfaces |
| `--color-slate-500` | `#5B6778` | Muted Meta Ink | Secondary labels, captions, helper copy |
| `--color-emerald-700` | `#166534` | Verified / Success State | Form submission confirmation & valid indicators |
| `--color-crimson-700` | `#991B1B` | Validation Error State | Accessible error alerts & field borders |

## 2. Typography System

- **Display / Editorial Serif:** `'Cormorant Garamond'` (weights 500, 600, 700, italic 500) with Georgia/serif fallback — authoritative international editorial elegance for hero headlines, section titles, and quote callouts.
- **UI & Body Sans-Serif:** `'Plus Jakarta Sans'` (weights 400, 500, 600, 700) with system-ui fallback — crisp legibility for trade specifications, navigation, tables, and buyer enquiry forms.
- **Technical / Monospace:** `'JetBrains Mono'` (weights 400, 500) — HS-code placeholders, Incoterms® tags, container specs (20ft / 40ft HC), and timeline sequence numerals.

### Responsive Type Scale (`clamp`)

| Role | Token | Size | Line Height | Tracking |
|---|---|---|---|---|
| Hero Display | `--text-hero` | `clamp(2.5rem, 4.8vw, 4.75rem)` | `1.04` | `-0.02em` |
| Section H2 | `--text-h2` | `clamp(2rem, 3.2vw, 3.25rem)` | `1.1` | `-0.015em` |
| Editorial H3 | `--text-h3` | `clamp(1.375rem, 1.9vw, 1.875rem)` | `1.22` | `-0.01em` |
| Lead Paragraph | `--text-lead` | `clamp(1.0625rem, 1.3vw, 1.25rem)` | `1.6` | `0em` |
| Body Copy | `--text-body` | `1rem` | `1.65` | `0em` |
| Eyebrow Label | `--text-eyebrow` | `0.75rem` | `1.2` | `0.18em` (uppercase) |

## 3. Spacing, Layout & Elevation Tokens

- **Container Max Width:** `1360px` (`--container-max`), editorial narrow `920px` (`--container-narrow`), horizontal gutter `clamp(1.25rem, 4vw, 3rem)`.
- **Section Vertical Rhythm:** `clamp(4.5rem, 7vw, 7.5rem)` (`--space-section`).
- **Border Radii:** Sharp architectural discipline — `0px` / `2px` (`--radius-xs`) for structural frames and hairline editorial borders, `4px` (`--radius-sm`) for buttons and inputs, `8px` (`--radius-md`) for subtle image containers. Zero bubble/pill-heavy AI aesthetics.
- **Shadows:** Controlled hairline borders (`1px solid rgba(0, 33, 71, 0.1)`) paired with soft directional ambient elevation (`0 18px 45px -18px rgba(0, 21, 46, 0.16)`).
- **Z-Index Layers:** Base (`0`), Sticky Elements (`20`), Navbar (`40`), Mobile Drawer (`50`), Preloader (`70`), Skip Link (`90`).

## 4. Motion System Tokens

- **Primary Ease:** `cubic-bezier(0.22, 1, 0.36, 1)` (GSAP `power3.out` / `expo.out`) — decisive architectural deceleration, never bouncy or theatrical.
- **Durations:** Micro-interaction `180ms–260ms`, Section Reveal `700ms–900ms`, Preloader Total Budget `<= 1150ms` (skippable, session-aware, bypassed under `prefers-reduced-motion`).
- **Distinct Section Choreography:**
  - **Preloader:** Isometric container ribs & Vel spear reveal in `#00152E`, sweeping up into the hero.
  - **Hero:** Subtle photographic zoom-settle (`scale: 1.07 -> 1.0`), masked line-by-line headline reveal, gold rule draw, and CTA fade.
  - **Trust Strip:** Sequential horizontal hairline & badge stagger.
  - **About Section:** Asymmetric clip-path curtain image reveal paired with editorial text stagger.
  - **Products Showcase:** Image scale-reveal + numbered index division transitions (featuring asymmetrical lead + dual grid + horizontal/split detail).
  - **Capabilities (Why SEEU):** Sticky editorial left column paired with layered right-hand capability blocks.
  - **Operational Timeline:** Scroll-scrubbed Champagne Gold progress rail illuminating all 8 export stages progressively.
  - **Global Reach:** Trade corridor SVG route-arc draw & interactive corridor selector.
  - **Contact / Enquiry:** Clean two-column split reveal with reactive focus/validation states.
  - **Footer:** Subtle upward editorial settle.
