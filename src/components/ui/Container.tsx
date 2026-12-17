import type { ElementType, ReactNode } from "react";

/** Centred content column with responsive horizontal padding. */
export function Container({
  children,
  className = "",
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  /** Reading-width column for long-form copy. */
  narrow?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full ${narrow ? "max-w-[860px]" : "max-w-[1200px]"} px-5 sm:px-8 lg:px-10 ${className}`}
    >
      {children}
    </div>
  );
}

type SectionTone = "paper" | "surface" | "tint" | "charcoal";

const TONES: Record<SectionTone, string> = {
  paper: "bg-paper text-ink",
  surface: "bg-surface text-ink",
  tint: "bg-green-tint text-ink",
  charcoal: "bg-charcoal text-white",
};

/** Vertical-rhythm section wrapper. */
export function Section({
  children,
  tone = "paper",
  className = "",
  id,
  as: Tag = "section",
  bordered = false,
  "aria-labelledby": labelledBy,
}: {
  children: ReactNode;
  tone?: SectionTone;
  className?: string;
  id?: string;
  as?: ElementType;
  /** Hairline divider on top, for consecutive sections of the same tone. */
  bordered?: boolean;
  "aria-labelledby"?: string;
}) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={`py-14 sm:py-16 lg:py-20 ${TONES[tone]} ${bordered ? "border-t border-line" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Small uppercase label used sparingly above key headings. */
export function Eyebrow({
  children,
  className = "",
  onDark = false,
}: {
  children: ReactNode;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <p
      className={`text-[13px] font-semibold uppercase tracking-[0.08em] ${onDark ? "text-lime" : "text-green"} ${className}`}
    >
      {children}
    </p>
  );
}

/** Standard section heading block: optional eyebrow, H2 and intro. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  className = "",
  onDark = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  id?: string;
  className?: string;
  onDark?: boolean;
  as?: "h2" | "h3";
}) {
  return (
    <div className={`max-w-[68ch] ${className}`}>
      {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
      <Tag
        id={id}
        className={`${eyebrow ? "mt-3" : ""} ${Tag === "h2" ? "text-[clamp(26px,3.2vw,36px)]" : "text-[22px]"} ${onDark ? "text-white" : ""}`}
      >
        {title}
      </Tag>
      {intro && (
        <div className={`mt-4 text-[17.5px] leading-relaxed ${onDark ? "text-white/80" : "text-ink-2"}`}>
          {intro}
        </div>
      )}
    </div>
  );
}
