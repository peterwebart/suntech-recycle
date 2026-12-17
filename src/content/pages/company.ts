import type { Faq, L, Seo, Titled } from "@/content/types";

/* ── About ─────────────────────────────────────────────────────────────── */
export const ABOUT: L<{
  seo: Seo;
  h1: string;
  intro: string;
  activitiesTitle: string;
  activities: Titled[];
  facilityTitle: string;
  facilityBody: string[];
  approachTitle: string;
  approach: Titled[];
  certTitle: string;
  certBody: string;
  areaTitle: string;
  areaBody: string;
  communityTitle: string;
  communityBody: string;
  faqs: Faq[];
  ctaTitle: string;
  ctaBody: string;
}> = {
  en: {
    seo: {
      title: "About Suntech Recycle | Certified Electronics Recycler",
      description:
        "Suntech Recycle is a SERI R2v3, ISO 14001 and ISO 45001 certified electronics recycler in Longueuil, Quebec, serving businesses and institutions across Canada.",
    },
    h1: "About Suntech Recycle",
    intro:
      "Suntech Recycle is an electronics recycling company based in Longueuil, Quebec. We help businesses, institutions and public organizations retire electronic equipment responsibly, protect the data it holds and recover the materials it contains.",
    activitiesTitle: "Two lines of business",
    activities: [
      {
        title: "Electronics recycling services",
        body: "Commercial collection, secure data destruction, IT asset disposition, dismantling and material recovery for organizations retiring computers, servers, networking equipment and office electronics.",
      },
      {
        title: "Electronic scrap purchasing",
        body: "We buy eligible electronic scrap such as motherboards, RAM, CPUs, circuit boards, server and telecom scrap, drives and cable. Each lot is quoted on its type, grade, quantity, composition and market conditions.",
      },
    ],
    facilityTitle: "Our facility",
    facilityBody: [
      "Equipment is received, recorded and processed at our facility at 2193 Rue de la Métropole in Longueuil, on Montreal’s South Shore. It is open Monday to Friday, 8 a.m. to 5 p.m.",
      "Data-bearing devices are separated when they arrive. The rest of the equipment is dismantled and sorted into boards, metals, cable and plastics for downstream material recovery.",
    ],
    approachTitle: "How we work",
    approach: [
      { title: "Documented", body: "Each collection is recorded, and hard drives are covered by a certificate of destruction at no charge." },
      { title: "Secure", body: "Data-bearing devices are isolated on arrival and destroyed or wiped before any material moves on." },
      { title: "Responsible", body: "Recovered materials go to qualified downstream processors, as the R2v3 Standard requires." },
      { title: "Built for organizations", body: "Logistics, documentation and quotations designed for commercial and institutional volumes." },
    ],
    certTitle: "Certified operations",
    certBody:
      "Suntech Recycle is certified to the SERI R2v3 Standard for responsible electronics recycling. Our environmental management system is certified to ISO 14001 and our occupational health and safety management system to ISO 45001, both by Amtivo.",
    areaTitle: "Where we work",
    areaBody:
      "We collect directly across Greater Montreal and schedule collections for other regions of Quebec. For businesses in Ontario, Alberta, Saskatchewan and British Columbia, we coordinate freight collection for larger volumes and secure shipping for smaller lots. Longueuil is our only facility.",
    communityTitle: "In the community",
    communityBody:
      "We support organizations in the communities where we work, including a donation to École Saint-Lawrence in Candiac.",
    faqs: [
      {
        q: "Where is Suntech Recycle located?",
        a: "Our facility is at 2193 Rue de la Métropole, Longueuil, Quebec J4G 1S5, on Montreal’s South Shore. It is open Monday to Friday, 8 a.m. to 5 p.m. It is our only location.",
      },
      {
        q: "Who are your services for?",
        a: "Businesses, institutions and public organizations: corporate offices, IT departments, data centres, managed service providers, manufacturers, schools, healthcare facilities, government bodies, repair shops and wholesalers.",
      },
      {
        q: "Do you accept household electronics?",
        a: "Our services are designed for commercial and institutional equipment. Residents can use their provincial electronics recycling program, such as ARPE-Québec’s official drop-off points in Quebec.",
      },
      {
        q: "Do you buy used computers or working equipment?",
        a: "No. We buy eligible electronic scrap for material recovery, such as boards, memory, processors, drives and cable. We do not purchase working equipment for resale.",
      },
      {
        q: "Which certifications do you hold?",
        a: "SERI R2v3 for responsible electronics recycling, and ISO 14001 and ISO 45001 certified by Amtivo for our environmental and occupational health and safety management systems.",
      },
      {
        q: "How do I get started?",
        a: "Send a collection request with the type of equipment, an approximate quantity and its location, or call us at (514) 808-4061. We reply within one business day.",
      },
    ],
    ctaTitle: "Work with a certified recycling partner",
    ctaBody: "Tell us about the equipment you need to retire or the scrap you want to sell. We reply within one business day.",
  },
  fr: {
    seo: {
      title: "À propos de Suntech Recycle | Recycleur électronique certifié",
      description:
        "Suntech Recycle est un recycleur électronique certifié SERI R2v3, ISO 14001 et ISO 45001, établi à Longueuil et au service des entreprises du Canada.",
    },
    h1: "À propos de Suntech Recycle",
    intro:
      "Suntech Recycle est une entreprise de recyclage électronique établie à Longueuil, au Québec. Nous aidons les entreprises, les institutions et les organismes publics à retirer leur équipement électronique de façon responsable, à protéger les données qu’il contient et à récupérer ses matières.",
    activitiesTitle: "Deux secteurs d’activité",
    activities: [
      {
        title: "Services de recyclage électronique",
        body: "Collecte commerciale, destruction sécurisée des données, disposition des actifs TI, démantèlement et récupération des matières pour les organisations qui retirent des ordinateurs, des serveurs, de l’équipement réseau et des appareils de bureau.",
      },
      {
        title: "Achat de rebuts électroniques",
        body: "Nous achetons des rebuts électroniques admissibles, comme des cartes mères, de la mémoire vive, des processeurs, des cartes de circuits imprimés, des rebuts de serveurs et de télécommunications, des disques et des câbles. Chaque lot fait l’objet d’une soumission selon le type, la catégorie, la quantité, la composition et le marché.",
      },
    ],
    facilityTitle: "Notre usine",
    facilityBody: [
      "L’équipement est reçu, consigné et traité à notre usine du 2193, rue de la Métropole, à Longueuil, sur la Rive-Sud de Montréal. Elle est ouverte du lundi au vendredi, de 8 h à 17 h.",
      "Les supports contenant des données sont isolés dès leur arrivée. Le reste de l’équipement est démantelé et trié en cartes, métaux, câbles et plastiques en vue de la récupération des matières en aval.",
    ],
    approachTitle: "Notre façon de travailler",
    approach: [
      { title: "Documentée", body: "Chaque collecte est consignée, et les disques durs font l’objet d’un certificat de destruction remis gratuitement." },
      { title: "Sécurisée", body: "Les supports contenant des données sont isolés dès leur arrivée, puis détruits ou effacés avant que les matières poursuivent leur chemin." },
      { title: "Responsable", body: "Les matières récupérées sont acheminées vers des transformateurs qualifiés en aval, comme l’exige la norme R2v3." },
      { title: "Pensée pour les organisations", body: "Une logistique, une documentation et des soumissions adaptées aux volumes commerciaux et institutionnels." },
    ],
    certTitle: "Des activités certifiées",
    certBody:
      "Suntech Recycle est certifiée selon la norme SERI R2v3 pour le recyclage responsable de l’électronique. Notre système de gestion environnementale est certifié ISO 14001 et notre système de gestion de la santé et de la sécurité du travail est certifié ISO 45001, tous deux par Amtivo.",
    areaTitle: "Où nous travaillons",
    areaBody:
      "Nous collectons directement dans tout le Grand Montréal et planifions des collectes pour les autres régions du Québec. Pour les entreprises de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique, nous coordonnons la collecte par transporteur pour les volumes importants et l’expédition sécurisée pour les petits lots. Longueuil est notre seule usine.",
    communityTitle: "Dans la communauté",
    communityBody:
      "Nous soutenons des organismes des communautés où nous travaillons, notamment par un don à l’École Saint-Lawrence, à Candiac.",
    faqs: [
      {
        q: "Où se trouve Suntech Recycle?",
        a: "Notre usine est située au 2193, rue de la Métropole, Longueuil (Québec) J4G 1S5, sur la Rive-Sud de Montréal. Elle est ouverte du lundi au vendredi, de 8 h à 17 h. C’est notre seul emplacement.",
      },
      {
        q: "À qui s’adressent vos services?",
        a: "Aux entreprises, aux institutions et aux organismes publics : sièges sociaux, services TI, centres de données, fournisseurs de services gérés, fabricants, établissements scolaires, établissements de santé, organismes gouvernementaux, ateliers de réparation et grossistes.",
      },
      {
        q: "Acceptez-vous l’électronique domestique?",
        a: "Nos services sont conçus pour l’équipement commercial et institutionnel. Les particuliers peuvent utiliser le programme de recyclage de l’électronique de leur province, comme les points de dépôt officiels de l’ARPE-Québec au Québec.",
      },
      {
        q: "Achetez-vous des ordinateurs usagés ou de l’équipement fonctionnel?",
        a: "Non. Nous achetons des rebuts électroniques admissibles en vue de la récupération des matières, comme des cartes, de la mémoire, des processeurs, des disques et des câbles. Nous n’achetons pas d’équipement fonctionnel pour la revente.",
      },
      {
        q: "Quelles certifications détenez-vous?",
        a: "La certification SERI R2v3 pour le recyclage responsable de l’électronique, ainsi que les certifications ISO 14001 et ISO 45001, délivrées par Amtivo, pour nos systèmes de gestion environnementale et de santé et sécurité du travail.",
      },
      {
        q: "Comment commencer?",
        a: "Envoyez une demande de collecte en précisant le type d’équipement, une quantité approximative et son emplacement, ou appelez-nous au 514 808-4061. Nous répondons en un jour ouvrable.",
      },
    ],
    ctaTitle: "Faites affaire avec un partenaire de recyclage certifié",
    ctaBody: "Parlez-nous de l’équipement que vous devez retirer ou des rebuts que vous souhaitez vendre. Nous répondons en un jour ouvrable.",
  },
};

/* ── Community impact ──────────────────────────────────────────────────── */
export const COMMUNITY: L<{
  seo: Seo;
  h1: string;
  intro: string;
  storyTitle: string;
  storyBody: string[];
  letterNote: string;
  recyclingTitle: string;
  recyclingBody: string[];
  ctaTitle: string;
  ctaBody: string;
}> = {
  en: {
    seo: {
      title: "Community Impact | Suntech Recycle",
      description:
        "Suntech Recycle supports the communities where it works, including a donation to École Saint-Lawrence in Candiac, Quebec, acknowledged in June 2026.",
    },
    h1: "Community impact",
    intro:
      "Responsible electronics recycling is how we contribute to the environment. Supporting local organizations is how we contribute to the communities where our team lives and works.",
    storyTitle: "Supporting École Saint-Lawrence in Candiac",
    storyBody: [
      "Suntech Recycle made a donation to École Saint-Lawrence, a school in Candiac on Montreal’s South Shore.",
      "The school thanked our team in a letter dated June 22, 2026. Members of the Suntech team met school representatives for the occasion, in front of one of our collection trucks.",
    ],
    letterNote: "Thank-you letter from École Saint-Lawrence, dated June 22, 2026.",
    recyclingTitle: "Responsible recycling, close to home",
    recyclingBody: [
      "Every collection keeps electronic equipment out of landfill and returns recoverable materials to downstream processors. Our ISO 14001 environmental management system is independently audited.",
      "Businesses and institutions in Greater Montreal can request collection directly from our Longueuil facility, and collection is free for businesses with 12 or more items.",
    ],
    ctaTitle: "Recycle your organization’s electronics responsibly",
    ctaBody: "Request a collection for your retired equipment. We reply within one business day.",
  },
  fr: {
    seo: {
      title: "Engagement communautaire | Suntech Recycle",
      description:
        "Suntech Recycle soutient les communautés où elle travaille, notamment par un don à l’École Saint-Lawrence, à Candiac, dont l’école l’a remerciée en juin 2026.",
    },
    h1: "Engagement communautaire",
    intro:
      "Le recyclage responsable de l’électronique est notre contribution à l’environnement. Le soutien d’organismes locaux est notre contribution aux communautés où notre équipe vit et travaille.",
    storyTitle: "Un soutien à l’École Saint-Lawrence, à Candiac",
    storyBody: [
      "Suntech Recycle a fait un don à l’École Saint-Lawrence, une école de Candiac, sur la Rive-Sud de Montréal.",
      "L’école a remercié notre équipe dans une lettre datée du 22 juin 2026. Des membres de l’équipe Suntech ont rencontré des représentants de l’école pour l’occasion, devant l’un de nos camions de collecte.",
    ],
    letterNote: "Lettre de remerciement de l’École Saint-Lawrence, datée du 22 juin 2026.",
    recyclingTitle: "Un recyclage responsable, près de chez vous",
    recyclingBody: [
      "Chaque collecte détourne de l’équipement électronique de l’enfouissement et achemine les matières récupérables vers des transformateurs en aval. Notre système de gestion environnementale ISO 14001 est audité de façon indépendante.",
      "Les entreprises et les institutions du Grand Montréal peuvent demander une collecte directement à notre usine de Longueuil, et la collecte est gratuite pour les entreprises à partir de 12 articles.",
    ],
    ctaTitle: "Recyclez l’électronique de votre organisation de façon responsable",
    ctaBody: "Demandez une collecte pour votre équipement retiré. Nous répondons en un jour ouvrable.",
  },
};

/* ── Contact ───────────────────────────────────────────────────────────── */
export const CONTACT: L<{
  seo: Seo;
  h1: string;
  intro: string;
  detailsTitle: string;
  collectionPrompt: string;
  faqs: Faq[];
}> = {
  en: {
    seo: {
      title: "Contact Suntech Recycle | Longueuil, Quebec",
      description:
        "Contact Suntech Recycle at (514) 808-4061 or nick@suntechrecycle.com. 2193 Rue de la Métropole, Longueuil, Quebec. Monday to Friday, 8 a.m. to 5 p.m.",
    },
    h1: "Contact Suntech Recycle",
    intro:
      "Questions about electronics recycling, data destruction or selling electronic scrap? Call, email or send us a message. We reply within one business day.",
    detailsTitle: "Contact details",
    collectionPrompt: "Ready to book a collection? Use the collection request form so we have the details we need.",
    faqs: [
      {
        q: "How quickly will you reply?",
        a: "We reply to messages and collection requests within one business day. For anything urgent, call us at (514) 808-4061, Monday to Friday, 8 a.m. to 5 p.m.",
      },
      {
        q: "Should I use this form or the collection request form?",
        a: "Use the collection request form to book a pickup or get a scrap quote, since it asks for the equipment type, quantity and location we need. Use this form for general questions.",
      },
      {
        q: "Where is your facility?",
        a: "2193 Rue de la Métropole, Longueuil, Quebec J4G 1S5, on Montreal’s South Shore. It is our only location.",
      },
      {
        q: "Can you help organizations outside Quebec?",
        a: "Yes. For businesses in Ontario, Alberta, Saskatchewan and British Columbia, we coordinate freight collection for larger volumes and secure shipping for smaller lots.",
      },
    ],
  },
  fr: {
    seo: {
      title: "Nous joindre | Suntech Recycle, recyclage électronique à Longueuil",
      description:
        "Joignez Suntech Recycle au 514 808-4061 ou à nick@suntechrecycle.com. 2193, rue de la Métropole, Longueuil (Québec). Du lundi au vendredi, 8 h à 17 h.",
    },
    h1: "Nous joindre",
    intro:
      "Des questions sur le recyclage électronique, la destruction des données ou la vente de rebuts électroniques? Appelez-nous, écrivez-nous ou envoyez-nous un message. Nous répondons en un jour ouvrable.",
    detailsTitle: "Coordonnées",
    collectionPrompt: "Prêt à planifier une collecte? Utilisez le formulaire de demande de collecte pour nous transmettre les renseignements nécessaires.",
    faqs: [
      {
        q: "Dans quel délai répondez-vous?",
        a: "Nous répondons aux messages et aux demandes de collecte en un jour ouvrable. Pour toute urgence, appelez-nous au 514 808-4061, du lundi au vendredi, de 8 h à 17 h.",
      },
      {
        q: "Dois-je utiliser ce formulaire ou celui de demande de collecte?",
        a: "Utilisez le formulaire de demande de collecte pour planifier une collecte ou obtenir une soumission pour vos rebuts : il demande le type d’équipement, la quantité et l’emplacement dont nous avons besoin. Utilisez ce formulaire-ci pour les questions générales.",
      },
      {
        q: "Où se trouve votre usine?",
        a: "Au 2193, rue de la Métropole, Longueuil (Québec) J4G 1S5, sur la Rive-Sud de Montréal. C’est notre seul emplacement.",
      },
      {
        q: "Pouvez-vous aider des organisations à l’extérieur du Québec?",
        a: "Oui. Pour les entreprises de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique, nous coordonnons la collecte par transporteur pour les volumes importants et l’expédition sécurisée pour les petits lots.",
      },
    ],
  },
};

/* ── Collection request ────────────────────────────────────────────────── */
export const COLLECTION: L<{
  seo: Seo;
  h1: string;
  intro: string;
  points: string[];
  nextTitle: string;
  next: Titled[];
  faqs: Faq[];
}> = {
  en: {
    seo: {
      title: "Request an Electronics Collection or Scrap Quote | Suntech Recycle",
      description:
        "Request a commercial electronics collection or a scrap quote. Collection is free for businesses with 12 or more items, wherever we collect.",
    },
    h1: "Request a collection",
    intro:
      "Tell us what you have and where it is. We reply within one business day to confirm what we can accept and to plan the collection, or to prepare a quote for your scrap.",
    points: [
      "Free collection for businesses with 12 or more items",
      "Freight collection or secure shipping elsewhere in Canada",
      "Certificate of destruction for hard drives, at no charge",
      "SERI R2v3, ISO 14001 and ISO 45001 certified",
    ],
    nextTitle: "What happens next",
    next: [
      { title: "We review your request", body: "We confirm what we can accept and ask for anything missing, such as photos or an inventory list." },
      { title: "We agree on logistics", body: "Direct collection in Greater Montreal, scheduled collection elsewhere in Quebec, or freight and secure shipping across Canada." },
      { title: "We collect and process", body: "Equipment is received and recorded at our Longueuil facility, and data-bearing devices are separated for destruction or wiping." },
      { title: "You receive the documentation", body: "A certificate of destruction for hard drives, and any other records agreed for your collection." },
    ],
    faqs: [
      {
        q: "What equipment can I include in a collection?",
        a: "Computers, laptops, servers, storage, networking and telecom equipment, monitors, printers, office electronics, hard drives and other data-bearing devices, and electronic scrap. Batteries, CRT displays, lamps and mercury-containing devices are reviewed separately, so mention them in your request.",
      },
      {
        q: "Is collection free?",
        a: "Yes, for businesses with 12 or more items, wherever we collect. Smaller lots can be dropped off at our Longueuil facility or shipped to us. We confirm the arrangement with you before anything is scheduled.",
      },
      {
        q: "How should I prepare the equipment?",
        a: "Group the equipment in one accessible area, palletize or box it if you can, and let us know about loading docks or access restrictions. Leave drives in place unless you have agreed otherwise with us.",
      },
      {
        q: "What happens to the data on our devices?",
        a: "Data-bearing devices are separated when they arrive at our facility and are destroyed or wiped. We provide a certificate of destruction for hard drives at no charge.",
      },
      {
        q: "Can I get a quote for electronic scrap with this form?",
        a: "Yes. Choose “Sell electronic scrap” as the service and describe the material and quantity. Photos help. Scrap valuation depends on material type, grade, quantity, composition and current market conditions.",
      },
      {
        q: "Why attach photos or an inventory list?",
        a: "They help us confirm what we can accept, plan the right vehicle or shipping method and prepare an accurate quote. Attachments are optional.",
      },
    ],
  },
  fr: {
    seo: {
      title: "Demander une collecte ou une soumission | Suntech Recycle",
      description:
        "Demandez une collecte d’électronique ou une soumission pour vos rebuts. Collecte gratuite pour les entreprises à partir de 12 articles, partout au Canada.",
    },
    h1: "Demander une collecte",
    intro:
      "Dites-nous ce que vous avez et où se trouve l’équipement. Nous répondons en un jour ouvrable pour confirmer ce que nous pouvons accepter et planifier la collecte, ou pour préparer une soumission pour vos rebuts.",
    points: [
      "Collecte gratuite pour les entreprises à partir de 12 articles",
      "Collecte par transporteur ou expédition sécurisée ailleurs au Canada",
      "Certificat de destruction des disques durs, remis gratuitement",
      "Certifiée SERI R2v3, ISO 14001 et ISO 45001",
    ],
    nextTitle: "La suite",
    next: [
      { title: "Nous examinons votre demande", body: "Nous confirmons ce que nous pouvons accepter et vous demandons ce qui manque, comme des photos ou une liste d’inventaire." },
      { title: "Nous convenons de la logistique", body: "Collecte directe dans le Grand Montréal, collecte planifiée ailleurs au Québec, ou transport et expédition sécurisée partout au Canada." },
      { title: "Nous collectons et traitons l’équipement", body: "L’équipement est reçu et consigné à notre usine de Longueuil, et les supports contenant des données sont isolés pour être détruits ou effacés." },
      { title: "Vous recevez la documentation", body: "Un certificat de destruction pour les disques durs, ainsi que tout autre document convenu pour votre collecte." },
    ],
    faqs: [
      {
        q: "Quel équipement puis-je inclure dans une collecte?",
        a: "Ordinateurs, ordinateurs portables, serveurs, stockage, équipement réseau et de télécommunications, écrans, imprimantes, appareils de bureau, disques durs et autres supports contenant des données, ainsi que des rebuts électroniques. Les piles, les écrans cathodiques, les lampes et les appareils contenant du mercure font l’objet d’un examen distinct : mentionnez-les dans votre demande.",
      },
      {
        q: "La collecte est-elle gratuite?",
        a: "Oui, pour les entreprises à partir de 12 articles, partout où nous collectons. Les plus petits lots peuvent être déposés à notre usine de Longueuil ou nous être expédiés. Nous confirmons les modalités avec vous avant de planifier quoi que ce soit.",
      },
      {
        q: "Comment préparer l’équipement?",
        a: "Regroupez l’équipement dans un endroit accessible, mettez-le sur palette ou en boîtes si possible, et informez-nous des quais de chargement ou des restrictions d’accès. Laissez les disques en place, sauf entente contraire avec nous.",
      },
      {
        q: "Qu’advient-il des données de nos appareils?",
        a: "Les supports contenant des données sont isolés dès leur arrivée à notre usine, puis détruits ou effacés. Nous remettons gratuitement un certificat de destruction pour les disques durs.",
      },
      {
        q: "Puis-je obtenir une soumission pour des rebuts électroniques avec ce formulaire?",
        a: "Oui. Choisissez « Vente de rebuts électroniques » comme service et décrivez la matière et la quantité. Les photos sont utiles. La valeur des rebuts dépend du type de matière, de la catégorie, de la quantité, de la composition et des conditions actuelles du marché.",
      },
      {
        q: "Pourquoi joindre des photos ou une liste d’inventaire?",
        a: "Elles nous aident à confirmer ce que nous pouvons accepter, à prévoir le bon véhicule ou le bon mode d’expédition et à préparer une soumission juste. Les pièces jointes sont facultatives.",
      },
    ],
  },
};
