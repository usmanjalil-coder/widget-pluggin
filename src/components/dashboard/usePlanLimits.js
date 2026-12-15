"use client";

import { useQuery } from "@tanstack/react-query";
import { getBillingOverview } from "@/lib/api/billing.api";

export const PLAN_LIMIT_DEFAULTS = Object.freeze({
  maxFileSizeMb: 10,
  fileUploads: null,
  websiteCrawling: false,
  crawlMaxPages: null,
});

function feature(plan, key) {
  return plan?.features?.find((item) => item.key === key) || null;
}

function count(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

/**
 * Derive the limits the Knowledge Base UI needs from the shared billing
 * overview query (reuses the `["billing","overview"]` cache when present).
 * Falls back to safe defaults while loading or when the plan omits a value.
 */
export default function usePlanLimits() {
  const query = useQuery({
    queryKey: ["billing", "overview"],
    queryFn: ({ signal }) => getBillingOverview(signal),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });

  const plan = query.data?.currentPlan;
  const sizeFeature = feature(plan, "max_file_size_mb");
  const uploadsFeature = feature(plan, "file_uploads");
  const crawlFeature = feature(plan, "website_crawling");
  const pagesFeature = feature(plan, "crawl_max_pages");

  const uploadLimit = count(uploadsFeature?.value);
  const uploadUsed = count(uploadsFeature?.used);

  return {
    loading: query.isPending,
    maxFileSizeMb: count(sizeFeature?.value) ?? PLAN_LIMIT_DEFAULTS.maxFileSizeMb,
    fileUploads:
      uploadLimit === null
        ? null
        : { limit: uploadLimit, used: uploadUsed ?? 0, remaining: Math.max(0, uploadLimit - (uploadUsed ?? 0)) },
    websiteCrawling: crawlFeature?.value === true,
    crawlMaxPages: count(pagesFeature?.value),
  };
}
