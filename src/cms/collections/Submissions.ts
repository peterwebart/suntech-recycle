import type { CollectionConfig } from "payload";
import { nobody, signedIn } from "../access";

/**
 * Form submissions from the collection/quote form and the contact form.
 * Stored by the form API routes through the Local API; nobody can create one
 * through the REST API. Attachments are emailed, not stored: only their file
 * names are kept here.
 */
export const Submissions: CollectionConfig = {
  slug: "submissions",
  labels: { singular: "Submission", plural: "Submissions" },
  admin: {
    useAsTitle: "reference",
    group: "Inbox",
    defaultColumns: ["reference", "form", "name", "company", "service", "status", "createdAt"],
    listSearchableFields: ["reference", "name", "email", "company", "phone"],
    description: "Requests sent through the website forms. Each one was also emailed to the team when it arrived.",
  },
  defaultSort: "-createdAt",
  access: {
    read: signedIn,
    create: nobody,
    update: signedIn,
    delete: signedIn,
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "reference", type: "text", required: true, unique: true, index: true, admin: { readOnly: true } },
        {
          name: "form",
          type: "select",
          required: true,
          options: [
            { label: "Collection / quote request", value: "collection" },
            { label: "Contact form", value: "contact" },
          ],
          admin: { readOnly: true },
        },
        {
          name: "status",
          type: "select",
          defaultValue: "new",
          options: [
            { label: "New", value: "new" },
            { label: "In progress", value: "in-progress" },
            { label: "Closed", value: "closed" },
          ],
        },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "name", type: "text", admin: { readOnly: true } },
        { name: "company", type: "text", admin: { readOnly: true } },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "email", type: "email", admin: { readOnly: true } },
        { name: "phone", type: "text", admin: { readOnly: true } },
      ],
    },
    { name: "service", type: "text", admin: { readOnly: true } },
    {
      name: "fields",
      label: "Everything the visitor entered",
      type: "array",
      admin: { readOnly: true },
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", type: "text" },
            { name: "value", type: "textarea" },
          ],
        },
      ],
    },
    {
      name: "attachments",
      label: "Attached files (sent by email)",
      type: "array",
      admin: { readOnly: true },
      fields: [{ name: "name", type: "text" }],
    },
    { name: "internalNotes", label: "Internal notes", type: "textarea" },
    {
      name: "locale",
      type: "select",
      options: [
        { label: "English", value: "en" },
        { label: "Français", value: "fr" },
      ],
      admin: { readOnly: true, position: "sidebar" },
    },
    {
      name: "emailStatus",
      label: "Email notification",
      type: "select",
      defaultValue: "pending",
      options: [
        { label: "Sending", value: "pending" },
        { label: "Sent", value: "sent" },
        { label: "Not sent (email not configured)", value: "not-sent" },
        { label: "Failed", value: "failed" },
      ],
      admin: { readOnly: true, position: "sidebar" },
    },
  ],
};
