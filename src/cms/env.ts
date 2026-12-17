/**
 * The CMS is optional: without DATABASE_URI and PAYLOAD_SECRET the site runs
 * entirely on its built-in content, the admin shows a setup notice and form
 * submissions are emailed but not stored.
 */
export const cmsConfigured = () => Boolean(process.env.DATABASE_URI && process.env.PAYLOAD_SECRET);

/** True while `next build` is prerendering pages: never touch the database then. */
export const isBuildPhase = () => process.env.NEXT_PHASE === "phase-production-build";

export const cmsReadable = () => cmsConfigured() && !isBuildPhase();
