import { cn } from "@/lib/utils";
import { SquiggleDoodle } from "./Doodles";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center"
          ? "items-center text-center"
          : "items-start text-left",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full border-2 border-border bg-secondary px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-extrabold leading-tight text-foreground md:text-4xl">
        {title}
      </h2>
      <SquiggleDoodle className="h-3 w-16 text-primary" />
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
