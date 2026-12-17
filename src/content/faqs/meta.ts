/**
 * FAQ categories, the FAQ hub pages and placement helpers. Client-safe: no
 * answers in here, only labels and routing.
 */
import type { FaqCategory, KeywordPlan, L, Seo } from "@/content/types";

export const FAQ_CATEGORIES: Record<FaqCategory, L<string>> = {
  general: { en: "Electronics recycling", fr: "Recyclage électronique" },
  selling: { en: "Selling electronic scrap", fr: "Vente de ferraille électronique" },
  boards: { en: "Motherboards and circuit boards", fr: "Cartes mères et circuits imprimés" },
  memory: { en: "RAM and memory", fr: "Mémoire vive (RAM)" },
  processors: { en: "CPUs and processors", fr: "Processeurs" },
  servers: { en: "Servers and data centres", fr: "Serveurs et centres de données" },
  networking: { en: "Networking and telecom", fr: "Réseau et télécommunications" },
  drives: { en: "Hard drives, SSDs and data destruction", fr: "Disques durs, SSD et destruction des données" },
  cables: { en: "Cables, power supplies and other materials", fr: "Câbles, blocs d’alimentation et autres matières" },
  collection: { en: "Commercial collection", fr: "Collecte commerciale" },
  certifications: { en: "Certifications and compliance", fr: "Certifications et conformité" },
  quebec: { en: "Quebec and Greater Montreal", fr: "Québec et Grand Montréal" },
  canada: { en: "Other provinces", fr: "Autres provinces" },
};

export type FaqHubSlug =
  | "selling-electronic-scrap"
  | "electronics-recycling"
  | "commercial-collection"
  | "data-destruction"
  | "certifications";

export type FaqHub = {
  slug: FaqHubSlug;
  frSlug: string;
  /** Categories listed on this hub (answers placed here are shown in full; others link to their page). */
  categories: FaqCategory[];
  copy: L<{ label: string; h1: string; intro: string; seo: Seo; keywords: KeywordPlan }>;
};

export const FAQ_HUBS: FaqHub[] = [
  {
    slug: "selling-electronic-scrap",
    frSlug: "vente-de-ferraille-electronique",
    categories: ["selling", "boards", "memory", "processors", "networking", "cables"],
    copy: {
      en: {
        label: "Selling electronic scrap",
        h1: "Selling electronic scrap: questions and answers",
        intro:
          "How Suntech Recycle buys electronic scrap: what has value, how lots are evaluated, how to prepare and send material, and what we do not buy.",
        seo: {
          title: "Selling Electronic Scrap: FAQ | Suntech Recycle",
          description:
            "Selling electronic scrap in Quebec and across Canada: what has value, how lots are quoted, sorting, delivery or collection, and what Suntech does not buy.",
        },
        keywords: {
          primary: "how to sell electronic scrap",
          secondary: ["where to sell electronic scrap in Quebec", "electronic scrap value", "sell scrap computer parts"],
          intent: "commercial",
        },
      },
      fr: {
        label: "Vente de ferraille électronique",
        h1: "Vente de ferraille électronique : questions et réponses",
        intro:
          "Comment Suntech Recycle achète la ferraille électronique : ce qui a de la valeur, comment les lots sont évalués, comment préparer et envoyer les matières, et ce que nous n’achetons pas.",
        seo: {
          title: "Vente de ferraille électronique : FAQ | Suntech Recycle",
          description:
            "Réponses sur la vente de ferraille électronique au Québec et au Canada : valeur, soumission par lot, tri, livraison et collecte, et ce que Suntech n’achète pas.",
        },
        keywords: {
          primary: "vendre de la ferraille électronique",
          secondary: ["acheteur de ferraille électronique", "achat de matériel électronique au rebut", "vente de pièces informatiques au rebut"],
          intent: "commercial",
        },
      },
    },
  },
  {
    slug: "electronics-recycling",
    frSlug: "recyclage-electronique",
    categories: ["general"],
    copy: {
      en: {
        label: "Electronics recycling",
        h1: "Electronics recycling: questions and answers",
        intro:
          "What electronics recycling involves, what happens to equipment after collection, why it matters, and how it differs from selling scrap and from IT asset disposition.",
        seo: {
          title: "Electronics Recycling FAQ | Suntech Recycle",
          description:
            "Electronics recycling for businesses: what can be recycled, how materials are sorted and recovered, environmental benefits and how it differs from ITAD.",
        },
        keywords: {
          primary: "electronics recycling questions",
          secondary: ["e-waste recycling FAQ", "what happens to recycled electronics", "how electronics are recycled"],
          intent: "informational",
        },
      },
      fr: {
        label: "Recyclage électronique",
        h1: "Recyclage électronique : questions et réponses",
        intro:
          "Ce que comprend le recyclage électronique, ce qu’il advient de l’équipement après la collecte, pourquoi c’est important et en quoi il diffère de la vente de rebuts et de la disposition des actifs TI.",
        seo: {
          title: "Recyclage électronique : FAQ | Suntech Recycle",
          description:
            "Recyclage électronique pour entreprises : ce qui se recycle, tri et récupération des matières, bienfaits environnementaux et différence avec l’ITAD.",
        },
        keywords: {
          primary: "questions recyclage électronique",
          secondary: ["recyclage des déchets électroniques", "récupération de matériel électronique", "comment l’électronique est recyclée"],
          intent: "informational",
        },
      },
    },
  },
  {
    slug: "commercial-collection",
    frSlug: "collecte-commerciale",
    categories: ["collection", "servers"],
    copy: {
      en: {
        label: "Commercial collection",
        h1: "Commercial electronics collection: questions and answers",
        intro:
          "How businesses arrange a collection of retired electronics and electronic scrap: what we need to know, preparation, free collection from 12 items, documentation and server projects.",
        seo: {
          title: "Business E-Waste Collection FAQ | Suntech Recycle",
          description:
            "Commercial electronics collection: free for businesses with 12 or more items, preparation, sites we collect from, documentation and server projects.",
        },
        keywords: {
          primary: "business e-waste collection questions",
          secondary: ["free electronics pickup for businesses", "commercial electronic scrap collection", "office electronics removal"],
          intent: "commercial",
        },
      },
      fr: {
        label: "Collecte commerciale",
        h1: "Collecte commerciale de matériel électronique : questions et réponses",
        intro:
          "Comment les entreprises organisent la collecte de leur matériel électronique retiré et de leurs rebuts : ce dont nous avons besoin, la préparation, la collecte gratuite dès 12 articles, la documentation et les projets de serveurs.",
        seo: {
          title: "Collecte commerciale : FAQ | Suntech Recycle",
          description:
            "Collecte de matériel électronique pour entreprises : gratuite dès 12 articles, préparation, sites desservis, documentation et projets de serveurs.",
        },
        keywords: {
          primary: "collecte de déchets électroniques pour entreprises",
          secondary: ["collecte de matériel informatique commercial", "collecte gratuite électronique entreprise", "récupération de matériel informatique commercial"],
          intent: "commercial",
        },
      },
    },
  },
  {
    slug: "data-destruction",
    frSlug: "destruction-des-donnees",
    categories: ["drives"],
    copy: {
      en: {
        label: "Data destruction",
        h1: "Data destruction: questions and answers",
        intro:
          "How to dispose of hard drives, SSDs and other data-bearing devices safely: deleting versus wiping versus physical destruction, documentation, and preparing devices for collection.",
        seo: {
          title: "Data Destruction FAQ | Suntech Recycle",
          description:
            "Secure data destruction: why deleting files is not enough, wiping versus physical destruction, degaussing, certificates and preparing drives.",
        },
        keywords: {
          primary: "data destruction questions",
          secondary: ["is deleting files enough", "wiping vs physical destruction", "hard drive disposal for business"],
          intent: "informational",
        },
      },
      fr: {
        label: "Destruction des données",
        h1: "Destruction des données : questions et réponses",
        intro:
          "Comment se départir de façon sécuritaire des disques durs, des SSD et des autres supports contenant des données : suppression, effacement ou destruction physique, documentation et préparation des appareils.",
        seo: {
          title: "Destruction des données : FAQ | Suntech Recycle",
          description:
            "Destruction sécurisée des données : pourquoi supprimer ne suffit pas, effacement ou destruction physique, certificats et préparation des disques.",
        },
        keywords: {
          primary: "questions destruction des données",
          secondary: ["destruction sécurisée des données", "recyclage de disques durs", "effacement ou destruction de disques"],
          intent: "informational",
        },
      },
    },
  },
  {
    slug: "certifications",
    frSlug: "certifications",
    categories: ["certifications"],
    copy: {
      en: {
        label: "Certifications and compliance",
        h1: "Certifications and compliance: questions and answers",
        intro:
          "What R2v3, ISO 14001 and ISO 45001 mean in electronics recycling, how to verify a recycler’s certifications, and how businesses can document responsible electronic waste management.",
        seo: {
          title: "Recycling Certifications FAQ | Suntech Recycle",
          description:
            "R2v3 versus R2, ISO 14001, ISO 45001 and Amtivo explained, how to verify a recycler’s certifications and how to document e-waste management.",
        },
        keywords: {
          primary: "electronics recycling certifications explained",
          secondary: ["what is R2v3", "R2 vs R2v3", "ISO 14001 recycler", "verify recycler certification"],
          intent: "informational",
        },
      },
      fr: {
        label: "Certifications et conformité",
        h1: "Certifications et conformité : questions et réponses",
        intro:
          "Ce que signifient les normes R2v3, ISO 14001 et ISO 45001 en recyclage électronique, comment vérifier les certifications d’un recycleur et comment documenter une gestion responsable des déchets électroniques.",
        seo: {
          title: "Certifications en recyclage : FAQ | Suntech Recycle",
          description:
            "R2v3, ISO 14001, ISO 45001 et Amtivo expliqués, comment vérifier les certifications d’un recycleur et documenter la gestion des déchets électroniques.",
        },
        keywords: {
          primary: "certifications recyclage électronique",
          secondary: ["qu’est-ce que R2v3", "ISO 14001 recycleur", "vérifier la certification d’un recycleur"],
          intent: "informational",
        },
      },
    },
  },
];

export const FAQ_HUB_FR: Record<string, string> = Object.fromEntries(FAQ_HUBS.map((h) => [h.slug, h.frSlug]));

export const getFaqHub = (slug: string) => FAQ_HUBS.find((h) => h.slug === slug);

/** The main FAQ page. */
export const FAQ_INDEX: L<{ h1: string; intro: string; seo: Seo; keywords: KeywordPlan; factsTitle: string; byPageTitle: string; byLocationTitle: string }> = {
  en: {
    h1: "Electronics recycling and electronic scrap: frequently asked questions",
    intro:
      "Direct answers about selling electronic scrap, recycling business electronics, commercial collection, data destruction and certifications, for organizations in Quebec and across Canada.",
    seo: {
      title: "Electronics Recycling & E-Scrap FAQ | Suntech Recycle",
      description:
        "Answers on selling electronic scrap, business electronics recycling, free collection from 12 items, data destruction and certifications, in Quebec and Canada.",
    },
    keywords: {
      primary: "electronic scrap and recycling FAQ",
      secondary: ["electronics recycling questions", "electronic scrap buyer questions", "Suntech Recycle FAQ"],
      intent: "informational",
    },
    factsTitle: "Key facts about Suntech Recycle",
    byPageTitle: "Questions answered on our material and service pages",
    byLocationTitle: "Questions by location",
  },
  fr: {
    h1: "Recyclage électronique et ferraille électronique : foire aux questions",
    intro:
      "Des réponses directes sur la vente de ferraille électronique, le recyclage de l’électronique d’entreprise, la collecte commerciale, la destruction des données et les certifications, pour les organisations du Québec et du reste du Canada.",
    seo: {
      title: "FAQ recyclage électronique et rebuts | Suntech Recycle",
      description:
        "Vente de ferraille électronique, recyclage pour entreprises, collecte gratuite dès 12 articles, destruction des données et certifications : nos réponses.",
    },
    keywords: {
      primary: "FAQ recyclage électronique",
      secondary: ["questions ferraille électronique", "recyclage électronique au Québec", "acheteur de déchets électroniques"],
      intent: "informational",
    },
    factsTitle: "L’essentiel sur Suntech Recycle",
    byPageTitle: "Questions répondues sur nos pages de matières et de services",
    byLocationTitle: "Questions par emplacement",
  },
};

/** English path of the page that holds a placement. */
export function placementPath(placement: string): string {
  const [type, slug] = placement.split(":");
  switch (type) {
    case "hub":
      return `/faqs/${slug}`;
    case "service":
      return `/services/${slug}`;
    case "material":
      return `/materials/${slug}`;
    case "industry":
      return `/industries/${slug}`;
    case "location":
      return `/locations/${slug}`;
    case "guide":
      return `/guides/${slug}`;
    case "page":
      return slug === "home" ? "/" : `/${slug}`;
    default:
      return "/faqs";
  }
}

/** Anchor id of a FAQ on its page. */
export const faqAnchor = (key: string) => `faq-${key.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;

/** Plain business facts shown on the FAQ page, written to be quoted accurately. */
export const FAQ_FACTS: L<{ term: string; detail: string }[]> = {
  en: [
    { term: "What we do", detail: "Electronics recycling, secure data destruction, IT asset disposition (ITAD), data centre decommissioning and commercial collection for businesses and institutions." },
    { term: "What we buy", detail: "Eligible electronic scrap: motherboards and circuit boards, RAM, CPUs, expansion cards, server, networking and telecom scrap, hard drives and SSDs, power supplies and cables. Each lot is quoted individually; we do not publish prices." },
    { term: "What we do not buy", detail: "Working equipment for resale or refurbishment. Batteries, CRT displays, lamps and mercury-containing devices are reviewed separately before collection." },
    { term: "Collection", detail: "Free for businesses with 12 or more items, wherever we collect. Smaller lots can be dropped off in Longueuil after contacting us, or shipped." },
    { term: "Facility", detail: "2193 Rue de la Métropole, Longueuil, Quebec J4G 1S5. Monday to Friday, 8 a.m. to 5 p.m. It is our only location." },
    { term: "Service area", detail: "Greater Montreal, served directly from Longueuil; scheduled collections elsewhere in Quebec; freight collection or shipping from Ontario, Alberta, Saskatchewan and British Columbia." },
    { term: "Certifications", detail: "SERI R2v3, ISO 14001 and ISO 45001. The ISO certifications were issued by Amtivo." },
    { term: "Data destruction", detail: "Data-bearing devices are handled through our data destruction process, with a certificate of destruction for hard drives at no charge." },
    { term: "Getting an evaluation", detail: "Use the collection request form (choose “Sell electronic scrap” for a scrap quote) or call (514) 808-4061. We reply within one business day." },
  ],
  fr: [
    { term: "Nos services", detail: "Recyclage électronique, destruction sécurisée des données, disposition des actifs TI (ITAD), démantèlement de centres de données et collecte commerciale pour les entreprises et les institutions." },
    { term: "Ce que nous achetons", detail: "Les rebuts électroniques admissibles : cartes mères et cartes de circuits imprimés, mémoire vive (RAM), processeurs, cartes d’extension, rebuts de serveurs, de réseau et de télécommunication, disques durs et SSD, blocs d’alimentation et câbles. Chaque lot fait l’objet d’une soumission individuelle; nous ne publions pas de prix." },
    { term: "Ce que nous n’achetons pas", detail: "L’équipement fonctionnel destiné à la revente ou à la remise à neuf. Les batteries, les écrans cathodiques, les lampes et les appareils contenant du mercure font l’objet d’une évaluation distincte avant la collecte." },
    { term: "Collecte", detail: "Gratuite pour les entreprises à partir de 12 articles, partout où nous collectons. Les plus petits lots peuvent être déposés à Longueuil après avoir communiqué avec nous, ou expédiés." },
    { term: "Usine", detail: "2193, rue de la Métropole, Longueuil (Québec) J4G 1S5. Du lundi au vendredi, de 8 h à 17 h. C’est notre seul emplacement." },
    { term: "Territoire desservi", detail: "Le Grand Montréal, directement depuis Longueuil; des collectes planifiées ailleurs au Québec; collecte par transporteur ou expédition depuis l’Ontario, l’Alberta, la Saskatchewan et la Colombie-Britannique." },
    { term: "Certifications", detail: "SERI R2v3, ISO 14001 et ISO 45001. Les certifications ISO ont été délivrées par Amtivo." },
    { term: "Destruction des données", detail: "Les supports de données sont traités selon notre processus de destruction des données, avec un certificat de destruction sans frais pour les disques durs." },
    { term: "Obtenir une évaluation", detail: "Utilisez le formulaire de demande de collecte (choisissez « Vente de rebuts électroniques » pour une soumission) ou appelez au 514 808-4061. Nous répondons en un jour ouvrable." },
  ],
};

/** Labels for page placements, used when linking to an answer on another page. */
export const PAGE_LABELS: Record<string, L<string>> = {
  home: { en: "Homepage", fr: "Accueil" },
  about: { en: "About Suntech", fr: "À propos" },
  contact: { en: "Contact", fr: "Nous joindre" },
  collection: { en: "Collection request", fr: "Demande de collecte" },
  certifications: { en: "Certifications", fr: "Certifications" },
};
