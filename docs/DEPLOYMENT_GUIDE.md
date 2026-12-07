# Deployment Guide — SEEU Global Exim

## 1. Vercel Deployment (Recommended)

The repository includes `vercel.json` configured for Astro static output (`dist/`) with production HTTP security headers:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` restrictions
- `Strict-Transport-Security` (HSTS preload)

### Steps
1. Connect the repository to Vercel (`Framework Preset: Astro`, `Build Command: pnpm build`, `Output Directory: dist`).
2. Configure environment variables in Vercel Project Settings (see `.env.example`):
   - `PUBLIC_SITE_URL`: Canonical production domain (e.g. `https://seeuglobalexim.com`).
   - `PUBLIC_CONTACT_EMAIL`: Verified trade-desk email address.
   - `PUBLIC_CONTACT_PHONE`: Verified international phone line (optional).
   - `PUBLIC_WHATSAPP_NUMBER`: Verified WhatsApp business number in international digits (optional).
   - `PUBLIC_OFFICE_ADDRESS`: Verified registered office / warehouse address.
   - `PUBLIC_ENQUIRY_ENDPOINT`: Production POST endpoint (e.g. Vercel Function `/api/enquiry`, Formspree, or Resend relay) for automated RFQ delivery.
3. Update `public/robots.txt` sitemap URL if deploying to a domain other than `https://seeuglobalexim.com`.

## 2. Local Production Verification

```bash
ASTRO_TELEMETRY_DISABLED=1 pnpm build
ASTRO_TELEMETRY_DISABLED=1 pnpm preview --host 127.0.0.1 --port 4321
```
