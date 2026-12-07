import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";
import { Check, Copy, HeartHandshake, Home, Package } from "lucide-react";
import { useState } from "react";

const ALIAS = "kika.rescates.mp";
const SUPPLIES = [
  "Alimento balanceado",
  "Pipetas y antipulgas",
  "Gasas y vendas",
  "Mantas y abrigo",
];

const TRANSIT_MESSAGE =
  "¡Hola Kika Rescates! Me gustaría ofrecerme como hogar de tránsito. ¿Cómo puedo empezar?";

export function HowToHelp() {
  const [copied, setCopied] = useState(false);

  const copyAlias = async () => {
    try {
      await navigator.clipboard.writeText(ALIAS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="como-ayudar"
      className="bg-secondary/50 py-16 md:py-24"
      data-ocid="help.section"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Cómo Ayudar"
          title="Hay muchas formas de sumarte"
          description="No hace falta adoptar para cambiar una vida. Elegí la manera que más te represente y escribinos."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="border-hand flex flex-col gap-4 bg-card p-6 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-lift md:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-border bg-primary text-primary-foreground">
              <HeartHandshake className="h-6 w-6" />
            </span>
            <h3 className="font-display text-xl font-extrabold text-foreground">
              Adoptá
            </h3>
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
              Adopción responsable: mayor de edad, vivienda segura, compromiso
              de castración y seguimiento. Te acompañamos en todo el proceso.
            </p>
            <a
              href="#adopciones"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-border bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-lift"
              data-ocid="help.adopt_button"
            >
              Ver rescataditos
            </a>
          </article>

          <article className="border-hand flex flex-col gap-4 bg-card p-6 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-lift md:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-border bg-accent text-accent-foreground">
              <Home className="h-6 w-6" />
            </span>
            <h3 className="font-display text-xl font-extrabold text-foreground">
              Hogar de Tránsito
            </h3>
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
              Recibí a un animalito por un tiempo mientras encuentra su familia
              definitiva. Nosotros cubrimos la atención veterinaria.
            </p>
            <a
              href={whatsappLink(TRANSIT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-border bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-lift"
              data-ocid="help.transit_button"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Quiero ser tránsito
            </a>
          </article>

          <article className="border-hand flex flex-col gap-4 bg-card p-6 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-lift md:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-border bg-warning text-warning-foreground">
              <Package className="h-6 w-6" />
            </span>
            <h3 className="font-display text-xl font-extrabold text-foreground">
              Donaciones e Insumos
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Tu aporte se transforma en alimento, medicación y cuidados.
            </p>
            <div className="rounded-xl border-2 border-dashed border-border bg-background p-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Alias / CBU
              </p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <code className="truncate font-mono text-sm font-bold text-foreground">
                  {ALIAS}
                </code>
                <button
                  type="button"
                  onClick={copyAlias}
                  aria-label="Copiar alias de donación"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-border bg-card text-foreground transition-smooth hover:bg-secondary"
                  data-ocid="help.copy_alias_button"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-accent" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
            {copied ? (
              <p
                className="flex items-center gap-1.5 text-sm font-semibold text-accent"
                data-ocid="help.copy_success"
              >
                <Check className="h-4 w-4" /> ¡Alias copiado! Gracias por
                ayudar.
              </p>
            ) : null}
            <ul className="space-y-1.5 text-sm text-foreground/80">
              {SUPPLIES.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
