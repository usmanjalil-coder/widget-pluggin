"use client";

import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "@/lib/api/dashboard.api";
import { getBillingOverview } from "@/lib/api/billing.api";
import { getErrorMessage } from "@/lib/api-errors";
import useAccount from "../useAccount";
import OverviewPanel from "../OverviewPanel";
import { useDashboard } from "../dashboard-context";

export default function OverviewPage() {
  const { selectedBotId: contextBotId } = useDashboard();
  const profile = useAccount();
  const dashboardQuery = useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: () => getDashboard(),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
  const selectedBotId = contextBotId || dashboardQuery.data?.bots?.[0]?.public_id ||
    dashboardQuery.data?.bots?.[0]?.id || "";
  const billingQuery = useQuery({
    queryKey: ["billing", "overview"],
    queryFn: ({ signal }) => getBillingOverview(signal),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });

  return (
    <OverviewPanel
      firstName={profile.data?.name?.trim().split(/\s+/)[0]}
      usage={dashboardQuery.data?.usage}
      billing={billingQuery.data}
      billingLoading={billingQuery.isPending}
      billingError={billingQuery.isError}
      selectedBotId={selectedBotId}
      account={dashboardQuery.data?.account}
      loading={dashboardQuery.isPending}
      error={dashboardQuery.error ? getErrorMessage(dashboardQuery.error) : ""}
      onRetry={dashboardQuery.refetch}
    />
  );
}
