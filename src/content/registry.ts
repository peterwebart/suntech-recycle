/**
 * Route registry — the lightweight, client-safe index of every catalogue page.
 *
 * It holds only slugs, French slugs, short labels, grouping and publishing
 * status, so the header, footer and locale switcher can use it without
 * shipping page copy to the browser. Page copy lives in src/content/** and is
 * imported only by server components. `assertRegistryMatchesContent()` (run at
 * build time from the content loaders) fails the build if the two drift apart.
 */
import type { Status, ProvinceCode, ServiceTier } from "@/content/types";

export type Bi = { en: string; fr: string };

export type RegEntry = {
  slug: string;
  fr: string;
  label: Bi;
  status: Status;
};

/* ── Services ─────────────────────────────────────────────────────────── */
export type ServiceGroup = "recycling" | "security" | "scrap";
export type ServiceReg = RegEntry & { group: ServiceGroup };

export const SERVICE_GROUPS: Record<ServiceGroup, Bi> = {
  recycling: { en: "Recycling", fr: "Recyclage" },
  security: { en: "Data security & ITAD", fr: "Sécurité des données et ITAD" },
  scrap: { en: "Collection & scrap", fr: "Collecte et rebuts" },
};

export const SERVICES: ServiceReg[] = [
  { slug: "electronics-recycling", fr: "recyclage-electronique", group: "recycling", status: "published", label: { en: "Electronics recycling", fr: "Recyclage électronique" } },
  { slug: "computer-recycling", fr: "recyclage-ordinateurs", group: "recycling", status: "published", label: { en: "Computer recycling", fr: "Recyclage d’ordinateurs" } },
  { slug: "laptop-recycling", fr: "recyclage-ordinateurs-portables", group: "recycling", status: "published", label: { en: "Laptop recycling", fr: "Recyclage d’ordinateurs portables" } },
  { slug: "server-recycling", fr: "recyclage-serveurs", group: "recycling", status: "published", label: { en: "Server recycling", fr: "Recyclage de serveurs" } },
  { slug: "networking-equipment-recycling", fr: "recyclage-equipement-reseau", group: "recycling", status: "published", label: { en: "Networking equipment recycling", fr: "Recyclage d’équipement réseau" } },
  { slug: "it-equipment-disposal", fr: "mise-au-rebut-equipement-informatique", group: "recycling", status: "published", label: { en: "IT equipment disposal", fr: "Mise au rebut d’équipement informatique" } },
  { slug: "secure-data-destruction", fr: "destruction-securisee-de-donnees", group: "security", status: "published", label: { en: "Secure data destruction", fr: "Destruction sécurisée des données" } },
  { slug: "hard-drive-shredding", fr: "dechiquetage-disques-durs", group: "security", status: "published", label: { en: "Hard drive shredding", fr: "Déchiquetage de disques durs" } },
  { slug: "itad", fr: "disposition-actifs-ti", group: "security", status: "published", label: { en: "IT asset disposition (ITAD)", fr: "Disposition des actifs TI (ITAD)" } },
  { slug: "data-center-decommissioning", fr: "demantelement-centre-de-donnees", group: "security", status: "published", label: { en: "Data centre decommissioning", fr: "Démantèlement de centres de données" } },
  { slug: "commercial-electronics-collection", fr: "collecte-electronique-entreprises", group: "scrap", status: "published", label: { en: "Commercial electronics collection", fr: "Collecte d’électronique pour entreprises" } },
  { slug: "bulk-electronic-scrap-collection", fr: "collecte-rebuts-electroniques-en-vrac", group: "scrap", status: "published", label: { en: "Bulk e-scrap collection", fr: "Collecte de rebuts électroniques en vrac" } },
  { slug: "electronic-scrap-buying", fr: "achat-rebuts-electroniques", group: "scrap", status: "published", label: { en: "Electronic scrap purchasing", fr: "Achat de rebuts électroniques" } },
  { slug: "material-recovery", fr: "recuperation-des-matieres", group: "scrap", status: "published", label: { en: "Material recovery", fr: "Récupération des matières" } },
];

/** The four core services featured on the homepage (brief 1, section 2). */
export const CORE_SERVICES = ["electronics-recycling", "itad", "secure-data-destruction", "material-recovery"] as const;

/* ── Materials (scrap purchasing catalogue) ───────────────────────────── */
export const MATERIALS: RegEntry[] = [
  { slug: "scrap-motherboards", fr: "rebuts-cartes-meres", status: "published", label: { en: "Motherboards", fr: "Cartes mères" } },
  { slug: "scrap-ram", fr: "rebuts-memoire-vive", status: "published", label: { en: "RAM & memory", fr: "Mémoire vive (RAM)" } },
  { slug: "scrap-cpus", fr: "rebuts-processeurs", status: "published", label: { en: "CPUs & processors", fr: "Processeurs" } },
  { slug: "computer-circuit-boards", fr: "cartes-circuits-imprimes", status: "published", label: { en: "Circuit boards (PCB)", fr: "Cartes de circuits imprimés" } },
  { slug: "expansion-cards", fr: "rebuts-cartes-extension", status: "published", label: { en: "Expansion cards", fr: "Cartes d’extension" } },
  { slug: "server-scrap", fr: "rebuts-serveurs", status: "published", label: { en: "Server & data centre scrap", fr: "Rebuts de serveurs et de centres de données" } },
  { slug: "networking-equipment-scrap", fr: "rebuts-equipement-reseau", status: "published", label: { en: "Networking scrap", fr: "Rebuts d’équipement réseau" } },
  { slug: "telecom-electronic-scrap", fr: "rebuts-telecommunications", status: "published", label: { en: "Telecom scrap", fr: "Rebuts de télécommunications" } },
  { slug: "hard-drive-ssd-scrap", fr: "rebuts-disques-durs-ssd", status: "published", label: { en: "Hard drives & SSDs", fr: "Disques durs et SSD" } },
  { slug: "laptop-electronic-scrap", fr: "rebuts-ordinateurs-portables", status: "published", label: { en: "Laptop & mobile scrap", fr: "Rebuts d’ordinateurs portables et mobiles" } },
  { slug: "computer-power-supplies", fr: "rebuts-blocs-alimentation", status: "published", label: { en: "Power supplies", fr: "Blocs d’alimentation" } },
  { slug: "computer-cables", fr: "cables-informatiques", status: "published", label: { en: "Cables & wire", fr: "Câbles et fils" } },
  // Category L of brief 2: acceptance not confirmed by Suntech, kept as a draft.
  { slug: "other-electronic-scrap", fr: "autres-rebuts-electroniques", status: "draft", label: { en: "Other electronic scrap", fr: "Autres rebuts électroniques" } },
];

/* ── Industries ───────────────────────────────────────────────────────── */
export const INDUSTRIES: RegEntry[] = [
  { slug: "businesses", fr: "entreprises", status: "published", label: { en: "Businesses & offices", fr: "Entreprises et bureaux" } },
  { slug: "data-centres", fr: "centres-de-donnees", status: "published", label: { en: "Data centres", fr: "Centres de données" } },
  { slug: "manufacturers", fr: "fabricants", status: "published", label: { en: "Manufacturers", fr: "Fabricants" } },
  { slug: "schools", fr: "etablissements-scolaires", status: "published", label: { en: "Schools & education", fr: "Établissements scolaires" } },
  { slug: "healthcare", fr: "sante", status: "published", label: { en: "Healthcare", fr: "Santé" } },
  { slug: "government", fr: "gouvernement", status: "published", label: { en: "Government", fr: "Gouvernement" } },
  { slug: "it-companies", fr: "entreprises-ti", status: "published", label: { en: "IT companies & MSPs", fr: "Entreprises TI et fournisseurs de services gérés" } },
  { slug: "repair-shops-wholesalers", fr: "ateliers-reparation-grossistes", status: "published", label: { en: "Repair shops & wholesalers", fr: "Ateliers de réparation et grossistes" } },
];

/* ── Locations ────────────────────────────────────────────────────────── */
export type LocationKind = "country" | "province" | "city";
export type LocationReg = RegEntry & {
  kind: LocationKind;
  province?: ProvinceCode;
  tier?: ServiceTier;
  /** One of the seven headline markets from brief 1 (homepage section 3). */
  headline?: boolean;
  headquarters?: boolean;
};

const city = (
  slug: string,
  en: string,
  fr: string,
  province: ProvinceCode,
  tier: ServiceTier,
  extra: Partial<LocationReg> = {},
): LocationReg => ({ slug, fr: extra.fr ?? slug, label: { en, fr }, kind: "city", province, tier, status: "published", ...extra });

export const LOCATIONS: LocationReg[] = [
  { slug: "canada", fr: "canada", kind: "country", status: "published", label: { en: "Canada", fr: "Canada" } },
  { slug: "united-states", fr: "etats-unis", kind: "country", status: "published", label: { en: "United States", fr: "États-Unis" } },

  { slug: "quebec", fr: "quebec", kind: "province", province: "QC", status: "published", label: { en: "Quebec", fr: "Québec" } },
  { slug: "ontario", fr: "ontario", kind: "province", province: "ON", status: "published", label: { en: "Ontario", fr: "Ontario" } },
  { slug: "alberta", fr: "alberta", kind: "province", province: "AB", status: "published", label: { en: "Alberta", fr: "Alberta" } },
  { slug: "saskatchewan", fr: "saskatchewan", kind: "province", province: "SK", status: "published", label: { en: "Saskatchewan", fr: "Saskatchewan" } },
  { slug: "british-columbia", fr: "colombie-britannique", kind: "province", province: "BC", status: "published", label: { en: "British Columbia", fr: "Colombie-Britannique" } },

  // Quebec — Greater Montréal (local service area)
  city("montreal", "Montreal", "Montréal", "QC", "local", { headline: true }),
  city("longueuil", "Longueuil", "Longueuil", "QC", "local", { headquarters: true }),
  city("laval", "Laval", "Laval", "QC", "local"),
  city("brossard", "Brossard", "Brossard", "QC", "local"),
  city("boucherville", "Boucherville", "Boucherville", "QC", "local"),
  city("saint-hubert", "Saint-Hubert", "Saint-Hubert", "QC", "local"),
  city("terrebonne", "Terrebonne", "Terrebonne", "QC", "local"),
  city("pointe-claire", "Pointe-Claire", "Pointe-Claire", "QC", "local"),
  city("south-shore", "South Shore", "Rive-Sud", "QC", "local", { fr: "rive-sud" }),
  city("north-shore", "North Shore", "Rive-Nord", "QC", "local", { fr: "rive-nord" }),
  // Quebec — regional
  city("quebec-city", "Quebec City", "Québec", "QC", "regional", { fr: "ville-de-quebec" }),
  city("sherbrooke", "Sherbrooke", "Sherbrooke", "QC", "regional"),
  city("gatineau", "Gatineau", "Gatineau", "QC", "regional"),

  // Alberta
  city("calgary", "Calgary", "Calgary", "AB", "national", { headline: true }),
  city("edmonton", "Edmonton", "Edmonton", "AB", "national", { headline: true }),
  city("red-deer", "Red Deer", "Red Deer", "AB", "national"),
  city("lethbridge", "Lethbridge", "Lethbridge", "AB", "national"),
  city("airdrie", "Airdrie", "Airdrie", "AB", "national"),
  city("st-albert", "St. Albert", "St. Albert", "AB", "national"),
  city("sherwood-park", "Sherwood Park", "Sherwood Park", "AB", "national"),
  city("leduc", "Leduc", "Leduc", "AB", "national"),
  city("nisku", "Nisku", "Nisku", "AB", "national"),
  city("beaumont", "Beaumont", "Beaumont", "AB", "national"),

  // Saskatchewan
  city("saskatoon", "Saskatoon", "Saskatoon", "SK", "national", { headline: true }),
  city("regina", "Regina", "Regina", "SK", "national", { headline: true }),
  city("moose-jaw", "Moose Jaw", "Moose Jaw", "SK", "national"),
  city("prince-albert", "Prince Albert", "Prince Albert", "SK", "national"),

  // British Columbia
  city("vancouver", "Vancouver", "Vancouver", "BC", "national", { headline: true }),
  city("surrey", "Surrey", "Surrey", "BC", "national"),
  city("burnaby", "Burnaby", "Burnaby", "BC", "national"),
  city("richmond", "Richmond", "Richmond", "BC", "national"),
  city("coquitlam", "Coquitlam", "Coquitlam", "BC", "national"),
  city("maple-ridge", "Maple Ridge", "Maple Ridge", "BC", "national"),
  city("langley", "Langley", "Langley", "BC", "national"),
  city("abbotsford", "Abbotsford", "Abbotsford", "BC", "national"),
  city("victoria", "Victoria", "Victoria", "BC", "national"),

  // Ontario
  city("toronto", "Toronto", "Toronto", "ON", "national", { headline: true }),
  city("mississauga", "Mississauga", "Mississauga", "ON", "national"),
  city("brampton", "Brampton", "Brampton", "ON", "national"),
  city("markham", "Markham", "Markham", "ON", "national"),
  city("vaughan", "Vaughan", "Vaughan", "ON", "national"),
  city("ottawa", "Ottawa", "Ottawa", "ON", "national"),
  city("hamilton", "Hamilton", "Hamilton", "ON", "national"),
  city("london-ontario", "London", "London", "ON", "national"),
];

/** Order used on the homepage “Serving businesses across Canada” band. */
export const HEADLINE_MARKETS = ["montreal", "calgary", "edmonton", "saskatoon", "regina", "vancouver", "toronto"] as const;

export const PROVINCE_SLUG: Record<ProvinceCode, string> = {
  QC: "quebec",
  ON: "ontario",
  AB: "alberta",
  SK: "saskatchewan",
  BC: "british-columbia",
};

/* ── Helpers ──────────────────────────────────────────────────────────── */
export const published = <T extends RegEntry>(list: T[]): T[] => list.filter((e) => e.status === "published");

export function findLocation(slug: string): LocationReg | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}

/* ── FAQ hub pages and guides ─────────────────────────────────────────── */
export const FAQ_HUBS_REG: RegEntry[] = [
  { slug: "selling-electronic-scrap", fr: "vente-de-ferraille-electronique", status: "published", label: { en: "Selling electronic scrap", fr: "Vente de ferraille électronique" } },
  { slug: "electronics-recycling", fr: "recyclage-electronique", status: "published", label: { en: "Electronics recycling", fr: "Recyclage électronique" } },
  { slug: "commercial-collection", fr: "collecte-commerciale", status: "published", label: { en: "Commercial collection", fr: "Collecte commerciale" } },
  { slug: "data-destruction", fr: "destruction-des-donnees", status: "published", label: { en: "Data destruction", fr: "Destruction des données" } },
  { slug: "certifications", fr: "certifications", status: "published", label: { en: "Certifications and compliance", fr: "Certifications et conformité" } },
];

/** Built-in guides. Guides added later in the CMS keep their English slug in French URLs unless listed here. */
export const GUIDES_REG: RegEntry[] = [
  { slug: "prepare-electronic-scrap-for-evaluation", fr: "preparer-rebuts-electroniques-evaluation", status: "published", label: { en: "Preparing electronic scrap for evaluation", fr: "Préparer des rebuts électroniques pour l’évaluation" } },
  { slug: "municipal-drop-off-vs-commercial-recycling", fr: "depot-municipal-ou-recyclage-commercial", status: "published", label: { en: "Municipal drop-off or commercial recycling", fr: "Dépôt municipal ou recyclage commercial" } },
  { slug: "data-destruction-options-hard-drives-ssds", fr: "options-destruction-donnees-disques-durs-ssd", status: "published", label: { en: "Data destruction options for drives", fr: "Options de destruction des données" } },
];

/** English → French sub-slug maps for each catalogue section (used by lp()). */
export const REGISTRY_FR_SUB: Record<string, Record<string, string>> = {
  services: Object.fromEntries(SERVICES.map((e) => [e.slug, e.fr])),
  materials: Object.fromEntries(MATERIALS.map((e) => [e.slug, e.fr])),
  industries: Object.fromEntries(INDUSTRIES.map((e) => [e.slug, e.fr])),
  locations: Object.fromEntries(LOCATIONS.map((e) => [e.slug, e.fr])),
  faqs: Object.fromEntries(FAQ_HUBS_REG.map((e) => [e.slug, e.fr])),
  guides: Object.fromEntries(GUIDES_REG.map((e) => [e.slug, e.fr])),
};
