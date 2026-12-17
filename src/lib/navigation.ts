import {
  SERVICES,
  SERVICE_GROUPS,
  MATERIALS,
  INDUSTRIES,
  LOCATIONS,
  HEADLINE_MARKETS,
  published,
  type ServiceGroup,
} from "@/content/registry";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

export type NavLink = { label: string; href: string };
export type NavColumn = { title?: string; links: NavLink[] };
export type NavMenu = {
  kind: "menu";
  id: string;
  label: string;
  href: string;
  intro?: string;
  columns: NavColumn[];
  footer: NavLink;
};
export type NavItem = NavMenu | { kind: "link"; id: string; label: string; href: string };

/** Built on the server and passed to the client header as plain data. */
export function getMainNav(locale: Locale): NavItem[] {
  const t = getDictionary(locale);
  const n = t.nav;
  const svc = published(SERVICES);
  const groups: ServiceGroup[] = ["recycling", "security", "scrap"];
  const mats = published(MATERIALS);
  const half = Math.ceil(mats.length / 2);
  const provinces = LOCATIONS.filter((l) => l.kind === "province" && l.status === "published");
  const markets = HEADLINE_MARKETS.map((slug) => LOCATIONS.find((l) => l.slug === slug)!).filter(Boolean);

  return [
    {
      kind: "menu",
      id: "services",
      label: n.services,
      href: lp(locale, "/services"),
      columns: groups.map((g) => ({
        title: SERVICE_GROUPS[g][locale],
        links: svc.filter((s) => s.group === g).map((s) => ({ label: s.label[locale], href: lp(locale, `/services/${s.slug}`) })),
      })),
      footer: { label: n.allServices, href: lp(locale, "/services") },
    },
    {
      kind: "menu",
      id: "scrap",
      label: n.scrap,
      href: lp(locale, "/materials"),
      intro: n.scrapIntro,
      columns: [mats.slice(0, half), mats.slice(half)].map((list) => ({
        links: list.map((m) => ({ label: m.label[locale], href: lp(locale, `/materials/${m.slug}`) })),
      })),
      footer: { label: n.allMaterials, href: lp(locale, "/materials") },
    },
    {
      kind: "menu",
      id: "industries",
      label: n.industries,
      href: lp(locale, "/industries"),
      columns: [
        {
          links: published(INDUSTRIES).map((i) => ({ label: i.label[locale], href: lp(locale, `/industries/${i.slug}`) })),
        },
      ],
      footer: { label: n.allIndustries, href: lp(locale, "/industries") },
    },
    {
      kind: "menu",
      id: "locations",
      label: n.locations,
      href: lp(locale, "/locations"),
      columns: [
        { title: n.markets, links: markets.map((m) => ({ label: m.label[locale], href: lp(locale, `/locations/${m.slug}`) })) },
        { title: n.provinces, links: provinces.map((p) => ({ label: p.label[locale], href: lp(locale, `/locations/${p.slug}`) })) },
      ],
      footer: { label: n.allLocations, href: lp(locale, "/locations") },
    },
    { kind: "link", id: "certifications", label: n.certifications, href: lp(locale, "/certifications") },
    {
      kind: "menu",
      id: "company",
      label: n.company,
      href: lp(locale, "/about"),
      columns: [
        {
          links: [
            { label: n.about, href: lp(locale, "/about") },
            { label: n.community, href: lp(locale, "/community-impact") },
            { label: "FAQ", href: lp(locale, "/faqs") },
            { label: "Guides", href: lp(locale, "/guides") },
            { label: n.contact, href: lp(locale, "/contact") },
          ],
        },
      ],
      footer: { label: t.common.requestCollection, href: lp(locale, "/collection") },
    },
  ];
}
