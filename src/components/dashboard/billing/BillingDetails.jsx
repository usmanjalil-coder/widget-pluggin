"use client";

import { billingDate } from "@/lib/billing-date";

import { useEffect, useRef } from "react";
import {
  AlertTriangle,
  Check,
  CreditCard,
  Download,
  LoaderCircle,
} from "lucide-react";
import { Badge, Button, Card, EmptyState } from "@/components/ui";
import useDelayedLoading from "../useDelayedLoading";
import DelayedLoadingIndicator from "../DelayedLoadingIndicator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export { billingDate } from "@/lib/billing-date";

export function SubscriptionBanner({
  plan,
  onResume,
  actionPending,
}) {
  const end = billingDate(plan.currentPeriodEnd);
  const failed = plan.subscriptionStatus === "past_due";
  const ending = plan.cancelAtPeriodEnd;
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${failed ? "border-destructive/25 bg-destructive-bg" : ending ? "border-warning/25 bg-warning-bg" : "border-primary/10 bg-card/70"}`}
    >
      <div className="min-w-0 space-y-2" role="status">
        {failed && (
          <p className="flex items-start gap-2 text-sm font-medium text-destructive">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Payment failed. Update your payment method to keep your plan.
          </p>
        )}
        {ending && (
          <p className="flex items-start gap-2 text-sm font-medium text-warning-foreground">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Your plan is set to end{end ? ` on ${end}` : " at the end of this billing period"}.
          </p>
        )}
        {!failed && !ending && (
          <div className="flex flex-wrap items-center gap-3">
            {plan.subscriptionStatus && (
              <Badge tone={plan.subscriptionStatus === "active" ? "success" : "default"}>
                {plan.subscriptionStatus === "active" && <Check aria-hidden="true" />}
                {{ active: "Active", trialing: "Trial", canceled: "Canceled" }[
                  plan.subscriptionStatus
                ] || plan.subscriptionStatus}
              </Badge>
            )}
            {end && ["active", "trialing"].includes(plan.subscriptionStatus) && (
              <span className="text-[13px] text-muted-foreground">
                {plan.subscriptionStatus === "trialing"
                  ? "Trial ends"
                  : plan.canManageSubscription
                    ? "Renews"
                    : "Period ends"}{" "}
                {end}
              </span>
            )}
            {!plan.subscriptionStatus && (
              <span className="text-sm text-muted-foreground">Your current plan and usage</span>
            )}
          </div>
        )}
      </div>
      {plan.canManageSubscription && ending && (
        <div className="flex flex-wrap gap-2">
          <Button className="min-h-10" onClick={onResume} disabled={actionPending}>
            {actionPending ? "Updating…" : "Keep subscription"}
          </Button>
        </div>
      )}
    </div>
  );
}

export function ConfirmCancellation({ confirmation, plan, onClose, onConfirm }) {
  const end = billingDate(plan.currentPeriodEnd);
  const downgrade = Boolean(confirmation?.plan);
  const triggerRef = useRef(null);
  useEffect(() => {
    if (confirmation?.trigger) triggerRef.current = confirmation.trigger;
  }, [confirmation]);
  return (
    <Dialog
      open={Boolean(confirmation)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          triggerRef.current?.focus();
        }}
      >
        <DialogHeader>
          <DialogTitle>{downgrade ? "Switch to Free?" : "Cancel subscription?"}</DialogTitle>
          <DialogDescription className="leading-relaxed">
            You keep access until {end || "the end of your current billing period"}. After that,
            your subscription ends and Free plan limits apply. You can keep your subscription before
            then.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button className="min-h-10" onClick={onClose}>
            Keep subscription
          </Button>
          <Button className="min-h-10" variant="secondary" onClick={onConfirm}>
            {downgrade ? "Switch at period end" : "Confirm cancellation"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function PaymentMethodCard({ canManage, loading = false }) {
  const showLoading = useDelayedLoading(loading);

  return (
    <Card id="payment-method" className="min-w-0 space-y-4 self-start scroll-mt-6">
      <div className="flex items-center gap-3">
        <span className="rounded-lg bg-primary/10 p-2 text-primary">
          <CreditCard className="size-5" aria-hidden="true" />
        </span>
        <h3 className="text-base font-semibold">Payment method</h3>
      </div>
      {loading ? (
        <div className="flex min-h-24 items-center justify-center" aria-busy="true">
          <DelayedLoadingIndicator visible={showLoading} />
        </div>
      ) : canManage ? (
        <p className="text-sm leading-relaxed text-muted-foreground">
          Use Manage billing above to update your card and billing details in the secure billing portal.
        </p>
      ) : (
        <div className="[&>div]:p-4 [&>div>span]:mb-2 [&>div>span]:size-8">
          <EmptyState
            title="No payment method yet"
            body="A payment method is added securely during checkout."
          />
        </div>
      )}
    </Card>
  );
}

export function InvoiceRow({ invoice, pending, onDownload }) {
  const date = billingDate(invoice.issuedAt);
  const title = invoice.description || `Invoice${date ? ` - ${date}` : ""}`;
  const secondary = [date, invoice.number].filter(Boolean).join(" · ") || "Subscription billing";
  const INVOICE_STATUS = {
    paid: { label: "Paid", tone: "success" },
    completed: { label: "Paid", tone: "success" },
    refunded: { label: "Refunded", tone: "neutral" },
    disputed: { label: "Disputed", tone: "warning" },
  };
  const statusInfo = INVOICE_STATUS[invoice?.status] ?? { label: "Paid", tone: "success" };
  return (
    <li className="flex min-w-0 flex-wrap items-center gap-3 py-4">
      <div className="min-w-0">
        <p className="break-words text-sm font-medium">{title}</p>
        <p className="mt-1 text-xs text-muted-foreground">{secondary}</p>
      </div>
      <div className="ml-auto flex flex-col items-end gap-1.5">
        <p className="text-sm font-semibold tabular-nums">
          {new Intl.NumberFormat("en-US", { style: "currency", currency: invoice.currency }).format(
            invoice.amountCents / 100,
          )}
        </p>
        <Badge tone={statusInfo.tone}>{statusInfo.label}</Badge>
      </div>
      {invoice.downloadUrl && <Button
        type="button"
        variant="ghost"
        size="icon-lg"
        aria-label="Download invoice PDF"
        aria-busy={pending}
        title={pending ? "Opening…" : "Download invoice PDF"}
        disabled={pending}
        onClick={onDownload}
      >
        {pending ? (
          <LoaderCircle
            className="size-4 animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
        ) : (
          <Download className="size-4" aria-hidden="true" />
        )}
      </Button>}
    </li>
  );
}

