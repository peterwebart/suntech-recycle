# Conversion tracking: Google Tag Manager (GTM-5LQFSBGC)

**Status, 17 December 2026:** configured in GTM and published as container **version 14**. A follow-up correction (the `language` parameter renamed to `site_language`, see [Change log](#change-log)) is saved in the GTM Default Workspace and goes live when it is published. The tables below describe the configuration with that correction.

Nothing in the website code needs to change for tracking. Lead events already reach GA4 from the site that is live today; click and chat events start when this release is deployed.

## Where the data goes

- **GTM:** container GTM-5LQFSBGC (suntechrecycle.com).
- **Google Analytics 4:** property "suntechrecycle.com - GA4", measurement ID `G-JEJLF80TXB`.
- **Google Ads:** conversion ID `AW-11412082169` (account "SunTech"), linked to the GA4 property.

## Events the website sends to the dataLayer

| Event | When | Parameters | Sent by |
| --- | --- | --- | --- |
| `generate_lead` | After the server accepts a collection / scrap-quote request or a contact message (never on a failed or spam submission) | `form` (`collection` or `contact`), `reference` (lead reference, e.g. `STR-2026-914583`), `locale` (`en` or `fr`); the collection form also sends `service`, `equipment_type`, `material`, `attachments` | Live site and this release |
| `phone_click` | A `tel:` link is clicked | `page`, `locale`, `link_text` | This release |
| `email_click` | A `mailto:` link is clicked | `page`, `locale` | This release |
| `cta_click` | An element with `data-track` is clicked (collection buttons and other calls to action) | `cta`, `page`, `locale`, `destination` | This release |
| `chat_open`, `chat_started`, `chat_offline_message`, `chat_prechat_submit` | tawk.to chat engagement, only when chat is enabled | `locale`, `page` | This release |

The collection form on the site that is live today sends `assist` instead of `service`, `equipment_type` and `material`, so those GA4 parameters stay empty until this release is deployed.

## GTM configuration

### Variables

Data Layer Variables (version 2): `DLV - form`, `DLV - reference`, `DLV - locale`, `DLV - service`, `DLV - equipment_type`, `DLV - material`, `DLV - cta`, `DLV - link_text`, `DLV - destination`.

### Triggers (Custom Event)

| Trigger | Fires on |
| --- | --- |
| `CE - generate_lead - collection form` | `generate_lead` where `DLV - form` equals `collection` |
| `CE - generate_lead - contact form` | `generate_lead` where `DLV - form` equals `contact` |
| `CE - phone_click` | `phone_click` |
| `CE - email_click` | `email_click` |
| `CE - cta_click` | `cta_click` |
| `CE - chat engagement` | regex `^chat_(open|started|offline_message|prechat_submit)$` |

### Tags

| Tag | Trigger | What it sends |
| --- | --- | --- |
| Google Analytics GA4 Collection Event EN | `CE - generate_lead - collection form` | GA4 event `collection` with `form`, `lead_reference`, `site_language`, `service`, `equipment_type`, `material` |
| Google Analytics GA4 Contact Event EN | `CE - generate_lead - contact form` | GA4 event `contact` with `form`, `lead_reference`, `site_language` |
| GA4 Event - phone_click | `CE - phone_click` | `phone_click` with `link_text`, `site_language` |
| GA4 Event - email_click | `CE - email_click` | `email_click` with `site_language` |
| GA4 Event - cta_click | `CE - cta_click` | `cta_click` with `cta`, `destination`, `site_language` |
| GA4 Event - chat engagement | `CE - chat engagement` | The chat event name with `site_language` |
| Google Ads Calls from Website Conversion - French number format | All Pages | Google Ads website call tracking for `514 808-4061`, the format French pages use in this release (same conversion as the existing English-format tag) |

- The two lead tags keep their original names but now cover English and French; `site_language` says which. GA4 already records the page of every event, so no page parameter is sent.
- The former French tags (Google Analytics GA4 Collection Event FR and Contact Event FR) are paused with no trigger and kept for history. All four original lead tags used page-view triggers on the thank-you URLs, which never fired because the forms open the thank-you page without a full page load.
- Unchanged: Conversion Linker, the Google tag (`G-JEJLF80TXB`), Google Ads Calls from Website Conversion (`(514) 808-4061`), the Meta Pixel, and the tag below.

### Flagged, not changed

**Google Ads Calls from website Conversion Tracking** is a Google Ads Conversion Tracking tag on All Pages that uses the same conversion label as the website-call conversion. On 17 December 2026 it sent a conversion hit (value 0) on every page load of suntechrecycle.com. If Google Ads counts those hits, the "calls from website" conversion is inflated and bidding optimizes on page views. Call tracking itself is handled by the "Calls from Website Conversion" tags. Recommended: check the conversion count in Google Ads (Goals → Conversions) and pause this tag.

## Still to do in GA4 and Google Ads

These change the live accounts, so they need the account owner's go-ahead.

1. **Key events (GA4 → Admin → Key events):** `contact` is already a key event; add `collection` so quote and collection requests count as conversions.
2. **Custom dimensions (GA4 → Admin → Custom definitions):** register `form`, `site_language`, `service`, `cta` and `lead_reference` as event-scoped dimensions. Until then the parameters are collected but do not appear in reports.
3. **Google Ads (Goals → Conversions → New conversion action → Import → Google Analytics 4 → Web):** import `collection` and `contact`, and set as Primary the ones campaigns should optimize toward.

## How to check

- GA4 → Reports → Realtime, or GTM Preview with GA4 DebugView.
- Test lead: submit the collection form with "TEST – please ignore" in the details. GA4 Realtime should show `collection` with a `lead_reference`. Then close the submission in the admin (Inbox → Submissions).
- After this release is deployed: click a phone number (`phone_click`) and a "Request a collection" button (`cta_click`).
- On 17 December 2026 one test `cta_click` (`cta` = `publish_check_claude`) was sent to GA4 to confirm version 14 on the live site. Ignore it in reports.

## Change log

- **Version 14, published 17 December 2026** ("Lead conversions on generate_lead (EN+FR), click and chat events, French call tracking"): the variables, triggers and tags above; lead tags moved from thank-you page views to `generate_lead`.
- **Pending in the Default Workspace:** `language` renamed to `site_language` in the 8 GA4 tags, and `page_path` removed. gtag treats a parameter called `language` as the visitor's browser-language field, so on version 14 the value replaces GA4's Language dimension for these events (`en` instead of `en-us`) instead of arriving as its own parameter.

## Consent

The site does not show a cookie banner. If Suntech decides one is needed (for example under Quebec's Law 25 for marketing cookies), configure Google Consent Mode in GTM with a consent-management platform. This is a business decision to confirm; nothing was invented here.
