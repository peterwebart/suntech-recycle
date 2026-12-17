/* eslint-disable @next/next/no-img-element -- the admin renders outside the site's image pipeline */
/** Suntech logo on the admin sign-in screen. */
export function Logo() {
  return <img src="/brand/suntech-logo.png" alt="Suntech Recycle" width={240} height={137} style={{ height: "auto", maxWidth: 240 }} />;
}
