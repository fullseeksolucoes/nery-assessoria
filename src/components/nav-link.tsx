"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isCurrent = pathname === href;

  return (
    <Link
      draggable={false}
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      className="text-sm font-medium text-ink-soft hover:text-brand aria-[current=page]:text-brand aria-[current=page]:font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand rounded-sm"
    >
      {children}
    </Link>
  );
}
