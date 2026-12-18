import Link from "next/link";

import { Card } from "@/components/ui";

import PanelLoading, { LoadingValue } from "./PanelLoading";

const number = new Intl.NumberFormat("en-US");

export default function StatCard({
  label,
  value,
  icon: Icon,
  description,
  href,
  helper,
  danger = false,
  loading = false,
  onRetry,
  "aria-describedby": describedBy,
}) {
  const card = (
    <Card
      aria-busy={loading}
      aria-describedby={describedBy}
      className={`flex h-full min-h-28 min-w-0 justify-between gap-1 p-4 transition-colors group-hover:border-primary/40 ${danger ? "border-destructive/30 bg-destructive-bg text-destructive" : ""}`}
    >
      <h2 className={`flex items-center justify-between gap-2 text-[13px] font-medium ${danger ? "" : "text-muted-foreground"}`}>
        {label}
        {Icon && <Icon className="size-[18px] shrink-0" aria-hidden="true" />}
      </h2>
      {onRetry ? <PanelLoading inline onRetry={onRetry} className="flex-1" /> : (
        <p className="text-[28px] leading-[34px] font-semibold tracking-tight tabular-nums">
          {loading ? <LoadingValue /> : href ? number.format(value) : value}
        </p>
      )}
      {(description || helper || loading) && (
        <p className={`min-h-[18px] truncate text-[13px] leading-[18px] ${danger ? "" : "text-muted-foreground"}`}>
          {description || (!loading && !onRetry && helper)}
        </p>
      )}
    </Card>
  );

  if (!href || onRetry) return card;
  return (
    <Link href={href} className="group block h-full min-w-0 rounded-xl focus-visible:ring-2 focus-visible:ring-ring">
      {card}
    </Link>
  );
}
