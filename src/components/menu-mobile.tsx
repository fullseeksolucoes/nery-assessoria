"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./button";
import { WHATSAPP_DEFAULT } from "@/content/site";

const links = [
  { href: "/", label: "Início" },
  { href: "/servicos", label: "Serviços" },
  { href: "/sobre", label: "Sobre" },
  { href: "/depoimentos", label: "Depoimentos" },
  { href: "/contato", label: "Contato" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          className="flex size-11 items-center justify-center rounded-(--radius-control) text-ink transition-colors hover:bg-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          aria-label="Abrir menu de navegação"
        >
          <Menu className="size-6" aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/50" />

        <Dialog.Content
          id="mobile-menu"
          className="fixed right-0 top-0 z-50 flex h-full w-[85%] max-w-sm flex-col bg-paper p-6 shadow-xl"
          aria-describedby="mobile-menu-description"
        >
          <Dialog.Title className="sr-only">Menu de navegação</Dialog.Title>
          <Dialog.Description id="mobile-menu-description" className="sr-only">
            Use os links abaixo para navegar pelo site
          </Dialog.Description>

          <Dialog.Close
            className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-(--radius-control) text-ink transition-colors hover:bg-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            aria-label="Fechar menu de navegação"
          >
            <X className="size-6" aria-hidden="true" />
          </Dialog.Close>

          <nav className="mt-16 flex flex-col" aria-label="Navegação mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={closeMenu}
                className="border-b border-line py-4 text-lg font-semibold text-ink transition-colors hover:text-brand aria-[current=page]:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-3">
            <Button href="/contato" className="w-full" onClick={closeMenu}>
              Solicitar orçamento
            </Button>
            <Button
              href={WHATSAPP_DEFAULT}
              variant="secondary"
              className="w-full"
              origin="menu-mobile"
            >
              Falar no WhatsApp
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
