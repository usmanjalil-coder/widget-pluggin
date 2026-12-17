import { cn } from "@/lib/utils";

const TONE_CLASSES = {
  default: "",
  muted: "border-y border-border bg-muted/30",
};

/**
 * Shared vertical rhythm for marketing sections.
 * Same vertical padding, container width and horizontal padding everywhere.
 */
export function Section({ id, as: Tag = "section", tone = "default", className, innerClassName, background, children, ...props }) {
  return (
    <Tag
      {...props}
      id={id}
      className={cn("marketing-section scroll-mt-20", TONE_CLASSES[tone], className)}
    >
      {background}
      <div className={cn("marketing-container", innerClassName)}>{children}</div>
    </Tag>
  );
}

/**
 * Shared section heading: same h2 size/weight, optional sub-line and a
 * consistent gap below the header before the section body.
 */
export function SectionHeader({ id, title, description, align = "center", className, headingClassName = "type-h2 text-foreground", children }) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto mb-10 max-w-xl text-center md:mb-12" : "text-left",
        className,
      )}
    >
      <h2 id={id} className={headingClassName}>
        {title}
      </h2>
      {description ? (
        <p className={cn("type-body mt-3 max-w-[65ch] text-muted-foreground", align === "center" && "mx-auto")}>{description}</p>
      ) : null}
      {children}
    </div>
  );
}
