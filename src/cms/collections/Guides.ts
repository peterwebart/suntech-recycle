import type { CollectionConfig, Field } from "payload";
import { signedIn } from "../access";
import { refreshAfterChange, refreshAfterDelete } from "../hooks";
import { categoryOptions, INTENT_OPTIONS, STATUS_OPTIONS, VERIFICATION_OPTIONS } from "../content";

const languageFields: Field[] = [
  { name: "title", type: "text", required: true },
  { name: "summary", type: "textarea", required: true, admin: { rows: 3 } },
  {
    name: "body",
    type: "textarea",
    required: true,
    admin: {
      rows: 24,
      description:
        "Formatting: “## ” and “### ” start headings, “- ” and “1. ” start list items, **bold**, [links](/english-path). Leave a blank line between paragraphs.",
    },
  },
  {
    name: "seo",
    label: "Search engine listing",
    type: "group",
    fields: [
      { name: "title", label: "Meta title", type: "text", required: true, admin: { description: "Aim for 60 characters or fewer." } },
      { name: "description", label: "Meta description", type: "textarea", required: true, admin: { description: "Aim for 155 characters or fewer." } },
    ],
  },
  {
    name: "keywords",
    label: "Keyword plan (internal)",
    type: "group",
    fields: [
      { name: "primary", label: "Primary keyword", type: "text" },
      { name: "secondary", label: "Secondary keywords", type: "array", fields: [{ name: "value", type: "text", required: true }] },
      { name: "intent", label: "Search intent", type: "select", options: INTENT_OPTIONS },
    ],
  },
];

/** Guides at /guides/<slug> and /fr/guides/<French slug>. */
export const Guides: CollectionConfig = {
  slug: "guides",
  labels: { singular: "Guide", plural: "Guides" },
  admin: {
    useAsTitle: "title",
    group: "Content",
    defaultColumns: ["title", "slug", "status", "verification", "updatedAt"],
    description: "Only guides that are Published and Verified appear on the website.",
  },
  access: { read: signedIn, create: signedIn, update: signedIn, delete: signedIn },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data) data.title = data.en?.title ?? data.title;
        return data;
      },
    ],
    afterChange: [refreshAfterChange],
    afterDelete: [refreshAfterDelete],
  },
  fields: [
    { name: "title", type: "text", admin: { hidden: true } },
    {
      name: "slug",
      label: "English URL slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { position: "sidebar", description: "Lowercase words separated by hyphens. Changing it changes the page address." },
    },
    { name: "frSlug", label: "French URL slug", type: "text", required: true, unique: true, admin: { position: "sidebar" } },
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
    { name: "category", type: "select", options: categoryOptions(), admin: { position: "sidebar" } },
    { name: "publishedOn", label: "Published on", type: "date", admin: { position: "sidebar", date: { pickerAppearance: "dayOnly" } } },
    { name: "lastReviewed", label: "Last reviewed", type: "date", admin: { position: "sidebar", date: { pickerAppearance: "dayOnly" } } },
    {
      type: "tabs",
      tabs: [
        { name: "en", label: "English", fields: structuredClone(languageFields) },
        { name: "fr", label: "Français (Québec)", fields: structuredClone(languageFields) },
      ],
    },
    { name: "related", label: "Related pages", type: "array", fields: [{ name: "value", label: "Path", type: "text", required: true }] },
  ],
};
