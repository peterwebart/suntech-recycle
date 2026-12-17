import Image from "next/image";
import { getMedia } from "@/content/media";
import type { Locale } from "@/i18n/config";

/**
 * Renders a genuine photo from the media library. Returns null when the item
 * is missing or withdrawn, so layouts must read well without it.
 */
export function Photo({
  mediaKey,
  locale,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  caption = false,
  className = "",
  aspect,
}: {
  mediaKey: string;
  locale: Locale;
  sizes?: string;
  priority?: boolean;
  caption?: boolean;
  className?: string;
  /** Crop to a fixed aspect ratio, e.g. "4/3". Defaults to the photo's own. */
  aspect?: string;
}) {
  const m = getMedia(mediaKey);
  if (!m) return null;
  const img = aspect ? (
    <div className="relative w-full overflow-hidden rounded-md bg-surface" style={{ aspectRatio: aspect }}>
      <Image src={m.src} alt={m.alt[locale]} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  ) : (
    <Image
      src={m.src}
      alt={m.alt[locale]}
      width={m.width}
      height={m.height}
      sizes={sizes}
      priority={priority}
      className="h-auto w-full rounded-md bg-surface"
    />
  );
  return (
    <figure className={className}>
      {img}
      {caption && <figcaption className="mt-2.5 text-[14px] text-muted">{m.caption[locale]}</figcaption>}
    </figure>
  );
}
