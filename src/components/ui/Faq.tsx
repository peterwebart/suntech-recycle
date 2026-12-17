import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { InlineText } from "@/components/ui/Markdown";
import { FaqHashOpener } from "@/components/ui/FaqHashOpener";
import { faqSchema } from "@/lib/seo";
import type { Faq } from "@/content/types";
import type { Locale } from "@/i18n/config";

/**
 * FAQ list built on native <details>, so it works without JavaScript and is
 * keyboard accessible. Emits FAQPage structured data for the visible
 * questions (useful to search engines and AI assistants; Google no longer
 * shows FAQ rich results, so none are promised).
 */
export function FaqList({
  items,
  title,
  locale,
  id = "faq",
  schema = true,
}: {
  items: Faq[];
  title: string;
  locale: Locale;
  id?: string;
  schema?: boolean;
}) {
  if (!items.length) return null;
  return (
    <div>
      {schema && <JsonLd data={faqSchema(items)} />}
      <FaqHashOpener />
      <h2 id={id} className="text-[clamp(24px,2.8vw,32px)]">
        {title}
      </h2>
      <div className="mt-6 border-t border-line">
        {items.map((f) => (
          <details key={f.id ?? f.q} id={f.id} className="group scroll-mt-28 border-b border-line">
            <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-[17px] font-semibold text-ink hover:text-green">
              <h3 className="text-[17px] font-semibold leading-snug text-inherit">{f.q}</h3>
              <Icon
                name="plus"
                size={20}
                className="mt-0.5 shrink-0 text-green transition-transform duration-150 group-open:rotate-45"
              />
            </summary>
            <div className="prose-copy max-w-[72ch] pb-6 text-[16.5px] leading-relaxed text-ink-2">
              <p>
                <InlineText text={f.a} locale={locale} />
              </p>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
