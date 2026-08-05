# SunTech Recycle — Website

Marketing site for **SunTech Recycle** — certified electronics recycling, IT asset disposition (ITAD) and secure data destruction for enterprise and government across Greater Montréal and Québec.

Rebuilt from the original single-page bilingual static prototype into a multi-page **Next.js 15** application: dedicated service pages, a service-area section with per-city maps and reviews, a working responsive mega-menu, real contact details, and full SEO (metadata, JSON-LD, sitemap, robots).

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 (`@theme` design tokens in `globals.css`) |
| Fonts | Self-hosted via `@fontsource` (Space Grotesk, IBM Plex Sans, IBM Plex Mono) |
| Maps | Leaflet + OpenStreetMap raster tiles (no API key; lazy-loaded client-side) |
| Linting | ESLint 9 flat config + `eslint-config-next` |
| Package manager | pnpm 9 |

---

## Prerequisites

- **Node.js 20+** (built and verified on Node 22)
- **pnpm 9** (`corepack enable` will activate it from the pinned `packageManager` field)

## Run locally

```bash
pnpm install      # install dependencies
pnpm dev          # start the dev server at http://localhost:3000

pnpm lint         # ESLint (strict — fails on any warning)
pnpm build        # production build
pnpm start        # serve the production build
```

`pnpm lint` and `pnpm build` both complete with **zero warnings/errors**, and `pnpm build` prerenders all routes (home, 5 service pages, 8 city pages, the two index pages, contact, plus `sitemap.xml` and `robots.txt`).

---

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx                 # root layout, fonts, org/localBusiness JSON-LD, header/footer
│  ├─ page.tsx                   # home (composes the section components)
│  ├─ services/
│  │  ├─ page.tsx                # services index
│  │  └─ [service]/page.tsx      # service detail (static-generated per slug)
│  ├─ locations/
│  │  ├─ page.tsx                # service-area index + regional overview map
│  │  └─ [city]/page.tsx         # city detail: map + reviews + services
│  ├─ contact/page.tsx           # NAP, hours, contact CTAs, facility map
│  ├─ not-found.tsx              # branded 404
│  ├─ sitemap.ts / robots.ts     # generated SEO routes
│  └─ globals.css                # Tailwind import + design tokens + base styles
├─ components/
│  ├─ layout/                    # Header (mega-menu + mobile drawer), Footer, Logo
│  ├─ sections/                  # Hero, CertStrip, Metrics, Pillars, ServicesPreview,
│  │                             #   ChainOfCustody, FreePickup, Industries, ESG,
│  │                             #   BusinessValue, WhyChoose, FinalCTA, FeatureRow, PageCta
│  ├─ map/LocationMap.tsx        # Leaflet wrapper (client component)
│  ├─ reviews/Reviews.tsx        # review cards + sample-data disclaimer
│  ├─ ui/                        # Button, Container/Section/Eyebrow, Icon, Shot,
│  │                             #   Breadcrumbs, CertBadge (R2v3 mark)
│  ├─ JsonLd.tsx                 # renders JSON-LD blocks
│  └─ RevealObserver.tsx         # scroll-reveal (no-JS safe, respects reduced motion)
├─ data/
│  ├─ site.ts                    # company NAP, hours, geo, social — single source of truth
│  ├─ services.ts                # the 5 services (copy, capabilities, highlights, SEO)
│  ├─ locations.ts               # service-area dataset: 3 country pages,
│  │                             #   8 Greater-Montréal hubs (+ reviews),
│  │                             #   ~26 Montréal neighbourhoods, major Canada/US/Mexico cities
│  ├─ certification.ts           # SERI R2v3 content (drives /r2v3-certification)
│  └─ businessValue.ts           # Risk / Cost / ESG / E-scrap blocks for service pages
└─ lib/
   ├─ navigation.ts              # mega-menu / nav built from services + locations
   └─ seo.ts                     # metadata builder + JSON-LD schema builders

  app routes: /  ·  /services  ·  /services/[service]  ·  /locations  ·
  /locations/[city]  ·  /collection  ·  /about  ·  /r2v3-certification  ·  /contact
public/images/                   # brand imagery (.webp + .jpg pairs) + r2v3-logo[-white].png
```

---

## Certification (R2v3)

SunTech's SERI R2v3 mark (`public/images/r2v3-logo.png` / `r2v3-logo-white.png`) is shown via the
`CertBadge` component on the homepage, footer, contact, services index, every service detail page,
the locations index, every city page, and the dedicated `/r2v3-certification` page. Service pages
link internally to the certification page. The R2v3 explainer copy lives in `src/data/certification.ts`.

---

## Editing content

Almost all content lives in three typed files — no component edits needed:

- **Company details (NAP, hours, geo, social):** `src/data/site.ts`
- **Services:** `src/data/services.ts` — add/edit an entry and it automatically appears in the mega-menu, the services index, the homepage preview, the footer, and gets its own page + sitemap entry.
- **Service-area pages:** `src/data/locations.ts`. The dataset is **generated** — country landing pages (Canada / United States / Mexico), the eight Greater-Montréal hub cities, a Montréal-neighbourhood set, and major cities per country are built from compact tuple arrays via templated, locale-ready copy. Add a tuple (slug, name, region, lat, lng) to the relevant array and its page, map pin, country listing and sitemap entry are generated automatically. Reviews are attached only to the Greater-Montréal hubs.
- **Collection requests:** `/collection` (`src/app/collection/page.tsx`) is the dedicated "request a free collection" page. The header CTA and all "Request a collection" buttons point here; `/contact` remains the general contact page (with a cross-link to `/collection`).
- **R2v3 certification copy:** `src/data/certification.ts`. **Business-value blocks** (Risk / Cost / ESG / E-scrap, shown on every service page): `src/data/businessValue.ts`.

**Terminology:** copy uses "collection" (not "removal" or "pickup") and a professional B2B voice throughout, per the client's terminology standard. Keep that convention when editing.

The site URL for canonicals/sitemap comes from `NEXT_PUBLIC_SITE_URL` (see `.env.example`); it falls back to `https://suntechrecycle.com`.

---

## ⚠️ Before launch — required changes

1. **Replace the placeholder reviews.** The reviews on the eight Greater-Montréal hub pages (`src/data/locations.ts`) are representative placeholders. Per request, the on-page "sample" disclaimers have been removed (`REVIEWS_ARE_SAMPLE = false`), so these now read as real — **swap in verified client reviews before launch.** The other (non-hub) city pages carry no reviews.
2. **Confirm the facility coordinates.** `site.geo` (`lat/lng`) is approximate. Geocode the exact address (`2193 Rue de la Métropole, Longueuil, QC J4G 1S5`) so the contact/HQ map pins precisely.
3. **Replace placeholder metrics.** The homepage metrics band and the ESG stats are illustrative (flagged in-page) — replace with verified figures.
4. **Confirm the accuracy of each claim.** Per your confirmation that SunTech operates across Montréal, Toronto, Mexico and the US, the site now covers Canada, the United States and Mexico (country pages + major cities) plus a large Montréal-neighbourhood set. The copy is framed honestly — **free on-site collection across Greater Montréal**, and **secure, trackable mail-in ITAD / data destruction** elsewhere — rather than implying local pickup in every city. Keep that distinction true as you edit, and confirm city-level coordinates (currently approximate centroids) if you want exact map pins.
5. **Set `NEXT_PUBLIC_SITE_URL`** to the production domain in the deployment environment.
6. **Confirm R2v3 certificate details.** The certification copy is accurate but generic — add SunTech's specific certificate number and certifying body to `src/data/certification.ts` and the cert page before launch.
7. **Bilingual EN/FR is implemented — but have the French reviewed.** English serves at the root (`/…`) and French at `/fr/…`, with a header/mobile language switcher and `hreflang` alternates. Chrome, navigation, footer, CTAs, the homepage, and the collection/contact pages are fully French; service, location and certification pages render French body content from the translated data layer, with a few page section-headings still in English (see the bilingual notes below). The French is professional Québec French written here — **have a native/legal reviewer confirm it for Bill 96 compliance** before relying on it publicly.
8. **A note on geographic scale.** Programmatic city pages are valuable only while the copy stays truthful about what's serviceable where (local collection vs. secure mail-in). If you expand further, prefer provincial/state/regional hub pages over very thin per-city pages to stay clear of Google's doorway-page guidance.

---

## Recommended next phases

### 1. Payload CMS + PostgreSQL
The original brief lists Payload + Postgres. This iteration ships the content as typed data modules instead, because a Payload build requires a live database (not available in the build sandbox) and installing Postgres was out of scope. The data layer was deliberately shaped to make the migration mechanical:

- The `Service`, `Location` and `Review` types in `src/data/` map directly to Payload collections (plus a `Site` global for NAP).
- Pages already centralise data access through `getService`, `getLocation`, `serviceSlugs`, `locationSlugs`, etc. — swap those for Payload queries (and feed `generateStaticParams` from Payload) and the components don't change, because the shapes stay the same.
- Keep `lib/seo.ts` as-is; it consumes the same typed objects.

### 2. Bilingual EN/FR — implemented (with follow-ups)
The site is now bilingual. Architecture and remaining work:

- **URLs.** English is the default and serves **unprefixed at the root** (`/services`, `/locations/montreal`, …); French serves under **`/fr/…`**. `hreflang` alternates (`en`, `fr`, `x-default`) and a per-locale `canonical` are emitted on every page; the sitemap lists both locales with alternates.
- **Switcher.** The header (desktop + mobile drawer) has an EN/FR toggle that swaps the current path's locale.
- **How it's wired.** All UI strings live in `src/i18n/dictionaries.ts` (English authoritative, French overlaid with automatic per-string English fallback). The data layer is locale-aware via `getServices/getService`, `getBusinessValue`, `getR2v3`, and `getLocations/getLocation/getCountryList/getHubCities/citiesInCountry` (each taking a `locale`). Page bodies were extracted into `src/views/*` content components rendered by both the root (`en`) and `/fr` (`fr`) route files, so there's a single source per page.
- **Coverage today.** Fully French: navigation, footer, all CTAs, the homepage (every section), and the collection and contact pages. French via the translated data layer: the five services, the four business-value blocks, the R2v3 certification content, the three country pages, all ~82 templated city/neighbourhood pages, and the eight Montréal hub intros.
- **Remaining French follow-ups (all non-blocking; pages build and render):**
  - A few **page-specific section headings** on the service-detail, certification, about, and country pages are still English literals (e.g. "Scope & capabilities", "Why it matters", "More than a recycler", "Tracked, documented, accountable"). They're easy to move into the dictionary.
  - The **eight hub placeholder reviews** remain in English (they're slated for replacement with verified reviews anyway — see pre-launch item 1).
  - `<html lang>` stays `"en"` for `/fr` pages because there's a single root layout. This is a minor accessibility/SEO nit; correcting it cleanly means moving to a `[locale]` root layout (a follow-up refactor). `hreflang`/`canonical` are already correct.
  - Have the French **reviewed by a native/legal reader for Bill 96**.

---

## French translation, translated URLs, real photography, interlinking (latest)

### Two real bugs fixed
1. **`/fr/a-propos` was rendering English.** `AboutView.tsx` had every string hardcoded in English (including a 6-item `roles` array) and never read `t.about.*` — even though a complete, correct French `about` block already existed in the dictionary. The view is now fully driven by the dictionary, and the `about` block was expanded in both languages to cover every heading, body, list and image alt on the page.
2. **French URLs were only half-translated.** `lp()` translated the *first* path segment only, so service and place slugs stayed English (`/fr/services/electronics-recycling`). Slug translation now covers the second segment too:

| English | French |
|---|---|
| `/services/electronics-recycling` | `/fr/services/recyclage-electronique` |
| `/services/secure-data-destruction` | `/fr/services/destruction-securisee-de-donnees` |
| `/services/itad` | `/fr/services/disposition-actifs-ti` |
| `/services/data-center-decommissioning` | `/fr/services/demantelement-centre-de-donnees` |
| `/services/metal-recycling` | `/fr/services/recyclage-de-metaux` |
| `/locations/united-states` | `/fr/emplacements/etats-unis` |
| `/locations/quebec-city` | `/fr/emplacements/ville-de-quebec` |

City names are proper nouns and stay identical in French (Montréal, Toronto, Boston, Ahuntsic-Cartierville…) — translating them would be wrong, not more French.

Because sitemap, canonicals, hreflang, breadcrumbs, schema and every internal link all route through `lp()`, they picked this up automatically. FR dynamic routes generate translated slugs via `frSubSlugs()` and resolve back to canonical English with `enSubSlug()` before hitting the data layer, so views and data stay in one slug vocabulary. All old French URLs 301/308-redirect to the new ones (specific slug rules ordered before the generic `:city` catch-all). This also fixed a latent canonical bug: `/fr/collecte/merci` previously self-reported `/fr/collecte/thank-you`.

### Real photography
Four supplied facility photos were cropped to 16:9, resized and shipped as `.jpg` + `.webp` pairs:
- `suntech-team-warehouse` and `suntech-team-data-wiping` → new **"Our team"** section on About (with copy about work being done in-house by our own staff, which is what makes a chain of custody real).
- `suntech-pallet-collection` → homepage **Free collection** section (replaces a generic image with an actual pallet of retired computers being loaded).
- `suntech-forklift-loading` → homepage **Chain of custody** section.

*Note:* the two team photos are only 750 px wide at source, so they are slightly soft on high-DPI screens. Send larger originals and they can be dropped in at the same paths.

### Interlinking (SEO/GEO)
Audited every direction. Already present: service → other services, city → services, city → nearby cities, country → services. **Missing: service → places.** Service detail pages now carry a *"Where we deliver it"* band linking to the eight hub cities plus the service-areas hub — this is what connects the service graph to the geo graph, and it is locale-correct (French pages link to `/fr/emplacements/…`). About also gained contextual links into data destruction, ITAD, R2v3, collection and service areas.

## Thank-you pages, i18n correctness, GEO/LLM discoverability (latest)

### ⚠️ Required cleanup before extracting this build
Routes moved into locale route groups, so the **old paths must be deleted** from the repo or Next will see two files resolving to the same URL and the build will fail (a zip cannot delete files). From the repo root:

```powershell
Remove-Item -Recurse -Force src/app/layout.tsx, src/app/page.tsx, src/app/not-found.tsx, `
  src/app/about, src/app/services, src/app/locations, src/app/collection, src/app/contact, `
  src/app/r2v3-certification, src/app/community-impact, src/app/fr, `
  src/views/CollectionThankYouView.tsx -ErrorAction SilentlyContinue
```

### Thank-you pages (4 total)
| Form | English | French |
|---|---|---|
| Collection | `/collection/thank-you` | `/fr/collecte/merci` |
| Contact | `/contact/thank-you` | `/fr/contact/merci` |

The contact form previously showed an inline success panel — **no URL**, so it could not be tracked as a conversion. It now redirects to a real thank-you page like the collection form: reference number, submitted summary, next steps, contact details. All four are `noindex, nofollow` (conversion pages should never rank) and are excluded from the sitemap and robots crawl. One shared `ThankYouView` renders all four.

### GTM conversion tracking
Both forms push a `generate_lead` event into the dataLayer on success with `form` (`collection`/`contact`), `reference` and `locale`. In GTM create a **Custom Event** trigger on `generate_lead` — more reliable than URL-based goals (survives the redirect and works if a visitor never lands on the thank-you URL). The thank-you URLs also work as destination goals if preferred.

### i18n / SEO correctness fixes
- **`<html lang>` was hardcoded `en`** on every page — French pages declared themselves English (bad hreflang signal, screen readers read French with English phonemes). Routes now live in `(en)` / `(fr)` route groups with a root layout each, emitting `lang="en-CA"` / `lang="fr-CA"`. Shared chrome lives in `SiteBody` + `lib/gtm.ts` so nothing is duplicated. Static generation is preserved (196 pages).
- **~82 duplicate French routes removed.** Both old and new French slugs existed (`/fr/about` *and* `/fr/a-propos`, `/fr/locations/[city]` *and* `/fr/emplacements/[city]`, …) — real duplicate-content risk. The stale trees are gone; the old URLs still 301/308-redirect to the new slugs.
- **Skip-to-content link** is now localized.
- **Schema is locale-aware**: `Organization`, `RecyclingCenter` (LocalBusiness), `Service` and location schemas now carry `inLanguage`, translated descriptions and locale-correct URLs (`/fr/services/itad`, `/fr/emplacements/montreal`). Added a `WebSite` node, `@id` cross-references, `hasCredential` (R2v3 → SERI), `hasMap`, `currenciesAccepted`, and geo targeting via `GeoCircle` (120 km radius around the Longueuil facility).
- **Sitemap**: 180 URLs, every one carrying `hreflang` alternates for both locales plus `x-default`; noindex pages excluded.

### GEO (AI / answer-engine visibility)
Added **`/llms.txt`** — the emerging convention for AI assistants and answer engines. Plain-text, structured: what SunTech does, NAP, hours, R2v3 certification with the SERI link, all services in both languages, key URLs, and a facts block (data destruction standard, free-collection scope, countries served, and explicitly *not* Mexico). This is what keeps AI answers about the business accurate instead of guessed.

### Responsive fixes
- **Buttons** had `whitespace-nowrap`, so long French labels (e.g. "Découvrir notre engagement communautaire") overflowed a 320 px viewport. Now wrap below `sm` and stay on one line above it, with `max-w-full`.
- **ESG stat numbers** were a fixed 32 px in a 2-up mobile grid; now `clamp(24px,7vw,32px)`.
- Audited and confirmed clean: no fixed pixel widths, no oversized `min-w`, breadcrumbs wrap, footer email breaks, the desktop mega-menu's 2-column grid is `lg:`-only, all images carry explicit dimensions + `sizes`.

## Email delivery + contact form (latest)

**Why the collection lead didn't email:** the mailer only sends when SMTP env vars are present, and they were never set in Coolify — so the lead was captured but the email was silently skipped (logs now say `[mail:*] SMTP_HOST not set`). Setting the variables below fixes it; no code change is needed to "turn it on".

**Set these in Coolify (then redeploy):**
```
SMTP_HOST=suntechrecycle.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=nick@suntechrecycle.com
SMTP_PASS=<new rotated password>
MAIL_TO=nick@suntechrecycle.com
MAIL_FROM=nick@suntechrecycle.com
```
The mailbox password was shared in chat — rotate it first and use the new value. If the host presents a mismatched TLS cert and sending fails, add `SMTP_TLS_REJECT_UNAUTHORIZED=false`. If the host blocks send-from == send-to on one mailbox, set `MAIL_FROM=no-reply@suntechrecycle.com`.

**Both forms now send server-side to nick@ (EN + FR):**
- Collection form → `/api/collection` (unchanged flow: reference + admin email + customer confirmation).
- Contact form → the contact page now has a real server-sent form (`/api/contact`) instead of a `mailto:` link. Admin email to nick@ (Reply-To = sender) + customer confirmation, honeypot, inline validation, and an inline success state with a reference.
- The mailer auto-selects implicit TLS for port 465 and logs each send (`[mail:*] sent id=…`) so delivery is verifiable in Coolify logs.

**Leads dashboard (Payload):** not yet built — Payload CMS requires a database, which isn't provisioned. See the delivery notes for the recommended approach and the one decision needed before building it.

## Community impact & certification (latest)

- **Community Impact** — a new homepage section (below the services area, above the final CTA) and a dedicated **`/community-impact`** page (+ `/fr/community-impact`), bilingual and SEO-tuned, with FAQ `FAQPage` structured data for rich results. Content is grounded in the **real, documented donation to École Saint-Lawrence** (Candiac) using the team photo and the thank-you letter as proof — framed for ESG/CSR and B2B trust. *Note:* the original prompt referenced an "autism" initiative, but the supplied proof is a school donation, so the copy reflects that truthfully; no unverifiable claim is published.
- **Certification trust expansion** — the official **SERI R2v3 logo** (from `R2v3-Logo.zip`) now replaces the prior logo site-wide (`public/images/r2v3-logo.png` + `-white.png`). A reusable `CertTrustPanel` appears on the About page and every service-detail page (Electronics Recycling, Secure Data Destruction, etc.); the footer carries a certification trust line; and the R2v3 page gained an "Industries we serve" section.
- **Images** — `suntech-community-team.jpg` is cropped from the WhatsApp screenshot (iMessage banner removed). For best print/retina quality, drop in the original full-resolution photo at the same path when available.
- **Build status** — `pnpm lint` and `pnpm build` both pass clean (no warnings); ~218 routes (adds `/community-impact` + `/fr/community-impact`). Next.js `Image` with explicit width/height is used throughout to avoid layout shift.

## Website improvements & collection form (latest)

- **Official R2 logo** — the attached SERI **R2 v3 CERTIFIED** logo replaces the previous mark everywhere (`public/images/r2v3-logo.png`). It's the supplied logo, only cropped from the screenshot and squared — never redrawn or recolored. `CertBadge` renders it as a rounded seal so it sits cleanly on light and dark surfaces.
- **French URLs** — French routes are now fully translated: `/fr/a-propos`, `/fr/emplacements` (+ `/fr/emplacements/[city]`), `/fr/collecte`, `/fr/certification-r2v3`, `/fr/impact-communautaire` (services/contact keep their words). Slug translation lives in `lp()` / `switchLocalePath()`, so navigation, breadcrumbs, canonical, hreflang, sitemap and internal links all follow. Old English-slug French URLs **301/308-redirect** to the new ones (see `next.config.ts`).
- **Favicon & PWA** — `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` (16/32/48) and `app/manifest.ts` (theme `#0f6b3a`, 192/512 icons) — a forest-green "S" monogram, auto-wired by Next on every tab.
- **Mexico removed** — dropped from the data layer, navigation, structured data, sitemap and all copy (now Canada + United States only). `/locations/mexico` returns 404.
- **Collection page → B2B lead form** — a full request form now sits at the top of `/collection` (and `/fr/collecte`): required First/Last/Email/Phone + "How can we assist?" dropdown, optional address/items/date/time/equipment/comments, consent checkbox, inline validation, and a hidden honeypot. Submits to the **`/api/collection`** route (Node runtime), which generates a reference (`STR-2026-######`), emails **nick@suntechrecycle.com** (Reply-To = customer) plus a confirmation email to the customer via **nodemailer/SMTP**, and returns the reference. A premium **thank-you page** (`/collection/thank-you`, `/fr/collecte/merci`) shows the reference, submitted summary, next steps and contact.
  - **Action required:** set the SMTP variables in Coolify (see `.env.example`) for emails to actually send. Until then the form still works and shows the thank-you + reference; no email goes out. The app runs in server mode, so the API route works in production.
- **Terminology** — copy standardized on "collection" (no "removal"/"pickup service").
- **Build status** — `pnpm lint` and `pnpm build` pass clean (no warnings). Form fields, validation, honeypot, reference generation, thank-you flow, redirects and favicons all verified.

## Deployment notes

- Built to deploy on **Coolify** with the standard Next.js flow (`pnpm install` → `pnpm build` → `pnpm start`). No custom Dockerfile/Nginx/Traefik changes are part of this repository.
- Leaflet map tiles are fetched by the visitor's browser from OpenStreetMap; no server-side map key or proxy is required.
- `next/image` optimisation runs under `next start` in production; brand images ship as `.webp`/`.jpg` pairs in `public/images`.
