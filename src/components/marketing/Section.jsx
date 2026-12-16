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
      className={cn("marketing-section scroll-mt-20", TONE_CLASSES[tone], className)}
    >
      <div className={cn("marketing-container", innerClassName)}>{children}</div>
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
        align === "center" ? "mx-auto max-w-xl text-center" : "max-w-xl text-left",
        className,
      )}
    >
      <h2 id={id} className="marketing-h2 text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="marketing-body mt-3 text-muted-foreground">{description}</p>
      ) : null}
      {children}
    </div>
  );
}
