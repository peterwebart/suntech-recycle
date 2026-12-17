import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import "./globals.css";
import { Logo } from "@/components/layout/Logo";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Page not found | Page introuvable | Suntech Recycle",
  robots: { index: false, follow: true },
};

const COLUMNS = [
  {
    lang: "en-CA",
    title: "We could not find that page",
    body: "The page may have moved. These links will help you find what you need.",
    links: [
      { href: "/", label: "Home" },
      { href: "/services", label: "Services" },
      { href: "/materials", label: "We buy electronic scrap" },
      { href: "/locations", label: "Service areas" },
      { href: "/collection", label: "Request a collection" },
    ],
  },
  {
    lang: "fr-CA",
    title: "Nous n’avons pas trouvé cette page",
    body: "La page a peut-être été déplacée. Ces liens vous aideront à trouver ce que vous cherchez.",
    links: [
      { href: "/fr", label: "Accueil" },
      { href: "/fr/services", label: "Services" },
      { href: "/fr/matieres", label: "Nous achetons vos rebuts électroniques" },
      { href: "/fr/emplacements", label: "Régions desservies" },
      { href: "/fr/collecte", label: "Demander une collecte" },
    ],
  },
];

export default function GlobalNotFound() {
  return (
    <html lang="en-CA">
      <body>
        <header className="border-b border-line bg-paper">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
            <Logo href="/" label="Suntech Recycle" height={52} />
            <a href={`tel:${site.phone.tel}`} className="text-[15px] font-semibold text-ink hover:text-green">
              {site.phone.display}
            </a>
          </div>
        </header>
        <main className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:px-10 lg:py-24">
          {COLUMNS.map((c, i) => {
            const Heading = i === 0 ? "h1" : "h2";
            return (
            <section key={c.lang} lang={c.lang}>
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-green">404</p>
              <Heading className="mt-3 text-[clamp(28px,3.6vw,40px)] leading-[1.15]">{c.title}</Heading>
              <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{c.body}</p>
              <ul className="mt-8 border-t border-line">
                {c.links.map((l) => (
                  <li key={l.href} className="border-b border-line">
                    <Link href={l.href} className="block py-3 text-[16px] font-semibold text-ink hover:text-green">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
