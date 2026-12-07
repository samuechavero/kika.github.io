import { cn } from "@/lib/utils";
import { URGENT_MESSAGE, whatsappLink } from "@/lib/whatsapp";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#adopciones", label: "Adopciones" },
  { href: "#como-ayudar", label: "Cómo Ayudar" },
  { href: "#reportar", label: "Reportar Rescate" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        <a
          href="#inicio"
          className="group flex min-w-0 items-center gap-3"
          data-ocid="nav.logo_link"
        >
          <img
            src="./logo.png"
            alt="Logo de Kika Rescates"
            className="h-11 w-11 shrink-0 rounded-full border-2 border-border object-cover shadow-soft transition-smooth group-hover:-rotate-3 md:h-12 md:w-12"
          />
          <span className="truncate font-display text-xl font-extrabold tracking-tight text-foreground md:text-2xl">
            Kika Rescates
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-foreground/80 transition-smooth hover:bg-secondary hover:text-primary"
              data-ocid={`nav.link.${link.href.replace("#", "")}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(URGENT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border-2 border-border bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-lift sm:inline-flex"
            data-ocid="nav.whatsapp_button"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp Urgente
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-border bg-card text-foreground transition-smooth hover:bg-secondary lg:hidden"
            data-ocid="nav.menu_toggle"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden border-t-2 border-border bg-card transition-[max-height,opacity] duration-300 lg:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Menú móvil">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-base font-semibold text-foreground transition-smooth hover:bg-secondary hover:text-primary"
              data-ocid={`nav.mobile_link.${link.href.replace("#", "")}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappLink(URGENT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border-2 border-border bg-accent px-5 py-3 text-base font-bold text-accent-foreground shadow-soft transition-smooth hover:shadow-lift"
            data-ocid="nav.mobile_whatsapp_button"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp Urgente
          </a>
        </nav>
      </div>
    </header>
  );
}
