import { APIError, type CollectionConfig } from "payload";
import { signedIn } from "../access";

/**
 * Admin users. There is no public sign-up and no "create first user" screen:
 * the first account is created from PAYLOAD_ADMIN_EMAIL / PAYLOAD_ADMIN_PASSWORD
 * on startup (see src/cms/seed.ts), and further accounts by a signed-in admin.
 */
export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Admin user", plural: "Admin users" },
  auth: {
    tokenExpiration: 60 * 60 * 8,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    cookies: { sameSite: "Lax", secure: process.env.NODE_ENV === "production" },
  },
  admin: {
    useAsTitle: "email",
    defaultColumns: ["name", "email", "updatedAt"],
    group: "Settings",
  },
  access: {
    read: signedIn,
    create: signedIn,
    update: signedIn,
    delete: signedIn,
  },
  hooks: {
    beforeChange: [
      ({ operation, req, context }) => {
        // Blocks the public first-user registration endpoint.
        if (operation === "create" && !req.user && !context?.seeding) {
          throw new APIError("Accounts can only be created by a signed-in administrator.", 403);
        }
      },
    ],
  },
  fields: [{ name: "name", type: "text" }],
};
