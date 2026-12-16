const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "UTC" });

export default function MiniBarChart({ points, label }) {
  const max = Math.max(1, ...points.map(({ count }) => count));

  return (
    <ol aria-label={label} className="flex h-28 items-end gap-2 text-center text-xs tabular-nums">
      {points.map(({ date, count }) => (
        <li
          key={date}
          className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1"
        >
          <span className={count ? "font-medium" : "sr-only"}>{count.toLocaleString("en-US")}</span>
          <div
            className={`w-full max-w-12 rounded-t ${count ? "bg-primary/80" : "bg-muted"}`}
            style={{ height: count ? Math.max(2, (count / max) * 72) : 2 }}
            aria-hidden="true"
          />
          <time className="text-muted-foreground" dateTime={date}>
            {weekday.format(new Date(date))}
          </time>
        </li>
      ))}
    </ol>
  );
}
