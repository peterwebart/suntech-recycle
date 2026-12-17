# Facts awaiting Suntech's confirmation

The website only states what Suntech has confirmed. The items below are either withheld (not shown anywhere) or published with cautious wording that a confirmation would let us sharpen. Reply with a yes/no or the correct fact for each, and the answers can be updated in the admin (FAQs) or in code.

## A. Withheld FAQ answers (drafted, hidden until confirmed)

These are in the admin under **Content → FAQs** with *Business verification = Needs business confirmation* and *Status = Draft*. They do not appear on the site.

| Bank # | Question | What we need to know |
| ---: | --- | --- |
| 10 | Can individuals bring electronic scrap for recycling? | Do you accept deliveries or buy scrap from individuals (non-business sellers) at the Longueuil facility? On what conditions (appointment, minimum, ID, payment method)? |
| 25 | Does Suntech buy electronic scrap by the pound or kilogram? | How is a lot valued and settled: by weight or by piece, in pounds or kilograms? What does the quote state? (No rates will be published either way.) |
| 125 | Does Suntech provide containers, bins or pallets? | Do you supply gaylord boxes, bins or pallets to clients, for one-time or recurring collections, and on what terms? |

The drafted wording is in `docs/FAQ-INVENTORY.md` (section "Withheld answers").

## B. The free-collection rule (published; please confirm the details)

Published everywhere: **"Collection is free for businesses with 12 or more items, wherever we collect. Smaller lots can be dropped off in Longueuil after contacting us, or shipped."**

1. **What counts as an item?** One computer, monitor, server, printer… and is a box of loose components (boards, RAM) one item? The site does not define it.
2. **Who counts as a business?** The schools page says "schools and other organizations with 12 or more items". Confirm that schools, public bodies and non-profits qualify.
3. **Below 12 items:** is a paid collection available, or only drop-off and shipping? The site currently offers drop-off and shipping and says nothing about paid collection.
4. **Outside Quebec:** confirmed by you as "everywhere" (freight collection in Ontario, Alberta, Saskatchewan and British Columbia). Please confirm there is no minimum volume for freight collection beyond the 12 items.
5. **Shipping small lots:** who pays for shipping? The site does not say.

## C. Operational details stated cautiously

| Topic | Current wording | Please confirm |
| --- | --- | --- |
| Drop-off | "Deliver to 2193 Rue de la Métropole, Longueuil, Monday to Friday 8 a.m. to 5 p.m., after contacting us." | Hours, and whether an appointment is required. |
| Reply time | "We reply within one business day." | Still accurate. |
| Data wiping | Wiping is described as one of the destruction options alongside physical destruction. | Under R2v3, logical data sanitization performed at an R2 facility requires Appendix B on the certificate (or a qualified partner). Confirm Appendix B is on your certificate, or that wiping is outsourced, or we limit the wording to physical destruction. |
| Hard drive shredding | "Physical shredding of hard drives and SSDs is one of the destruction methods we discuss with clients." | Is shredding done in-house in Longueuil or by a partner? |
| Recurring collections | Offered for steady volumes (bulk scrap, telecom, manufacturers). | Still offered. |
| Areas around Montreal | South Shore page names Saint-Lambert, Saint-Bruno-de-Montarville, Candiac, La Prairie, Châteauguay, Sainte-Julie, Varennes, Chambly; North Shore page names Terrebonne, Repentigny, Blainville, Boisbriand, Saint-Eustache, Mirabel, Mascouche, Sainte-Thérèse, Rosemère. | That all of these are served with free collection (the previous website promised free business collection for "the South and North Shore"). |
| DDR and DDR2 memory | Listed as accepted (from your materials brief). | Still accepted. |

## D. Certificate details (empty until supplied)

For SERI R2v3, ISO 14001 and ISO 45001: certificate number, legal entity exactly as printed, facility address, issue date, expiry date, scope (EN/FR), and for R2v3 the appendices listed. Enter them in the admin (**Pages → Certificates**) or send copies of the certificates. Until then the site shows the certifications without those details.

## E. Tracking and consent (for the GTM setup)

- GA4 (`G-JEJLF80TXB`) and Google Ads (`AW-11412082169`) were found in the existing GTM container and are used as is. To confirm: whether Google Ads should optimize on form leads (`collection`, `contact`), and whether the call-conversion tag flagged in [`GTM-TRACKING.md`](GTM-TRACKING.md) should be paused.
- Whether Suntech wants a cookie-consent banner (Quebec Law 25) before advertising tags are added.

## F. Never published unless supplied and approved

Scrap prices, per-pound or per-kilogram rates, payment methods and timing, recovery yields or percentages, environmental figures (CO₂, tonnes diverted), customer names, logos, reviews or testimonials, offices or facilities other than Longueuil, and certification scopes or appendices.
