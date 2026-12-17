/**
 * Payload CMS: the admin at /admin for form submissions, FAQs, guides and the
 * wording of every page. Requires DATABASE_URI (PostgreSQL) and
 * PAYLOAD_SECRET; without them the site runs on its built-in content.
 */
import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { Users } from "./cms/collections/Users";
import { Submissions } from "./cms/collections/Submissions";
import { Faqs } from "./cms/collections/Faqs";
import { Guides } from "./cms/collections/Guides";
import { catalogueCollections, pageGlobals, Certificates, CmsState } from "./cms/collections/catalogue";
import { seedCms } from "./cms/seed";
import { migrations } from "./migrations";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || "not-configured",
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || "",
  telemetry: false,
  graphQL: { disable: true },
  admin: {
    user: Users.slug,
    // Built-in avatar: no request to Gravatar with the user's email hash.
    avatar: "default",
    importMap: { baseDir: dirname },
    meta: {
      titleSuffix: " | Suntech Recycle admin",
      icons: [{ rel: "icon", type: "image/png", url: "/icon-192.png" }],
      robots: "noindex, nofollow",
    },
    components: {
      graphics: { Logo: "/cms/admin/Logo#Logo", Icon: "/cms/admin/Icon#Icon" },
    },
  },
  collections: [Submissions, Faqs, Guides, ...catalogueCollections, Users],
  globals: [...pageGlobals, Certificates, CmsState],
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI },
    migrationDir: path.resolve(dirname, "migrations"),
    prodMigrations: migrations,
  }),
  typescript: { autoGenerate: false, outputFile: path.resolve(dirname, "payload-types.ts") },
  onInit: async (payload) => {
    try {
      await seedCms(payload);
    } catch (err) {
      payload.logger.error({ err }, "[cms] seeding failed; the site keeps using its built-in content");
    }
  },
});
