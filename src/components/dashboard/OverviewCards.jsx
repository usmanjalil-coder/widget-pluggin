import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CircleCheck,
  ChevronRight,
  Code2,
  MessagesSquare,
  MessageSquare,
  SlidersHorizontal,
} from "lucide-react";
import { Badge, Button, Card, EmptyState } from "@/components/ui";
import MiniBarChart from "@/components/shared/MiniBarChart";
import UsageRow from "@/components/shared/UsageRow";
import PanelLoading from "@/components/shared/PanelLoading";
import { CREATE_BOT_PATH, CreateBotGate } from "./CreateBotButton";
import { age, metrics } from "./overview-data";

const checklistAction = "flex min-h-11 w-full items-center gap-2 rounded-lg border px-3 text-left text-[13px] font-medium";

function CardFeedback({ query, className = "flex-1" }) {
  return <PanelLoading inline className={className} onRetry={query.isError ? query.refetch : undefined} />;
}

function Action({ href, children }) {
  return (
    <Button asChild variant="link">
      <Link href={href}>
        {children}
        <ArrowRight className="size-4" />
      </Link>
    </Button>
  );
}

export function UsageCard({ plan, empty, pending }) {
  const cycle =
    plan.start && (empty || !plan.end)
      ? "Cycle started " + plan.start
      : plan.end && "Cycle resets " + plan.end;
  return (
    <Card aria-busy={pending?.isPending} className="flex min-h-[446px] min-w-0 gap-4 p-5">
      <header>
        <h2 className="text-base leading-6 font-semibold">Plan usage</h2>
        <p className="min-h-5 text-[13px] text-muted-foreground">
          {[plan.name, cycle].filter(Boolean).join(" · ")}
        </p>
      </header>
      <div className="space-y-4">
        {pending?.isError ? <CardFeedback query={pending} className="min-h-60" /> : pending ? metrics.map(({ key, label }) => (
          <UsageRow key={key} label={label} loading />
        )) : plan.rows.map(({ key, ...row }) => (
          <UsageRow key={key} {...row} />
        ))}
      </div>
      <div className="mt-auto border-t pt-3">
        <Action href="/dashboard/billing">Manage plan</Action>
      </div>
    </Card>
  );
}

export function GetStartedChecklist({ done, botPath }) {
  const count = done.filter(Boolean).length;
  const steps = [
    ["Add your content", BookOpen, "knowledge"],
    ["Customize your bot", SlidersHorizontal, "appearance"],
    ["Add the snippet", Code2, "install"],
    ["Send a test message", MessagesSquare, "appearance"],
  ];
  return (
    <Card className="min-h-[140px] space-y-4 p-5">
      <header>
        <h2 className="text-base leading-6 font-semibold">Get started</h2>
        <p className="text-[13px] text-muted-foreground">
          {count} of 4{" "}
          {count ? "steps complete" : "done · Complete these steps to launch your chatbot"}
        </p>
      </header>
      <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([label, Icon, tab], index) => {
          const href = botPath(tab);
          const content = (
            <>
              {done[index] ? (
                <CircleCheck className="size-4 shrink-0 text-success" aria-label="Completed" />
              ) : (
                <Icon className="size-4 shrink-0 text-muted-foreground" />
              )}
              <span className={done[index] ? "text-muted-foreground line-through" : ""}>
                {label}
              </span>
              {!done[index] && (
                <ChevronRight className="ml-auto size-4 shrink-0 text-muted-foreground" />
              )}
            </>
          );
          const link = (
            <Link href={href} className={`${checklistAction} hover:bg-muted`}>{content}</Link>
          );
          return (
            <li key={tab + label}>
              {href === CREATE_BOT_PATH ? (
                <CreateBotGate>
                  {(canCreateBot) => canCreateBot ? link : (
                    <button type="button" disabled className={`${checklistAction} bg-muted text-muted-foreground`}>
                      {content}
                    </button>
                  )}
                </CreateBotGate>
              ) : link}
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

const chats = "/dashboard/conversations";

export function LatestConversations({ items, botId, pending }) {
  return (
    <Card aria-busy={pending?.isPending} className="flex min-h-[370px] min-w-0 gap-2 p-5">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base leading-6 font-semibold">Latest conversations</h2>
        <Action href={chats}>View all</Action>
      </header>
      {pending ? <CardFeedback query={pending} /> : items.length === 0 ? (
        <EmptyState
          className="my-auto border-0 bg-transparent p-4"
          icon={MessageSquare}
          title="No conversations yet"
          body="Once your widget is installed or you send a test message, visitor chats and leads will appear here."
        />
      ) : (
        <ul className="divide-y">
          {items
            .filter(Boolean)
            .slice(0, 5)
            .map((item, index) => {
              const id = item.public_id ?? item.id;
              const title =
                item.lead_name ||
                item.lead?.name ||
                item.title ||
                item.first_message ||
                item.preview;
              const time = item.last_message_at ?? item.created_at ?? item.createdAt;
              const context = [item.bot_name, item.page_url ?? item.url]
                .filter(Boolean)
                .join(" · ");
              const link =
                id && (!item.bot_id || String(item.bot_id) === String(botId))
                  ? chats + "?conversation=" + encodeURIComponent(id)
                  : chats;
              if (!title && !context) return null;
              return (
                <li key={id ?? index}>
                  <Link
                    href={link}
                    className="-mx-2 flex min-h-[59px] items-center gap-3 rounded-lg px-2 py-2 hover:bg-muted"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <span className="truncate">{title || context}</span>
                        {(item.lead_name || item.lead || item.has_lead) && (
                          <Badge tone="success" className="px-2 py-0">
                            Lead
                          </Badge>
                        )}
                      </div>
                      {title && context && (
                        <p className="truncate text-[13px] text-muted-foreground">{context}</p>
                      )}
                    </div>
                    <time dateTime={time} className="text-xs text-muted-foreground">
                      {age(time)}
                    </time>
                  </Link>
                </li>
              );
            })}
        </ul>
      )}
    </Card>
  );
}

export function ActivityCard({ days, cap, pending }) {
  const total = days.reduce((sum, day) => sum + day.count, 0);
  return (
    <Card aria-busy={pending?.isPending} className="flex min-h-[214px] gap-4 p-5">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base leading-6 font-semibold">Last 7 days</h2>
          <p className="text-[13px] text-muted-foreground">Daily conversations across all bots</p>
        </div>
        <span
          className={`text-[13px] font-medium tabular-nums ${cap ? "text-destructive" : "text-muted-foreground"}`}
        >
          {pending ? null : cap ? cap + " cap reached" : total.toLocaleString("en-US") + " total"}
        </span>
      </header>
      {pending ? <CardFeedback query={pending} /> : <MiniBarChart points={days} label="Daily conversations" />}
    </Card>
  );
}
