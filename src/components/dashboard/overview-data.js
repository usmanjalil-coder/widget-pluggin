import { billingDate } from "@/lib/billing-date";

export const metrics = [
  { key: "conversations", label: "Conversations" },
  { key: "bots", label: "Bots", countLimit: true },
  { key: "knowledge_sources", label: "Knowledge sources" },
  { key: "storage_bytes", aliases: ["storage_mb", "storage"], label: "Storage", unit: "MB" },
  { key: "domains", aliases: ["allowed_domains"], label: "Allowed domains", countLimit: true },
  { key: "crawl_max_pages", aliases: ["crawl_pages"], label: "Crawl pages" },
  { key: "file_uploads", label: "File uploads" },
];

function featureMap(features) {
  if (!Array.isArray(features)) return features ?? {};
  return Object.fromEntries(features.filter(Boolean).map((item) => [item.key, item]));
}

function disabled(feature) {
  return feature === false || feature?.enabled === false || feature?.value === false;
}

export function planDetails(data, billing) {
  const current = billing?.currentPlan;
  const plan = data?.plan;
  const features = { ...featureMap(current?.features), ...featureMap(plan?.features) };
  const usage = data?.usage ?? {};
  const rows = [];
  for (const { key, aliases = [], ...props } of metrics) {
    const keys = [key, ...aliases];
    const source = keys.find((name) => Object.hasOwn(usage, name));
    const feature = features[source] ?? features[key];
    if (disabled(feature) || (key === "crawl_max_pages" && disabled(features.website_crawling)))
      continue;
    const metric = source ? usage[source] : feature;
    const botList = Array.isArray(data?.bots) ? data.bots : null;
    const active = botList ? botList.filter((bot) => bot.status === "active").length : current?.bots_active;
    const paused = botList ? botList.filter((bot) => bot.status === "paused").length : current?.bots_paused;
    const used = key === "bots" ? active ?? metric?.used : metric?.used;
    const limit = source ? metric?.limit : feature?.value;
    if (disabled(metric) || !Number.isFinite(used) || used < 0) continue;
    if (limit !== null && (!Number.isFinite(limit) || limit < 0)) continue;
    const scale = (source ?? key) === "storage_bytes" ? 1024 ** 2 : 1;
    rows.push({
      ...props, key, used: used / scale, limit: limit === null ? null : limit / scale,
      ...(key === "bots" ? { paused, total: active != null && paused != null ? active + paused : metric?.used } : {}),
    });
  }
  const start = billingDate(
    plan?.cycle_start ??
      plan?.current_period_start ??
      current?.currentPeriodStart ??
      billing?.period,
  );
  const end = billingDate(plan?.cycle_end ?? plan?.current_period_end ?? current?.currentPeriodEnd);
  return {
    rows,
    name: plan?.name ?? current?.name,
    start,
    end,
    conversations: rows.find((row) => row.key === "conversations"),
    bots: rows.find((row) => row.key === "bots"),
  };
}

export function activityDays(days) {
  if (!Array.isArray(days)) return [];
  return days
    .filter(
      (day) =>
        day?.date &&
        Number.isFinite(Date.parse(day.date)) &&
        Number.isFinite(day.count) &&
        day.count >= 0,
    )
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
    .slice(-7);
}

export function age(value) {
  if (!value || !Number.isFinite(Date.parse(value))) return null;
  const minutes = Math.max(0, Math.floor((Date.now() - Date.parse(value)) / 60000));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return minutes + "m ago";
  if (minutes < 1440) return Math.floor(minutes / 60) + "h ago";
  return Math.floor(minutes / 1440) + "d ago";
}
