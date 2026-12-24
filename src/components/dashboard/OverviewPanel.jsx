"use client";

import Link from "next/link";
import { Bot, CircleAlert, Code2, MessageSquare, Users } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import PanelLoading from "@/components/shared/PanelLoading";
import StatCard from "@/components/shared/StatCard";
import StatusStrip from "@/components/shared/StatusStrip";
import CreateBotButton, { CREATE_BOT_PATH, CreateBotGate } from "./CreateBotButton";
import {
  ActivityCard,
  GetStartedChecklist,
  LatestConversations,
  UsageCard,
} from "./OverviewCards";
import { activityDays, age, planDetails } from "./overview-data";

const billingPath = "/dashboard/billing";
const format = (value) => value.toLocaleString("en-US");
const usagePct = (used, limit) => {
  const percent = (100 * used) / limit;
  return percent > 0 && percent < 1 ? "<1%" : `${Math.floor(percent)}%`;
};

function WidgetStatus({ widget, href }) {
  if (typeof widget?.installed !== "boolean") return null;
  const ping = age(widget.last_ping_at);
  const detail = [widget.domain && "Active on " + widget.domain, ping && "Last ping " + ping]
    .filter(Boolean)
    .join(" · ");
  const action = widget.installed ? "Verify installation" : "Get snippet";
  return (
    <StatusStrip
      action={
        href === CREATE_BOT_PATH ? (
          <CreateBotButton href={href} variant="link">{action}</CreateBotButton>
        ) : (
          <Button asChild variant="link"><Link href={href}>{action}</Link></Button>
        )
      }
    >
      <Badge tone={widget.installed ? "success" : "warning"}>
        <span className="size-1.5 rounded-full bg-current" />
        {widget.installed ? "Widget installed" : "Widget not installed"}
      </Badge>
      <span className="text-muted-foreground">
        {widget.installed ? detail : "Add the embed snippet to your website to go live."}
      </span>
    </StatusStrip>
  );
}

function Statistics({ data, plan, bot, capped, pending }) {
  const account = data?.account;
  const cycle = plan.conversations;
  const conversations = cycle?.used ?? account?.total_conversations;
  const bots = plan.bots?.total ?? account?.total_bots;
  const leads = account?.new_leads ?? account?.total_leads;
  const rate = data?.lead_capture_rate;
  let helper = "All time · Across all bots";
  if (cycle) {
    helper =
      cycle.limit === null
        ? "Unlimited"
        : cycle.limit === 0
          ? `${format(cycle.used)} of 0 monthly limit`
          : `${usagePct(cycle.used, cycle.limit)} of ${format(cycle.limit)} monthly limit`;
  }
  const cards = [
    {
      label: cycle || pending ? "Conversations (this cycle)" : "Conversations",
      value: conversations,
      icon: capped ? CircleAlert : MessageSquare,
      helper:
        conversations === 0 && cycle?.limit !== 0
          ? "No conversations yet"
          : helper,
      href: "/dashboard/conversations",
      danger: capped,
    },
    {
      label: "Bots",
      value: bots,
      icon: Bot,
      helper:
        bots === 0
          ? "Create your first bot"
          : Number.isFinite(plan.bots?.paused)
            ? `${format(plan.bots.used)} active · ${format(plan.bots.paused)} paused`
          : bot?.status === "active" && bot.name
            ? bot.name + " active"
            : null,
      href: bots === 0 ? CREATE_BOT_PATH : "/dashboard/bots",
    },
    {
      label: account?.new_leads != null || pending ? "Leads (new)" : "Leads",
      value: leads,
      icon: Users,
      helper:
        leads === 0
          ? "No leads captured yet"
          : Number.isFinite(rate)
            ? format(rate) + "% lead capture rate"
            : null,
      href: "/dashboard/leads",
    },
  ];
  return (
    <div
      aria-label="Account statistics"
      className="grid gap-4 empty:hidden md:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]"
    >
      {cards.map((card) => {
        if (card.href === CREATE_BOT_PATH) {
          return (
            <CreateBotGate key={card.label}>
              {(canCreateBot) => <StatCard {...card} href={canCreateBot ? card.href : undefined} />}
            </CreateBotGate>
          );
        }
        if (Number.isFinite(card.value)) return <StatCard key={card.label} {...card} />;
        return pending && (
          <StatCard key={card.label} {...card} loading={pending.isPending} onRetry={pending.isError ? pending.refetch : undefined} />
        );
      })}
    </div>
  );
}

export default function OverviewPanel({ firstName, overview, billing, sources, bot, botId }) {
  const data = overview.data;
  const plan = planDetails(data, billing.data);
  const cycle = plan.conversations;
  const cap =
    cycle && cycle.limit !== null && cycle.used >= cycle.limit
      ? format(cycle.used) + " / " + format(cycle.limit)
      : null;
  const empty = (plan.bots?.total ?? data?.account?.total_bots) === 0;
  const botPath = (tab) =>
    botId && !empty ? "/dashboard/bots/" + encodeURIComponent(botId) + "?tab=" + tab : CREATE_BOT_PATH;
  const install = botPath("install");
  const progress = data?.checklist ?? bot?.checklist;
  const done = [
    progress?.content ?? sources.data?.stats?.sources > 0,
    progress?.customized ?? bot?.customized,
    progress?.installed ?? data?.widget?.installed,
    progress?.test_message ?? bot?.test_message_sent,
  ].map((value) => value === true);
  const pending = !data && (overview.isPending || overview.isError) ? overview : null;
  const waitingForSources =
    botId && progress?.content == null && !sources.data && (sources.isPending || sources.isError);
  const checklist = waitingForSources ? (
    <PanelLoading title="Get started" onRetry={sources.isError ? sources.refetch : undefined} className="min-h-[140px] p-5" />
  ) : !done.every(Boolean) && (empty || botId || progress) ? (
    <GetStartedChecklist done={done} botPath={botPath} />
  ) : null;

  const days = activityDays(data?.daily_conversations);
  const recent = data?.latest_conversations;
  const usagePending = pending?.isPending ? pending
    : !billing.data && (billing.isPending || billing.isError) ? billing : pending;
  const usage = plan.rows.length || usagePending ? (
    <UsageCard plan={plan} empty={empty} pending={plan.rows.length ? null : usagePending} />
  ) : null;
  const activity = pending || Array.isArray(recent) || days.length > 0;
  const upgrade = (variant) => (
    <Button variant={variant} asChild>
      <Link href={billingPath}>Upgrade plan</Link>
    </Button>
  );

  return (
    <section aria-label="Overview" className="flex min-w-0 flex-col gap-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold tracking-[-0.015em] [overflow-wrap:anywhere]">
              Welcome back{firstName && ", " + firstName}
            </h1>
            {plan.name && <Badge>{plan.name}</Badge>}
          </div>
          <p className="text-sm text-muted-foreground">
            {empty
              ? "Set up your first bot and embed the widget to start capturing leads."
              : "Activity, plan usage, and recent leads across your bots."}
          </p>
        </div>
        {cap ? (
          upgrade("primary")
        ) : empty ? (
          <CreateBotButton href={CREATE_BOT_PATH} />
        ) : (
          !botId && pending?.isPending ? (
            <Button variant="ghost" disabled><Code2 /> Widget snippet</Button>
          ) : botId && (
            <Button variant="ghost" asChild>
              <Link href={install}>
                <Code2 />
                Widget snippet
              </Link>
            </Button>
          )
        )}
      </header>
      <WidgetStatus widget={data?.widget} href={install} />
      {cap && (
        <StatusStrip danger action={upgrade("secondary")}>
          <CircleAlert className="size-5 shrink-0" />
          <p className="min-w-40 flex-1">
            <strong>Monthly conversation limit reached ({cap}).</strong> New visitor chats are
            paused until{" "}
            {plan.end ? plan.end + " or until you upgrade" : "your cycle resets or you upgrade"}.
          </p>
        </StatusStrip>
      )}
      {!done.some(Boolean) && checklist}
      <Statistics data={data} plan={plan} bot={bot} capped={Boolean(cap)} pending={pending} />
      {(usage || activity) && (
        <div
          className={`grid items-start gap-4 ${usage && activity ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : ""}`}
        >
          {usage}
          {activity && (
            <div className="grid min-w-0 gap-4">
              {(pending || Array.isArray(recent)) && (
                <LatestConversations pending={pending} items={recent} botId={botId} />
              )}
              {(pending || days.length > 0) && (
                <ActivityCard pending={pending} days={days} cap={cap} />
              )}
            </div>
          )}
        </div>
      )}
      {done.some(Boolean) && checklist}
    </section>
  );
}
