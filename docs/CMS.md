# Admin (Payload CMS): setup and editing guide

The website has an admin at **`/admin`** (for example `https://suntechrecycle.com/admin`) where signed-in staff can:

- read every **form submission** (collection and scrap-quote requests, contact messages) and mark it new, in progress or closed;
- edit **FAQs**: add, rewrite, reorder, unpublish, and confirm drafted answers;
- edit and add **guides**;
- edit the wording of every **page**: services, materials, industries, cities and areas, provinces, the homepage, About, Contact, the collection request page, Community impact and Certifications;
- fill in **certificate details** (number, legal entity, dates, scope) from the actual certificates.

Edits are live on the website within seconds of saving.

## 1. Turning it on in Coolify (one-time)

Nothing here changes the server, Docker or Traefik configuration: it adds a database resource and four environment variables in the Coolify interface.

1. **Add a database.** In the Coolify project that holds the website, choose *New resource → Database → PostgreSQL*. Start it. Copy its **internal** connection URL (it looks like `postgres://user:password@host:5432/postgres`).
2. **Set the environment variables** on the website application (runtime variables):

   | Variable | Value |
   | --- | --- |
   | `DATABASE_URI` | the internal PostgreSQL URL from step 1 |
   | `PAYLOAD_SECRET` | a long random string, at least 32 characters (for example the output of `openssl rand -hex 32`) |
   | `PAYLOAD_ADMIN_EMAIL` | the email address of the first admin account |
   | `PAYLOAD_ADMIN_PASSWORD` | a strong password, at least 12 characters |

3. **Node version.** Payload requires Node **22.23.5 or newer** (or 24.22.3+). `package.json` declares this in `engines`; if the Coolify build still uses an older Node, select Node 22 or 24 in the application's build settings.
4. **Redeploy.** On the first start the application:
   - runs the database migrations (creates the tables);
   - creates the admin account from `PAYLOAD_ADMIN_EMAIL` / `PAYLOAD_ADMIN_PASSWORD`;
   - copies the site's built-in content (all pages, 531 FAQs, 3 guides, certificates) into the database. This takes a few seconds.
5. **Sign in** at `/admin`, then **remove `PAYLOAD_ADMIN_PASSWORD`** from the Coolify variables (the account stays). Change the password from the account menu if you like.
6. Add colleagues under *Settings → Admin users*.

Without `DATABASE_URI` and `PAYLOAD_SECRET`, the site keeps working exactly as before on its built-in content, `/admin` shows a short setup notice, and form submissions are emailed but not stored.

The build never connects to the database, so builds work whether or not the database is reachable from the build environment.

**Back-ups:** schedule backups of the PostgreSQL resource in Coolify (*Database → Backups*). Submissions and your edits live only in the database.

## 2. Security

- There is no public sign-up and no "create first user" screen: the first account comes from the environment variables, others are added by a signed-in admin.
- Accounts lock for 15 minutes after 5 failed sign-ins; sessions last 8 hours.
- The admin's REST API (`/api/<collection>`) answers only signed-in users. The website reads content internally and exposes nothing through it.
- `/admin` and `/api/` are excluded in `robots.txt`, and the admin pages are `noindex`.
- Use individual accounts for each person; remove accounts when someone leaves.

## 3. Using the admin

### Inbox → Submissions

Every request sent through the website forms appears here with its reference (the same one shown to the visitor and printed in the email), the details entered and the names of attached files. The files themselves are only in the email. Use **Status** (New, In progress, Closed) and **Internal notes** to track follow-up. *Email notification* shows whether the email to the team was sent.

### Content → FAQs

- **Only FAQs that are Published *and* Verified appear on the site.**
- *Placement* is the page that answers the question (an FAQ topic page, a service, material, industry, location or company page). The FAQ topic pages link to answers placed on other pages instead of repeating them, so each question has one home.
- *Order*: lower numbers appear first on the page.
- *Business verification*: three drafted answers are marked **Needs business confirmation** and are hidden (see `docs/BUSINESS-CONFIRMATION.md`). To publish one, check the facts, edit the English and French answers, set *Verified* and *Published*, and save.
- Answers can contain links: `[anchor text](/english-path)`, for example `[scrap RAM](/materials/scrap-ram)`. Use the English path in French answers too; it is translated to the French address automatically.
- Start every answer with the direct answer; keep most answers to 40–120 words.
- Never publish prices, per-pound or per-kilogram rates, payment terms, minimum quantities other than the 12-item free-collection rule, environmental figures or certification scopes that Suntech has not confirmed.

### Content → Guides

Guides live at `/guides/<English slug>` and `/fr/guides/<French slug>`. The body uses simple formatting: a line starting with `## ` or `### ` is a heading, `- ` or `1. ` starts a list item, `**bold**`, `[links](/english-path)`, and a blank line between paragraphs. Like FAQs, a guide shows only when Published and Verified.

### Pages

Each page has **English** and **Français (Québec)** tabs with the same fields. Lists (for example the "What we accept" items) are edited row by row. If a field or list is left empty, the site falls back to the built-in wording, so a page never shows a blank section.

Pages themselves (which services, materials, industries and locations exist, and their addresses) are defined in code, because each one needs a route, a place in the navigation and a French slug. To add one, ask a developer; the admin will show it after the next deploy.

**Certificates:** copy the details exactly from each certificate. Empty fields are not shown. Do not enter R2v3 appendices until confirmed against the certificate.

## 4. How it works (for developers)

- `src/payload.config.ts`: collections `submissions`, `faqs`, `guides`, `services`, `materials`, `industries`, `cities`, `regions`, `users`; globals for each site page, `certificates`, and a hidden `cms-state`.
- The schema of page collections is inferred from the typed built-in content (`src/cms/infer.ts`, `src/cms/content.ts`), so the admin always matches the site's content model.
- `src/cms/seed.ts` copies built-in content into an empty database once per item (recorded in `cms-state`, so an FAQ or guide deleted in the admin is never re-created). New items added to the code in later releases are added on the next start.
- `src/content/source.ts` loads page content: the built-in copy overlaid with CMS values. During `next build`, without a database, or if the database is unreachable, it uses the built-in copy.
- Pages are statically generated and regenerated in the background every 10 minutes; saving in the admin triggers an immediate refresh (`src/cms/hooks.ts`).
- Changing a collection or global: edit the config, run `pnpm payload migrate:create <name>` against a database, commit the migration in `src/migrations/`. Production applies pending migrations at start-up (`prodMigrations`).
- Local development: start PostgreSQL, set `DATABASE_URI` and `PAYLOAD_SECRET`, run `pnpm dev`; in development the schema is synchronized automatically.
