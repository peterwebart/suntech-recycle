import type { CollectionConfig, GlobalConfig } from "payload";
import { nobody, signedIn } from "../access";
import { refreshAfterChange, refreshAfterDelete, refreshAfterGlobalChange } from "../hooks";
import {
  CATALOGUE,
  PAGES,
  CERT_KEYS,
  catalogueSamples,
  certCopySamples,
  certDetailFields,
  copyTabs,
} from "../content";

/** Service, material, industry, city and region pages: editable wording, fixed set of pages. */
export const catalogueCollections: CollectionConfig[] = CATALOGUE.map((def) => ({
  slug: def.slug,
  labels: def.labels,
  admin: {
    useAsTitle: "title",
    group: "Pages",
    defaultColumns: ["title", "slug", "updatedAt"],
    description: def.description,
    pagination: { defaultLimit: 50 },
  },
  defaultSort: "title",
  access: { read: signedIn, create: nobody, update: signedIn, delete: nobody },
  hooks: { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
  fields: [
    { name: "title", type: "text", admin: { readOnly: true } },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { readOnly: true, position: "sidebar", description: `Page address: /${def.section}/<slug>` },
    },
    copyTabs(catalogueSamples(def)),
  ],
}));

/** One global per site page (homepage, about, contact…). */
export const pageGlobals: GlobalConfig[] = PAGES.map((p) => ({
  slug: p.slug,
  label: p.label,
  admin: { group: "Pages", description: p.description },
  access: { read: signedIn, update: signedIn },
  hooks: { afterChange: [refreshAfterGlobalChange] },
  fields: [copyTabs([p.seed.en, p.seed.fr])],
}));

/** Certificate details, filled in from the actual certificates. */
export const Certificates: GlobalConfig = {
  slug: "certificates",
  label: "Certificates",
  admin: {
    group: "Pages",
    description:
      "Copy certificate details exactly from the certificates. Empty fields are not shown on the site. Never estimate a date, scope or appendix.",
  },
  access: { read: signedIn, update: signedIn },
  hooks: { afterChange: [refreshAfterGlobalChange] },
  fields: CERT_KEYS.map((key) => ({
    name: key,
    label: key === "r2v3" ? "SERI R2v3" : key === "iso14001" ? "ISO 14001" : "ISO 45001",
    type: "group" as const,
    fields: [
      { name: "details", label: "Certificate details", type: "group" as const, fields: structuredClone(certDetailFields) },
      copyTabs(certCopySamples(), []),
    ],
  })),
};

/** Internal bookkeeping for the first-run seed. */
export const CmsState: GlobalConfig = {
  slug: "cms-state",
  admin: { hidden: true },
  access: { read: signedIn, update: nobody },
  fields: [{ name: "seeded", type: "json" }],
};
