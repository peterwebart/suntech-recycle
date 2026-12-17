/**
 * Small Markdown subset for FAQ answers and guides, rendered on the server:
 * "## " / "### " headings, paragraphs, "- " and "1. " lists, simple tables,
 * **bold** and [links](/english-path). Internal links are written with the
 * English path and translated for the current language.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { lp, type Locale } from "@/i18n/config";

const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export function InlineText({ text, locale }: { text: string; locale: Locale }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      const href = m[2];
      out.push(
        href.startsWith("/") ? (
          <Link key={m.index} href={lp(locale, href)} className="font-medium text-green underline underline-offset-2 hover:text-green-dark">
            {m[1]}
          </Link>
        ) : (
          <a key={m.index} href={href} rel="noopener noreferrer" target="_blank" className="font-medium text-green underline underline-offset-2 hover:text-green-dark">
            {m[1]}
          </a>
        ),
      );
    } else {
      out.push(<strong key={m.index}>{m[3]}</strong>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** Plain text for structured data and meta descriptions. */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

type Block =
  | { kind: "h2" | "h3" | "p"; text: string }
  | { kind: "ul" | "ol"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] };

function parse(source: string): Block[] {
  const blocks: Block[] = [];
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  let i = 0;
  const cells = (line: string) =>
    line
      .trim()
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.trim());
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      blocks.push({ kind: "h3", text: line.slice(4).trim() });
      i++;
    } else if (line.startsWith("## ")) {
      blocks.push({ kind: "h2", text: line.slice(3).trim() });
      i++;
    } else if (/^\s*- /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*- /.test(lines[i])) items.push(lines[i++].replace(/^\s*- /, "").trim());
      blocks.push({ kind: "ul", items });
    } else if (/^\s*\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+\. /, "").trim());
      blocks.push({ kind: "ol", items });
    } else if (line.trim().startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const r = cells(lines[i++]);
        if (!r.every((c) => /^:?-{3,}:?$/.test(c))) rows.push(r);
      }
      const [head = [], ...body] = rows;
      blocks.push({ kind: "table", head, rows: body });
    } else {
      const para: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{2,3} |\s*- |\s*\d+\. |\s*\|)/.test(lines[i])
      ) {
        para.push(lines[i++].trim());
      }
      blocks.push({ kind: "p", text: para.join(" ") });
    }
  }
  return blocks;
}

/** Heading ids for an on-page table of contents. */
export function headingId(text: string): string {
  return plainText(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function markdownHeadings(source: string): { id: string; text: string }[] {
  return parse(source)
    .filter((b): b is { kind: "h2"; text: string } => b.kind === "h2")
    .map((b) => ({ id: headingId(b.text), text: plainText(b.text) }));
}

export function Markdown({ source, locale }: { source: string; locale: Locale }) {
  return (
    <div className="guide-body">
      {parse(source).map((b, i) => {
        switch (b.kind) {
          case "h2":
            return (
              <h2 key={i} id={headingId(b.text)} className="mt-12 scroll-mt-28 text-[clamp(22px,2.4vw,28px)] first:mt-0">
                <InlineText text={b.text} locale={locale} />
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mt-8 text-[19px] font-semibold">
                <InlineText text={b.text} locale={locale} />
              </h3>
            );
          case "ul":
          case "ol": {
            const Tag = b.kind;
            return (
              <Tag key={i} className={`mt-4 space-y-2 pl-6 text-[17px] leading-relaxed text-ink-2 ${b.kind === "ul" ? "list-disc" : "list-decimal"}`}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <InlineText text={it} locale={locale} />
                  </li>
                ))}
              </Tag>
            );
          }
          case "table":
            return (
              <div key={i} className="mt-6 overflow-x-auto">
                <table className="w-full border-collapse text-left text-[16px]">
                  <thead>
                    <tr>
                      {b.head.map((h, j) => (
                        <th key={j} scope="col" className="border-b-2 border-line px-3 py-2 font-semibold text-ink">
                          <InlineText text={h} locale={locale} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) => (
                          <td key={k} className="border-b border-line px-3 py-2 align-top text-ink-2">
                            <InlineText text={c} locale={locale} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return (
              <p key={i} className="mt-4 text-[17px] leading-relaxed text-ink-2">
                <InlineText text={b.text} locale={locale} />
              </p>
            );
        }
      })}
    </div>
  );
}
