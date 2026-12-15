import { Check, Minus } from "lucide-react";

export default function PricingLine({ text, enabled = true }) {
  return (
    <div className="flex items-start gap-2 text-sm leading-[1.5]">
      {enabled ? (
        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
      ) : (
        <Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      )}
      <span className={enabled ? "text-foreground" : "text-muted-foreground"}>{text}</span>
    </div>
  );
}
