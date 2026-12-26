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

## 2. Cloudflare Workers + Resend Email API (`wrangler.jsonc`)

The repository includes `wrangler.jsonc` configured to run `worker/index.ts` alongside static assets from `./dist` (`"not_found_handling": "404-page"`).

- Static pages and assets are served from `env.ASSETS`.
- `POST /api/enquiry` validates the RFQ payload with the shared Zod schema and sends an email via the Resend REST API.

### Required Configuration

1. **Build-time environment variable** (in `.env` or Cloudflare Workers Builds):
   - `PUBLIC_ENQUIRY_ENDPOINT=/api/enquiry`
2. **Runtime Worker secrets / vars** (set in Cloudflare Dashboard → Workers & Pages → Settings → Variables and Secrets, or via Wrangler CLI; use `.dev.vars` for local `wrangler dev`):
   - `RESEND_API_KEY`: Your Resend API key (secret — never prefix with `PUBLIC_`).
   - `RESEND_FROM_EMAIL`: Verified Resend sender address (defaults to `contact@qryptex.in`).
   - `ENQUIRY_TO_EMAIL`: Recipient company email (defaults to `seeuglobalexim@gmail.com`).

```bash
# Set production secrets on Cloudflare Workers
npx wrangler secret put RESEND_API_KEY

# Build and deploy
pnpm build
npx wrangler deploy
```

> Make sure the sender domain (`qryptex.in`) is verified in your Resend dashboard before sending live emails.

## 3. Local Production Verification

```bash
ASTRO_TELEMETRY_DISABLED=1 pnpm build
ASTRO_TELEMETRY_DISABLED=1 pnpm preview --host 127.0.0.1 --port 4321
```
