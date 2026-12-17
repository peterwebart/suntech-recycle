import { absoluteUrl } from "@/lib/seo";
import { site, fullAddress } from "@/data/site";
import { SERVICES, MATERIALS, INDUSTRIES, HEADLINE_MARKETS, FAQ_HUBS_REG, GUIDES_REG, findLocation, published } from "@/content/registry";
import { lp } from "@/i18n/config";

export const dynamic = "force-static";

/**
 * /llms.txt: a plain-text summary for AI assistants and answer engines.
 * Only verified facts: name, address, phone, certifications, services, scrap
 * purchasing and how service is delivered outside Greater Montreal.
 */
export function GET() {
  const svc = published(SERVICES);
  const mats = published(MATERIALS);
  const inds = published(INDUSTRIES);
  const both = (path: string) => `${absoluteUrl(lp("en", path))} | ${absoluteUrl(lp("fr", path))}`;

  const body = `# Suntech Recycle

> Commercial electronics recycling, IT asset disposition (ITAD), secure data destruction and electronic scrap purchasing for businesses and institutions across Canada, from a SERI R2v3, ISO 14001 and ISO 45001 certified facility in Longueuil, Quebec.

- Website: ${absoluteUrl("/")}
- Languages: English (${absoluteUrl("/")}), Canadian French (${absoluteUrl("/fr")})
- Facility (only location): ${fullAddress}
- Phone: ${site.phone.display}
- Email: ${site.email}
- Hours: Monday to Friday, 8 a.m. to 5 p.m. Closed weekends.
- Certifications: SERI R2v3 (responsible electronics recycling); ISO 14001 (environmental management) and ISO 45001 (occupational health and safety management), both certified by Amtivo.

## What Suntech Recycle does

Two lines of business:
1. Electronics recycling services: commercial collection, secure data destruction (wiping and physical destruction), IT asset disposition, data centre decommissioning, dismantling and material recovery through qualified downstream processors.
2. Electronic scrap purchasing: motherboards, RAM, CPUs, circuit boards, expansion cards, server, networking and telecom scrap, hard drive and SSD scrap, laptop scrap, power supplies and cables. Scrap valuation depends on material type, grade, quantity, composition and current market conditions; there are no published prices. Suntech does not buy working equipment for resale.

A certificate of destruction for hard drives is provided at no charge.

## Service area

- Collection is free for businesses with 12 or more items, wherever Suntech collects. Smaller lots can be dropped off in Longueuil after contacting Suntech, or shipped.
- Greater Montreal: collection directly from the Longueuil facility.
- Rest of Quebec: collections scheduled from Longueuil; secure shipping for smaller lots.
- Ontario, Alberta, Saskatchewan, British Columbia: freight collection for larger volumes, secure shipping for smaller lots. No offices outside Longueuil.
- Main markets: ${HEADLINE_MARKETS.map((s) => findLocation(s)?.label.en ?? s).join(", ")}.

## Services

${svc.map((s) => `- ${s.label.en}: ${both(`/services/${s.slug}`)}`).join("\n")}

## Electronic scrap we buy

${mats.map((m) => `- ${m.label.en}: ${both(`/materials/${m.slug}`)}`).join("\n")}

## Industries

${inds.map((i) => `- ${i.label.en}: ${both(`/industries/${i.slug}`)}`).join("\n")}

## Frequently asked questions

${published(FAQ_HUBS_REG).map((h) => `- ${h.label.en}: ${both(`/faqs/${h.slug}`)}`).join("\n")}
- All questions: ${both("/faqs")}

FAQs on the material, service and location pages answer questions specific to that page.

## Guides

${published(GUIDES_REG).map((g) => `- ${g.label.en}: ${both(`/guides/${g.slug}`)}`).join("\n")}

## What Suntech does not do

- Does not buy working computers, servers or other equipment for resale or refurbishment.
- Does not publish scrap prices or per-pound rates; each lot is quoted individually.
- Batteries, CRT displays, lamps and mercury-containing devices are reviewed separately before collection and are not automatically accepted.

## Key pages

- Home: ${both("/")}
- Request a collection or scrap quote: ${both("/collection")}
- Certifications: ${both("/certifications")}
- Service areas: ${both("/locations")}
- About: ${both("/about")}
- Contact: ${both("/contact")}

## Sitemap

${absoluteUrl("/sitemap.xml")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
