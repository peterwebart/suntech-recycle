import Image from "next/image";
import Link from "next/link";

/**
 * The original SunTech logo, supplied by the client
 * (public/brand/suntech-logo-original.jpg). The served PNG is the same artwork
 * with the white background made transparent and the empty margin trimmed —
 * proportions and colours are untouched. Do not redraw or recolour it.
 */
export const LOGO = { src: "/brand/suntech-logo.png", width: 1290, height: 735 } as const;

export function Logo({
  href = "/",
  label,
  className = "",
  height = 52,
  onClick,
  priority = false,
}: {
  href?: string;
  /** Accessible name, e.g. "Suntech Recycle, home". */
  label: string;
  className?: string;
  height?: number;
  onClick?: () => void;
  priority?: boolean;
}) {
  const width = Math.round((LOGO.width / LOGO.height) * height);
  return (
    <Link href={href} aria-label={label} onClick={onClick} className={`shrink-0 ${className || "inline-flex"}`}>
      <Image
        src={LOGO.src}
        alt=""
        width={width}
        height={height}
        priority={priority}
        sizes={`${width}px`}
        style={{ width, height }}
      />
    </Link>
  );
}
