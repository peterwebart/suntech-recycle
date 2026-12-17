/**
 * Single source of truth for company / NAP (name, address, phone) details.
 * Values here appear in the header, footer, contact page, emails and
 * structured data. Do not add a legal entity name, extra locations or social
 * profiles until Suntech confirms them.
 */

export const site = {
  name: "Suntech Recycle",
  /** Displayed in the copyright line. Replace with the legal entity name once confirmed. */
  legalName: "Suntech Recycle",
  // Used as a fallback; the canonical value comes from NEXT_PUBLIC_SITE_URL.
  url: "https://suntechrecycle.com",
  email: "nick@suntechrecycle.com",
  phone: {
    display: "(514) 808-4061",
    displayFr: "514 808-4061",
    tel: "+15148084061",
  },
  address: {
    street: "2193 Rue de la Métropole",
    locality: "Longueuil",
    region: "QC",
    regionName: "Quebec",
    postalCode: "J4G 1S5",
    country: "CA",
    countryName: "Canada",
  },
  // Approximate coordinates for the Longueuil facility; confirm by geocoding
  // the exact address before relying on the map pin.
  geo: {
    lat: 45.5283,
    lng: -73.469,
  },
  /** Opening hours (facility). Weekends closed. */
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
  /** Verified social profiles only (none confirmed yet). */
  sameAs: [] as string[],
} as const;

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`;

/** Address formatted for the page language (Canadian French uses its own order and punctuation). */
export function formatAddress(locale: "en" | "fr"): string {
  return locale === "fr"
    ? "2193, rue de la Métropole, Longueuil (Québec) J4G 1S5"
    : fullAddress;
}
