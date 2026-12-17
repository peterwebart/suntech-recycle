# Suntech Recycle website: audit (December 2026)

Phase 1 deliverable. Covers the repository as supplied (`suntech-recycle.zip`, branch `main`, last commit `5e7c9cc`).

## 1. Current architecture

| Item | Finding |
|---|---|
| Framework | Next.js 15.5.19 (App Router), React 19.2, TypeScript 5.9 (strict) |
| Styling | Tailwind CSS 4.3 with `@theme` tokens in `src/app/globals.css` |
| Package manager | pnpm 9.15, Node ≥ 20.9 (verified on Node 22) |
| CMS / database | **No Payload CMS and no PostgreSQL in the repository.** The README states content was shipped as typed TypeScript modules because a Payload build needs a live database. There is no `payload.config`, no collections, no DB adapter and no `DATABASE_URI`. |
| Content | Typed data modules in `src/data/*` plus a 1,378-line UI dictionary in `src/i18n/dictionaries.ts`. French is an overlay that silently falls back to English. |
| i18n | English unprefixed, French under `/fr` with translated slugs (`lp()`, `switchLocalePath()`), `(en)` and `(fr)` root layouts with correct `lang="en-CA"` / `lang="fr-CA"`, hreflang + canonical per page. |
| Forms | `/api/collection` and `/api/contact` (JSON, honeypot, validation, reference number, Resend email to `MAIL_TO` + customer confirmation). Thank-you pages are `noindex`. |
| Email | Resend (`RESEND_API_KEY`). `nodemailer` is listed in `package.json` but not imported anywhere. |
| Analytics | GTM container `GTM-5LQFSBGC`; `generate_lead` dataLayer event on both forms. No phone, email, CTA or chat events. |
| Maps | Leaflet + OpenStreetMap tiles (client-only). |
| Deployment | Coolify, standard `pnpm install → pnpm build → pnpm start`. No Dockerfile or proxy config in the repo. |

## 2. Pages and SEO structure (before)

* 196 statically generated pages, 180 URLs in the sitemap.
* 5 services: electronics recycling, secure data destruction, ITAD, data-centre decommissioning, metal recycling.
* 77 location pages per locale: 2 countries, 8 Greater-Montréal hubs, **26 Montréal neighbourhoods, 19 Canadian cities and 22 US cities generated from one template that only swaps the place name.**
* Single R2v3 page at `/r2v3-certification`. ISO 14001 and ISO 45001 are not mentioned anywhere.
* Structured data: `Organization`, `RecyclingCenter` (LocalBusiness), `WebSite`, `Service`, `BreadcrumbList`, plus a `RecyclingCenter` for **every city page, each carrying the Longueuil street address**.
* `llms.txt`, sitemap and robots are generated.

## 3. Design and UX problems

* The logo in the header and footer is an **SVG redraw** (orange “Sun”, green “Tech”), not the original SunTech leaf logo. The favicon is an invented “S” monogram.
* **10 of the 16 photographs are AI-generated** and show a fabricated “SunTech RECYCLE” logo on trucks, walls and bins: homepage hero, electronics recycling facility, data destruction, ITAD, data-centre, metal recycling, free pickup, chain of custody, industries, ESG. Only six images are genuine (pallet collection, forklift loading, team in warehouse, team data wiping, community team photo, school thank-you letter).
* Template look: dark hero, monospace eyebrow labels, `CC-01` step codes, icon tiles in rounded squares on every card, gradient bars, hover-lift on every card, scroll-reveal animation on every block.
* Homepage has 12 sections and no clear hierarchy; the primary message (“Electronics recycling, reimagined.”) does not say what Suntech does or where.
* Several page headings are hard-coded English on French pages (service detail, certification, about), so French pages mix languages.

## 4. Content accuracy problems (high priority)

* **24 fabricated customer reviews** (names, job titles, star ratings) are published as real on the eight Greater-Montréal pages (`REVIEWS_ARE_SAMPLE = false`).
* **Invented metrics** on the homepage (12+ years, 8,400 t recycled, 240+ clients, 5,000+ collections) and in the ESG block (98% diversion, 8.4 kt recovered, 100% downstream audited). The tCO₂e figure is a hard-coded dash because there is no data source behind any of these numbers.
* Unverified capability claims: GPS-tracked transport, degaussing, on-site and witnessed destruction, zero landfill, NIST 800-88, serialized certificate per asset, Law 25 “compliant”, same-week scheduling.
* Remarketing, resale, refurbishment and “electronics buyback” are advertised (ITAD and About pages, llms.txt). Brief 2 says not to advertise these unless Suntech confirms them.
* The collection form offers “Volunteering at ERA”, “Donation program” and “Media enquiry”, which look copied from another organization.

## 5. SEO risks

* 67 near-identical templated location pages per language (134 URLs) are a doorway-page pattern under Google’s spam policies and can depress the whole domain.
* LocalBusiness schema on city pages implies a physical presence in cities where Suntech has none.
* Fake reviews on pages that also carry structured data are a manual-action risk.
* No ISO content, no materials or industry pages, and no FAQ content outside one page, so the site cannot rank for e-scrap buying or most commercial queries in the briefs.
* `/fr/services/itad` style duplicates are only prevented by redirects; dynamic routes accept any slug.

## 6. Implementation plan

1. **Keep the stack.** Payload CMS and PostgreSQL are not in the repository, and adding them requires provisioning a database in Coolify, which the brief rules out. New content is built as typed, CMS-shaped collections (`src/content/*`) with a `status` field so unconfirmed items stay unpublished. The shapes map one-to-one to Payload collections if a database is provisioned later.
2. **Brand:** original logo restored from the supplied file (background removed, not redrawn), favicon cut from the original leaf, new restrained design system using the logo’s green, charcoal type and IBM Plex Sans. All AI imagery removed.
3. **Homepage:** the nine sections in brief 1, plus a slim “We buy electronic scrap” band (brief 2).
4. **Certifications:** one page for R2v3, ISO 14001 and ISO 45001 at `/certifications` (301 from `/r2v3-certification`). Certificate numbers, dates and scopes are left as clearly marked gaps.
5. **Services, materials, industries:** reusable templates; 15 service pages, 12 material pages (one held as draft), 8 industry pages, each with unique copy and FAQs in English and Québec French.
6. **Locations:** unique pages for the brief’s markets, province hub pages, consolidation of templated pages with 301 redirects, no LocalBusiness schema outside Longueuil.
7. **Conversion and trust:** tawk.to (click-to-load, EN/FR widgets via env vars), testimonial collection (empty, unpublished), operations gallery from genuine media, extended collection form with optional file upload, phone/email/CTA/chat events.
8. **Environmental reporting:** data model, calculation and methodology; metric hidden until verified data exists.
9. **Technical SEO and QA:** sitemap, hreflang, canonicals, breadcrumbs, schema, redirects, link check, lint, typecheck, build, mobile and desktop screenshots in both languages.
