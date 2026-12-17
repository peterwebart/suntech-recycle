import type { CollectionConfig, Field } from "payload";
import { signedIn, signedInField } from "../access";
import { refreshAfterChange, refreshAfterDelete } from "../hooks";
import {
  placementOptions,
  categoryOptions,
  INTENT_OPTIONS,
  STATUS_OPTIONS,
  VERIFICATION_OPTIONS,
} from "../content";

const languageFields = (lang: "en" | "fr"): Field[] => [
  { name: "q", label: lang === "en" ? "Question" : "Question (français)", type: "text", required: true },
  {
    name: "a",
    label: lang === "en" ? "Answer" : "Réponse",
    type: "textarea",
    required: true,
    admin: {
      rows: 6,
      description:
        "Start with the direct answer. Links: [anchor text](/english-path), e.g. [scrap RAM](/materials/scrap-ram). French links use the English path too; it is translated automatically.",
    },
  },
  { name: "primary", label: "Primary keyword", type: "text" },
  {
    name: "secondary",
    label: "Secondary keywords",
    type: "array",
    labels: { singular: "Keyword", plural: "Keywords" },
    fields: [{ name: "value", label: "Keyword", type: "text", required: true }],
  },
];

/**
 * Every FAQ on the site. "Placement" is the page that answers the question;
 * the FAQ pages link to answers placed on other pages instead of repeating
 * them. Only FAQs that are Published AND Verified appear on the site.
 */
export const Faqs: CollectionConfig = {
  slug: "faqs",
  labels: { singular: "FAQ", plural: "FAQs" },
  admin: {
    useAsTitle: "question",
    group: "Content",
    defaultColumns: ["question", "placement", "category", "status", "verification", "updatedAt"],
    listSearchableFields: ["question", "key"],
    description:
      "Only FAQs that are Published and Verified appear on the website. Drafted answers marked “Needs business confirmation” stay hidden until someone at Suntech confirms them.",
  },
  defaultSort: "order",
  access: { read: signedIn, create: signedIn, update: signedIn, delete: signedIn },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data;
        if (!data.key) data.key = `faq-${Date.now().toString(36)}`;
        data.question = data.en?.q ?? data.question;
        return data;
      },
    ],
    afterChange: [refreshAfterChange],
    afterDelete: [refreshAfterDelete],
  },
  fields: [
    { name: "question", type: "text", admin: { hidden: true } },
    { name: "key", type: "text", unique: true, index: true, admin: { position: "sidebar", readOnly: true, description: "Stable ID, also the anchor on the page." } },
    { name: "placement", type: "select", required: true, options: placementOptions(), admin: { position: "sidebar" } },
    { name: "category", type: "select", required: true, options: categoryOptions(), admin: { position: "sidebar" } },
    { name: "order", type: "number", defaultValue: 500, admin: { position: "sidebar", description: "Lower numbers appear first." } },
    { name: "status", type: "select", required: true, defaultValue: "draft", options: STATUS_OPTIONS, admin: { position: "sidebar" } },
    {
      name: "verification",
      label: "Business verification",
      type: "select",
      required: true,
      defaultValue: "needs-confirmation",
      options: VERIFICATION_OPTIONS,
      admin: { position: "sidebar" },
    },
    { name: "intent", label: "Search intent", type: "select", options: INTENT_OPTIONS, admin: { position: "sidebar" } },
    { name: "lastReviewed", label: "Last reviewed", type: "date", admin: { position: "sidebar", date: { pickerAppearance: "dayOnly" } } },
    { name: "bank", label: "Question bank numbers", type: "text", admin: { position: "sidebar", readOnly: true } },
    {
      type: "tabs",
      tabs: [
        { name: "en", label: "English", fields: languageFields("en") },
        { name: "fr", label: "Français (Québec)", fields: languageFields("fr") },
      ],
    },
    {
      name: "related",
      label: "Related pages",
      type: "array",
      fields: [{ name: "value", label: "Path", type: "text", required: true }],
    },
    {
      name: "notes",
      label: "Internal notes (never shown on the site)",
      type: "textarea",
      access: { read: signedInField },
    },
  ],
};
