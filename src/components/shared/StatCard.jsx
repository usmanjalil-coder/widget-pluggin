import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui";

const number = new Intl.NumberFormat("en-US");

export default function StatCard({
  label,
  value,
  icon: Icon,
  description,
  href,
  helper,
  loading = false,
}) {
  if (href) {
    return (
      <Link
        href={href}
        aria-label={`${label}: ${loading ? "Loading" : number.format(value)}. ${helper}`}
        className="group block min-w-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Card className="h-full min-w-0 p-5 transition-[border-color,box-shadow] group-hover:border-primary/40 group-hover:shadow-md group-focus-visible:border-primary motion-reduce:transition-none sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="flex min-w-0 items-center gap-2 text-sm font-medium text-muted-foreground">
              <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
              {label}
            </span>
            <ArrowRight
              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </div>
          <p className="mt-5 text-3xl font-semibold tracking-normal tabular-nums text-foreground sm:text-4xl">
            {loading ? "—" : number.format(value)}
          </p>
          <p className="mt-2 text-[13px] text-muted-foreground">{helper}</p>
        </Card>
      </Link>
    );
  }

  return (
    <Card className="gap-0 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">{value}</p>
        </div>
        {Icon && (
          <span className="grid size-10 place-items-center rounded-lg bg-accent text-primary">
            <Icon className="size-5" />
          </span>
        )}
      </div>
      {description && <p className="mt-3 text-xs text-muted-foreground">{description}</p>}
    </Card>
  );
}
