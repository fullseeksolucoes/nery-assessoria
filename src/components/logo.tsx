import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  variant?: "normal" | "white";
  size?: "sm" | "md" | "lg";
};

export default function Logo({ size = "md", variant = "normal" }: LogoProps) {
  const sizes = {
    sm: 120,
    md: 160,
    lg: 200,
  };

  const variants = {
    normal: "/logo/logo-horizontal.png",
    white: "/logo/logo-horizontal-white.png",
  };

  return (
    <Link
      draggable={false}
      href="/"
      aria-label="Ir para página inicial - Nery Assessoria Marketing"
      className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <Image
        draggable={false}
        src={variants[variant]}
        alt="Nery Assessoria Marketing"
        width={sizes[size]}
        height={sizes[size] / 4}
        priority
      />
    </Link>
  );
}
