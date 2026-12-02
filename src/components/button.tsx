import Link from "next/link";
import { Loader2 } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "light";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  /** Use em fundos escuros (brand-deep): o primário vira âmbar. */
  onDark?: boolean;
  size?: "sm" | "md";
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  ariaLabel?: string;
  /** Origem do clique, enviada no evento whatsapp_click (ex.: "hero"). */
  origin?: string;
  /** Modo botão (sem href). */
  type?: "button" | "submit";
  disabled?: boolean;
  loading?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap " +
  "transition duration-150 ease-out motion-reduce:transition-none active:scale-[0.98] motion-reduce:active:scale-100 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer " +
  "aria-disabled:opacity-50 aria-disabled:pointer-events-none disabled:opacity-50 disabled:pointer-events-none";

const sizes = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-12 px-6 text-base",
} as const;

function styles(variant: ButtonVariant, onDark: boolean) {
  const v = variant === "outline" ? "secondary" : variant;
  if (v === "light")
    return "bg-white text-brand hover:bg-wash focus-visible:outline-white";
  if (v === "primary")
    return onDark
      ? "bg-marker text-ink hover:brightness-95 focus-visible:outline-white"
      : "bg-brand text-white hover:bg-brand-deep focus-visible:outline-brand";
  if (v === "secondary")
    return onDark
      ? "border border-white/50 text-paper hover:bg-white/10 focus-visible:outline-white"
      : "border border-line-strong text-ink hover:bg-white focus-visible:outline-brand";
  return onDark
    ? "text-paper underline-offset-4 hover:underline focus-visible:outline-white"
    : "text-brand underline-offset-4 hover:underline focus-visible:outline-brand";
}

export default function Button({
  children,
  variant = "primary",
  onDark = false,
  size = "md",
  href,
  target,
  rel,
  className = "",
  ariaLabel,
  origin,
  type = "button",
  disabled,
  loading,
  onClick,
}: ButtonProps) {
  const pad = variant === "ghost" ? "min-h-10 text-base" : sizes[size];
  const cls = `${base} ${pad} ${styles(variant, onDark)} ${className}`;
  const inactive = disabled || loading;

  if (href) {
    const external = /^https?:\/\//.test(href);
    const props = {
      className: cls,
      "aria-label": ariaLabel,
      "aria-disabled": inactive || undefined,
      "data-origin": origin,
      onClick,
    };
    return external ? (
      <a
        href={href}
        target={target ?? "_blank"}
        rel={rel ?? "noopener noreferrer"}
        {...props}
      >
        {children}
      </a>
    ) : (
      <Link href={href} target={target} rel={rel} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={cls}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      disabled={inactive}
      onClick={onClick}
    >
      {loading && <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
