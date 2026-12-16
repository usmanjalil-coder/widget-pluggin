"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Button, Input, Label } from "@/components/ui";
import UsageRow from "@/components/shared/UsageRow";
import PanelLoading from "@/components/shared/PanelLoading";
import { getDashboard } from "@/lib/api/dashboard.api";
import { getBillingOverview } from "@/lib/api/billing.api";
import { domainHelp } from "./domain-help";

function useDomainUsage() {
  const overview = useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: ({ signal }) => getDashboard(signal),
    retry: false,
  });
  const metric = overview.data?.usage?.domains;
  const billing = useQuery({
    queryKey: ["billing", "overview"],
    queryFn: ({ signal }) => getBillingOverview(signal),
    enabled: !overview.isPending && !metric,
    retry: false,
  });
  const plan = billing.data?.currentPlan;
  const features = plan?.features;
  const fallback = Array.isArray(features)
    ? features.find((item) => item.key === "domains")
    : features?.domains;
  return {
    loading: overview.isPending || (!metric && billing.isPending),
    error: !metric && billing.isError && !fallback,
    retry: billing.refetch,
    planName: overview.data?.plan?.name ?? plan?.name,
    used: metric ? metric.used : fallback?.used,
    limit: metric ? metric.limit : fallback?.value,
    disabled: (metric ?? fallback)?.enabled === false || (!metric && fallback?.value === false),
  };
}

function validHost(host) {
  if (host.length > 253 || (!host.includes(".") && host !== "localhost")) return false;
  if (!host.split(".").every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) {
    return false;
  }
  try {
    return new URL("https://" + host).hostname === host;
  } catch {
    return false;
  }
}

export default function AllowedDomains({ domains, savedCount, onChange, error }) {
  const usage = useDomainUsage();
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  if (usage.loading) {
    return (
      <>
        <header>
          <h2 id="domains-title">Allowed domains</h2>
          <p>Websites authorized to load this bot’s widget.</p>
        </header>
        <UsageRow label="Account usage" loading />
        <PanelLoading inline className="min-h-28" label="Loading domain usage" />
      </>
    );
  }

  // The quota includes other bots. Only this bot's unsaved changes affect the displayed total.
  const used = Number.isFinite(usage.used)
    ? Math.max(0, usage.used - savedCount) + domains.length
    : undefined;
  const full = Number.isFinite(usage.limit) && (used ?? domains.length) >= usage.limit;
  const blocked = full || usage.disabled;

  function addDomains() {
    if (blocked) return;
    const hosts = text.toLowerCase().split(",").map((item) => item.trim());
    if (!hosts.every(validHost)) {
      setMessage("Enter a valid hostname without http://, https:// or paths (e.g. example.com).");
      return;
    }
    const combined = [...domains.map((host) => host.toLowerCase()), ...hosts];
    if (new Set(combined).size !== combined.length) {
      setMessage("Each hostname can only be added once.");
      return;
    }
    if (Number.isFinite(usage.limit) && (used ?? domains.length) + hosts.length > usage.limit) {
      setMessage("These domains would exceed your plan limit.");
      return;
    }
    onChange([...domains, ...hosts]);
    setText("");
    setMessage("");
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-x-3">
        <h2 id="domains-title">Allowed domains</h2>
        {blocked && (
          <Button asChild variant="link">
            <Link href="/dashboard/billing">Upgrade for more</Link>
          </Button>
        )}
      </div>
      <p className="-mt-2 text-[13px] text-muted-foreground" aria-live="polite">
        {usage.disabled ? "Allowed domains are unavailable on this plan."
          : full ? "Domain limit reached" + (usage.planName ? " on " + usage.planName + " plan." : ".")
          : "Websites authorized to load this bot’s widget."}
      </p>
      {!usage.disabled && <UsageRow label="Account usage" used={used} limit={usage.limit} countLimit />}
      {usage.error && <PanelLoading inline onRetry={usage.retry} />}
      <div>
        <Label className="sr-only" htmlFor="allowed-domains">Domain hosts</Label>
        <div className="flex items-center gap-2">
          <Input
            id="allowed-domains"
            disabled={blocked}
            value={text}
            placeholder={usage.disabled ? "Unavailable" : full ? "Domain limit reached" : "e.g. example.com"}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-invalid={Boolean(message || error)}
            aria-describedby={message || error ? "domain-error domains-help" : "domains-help"}
            onChange={(event) => {
              setText(event.target.value);
              setMessage("");
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addDomains();
              }
            }}
          />
          <Button
            variant="secondary"
            type="button"
            disabled={blocked}
            onClick={addDomains}
            aria-label="Add domain"
          >
            <span className="sm:hidden">Add</span>
            <span className="hidden sm:inline">Add domain</span>
          </Button>
        </div>
        {(message || error) && (
          <p role="alert" id="domain-error" className="mt-1 text-xs text-destructive">{message || error}</p>
        )}
      </div>
      {domains.length > 0 && (
        <ul className="divide-y rounded-lg border bg-muted">
          {domains.map((host, index) => (
            <li key={host + index} className="flex items-center justify-between gap-3 px-3 py-1 text-sm">
              <span className="min-w-0 wrap-anywhere">{host}</span>
              <Button
                type="button"
                variant="ghost"
                aria-label={"Remove " + host}
                onClick={() => {
                  setMessage("");
                  onChange(domains.filter((_, i) => i !== index));
                }}
              >
                Remove
              </Button>
            </li>
          ))}
        </ul>
      )}
      <p id="domains-help" className="text-xs text-muted-foreground">
        {!domains.length && domainHelp + " "}
        <span className="text-foreground">www.example.com</span> and{" "}
        <span className="text-foreground">example.com</span> are different hosts.
      </p>
    </div>
  );
}
