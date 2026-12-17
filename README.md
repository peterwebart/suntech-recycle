# Suntech Recycle website

Bilingual (English / Quebec French) marketing site for **Suntech Recycle**:
commercial electronics recycling, IT asset disposition (ITAD), secure data
destruction and electronic scrap purchasing for organizations across Canada,
from a SERI R2v3, ISO 14001 and ISO 45001 certified facility in Longueuil,
Quebec.

- Admin (CMS) guide and Coolify setup: [`docs/CMS.md`](docs/CMS.md)
- FAQ, SEO and AI discoverability report: [`docs/FAQ-SEO-REPORT.md`](docs/FAQ-SEO-REPORT.md)
- FAQ inventory: [`docs/FAQ-INVENTORY.md`](docs/FAQ-INVENTORY.md) · Keyword map: [`docs/KEYWORD-MAP.md`](docs/KEYWORD-MAP.md)
- Facts awaiting Suntech's confirmation: [`docs/BUSINESS-CONFIRMATION.md`](docs/BUSINESS-CONFIRMATION.md)
- Conversion tracking (GTM) setup: [`docs/GTM-TRACKING.md`](docs/GTM-TRACKING.md)
- Implementation report (December 2026): [`docs/IMPLEMENTATION-REPORT.md`](docs/IMPLEMENTATION-REPORT.md)
- Pre-implementation audit: [`docs/AUDIT.md`](docs/AUDIT.md)
- Environmental impact method: [`docs/ENVIRONMENTAL-REPORTING.md`](docs/ENVIRONMENTAL-REPORTING.md)

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, static generation with incremental regeneration) |
| Admin / CMS | Payload CMS 3 at `/admin`, PostgreSQL (`DATABASE_URI`) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 (`@theme` tokens in `src/app/globals.css`) |
| Font | IBM Plex Sans, self-hosted via `@fontsource` |
| Maps | Leaflet + OpenStreetMap tiles, loaded in the browser |
| Email | Resend (`RESEND_API_KEY`) |
| Analytics | Google Tag Manager (`GTM-5LQFSBGC`) via `dataLayer` events |
| Chat | tawk.to, optional, configured by environment variables |
| Package manager | pnpm 9 (Node 22.23.5 or newer, required by Payload) |

## Commands

```bash
pnpm install          # install dependencies
pnpm dev              # dev server on http://localhost:3000
pnpm lint             # ESLint, fails on any warning
pnpm typecheck        # tsc --noEmit
pnpm build            # production build (prerenders ~225 pages; never touches the database)
pnpm start            # serve the production build
pnpm payload migrate:create <name>   # after changing a CMS collection or global (needs DATABASE_URI)
pnpm generate:importmap              # after adding custom admin components
```

## Environment variables

See `.env.example`. Set them in the Coolify environment; `NEXT_PUBLIC_*`
values are embedded at build time, so redeploy after changing them.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical domain for canonical URLs, hreflang, sitemap and Open Graph |
| `RESEND_API_KEY` | Sends form notifications and confirmations. Without it, forms still work and the email step is skipped (logged) |
| `MAIL_TO` / `MAIL_FROM` | Recipient of leads / sender address (domain verified in Resend) |
| `NEXT_PUBLIC_TAWK_PROPERTY_ID`, `NEXT_PUBLIC_TAWK_WIDGET_ID_EN`, `NEXT_PUBLIC_TAWK_WIDGET_ID_FR` | tawk.to chat. Leave empty to disable |
| `NEXT_PUBLIC_TAWK_LOAD` | `click` (default, nothing loads until the visitor opens chat) or `idle` |
| `DATABASE_URI` | PostgreSQL connection string for the admin. Without it the site uses its built-in content |
| `PAYLOAD_SECRET` | Signs admin sessions. Long random string; required with `DATABASE_URI` |
| `PAYLOAD_ADMIN_EMAIL` / `PAYLOAD_ADMIN_PASSWORD` | First admin account, created at start-up when none exists. Remove the password after signing in |

The previous SMTP setup is no longer used. If the mailbox password that was
once shared in chat has not been rotated yet, rotate it.

## How the site is organized

```
src/
├─ app/
│  ├─ (en)/…                 English routes (unprefixed), root layout lang="en-CA"
│  ├─ (fr)/fr/…              French routes with translated slugs, lang="fr-CA"
│  ├─ (payload)/admin, api/  Payload admin and its REST API (signed-in users only)
│  ├─ api/collection         Collection / scrap-quote form (multipart, uploads)
│  ├─ api/contact            Contact form
│  ├─ sitemap.ts robots.ts manifest.ts llms.txt/
├─ cms/                      Payload collections, globals, first-run seed, revalidation hooks
├─ migrations/               Database migrations (run automatically on start in production)
├─ payload.config.ts         Payload configuration
├─ content/                  Built-in page copy, typed and bilingual; seeds the CMS
│  ├─ source.ts              Page loader: built-in copy overlaid with CMS edits
│  ├─ faqs/                  FAQ model, FAQ hubs, question-bank answers (EN + FR)
│  ├─ guides.ts              Guides (EN + FR)
│  ├─ registry.ts            Client-safe index: slugs, French slugs, labels, status
│  ├─ index.ts               Server loader + build-time integrity checks
│  ├─ services/ materials/ industries.ts locations/
│  ├─ pages/                 Home, About, Community, Contact, Collection
│  ├─ certifications.ts      R2v3, ISO 14001, ISO 45001 (+ certificate details, null until confirmed)
│  ├─ media.ts               Genuine photos only
│  ├─ impact.ts              Environmental reporting (hidden until approved data exists)
│  └─ testimonials.ts        Authorised testimonials only (empty)
├─ views/                    Page templates (service, material, industry, location, …)
├─ components/               Layout, UI primitives, forms, map, chat, analytics
├─ i18n/                     Locale config (lp(), slug translation) and UI dictionaries
└─ lib/                      SEO/schema helpers, form validation, uploads, mailer
```

### Editing content

Once the database is connected, **edit wording, FAQs and guides in the admin
at `/admin`** (see [`docs/CMS.md`](docs/CMS.md)); changes appear on the site
within seconds. The typed modules below are the built-in copy: they seed an
empty database, and they are what the site shows when no database is
configured. Adding a new service, material, industry or location page is a
code change (it needs a route and a place in the navigation).

Content lives in typed TypeScript modules shaped like CMS collections. Each
entry has a `status` (`published` | `draft`); drafts are excluded from routes,
navigation and the sitemap. The build fails if the registry and the content
files disagree or if a related-page link points to a missing page.

- **Add or edit a service, material, industry or city:** edit the entry in
  `src/content/**` (English and French copy side by side) and its line in
  `src/content/registry.ts` (slug, French slug, label, status).
- **French:** write Quebec French (courriel, soumission, clavarder, TI,
  rebuts électroniques). French slugs are set per entry in the registry.
- **Photos:** add only genuine Suntech photos to `public/images` and register
  them in `src/content/media.ts`. Never add AI-generated images.
- **Certificates:** fill in `details` in `src/content/certifications.ts` from
  the actual certificates. Empty fields are not displayed.
- **Testimonials:** add to `src/content/testimonials.ts` only with written
  permission, recording who approved it and when.
- **Environmental figures:** follow `docs/ENVIRONMENTAL-REPORTING.md`.

### Claims policy

Do not publish prices, price per pound or kilogram, yields, percentages,
turnaround times, certificate numbers, scopes or appendices, offices or
facilities other than Longueuil, ratings or reviews unless Suntech has
confirmed them. Do not advertise refurbishment, resale, buyback of working
equipment or equipment reuse programs unless Suntech confirms them. Scrap
valuation wording: "Scrap valuation depends on material type, grade,
quantity, composition and current market conditions."

## Tracking

Pushed to the GTM `dataLayer`:

| Event | When |
|---|---|
| `generate_lead` | Collection or contact form submitted (`form`, `reference`, `locale`, `service`, `equipment_type`, `material`, `attachments`) |
| `phone_click` / `email_click` | Any `tel:` / `mailto:` link |
| `cta_click` | Any element with `data-track` (collection and scrap-quote CTAs) |
| `chat_open` / `chat_started` / `chat_offline_message` / `chat_prechat_submit` | tawk.to chat engagement |

Form submissions are also stored in the admin (Inbox → Submissions) when the
database is configured; the email remains the primary notification.

## Deployment

Deploys on Coolify with the standard Next.js flow (`pnpm install` →
`pnpm build` → `pnpm start`). No Docker, Traefik or server configuration is
part of this repository or was changed. Redirects for retired URLs are in
`next.config.ts`.

To turn on the admin: add a PostgreSQL database to the Coolify project, set
`DATABASE_URI`, `PAYLOAD_SECRET`, `PAYLOAD_ADMIN_EMAIL` and
`PAYLOAD_ADMIN_PASSWORD`, make sure the build uses Node 22.23.5 or newer, and
redeploy. Migrations run and the built-in content is copied into the database
on the first start. Step by step: [`docs/CMS.md`](docs/CMS.md).
