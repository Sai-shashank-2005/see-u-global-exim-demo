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
2. Configure verified environment variables in Vercel Project Settings (see `.env.example` and `src/config/site.ts`):
   - `PUBLIC_SITE_URL`: Verified canonical production domain (e.g. `https://seeuglobalexim.com`).
   - `PUBLIC_CONTACT_EMAIL`: Verified trade-desk email address.
   - `PUBLIC_CONTACT_PHONE`: Verified international phone line (optional).
   - `PUBLIC_WHATSAPP_NUMBER`: Verified WhatsApp business number in international digits (optional).
   - `PUBLIC_OFFICE_ADDRESS`: Verified registered office address.
   - `PUBLIC_TRADE_DESK_HOURS`: Verified trade-desk operating hours and time zone (optional).
   - `PUBLIC_LINKEDIN_URL`: Verified official LinkedIn profile URL (optional).
   - `PUBLIC_ENQUIRY_ENDPOINT`: Production POST endpoint (e.g. serverless relay or form endpoint) for automated RFQ delivery; leave unset to use structured brief copy / email handoff.
3. Update `public/robots.txt` sitemap URL if deploying to a domain other than `https://seeuglobalexim.com`.

## 2. Cloudflare Workers / Static Assets (`wrangler.jsonc`)

The repository also includes `wrangler.jsonc` configured to serve `./dist` with `"not_found_handling": "404-page"`. Build first with `pnpm build`, then deploy using Wrangler when target account credentials are configured.

## 3. Local Production Verification

```bash
ASTRO_TELEMETRY_DISABLED=1 pnpm build
ASTRO_TELEMETRY_DISABLED=1 pnpm preview --host 127.0.0.1 --port 4321
```
