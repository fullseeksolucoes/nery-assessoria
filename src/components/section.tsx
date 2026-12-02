import Container from "./container";
import Reveal from "./reveal";

type Tone = "paper" | "wash" | "deep" | "white";
type Size = "sm" | "md" | "lg";

const tones: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  white: "bg-white text-ink",
  wash: "bg-wash text-ink",
  deep: "bg-brand-deep text-paper",
};

// 48/72/96 no mobile, 64/96/144 no desktop
const sizes: Record<Size, string> = {
  sm: "py-12 md:py-16",
  md: "py-[4.5rem] md:py-24",
  lg: "py-24 md:py-36",
};

interface SectionProps {
  children: React.ReactNode;
  tone?: Tone;
  size?: Size;
  id?: string;
  labelledBy?: string;
  className?: string;
  /** Entrada ao rolar. Desligue nas aberturas (hero), que têm a própria entrada. */
  reveal?: boolean;
}

export default function Section({
  children,
  tone = "paper",
  size = "md",
  id,
  labelledBy,
  className = "",
  reveal = true,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${tones[tone]} ${sizes[size]} ${className}`}
    >
      <Container>{reveal ? <Reveal>{children}</Reveal> : children}</Container>
    </section>
  );
}
