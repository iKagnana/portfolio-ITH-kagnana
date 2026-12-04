import * as React from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/profile", label: "Profile" },
  { href: "/projects", label: "Projects" },
  { href: "mailto:ikagnana@gmail.com", label: "Contact" },
];

export function NavigationMenu() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background/95 md:bg-transparent">
      <nav aria-label="Primary navigation" className="mx-auto max-w-6xl md:mt-6 md:w-fit md:rounded-full md:border md:border-border md:bg-card/95 md:px-8 md:shadow-sm">
        <div className="flex items-center justify-between px-4 py-4 md:hidden">
          <a href="/" className="text-lg font-bold tracking-tight text-foreground" aria-label="Kagnana Ith, home">KI<span className="text-primary">.</span></a>
          <button type="button" onClick={() => setIsMobileMenuOpen((open) => !open)} aria-expanded={isMobileMenuOpen} aria-controls="mobile-navigation" aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"} className="rounded-md p-2 text-foreground">
            {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
        <div id="mobile-navigation" className={`${isMobileMenuOpen ? "flex" : "hidden"} flex-col gap-1 border-t border-border bg-card px-4 py-3 md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}>
          {links.map((link) => <a key={link.label} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary md:py-4">{link.label}</a>)}
        </div>
      </nav>
    </header>
  );
}
