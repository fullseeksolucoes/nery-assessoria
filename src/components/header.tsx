import Logo from "./logo";
import { MobileMenu } from "./menu-mobile";
import Button from "./button";
import NavLink from "./nav-link";

export const navItems = [
  { href: "/servicos", label: "Serviços" },
  { href: "/sobre", label: "Sobre" },
  { href: "/depoimentos", label: "Depoimentos" },
  { href: "/contato", label: "Contato" },
] as const;

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-paper">
      <nav
        className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8 md:h-20"
        aria-label="Navegação principal"
      >
        <Logo size="lg" />
        <ul className="hidden list-none items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <NavLink href={item.href}>{item.label}</NavLink>
            </li>
          ))}
          <li>
            <Button href="/contato" size="sm">
              Solicitar orçamento
            </Button>
          </li>
        </ul>
        <div className="flex items-center lg:hidden">
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
