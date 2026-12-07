# V2 Design System — SEEU Global Exim

## 1. Brand Color Tokens (`src/styles/global.css`)

Derived directly from `Final-SEEU-Global.svg` (`#002147` Midnight Navy, `#D2B48C` Champagne Gold Vel spear) and Warm Ivory surface pairing:

| Token | Hex | Role |
|---|---|---|
| `--color-navy-950` | `#00152E` | Deepest Navy: Preloader backdrop, PageTransition curtain, Footer, Hero scrim |
| `--color-navy-900` | `#002147` | **Primary Brand Midnight Navy** (`Final-SEEU-Global.svg` ink), light-surface headlines |
| `--color-navy-800` | `#0A2E5C` | Elevated navy interactive hover state |
| `--color-gold-600` | `#735932` | Accessible Champagne-Bronze ink (`> 5.2:1` contrast on `#FBF9F5`, `#F4EFE6`, `#FFFFFF`) |
| `--color-gold-500` | `#B59A70` | **Secondary Brand Champagne Gold** CTA fill, timeline progress rail, active highlights |
| `--color-gold-400` | `#D2B48C` | Official SVG Vel spear accent & dark-surface highlights |
| `--color-gold-300` | `#E4CFAF` | High-contrast warm champagne typography on dark navy surfaces |
| `--color-ivory-50` | `#FBF9F5` | Warm Ivory primary editorial canvas & `light-ink` inverted logo fill |
| `--color-ivory-100` | `#F4EFE6` | Soft Ivory alternate surface (TrustStrip, GlobalReach) |
| `--color-slate-700` | `#2E3A4B` | Body copy ink |
| `--color-slate-500` | `#4C5868` | Refined muted metadata ink |

## 2. Typography Scale

- **Display Serif:** `Cormorant Garamond` (500, 600, 700, 500 italic) — hero `clamp(2.55rem, 5.2vw, 4.95rem)`, section headings `clamp(2rem, 3.4vw, 3.2rem)`.
- **Body & UI Sans:** `Plus Jakarta Sans` (400, 500, 600, 700).
- **Technical Mono:** `JetBrains Mono` (400, 500) — Incoterms®, HS-ready tags, division indices, timeline step numerals.
- **Self-Hosted Strategy:** All fonts bundled via `@fontsource/*` for zero external font latency and stable LCP/CLS.

## 3. Accessibility & Interaction Rules
- `:target` and `:focus` use `scroll-margin-top: 6rem` (WCAG 2.2 `2.4.11 Focus Not Obscured`).
- `:focus-visible` uses a `2px solid #B59A70` outline with `3px` offset.
- Minimum `40px–52px` button/interactive heights across desktop and mobile.
