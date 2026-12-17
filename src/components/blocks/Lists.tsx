import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { Titled } from "@/content/types";

/** Bulleted list with a small check mark; for factual lists, not decoration. */
export function CheckList({ items, columns = 1, className = "" }: { items: string[]; columns?: 1 | 2; className?: string }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${columns === 2 ? "sm:grid-cols-2" : ""} ${className}`}>
      {items.map((it) => (
        <li key={it} className="flex items-start gap-3 text-[16.5px] leading-snug text-ink-2">
          <Icon name="check" size={18} className="mt-0.5 shrink-0 text-green" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps laid out horizontally on large screens. */
export function Steps({ items }: { items: Titled[] }) {
  return (
    <ol className={`grid gap-8 sm:grid-cols-2 ${items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((s, i) => (
        <li key={s.title} className="border-t-2 border-ink pt-4">
          <p className="text-[14px] font-semibold text-green">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-2 text-[18px]">{s.title}</h3>
          <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Two or three column titled points separated by hairlines. */
export function Points({ items, columns = 3 }: { items: Titled[]; columns?: 2 | 3 }) {
  return (
    <div className={`grid gap-x-10 gap-y-8 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((p) => (
        <div key={p.title} className="border-t border-line-strong pt-4">
          <h3 className="text-[18px]">{p.title}</h3>
          <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{p.body}</p>
        </div>
      ))}
    </div>
  );
}

/** Compact list of internal links (related pages). */
export function LinkList({
  title,
  links,
  columns = 2,
}: {
  title: string;
  links: { label: string; href: string; note?: string }[];
  columns?: 1 | 2 | 3;
}) {
  if (!links.length) return null;
  const cols = columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : columns === 2 ? "sm:grid-cols-2" : "";
  return (
    <div>
      <h2 className="text-[22px]">{title}</h2>
      <ul className={`mt-4 grid gap-x-8 border-t border-line ${cols}`}>
        {links.map((l) => (
          <li key={l.href} className="border-b border-line">
            <Link href={l.href} className="group flex items-start justify-between gap-4 py-3.5">
              <span>
                <span className="block text-[16px] font-semibold text-ink group-hover:text-green">{l.label}</span>
                {l.note && <span className="mt-0.5 block text-[14.5px] text-muted">{l.note}</span>}
              </span>
              <Icon name="arrow-right" size={18} className="mt-0.5 shrink-0 text-green" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
