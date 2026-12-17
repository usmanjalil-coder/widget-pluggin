"use client";

import styles from "@/components/dashboard/PanelStyles.module.css";
import PanelLoading from "@/components/shared/PanelLoading";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ContactRound, Copy, Loader2, Search } from "lucide-react";
import { Badge, Button, Card, EmptyState, Input } from "@/components/ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tooltip } from "@/components/ui/tooltip";
import { renderChatMessage } from "@/lib/render-chat-message";

const relativeTime = (value, now) => {
  const minutes = Math.max(0, Math.floor((now - new Date(value).getTime()) / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
  return `${Math.floor(minutes / 1440)}d ago`;
};

const statusLabel = {
  open: "Open",
  needs_followup: "Needs follow-up",
  resolved: "Resolved",
};
const statusTone = (status) =>
  status === "needs_followup" ? "warning" : status === "resolved" ? "success" : "info";
const conversationTitle = (item) => item?.lead?.name
  || item?.transcript?.find((message) => message.role === "user")?.text?.trim()
  || "Visitor";
const shortDateTime = (value) => new Date(value).toLocaleString(undefined, {
  month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
});
const fullDateTime = (value) => new Date(value).toLocaleString(undefined, {
  dateStyle: "full", timeStyle: "medium",
});
const messageDay = (value) => new Date(value).toDateString();

function AssistantMessage({ text }) {
  const render = useCallback((node) => {
    if (node) renderChatMessage(node, text);
  }, [text]);

  return (
    <div
      ref={render}
      className="[&_p:not(:last-child)]:mb-2 [&_strong]:font-semibold [&_em]:italic [&_a]:font-medium [&_a]:underline [&_ul]:mt-2 [&_ul]:mb-1 [&_ul]:list-disc [&_ul]:pl-4"
    />
  );
}

function Transcript({
  conversation,
  loading,
  error,
  onRetry,
  onStatusChange,
  statusSaving,
}) {
  if (loading || error) return <PanelLoading inline className="h-full" onRetry={error ? onRetry : undefined} />;
  if (!conversation) {
    return (
      <div className="grid h-full place-items-center">
        <EmptyState className={styles.insetEmpty} title="Select a conversation" />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b p-4">
        <div className="min-w-0 flex-[1_1_13rem]">
          <Tooltip content={conversationTitle(conversation)}>
            <h2 tabIndex={0} className="min-w-24 flex-1 truncate text-[15px] font-semibold text-foreground">
              {conversationTitle(conversation)}
            </h2>
          </Tooltip>
          <Tooltip content={fullDateTime(conversation.createdAt)}>
            <p tabIndex={0} className="mt-1 text-xs text-muted-foreground">
              Started {shortDateTime(conversation.createdAt)} ·{" "}
              {conversation.messageUsage?.used ?? conversation.transcript?.length ?? 0} messages
              {conversation.messageUsage?.reached && (
                <span className="ml-2 font-medium text-destructive">· Message limit reached</span>
              )}
            </p>
          </Tooltip>
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Tooltip content={String(conversation.id)}>
              <span tabIndex={0} className="truncate">ID: {conversation.id}</span>
            </Tooltip>
            <Tooltip content="Copy conversation ID">
              <Button
                size="icon-sm"
                variant="ghost"
                type="button"
                aria-label="Copy conversation ID"
                onClick={() => navigator.clipboard?.writeText(conversation.id).catch(() => {})}
              >
                <Copy className="size-4" />
              </Button>
            </Tooltip>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {conversation.status !== "resolved" && (
            <Button
              loading={statusSaving}
              type="button"
              variant="secondary"
              disabled={statusSaving}
              onClick={() => onStatusChange("resolved")}
            >
              Mark as resolved
            </Button>
          )}
          <Select value={conversation.status} onValueChange={onStatusChange} disabled={statusSaving}>
            <SelectTrigger aria-label="Update conversation status" className="w-40">
              <Badge tone={statusTone(conversation.status)}>
                {statusLabel[conversation.status] || "Open"}
              </Badge>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="needs_followup">Needs follow-up</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      {conversation.lead && (
        <div className="shrink-0 border-b bg-muted px-4 py-3">
          <div className="text-[13px]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-foreground">{conversation.lead.name || "Lead captured"}</span>
              <Button asChild variant="link">
                <Link href="/dashboard/leads">Open in Leads</Link>
              </Button>
            </div>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted-foreground">
              {conversation.lead.phone && <a className="hover:text-primary hover:underline" href={`tel:${conversation.lead.phone}`}>{conversation.lead.phone}</a>}
              {conversation.lead.email && <a className="break-all hover:text-primary hover:underline" href={`mailto:${conversation.lead.email}`}>{conversation.lead.email}</a>}
            </div>
          </div>
        </div>
      )}
      <div className="min-h-48 flex-1 space-y-3 overflow-y-auto bg-background p-4">
        {conversation.transcript?.map((message, index) => (
          <div key={`${conversation.id}-${index}`}>
            {(index === 0 || messageDay(message.time) !== messageDay(conversation.transcript[index - 1].time)) && (
              <div className="my-4 text-center text-xs text-muted-foreground">
                {new Date(message.time).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
              </div>
            )}
            <div className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] md:max-w-[78%] rounded-lg px-3.5 py-2.5 text-[13px] leading-[18px] wrap-anywhere ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "border bg-card text-foreground"
                }`}
              >
                {message.role === "assistant" ? <AssistantMessage text={message.text} /> : <p>{message.text}</p>}
                <p
                  className={`mt-1 text-xs ${message.role === "user" ? "text-primary-foreground" : "text-muted-foreground"}`}
                >
                  {new Date(message.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ConversationsPanel({
  conversations,
  conversation,
  detailLoading,
  detailError,
  onDetailRetry,
  onConversationStatusChange,
  statusSaving,
  loading,
  waitingForBot,
  refreshing,
  error,
  onRetry,
  botId,
  selectedId,
  onSelect,
  query,
  onQueryChange,
  status,
  onStatusChange,
  range,
  onRangeChange,
  onClearFilters,
  page,
  nextPage,
  onPageChange,
}) {
  const [now] = useState(() => Date.now());
  const [mobileOpen, setMobileOpen] = useState(
    () => Boolean(selectedId && typeof window !== "undefined" && window.innerWidth < 768),
  );
  const showLoader = botId ? loading : waitingForBot;
  const filtersActive = Boolean(query || status !== "all" || range !== "all");
  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  return (
    <>
      <div className="grid min-h-[min(680px,calc(100dvh-13rem))] min-w-0 gap-4 md:min-h-0 md:flex-1 md:grid-cols-[minmax(17.5rem,5fr)_minmax(0,7fr)] md:grid-rows-[minmax(0,1fr)]">
        <Card className="flex min-h-0 min-w-0 flex-col gap-0 overflow-hidden rounded-xl p-0 shadow-none">
          <div className="border-b border-border p-3">
            <div className="grid gap-2">
            <div className="relative min-w-0">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                aria-label="Search conversations"
                placeholder="Search conversations"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                disabled={loading}
                className="pl-9"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Select value={status} onValueChange={onStatusChange} disabled={loading}>
                <SelectTrigger aria-label="Filter by status" className="w-full min-w-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="needs_followup">Needs follow-up</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
              <Select value={range} onValueChange={onRangeChange} disabled={loading}>
                <SelectTrigger aria-label="Filter by date" className="w-full min-w-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any date</SelectItem>
                  <SelectItem value="7">Last 7 days</SelectItem>
                  <SelectItem value="30">Last 30 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
            </div>
            {filtersActive && (
              <Button
                variant="link"
                type="button"
                onClick={onClearFilters}
                disabled={loading}
                className="mt-2"
              >
                Clear filters
              </Button>
            )}
            {refreshing && (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <Loader2 className="size-3.5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                Updating…
              </span>
            )}
          </div>
          <div
            className="flex min-h-0 flex-1 flex-col overflow-y-auto"
            aria-busy={showLoader}
          >
            {showLoader || error ? (
              <PanelLoading inline className="flex-1" onRetry={error ? onRetry : undefined} />
            ) : conversations.length ? conversations.map((item) => (
              <div
                key={item.id}
                className={`relative shrink-0 border-b px-3 py-2 hover:bg-muted ${selectedId === item.id ? "bg-accent shadow-[inset_3px_0_0_var(--primary)]" : ""}`}
              >
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
                  <Tooltip content={item.hasLead ? "Lead captured" : undefined}>
                    <Button
                      variant="ghost"
                      type="button"
                      className="justify-start px-0! after:absolute after:inset-0"
                      onClick={() => {
                        onSelect(item.id);
                        if (window.matchMedia("(max-width: 767px)").matches) setMobileOpen(true);
                      }}
                    >
                      <span className="truncate text-sm font-semibold text-foreground">
                        {conversationTitle(item.id === conversation?.id ? conversation : item)}
                      </span>
                    </Button>
                  </Tooltip>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {relativeTime(item.createdAt, now)}
                  </span>
                </div>
                <p className="mt-1 truncate text-[13px] text-muted-foreground">{item.preview}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge tone={statusTone(item.status)}>
                    {statusLabel[item.status] || "Open"}
                  </Badge>
                  {item.hasLead && (
                    <Badge tone="info" className="gap-1">
                      <ContactRound className="size-3" aria-hidden="true" /> Lead
                    </Badge>
                  )}
                  <span className={`ml-auto text-xs ${item.messageUsage?.reached ? "font-medium text-destructive" : "text-muted-foreground"}`}>
                    {item.messageUsage?.reached
                      ? "Limit reached"
                      : `${item.messageUsage?.used ?? 0}/${item.messageUsage?.limit ?? "—"} messages`}
                  </span>
                </div>
              </div>
            )) : filtersActive || page > 1 ? (
              <div className="flex flex-1 items-center justify-center p-4">
                <EmptyState
                  className={styles.insetEmpty}
                  title="No conversations match your filters"
                  action={<Button variant="secondary" onClick={onClearFilters}>
                    Clear filters
                  </Button>}
                />
              </div>
            ) : (
              <div className="flex flex-1 items-center justify-center p-4">
                <EmptyState
                  className={styles.insetEmpty}
                  title="No conversations yet"
                  body="Conversations will appear here once visitors chat with your bot."
                  action={botId && (
                    <Button asChild>
                      <Link href={`/dashboard/bots/${botId}?tab=install`}>Open Install tab</Link>
                    </Button>
                  )}
                />
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-[13px]">
            <Button variant="secondary" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
              Previous
            </Button>
            <span className="text-muted-foreground">Page {page}</span>
            <Button variant="secondary" disabled={!nextPage} onClick={() => onPageChange(nextPage)}>
              Next
            </Button>
          </div>
        </Card>
        <Card className="hidden min-h-0 min-w-0 overflow-hidden rounded-xl p-0 shadow-none md:block">
          <Transcript
            conversation={loading ? null : conversation}
            loading={showLoader || Boolean(botId && detailLoading)}
            error={detailError}
            onRetry={onDetailRetry}
            onStatusChange={onConversationStatusChange}
            statusSaving={statusSaving}
          />
        </Card>
      </div>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="right"
          className={`${styles.surface} ${styles.collection} w-full max-w-none gap-0 motion-reduce:animate-none p-0 sm:max-w-none md:hidden`}
          showCloseButton={false}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Conversation transcript</SheetTitle>
          </SheetHeader>
          <Button variant="ghost" onClick={() => setMobileOpen(false)} className="m-3 w-fit">
            <ArrowLeft className="size-4" /> Back
          </Button>
          <div className="min-h-0 flex-1">
            <Transcript
              conversation={loading ? null : conversation}
              loading={showLoader || Boolean(botId && detailLoading)}
              error={detailError}
              onRetry={onDetailRetry}
              onStatusChange={onConversationStatusChange}
              statusSaving={statusSaving}
            />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
