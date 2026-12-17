# Conversion tracking in Google Tag Manager (GTM-5LQFSBGC)

The website already pushes every conversion to the `dataLayer`; nothing in the site code needs to change. What remains is configuration inside the GTM container, which has to be done in the GTM interface by someone signed in to the Google account that owns it. This document lists exactly what to create, so it can be done in about 20 minutes and checked in Preview mode before publishing.

## Events the site sends

| Event | Fired when | Parameters |
| --- | --- | --- |
| `generate_lead` | A collection / scrap-quote request or a contact message is accepted by the server | `form` (`collection` or `contact`), `reference` (unique, e.g. `STR-2026-914583`), `locale`, and for the collection form `service`, `equipment_type`, `material`, `attachments` |
| `phone_click` | Any phone link is clicked | `page`, `locale`, `link_text` |
| `email_click` | Any email link is clicked | `page`, `locale` |
| `cta_click` | A tracked call-to-action button is clicked | `cta` (label such as `service_itad_hero`), `page`, `locale`, `destination` |
| `chat_open`, `chat_started`, `chat_offline_message`, `chat_prechat_submit` | tawk.to chat engagement (only if chat is enabled) | `locale`, `page` |

`generate_lead` fires only after the server confirms the submission, never on a failed or spam submission.

## 1. Variables (Variables → User-Defined → New → Data Layer Variable)

| Name | Data Layer Variable Name |
| --- | --- |
| `DLV - form` | `form` |
| `DLV - reference` | `reference` |
| `DLV - locale` | `locale` |
| `DLV - service` | `service` |
| `DLV - equipment_type` | `equipment_type` |
| `DLV - material` | `material` |
| `DLV - cta` | `cta` |
| `DLV - destination` | `destination` |
| `DLV - link_text` | `link_text` |

## 2. Triggers (Triggers → New → Custom Event)

| Name | Event name | Notes |
| --- | --- | --- |
| `CE - generate_lead` | `generate_lead` | All custom events |
| `CE - generate_lead - collection` | `generate_lead` | Fires on some events: `DLV - form` equals `collection` |
| `CE - phone_click` | `phone_click` | |
| `CE - email_click` | `email_click` | |
| `CE - cta_click` | `cta_click` | |
| `CE - chat` | `^chat_(open|started|offline_message|prechat_submit)$` | Tick "Use regex matching" |

## 3. Tags

### GA4 (if the container has, or should have, a GA4 property)

1. **Google tag** with the GA4 measurement ID (`G-…`), trigger *Initialization – All Pages*. Skip if it already exists.
2. **GA4 Event – generate_lead**: event name `generate_lead`; parameters `form` = `{{DLV - form}}`, `lead_reference` = `{{DLV - reference}}`, `language` = `{{DLV - locale}}`, `service` = `{{DLV - service}}`, `equipment_type` = `{{DLV - equipment_type}}`, `material` = `{{DLV - material}}`; trigger `CE - generate_lead`.
3. **GA4 Event – phone_click / email_click / cta_click / chat**: one tag each, event name `{{Event}}`, with the matching parameters; triggers as above.
4. In GA4 (*Admin → Events*), mark `generate_lead` as a **key event**. Optionally mark `phone_click` as a key event too, since phone calls are a large share of B2B leads.
5. Register `form`, `service` and `language` as event-scoped custom dimensions in GA4 to report by form and service.

### Google Ads (if campaigns run, or will run)

1. **Conversion Linker**, trigger *All Pages* (skip if present).
2. In Google Ads, create a conversion action *Submit lead form* (category: Submit lead form; count: One). Copy its **Conversion ID** and **Conversion Label**.
3. **Google Ads Conversion Tracking** tag with that ID and label; *Transaction ID* = `{{DLV - reference}}` (prevents double counting); trigger `CE - generate_lead`. To count only quote/collection requests, use `CE - generate_lead - collection` instead and create a second conversion action for contact messages.
4. Optional: a separate conversion action *Phone call click* on `CE - phone_click` (Secondary, so bidding is not distorted).

### Consent

The site does not show a cookie banner. If Suntech decides one is needed (for example under Quebec's Law 25 for marketing cookies), configure Google Consent Mode in GTM with a consent-management platform before adding advertising tags. This is a business decision to confirm; nothing was invented here.

## 4. Test and publish

1. Click **Preview**, enter `https://suntechrecycle.com`, and in the connected tab: open a service page, click *Request a collection*, then submit the collection form with test details (write "TEST – please ignore" in the details).
2. In Tag Assistant, confirm that `generate_lead` appears with `form = collection` and a `reference`, and that the GA4 / Ads tags fired on it. Repeat with the contact form and a phone link.
3. **Submit → Publish** with a version name such as "Lead conversions: generate_lead, phone, email, CTA, chat".
4. In GA4 *Realtime* (and later Google Ads *Conversions*), check that the test lead was recorded.

The test submission will also arrive by email and in the admin's Submissions; mark it Closed.
