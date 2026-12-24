"use client";

import styles from "@/components/dashboard/PanelStyles.module.css";
import UsageRow from "@/components/shared/UsageRow";
import PanelLoading, { LoadingValue } from "@/components/shared/PanelLoading";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, ExternalLink, FileText } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button, Card, EmptyState } from "@/components/ui";
import {
  ConfirmCancellation,
  InvoiceRow,
  PaymentMethodCard,
  SubscriptionBanner,
} from "../billing/BillingDetails";
import CheckoutSyncStatus from "../billing/CheckoutSyncStatus";
import PendingChangeBanner from "../billing/PendingChangeBanner";
import dynamic from "next/dynamic";
import UsageByBot from "../billing/UsageByBot";
import PageHeader from "@/components/shared/PageHeader";
import { PricingCards } from "@/components/marketing/PricingCards";
import planFallback from "@/content/plan-fallback.json";
import {
  cancelBillingPlan,
  changeBillingPlan,
  getBillingInvoices,
  getBillingOverview,
  getBillingPortalUrl,
  resumeBillingPlan,
} from "@/lib/api/billing.api";
import { getErrorMessage } from "@/lib/api-errors";

const number = new Intl.NumberFormat("en-US");
const FALLBACK_PLANS = planFallback.plans;
const PlanChangeDialog = dynamic(() => import("../billing/PlanChangeDialog"), {
  ssr: false,
  loading: () => <p role="status" className="sr-only">Loading plan preview…</p>,
});

function feature(plan, key) {
  return plan?.features?.find((item) => item.key === key);
}

function numericFeature(plan, key) {
  const item = feature(plan, key);
  return typeof item?.value === "number" && Number.isFinite(item.value) ? item : null;
}

function price(plan) {
  if (typeof plan?.priceCents !== "number" || !plan.currency) return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: plan.currency,
    maximumFractionDigits: 0,
  }).format(plan.priceCents / 100);
}

function periodLabel(period) {
  if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(period || "")) return null;
  const [year, month, day] = period.split("-").map(Number);
  return `Cycle starts ${new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)))}`;
}

function UsageMeter({ item, onUpgrade, upgradeDisabled }) {
  if (!item || typeof item.used !== "number") return null;
  const percent = item.value > 0 ? Math.min(100, (item.used / item.value) * 100) : 100;
  const reached = item.used >= item.value;
  const high = percent >= 80;

  return (
    <div className="space-y-4">
      <UsageRow
        label="Conversation usage this billing cycle"
        used={item.used}
        limit={item.value}
        summary={`${number.format(item.used)} of ${number.format(item.value)} conversations`}
      >
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Conversations this billing cycle
            </p>
            <p className="mt-1 text-[28px] leading-[34px] font-semibold tracking-tight tabular-nums">
              {number.format(item.used)}{" "}
              <span className="text-sm font-normal text-muted-foreground">
                of {number.format(item.value)} conversations
              </span>
            </p>
          </div>
          <p className="text-sm font-medium text-muted-foreground">
            {number.format(Math.max(0, item.value - item.used))} left this cycle
          </p>
        </div>
      </UsageRow>
      {high && (
        <div
          role="status"
          className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm ${reached ? "border-destructive/25 bg-destructive-bg text-destructive" : "border-warning/25 bg-warning-bg text-warning-foreground"}`}
        >
          <span className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {reached
              ? "Limit reached. New visitors will see an unavailable message."
              : "You are approaching your conversation limit for this cycle."}
          </span>
          <Button type="button" variant="secondary" onClick={onUpgrade} disabled={upgradeDisabled}>
            Upgrade
          </Button>
        </div>
      )}
    </div>
  );
}

function CurrentPlan({
  plan,
  period,
  pendingTargetPlan,
  pendingChange,
  onKeepCurrent,
  onCancel,
  onResume,
  actionPending,
  onUpgrade,
  upgradeDisabled,
}) {
  const conversations = numericFeature(plan, "conversations");
  const bots = numericFeature(plan, "bots");
  const activeBots = plan.bots_active ?? bots?.used;
  const pausedBots = plan.bots_paused;
  const messages = numericFeature(plan, "messages_per_conversation");
  const branding = feature(plan, "remove_branding");
  const planPrice = price(plan);

  return (
    <Card className="min-w-0 space-y-4 p-5">
      <SubscriptionBanner
        plan={plan}
        onCancel={onCancel}
        onResume={onResume}
        actionPending={actionPending}
      />
      <PendingChangeBanner
        currentPlan={plan}
        targetPlan={pendingTargetPlan}
        pending={pendingChange}
        onKeepCurrent={onKeepCurrent}
      />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-semibold">{plan.name}</h2>
          </div>
          {planPrice && (
            <p className="text-[28px] leading-[34px] font-semibold tracking-tight tabular-nums">
              {planPrice}
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                / {plan.billingInterval}
              </span>
            </p>
          )}
        </div>
        {periodLabel(period) && (
          <span className="text-xs text-muted-foreground">{periodLabel(period)}</span>
        )}
      </div>

      {conversations ? (
        <UsageMeter item={conversations} onUpgrade={onUpgrade} upgradeDisabled={upgradeDisabled} />
      ) : (
        <p className="text-sm text-muted-foreground">Conversation usage is not available yet.</p>
      )}

      <div className="grid gap-4 border-t pt-4 sm:grid-cols-3">
        {bots && typeof bots.used === "number" && (
          <div>
            <UsageRow
              label="Bots"
              used={activeBots}
              limit={bots.value}
              countLimit
              summary={`${number.format(activeBots)} / ${bots.value === null ? "Unlimited" : number.format(bots.value)}${Number.isFinite(pausedBots) ? " · " + number.format(pausedBots) + " paused" : ""}`}
            >
              <div>
                <p className="text-sm text-muted-foreground">Bots</p>
                <p className="mt-1 text-[28px] leading-[34px] font-semibold tracking-tight tabular-nums">
                  {number.format(activeBots)}{" "}
                  <span className="text-sm font-normal text-muted-foreground">
                    / {bots.value === null ? "Unlimited" : number.format(bots.value)}
                    {Number.isFinite(pausedBots) && <> · {number.format(pausedBots)} paused</>}
                  </span>
                </p>
              </div>
            </UsageRow>
            {bots.value !== null && activeBots > bots.value && (
              <p className="mt-2 text-xs font-medium text-destructive">
                You have more bots than this plan allows.
              </p>
            )}
          </div>
        )}
        {messages && (
          <div>
            <p className="text-sm text-muted-foreground">Max messages per conversation</p>
            <p className="mt-1 text-[28px] leading-[34px] font-semibold tabular-nums">{number.format(messages.value)}</p>
          </div>
        )}
        {typeof branding?.value === "boolean" && (
          <div>
            <p className="text-sm text-muted-foreground">Powered-by badge</p>
            <p className="mt-1 text-base font-semibold tabular-nums">{branding.value ? "Removed" : "Shown"}</p>
          </div>
        )}
      </div>
      {plan.canManageSubscription && !plan.cancelAtPeriodEnd && plan.subscriptionStatus !== "canceled" && (
        <div className="flex flex-wrap justify-end border-t pt-4">
          <Button type="button" variant="secondary" onClick={onCancel} disabled={actionPending}>
            Cancel subscription
          </Button>
        </div>
      )}
    </Card>
  );
}

export function CurrentPlanLoading({ onRetry }) {
  return (
    <Card aria-busy={!onRetry} className="min-h-[26rem] min-w-0 space-y-4 p-5 sm:min-h-80">
      <h2 className="text-base font-semibold">Current plan</h2>
      {onRetry ? <PanelLoading inline className="min-h-52" onRetry={onRetry} /> : (
        <>
          <div className="text-[28px] leading-[34px] font-semibold"><LoadingValue /></div>
          <UsageRow loading label="Conversations this billing cycle" />
          <div className="grid gap-4 border-t pt-4 sm:grid-cols-3">
            <UsageRow loading label="Bots" />
            {["Max messages per conversation", "Powered-by badge"].map((label) => (
              <div key={label}>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="mt-1 text-[28px] leading-[34px] font-semibold"><LoadingValue /></p>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}

export default function BillingPage() {
  const queryClient = useQueryClient();
  const [pendingAction, setPendingAction] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showAllInvoices, setShowAllInvoices] = useState(false);
  const query = useQuery({
    queryKey: ["billing", "overview"],
    queryFn: ({ signal }) => getBillingOverview(signal),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
  useEffect(() => {
    if (!query.data?.currentPlan || query.isFetching) return;

    const url = new URL(window.location.href);
    const planKey = url.searchParams.get("plan");
    if (!planKey) return;

    const plan = query.data.availablePlans?.find((item) => item.key === planKey);
    url.searchParams.delete("plan");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);

    if (plan) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Open the requested pricing plan after billing loads.
      setSelectedPlan({ ...plan, trigger: document.activeElement });
    }
  }, [query.data, query.isFetching]);

  const invoicesQuery = useQuery({
    queryKey: ["billing", "invoices"],
    queryFn: ({ signal }) => getBillingInvoices(signal),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
  const changePlan = useMutation({
    mutationFn: changeBillingPlan,
    onSuccess: async (result) => {
      const checkoutUrl = result.checkout_url || result.checkoutUrl;
      if (result.action === "checkout" && checkoutUrl) {
        window.location.assign(checkoutUrl);
        return;
      }
      setSelectedPlan(null);
      const message =
        {
          updated: "Your plan has been updated.",
          canceled_at_period_end: "Your subscription will end after the current billing period.",
          cancellation_pending: "Your subscription is already set to end this billing period.",
          downgrade_scheduled: "Your plan change is scheduled for the end of this billing period.",
          pending_change_canceled: "Your scheduled plan change has been canceled.",
          unchanged: "You are already on this plan.",
        }[result.action] || "Billing settings updated.";
      toast.success(message);
      await queryClient.invalidateQueries({ queryKey: ["billing"] });
    },
    onError: (error) => toast.error(getErrorMessage(error, "Could not update your plan.")),
  });
  const runBillingAction = async (name, action, successMessage, updateOverview) => {
    setPendingAction(name);
    try {
      await action();
      if (updateOverview) {
        queryClient.setQueryData(["billing", "overview"], updateOverview);
      }
      toast.success(successMessage);
      await queryClient.invalidateQueries({ queryKey: ["billing"] });
      if (updateOverview) {
        queryClient.setQueryData(["billing", "overview"], updateOverview);
      }
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not update billing settings."));
    } finally {
      setPendingAction("");
    }
  };

  const manageBillingAccount = async () => {
    setPendingAction("portal");
    let portalTab;
    try {
      portalTab = window.open("about:blank", "_blank");
      if (!portalTab) throw new Error("Please allow pop-ups to open your billing account.");
      portalTab.opener = null;
      const url = await getBillingPortalUrl();
      portalTab.location.assign(url);
    } catch (error) {
      portalTab?.close();
      toast.error(getErrorMessage(error, "Could not open your billing account."));
    } finally {
      setPendingAction("");
    }
  };

  const retry = !query.data && query.isError ? query.refetch : undefined;
  const loading = query.isPending || Boolean(retry);
  const { currentPlan, availablePlans = [], period, usageByBot } = query.data || {};
  if (!loading && !currentPlan) {
    return (
      <div className={`${styles.surface} ${styles.overviewScale} space-y-4`}>
        <PageHeader
          title="Usage & Billing"
          description="Your plan and conversation usage this billing cycle."
        />
        <EmptyState
          className={styles.empty}
          title="No plan details yet"
          body="Your billing information is not available right now."
        />
      </div>
    );
  }

  const plans = loading ? FALLBACK_PLANS : availablePlans;
  const pendingTargetPlan = currentPlan?.pendingPlanChange
    ? availablePlans.find((plan) => plan.key === currentPlan.pendingPlanChange.planKey)
    : null;
  const paidInvoices = invoicesQuery.data?.filter(
    (invoice) =>
      !invoice.status ||
      ["paid", "completed", "refunded", "disputed"].includes(invoice.status),
  ) ?? [];

  return (
    <div className={`${styles.surface} ${styles.overviewScale} space-y-4`}>
      <PageHeader
        title="Usage & Billing"
        description="Your plan and conversation usage this billing cycle."
        actions={
          currentPlan ? (
            <div className="flex flex-wrap items-center gap-3">
              {query.isFetching && (
                <span role="status" className="text-xs text-muted-foreground">
                  Refreshing...
                </span>
              )}
              {currentPlan.hasBillingPortal && (
                <Button
                  loadingLabel="Opening..."
                  loading={pendingAction === "portal"}
                  type="button"
                  variant="secondary"
                  onClick={manageBillingAccount}
                  disabled={pendingAction === "portal"}
                >
                  Manage billing
                  <ExternalLink className="size-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          ) : undefined
        }
      />
      {currentPlan ? (
        <>
          <Suspense fallback={null}>
            <CheckoutSyncStatus currentPlan={currentPlan} />
          </Suspense>
          <CurrentPlan
            plan={currentPlan}
            period={period}
            pendingTargetPlan={pendingTargetPlan}
            pendingChange={changePlan.isPending && changePlan.variables === currentPlan.key}
            onKeepCurrent={() => changePlan.mutate(currentPlan.key)}
            onCancel={() => setConfirmation({ trigger: document.activeElement })}
            onResume={() =>
              runBillingAction(
                "resume",
                resumeBillingPlan,
                "Your subscription will continue.",
                (overview) =>
                  overview
                    ? {
                        ...overview,
                        currentPlan: {
                          ...overview.currentPlan,
                          cancelAtPeriodEnd: false,
                        },
                      }
                    : overview,
              )
            }
            actionPending={pendingAction === "cancel" || pendingAction === "resume"}
            upgradeDisabled={
              !availablePlans.some(
                (plan) => plan.canCheckout && plan.priceCents > currentPlan.priceCents,
              )
            }
            onUpgrade={() => {
              const plan = availablePlans.find(
                (candidate) => candidate.canCheckout && candidate.priceCents > currentPlan.priceCents,
              );
              if (plan) setSelectedPlan({ ...plan, trigger: document.activeElement });
            }}
          />

          {numericFeature(currentPlan, "bots")?.used >= 2 && (
            <UsageByBot
              items={usageByBot}
              conversationTotal={numericFeature(currentPlan, "conversations")?.used}
            />
          )}
        </>
      ) : (
        <CurrentPlanLoading onRetry={retry} />
      )}

      <section aria-labelledby="plans-heading" className={`${styles.plans} space-y-4`}>
        <div>
          <h2 id="plans-heading" className="text-base font-semibold">
            Plans
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Choose the plan that fits your visitors. Upgrades apply immediately; downgrades and
            switching to Free take effect at period end.
          </p>
        </div>
        {plans.length ? (
          <div className={loading ? styles.planList : undefined} aria-busy={query.isPending}>
            <PricingCards
              mode="dashboard"
              plans={plans}
              currentPlan={currentPlan}
              loading={loading}
              onSelectPlan={(plan) =>
                setSelectedPlan({ ...plan, trigger: document.activeElement })
              }
              pendingPlanKey={changePlan.isPending ? changePlan.variables : ""}
            />
            {loading && (
              <div className="grid gap-4 lg:grid-cols-3">
                {plans.map((plan) => (
                  <PanelLoading key={plan.key} title={plan.name} onRetry={retry} className="min-h-0 p-5" />
                ))}
              </div>
            )}
          </div>
        ) : (
          <EmptyState
            className={styles.empty}
            title="No plans available"
            body="Available plans will appear here when published."
          />
        )}
      </section>

      <section aria-labelledby="billing-heading" className="space-y-4">
        <div>
          <h2 id="billing-heading" className="text-base font-semibold">
            Billing
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Manage payment details and view your payment history.
          </p>
        </div>
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <PaymentMethodCard
            canManage={currentPlan?.canManageSubscription}
            loading={query.isPending}
            onRetry={retry}
          />
          <Card className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="size-4 text-primary" aria-hidden="true" />
                <h2 className="text-base font-semibold">Invoices</h2>
              </div>
              {currentPlan?.hasBillingPortal && (
                <Button
                  loadingLabel="Opening..."
                  loading={pendingAction === "portal"}
                  type="button"
                  variant="ghost"
                  onClick={manageBillingAccount}
                  disabled={pendingAction === "portal"}
                >
                  View receipts in billing portal
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </Button>
              )}
            </div>
            {invoicesQuery.isPending ? (
              <PanelLoading inline className="min-h-40" />
            ) : !invoicesQuery.data && invoicesQuery.isError ? (
              <PanelLoading inline className="min-h-40" onRetry={invoicesQuery.refetch} />
            ) : paidInvoices.length ? (
              <div>
                <ul id="billing-invoices" className="divide-y divide-border border-t pt-3">
                  {(showAllInvoices ? paidInvoices : paidInvoices.slice(0, 5)).map(
                    (invoice) => (
                      <InvoiceRow
                        key={invoice.id}
                        invoice={invoice}
                        pending={pendingAction === `invoice-${invoice.id}`}
                        onDownload={async () => {
                          setPendingAction(`invoice-${invoice.id}`);
                          try {
                            window.location.assign(
                              invoice.downloadUrl,
                            );
                          } catch (error) {
                            toast.error(getErrorMessage(error, "Could not open invoice PDF."));
                          } finally {
                            setPendingAction("");
                          }
                        }}
                      />
                    ),
                  )}
                </ul>
                {paidInvoices.length > 5 && (
                  <Button
                    type="button"
                    variant="ghost"
                    className="mt-3 w-full"
                    aria-expanded={showAllInvoices}
                    aria-controls="billing-invoices"
                    onClick={() => setShowAllInvoices((value) => !value)}
                  >
                    {showAllInvoices ? "Show less" : `Show all (${paidInvoices.length})`}
                  </Button>
                )}
              </div>
            ) : (
              <EmptyState className={styles.insetEmpty} title="No invoices yet" body="Your invoices will appear here." />
            )}
          </Card>
        </div>
      </section>
      {selectedPlan && currentPlan && (
        <PlanChangeDialog
          plan={selectedPlan}
          currentPlan={currentPlan}
          pending={changePlan.isPending}
          onClose={() => setSelectedPlan(null)}
          onConfirm={(plan) => changePlan.mutateAsync(plan.key)}
        />
      )}
      {currentPlan && (
        <ConfirmCancellation
          confirmation={confirmation}
          plan={currentPlan}
          onClose={() => setConfirmation(null)}
          onConfirm={() => {
            const selected = confirmation?.plan;
            setConfirmation(null);
            if (selected) changePlan.mutate(selected.key);
            else
              runBillingAction(
                "cancel",
                cancelBillingPlan,
                "Cancellation scheduled for the end of this billing period.",
              );
          }}
        />
      )}
    </div>
  );
}


