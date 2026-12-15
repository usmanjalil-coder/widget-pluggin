import { cn } from "@/lib/utils";

const TONE_CLASSES = {
  default: "",
  muted: "border-y border-border bg-muted/30",
};

/**
 * Shared vertical rhythm for marketing sections.
 * Same vertical padding, container width and horizontal padding everywhere.
 */
export function Section({ id, tone = "default", className, innerClassName, children }) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 py-14 md:py-24", TONE_CLASSES[tone], className)}
    >
      <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", innerClassName)}>
        {children}
      </div>
    </section>
  );
}

/**
 * Shared section heading: same h2 size/weight, optional sub-line and a
 * consistent gap below the header before the section body.
 */
export function SectionHeader({ id, title, description, align = "center", className, children }) {
  return (
    <div
      className={cn(
        "mb-10 md:mb-12",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className,
      )}
    >
      <h2 id={id} className="text-3xl font-semibold text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">{description}</p>
      ) : null}
      {children}
    </div>
  );
}
