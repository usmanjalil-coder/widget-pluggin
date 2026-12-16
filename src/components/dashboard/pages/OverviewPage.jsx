"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "@/lib/api/dashboard.api";
import { getBillingOverview } from "@/lib/api/billing.api";
import { listDocuments } from "@/lib/api/bots.api";
import useAccount from "../useAccount";
import OverviewPanel from "../OverviewPanel";
import { useDashboard } from "../dashboard-context";

const refresh = {
  staleTime: 0,
  refetchOnMount: "always",
  refetchOnWindowFocus: "always",
  retry: false,
};
const filters = { page: 1, per_page: 10, search: "", status: "all" };

export default function OverviewPage() {
  const { selectedBotId, selectedBot } = useDashboard();
  const profile = useAccount();
  const overview = useQuery({
    ...refresh,
    queryKey: ["dashboard", "overview"],
    queryFn: ({ signal }) => getDashboard(signal),
  });
  const billing = useQuery({
    ...refresh,
    queryKey: ["billing", "overview"],
    queryFn: ({ signal }) => getBillingOverview(signal),
  });
  const bot = selectedBot ?? overview.data?.bots?.[0];
  const botId = selectedBotId || bot?.public_id || bot?.id;
  const needsSources =
    Boolean(botId) && (overview.data?.checklist ?? bot?.checklist)?.content == null;
  const sources = useQuery({
    ...refresh,
    queryKey: ["documents", botId, filters],
    queryFn: ({ signal }) => listDocuments(botId, filters, signal),
    enabled: needsSources,
  });

  const { refetch: refreshOverview } = overview;
  const { refetch: refreshBilling } = billing;
  const { refetch: refreshSources } = sources;
  useEffect(() => {
    // React Query handles tab visibility. A visible window can also regain focus.
    function onFocus() {
      const options = { cancelRefetch: false };
      refreshOverview(options);
      refreshBilling(options);
      if (needsSources) refreshSources(options);
    }
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [refreshOverview, refreshBilling, refreshSources, needsSources]);

  return (
    <OverviewPanel
      firstName={profile.data?.name?.trim().split(/\s+/)[0]}
      overview={overview}
      billing={billing}
      sources={sources}
      bot={bot}
      botId={botId}
    />
  );
}
