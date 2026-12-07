import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import { AlertCircle, Send } from "lucide-react";
import { useState } from "react";

const ANIMAL_TYPES = ["Perro", "Gato", "Otro"] as const;
const STATES = ["Herido", "Abandonado", "Perdido"] as const;

type AnimalType = (typeof ANIMAL_TYPES)[number];
type AnimalState = (typeof STATES)[number];

interface FormState {
  zone: string;
  type: AnimalType | "";
  state: AnimalState | "";
  description: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { zone: "", type: "", state: "", description: "" };

const inputBase =
  "w-full rounded-xl border-2 border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-smooth focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

export function RescueReport() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSent(false);
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!form.zone.trim()) next.zone = "Contanos en qué zona o barrio está.";
    if (!form.type) next.type = "Elegí el tipo de animalito.";
    if (!form.state) next.state = "Indicá en qué estado lo encontraste.";
    if (!form.description.trim())
      next.description = "Describí brevemente la situación.";
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const message = [
      "🚨 *Reporte de rescate — Kika Rescates*",
      "",
      `📍 Zona/Barrio: ${form.zone.trim()}`,
      `🐾 Tipo de animal: ${form.type}`,
      `🩺 Estado: ${form.state}`,
      `📝 Descripción: ${form.description.trim()}`,
      "",
      "Adjunto fotos del animalito en este chat. ¡Gracias por avisar!",
    ].join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section
      id="reportar"
      className="relative bg-secondary/50 py-16 md:py-24"
      data-ocid="report.section"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-start gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
          <div className="space-y-6">
            <SectionHeading
              align="left"
              eyebrow="Urgente"
              title="¿Viste un callejero en peligro? Reportalo acá"
              description="Si encontraste un animalito herido o abandonado en Córdoba Capital, completá el formulario. Te vamos a guiar paso a paso y con mucho cuidado."
            />
            <ul className="space-y-3 text-sm text-foreground/80">
              {[
                "No lo persigas ni lo asustes: acercate despacio y con calma.",
                "Si está herido, no lo muevas bruscamente; esperá indicaciones.",
                "Sacale una foto clara y anotá la dirección exacta.",
                "Escribinos por WhatsApp y adjuntá las fotos en el chat.",
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                    ✓
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="border-hand space-y-5 bg-card p-6 shadow-soft md:p-8"
            data-ocid="report.form"
          >
            <div className="space-y-2">
              <label
                htmlFor="zone"
                className="text-sm font-bold text-foreground"
              >
                Zona / Barrio
              </label>
              <input
                id="zone"
                type="text"
                value={form.zone}
                onChange={(e) => update("zone", e.target.value)}
                placeholder="Ej: Barrio Alberdi, cerca de la plaza"
                className={cn(inputBase, errors.zone && "border-destructive")}
                aria-invalid={!!errors.zone}
                aria-describedby={errors.zone ? "zone-error" : undefined}
                data-ocid="report.zone_input"
              />
              {errors.zone ? (
                <p
                  id="zone-error"
                  className="flex items-center gap-1.5 text-sm font-medium text-destructive"
                  data-ocid="report.zone_error"
                >
                  <AlertCircle className="h-4 w-4" /> {errors.zone}
                </p>
              ) : null}
            </div>

            <fieldset className="space-y-2">
              <legend className="text-sm font-bold text-foreground">
                Tipo de animal
              </legend>
              <div className="flex flex-wrap gap-2">
                {ANIMAL_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => update("type", type)}
                    aria-pressed={form.type === type}
                    className={cn(
                      "rounded-full border-2 border-border px-4 py-2 text-sm font-semibold transition-smooth",
                      form.type === type
                        ? "bg-primary text-primary-foreground shadow-soft"
                        : "bg-card text-foreground hover:bg-secondary",
                    )}
                    data-ocid={`report.type.${type.toLowerCase()}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              {errors.type ? (
                <p
                  className="flex items-center gap-1.5 text-sm font-medium text-destructive"
                  data-ocid="report.type_error"
                >
                  <AlertCircle className="h-4 w-4" /> {errors.type}
                </p>
              ) : null}
            </fieldset>

            <fieldset className="space-y-2">
              <legend className="text-sm font-bold text-foreground">
                Estado
              </legend>
              <div className="flex flex-wrap gap-2">
                {STATES.map((state) => (
                  <button
                    key={state}
                    type="button"
                    onClick={() => update("state", state)}
                    aria-pressed={form.state === state}
                    className={cn(
                      "rounded-full border-2 border-border px-4 py-2 text-sm font-semibold transition-smooth",
                      form.state === state
                        ? "bg-primary text-primary-foreground shadow-soft"
                        : "bg-card text-foreground hover:bg-secondary",
                    )}
                    data-ocid={`report.state.${state.toLowerCase()}`}
                  >
                    {state}
                  </button>
                ))}
              </div>
              {errors.state ? (
                <p
                  className="flex items-center gap-1.5 text-sm font-medium text-destructive"
                  data-ocid="report.state_error"
                >
                  <AlertCircle className="h-4 w-4" /> {errors.state}
                </p>
              ) : null}
            </fieldset>

            <div className="space-y-2">
              <label
                htmlFor="description"
                className="text-sm font-bold text-foreground"
              >
                Breve descripción
              </label>
              <textarea
                id="description"
                rows={3}
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="Contanos qué le pasa y cómo podemos encontrarlo."
                className={cn(
                  inputBase,
                  "resize-none",
                  errors.description && "border-destructive",
                )}
                aria-invalid={!!errors.description}
                aria-describedby={
                  errors.description ? "description-error" : undefined
                }
                data-ocid="report.description_input"
              />
              {errors.description ? (
                <p
                  id="description-error"
                  className="flex items-center gap-1.5 text-sm font-medium text-destructive"
                  data-ocid="report.description_error"
                >
                  <AlertCircle className="h-4 w-4" /> {errors.description}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-border bg-accent px-6 py-3.5 text-base font-bold text-accent-foreground shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-lift"
              data-ocid="report.submit_button"
            >
              <Send className="h-5 w-5" />
              Enviar alerta por WhatsApp
            </button>

            {sent ? (
              <p
                className="flex items-center gap-2 rounded-xl border-2 border-accent bg-accent/10 px-4 py-3 text-sm font-medium text-foreground"
                data-ocid="report.success_state"
              >
                <WhatsAppIcon className="h-5 w-5 text-accent" />
                Abrimos WhatsApp con tu reporte. Adjuntá las fotos y enviá el
                mensaje.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
