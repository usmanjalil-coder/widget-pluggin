"use client";

import { useQuery } from "@tanstack/react-query";
import { listDocuments } from "@/lib/api/bots.api";
import { listLeads } from "@/lib/api/leads.api";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronRight,
  Code2,
  MessageSquare,
  Sparkles,
  Users,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import useDelayedLoading from "./useDelayedLoading";

const number = new Intl.NumberFormat("en-US");

export function StatCard({ label, value, icon: Icon, href, helper, loading = false }) {
  return (
    <Link
      href={href}
      aria-label={`${label}: ${loading ? "Loading" : number.format(value)}. ${helper}`}
      className="group block min-w-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Card className="h-full min-w-0 p-5 transition-[border-color,box-shadow] group-hover:border-primary/40 group-hover:shadow-md group-focus-visible:border-primary motion-reduce:transition-none sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2 text-sm font-medium text-muted-foreground">
            <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {label}
          </span>
          <ArrowRight
            className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </div>
        <p className="mt-5 text-3xl font-semibold tracking-normal tabular-nums text-foreground sm:text-4xl">
          {loading ? "—" : number.format(value)}
        </p>
        <p className="mt-2 text-[13px] text-muted-foreground">{helper}</p>
      </Card>
    </Link>
  );
}

function cycleDate(period) {
  if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(period || "")) return null;
  const [year, month, day] = period.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function UsageCard({ billing, billingLoading, billingError, usagePercent }) {
  const showLoading = useDelayedLoading(billingLoading);
  const plan = billing?.currentPlan;
  const conversations = plan?.features?.find((item) => item.key === "conversations");
  const used = conversations?.used;
  const limit = conversations?.value;
  const hasCounts = typeof used === "number" && typeof limit === "number";
  const percent = hasCounts
    ? limit > 0
      ? Math.min(100, Math.max(0, (used / limit) * 100))
      : 100
    : typeof usagePercent === "number"
      ? Math.min(100, Math.max(0, usagePercent))
      : null;
  const reached = hasCounts ? used >= limit : percent >= 100;
  const high = percent >= 80;
  const start = cycleDate(billing?.period);

  return (
    <Card className="min-h-80 min-w-0 space-y-6" aria-busy={billingLoading}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Conversation usage</h2>
          <p className="mt-1 text-[13px] text-muted-foreground">
            {plan?.name ? `${plan.name} plan · This cycle · Across all bots` : "This cycle · Across all bots"}
          </p>
        </div>
        {start && <span className="text-xs text-muted-foreground">Cycle started {start}</span>}
      </div>
      {billingLoading ? (
        <div className="flex min-h-48 items-center justify-center">
          <DelayedLoadingIndicator visible={showLoading} />
        </div>
      ) : (
        <>
          <div className="space-y-2">
            {hasCounts ? (
              <>
                <p className="text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
                  {number.format(used)}{" "}
                  <span className="text-base font-normal text-muted-foreground">
                    of {number.format(limit)} conversations
                  </span>
                </p>
                <p className="text-[13px] text-muted-foreground">
                  {number.format(Math.max(0, limit - used))} left this billing cycle
                </p>
              </>
            ) : percent !== null ? (
              <p className="text-2xl font-semibold tracking-tight tabular-nums">
                {Math.round(percent)}%{" "}
                <span className="text-base font-normal text-muted-foreground">
                  of conversation allowance used
                </span>
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                {billingError
                  ? "Usage details are temporarily unavailable."
                  : "Usage details are not available yet."}
              </p>
            )}
          </div>
          {percent !== null && (
            <div
              role="progressbar"
              aria-label="Conversation usage this billing cycle"
              aria-valuemin={0}
              aria-valuemax={hasCounts ? Math.max(1, limit) : 100}
              aria-valuenow={hasCounts ? Math.min(used, Math.max(1, limit)) : percent}
              aria-valuetext={
                hasCounts
                  ? `${number.format(used)} of ${number.format(limit)} conversations`
                  : `${Math.round(percent)}% of conversation allowance used`
              }
              className="h-2.5 overflow-hidden rounded-full bg-primary/15 ring-1 ring-inset ring-primary/10"
            >
              <div
                className={`h-full rounded-full transition-[width] motion-reduce:transition-none ${reached ? "bg-destructive" : high ? "bg-warning" : "bg-primary"}`}
                style={{ width: `${percent}%` }}
              />
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {high && (
              <p
                role="status"
                className={`text-[13px] font-medium ${reached ? "text-destructive" : "text-warning-foreground"}`}
              >
                {reached ? "Limit reached" : "You're close to your limit"}
              </p>
            )}
            {reached && <Button asChild><Link href="/dashboard/billing">Upgrade plan</Link></Button>}
            <Button asChild variant="ghost" className="min-h-10 text-primary">
              <Link href="/dashboard/billing">Manage plan <ChevronRight className="size-4" aria-hidden="true" /></Link>
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}

const sourceFilters = { page: 1, per_page: 10, search: "", status: "all" };

export function GetStartedChecklist({ botId, loading: dashboardLoading = false }) {
  const sources = useQuery({
    queryKey: ["documents", botId, sourceFilters],
    queryFn: ({ signal }) => listDocuments(botId, sourceFilters, signal),
    enabled: Boolean(botId),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
  const botTab = (tab) => botId
    ? `/dashboard/bots/${encodeURIComponent(botId)}?tab=${tab}`
    : "/dashboard/bots?create=1";
  const steps = [
    { label: "Add your content", href: "/dashboard/knowledge", done: sources.data?.stats?.sources > 0, icon: BookOpen },
    { label: "Customize your bot", href: botTab("settings"), icon: Sparkles },
    { label: "Add the snippet to your website", href: botTab("install"), icon: Code2 },
    { label: "Send a test message", href: botTab("appearance"), icon: MessageSquare },
  ];
  const tracked = steps.filter((step) => typeof step.done === "boolean");
  const completed = tracked.filter((step) => step.done).length;
  const loading = dashboardLoading || (Boolean(botId) && sources.isPending);
  const showLoading = useDelayedLoading(loading);

  if (completed === tracked.length && completed > 0 && !loading) {
    return <LatestLeads botId={botId} />;
  }

  return (
    <Card className="min-h-80 min-w-0" aria-busy={loading}>
      <h2 className="text-base font-semibold">Get started</h2>
      {loading ? (
        <div className="flex min-h-64 items-center justify-center">
          <DelayedLoadingIndicator visible={showLoading} />
        </div>
      ) : (
        <>
          <p className="mt-1 text-[13px] text-muted-foreground">
            {sources.isError ? "Setup progress is unavailable." : `${completed} of 4 done`}
          </p>
          {!sources.isError && <progress aria-label="Setup progress" value={completed} max={4} className="mt-2 block h-1.5 w-full overflow-hidden rounded-full appearance-none [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary" />}
          <ul className="mt-5 divide-y">
            {steps.map(({ label, href, done, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="group flex min-h-14 items-center gap-3 rounded-lg py-2 outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${done ? "bg-success-bg text-success-foreground" : "bg-primary/10 text-primary"}`}
                  >
                    {done ? (
                      <Check className="size-4" aria-hidden="true" />
                    ) : (
                      <Icon className="size-4" aria-hidden="true" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1 text-sm font-medium">{label}</span>
                  {done && <span className="text-xs text-success-foreground">Done</span>}
                  <ChevronRight
                    className="size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  );
}

function LatestLeads({ botId }) {
  const leads = useQuery({
    queryKey: ["leads", botId, 1, "", "all"],
    queryFn: ({ signal }) => listLeads(botId, { page: 1, search: "", status: "all" }, signal),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
  const items = leads.data?.items.slice(0, 5) ?? [];
  const showLoading = useDelayedLoading(leads.isPending);
  return (
    <Card className="min-h-80 min-w-0" aria-busy={leads.isPending}>
      <h2 className="text-base font-semibold">Latest leads</h2>
      <p className="mt-1 text-[13px] text-muted-foreground">For your selected bot</p>
      {leads.isPending ? <div className="flex min-h-56 items-center justify-center"><DelayedLoadingIndicator visible={showLoading} /></div> : leads.isError ? (
        <p role="alert" className="my-4 text-sm text-destructive">Latest leads could not be loaded.</p>
      ) : items.length ? (
        <ul className="my-3 divide-y">
          {items.map((lead) => (
            <li key={lead.id} className="flex min-h-10 items-center gap-2 text-sm">
              <span className="min-w-0 flex-1 truncate">{lead.name}</span>
              <Badge tone={lead.status === "done" ? "success" : lead.status === "confirmed" ? "info" : "warning"} className="capitalize">{lead.status}</Badge>
              <time dateTime={lead.createdAt} className="text-xs text-muted-foreground">{leadAge(lead.createdAt)}</time>
            </li>
          ))}
        </ul>
      ) : <p className="my-5 text-sm text-muted-foreground">Your first lead will appear here when a visitor shares their details.</p>}
      <Link href="/dashboard/leads" className="text-sm font-medium text-primary hover:underline">View all leads</Link>
    </Card>
  );
}

function leadAge(date) {
  const minutes = Math.max(0, Math.floor((Date.now() - Date.parse(date)) / 60000));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
  return `${Math.floor(minutes / 1440)}d ago`;
}

function DelayedLoadingIndicator({ visible }) {
  if (!visible) return null;

  return (
    <div role="status" className="inline-flex items-center justify-center">
      <span
        aria-hidden="true"
        className="size-4 animate-spin rounded-full border-2 border-muted-foreground/20 border-t-muted-foreground/60 motion-reduce:hidden"
      />
      <span className="hidden text-xs text-muted-foreground motion-reduce:inline">Loading...</span>
    </div>
  );
}

export const overviewMetrics = [
  {
    label: "Conversations",
    key: "total_conversations",
    icon: MessageSquare,
    href: "/dashboard/conversations",
    zero: "All time · Across all bots",
    helper: "All time · Across all bots",
  },
  {
    label: "Bots",
    key: "total_bots",
    icon: BarChart3,
    href: "/dashboard/bots",
    zero: "Create your first bot",
    helper: "Ready to answer",
  },
  {
    label: "Leads",
    key: "total_leads",
    icon: Users,
    href: "/dashboard/leads",
    zero: "No leads yet",
    helper: "New contacts",
  },
];
