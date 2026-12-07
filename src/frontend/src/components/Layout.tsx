import {
  INSTAGRAM_URL,
  URGENT_MESSAGE,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "@/lib/whatsapp";
import type { ReactNode } from "react";
import { HeartDoodle, PawDoodle } from "./Doodles";
import { Navbar } from "./Navbar";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Layout({ children }: { children: ReactNode }) {
  const year = new Date().getFullYear();
  const host = typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">{children}</main>

      <footer className="relative mt-8 border-t-2 border-border bg-foreground text-background">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="./logo.png"
                alt="Logo de Kika Rescates"
                className="h-14 w-14 rounded-full border-2 border-background/30 object-cover"
              />
              <span className="font-display text-2xl font-extrabold">
                Kika Rescates
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-background/70">
              Fundación por el bienestar animal — Córdoba Capital, Argentina.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-background">
              Contactanos
            </h3>
            <a
              href={whatsappLink(URGENT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-background/80 transition-smooth hover:text-accent"
              data-ocid="footer.whatsapp_link"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-background/80 transition-smooth hover:text-primary"
              data-ocid="footer.instagram_link"
            >
              <HeartDoodle className="h-4 w-4" />
              @kika._rescates
            </a>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-background">
              Sumate
            </h3>
            <p className="text-sm leading-relaxed text-background/70">
              Adoptá, dá tránsito o ayudanos con insumos. Cada gesto cambia una
              vida.
            </p>
            <div className="flex items-center gap-2 text-primary">
              <PawDoodle className="h-5 w-5" />
              <PawDoodle className="h-4 w-4 opacity-70" />
              <HeartDoodle className="h-4 w-4" />
            </div>
          </div>
        </div>

        <div className="border-t border-background/15">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-background/60 sm:flex-row md:px-6">
            <span>© {year} Kika Rescates. Hecho con amor en Córdoba.</span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(host)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-smooth hover:text-background"
            >
              Built with love using caffeine.ai
            </a>
          </div>
        </div>
      </footer>

      <a
        href={whatsappLink(URGENT_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribinos por WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-border bg-accent text-accent-foreground shadow-lift transition-smooth hover:-translate-y-1 hover:scale-105"
        data-ocid="floating.whatsapp_button"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
