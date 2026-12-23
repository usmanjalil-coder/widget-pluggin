import { dashboardNumber } from "./plan-display.js";

// Single source for the pricing-card limit lines used by the homepage,
// /pricing and the dashboard billing cards. The public plans API exposes a
// `pricingFeatures` list containing every feature the admin marked "show on
// pricing page"; when present it controls which lines appear and their order.
// Known keys are phrased here so every surface reads the same way, while any
// other admin-visible feature (for example storage) uses its admin pricing
// label verbatim.

// Order used when the API does not send `pricingFeatures` (the dashboard
// billing endpoint). Marketing cards use the API's `pricingFeatures` order
// instead, which lets the admin show/hide and reorder lines (e.g. storage).
const CORE_ORDER = [
  "bots",
  "conversations",
  "messages_per_conversation",
  "domains",
  "knowledge_sources",
  "file_uploads",
  "storage_bytes",
  "website_crawling",
  "remove_branding",
  "api_access",
];

// Sub-keys that are folded into a parent line on the card, so rendering them
// separately would duplicate the limit (crawl pages inside "Website crawling",
// max file size inside "File uploads"). Every other feature the admin marks
// "show on pricing page" is rendered, in the admin's order.
const FOLDED_KEYS = new Set(["crawl_max_pages", "max_file_size_mb"]);

function featureMap(plan) {
  const map = new Map();
  (plan?.features || []).forEach((feature) => {
    if (feature && typeof feature.key === "string") map.set(feature.key, feature);
  });
  return map;
}

function pricingMap(plan) {
  const map = new Map();
  (plan?.pricingFeatures || []).forEach((feature) => {
    if (feature && typeof feature.key === "string") map.set(feature.key, feature);
  });
  return map;
}

function featureValue(key, features, pricing) {
  const pricingFeature = pricing.get(key);
  if (pricingFeature && Object.prototype.hasOwnProperty.call(pricingFeature, "value")) {
    return pricingFeature.value;
  }
  return features.get(key)?.value;
}

function toCount(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function plural(count, singular, many) {
  return count === 1 ? singular : many;
}

function formatBytes(bytes, formatCount) {
  const units = [
    ["GB", 1024 * 1024 * 1024],
    ["MB", 1024 * 1024],
    ["KB", 1024],
  ];
  for (const [unit, size] of units) {
    if (bytes >= size) {
      const value = Math.round((bytes / size) * 10) / 10;
      return `${formatCount(value)} ${unit}`;
    }
  }
  return `${formatCount(bytes)} B`;
}

function parseStorage(value, formatCount) {
  if (value === null || value === undefined) return "Unlimited";
  const count = toCount(value);
  return count === null ? null : formatBytes(count, formatCount);
}

function lineFor(key, features, pricing, marketing) {
  const formatCount = marketing ? (value) => dashboardNumber.format(value) : String;
  const pricingEntry = pricing.get(key);
  switch (key) {
    case "bots": {
      const count = toCount(featureValue("bots", features, pricing));
      if (count === null) return { key, text: "Unlimited bots", enabled: true };
      return { key, text: `${formatCount(count)} ${plural(count, "bot", "bots")}`, enabled: true };
    }
    case "conversations": {
      const count = toCount(featureValue("conversations", features, pricing));
      if (count === null) return { key, text: "Unlimited conversations / month", enabled: true };
      return {
        key,
        text: `${formatCount(count)} ${plural(count, "conversation", "conversations")} / month`,
        enabled: true,
      };
    }
    case "messages_per_conversation": {
      const count = toCount(featureValue("messages_per_conversation", features, pricing));
      if (count === null) {
        return { key, text: "Unlimited messages / conversation", enabled: true };
      }
      return {
        key,
        text: `${formatCount(count)} ${plural(count, "message", "messages")} / conversation`,
        enabled: true,
      };
    }
    case "domains": {
      const count = toCount(featureValue("domains", features, pricing));
      if (count === null) return { key, text: "Unlimited allowed domains", enabled: true };
      return {
        key,
        text: `${formatCount(count)} allowed ${plural(count, "domain", "domains")}`,
        enabled: true,
      };
    }
    case "knowledge_sources": {
      const count = toCount(featureValue("knowledge_sources", features, pricing));
      if (count === null) return { key, text: "Unlimited knowledge sources", enabled: true };
      return {
        key,
        text: `${formatCount(count)} knowledge ${plural(count, "source", "sources")}`,
        enabled: true,
      };
    }
    case "file_uploads": {
      const count = toCount(featureValue("file_uploads", features, pricing));
      const size = toCount(featureValue("max_file_size_mb", features, pricing));
      const base =
        count === null
          ? "Unlimited file uploads"
          : `${formatCount(count)} file ${plural(count, "upload", "uploads")}${marketing ? " / month" : ""}`;
      return {
        key,
        text: size !== null ? `${base} (up to ${formatCount(size)} MB each)` : base,
        enabled: true,
      };
    }
    case "website_crawling": {
      if (featureValue("website_crawling", features, pricing) !== true) {
        return { key, text: "Website crawling", enabled: false };
      }
      const pageLimit = featureValue("crawl_max_pages", features, pricing);
      if (pageLimit === null) {
        return { key, text: "Unlimited crawl pages", enabled: true };
      }
      const pages = toCount(pageLimit);
      return {
        key,
        text:
          pages !== null
            ? `${marketing ? "Website crawl up to" : "Up to"} ${formatCount(pages)} ${plural(pages, "page", "pages")}`
            : "Website crawling",
        enabled: true,
      };
    }
    case "remove_branding": {
      const removed = featureValue("remove_branding", features, pricing) === true;
      return {
        key,
        text: removed ? "Powered-by badge removed" : "Powered-by badge shown",
        enabled: true,
      };
    }
    case "storage_bytes": {
      // Total knowledge storage. The public API builds this from the admin's
      // pricing label with {value} already substituted ("Total storage: up to
      // 100 MB"), so prefer that text. The dashboard billing endpoint has no
      // pricing label, so fall back to formatting the raw byte value. If a plan
      // has no storage value at all, omit the line (rather than showing an
      // "Unlimited storage" row on every card).
      const label = typeof pricingEntry?.label === "string" ? pricingEntry.label.trim() : "";
      if (label) return { key, text: label, enabled: true };
      const rawValue = featureValue("storage_bytes", features, pricing);
      const storage = parseStorage(rawValue, formatCount);
      if (storage === null || rawValue === null || rawValue === undefined) return null;
      return { key, text: `Total storage: up to ${storage}`, enabled: true };
    }
    case "api_access": {
      const allowed = featureValue("api_access", features, pricing) === true;
      return { key, text: "API access", enabled: allowed };
    }
    default: {
      // Any admin-visible feature we have no bespoke phrasing for: use its
      // pricing label verbatim (the backend already substituted {value}).
      const label = typeof pricingEntry?.label === "string" ? pricingEntry.label.trim() : "";
      if (!label) return null;
      const feature = features.get(key);
      const enabled = feature?.type === "boolean"
        ? featureValue(key, features, pricing) === true
        : true;
      return { key, text: label, enabled };
    }
  }
}

function orderedKeys(plan) {
  const provided = Array.isArray(plan?.pricingFeatures) ? plan.pricingFeatures : null;
  if (!provided || provided.length === 0) return CORE_ORDER;

  const order = [];
  const seen = new Set();
  provided.forEach((feature) => {
    const key = feature?.key;
    if (typeof key !== "string" || seen.has(key) || FOLDED_KEYS.has(key)) return;
    seen.add(key);
    order.push(key);
  });
  return order.length ? order : CORE_ORDER;
}

/** Full, ordered list of visible limit lines for one plan. */
export function planLineItems(plan, { marketing = false } = {}) {
  const features = featureMap(plan);
  const pricing = pricingMap(plan);
  return orderedKeys(plan)
    .map((key) => lineFor(key, features, pricing, marketing))
    .filter(Boolean);
}

/**
 * Lines to render on a card. Every plan shows its full list in the same order
 * so cards are directly comparable row by row.
 */
export function planCardLines(plan, options) {
  return planLineItems(plan, options);
}
