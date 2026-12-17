import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";

type Variant = "primary" | "secondary" | "light" | "outline-light";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-green text-white border-green hover:bg-green-dark hover:border-green-dark",
  secondary: "bg-paper text-ink border-ink/80 hover:border-ink hover:bg-surface",
  light: "bg-white text-ink border-white hover:bg-surface",
  "outline-light": "bg-transparent text-white border-white/60 hover:border-white hover:bg-white/10",
};

const SIZES: Record<Size, string> = {
  md: "px-5 py-3 text-[15px]",
  lg: "px-6 py-3.5 text-[16px]",
};

const base =
  "inline-flex max-w-full items-center justify-center gap-2 rounded-sm border text-center font-semibold leading-snug transition-colors duration-150";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  className?: string;
};

function Inner({ children, icon }: { children: ReactNode; icon?: IconName }) {
  return (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} className="shrink-0" />}
    </>
  );
}

type ButtonLinkProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  prefetch?: boolean;
  "aria-label"?: string;
  /** Analytics label pushed as a cta_click event (see components/analytics). */
  track?: string;
  onClick?: () => void;
};

/** Link styled as a button. Uses Next <Link> internally, <a> for tel:/mailto:/external. */
export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  className = "",
  target,
  rel,
  prefetch,
  track,
  onClick,
  ...aria
}: ButtonLinkProps) {
  const cls = `${base} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
  const external =
    href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
  const data = track ? { "data-track": track } : {};
  if (external) {
    return (
      <a href={href} target={target} rel={rel} className={cls} onClick={onClick} {...data} {...aria}>
        <Inner icon={icon}>{children}</Inner>
      </a>
    );
  }
  return (
    <Link href={href} prefetch={prefetch} className={cls} onClick={onClick} {...data} {...aria}>
      <Inner icon={icon}>{children}</Inner>
    </Link>
  );
}

/** Native <button> with the same styling. */
export function ButtonAction({
  children,
  variant = "primary",
  size = "md",
  icon,
  className = "",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `${base} ${VARIANTS[variant]} ${SIZES[size]} disabled:cursor-not-allowed disabled:opacity-60 ${className}`;
  return (
    <button className={cls} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}

/** Inline text link with a trailing arrow. */
export function ArrowLink({
  href,
  children,
  className = "",
  onDark = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline ${onDark ? "text-lime" : "text-green hover:text-green-dark"} ${className}`}
    >
      {children}
      <Icon name="arrow-right" size={16} className="shrink-0" />
    </Link>
  );
}
