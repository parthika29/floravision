import { useState } from "react";
import { Search, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";

const links = [
  { label: "Home", href: "#" },
  { label: "Plants Type", href: "#", hasDropdown: true },
  { label: "More", href: "#" },
  { label: "Contact", href: "#" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex items-center justify-between gap-6">
     
        <a href="#" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl" aria-hidden>🌱</span>
          <span className="font-semibold text-lg">FloraVision.</span>
        </a>

        
        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-foreground/90 hover:text-accent transition-colors flex items-center gap-1"
            >
              {l.label}
              {l.hasDropdown && <ChevronDown size={14} />}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5 shrink-0">
          <button aria-label="Search" className="hover:text-accent transition-colors">
            <Search size={20} />
          </button>
          <button aria-label="Cart" className="hover:text-accent transition-colors">
            <ShoppingBag size={20} />
          </button>
          <button
            aria-label="Menu"
            className="hover:text-accent transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      
      {open && (
        <div className="md:hidden bg-card border-t border-border px-5 py-4">
          <nav className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm text-muted-foreground hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
