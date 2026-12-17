# Suntech Recycle: implementation report

December 2026. Covers both briefs: "Website redesign, SEO & conversion
optimization" and "Materials, services, SEO landing pages & FAQ". The
pre-implementation audit is in `docs/AUDIT.md`.

> **Update (second release, December 2026):** admin at `/admin` (Payload CMS
> with PostgreSQL) for submissions, FAQs, guides and page wording; a bilingual
> FAQ system answering the 162-question master bank; FAQ topic pages; guides;
> South Shore and North Shore pages; Next.js 16; and the free-collection rule
> confirmed by Suntech: **free for businesses with 12 or more items, wherever
> Suntech collects**. See `docs/FAQ-SEO-REPORT.md` and `docs/CMS.md`. Items 5
> and 6 in the confirmation list below are superseded by
> `docs/BUSINESS-CONFIRMATION.md`. Conversion tracking is configured in GTM
> (container version 14); see `docs/GTM-TRACKING.md`.

## At a glance

| | Before | After |
|---|---|---|
| Indexable pages (per language) | 90, of which 67 were name-swapped location templates | 93, each with its own copy |
| Service pages | 5 | 14 |
| Scrap material pages ("We buy electronic scrap") | 0 | 12 published, 1 draft |
| Industry pages | 0 | 8 |
| Location pages | 77 (26 Montreal neighbourhoods, 22 US cities) | 49: Canada, United States, 5 provinces, 42 cities |
| FAQs | A few | About 446 per language, all with FAQPage markup |
| AI-generated images | 10 | 0 |
| Invented reviews and statistics | 24 reviews, several metrics | 0 |
| French | Partial, some English fallback | Complete Quebec French, translated URLs |

Brand: the original SunTech leaf logo is used unchanged (white background made
transparent and the empty margin trimmed; proportions and colours untouched).
The palette is taken from the logo: lime `#8CD402` for accents on dark
backgrounds, dark green `#3A6B06` for buttons and links on white (6.4:1
contrast), charcoal type, white and light neutral backgrounds, IBM Plex Sans
only, small corner radii, no decorative icons, gradients or scroll animations.

## 1. Pages modified

All existing pages were rewritten in English and Quebec French:

- Home (`/`, `/fr`): rebuilt in the brief's nine sections, plus a "We buy
  electronic scrap" band and a seven-question FAQ. The environmental impact
  and testimonial sections are built but stay hidden until real data exists.
- About (`/about`, `/fr/a-propos`): remarketing, NIST and "serialized
  certificate" claims removed; two lines of business, facility, approach,
  certifications, service area, FAQ.
- Community impact (`/community-impact`, `/fr/impact-communautaire`): limited
  to what the photo and letter show (donation to École Saint-Lawrence,
  Candiac; letter dated June 22, 2026). "Bilingual school" and "a portion of
  recovered value is reinvested" were removed as unverified.
- Contact (`/contact`, `/fr/contact`): details, facility map, restyled form,
  FAQ.
- Collection (`/collection`, `/fr/collecte`): new form (see section 6), next
  steps, FAQ. The form appears right after the intro on mobile.
- Thank-you pages (4): show the reference number and a summary of what was
  sent, including attached file names.
- Services index and the four existing service pages (electronics recycling,
  secure data destruction, ITAD, data centre decommissioning).
- Locations index and the 25 location pages kept from the old site (rewritten
  with city-specific content).
- 404 page (English and French).

## 2. Pages created

English URLs shown; each has a French equivalent with a translated slug.

**Services (10 new):** computer-recycling, laptop-recycling, server-recycling,
networking-equipment-recycling, it-equipment-disposal, hard-drive-shredding,
commercial-electronics-collection, bulk-electronic-scrap-collection,
electronic-scrap-buying, material-recovery (replaces metal-recycling).

**Scrap materials (`/materials`, `/fr/matieres`):** index plus
scrap-motherboards, scrap-ram, scrap-cpus, computer-circuit-boards,
expansion-cards, server-scrap, networking-equipment-scrap,
telecom-electronic-scrap, hard-drive-ssd-scrap, laptop-electronic-scrap,
computer-power-supplies, computer-cables. `other-electronic-scrap` exists as a
draft and is not published until Suntech confirms what it covers (category L).
Each page has a unique H1, types, accepted condition, preparation, suppliers,
valuation (with the required wording, no prices), logistics, a four-step quote
process, 6 to 10 FAQs, a "Sell your scrap …" CTA that pre-fills the quote form,
and related links.

**Industries (`/industries`, `/fr/secteurs`):** businesses, data-centres,
manufacturers, schools, healthcare, government, it-companies,
repair-shops-wholesalers.

**Certifications (`/certifications`, `/fr/certifications`):** Suntech's own
certification copy, R2v3 relevance list, ISO 14001 and ISO 45001 certified by
Amtivo, official marks where supplied, a certificate-details table that only
shows fields once they are confirmed, and FAQs.

**Locations (24 new):** provinces Quebec, Ontario, Alberta, Saskatchewan and
British Columbia; Red Deer, Lethbridge, Airdrie, St. Albert, Sherwood Park,
Leduc, Nisku, Beaumont, Saskatoon, Regina, Moose Jaw, Prince Albert, Richmond,
Coquitlam, Maple Ridge, Langley, Abbotsford, Markham, Vaughan.

Location pages state plainly that Longueuil is the only facility. Three service
models are used: direct collection in Greater Montreal, scheduled collections
for the rest of Quebec, and freight collection or secure shipping elsewhere.
Collection is free for businesses with 12 or more items in all three
(second release). Province pages describe the actual
provincial programs (ARPE-Québec, Ontario's EEE regulation under RPRA, ARMA,
EPRA Saskatchewan and EPRA BC), verified in December 2026.

## 3. Components created or modified

**Created**

- Content layer (`src/content/`): typed, bilingual, CMS-shaped collections
  with `status`, a client-safe route registry, a server loader that fails the
  build if the registry and content disagree or a related link is broken,
  media library (genuine photos only), certifications, impact, testimonials.
- Views: `ServiceView`, `MaterialView`, `IndustryView`, `LocationView` (city
  and region templates), `CatalogueIndexViews`, `LocationsIndexView`,
  `CertificationsView`, `CommunityView`, `UtilityViews` (thank-you, 404).
- Blocks and UI: `PageHero`, `CtaBand`, `Lists` (check list, steps, points,
  link list), `ContactDetails`, `ImpactMetric`, `Testimonials`, `Photo`,
  `FaqList`, `CertMarks`, form `Fields`, `SubmissionSummary`.
- `ChatWidget` (tawk.to), `AnalyticsListener` (phone, email and CTA clicks),
  `global-not-found.tsx` (bilingual 404).
- Libraries: `uploads.ts` (file signature checks), `rateLimit.ts`,
  `formStorage.ts`, `pageMeta.ts`.

**Modified**

- Header (utility bar, mega-menus for services, scrap, industries,
  locations and company; accessible mobile drawer; EN/FR switch to the
  equivalent page), Footer, Logo, SiteBody, Button, Container, Icon,
  Breadcrumbs, LocationMap.
- `seo.ts` (metadata builder, hreflang, Organization, RecyclingCenter for the
  Longueuil facility only, WebSite, Service, BreadcrumbList, FAQPage,
  ItemList), `navigation.ts`, `i18n/config.ts`, `i18n/dictionaries.ts`
  (complete French, no fallback), `site.ts`, `globals.css`.
- Forms: `CollectionForm`, `ContactForm`, both API routes, validation,
  `mailer.ts`.

**Removed:** the old section components, fake reviews, `CertBadge`, `Shot`,
the scroll-reveal observer, old data files and views (55 files in total,
including the 10 AI images and the recreated R2 logo files; listed in
`docs/REMOVED-FILES.md`), and the unused `nodemailer`, `@types/nodemailer`,
`@fontsource/ibm-plex-mono` and `@fontsource/space-grotesk` packages.

## 4. SEO improvements

- Every page has a unique title (65 characters or less) and description
  (about 110 to 160 characters), one H1, logical H2/H3 structure, canonical
  URL and `en-CA` / `fr-CA` / `x-default` hreflang. No duplicate titles or
  descriptions across the 186 sitemap URLs.
- Each service, material, industry and city entry has a recorded primary
  keyword and secondary keywords (in the content files), used in the H1,
  title, intro and FAQs without stuffing.
- Structured data: Organization (with the three certifications as
  credentials), RecyclingCenter for the Longueuil facility only, WebSite,
  Service with area served, BreadcrumbList, FAQPage and ItemList. No invented
  addresses, hours, ratings or reviews.
- Internal linking: services, materials, industries and cities link to each
  other through related-page lists, the mega-menu and the footer; each city
  links to nearby service areas and its province.
- Name-swap doorway pages were replaced with real pages or redirected.
- `sitemap.xml` (186 URLs with alternates, drafts and thank-you pages
  excluded), `robots.txt` (blocks `/api/` and thank-you pages), `llms.txt`
  rewritten with verified facts only, web manifest with the brand icon.
- Self-hosted font, static generation, no scroll animations, chat script not
  loaded until requested. Shared JavaScript is about 102 kB; most pages add
  less than 10 kB.

## 5. URL changes and redirects

All in `next.config.ts`, permanent (308). All 271 old URLs (both languages)
were tested and resolve to a live page.

| Old | New |
|---|---|
| 22 Montreal neighbourhood pages (Ville-Marie, Plateau, Verdun…) | `/locations/montreal` |
| Dorval, Pierrefonds-Roxboro, Dollard-des-Ormeaux, Kirkland | `/locations/pointe-claire` |
| 22 US city pages | `/locations/united-states` |
| Kitchener-Waterloo | `/locations/ontario` |
| Trois-Rivières | `/locations/quebec` |
| Winnipeg, Halifax | `/locations/canada` |
| `/services/metal-recycling` | `/services/material-recovery` |
| `/r2v3-certification` | `/certifications` |

French equivalents redirect the same way (`/fr/emplacements/…`,
`/fr/services/recyclage-de-metaux`, `/fr/certification-r2v3`). Redirects from
the previous release (English-slug French URLs) were kept.

## 6. New functionality

- **Collection and scrap-quote form:** first and last name, company, email,
  phone, location, equipment type, approximate quantity, service requested,
  details and up to three optional photos or inventory files (8 MB each; JPG,
  PNG, WEBP, HEIC, PDF, CSV, XLS, XLSX). Files are checked on the server by
  their actual content, not only the extension, and attached to the internal
  notification only. Links from material pages pre-fill the form
  (`?service=scrap&material=…`). Kept from before: honeypot, validation,
  reference numbers, admin and customer emails, thank-you pages. Added: a
  minimum fill time, length limits and per-IP rate limiting.
- **Tracking (GTM dataLayer):** `generate_lead`, `phone_click`, `email_click`,
  `cta_click` (collection and quote buttons) and chat events. Tested in a
  browser.
- **tawk.to chat:** English and French widgets from environment variables;
  renders nothing until configured. By default no tawk.to script, request or
  cookie loads until the visitor clicks "Chat with us".
- **Environmental reporting:** records by period and category, EPA WARM v16
  factors, documented method, estimate or verified label; hidden until Suntech
  approves real data (`docs/ENVIRONMENTAL-REPORTING.md`).
- **Testimonials:** model with written-authorization fields; section hidden
  while empty.
- **Branded bilingual 404** for any unknown URL.

## 7. Missing assets or information required from Suntech

Certifications

1. Certificate details for R2v3, ISO 14001 and ISO 45001: legal entity name
   as printed, certificate numbers, scope, facility, issue and expiry dates.
2. The R2v3 process appendices on the certificate. Logical data wiping at an
   R2 facility requires Appendix B; the site describes wiping in general terms
   until this is confirmed.
3. The official Amtivo ISO 14001 mark (only the ISO 45001 mark was supplied;
   ISO 14001 is shown as text). Confirmation that the SERI R2v3 mark may be used
   in its current form.
4. ISO 14001 and ISO 45001 versions (for example ISO 14001:2015) if they
   should be stated.

Operations and claims

5. Conditions for free collection in Greater Montreal (the truck says "free
   collection for SMEs"; the site says "eligible business equipment").
6. How freight is handled outside Greater Montreal. Several pages say freight
   cost depends on volume and distance and is considered in the quote; please
   confirm or correct.
7. Hard drive shredding: confirm that drives and SSDs are shredded (rather
   than crushed or punched) before the "Hard drive shredding" page is promoted.
8. Whether Suntech serves US clients at all (currently "case by case").
9. Refurbishment, resale and donation programs: the project description lists
   them, but the second brief says not to advertise them without confirmation.
   None are advertised.
10. Accepted grades and conditions per material, whether batteries, CRTs,
    lamps or mercury devices are ever accepted, and what "other electronic
    scrap" (category L) covers.
11. The "reply within one business day" commitment (taken from the previous
    site's emails).
12. Exact map coordinates of the facility (currently approximate).

Content and media

13. Legal business name for the footer, and the preferred spelling: "Suntech"
    (used in text) or "SunTech" (as in the logo).
14. More genuine operational photos, especially data destruction, dismantling
    and the facility exterior. The data destruction card on the homepage uses
    a text panel because no genuine photo exists.
15. Written consent from the people shown in team photos and from École
    Saint-Lawrence for the photo and letter.
16. Processed weights by category and period, if Suntech wants the
    environmental impact figure published.
17. Client testimonials with written permission.
18. A privacy policy (Quebec Law 25), which the forms and chat should link to.
19. tawk.to property ID and English and French widget IDs, set in Coolify.
20. Verified social media profiles, if any.

## 8. Test results

Run on the final code (Node 22, pnpm 9.15):

| Check | Result |
|---|---|
| `pnpm install --frozen-lockfile` | Passes |
| `pnpm lint` | 0 errors, 0 warnings |
| `pnpm typecheck` | 0 errors |
| `pnpm build` | Passes; 202 pages generated |
| Crawl of all sitemap URLs plus every internal link (212 pages) | No broken links, no internal links pointing at redirects, one H1 per page, canonical and hreflang correct, correct `lang` per language |
| Old URLs (271) | All resolve to a live page |
| Metadata | No duplicate titles or descriptions; lengths within limits |
| Structured data | All JSON-LD blocks parse; one LocalBusiness (Longueuil) site-wide; no ratings or reviews |
| Images | All referenced images load |
| Language | No English text on French pages; French uses Quebec terms |
| Claims scan | No NIST, degaussing, zero landfill, GPS, buyback, refurbishment or remarketing claims (remaining hits are explicit denials, or repair shops and refurbishers named as scrap suppliers) |
| City pages | No name-swap duplicates; the highest overlap between two city pages is 45%, from shared navigation blocks |
| Forms (API) | Valid submission with files accepted; renamed executable rejected; missing fields, more than three files, honeypot and too-fast posts handled; JSON fallback works |
| Forms (browser) | Material pre-fill, validation with focus on the first error, upload, French thank-you page with reference and summary, `generate_lead` event |
| Layout | Desktop (1440 px) and mobile (390 px) screenshots reviewed in English and French; mega-menu and mobile drawer checked |

Not testable in this environment: actual email delivery (no Resend key),
tawk.to loading and map tiles (third-party hosts blocked here).

## 9. Remaining issues

- **No CMS or database:** the repository never contained Payload or
  PostgreSQL. Content is in typed files shaped like CMS collections, so a
  later move to Payload is a data migration, not a redesign. Editing content
  currently requires a code change and redeploy.
- **Unconfirmed operating details** listed in section 7 (freight handling,
  shredding method, free-collection conditions, one-business-day reply)
  should be confirmed before launch.
- **Privacy policy** is missing; recommended before turning on chat.
- **Uploads go by email:** files travel as attachments to the lead inbox
  (up to 24 MB per request). If volumes grow, move them to object storage.
- **Rate limiting is per server process;** edge rate limiting in Coolify or
  Traefik would be stronger (not changed, per the brief).
- **404 page:** unmatched URLs now show a branded, bilingual 404
  (`src/app/global-not-found.tsx`). Because the site has one root layout per
  language, this uses Next.js's `experimental.globalNotFound` option (Next.js
  15.4+), set in `next.config.ts`. Re-check it when upgrading Next.js.
- **`next lint` is deprecated** in Next.js 16; migrate to the ESLint CLI when
  upgrading.
- Headings use sentence case for readability; the brief showed them in
  capitals. A single CSS change can switch them to capitals if preferred.
