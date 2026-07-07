import { useEffect, useState } from "react";
import { List, X, WhatsappLogo } from "@phosphor-icons/react";

const links = [
  { href: "#games", label: "Games" },
  { href: "#specs", label: "Rigs" },
  { href: "#pricing", label: "Pricing" },
  { href: "#tournaments", label: "Tournaments" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#top"
          data-testid="nav-logo"
          className="flex items-center gap-2 group"
        >
          <span className="inline-block w-2 h-2 bg-[#FF2A2A] group-hover:scale-125 transition-transform" />
          <span className="font-display font-bold text-2xl md:text-3xl tracking-tight uppercase text-white">
            Trigger
          </span>
          <span className="font-mono-label text-[10px] text-[#00F0FF] hidden lg:inline">
            /MANIPAL
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className="font-mono-label text-xs text-white/70 hover:text-[#FF2A2A] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="https://wa.me/919663901700?text=Hi%20TRIGGER!%20I%27d%20like%20to%20book%20a%20slot."
          target="_blank"
          rel="noreferrer"
          data-testid="nav-whatsapp-cta"
          className="hidden lg:inline-flex items-center gap-2 bg-[#FF2A2A] hover:bg-[#FF5252] text-white font-mono-label text-xs px-5 py-3 glow-red glow-red-hover transition-all whitespace-nowrap"
        >
          <WhatsappLogo size={16} weight="bold" />
          Book Slot
        </a>

        <button
          data-testid="nav-mobile-toggle"
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10">
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-mono-label text-sm text-white/80 hover:text-[#FF2A2A]"
                data-testid={`mobile-nav-${l.label.toLowerCase()}`}
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://wa.me/919663901700"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#FF2A2A] text-white font-mono-label text-xs px-4 py-3 justify-center"
              data-testid="mobile-nav-whatsapp"
            >
              <WhatsappLogo size={16} weight="bold" /> Book on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
