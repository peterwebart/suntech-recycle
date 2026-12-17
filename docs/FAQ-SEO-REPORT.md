# Bilingual FAQ, SEO, local search and AI discoverability: report

December 2026. Covers the master implementation prompt ("Bilingual FAQ, SEO, local search and AI discoverability"), the 162-question master bank, and the same release's admin (CMS), free-collection rule and branding work. Nothing has been deployed: the changes are on a branch with a pull request; merging it deploys through Coolify.

## 1. Audit summary (before this release)

- **Site:** Next.js App Router, English at `/` and Quebec French at `/fr` with translated slugs, typed bilingual content in `src/content/**`, about 200 prerendered pages. The live site at suntechrecycle.com was still the previous version (text-only header, old colours, "free for 20 items or more").
- **FAQs:** 446 FAQs already existed, all bilingual, each written on its own page (14 services, 12 materials, 8 industries, 51 locations, and the homepage, About, Contact, Collection and Certifications pages). There was no FAQ hub and no way to manage FAQs without code.
- **Forms:** collection/scrap-quote form (multipart with up to 3 files) and contact form, both posting to `/api/*`, emailed through Resend. Kept unchanged; submissions are now also stored (see 7).
- **Analytics:** GTM `GTM-5LQFSBGC`; the site pushes `generate_lead`, `phone_click`, `email_click`, `cta_click` and chat events. Kept unchanged.
- **Technical SEO:** canonical URLs, hreflang (`en-CA`, `fr-CA`, `x-default`), sitemap with alternates, robots, `llms.txt`, JSON-LD (Organization, RecyclingCenter, WebSite, Service, BreadcrumbList, FAQPage). All kept.
- **Logo and colours:** the redesign (original leaf logo, logo greens) was complete in the repository but not deployed; it goes live with this branch.

## 2. New and modified URLs

New (EN | FR):

| English | French |
| --- | --- |
| /faqs | /fr/faq |
| /faqs/selling-electronic-scrap | /fr/faq/vente-de-ferraille-electronique |
| /faqs/electronics-recycling | /fr/faq/recyclage-electronique |
| /faqs/commercial-collection | /fr/faq/collecte-commerciale |
| /faqs/data-destruction | /fr/faq/destruction-des-donnees |
| /faqs/certifications | /fr/faq/certifications |
| /guides | /fr/guides |
| /guides/prepare-electronic-scrap-for-evaluation | /fr/guides/preparer-rebuts-electroniques-evaluation |
| /guides/municipal-drop-off-vs-commercial-recycling | /fr/guides/depot-municipal-ou-recyclage-commercial |
| /guides/data-destruction-options-hard-drives-ssds | /fr/guides/options-destruction-donnees-disques-durs-ssd |
| /locations/south-shore | /fr/emplacements/rive-sud |
| /locations/north-shore | /fr/emplacements/rive-nord |
| /admin (not indexed) | |

Redirects added: `/faq` → `/faqs`, `/fr/faqs` → `/fr/faq` (and sub-paths). No existing URL changed; all 271 URLs of the previous site still resolve (checked).

Modified: every material, service, industry, location and company page now shows its FAQs from the central FAQ collection (same questions as before, plus the bank answers placed there).

## 3. FAQ inventory

Complete inventory, by page, with keys, categories, bank numbers and status: [`FAQ-INVENTORY.md`](FAQ-INVENTORY.md). It also maps every bank question 1–162 to the FAQ that answers it.

## 4. Counts

| | English | French |
| --- | ---: | ---: |
| FAQs in the system | 531 | 531 |
| Published | 528 | 528 |
| Withheld (needs business confirmation) | 3 | 3 |

- 162 bank questions: **89** answered by 81 new answers (some near-identical bank questions share one answer, e.g. 21 and 24), **73** answered by FAQs that already existed on the right page.
- New answers placed: 48 on the five FAQ topic pages, 16 on material pages, 5 on service pages, 12 on Quebec location pages.
- Each question has one home. The FAQ topic pages show their own answers in full and link to answers on other pages (with an anchor that opens the answer), so no answer is duplicated across pages.

## 5. Keyword-to-URL map

[`KEYWORD-MAP.md`](KEYWORD-MAP.md): 94 pages, one primary keyword per language, secondary keywords and intent. Cannibalization check: no two pages share a primary keyword in either language (two French duplicates found during the work were fixed: the Quebec province and Quebec City pages, and the data-destruction service page and guide). No search volumes are listed: none were measured.

French keywords from the brief are used where they fit naturally, for example "acheteur de ferraille électronique", "achat de RAM au rebut" (RAM page and Montreal FAQ), "achat de ferraille électronique sur la Rive-Sud" (South Shore page), "recyclage électronique au Québec" (Quebec page), "recyclage de circuits imprimés" (circuit boards), "destruction sécurisée des données" (data destruction service).

## 6. Quebec local pages

- **New:** South Shore / Rive-Sud (served from the Longueuil facility; links to Longueuil, Brossard, Saint-Hubert, Boucherville) and North Shore / Rive-Nord (Terrebonne to Mirabel; links to Laval and Terrebonne). Each has its own context and FAQs; no near-identical city pages, no implied offices.
- **Updated with local FAQs (bank L):** Montreal (scrap RAM, Greater Montreal collection, obsolete IT equipment), Longueuil (who buys scrap electronics), Quebec (CPUs and motherboards, Sherbrooke and Gatineau, municipal drop-off versus commercial recycling, selling instead of a depot, arranging responsible recycling).
- Other target places (Saint-Lambert, Saint-Bruno-de-Montarville, Candiac, La Prairie, Châteauguay, Repentigny, Blainville, Boisbriand, Saint-Eustache, Mirabel) are named inside the two shore pages rather than given thin pages of their own. Their inclusion relies on the previous site's promise of free business collection on the South and North Shore; listed for confirmation.

## 7. Technical SEO

- **Admin (Payload CMS + PostgreSQL)** at `/admin`: submissions, FAQs, guides, all page wording, certificate details. Pages stay statically generated; edits trigger an immediate refresh, with a 10-minute background refresh as a fallback. Without a database the site runs on its built-in content. The build never connects to the database.
- **Next.js 15 → 16** (required by Payload 3.97), React 19.2.9, ESLint flat config.
- **Sitemap:** FAQ hubs, guides and the two new location pages added, with hreflang alternates. `lastmod` is the generation date for all pages (per-page modification dates are listed as a next step).
- **robots.txt:** `/admin` disallowed (in addition to `/api/` and thank-you pages).
- **llms.txt:** FAQ topics, guides, and a "What Suntech does not do" section (no working equipment purchases, no published prices, hazardous items reviewed separately). It is a convenience for AI assistants; it does not guarantee visibility and is not presented as doing so.
- **Explicit business facts** in visible HTML on `/faqs` ("Key facts"): what Suntech does, buys and does not buy, collection rule, facility and hours, service area, certifications, data destruction, how to get an evaluation.
- **Answer format:** direct answer first; new answers average 58 words in English and 71 in French (range 29–79 in English); links inside answers use descriptive anchors.
- **Meta descriptions** of new pages kept under 160 characters.

## 8. Structured data

- **FAQPage** only where the questions and answers are visible on the page (190 pages), with links stripped from the answer text. Google stopped showing FAQ rich results on 7 May 2026, so none are promised; the markup stays because it accurately describes the visible content and other search engines and AI systems read it.
- **Article** for each guide (headline, description, dates, publisher), **ItemList** on the guides index, **BreadcrumbList** on every new page.
- Unchanged: Organization, RecyclingCenter (Longueuil only; no LocalBusiness for places without a facility), WebSite, Service.

## 9. Internal linking

- FAQ answers link to the material, service, location, form and certification pages they mention (for example "[scrap RAM](/materials/scrap-ram)"), translated automatically on French pages.
- FAQ topic pages link to related answers on other pages, grouped by category, each link landing on the opened answer.
- `/faqs` links to every topic page, to all page-level FAQs and to the guides.
- Guides link to services, materials, FAQ topics and the request form; "Related pages" block on each guide.
- FAQ and Guides added to the Company menu and the footer.

## 10. Business facts needing confirmation

[`BUSINESS-CONFIRMATION.md`](BUSINESS-CONFIRMATION.md): individual sellers, valuation basis, containers, what counts as an item, who counts as a business, collection below 12 items, shipping costs, drop-off appointments, reply time, data wiping and R2v3 Appendix B, in-house shredding, the named shore towns, certificate details, GA4/Ads IDs and consent.

## 11. Content withheld

- Three drafted FAQ answers (bank 10, 25, 125), kept as drafts in the admin.
- No prices, per-pound or per-kilogram rates, payment terms, minimum quantities (beyond the confirmed 12-item free-collection rule), environmental figures, customer names or reviews, offices outside Longueuil, or certification scopes and appendices.
- The question bank's "Do you accept…" questions are answered only for materials in Suntech's confirmed materials list; batteries, CRT displays, lamps and mercury devices are described as reviewed separately.
- Degaussing is explained as a general method; the site does not claim Suntech performs it.

## 12. Build, lint and QA results

- `pnpm lint`: 0 problems. `pnpm typecheck`: 0 errors.
- `pnpm build` (Next.js 16.5.2, Turbopack): success, 225 static pages, built with `DATABASE_URI` pointing at an unreachable database to prove the build does not depend on it.
- Crawl of the production build: 210 sitemap URLs and 238 pages, no broken internal links, no missing titles or descriptions, one H1 per page, canonical and hreflang present on every page. The previous site's 271 URLs all resolve (direct or 308 redirect).
- JSON-LD parsed on every page: Organization 210, RecyclingCenter 210, WebSite 210, BreadcrumbList 208, FAQPage 190, Service 170, ItemList 8, Article 6.
- Admin tested against PostgreSQL: migrations, first-run seed (628 items in about 3 seconds, idempotent), admin sign-in, REST API closed to anonymous users, public account creation blocked, FAQ edit visible on the live page on the next request, both forms stored in Submissions with email status. Built-in content and CMS content compared field by field: identical.

## 13. Risks

- **Node version on Coolify:** Payload needs Node 22.23.5+ (or 24.22.3+). If the build image is older, set Node 22 or 24 in the Coolify build settings.
- **Database:** submissions and edits live in PostgreSQL; schedule Coolify backups. If the database is down, the site keeps serving pages and forms keep emailing.
- **First admin account:** set `PAYLOAD_ADMIN_EMAIL`/`PAYLOAD_ADMIN_PASSWORD` before the first start; remove the password afterwards.
- **Content drift:** once the admin is in use, it is the source of truth for wording; developers changing built-in copy in code will not overwrite edits already in the database (by design).
- **Shore towns and the 12-item rule** rely on confirmations listed in section 10.
- **GTM:** tags published as container version 14 on 17 December 2026 (see [`GTM-TRACKING.md`](GTM-TRACKING.md)). The GA4 key event for `collection`, GA4 custom dimensions and the Google Ads import still need the account owner's go-ahead, and one existing Google Ads call-conversion tag that fires on every page load is flagged there.

## 14. Prioritized next steps

1. Merge the pull request; in Coolify add PostgreSQL and the four variables (see [`CMS.md`](CMS.md)), check Node 22+, redeploy.
2. Finish conversion tracking (see [`GTM-TRACKING.md`](GTM-TRACKING.md)): publish the pending `site_language` correction, mark `collection` as a GA4 key event, register the custom dimensions, import `collection` and `contact` into Google Ads, and review the flagged call-conversion tag.
3. Answer [`BUSINESS-CONFIRMATION.md`](BUSINESS-CONFIRMATION.md); publish the three withheld FAQs if confirmed; enter certificate details.
4. Submit the sitemap in Google Search Console and Bing Webmaster Tools; request indexing of `/faqs`, the five topic pages, the guides and the shore pages.
5. After 6–8 weeks, review Search Console queries by page and adjust primary keywords, FAQ order and answers in the admin.
6. Add per-page `lastmod` dates to the sitemap from CMS modification dates.
7. Consider more guides where Search Console shows informational demand (e.g. preparing servers for recycling, documenting e-waste for ESG reporting).
