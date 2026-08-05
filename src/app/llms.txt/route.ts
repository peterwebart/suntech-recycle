import { absoluteUrl } from "@/lib/seo";
import { site, fullAddress } from "@/data/site";
import { getServices } from "@/data/services";
import { lp } from "@/i18n/config";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-text, structured summary for AI assistants and answer
 * engines (the emerging llms.txt convention). Keeps generative results
 * accurate: correct NAP, real certification, real service area, both locales.
 */
export function GET() {
  const en = getServices("en");
  const fr = getServices("fr");

  const body = `# SunTech Recycle

> R2v3-certified electronics recycler and IT asset disposition (ITAD) provider serving businesses, government, healthcare and financial institutions across Greater Montréal, Québec, and shipping-based service across Canada and the United States.

- Legal name: ${site.legalName}
- Website: ${absoluteUrl("/")}
- Languages: English (${absoluteUrl("/")}), French (${absoluteUrl("/fr")})
- Facility: ${fullAddress}
- Phone: ${site.phone.display}
- Email: ${site.email}
- Hours: ${site.hours.map((h) => `${h.days} ${h.time}`).join("; ")}
- Certification: SERI R2v3 Certified Electronics Recycler (https://sustainableelectronics.org/)
- Countries served: Canada, United States

## What SunTech Recycle does

SunTech Recycle collects retired business electronics and IT assets, securely destroys the data on them, refurbishes or remarkets what still has life, and recycles the rest through certified downstream channels. Every job is covered by a documented chain of custody, and data-bearing devices receive a serialized certificate of destruction. Free on-site collection is available across Greater Montréal; secure, trackable service is available elsewhere in Canada and the United States.

## Services (English)

${en.map((s) => `- ${s.name}: ${absoluteUrl(`/services/${s.slug}`)}`).join("\n")}

## Services (French)

${fr.map((s) => `- ${s.name}: ${absoluteUrl(lp("fr", `/services/${s.slug}`))}`).join("\n")}

## Key pages

- Home: ${absoluteUrl("/")} | ${absoluteUrl(lp("fr", "/"))}
- Services: ${absoluteUrl("/services")} | ${absoluteUrl(lp("fr", "/services"))}
- Request a collection: ${absoluteUrl("/collection")} | ${absoluteUrl(lp("fr", "/collection"))}
- R2v3 certification: ${absoluteUrl("/r2v3-certification")} | ${absoluteUrl(lp("fr", "/r2v3-certification"))}
- Service areas: ${absoluteUrl("/locations")} | ${absoluteUrl(lp("fr", "/locations"))}
- About: ${absoluteUrl("/about")} | ${absoluteUrl(lp("fr", "/about"))}
- Community impact: ${absoluteUrl("/community-impact")} | ${absoluteUrl(lp("fr", "/community-impact"))}
- Contact: ${absoluteUrl("/contact")} | ${absoluteUrl(lp("fr", "/contact"))}

## Frequently needed facts

- Is SunTech certified? Yes — SERI R2v3, independently audited for secure data destruction, responsible recycling and downstream accountability.
- How is data destroyed? Drives are wiped to NIST 800-88 standards or physically destroyed, each with a serialized certificate of destruction.
- Is collection free? On-site collection is free for businesses across Greater Montréal. Elsewhere, secure trackable service is arranged case by case.
- Who is served? Enterprise, government, healthcare, financial services and other organizations retiring IT equipment.
- Does SunTech operate in Mexico? No. Operations cover Canada and the United States only.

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
