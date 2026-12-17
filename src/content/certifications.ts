/**
 * Certification content: SERI R2v3, ISO 14001, ISO 45001.
 *
 * The section copy is Suntech's own wording (supplied December 2026), lightly
 * edited for punctuation. Certificate details are deliberately null: they must
 * be copied from the actual certificates, never estimated. While a field is
 * null it is simply not displayed. Do not claim specific R2v3 appendices until
 * they are confirmed against the certificate.
 */
import type { CertKey, L } from "@/content/types";

export type CertDetails = {
  certificateNumber: string | null;
  /** Legal entity name exactly as printed on the certificate. */
  legalEntity: string | null;
  scope: L<string> | null;
  facility: string | null;
  issued: string | null;
  validUntil: string | null;
  /** R2v3 only: process appendices listed on the certificate (A–G). */
  r2Appendices?: string[] | null;
};

export type CertCopy = {
  name: string;
  short: string;
  subtitle: string;
  issuer: string | null;
  summary: string;
  body: string[];
  relevanceTitle: string;
  relevance: string[];
};

export type CertEntry = {
  key: CertKey;
  /** Official mark. null = not supplied yet, show text only (never recreate it). */
  mark: { src: string; width: number; height: number; alt: L<string> } | null;
  authorityUrl: string;
  details: CertDetails;
  copy: L<CertCopy>;
};

const EMPTY: CertDetails = {
  certificateNumber: null,
  legalEntity: null,
  scope: null,
  facility: null,
  issued: null,
  validUntil: null,
};

export const CERTIFICATIONS: CertEntry[] = [
  {
    key: "r2v3",
    mark: {
      src: "/certifications/r2v3-mark.png",
      width: 1219,
      height: 1494,
      alt: { en: "SERI R2v3 Certified mark", fr: "Marque de certification SERI R2v3" },
    },
    authorityUrl: "https://sustainableelectronics.org/",
    details: { ...EMPTY, r2Appendices: null },
    copy: {
      en: {
        name: "SERI R2v3",
        short: "R2v3",
        subtitle: "Responsible electronics recycling",
        issuer: null,
        summary:
          "One of the world’s most widely adopted standards for responsible electronics recycling and IT asset disposition (ITAD).",
        body: [
          "Suntech Recycle is certified to the SERI R2v3 Standard, one of the world’s most widely adopted standards for responsible electronics recycling and IT asset disposition (ITAD).",
          "R2v3 establishes rigorous requirements for responsible electronics management, including environmental, health and safety controls, data security, material recovery, downstream accountability and documented processing practices.",
        ],
        relevanceTitle: "What R2v3 covers",
        relevance: [
          "Responsible electronics recycling, with equipment managed according to a documented hierarchy",
          "Data security for every data-bearing device from the moment it is received",
          "An environmental, health and safety management system",
          "Worker health and safety in electronics processing",
          "Material recovery through qualified channels",
          "Downstream accountability: due diligence on the vendors that receive materials",
        ],
      },
      fr: {
        name: "SERI R2v3",
        short: "R2v3",
        subtitle: "Recyclage responsable de l’électronique",
        issuer: null,
        summary:
          "L’une des normes les plus largement adoptées au monde pour le recyclage responsable de l’électronique et la disposition des actifs TI (ITAD).",
        body: [
          "Suntech Recycle est certifiée selon la norme SERI R2v3, l’une des normes les plus largement adoptées au monde pour le recyclage responsable de l’électronique et la disposition des actifs TI (ITAD).",
          "La norme R2v3 établit des exigences rigoureuses pour la gestion responsable de l’électronique, notamment des contrôles en matière d’environnement, de santé et de sécurité, la sécurité des données, la récupération des matières, la responsabilité en aval et des pratiques de traitement documentées.",
        ],
        relevanceTitle: "Ce que couvre la norme R2v3",
        relevance: [
          "Le recyclage responsable de l’électronique, selon une hiérarchie de gestion documentée",
          "La sécurité des données de chaque support dès sa réception",
          "Un système de gestion de l’environnement, de la santé et de la sécurité",
          "La santé et la sécurité des travailleurs qui traitent l’électronique",
          "La récupération des matières par des filières qualifiées",
          "La responsabilité en aval : la vérification diligente des fournisseurs qui reçoivent les matières",
        ],
      },
    },
  },
  {
    key: "iso14001",
    // The official Amtivo ISO 14001 mark has not been supplied yet. Text only
    // until it is; never derive it from the ISO 45001 mark.
    mark: null,
    authorityUrl: "https://www.iso.org/standard/60857.html",
    details: { ...EMPTY },
    copy: {
      en: {
        name: "ISO 14001",
        short: "ISO 14001",
        subtitle: "Environmental management",
        issuer: "Amtivo",
        summary:
          "An independently audited Environmental Management System to manage environmental responsibilities and improve environmental performance.",
        body: [
          "Our ISO 14001 certification demonstrates that Suntech Recycle operates an independently audited Environmental Management System designed to manage environmental responsibilities, improve environmental performance and support responsible resource management.",
        ],
        relevanceTitle: "What ISO 14001 means in practice",
        relevance: [
          "Environmental responsibilities identified and managed systematically",
          "Environmental performance monitored and improved over time",
          "Operational controls for the activities that affect the environment",
          "Continual improvement, verified through regular external audits",
          "Responsible management of resources and recovered materials",
        ],
      },
      fr: {
        name: "ISO 14001",
        short: "ISO 14001",
        subtitle: "Gestion environnementale",
        issuer: "Amtivo",
        summary:
          "Un système de gestion environnementale audité de façon indépendante pour gérer nos responsabilités environnementales et améliorer notre performance.",
        body: [
          "Notre certification ISO 14001 démontre que Suntech Recycle exploite un système de gestion environnementale audité de façon indépendante, conçu pour gérer ses responsabilités environnementales, améliorer sa performance environnementale et soutenir une gestion responsable des ressources.",
        ],
        relevanceTitle: "Ce que signifie ISO 14001 au quotidien",
        relevance: [
          "Des responsabilités environnementales cernées et gérées de façon systématique",
          "Une performance environnementale suivie et améliorée au fil du temps",
          "Des mesures de contrôle opérationnel pour les activités ayant un effet sur l’environnement",
          "Une amélioration continue, vérifiée par des audits externes réguliers",
          "Une gestion responsable des ressources et des matières récupérées",
        ],
      },
    },
  },
  {
    key: "iso45001",
    mark: {
      src: "/certifications/amtivo-iso-45001.png",
      width: 245,
      height: 317,
      alt: {
        en: "Amtivo ISO 45001 Certified, Health and Safety Management mark",
        fr: "Marque Amtivo ISO 45001 Certified, gestion de la santé et de la sécurité",
      },
    },
    authorityUrl: "https://www.iso.org/standard/63787.html",
    details: { ...EMPTY },
    copy: {
      en: {
        name: "ISO 45001",
        short: "ISO 45001",
        subtitle: "Occupational health and safety management",
        issuer: "Amtivo",
        summary:
          "An independently audited Occupational Health and Safety Management System supporting safer working conditions.",
        body: [
          "Our ISO 45001 certification demonstrates our commitment to an independently audited Occupational Health and Safety Management System, supporting safer working conditions, workplace risk management and continual improvement.",
        ],
        relevanceTitle: "What ISO 45001 means in practice",
        relevance: [
          "Workplace hazards and risks identified and controlled",
          "Health and safety of employees built into daily operations",
          "Safer operating procedures for handling and processing equipment",
          "Continual improvement, verified through regular external audits",
        ],
      },
      fr: {
        name: "ISO 45001",
        short: "ISO 45001",
        subtitle: "Gestion de la santé et de la sécurité du travail",
        issuer: "Amtivo",
        summary:
          "Un système de gestion de la santé et de la sécurité du travail audité de façon indépendante, à l’appui de conditions de travail plus sûres.",
        body: [
          "Notre certification ISO 45001 témoigne de notre engagement envers un système de gestion de la santé et de la sécurité du travail audité de façon indépendante, qui favorise des conditions de travail plus sûres, la gestion des risques en milieu de travail et l’amélioration continue.",
        ],
        relevanceTitle: "Ce que signifie ISO 45001 au quotidien",
        relevance: [
          "Des dangers et des risques en milieu de travail cernés et maîtrisés",
          "La santé et la sécurité des employés intégrées aux activités quotidiennes",
          "Des méthodes de travail plus sûres pour la manutention et le traitement de l’équipement",
          "Une amélioration continue, vérifiée par des audits externes réguliers",
        ],
      },
    },
  },
];

export function getCert(key: CertKey): CertEntry {
  const c = CERTIFICATIONS.find((x) => x.key === key);
  if (!c) throw new Error(`Unknown certification ${key}`);
  return c;
}

/** Section-level copy for the homepage block and the certifications page. */
export const CERT_SECTION: L<{
  title: string;
  subtitle: string;
  intro: string;
  closingTitle: string;
  closingLine: string;
  closingBody: string;
  closingLink: string;
}> = {
  en: {
    title: "Certified. Accountable. Responsible.",
    subtitle: "Internationally recognized standards. Independently audited management systems.",
    intro:
      "At Suntech Recycle, responsible electronics recycling goes beyond collecting and processing electronic equipment. Our operations are supported by internationally recognized certification standards that demonstrate our commitment to environmental responsibility, secure electronics management and workplace health and safety.",
    closingTitle: "Three standards. One commitment.",
    closingLine: "Responsible electronics recycling. Environmental stewardship. Safer operations.",
    closingBody:
      "At Suntech Recycle, we believe accountability should be demonstrated through documented processes, independent audits and continuous improvement, not just promises.",
    closingLink: "Learn more about our certifications and responsible recycling practices",
  },
  fr: {
    title: "Certifiés. Transparents. Responsables.",
    subtitle: "Des normes reconnues à l’échelle internationale. Des systèmes de gestion audités de façon indépendante.",
    intro:
      "Chez Suntech Recycle, le recyclage responsable de l’électronique va au-delà de la collecte et du traitement de l’équipement. Nos activités s’appuient sur des normes de certification reconnues à l’échelle internationale, qui témoignent de notre engagement envers la responsabilité environnementale, la gestion sécuritaire de l’électronique et la santé et la sécurité du travail.",
    closingTitle: "Trois normes. Un seul engagement.",
    closingLine: "Recyclage responsable de l’électronique. Gestion environnementale. Activités plus sûres.",
    closingBody:
      "Chez Suntech Recycle, nous croyons que la responsabilité se démontre par des processus documentés, des audits indépendants et l’amélioration continue, et non par de simples promesses.",
    closingLink: "En savoir plus sur nos certifications et nos pratiques de recyclage responsable",
  },
};

/** Certifications page: SEO fields and FAQs. */
export const CERT_PAGE: L<{ seo: { title: string; description: string }; h1: string; faqs: { q: string; a: string }[]; detailsTitle: string; detailsNote: string }> = {
  en: {
    seo: {
      title: "Certifications: SERI R2v3, ISO 14001 & ISO 45001 | Suntech Recycle",
      description:
        "Suntech Recycle is certified to SERI R2v3 for responsible electronics recycling, and to ISO 14001 and ISO 45001 by Amtivo. Learn what each certification covers.",
    },
    h1: "Certified. Accountable. Responsible.",
    detailsTitle: "Certificate details",
    detailsNote:
      "Certificate numbers, scopes and validity dates are published here once they have been confirmed against the certificates. Contact us to request current certificate information for your vendor file.",
    faqs: [
      {
        q: "What is SERI R2v3?",
        a: "R2v3 is the current version of the Responsible Recycling (R2) Standard published by Sustainable Electronics Recycling International (SERI). It sets requirements for responsible electronics recycling and IT asset disposition, including environmental, health and safety controls, data security, material recovery and downstream accountability.",
      },
      {
        q: "Who certified Suntech Recycle to ISO 14001 and ISO 45001?",
        a: "Both certifications were issued by Amtivo, an independent certification body.",
      },
      {
        q: "What is the difference between R2v3 and ISO 14001?",
        a: "R2v3 is specific to electronics recycling and covers topics such as data security, material recovery and downstream vendors. ISO 14001 is a general standard for environmental management systems that applies to organizations in any sector.",
      },
      {
        q: "Does R2v3 cover data security?",
        a: "Yes. Data security is one of the core requirements of R2v3. Data-bearing devices must be controlled from the moment they are received until the data is destroyed.",
      },
      {
        q: "Are these certifications audited?",
        a: "Yes. Certification under each standard requires audits by an independent certification body, with ongoing audits to maintain it.",
      },
      {
        q: "Can I get a copy of your certificates?",
        a: "Yes. Contact us and we will provide current certificate information for your procurement or vendor management file.",
      },
    ],
  },
  fr: {
    seo: {
      title: "Certifications SERI R2v3, ISO 14001 et ISO 45001 | Suntech Recycle",
      description:
        "Suntech Recycle est certifiée SERI R2v3, ainsi qu’ISO 14001 et ISO 45001 par Amtivo. Découvrez ce que couvre chacune de ces certifications.",
    },
    h1: "Certifiés. Transparents. Responsables.",
    detailsTitle: "Détails des certificats",
    detailsNote:
      "Les numéros de certificat, les portées et les dates de validité seront publiés ici une fois confirmés à partir des certificats. Communiquez avec nous pour obtenir les renseignements à jour sur nos certificats pour votre dossier fournisseur.",
    faqs: [
      {
        q: "Qu’est-ce que la norme SERI R2v3?",
        a: "R2v3 est la version actuelle de la norme Responsible Recycling (R2) publiée par Sustainable Electronics Recycling International (SERI). Elle établit des exigences pour le recyclage responsable de l’électronique et la disposition des actifs TI, notamment en matière d’environnement, de santé et de sécurité, de sécurité des données, de récupération des matières et de responsabilité en aval.",
      },
      {
        q: "Qui a certifié Suntech Recycle selon les normes ISO 14001 et ISO 45001?",
        a: "Les deux certifications ont été délivrées par Amtivo, un organisme de certification indépendant.",
      },
      {
        q: "Quelle est la différence entre R2v3 et ISO 14001?",
        a: "La norme R2v3 est propre au recyclage de l’électronique et couvre des sujets comme la sécurité des données, la récupération des matières et les fournisseurs en aval. ISO 14001 est une norme générale sur les systèmes de gestion environnementale, applicable aux organisations de tous les secteurs.",
      },
      {
        q: "La norme R2v3 couvre-t-elle la sécurité des données?",
        a: "Oui. La sécurité des données est l’une des exigences fondamentales de la norme R2v3. Les supports contenant des données doivent être contrôlés dès leur réception jusqu’à la destruction des données.",
      },
      {
        q: "Ces certifications font-elles l’objet d’audits?",
        a: "Oui. La certification selon chacune de ces normes exige des audits par un organisme de certification indépendant, puis des audits périodiques pour la maintenir.",
      },
      {
        q: "Puis-je obtenir une copie de vos certificats?",
        a: "Oui. Communiquez avec nous et nous vous transmettrons les renseignements à jour sur nos certificats pour votre dossier d’approvisionnement ou de gestion des fournisseurs.",
      },
    ],
  },
};
