import { HeartDoodle, PawDoodle, StarDoodle } from "@/components/Doodles";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { URGENT_MESSAGE, whatsappLink } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-doodle"
      data-ocid="hero.section"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 md:grid-cols-2 md:gap-8 md:px-6 md:py-24">
        <div className="animate-fade-up space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-border bg-card px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-primary shadow-soft">
            <PawDoodle className="h-4 w-4" />
            Fundación sin fines de lucro
          </span>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-6xl">
            Rescatá, da amor.{" "}
            <span className="text-gradient-rose">Adoptá, no compres.</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Somos una fundación sin fines de lucro en Córdoba Capital dedicada
            al rescate, rehabilitación y adopción responsable de animalitos en
            situación de calle.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#adopciones"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-border bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-lift"
              data-ocid="hero.adopt_button"
            >
              <HeartDoodle className="h-5 w-5" />
              Quiero Adoptar
            </a>
            <a
              href={whatsappLink(URGENT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-border bg-accent px-7 py-3.5 text-base font-bold text-accent-foreground shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-lift"
              data-ocid="hero.help_button"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Necesito ayuda con un animalito
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:120ms]">
          <div className="relative aspect-square">
            <div className="absolute inset-0 -rotate-3 rounded-[2.5rem] border-2 border-border bg-secondary" />
            <div className="absolute inset-0 rotate-2 rounded-[2.5rem] border-2 border-border bg-card shadow-lift" />
            <div className="absolute inset-4 overflow-hidden rounded-[2rem] border-2 border-border bg-background">
              <img
                src="./logo.png"
                alt="Kika Rescates: fundación por el bienestar animal"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -left-4 top-6 flex h-16 w-16 animate-float-soft items-center justify-center rounded-full border-2 border-border bg-card shadow-soft">
              <PawDoodle className="h-8 w-8 text-primary" />
            </div>
            <div className="absolute -right-3 top-1/3 flex h-14 w-14 animate-float-soft items-center justify-center rounded-full border-2 border-border bg-primary text-primary-foreground shadow-soft [animation-delay:1.5s]">
              <HeartDoodle className="h-7 w-7" />
            </div>
            <div className="absolute -bottom-3 left-1/3 flex h-12 w-12 animate-paw-pulse items-center justify-center rounded-full border-2 border-border bg-accent text-accent-foreground shadow-soft">
              <StarDoodle className="h-6 w-6" />
            </div>
            <span className="absolute -bottom-4 right-2 rotate-3 rounded-full border-2 border-border bg-card px-4 py-1.5 font-display text-sm font-extrabold text-primary shadow-soft">
              ¡Buscamos familias!
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
