import { HeartDoodle, PawDoodle } from "@/components/Doodles";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  ANIMALS,
  type Animal,
  FILTERS,
  type FilterKey,
  filterAnimals,
} from "@/lib/animals";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import { useState } from "react";

function adoptionMessage(animal: Animal): string {
  return `¡Hola Kika Rescates! Me interesa adoptar a ${animal.name} (${animal.ageLabel}). ¿Me cuentan más sobre el proceso de adopción responsable?`;
}

function AnimalCard({ animal, index }: { animal: Animal; index: number }) {
  return (
    <article
      className="group flex flex-col overflow-hidden rounded-[1.5rem] border-2 border-border bg-card shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-lift"
      data-ocid={`adoptions.item.${index + 1}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-border">
        <img
          src={animal.photo}
          alt={animal.photoAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full border-2 border-border bg-card px-3 py-1 text-xs font-bold text-primary shadow-soft">
          {animal.status}
        </span>
        <PawDoodle className="absolute bottom-2 right-3 h-7 w-7 text-card drop-shadow" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-xl font-extrabold text-foreground">
            {animal.name}
          </h3>
          <span className="text-sm font-semibold text-muted-foreground">
            {animal.ageLabel}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-secondary px-3 py-1 text-secondary-foreground">
            {animal.category === "perro" ? "Perro" : "Gato"}
          </span>
          <span className="rounded-full bg-secondary px-3 py-1 text-secondary-foreground">
            {animal.size}
          </span>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
          {animal.bio}
        </p>
        <a
          href={whatsappLink(adoptionMessage(animal))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-border bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-lift"
          data-ocid={`adoptions.consult_button.${index + 1}`}
        >
          <WhatsAppIcon className="h-4 w-4" />
          Consultar por {animal.name}
        </a>
      </div>
    </article>
  );
}

export function Adoptions() {
  const [filter, setFilter] = useState<FilterKey>("todos");
  const visible = filterAnimals(ANIMALS, filter);

  return (
    <section
      id="adopciones"
      className="py-16 md:py-24"
      data-ocid="adoptions.section"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Adopciones"
          title="Nuestros Rescataditos"
          description="Cada uno espera una familia responsable. Conocelos, enamorate y escribinos para empezar el proceso de adopción."
        />

        <div
          className="mt-8 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Filtrar por tipo"
        >
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border-2 border-border px-4 py-2 text-sm font-bold transition-smooth",
                filter === f.key
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "bg-card text-foreground hover:bg-secondary",
              )}
              data-ocid={`adoptions.filter.${f.key}`}
            >
              <span aria-hidden="true">{f.emoji}</span>
              {f.label}
            </button>
          ))}
        </div>

        {visible.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((animal, i) => (
              <AnimalCard key={animal.id} animal={animal} index={i} />
            ))}
          </div>
        ) : (
          <div
            className="mx-auto mt-10 flex max-w-md flex-col items-center gap-3 rounded-[1.5rem] border-2 border-dashed border-border bg-card px-6 py-12 text-center"
            data-ocid="adoptions.empty_state"
          >
            <HeartDoodle className="h-10 w-10 text-primary" />
            <h3 className="font-display text-xl font-bold text-foreground">
              Por ahora no hay animalitos en esta categoría
            </h3>
            <p className="text-sm text-muted-foreground">
              Escribinos por WhatsApp y te avisamos apenas llegue uno nuevo.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
