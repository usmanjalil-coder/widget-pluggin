"use client";

import { useQuery } from "@tanstack/react-query";
import { getBillingOverview } from "@/lib/api/billing.api";

export const PLAN_LIMIT_DEFAULTS = Object.freeze({
  maxFileSizeMb: null,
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

function botCountLabel(limit) {
  return limit === null ? "unlimited bots" : `${limit} ${limit === 1 ? "bot" : "bots"}`;
}

/**
 * Read dashboard entitlements from the shared billing overview cache.
 */
export default function usePlanLimits() {
  const query = useQuery({
    queryKey: ["billing", "overview"],
    queryFn: ({ signal }) => getBillingOverview(signal),
    staleTime: 60_000,
    refetchOnWindowFocus: true,
    retry: false,
  });

  const plan = query.data?.currentPlan;
  const botsAllowance = plan && Object.hasOwn(plan, "bots_allowed")
    ? plan.bots_allowed : feature(plan, "bots")?.value;
  const botsAllowed = count(botsAllowance);
  const botsUsed = count(plan?.bots_used) ?? count(feature(plan, "bots")?.used);
  const ready = Boolean(plan) && botsUsed !== null && (botsAllowance === null || botsAllowed !== null);
  const botsReached = botsAllowed !== null && botsUsed !== null && botsUsed >= botsAllowed;
  const plans = query.data?.availablePlans || [];
  const brandingPlan = plans.find((item) => feature(item, "remove_branding")?.value === true);
  const canRemoveBranding = (plan?.can_remove_branding ?? feature(plan, "remove_branding")?.value) === true;
  let botCreationMessage = query.isPending
    ? "Checking your plan limits…"
    : ready ? "" : "Your plan limits couldn’t be loaded.";

  if (botsReached) {
    const upgrade = plans.find((item) => {
      const limit = feature(item, "bots")?.value;
      return item.key !== plan.key && (limit === null || (count(limit) !== null && limit > botsUsed));
    });
    botCreationMessage = `Your ${plan.name} plan includes ${botCountLabel(botsAllowed)}.`;
    if (upgrade) {
      botCreationMessage += ` Upgrade to ${upgrade.name} for ${botCountLabel(feature(upgrade, "bots").value)}.`;
    }
  }
  const sizeFeature = feature(plan, "max_file_size_mb");
  const uploadsFeature = feature(plan, "file_uploads");
  const crawlFeature = feature(plan, "website_crawling");
  const pagesFeature = feature(plan, "crawl_max_pages");

  const uploadLimit = count(uploadsFeature?.value);
  const uploadUsed = count(uploadsFeature?.used);

  return {
    canCreateBot: ready && !botsReached,
    botCreationMessage,
    refresh: query.refetch,
    botsAllowed,
    botsUsed,
    canRemoveBranding,
    brandingMessage: brandingPlan
      ? `Remove branding on ${brandingPlan.name} and above.`
      : "Remove branding on a plan that includes branding removal.",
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
