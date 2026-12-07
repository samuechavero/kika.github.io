import { HeartDoodle, PawDoodle, StarDoodle } from "@/components/Doodles";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/whatsapp";

export function InstagramBanner() {
  return (
    <section
      className="px-4 py-16 md:px-6 md:py-20"
      data-ocid="instagram.section"
    >
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border-2 border-border bg-primary px-6 py-12 text-center text-primary-foreground shadow-lift md:px-12 md:py-16">
        <PawDoodle className="absolute -left-4 -top-4 h-24 w-24 text-primary-foreground/15" />
        <HeartDoodle className="absolute -bottom-6 right-6 h-28 w-28 text-primary-foreground/15" />
        <StarDoodle className="absolute right-10 top-8 h-10 w-10 text-primary-foreground/30" />

        <div className="relative mx-auto flex max-w-xl flex-col items-center gap-4">
          <span className="rounded-full border-2 border-primary-foreground/40 px-4 py-1 text-xs font-bold uppercase tracking-[0.18em]">
            Comunidad
          </span>
          <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
            Seguí nuestras historias en Instagram
          </h2>
          <p className="text-base leading-relaxed text-primary-foreground/90 md:text-lg">
            Rescates, finales felices y el día a día de la fundación en{" "}
            <span className="font-bold">@{INSTAGRAM_HANDLE}</span>.
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 rounded-full border-2 border-border bg-card px-7 py-3.5 text-base font-bold text-primary shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-lift"
            data-ocid="instagram.follow_button"
          >
            <HeartDoodle className="h-5 w-5" />
            Seguinos en Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
