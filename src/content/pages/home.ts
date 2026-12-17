import type { Faq, L, Titled } from "@/content/types";

/** Homepage copy (brief 1 §3). */
export const HOME: L<{
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroBody: string;
  heroPrimary: string;
  heroSecondary: string;
  servicesTitle: string;
  servicesIntro: string;
  coreServices: Record<"electronics-recycling" | "itad" | "secure-data-destruction" | "material-recovery", string>;
  scrapTitle: string;
  scrapBody: string;
  scrapCta: string;
  locationsTitle: string;
  locationsIntro: string;
  locationsNote: string;
  certCta: string;
  whyTitle: string;
  whyIntro: string;
  why: Titled[];
  communityTitle: string;
  communityBody: string;
  communityCta: string;
  faqs: Faq[];
  finalTitle: string;
  finalBody: string;
  finalCta: string;
}> = {
  en: {
    metaTitle: "Suntech Recycle | Responsible Electronics Recycling Across Canada",
    metaDescription:
      "Commercial electronics recycling, ITAD, secure data destruction and electronic scrap purchasing across Canada. R2v3, ISO 14001 and ISO 45001 certified.",
    heroTitle: "Responsible electronics recycling across Canada",
    heroBody:
      "Commercial electronics recycling, IT asset disposition, secure data destruction and responsible material recovery for businesses and organizations.",
    heroPrimary: "Request a pickup",
    heroSecondary: "Explore our services",
    servicesTitle: "What we do",
    servicesIntro:
      "Suntech Recycle helps organizations retire electronic equipment responsibly, protect the data on it and recover the materials it contains.",
    coreServices: {
      "electronics-recycling":
        "Computers, servers, networking gear and office electronics collected and processed at our certified facility, with materials recovered instead of landfilled.",
      itad:
        "A documented process for retiring IT assets: reconciliation against your records, data destruction, recycling and value from eligible scrap.",
      "secure-data-destruction":
        "Hard drives, SSDs and other data-bearing devices destroyed or wiped, with a certificate of destruction for hard drives.",
      "material-recovery":
        "Electronics dismantled and separated into boards, metals, cable and plastics, then sent to qualified downstream processors.",
    },
    scrapTitle: "We buy electronic scrap",
    scrapBody:
      "Motherboards, RAM, CPUs, circuit boards, server and telecom scrap, drives and cable. Every lot is quoted on its type, grade, quantity and market conditions.",
    scrapCta: "See what we buy",
    locationsTitle: "Serving businesses across Canada",
    locationsIntro:
      "From our facility in Longueuil, Quebec, we collect directly across Greater Montreal and coordinate freight collection and secure shipping for businesses in Ontario, Alberta, Saskatchewan and British Columbia.",
    locationsNote: "Suntech operates one facility, in Longueuil. Each city page explains how service is arranged there.",
    certCta: "View our certifications",
    whyTitle: "Why organizations work with Suntech",
    whyIntro: "What you can expect when your retired equipment leaves your building with us.",
    why: [
      { title: "Responsible electronics recycling", body: "Equipment is processed at a SERI R2v3 certified facility, not landfilled or sold to unknown buyers." },
      { title: "Secure data handling", body: "Data-bearing devices are separated on arrival and destroyed or wiped, with a certificate of destruction for hard drives." },
      { title: "Documented collection and processing", body: "Each collection is recorded, so you can show what left your site and what happened to it." },
      { title: "Environmental management", body: "Our ISO 14001 environmental management system is independently audited." },
      { title: "Workplace safety", body: "Handling and processing follow our ISO 45001 occupational health and safety management system." },
      { title: "Material recovery", body: "Boards, metals, cable and plastics are separated and sent through qualified downstream channels." },
    ],
    communityTitle: "Our team and community",
    communityBody:
      "The equipment entrusted to us is handled by Suntech’s own team at our facility in Longueuil, and we take part in the communities we work in, including a donation to École Saint-Lawrence in Candiac that the school acknowledged in June 2026.",
    communityCta: "Read about our community impact",
    faqs: [
      {
        q: "What types of organizations does Suntech Recycle work with?",
        a: "We work with businesses, institutions and public bodies: corporate offices, IT departments, data centres, managed service providers, manufacturers, schools, healthcare facilities, government organizations, repair shops and wholesalers. Our services are designed for commercial and institutional volumes.",
      },
      {
        q: "Is commercial collection free?",
        a: "Yes, for businesses with 12 or more items, wherever we collect: directly across Greater Montreal, on scheduled dates elsewhere in Quebec and by freight in the other provinces we serve. Smaller lots can be dropped off at our Longueuil facility or shipped to us. We confirm the arrangement for your equipment and location before anything is scheduled.",
      },
      {
        q: "How do you protect the data on retired devices?",
        a: "Data-bearing devices are separated when they arrive at our facility and are then destroyed or wiped. We provide a certificate of destruction for hard drives at no charge.",
      },
      {
        q: "Which certifications does Suntech Recycle hold?",
        a: "Suntech Recycle is certified to the SERI R2v3 Standard for responsible electronics recycling. Our environmental management system is certified to ISO 14001 and our occupational health and safety management system to ISO 45001, both by Amtivo.",
      },
      {
        q: "Do you buy electronic scrap?",
        a: "Yes. We purchase eligible electronic scrap such as motherboards, RAM, CPUs, circuit boards, server and telecom scrap, drives and cable. Scrap valuation depends on material type, grade, quantity, composition and current market conditions, so every lot is quoted individually. We do not buy working equipment for resale.",
      },
      {
        q: "Which areas do you serve?",
        a: "We operate one facility, in Longueuil, Quebec. We collect directly across Greater Montreal, schedule collections for other regions of Quebec and coordinate freight collection or secure shipping for businesses in Ontario, Alberta, Saskatchewan and British Columbia.",
      },
      {
        q: "What happens to equipment after collection?",
        a: "Equipment is received and recorded at our Longueuil facility. Data-bearing devices are separated for destruction or wiping, and the rest is dismantled and sorted into boards, metals, cable and plastics. Recovered materials go to qualified downstream processors, as required by the R2v3 Standard.",
      },
    ],
    finalTitle: "Have electronic equipment to recycle?",
    finalBody: "Contact Suntech Recycle to discuss your equipment, collection requirements and available services.",
    finalCta: "Request a collection",
  },
  fr: {
    metaTitle: "Suntech Recycle | Recyclage électronique responsable au Canada",
    metaDescription:
      "Recyclage électronique commercial, disposition des actifs TI, destruction des données et achat de rebuts au Canada. Certifiée R2v3, ISO 14001 et ISO 45001.",
    heroTitle: "Recyclage responsable de l’électronique partout au Canada",
    heroBody:
      "Recyclage électronique commercial, disposition des actifs TI, destruction sécurisée des données et récupération responsable des matières pour les entreprises et les organisations.",
    heroPrimary: "Demander une collecte",
    heroSecondary: "Découvrir nos services",
    servicesTitle: "Ce que nous faisons",
    servicesIntro:
      "Suntech Recycle aide les organisations à retirer leur équipement électronique de façon responsable, à protéger les données qu’il contient et à récupérer ses matières.",
    coreServices: {
      "electronics-recycling":
        "Ordinateurs, serveurs, équipement réseau et appareils de bureau collectés et traités à notre usine certifiée, avec des matières récupérées plutôt qu’enfouies.",
      itad:
        "Un processus documenté pour retirer les actifs TI : rapprochement avec vos registres, destruction des données, recyclage et valeur tirée des rebuts admissibles.",
      "secure-data-destruction":
        "Disques durs, SSD et autres supports contenant des données détruits ou effacés, avec un certificat de destruction pour les disques durs.",
      "material-recovery":
        "L’électronique démantelée et séparée en cartes, métaux, câbles et plastiques, puis acheminée vers des transformateurs qualifiés en aval.",
    },
    scrapTitle: "Nous achetons vos rebuts électroniques",
    scrapBody:
      "Cartes mères, mémoire vive, processeurs, cartes de circuits imprimés, rebuts de serveurs et de télécommunications, disques et câbles. Chaque lot fait l’objet d’une soumission selon le type, la catégorie, la quantité et le marché.",
    scrapCta: "Voir ce que nous achetons",
    locationsTitle: "Au service des entreprises partout au Canada",
    locationsIntro:
      "Depuis notre usine de Longueuil, au Québec, nous collectons directement dans tout le Grand Montréal et coordonnons la collecte par transporteur et l’expédition sécurisée pour les entreprises de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique.",
    locationsNote: "Suntech exploite une seule usine, à Longueuil. Chaque page de ville explique comment le service y est organisé.",
    certCta: "Voir nos certifications",
    whyTitle: "Pourquoi les organisations font affaire avec Suntech",
    whyIntro: "Ce à quoi vous pouvez vous attendre lorsque votre équipement retiré quitte vos locaux avec nous.",
    why: [
      { title: "Un recyclage responsable de l’électronique", body: "L’équipement est traité dans une usine certifiée SERI R2v3, et non enfoui ou vendu à des acheteurs inconnus." },
      { title: "Un traitement sécurisé des données", body: "Les supports contenant des données sont isolés dès leur arrivée, puis détruits ou effacés, avec un certificat de destruction pour les disques durs." },
      { title: "Une collecte et un traitement documentés", body: "Chaque collecte est consignée : vous pouvez démontrer ce qui a quitté votre site et ce qu’il en est advenu." },
      { title: "La gestion environnementale", body: "Notre système de gestion environnementale ISO 14001 est audité de façon indépendante." },
      { title: "La sécurité au travail", body: "La manutention et le traitement suivent notre système de gestion de la santé et de la sécurité du travail ISO 45001." },
      { title: "La récupération des matières", body: "Les cartes, les métaux, les câbles et les plastiques sont séparés et acheminés vers des filières qualifiées en aval." },
    ],
    communityTitle: "Notre équipe et notre communauté",
    communityBody:
      "L’équipement qui nous est confié est traité par l’équipe de Suntech à notre usine de Longueuil, et nous participons à la vie des communautés où nous travaillons, notamment par un don à l’École Saint-Lawrence, à Candiac, dont l’école nous a remerciés en juin 2026.",
    communityCta: "Découvrir notre engagement communautaire",
    faqs: [
      {
        q: "Avec quels types d’organisations Suntech Recycle travaille-t-elle?",
        a: "Nous travaillons avec des entreprises, des institutions et des organismes publics : sièges sociaux, services TI, centres de données, fournisseurs de services gérés, fabricants, établissements scolaires, établissements de santé, organismes gouvernementaux, ateliers de réparation et grossistes. Nos services sont conçus pour des volumes commerciaux et institutionnels.",
      },
      {
        q: "La collecte commerciale est-elle gratuite?",
        a: "Oui, pour les entreprises à partir de 12 articles, partout où nous collectons : directement dans tout le Grand Montréal, à des dates planifiées ailleurs au Québec et par transporteur dans les autres provinces que nous desservons. Les plus petits lots peuvent être déposés à notre usine de Longueuil ou nous être expédiés. Nous confirmons les modalités selon votre équipement et votre emplacement avant de planifier quoi que ce soit.",
      },
      {
        q: "Comment protégez-vous les données des appareils retirés?",
        a: "Les supports contenant des données sont isolés dès leur arrivée à notre usine, puis détruits ou effacés. Nous remettons gratuitement un certificat de destruction pour les disques durs.",
      },
      {
        q: "Quelles certifications Suntech Recycle détient-elle?",
        a: "Suntech Recycle est certifiée selon la norme SERI R2v3 pour le recyclage responsable de l’électronique. Notre système de gestion environnementale est certifié ISO 14001 et notre système de gestion de la santé et de la sécurité du travail est certifié ISO 45001, tous deux par Amtivo.",
      },
      {
        q: "Achetez-vous des rebuts électroniques?",
        a: "Oui. Nous achetons des rebuts électroniques admissibles, comme des cartes mères, de la mémoire vive, des processeurs, des cartes de circuits imprimés, des rebuts de serveurs et de télécommunications, des disques et des câbles. La valeur des rebuts dépend du type de matière, de la catégorie, de la quantité, de la composition et des conditions actuelles du marché : chaque lot fait donc l’objet d’une soumission distincte. Nous n’achetons pas d’équipement fonctionnel pour la revente.",
      },
      {
        q: "Quelles régions desservez-vous?",
        a: "Nous exploitons une seule usine, à Longueuil, au Québec. Nous collectons directement dans tout le Grand Montréal, planifions des collectes pour les autres régions du Québec et coordonnons la collecte par transporteur ou l’expédition sécurisée pour les entreprises de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique.",
      },
      {
        q: "Qu’advient-il de l’équipement après la collecte?",
        a: "L’équipement est reçu et consigné à notre usine de Longueuil. Les supports contenant des données sont isolés pour être détruits ou effacés, et le reste est démantelé et trié en cartes, métaux, câbles et plastiques. Les matières récupérées sont acheminées vers des transformateurs qualifiés en aval, comme l’exige la norme R2v3.",
      },
    ],
    finalTitle: "Vous avez de l’équipement électronique à recycler?",
    finalBody: "Communiquez avec Suntech Recycle pour discuter de votre équipement, de vos besoins de collecte et des services offerts.",
    finalCta: "Demander une collecte",
  },
};
