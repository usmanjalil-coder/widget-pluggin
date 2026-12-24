"use client";

import { dashboardPrice } from "@/lib/plan-display";
import { planCardLines } from "@/lib/pricing-lines";
import PricingLine from "@/components/shared/PricingLine";
import { memo } from "react";
import Link from "next/link";
import { MarketingPricingCards } from "./MarketingPricingCards";
export { PricingComparison } from "./MarketingPricingCards";
import { Check } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import { Tooltip } from "@/components/ui/tooltip";
import { billingDate } from "@/lib/billing-date";
import PlanDescription from "./PlanDescription";

function DashboardPlanCard({ primary, plan, currentPlan, onSelectPlan, pending, highestPrice, loading }) {
  const isCurrent = !loading && plan.key === currentPlan?.key;
  const isDowngrade =
    !loading && Boolean(currentPlan) && plan.priceCents < currentPlan.priceCents;
  const isPaidDowngrade = isDowngrade && plan.priceCents > 0;
  const scheduled =
    !loading &&
    (currentPlan?.pendingPlanChange?.planKey === plan.key ||
      (plan.key === "free" && currentPlan?.cancelAtPeriodEnd));
  const paymentBlocked =
    !loading && ["past_due", "paused"].includes(currentPlan?.subscriptionStatus);
  const cancellationBlocksDowngrade =
    !loading && currentPlan?.cancelAtPeriodEnd && isPaidDowngrade;
  const lines = planCardLines(plan, { marketing: true });
  const effectiveDate = loading
    ? null
    : billingDate(currentPlan?.pendingPlanChange?.effectiveAt || currentPlan?.currentPeriodEnd);
  const price = dashboardPrice(plan);
  const action = loading
    ? plan.key === "free"
      ? "Switch to Free"
      : "Change plan"
    : isCurrent
      ? "Current plan"
      : plan.priceCents > (currentPlan?.priceCents ?? 0)
        ? "Upgrade"
        : plan.key === "free"
          ? "Switch to Free"
          : isDowngrade
            ? "Downgrade"
            : "Change plan";
  const cardClassName =
    "flex min-w-0 flex-col rounded-xl border p-6 shadow-sm " +
    (isCurrent
      ? "border-primary bg-primary/5 ring-2 ring-primary"
      : highestPrice
        ? "border-primary/30 bg-card"
        : "border-border bg-card");

  return (
    <article className={cardClassName}>
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1">
          <h3 className="text-lg font-semibold">{plan.name}</h3>
          {plan.description && <PlanDescription name={plan.name} description={plan.description} />}
        </div>
        {isCurrent && (
          <Badge tone="info">
            <Check aria-hidden="true" />
            Current plan
          </Badge>
        )}
      </div>
      {price && (
        <p className="mt-5 text-3xl font-semibold tracking-tight">
          {price}
          <span className="ml-1 text-sm font-normal text-muted-foreground">
            / {plan.billingInterval}
          </span>
        </p>
      )}
      <div className="mt-6 flex-1 space-y-3 border-t pt-5">
        {lines.map((line) => (
          <PricingLine key={line.key} text={line.text} enabled={line.enabled} />
        ))}
      </div>
      {loading ? (
        <div className="mt-7 space-y-2 text-center">
          <Button type="button" variant="secondary" disabled className="w-full">
            {action}
          </Button>
        </div>
      ) : isCurrent ? (
        <p className="mt-7 flex min-h-10 items-center justify-center gap-2 text-sm font-medium text-primary">
          <Check className="size-4" aria-hidden="true" />
          Your current plan
        </p>
      ) : scheduled ? (
        <p className="mt-7 flex min-h-10 items-center justify-center text-sm text-muted-foreground">
          Scheduled for {effectiveDate || "period end"}
        </p>
      ) : paymentBlocked ? (
        <div className="mt-7 space-y-2 text-center">
          <Button variant="secondary" type="button" className="w-full" disabled>
            {action}
          </Button>
          <p className="text-[13px] text-muted-foreground">
            Update your payment method to change plans.{" "}
            <a
              href="#payment-method"
              className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Payment settings
            </a>
          </p>
        </div>
      ) : cancellationBlocksDowngrade ? (
        <p className="mt-7 flex min-h-10 items-center justify-center text-center text-[13px] text-muted-foreground">
          Keep your subscription to change plans.
        </p>
      ) : (
        <div className="mt-7 space-y-2 text-center">
          <Tooltip
            content={
              !plan.canCheckout ? "Online checkout isn’t configured for this plan yet." : undefined
            }
            disabled={!plan.canCheckout}
            label="Not configured"
            triggerClassName="w-full"
          >
            <Button
              loadingLabel="Updating…"
              loading={pending}
              type="button"
              variant={primary ? "primary" : "secondary"}
              disabled={pending || !plan.canCheckout}
              onClick={() => onSelectPlan?.(plan)}
              className="w-full"
            >
              {plan.canCheckout ? action : "Not configured"}
            </Button>
          </Tooltip>
          {plan.key === "free" && effectiveDate && (
            <p className="text-xs text-muted-foreground">Takes effect {effectiveDate}</p>
          )}
        </div>
      )}
    </article>
  );
}
export const PricingCards = memo(function PricingCards({
  mode,
  plans,
  currentPlan,
  onSelectPlan,
  pendingPlanKey,
  loading = false,
}) {
  if (mode === "dashboard") {
    const upgrade = plans.find((plan) => plan.canCheckout && plan.priceCents > (currentPlan?.priceCents ?? 0));
    return (
      <div className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <DashboardPlanCard
              key={plan.key}
              primary={plan === upgrade}
              plan={plan}
              highestPrice={plan.priceCents === Math.max(...plans.map((item) => item.priceCents))}
              currentPlan={currentPlan}
              onSelectPlan={onSelectPlan}
              pending={pendingPlanKey === plan.key}
              loading={loading}
            />
          ))}
        </div>
        <Button asChild variant="link">
          <Link href="/pricing">Compare all features</Link>
        </Button>
      </div>
    );
  }

  return <MarketingPricingCards plans={plans} />;
});
