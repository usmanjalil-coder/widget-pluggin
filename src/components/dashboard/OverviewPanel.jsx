"use client";

import { Button, Card } from "@/components/ui";
import PageHeader from "@/components/shared/PageHeader";
import StatCard from "@/components/shared/StatCard";
import {
  GetStartedChecklist,
  overviewMetrics,
  UsageCard,
} from "./OverviewCards";

export default function OverviewPanel({
  usage,
  account,
  loading,
  error,
  onRetry,
  billing,
  billingLoading,
  billingError,
  selectedBotId,
  firstName,
}) {
  const counts = overviewMetrics.map((metric) => ({
    ...metric,
    value: Number(account?.[metric.key] ?? 0),
  }));
  const statsLoading = loading || (Boolean(error) && !account);

  return (
    <section aria-label="Overview" className="space-y-8">
      <PageHeader title={firstName ? `Welcome back, ${firstName}` : "Welcome back"} description="Your activity and usage across all bots." />
      {error && (
        <Card>
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
          <Button type="button" className="mt-4 min-h-10" onClick={onRetry}>
            Retry
          </Button>
        </Card>
      )}
      <div
        className="grid gap-4 md:grid-cols-3"
        aria-label="Account statistics"
        aria-busy={loading}
      >
        {counts.map((metric) => (
          <StatCard
            key={metric.key}
            label={metric.label}
            value={metric.value}
            icon={metric.icon}
            href={metric.href}
            helper={statsLoading ? metric.helper : metric.value === 0 ? metric.zero : metric.helper}
            loading={statsLoading}
          />
        ))}
      </div>
      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        <UsageCard
          billing={billing}
          billingLoading={billingLoading}
          billingError={billingError}
          usagePercent={usage?.percent}
        />
        <GetStartedChecklist botId={selectedBotId} loading={loading} />
      </div>
    </section>
  );
}
