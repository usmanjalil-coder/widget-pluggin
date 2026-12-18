"use client";

import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import AccountSettingsPanel from "../AccountSettingsPanel";
import useAccount from "../useAccount";
import { deleteAccount, updateAccount, updatePassword } from "@/lib/api/account.api";
import { getBillingOverview } from "@/lib/api/billing.api";
import { removeAuthToken } from "@/lib/auth-storage";
import { clearQueryCache } from "@/lib/query-client";

export default function AccountPage() {
  const { data: account, loading, error, reload, setData } = useAccount();
  const billing = useQuery({
    queryKey: ["billing", "overview"],
    queryFn: ({ signal }) => getBillingOverview(signal),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
  const onSave = useCallback(
    async (payload) => {
      const saved = await updateAccount(payload);
      await setData(saved);
      return saved;
    },
    [setData],
  );
  const onDeleteAccount = useCallback(async (confirmation) => {
    await deleteAccount(confirmation);
    clearQueryCache();
    removeAuthToken();
    window.location.replace("/login?deleted=1");
  }, []);
  return (
    <AccountSettingsPanel
      account={account}
      planName={billing.data?.currentPlan?.name}
      planKey={billing.data?.currentPlan?.key}
      planLoading={billing.isPending}
      onPlanRetry={!billing.data && billing.isError ? billing.refetch : undefined}
      loading={loading}
      error={error}
      onRetry={reload}
      onSave={onSave}
      onPassword={updatePassword}
      onDeleteAccount={onDeleteAccount}
    />
  );
}
