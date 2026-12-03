import * as React from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/profile", label: "Profile" },
  { href: "/projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function NavigationMenu() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <nav aria-label="Primary navigation" className="mx-auto max-w-2xl rounded-2xl border border-border bg-card shadow-sm md:rounded-full">
        <div className="flex items-center justify-between px-5 py-3 md:justify-center">
          <a href="/" className="font-semibold tracking-wide text-foreground md:hidden">Kagnana ITH</a>
          <button type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="rounded-md p-2 text-foreground md:hidden">
            {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
          <div className="hidden items-center gap-2 md:flex">
            {links.map((link) => <a key={link.href} href={link.href} className="rounded-full px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary">{link.label}</a>)}
          </div>
        </div>
        <div id="mobile-navigation" hidden={!open} className="border-t border-border px-3 pb-3 pt-2 md:hidden">
          {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-secondary">{link.label}</a>)}
        </div>
      </nav>
    </header>
  );
}
