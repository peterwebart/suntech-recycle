import type { Access, FieldAccess } from "payload";

/** Signed-in admin users only. The public site reads through the Local API. */
export const signedIn: Access = ({ req }) => Boolean(req.user);
export const signedInField: FieldAccess = ({ req }) => Boolean(req.user);
export const nobody: Access = () => false;
