/**
 * Media library: genuine Suntech photography only.
 *
 * Every item here was supplied by Suntech. AI-generated images were removed in
 * December 2026 and must not be re-added. Items showing identifiable people
 * need the person's consent on file; recipients of donations need the
 * recipient organization's permission. Set `status: "draft"` to withdraw an
 * image everywhere without touching page code.
 *
 * Photos Suntech still needs to supply are listed in docs/IMPLEMENTATION-REPORT.md.
 */
import type { MediaItem } from "@/content/types";

export const MEDIA: MediaItem[] = [
  {
    key: "pallet-collection",
    src: "/images/suntech-pallet-collection.jpg",
    width: 1600,
    height: 900,
    status: "published",
    identifiablePeople: false,
    topics: ["collection", "itad", "logistics"],
    alt: {
      en: "Suntech employee next to a shrink-wrapped pallet of retired computers inside a collection truck",
      fr: "Employé de Suntech à côté d’une palette d’ordinateurs retirés emballée dans un camion de collecte",
    },
    caption: {
      en: "Retired computers palletized and wrapped for collection.",
      fr: "Ordinateurs retirés, mis sur palette et emballés pour la collecte.",
    },
  },
  {
    key: "forklift-loading",
    src: "/images/suntech-forklift-loading.jpg",
    width: 1600,
    height: 900,
    status: "published",
    identifiablePeople: true,
    topics: ["warehouse", "recycling", "material-recovery"],
    alt: {
      en: "Suntech employee operating a forklift in the warehouse",
      fr: "Employé de Suntech aux commandes d’un chariot élévateur dans l’entrepôt",
    },
    caption: {
      en: "Moving palletized equipment in our warehouse.",
      fr: "Déplacement d’équipement sur palettes dans notre entrepôt.",
    },
  },
  {
    key: "team-warehouse",
    src: "/images/suntech-team-warehouse.jpg",
    width: 750,
    height: 421,
    status: "published",
    identifiablePeople: true,
    topics: ["team", "recycling"],
    alt: {
      en: "Three members of the Suntech team standing in the warehouse",
      fr: "Trois membres de l’équipe Suntech dans l’entrepôt",
    },
    caption: {
      en: "Members of the Suntech team in the warehouse.",
      fr: "Des membres de l’équipe Suntech dans l’entrepôt.",
    },
  },
  {
    key: "team-workstation",
    src: "/images/suntech-team-data-wiping.jpg",
    width: 750,
    height: 421,
    status: "published",
    identifiablePeople: true,
    topics: ["team", "data", "itad"],
    alt: {
      en: "Suntech technicians working together at a computer workstation",
      fr: "Techniciens de Suntech travaillant ensemble à un poste informatique",
    },
    caption: {
      en: "Suntech technicians at a workstation.",
      fr: "Des techniciens de Suntech à un poste de travail.",
    },
  },
  {
    key: "community-team",
    src: "/images/suntech-community-team.jpg",
    width: 740,
    height: 428,
    status: "published",
    identifiablePeople: true,
    topics: ["community", "donation", "truck"],
    alt: {
      en: "The Suntech team with representatives of École Saint-Lawrence in front of a Suntech collection truck",
      fr: "L’équipe Suntech avec des représentants de l’École Saint-Lawrence devant un camion de collecte Suntech",
    },
    caption: {
      en: "The Suntech team with representatives of École Saint-Lawrence in Candiac.",
      fr: "L’équipe Suntech avec des représentants de l’École Saint-Lawrence, à Candiac.",
    },
  },
  {
    key: "donation-letter",
    src: "/images/suntech-community-donation.jpg",
    width: 1134,
    height: 1544,
    status: "published",
    identifiablePeople: false,
    topics: ["community", "donation"],
    alt: {
      en: "Thank-you letter from École Saint-Lawrence in Candiac, dated June 22, 2026",
      fr: "Lettre de remerciement de l’École Saint-Lawrence, à Candiac, datée du 22 juin 2026",
    },
    caption: {
      en: "Thank-you letter from École Saint-Lawrence, June 2026.",
      fr: "Lettre de remerciement de l’École Saint-Lawrence, juin 2026.",
    },
  },
];

export function getMedia(key: string): MediaItem | undefined {
  const m = MEDIA.find((x) => x.key === key);
  return m && m.status === "published" ? m : undefined;
}

/** Operations gallery for the homepage (genuine operational photos only). */
export const OPERATIONS_GALLERY = ["pallet-collection", "forklift-loading", "team-warehouse", "team-workstation"];
