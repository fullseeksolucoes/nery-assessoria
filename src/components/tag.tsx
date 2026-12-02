import { Heart } from "lucide-react";

type TagVariant = "primary" | "secondary" | "hearth";

interface TagProps {
  children: React.ReactNode;
  variant?: TagVariant;
}

export default function Tag({ children, variant = "primary" }: TagProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-(--radius-control) bg-wash px-3 py-1 text-sm font-semibold text-brand-deep">
      {variant === "hearth" && (
        <Heart className="size-3.5" aria-hidden="true" />
      )}
      {children}
    </span>
  );
}
