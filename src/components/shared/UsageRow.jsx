import { LoadingValue } from "./PanelLoading";

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

export function UsageBar({ percent, capped = false, warning = false, className = "", ...aria }) {
  return (
    <div
      role="progressbar"
      aria-valuenow={percent}
      {...aria}
      className={`h-1.5 overflow-hidden rounded-full bg-muted ${className}`}
    >
      <div
        style={{ width: percent + "%" }}
        className={`h-full rounded-full ${capped ? "bg-destructive" : warning ? "bg-warning" : "bg-primary"}`}
      />
    </div>
  );
}

export default function UsageRow({
  label,
  loading = false,
  used,
  limit,
  unit = "",
  countLimit = false,
  children,
  summary,
  paused,
}) {
  if (loading) {
    return (
      <div aria-busy="true" className="space-y-1 text-[13px] leading-[18px]">
        <div className="flex flex-wrap justify-between gap-x-2">
          <span>{label}</span>
          <LoadingValue />
        </div>
        <UsageBar percent={0} aria-hidden="true" />
      </div>
    );
  }
  if (
    !Number.isFinite(used) ||
    used < 0 ||
    (limit !== null && (!Number.isFinite(limit) || limit < 0))
  )
    return null;
  const percent = limit === null ? null : limit === 0 ? 100 : Math.min(100, (used / limit) * 100);
  const capped = !countLimit && percent === 100;
  const warning = percent >= (countLimit ? 100 : 80);
  const format = (value) => [number.format(value), unit].filter(Boolean).join(" ");
  const valueText =
    summary ?? format(used) + " / " + (limit === null ? "Unlimited" : format(limit))
      + (Number.isFinite(paused) ? " · " + number.format(paused) + " paused" : "");

  return (
    <div className={children ? "space-y-4" : "space-y-1 text-[13px] leading-[18px]"}>
      {children ?? (
        <div className="flex flex-wrap justify-between gap-x-2">
          <span>{label}</span>
          <span
            className={`font-medium tabular-nums ${capped ? "text-destructive" : warning ? "text-warning-foreground" : "text-muted-foreground"}`}
          >
            {valueText}
          </span>
        </div>
      )}
      {percent !== null && (
        <UsageBar
          percent={percent}
          capped={capped}
          warning={warning}
          aria-label={label}
          aria-valuetext={valueText}
        />
      )}
    </div>
  );
}
